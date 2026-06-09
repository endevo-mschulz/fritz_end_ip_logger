# 🏠 Fritz! END IP-Logger für Home Assistant

[![Add to Home Assistant][add-badge]][add-url]

Der **Fritz! END IP-Logger** ist ein leichtgewichtiges, robustes Home Assistant Add-on, das in regelmäßigen Abständen die öffentliche IP-Adresse deiner Fritz!Box abfragt und per MQTT an einen oder mehrere Broker überträgt.

[add-badge]: https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg
[add-url]: https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https://github.com/endevo-mschulz/fritz_end_ip_logger

## 🚀 Funktionen
* **Komplett lokal:** Das Add-on arbeitet autark in deinem Netzwerk. Es werden keine Drittanbieter-Dienste oder Cloud-APIs für die IP-Abfrage benötigt.
* **SOAP-Schnittstelle:** Die öffentliche IP-Adresse wird direkt und effizient über die lokale TR-064/SOAP-Schnittstelle deiner Fritz!Box bezogen.
* **Dual-MQTT Support:** Überträgt IP-Informationen gleichzeitig an einen internen (Home Assistant) und einen optionalen externen MQTT-Broker.
* **Unabhängige Intervalle:** Konfiguriere für jeden Broker einzeln, wie oft die Daten gesendet werden sollen.
* **MQTT Discovery:** Integriert sich automatisch in Home Assistant und erstellt Sensoren für die externe IP, lokale IP und MAC-Adresse.
* **Fehler-Robustheit:** Integriertes Anti-Spam-Modul (max. 1 Verbindungsversuch pro Sekunde bei Fehlern).

## 📥 Installation

Du hast zwei Möglichkeiten, dieses Add-on zu deinem Home Assistant hinzuzufügen:

### Option 1: Der einfache Weg (Empfohlen)
Klicke einfach auf den oben stehenden **"Add to Home Assistant"**-Button. Dein Home Assistant öffnet sich automatisch und fragt dich, ob du dieses Repository hinzufügen möchtest. Bestätige dies und folge den Anweisungen.

### Option 2: Der manuelle Weg
Falls der Button nicht funktioniert oder du das Repository manuell verwalten möchtest:

1. Gehe in deinem Home Assistant auf **Einstellungen** -> **Add-ons**.
2. Klicke auf den **Add-on-Store**.
3. Klicke oben rechts auf die drei Punkte (⋮) -> **Repositories**.
4. Füge die URL `https://github.com/endevo-mschulz/fritz_end_ip_logger` hinzu.
5. Klicke auf **Hinzufügen**.
6. Suche nach **Fritz! END IP-Logger**, klicke darauf und wähle **Installieren**.

## 🛠 Konfiguration

Die Konfiguration erfolgt bequem über die Add-on-Benutzeroberfläche:

| Parameter | Beschreibung |
| :--- | :--- |
| `fritz_ip` | Die lokale IP-Adresse deiner Fritz!Box. |
| `internal_mqtt_host` | URI deines internen Brokers (z.B. `mqtt://core-mosquitto:1883`). |
| `internal_interval` | Abfrageintervall für den internen Broker (Minuten). |
| `use_external_mqtt` | Aktivieren, um einen externen Broker zu nutzen. |
| `external_mqtt_host` | URI des externen Brokers. |
| `external_interval` | Abfrageintervall für den externen Broker (Minuten). |

## 💡 Sicherheitshinweise
* **Datenschutz:** Das Add-on kommuniziert ausschließlich lokal mit deiner Fritz!Box. Deine Daten bleiben in deinem Netzwerk!
* **MQTT-Rechte:** Nutze für das Add-on einen dedizierten MQTT-Benutzer ohne Admin-Rechte.

## 📝 Lizenz
Dieses Projekt ist unter der **MIT-Lizenz** lizenziert.

## 🤝 Support
Hast du Fragen oder Verbesserungsvorschläge? Öffne einfach ein **Issue** im GitHub-Repository!