# Mathe-Monopoly

Ein Zahlen-Monopoly für den Mathe-Unterricht – als Web-App und Android-App.
Die Aufgaben stammen aus der PowerPoint „Terme-Monopoly“ (130 Folien, 102 Aufgaben).

## Funktionen

- **Pass-and-Play** für 2 bis 4 Spieler auf einem Gerät.
- **Zeitlimit** pro Aufgabe (30–90 s) und für das Spiel (10–30 min). Der Countdown läuft oben rechts.
- **Erkaufen und Miete** über Aufgaben, wie im Original: falsch oder zu spät kostet 1 Leben.
- **Karteninventar** je Spieler: eigene Straßen mit Ortsinfo, Gruppenfortschritt je Farbe.
- **Liga**: Jeder gegen jeden (optional Hin- und Rückrunde). Sieg 3, Unentschieden 1, Niederlage 0 Punkte. Tabelle nach Punkten, Leben-Differenz und Leben. Der Spielplan zeigt, wer gegen wen gespielt hat und wie es ausging.
- **Animationen**: Würfel, gleitende Spielfiguren, Herzen, Kartenflip, Zeitring, Konfetti am Spielende.
- **Antwortprüfung**: Brüche (`3/5`), Dezimalzahlen mit Komma (`0,6`), Terme mit Variablen (`5x+10x` = `15x`). Begründungen werden nach Anzeige der Lösung selbst bewertet.
- Spielstand und Liga werden im Gerät gespeichert. Ein laufendes Spiel lässt sich nach dem Schließen fortsetzen.

## Entwicklung

Voraussetzungen: Node.js 22 oder neuer.

```bash
npm install
npm run dev        # Web-App im Browser (http://localhost:5173)
npm test           # Tests: Antwortprüfer, Spiellogik, Liga, Fragenbank
npm run typecheck  # TypeScript
npm run build      # Web-Build nach dist/
npm run check      # alles zusammen
```

## Android-APK bauen

Das APK wird automatisch durch GitHub Actions gebaut (`.github/workflows/android-apk.yml`):

1. Push auf `main` oder Pull Request – oder im Tab **Actions** den Workflow manuell starten (*Run workflow*).
2. Nach dem Lauf das Artefakt **mathe-monopoly-debug-apk** herunterladen.
3. `app-debug.apk` auf das Android-Gerät kopieren und installieren. Dafür muss „Installation aus unbekannten Quellen“ erlaubt sein.

Lokal (mit installiertem Android SDK und JDK 21):

```bash
npm run cap:sync
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

Die App-ID ist `de.mathemonopoly.app`, die Mindestversion Android 7.0 (API 24).

## Aufgaben neu aus der PowerPoint erzeugen

```bash
mkdir -p /tmp/pptx && unzip -q Monopoly.pptx -d /tmp/pptx
python3 scripts/generate_data.py Monopoly.pptx /tmp/pptx build/data
cp build/data/*.json src/data/ && cp build/data/fig/*.png public/fig/
```

Das Skript liest Spielbrett, Aufgaben, Lösungen, Tipps, Ereignisse und Ortsinfos aus den Folien. Die Figuren (`scripts/assets/`) wurden einmalig aus der Folienvorschau ausgeschnitten.

### Korrekturen gegenüber der Original-PowerPoint

Beim Nachrechnen wurden in der Präsentation folgende Lösungen als falsch erkannt. Die App verwendet die korrigierte Lösung und zeigt einen Hinweis:

| Folie | Aufgabe | Original | Korrigiert |
|---|---|---|---|
| 33 | 3/5 · (3/2 + 7/2) | 6/5 | 3 |
| 42 | ((3/2)² − 2/3) · (12,5 − 1/2) | 15 | 19 |
| 55 | 5,8 − (4,8 − 17,5) | −16,5 | 18,5 |
| 68 | Flächeninhalt der L-Figur | 62,5 + 5x | 5x + 75 |
| 78 | Vereinfachen | −3x + 7/5 | −4x + 7/5 |
| 92 | Vereinfachen | 3/4 x + 1/2 | 3/2 x + 1/2 |
| 123 | Zahlenreihe 0, 3, 6, … | 2(n − 1) | 3(n − 1) |

Bei neun weiteren Aufgaben (Folien 13, 21, 22, 27, 30, 34, 36, 43, 45) fehlte im Original die Lösung. Sie wurden nachgerechnet.

Außerdem waren die Verlinkungen von Ort Degenfeld falsch (sie zeigten auf die Aufgaben von Herlighofen). Die Aufgaben „Ausklammern“ (Folien 97–102) sind jetzt Degenfeld zugeordnet. Folie 74 (Gesamtfigur) ist im Original mit keinem Feld verlinkt und wurde nicht übernommen.

## Spielregeln (Kurzfassung)

- Start mit 3 Leben am Los. Gewonnen hat, wer nach Ablauf der Zeit die meisten Leben hat.
- Würfeln und ziehen. Auf einem freien Ort kann man erkaufen: eine Aufgabe lösen, sonst 1 Leben verloren.
- Auf fremdem Ort zahlt man Miete: eine Aufgabe lösen, sonst gibt man 1 Leben an den Besitzer.
- Besitzt jemand alle Orte einer Farbe, müssen Besucher zwei Fragen lösen.
- Überquert man Los, erhält man 1 Leben. Das Ereignisfeld bringt Glück oder Pech.

## Grenzen

- Pass-and-Play auf einem Gerät. Mehrere Geräte über das Netz bräuchten einen Server.
- Eine Liga besteht aus 1-gegen-1-Spielen. Ein Liga-Spiel lässt sich nicht mit mehr als zwei Spielern austragen.
- Die Zeitprüfung läuft im Gerät. Wer die App-Daten löscht, verliert den Ligastand.

## Themenauswahl

Im Menü **Neues Spiel** und bei der Ligaerstellung wählt man die Themen. Die Auswahl ist nach den sechs Kapiteln der Klasse 7 gegliedert (Zuordnungen und Prozentrechnung, Rationale Zahlen, Terme und Gleichungen, Winkel und Figuren, Wahrscheinlichkeit, Lineare Funktionen). Zu Spielbeginn zieht die App für jeden Ort sechs Aufgaben aus den gewählten Themen. Der Würfel wählt dann eine davon.

Aufgaben mit eindeutiger Antwort: Die Begründungen aus der PowerPoint sind so umformuliert, dass eine Zahl die Antwort ist. Die Aufgabensammlung liegt in `aufgaben/aufgaben.json`.

## Geschlossene Online-Liga

Spieler auf verschiedenen Geräten können eine gemeinsame Liga führen. Der Ablauf:

1. Jeder registriert sich mit Name und Passwort.
2. Der Besitzer erstellt eine Liga und bekommt einen **Einladungscode**.
3. Mitspieler treten mit dem Code bei. Ohne Code sieht niemand die Liga.
4. Der Besitzer startet die Liga. Danach sind keine Beitritte mehr möglich. Der Spielplan wird automatisch erstellt.
5. Ein Ligaspiel wird auf einem Gerät gespielt. Danach wird das Ergebnis in die Online-Liga eingetragen.

### Server betreiben

Der Server (`server/server.mjs`) hat keine externen Abhängigkeiten und braucht Node.js 22 oder neuer.

```bash
npm run server                          # läuft auf Port 8787, Daten in server/data/db.json
PORT=8787 DATA_FILE=/pfad/db.json node server/server.mjs
```

Die Tests dafür laufen mit `npm test`.

Die App braucht die Adresse des Servers beim Bauen:

- Lokal testen: `VITE_API_URL=http://localhost:8787 npm run build`
- Für das APK ist die Variable **API_URL** im Repo gesetzt: `https://schulsot.de/monopoly`. Der Server muss über HTTPS erreichbar sein, sonst blockiert Android die Verbindung.
- Läuft der Server hinter einem Proxy unter `/monopoly`, der den Pfad **nicht** kürzt, startet man ihn mit `BASE_PATH=/monopoly`. Kürzt der Proxy den Pfad, ist nichts zu tun.

Der Server selbst muss irgendwo laufen, zum Beispiel auf einem Rechner in der Schule oder bei einem Hoster (Render, Railway, Fly.io). Die Datenbank liegt als JSON-Datei auf dem Server. Sie muss dort dauerhaft gespeichert werden (Volume oder Festplatte), sonst gehen Ligen beim Neustart verloren. Die Datei enthält nur Passwort-Hashes, nie Klartext.
