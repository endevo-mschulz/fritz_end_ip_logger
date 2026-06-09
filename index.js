const os = require('os');
const mqtt = require('mqtt');
const fs = require('fs');

// 1. Konfiguration laden
let config = {
    fritz_ip: '192.168.178.1',
    internal_mqtt_host: 'mqtt://core-mosquitto:1883',
    internal_mqtt_user: '',
    internal_mqtt_pass: '',
    internal_interval: 1,
    use_external_mqtt: false,
    external_mqtt_host: '',
    external_mqtt_user: '',
    external_mqtt_pass: '',
    external_interval: 5
};

try {
    if (fs.existsSync('/data/options.json')) {
        config = { ...config, ...JSON.parse(fs.readFileSync('/data/options.json')) };
        console.log('✅ Konfiguration geladen.');
    }
} catch (err) { console.error('❌ Fehler beim Laden der Konfiguration:', err); }

// 2. MQTT-Clients mit Anti-Spam (1 Versuch pro Sekunde)
function createMqttClient(host, user, pass, name) {
    let isLocked = false;
    let client = null;

    const connect = () => {
        if (isLocked) return;

        client = mqtt.connect(host, {
            username: user,
            password: pass,
            clientId: 'IP_Logger_' + name,
            connectTimeout: 5000
        });

        client.on('error', (err) => {
            let msg = `[${name}] MQTT-Fehler: `;
            if (err.code === 5) msg += "Zugriff verweigert. Prüfe Benutzer/Passwort!";
            else if (err.code === 'ECONNREFUSED') msg += "Verbindung abgelehnt. Host erreichbar?";
            else msg += err.message;
            console.error(`❌ ${msg}`);

            isLocked = true;
            client.end();
            setTimeout(() => {
                isLocked = false;
                connect();
            }, 1000); 
        });

        client.on('connect', () => {
            console.log(`🚀 ${name} erfolgreich verbunden.`);
        });
    };

    connect();
    return {
        publish: (topic, payload) => client && client.connected ? client.publish(topic, payload) : null,
        get connected() { return client && client.connected; }
    };
}

const internalClient = createMqttClient(config.internal_mqtt_host, config.internal_mqtt_user, config.internal_mqtt_pass, 'Interner Broker');
let externalClient = null;
if (config.use_external_mqtt && config.external_mqtt_host) {
    externalClient = createMqttClient(config.external_mqtt_host, config.external_mqtt_user, config.external_mqtt_pass, 'Externer Broker');
}

// 3. Logik & Discovery
async function getFritzBoxIP() {
    try {
        const response = await fetch(`http://${config.fritz_ip}:49000/igdupnp/control/WANIPConn1`, {
            method: 'POST',
            headers: { 'Content-Type': 'text/xml', 'SOAPAction': 'urn:schemas-upnp-org:service:WANIPConnection:1#GetExternalIPAddress' },
            body: '<?xml version="1.0"?><s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/" s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"><s:Body><u:GetExternalIPAddress xmlns:u="urn:schemas-upnp-org:service:WANIPConnection:1" /></s:Body></s:Envelope>'
        });
        const match = (await response.text()).match(/<NewExternalIPAddress>(.*?)<\/NewExternalIPAddress>/);
        return match ? match[1] : 'Nicht gefunden';
    } catch (e) { return `Fehler: ${e.message}`; }
}

async function sendNetworkInfo(client, name) {
    if (!client.connected) return;
    
    const nets = os.networkInterfaces();
    let internalIp = 'Nicht gefunden', mac = 'Nicht gefunden';
    for (const n of Object.keys(nets)) {
        for (const net of nets[n]) {
            if ((net.family === 'IPv4' || net.family === 4) && !net.internal && !net.address.startsWith('172.')) {
                internalIp = net.address; mac = net.mac; break;
            }
        }
    }
    
    const payload = JSON.stringify({ local_ip: internalIp, external_ip: await getFritzBoxIP(), mac: mac });
    client.publish('home/network/ip_log', payload);
    
    const time = new Date().toLocaleTimeString('de-DE');
    console.log(`📡 [${time}] [${name}] Daten gesendet: ${payload}`);
}

function publishMqttDiscovery(client) {
    const device = { identifiers: ['ip_script_addon'], name: 'IP & Network Logger', model: 'Node.js', manufacturer: 'Matthias' };
    const sensors = [
        { id: 'external_ip', name: 'Externe IP', val: 'external_ip', icon: 'mdi:earth' },
        { id: 'local_ip', name: 'Lokale IP', val: 'local_ip', icon: 'mdi:lan' },
        { id: 'mac_address', name: 'MAC', val: 'mac', icon: 'mdi:network' }
    ];
    sensors.forEach(s => {
        const topic = `homeassistant/sensor/ip_script/${s.id}/config`;
        const cfg = { name: s.name, state_topic: 'home/network/ip_log', value_template: `{{ value_json.${s.val} }}`, icon: s.icon, unique_id: `ip_script_${s.id}`, device };
        client.publish(topic, JSON.stringify(cfg));
    });
}

// 4. Timer starten
setTimeout(() => {
    publishMqttDiscovery(internalClient);
    sendNetworkInfo(internalClient, 'Interner Broker');
    setInterval(() => sendNetworkInfo(internalClient, 'Interner Broker'), Math.max(1, config.internal_interval) * 60 * 1000);
    
    if (externalClient) {
        publishMqttDiscovery(externalClient);
        sendNetworkInfo(externalClient, 'Externer Broker');
        setInterval(() => sendNetworkInfo(externalClient, 'Externer Broker'), Math.max(1, config.external_interval) * 60 * 1000);
    }
}, 5000);