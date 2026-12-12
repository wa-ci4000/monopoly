# Aufgabensammlung Klasse 7 (Mathematik)

Grundlage für den späteren Ausbau des Spiels auf alle Themen der Klasse 7.

## Inhalt

- `aufgaben.json` – alle Aufgaben (144), maschinenlesbar.
- `UEBERSICHT.md` – Übersicht nach Leitideen und Unterthemen (wird aus der JSON erzeugt).

Erzeugen: `python3 scripts/build_aufgaben.py`

## Gliederung

Die oberste Ebene folgt den **Leitideen des Bildungsplans Gymnasium Baden-Württemberg 2016** (Klasse 7/8):

- Zahl – Variable – Operation
- Raum und Form
- Funktionaler Zusammenhang
- Daten und Zufall

Die Leitidee *Messen* hat in Klasse 7/8 laut Bildungsplan keine eigenen Inhalte.

Die zweite Ebene (`thema`) sind **Arbeitstitel**. Die Kapitelüberschriften des Lambacher Schweizers für Baden-Württemberg konnte ich nicht zuverlässig nachprüfen. Das Feld `kapitel` ist deshalb noch leer.

**Zum Abgleich:** Bitte schick mir die Kapitelüberschriften aus dem Inhaltsverzeichnis des Lambacher Schweizers 7 (Baden-Württemberg). Ich ordne dann die Aufgaben den Kapiteln zu und fülle `kapitel`.

## Felder je Aufgabe

| Feld | Bedeutung |
|---|---|
| `id` | `P…` = aus der Terme-Monopoly-PowerPoint (Folie), `N…` = eigene Aufgabe |
| `leitidee`, `thema` | Kategorie (siehe oben) |
| `kapitel` | Kapitel des Lambacher Schweizers (noch offen) |
| `typ` | `rechnen` (Zahl), `term` (Terme), `begruenden` (Begründung) |
| `schwierigkeit` | 1 leicht, 2 mittel, 3 schwer (grobe Einschätzung) |
| `aufgabe` / `aufgabeTex` | Aufgabentext, Formeln als LaTeX-Zeilen |
| `formel` / `antwort` | Prüfausdruck und erwartete Antwort (für die App) |
| `loesungTex` | Lösungsweg bzw. Musterlösung |
| `status` | Herkunft und Prüfstand |

## Prüfung

- Die 102 Aufgaben aus der Präsentation sind in `src/data/data.test.ts` gegen ihre Formeln geprüft. Sieben falsche Lösungen im Original sind korrigiert (siehe README im Hauptordner).
- Die 42 eigenen Aufgaben mit Rechnung prüft `src/data/aufgaben.test.ts` automatisch.
- Begründungsaufgaben haben eine Musterlösung, sie werden im Spiel selbst bewertet.

## Hinweis zum Urheberrecht

Die Aufgaben sind eigene Formulierungen. Aufgaben und Lösungen aus dem Lambacher Schweizer oder anderen Schulbüchern wurden nicht übernommen.
