# Aufgabensammlung Klasse 7 (Mathematik)

Grundlage für den späteren Ausbau des Spiels auf alle Themen der Klasse 7.

## Inhalt

- `aufgaben.json` – alle Aufgaben (144), maschinenlesbar.
- `UEBERSICHT.md` – Übersicht nach Leitideen und Unterthemen (wird aus der JSON erzeugt).

Erzeugen: `python3 scripts/build_aufgaben.py`

## Gliederung

Die oberste Ebene sind die **sechs Kapitel** nach den Überschriften Klasse 7 (Lambacher Schweizer BW):

- I. Zuordnungen und Prozentrechnung
- II. Rationale Zahlen
- III. Terme und Gleichungen
- IV. Winkel und Figuren (Dreiecke, Vierecke)
- V. Wahrscheinlichkeit
- VI. Lineare Funktionen

Darunter stehen die Unterthemen. Jede Aufgabe trägt zusätzlich die Leitidee des Bildungsplans Gymnasium BW 2016.

Zuordnungen, bei denen ich unsicher war (bitte prüfen):
- *Volumen und Oberfläche von Körpern* steht bei IV, weil im Kapitelplan kein Körper-Kapitel vorkommt.
- *Mittelwert, Median und Häufigkeit* steht bei V, weil es im Plan keine Statistik-Überschrift gibt.
- *Zahlenfolgen* stehen bei VI, weil sie einen linearen Zusammenhang beschreiben.

## Felder je Aufgabe

| Feld | Bedeutung |
|---|---|
| `id` | `P…` = aus der Terme-Monopoly-PowerPoint (Folie), `N…` = eigene Aufgabe |
| `leitidee`, `thema` | Kategorie (siehe oben) |
| `kapitel` | Kapitel (Überschriften Klasse 7) |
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
