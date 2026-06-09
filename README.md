# 🏠 Fritz! END IP-Logger für Home Assistant

Der **Fritz! END IP-Logger** ist ein leichtgewichtiges, robustes Home Assistant Add-on, das in regelmäßigen Abständen die öffentliche IP-Adresse deiner Fritz!Box abfragt und per MQTT an einen oder mehrere Broker überträgt.

## 🚀 Funktionen
* **Dual-MQTT Support:** Überträgt IP-Informationen gleichzeitig an einen internen (Home Assistant) und einen optionalen externen MQTT-Broker.
* **Unabhängige Intervalle:** Konfiguriere für jeden Broker einzeln, wie oft die Daten gesendet werden sollen.
* **MQTT Discovery:** Integriert sich automatisch in Home Assistant und erstellt Sensoren für die externe IP, lokale IP und MAC-Adresse.
* **Fehler-Robustheit:** Integriertes Rate-Limiting (Anti-Spam), um bei Verbindungsfehlern das System nicht zu fluten (max. 1 Versuch pro Sekunde).
* **Sprachunterstützung:** Vollständig lokalisierte UI-Labels (Deutsch).

## ⚙️ Installation

1. Gehe in deinem Home Assistant auf **Einstellungen** -> **Add-ons**.
2. Klicke auf den **Add-on-Store**.
3. Klicke oben rechts auf die drei Punkte (⋮) und wähle **Repositories**.
4. Füge die URL deines GitHub-Repositorys hinzu.
5. Suche nach **Fritz! END IP-Logger**, klicke darauf und wähle **Installieren**.

## 🛠 Konfiguration

Die Konfiguration erfolgt bequem über die Add-on-Benutzeroberfläche:

| Parameter | Beschreibung |
| :--- | :--- |
| `fritz_ip` | Die lokale IP-Adresse deiner Fritz!Box. |
| `internal_mqtt_host` | URI deines internen Brokers. |
| `internal_interval` | Abfrageintervall für den internen Broker (Minuten). |
| `use_external_mqtt` | Aktivieren, um einen externen Broker zu nutzen. |
| `external_mqtt_host` | URI des externen Brokers. |
| `external_interval` | Abfrageintervall für den externen Broker (Minuten). |

## 📝 Lizenz
Dieses Projekt ist unter der **MIT-Lizenz** lizenziert.

## 🤝 Support
Hast du Fragen oder Verbesserungsvorschläge? Öffne einfach ein **Issue** im GitHub-Repository!