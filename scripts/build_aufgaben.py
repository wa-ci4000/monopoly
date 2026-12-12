"""
Baut die Aufgabensammlung Klasse 7 (aufgaben/aufgaben.json) und die Übersicht (aufgaben/UEBERSICHT.md).

Quellen:
  - src/data/questions.json : 102 Aufgaben aus der Terme-Monopoly-PowerPoint (mit Kategorie je Ort)
  - NEU                     : eigene Aufgaben mit Lösungen (Prüfung in src/data/aufgaben.test.ts)

Kategorien folgen den Leitideen des Bildungsplans Gymnasium BW 2016 (Klasse 7/8).
Die Unterthemen sind Arbeitstitel und werden später an die Kapitelüberschriften des
Lambacher Schweizers angepasst (Feld "kapitel").
"""
import json, os, re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
Z = 'Zahl – Variable – Operation'
R = 'Raum und Form'
F = 'Funktionaler Zusammenhang'
D = 'Daten und Zufall'

# ---- Zuordnung der 102 Präsentationsaufgaben nach Ort ----
TOWN_CAT = {
  'zimmern':        (Z, 'Rationale Zahlen – Brüche und Dezimalzahlen'),
  'grossdeinbach':  (Z, 'Rationale Zahlen – Rechnen mit negativen Zahlen'),
  'durlangen':      (Z, 'Rationale Zahlen – Brüche addieren und subtrahieren'),
  'alfdorf':        (Z, 'Rationale Zahlen – Klammern und Vorzeichen'),
  'rechberg':       (Z, 'Rationale Zahlen – Potenzen und Rechenreihenfolge'),
  'rehnenhof':      (Z, 'Rechengesetze – geschickt rechnen'),
  'lindach':        (Z, 'Rechengesetze – Distributivgesetz'),
  'mutlangen':      (Z, 'Terme – Werte berechnen'),
  'hussenhofen':    (R, 'Flächen- und Körperterme aufstellen'),
  'herlighofen':    (Z, 'Terme – zusammenfassen'),
  'bettringen':     (Z, 'Terme – vereinfachen mit Brüchen'),
  'bargau':         (Z, 'Terme – Klammern auflösen'),
  'degenfeld':      (Z, 'Terme – Ausklammern'),
  'spraitbach':     (Z, 'Terme – vereinfachen mit Ausklammern'),
  'waldstetten':    (Z, 'Terme – Klammern setzen und Terme aufstellen'),
  'strassdorf':     (F, 'Zahlenfolgen – Bildungsgesetz finden'),
  'schwaebisch':    (Z, 'Begründen und Beweisen mit Variablen'),
}

# ---- Kapitel (Überschriften Klasse 7, Lambacher Schweizer BW) ----
KAPITEL = [
  'I. Zuordnungen und Prozentrechnung',
  'II. Rationale Zahlen',
  'III. Terme und Gleichungen',
  'IV. Winkel und Figuren (Dreiecke, Vierecke)',
  'V. Wahrscheinlichkeit',
  'VI. Lineare Funktionen',
]
KAPITEL_OF = {
  'Prozentrechnung – Grundaufgaben': KAPITEL[0],
  'Zinsrechnung': KAPITEL[0],
  'Proportionale Zuordnungen': KAPITEL[0],
  'Antiproportionale Zuordnungen': KAPITEL[0],
  'Rationale Zahlen – Brüche und Dezimalzahlen': KAPITEL[1],
  'Rationale Zahlen – Rechnen mit negativen Zahlen': KAPITEL[1],
  'Rationale Zahlen – Brüche addieren und subtrahieren': KAPITEL[1],
  'Rationale Zahlen – Klammern und Vorzeichen': KAPITEL[1],
  'Rationale Zahlen – Potenzen und Rechenreihenfolge': KAPITEL[1],
  'Rationale Zahlen – Vorzeichen': KAPITEL[1],
  'Rechengesetze – geschickt rechnen': KAPITEL[1],
  'Rechengesetze – Distributivgesetz': KAPITEL[1],
  'Terme – Werte berechnen': KAPITEL[2],
  'Terme – zusammenfassen': KAPITEL[2],
  'Terme – vereinfachen mit Brüchen': KAPITEL[2],
  'Terme – Klammern auflösen': KAPITEL[2],
  'Terme – Ausklammern': KAPITEL[2],
  'Terme – vereinfachen mit Ausklammern': KAPITEL[2],
  'Terme – Klammern setzen und Terme aufstellen': KAPITEL[2],
  'Terme aufstellen – Sachkontext': KAPITEL[2],
  'Terme – Koeffizienten vergleichen': KAPITEL[2],
  'Terme – vereinfachen': KAPITEL[2],
  'Lineare Gleichungen': KAPITEL[2],
  'Begründen und Beweisen mit Variablen': KAPITEL[2],
  'Winkel an Geraden und Dreiecken': KAPITEL[3],
  'Flächeninhalt von Dreieck und Viereck': KAPITEL[3],
  'Flächen- und Körperterme aufstellen': KAPITEL[3],
  'Volumen und Oberfläche von Körpern': KAPITEL[3],
  'Mittelwert, Median und Häufigkeit': KAPITEL[4],
  'Zahlenfolgen – Bildungsgesetz finden': KAPITEL[5],
}

TYP = {'calc': 'rechnen', 'term': 'term', 'proof': 'begruenden'}

def status_of(q):
    if q.get('umformuliert'):
        return 'aus Präsentation, für eindeutige Eingabe umformuliert'
    note = q.get('corrected') or ''
    if 'fehlt die Lösung' in note:
        return 'aus Präsentation, Lösung fehlte (nachgerechnet)'
    if 'Originallösung' in note:
        return 'aus Präsentation, Lösung korrigiert'
    return 'aus Präsentation, geprüft'

def from_presentation():
    qs = json.load(open(os.path.join(ROOT, 'src/data/questions.json'), encoding='utf-8'))
    out = []
    for q in qs:
        leitidee, thema = TOWN_CAT[q['town']]
        # Waldstetten 116 (t und q einsetzen) gehört zu Koeffizientenvergleich
        if q['slide'] == 116:
            thema = 'Terme – Koeffizienten vergleichen'
        if q['slide'] == 115:
            thema = 'Terme aufstellen – Sachkontext'
        # Figuren (Hussenhofen) mit Volumen/Oberfläche
        if q['slide'] in (72, 73):
            thema = 'Volumen und Oberfläche von Körpern'
        out.append({
            'id': f"P{q['slide']}",
            'quelle': f"Terme-Monopoly, Folie {q['slide']} ({q['town']}, Würfel {q['dice']})",
            'leitidee': leitidee,
            'thema': thema,
            'kapitel': None,
            'typ': TYP[q['kind']],
            'schwierigkeit': 2 if q['kind'] != 'calc' else 1,
            'aufgabe': ' '.join(filter(None, [q['prompt']])).strip(),
            'aufgabeTex': q['promptLines'],
            'figur': q['figure'],
            'formel': None,
            'antwort': q['answer'],
            'loesungTex': q['solution'],
            'hinweis': q['hint'],
            'status': status_of(q),
        })
    return out

def N(id_, leitidee, thema, aufgabe, typ, formel, antwort, schwer, loesung, tex=None):
    return {
        'id': id_, 'quelle': 'eigene Aufgabe', 'leitidee': leitidee, 'thema': thema, 'kapitel': None,
        'typ': typ, 'schwierigkeit': schwer, 'aufgabe': aufgabe,
        'aufgabeTex': tex or [aufgabe], 'figur': None,
        'formel': formel, 'antwort': antwort, 'loesungTex': [loesung], 'hinweis': None,
        'status': 'neu, Antwort maschinell geprüft' if formel else 'neu, Lösung von Hand',
    }

NEW = [
  # Prozentrechnung
  N('N01', Z, 'Prozentrechnung – Grundaufgaben', 'Berechne 15 % von 240 €.', 'rechnen', '0.15*240', '36', 1, '0,15 · 240 = 36'),
  N('N02', Z, 'Prozentrechnung – Grundaufgaben', 'In einer Klasse mit 28 Schülern sind 21 Jungen. Wie viel Prozent sind das?', 'rechnen', '21/28*100', '75', 1, '21 : 28 · 100 = 75'),
  N('N03', Z, 'Prozentrechnung – Grundaufgaben', 'Ein Preis von 45 € wird um 20 % erhöht. Wie teuer ist er danach?', 'rechnen', '45*1.2', '54', 2, '45 · 1,2 = 54'),
  N('N04', Z, 'Prozentrechnung – Grundaufgaben', 'Nach einem Rabatt von 15 % kostet ein Buch 34 €. Wie teuer war es vorher?', 'rechnen', '34/0.85', '40', 2, 'Neuer Preis = 85 % des alten Preises, also 34 : 0,85 = 40'),
  N('N05', Z, 'Prozentrechnung – Grundaufgaben', 'Ein Grundstück hat 400 m². 30 % davon sind bebaut. Wie viele m² sind bebaut?', 'rechnen', '0.3*400', '120', 1, '0,3 · 400 = 120'),
  # Zinsrechnung
  N('N06', Z, 'Zinsrechnung', 'Auf ein Konto mit 2000 € werden 3 % Zinsen für ein Jahr gezahlt. Wie viel Zinsen gibt es?', 'rechnen', '2000*0.03', '60', 1, '2000 · 0,03 = 60'),
  N('N07', Z, 'Zinsrechnung', 'Ein Kapital von 1500 € wird 3 Jahre lang mit 4 % pro Jahr verzinst (einfache Zinsen). Wie hoch sind die Zinsen insgesamt?', 'rechnen', '1500*0.04*3', '180', 2, '1500 · 0,04 · 3 = 180'),
  N('N08', Z, 'Zinsrechnung', 'Aus 800 € entstehen in einem Jahr 28 € Zinsen. Wie hoch ist der Zinssatz?', 'rechnen', '28/800*100', '3.5', 2, '28 : 800 · 100 = 3,5 (%)'),
  # Zuordnungen
  N('N09', F, 'Proportionale Zuordnungen', '3 kg Äpfel kosten 4,50 €. Was kosten 5 kg?', 'rechnen', '4.5/3*5', '7.5', 1, '4,50 € : 3 · 5 = 7,50 €'),
  N('N10', F, 'Proportionale Zuordnungen', 'Ein Auto braucht auf 100 km 6 Liter. Wie viel Liter braucht es für 350 km?', 'rechnen', '6/100*350', '21', 1, '6 : 100 · 350 = 21 Liter'),
  N('N11', F, 'Proportionale Zuordnungen', 'Ein Zug fährt konstant 60 km/h. Wie lange braucht er für 300 km?', 'rechnen', '300/60', '5', 1, '300 : 60 = 5 Stunden'),
  N('N12', F, 'Antiproportionale Zuordnungen', '5 Arbeiter brauchen für eine Aufgabe 12 Tage. Wie lange brauchen 4 Arbeiter (gleiche Leistung)?', 'rechnen', '5*12/4', '15', 2, 'Produkt Arbeiter · Tage bleibt gleich: 5 · 12 = 60, also 60 : 4 = 15 Tage'),
  N('N13', F, 'Antiproportionale Zuordnungen', '12 Maler streichen einen Raum in 6 Tagen. Wie viele Maler schaffen es in 4 Tagen?', 'rechnen', '12*6/4', '18', 2, '12 · 6 = 72, also 72 : 4 = 18 Maler'),
  # Lineare Gleichungen
  N('N14', Z, 'Lineare Gleichungen', 'Löse die Gleichung: 3x + 7 = 22', 'rechnen', '(22-7)/3', '5', 1, '3x = 15, also x = 5'),
  N('N15', Z, 'Lineare Gleichungen', 'Löse die Gleichung: 5x − 4 = 2x + 11', 'rechnen', '(11+4)/(5-2)', '5', 2, '3x = 15, also x = 5'),
  N('N16', Z, 'Lineare Gleichungen', 'Löse die Gleichung: 4(x − 2) = 20', 'rechnen', '20/4+2', '7', 2, 'x − 2 = 5, also x = 7'),
  N('N17', Z, 'Lineare Gleichungen', 'Löse die Gleichung: x/3 + 5 = 9', 'rechnen', '(9-5)*3', '12', 2, 'x/3 = 4, also x = 12'),
  # Winkel
  N('N18', R, 'Winkel an Geraden und Dreiecken', 'Zwei Scheitelwinkel: Einer misst 47°. Wie groß ist der andere?', 'rechnen', '47', '47', 1, 'Scheitelwinkel sind gleich groß.'),
  N('N19', R, 'Winkel an Geraden und Dreiecken', 'Ein Nebenwinkel misst 123°. Wie groß ist der andere Nebenwinkel?', 'rechnen', '180-123', '57', 1, 'Nebenwinkel ergänzen sich zu 180°.'),
  N('N20', R, 'Winkel an Geraden und Dreiecken', 'In einem Dreieck messen zwei Winkel 58° und 67°. Wie groß ist der dritte?', 'rechnen', '180-58-67', '55', 1, 'Die Winkelsumme im Dreieck ist 180°.'),
  N('N21', R, 'Winkel an Geraden und Dreiecken', 'Ein gleichschenkliges Dreieck hat an der Basis je 40°. Wie groß ist der Winkel an der Spitze?', 'rechnen', '180-2*40', '100', 2, '180° − 2 · 40° = 100°'),
  N('N22', R, 'Winkel an Geraden und Dreiecken', 'Ein Viereck hat die Winkel 85°, 110° und 70°. Wie groß ist der vierte Winkel?', 'rechnen', '360-85-110-70', '95', 2, 'Die Winkelsumme im Viereck ist 360°.'),
  N('N23', R, 'Winkel an Geraden und Dreiecken', 'Begründe: Stufenwinkel an parallelen Geraden sind gleich groß.', 'begruenden', None, None, 2, 'Parallele Geraden schneiden eine Querschnittsgerade unter gleichen Winkeln. Die Stufenwinkel liegen in gleicher Lage an dieser Querschnittsgeraden, also sind sie gleich groß.'),
  # Flächen
  N('N24', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Dreieck hat die Grundseite g = 8 cm und die Höhe h = 5 cm. Berechne den Flächeninhalt.', 'rechnen', '8*5/2', '20', 1, 'A = g · h : 2 = 20 cm²'),
  N('N25', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Trapez hat die parallelen Seiten a = 6 cm und c = 10 cm und die Höhe h = 4 cm. Berechne den Flächeninhalt.', 'rechnen', '(6+10)/2*4', '32', 2, 'A = (a + c) : 2 · h = 32 cm²'),
  N('N26', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Rechteck hat die Seiten x und x + 3. Stelle einen Term für den Flächeninhalt auf und vereinfache ihn.', 'term', 'x*(x+3)', 'x^2+3*x', 2, 'A = x · (x + 3) = x² + 3x', None),
  N('N27', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Dreieck hat die Grundseite 2x und die Höhe x + 1. Stelle einen Term für den Flächeninhalt auf und vereinfache ihn.', 'term', '2*x*(x+1)/2', 'x^2+x', 2, 'A = 2x · (x + 1) : 2 = x² + x'),
  # Volumen und Oberfläche
  N('N28', R, 'Volumen und Oberfläche von Körpern', 'Ein Quader hat die Kanten 4 cm, 3 cm und 2 cm. Berechne das Volumen.', 'rechnen', '4*3*2', '24', 1, 'V = a · b · c = 24 cm³'),
  N('N29', R, 'Volumen und Oberfläche von Körpern', 'Ein Würfel hat die Kantenlänge 5 cm. Berechne die Oberfläche.', 'rechnen', '6*5^2', '150', 1, 'O = 6 · a² = 150 cm²'),
  N('N30', R, 'Volumen und Oberfläche von Körpern', 'Ein Quader hat die Kanten a, a und 2a. Stelle einen Term für das Volumen auf und vereinfache ihn.', 'term', 'a*a*2*a', '2*a^3', 2, 'V = a · a · 2a = 2a³'),
  N('N31', R, 'Volumen und Oberfläche von Körpern', 'Ein Prisma hat als Grundfläche ein Dreieck mit g = 6 cm und h = 4 cm. Die Höhe des Prismas ist 10 cm. Berechne das Volumen.', 'rechnen', '6*4/2*10', '120', 2, 'V = Grundfläche · Höhe = (6 · 4 : 2) · 10 = 120 cm³'),
  # Rationale Zahlen
  N('N32', Z, 'Rationale Zahlen – Vorzeichen', 'Berechne: (−3) · (−4) − 2 · 5', 'rechnen', '(-3)*(-4)-2*5', '2', 1, '12 − 10 = 2'),
  N('N33', Z, 'Rationale Zahlen – Vorzeichen', 'Berechne: −15 : 3 + (−2) · (−4)', 'rechnen', '-15/3+(-2)*(-4)', '3', 1, '−5 + 8 = 3'),
  N('N34', Z, 'Rationale Zahlen – Vorzeichen', 'Die Temperatur beträgt 4 °C und fällt um 9 Grad. Welche Temperatur herrscht danach?', 'rechnen', '4-9', '-5', 1, '4 − 9 = −5 °C'),
  # Terme vereinfachen
  N('N35', Z, 'Terme – vereinfachen', 'Vereinfache: 3(x + 4) − 2x', 'term', '3*(x+4)-2*x', 'x+12', 1, '3x + 12 − 2x = x + 12'),
  N('N36', Z, 'Terme – vereinfachen', 'Vereinfache: 5a − (2a − 3) + 4', 'term', '5*a-(2*a-3)+4', '3*a+7', 2, '5a − 2a + 3 + 4 = 3a + 7'),
  N('N37', Z, 'Terme – vereinfachen', 'Vereinfache: (6x − 9) : 3', 'term', '(6*x-9)/3', '2*x-3', 1, '6x : 3 − 9 : 3 = 2x − 3'),
  # Begründen
  N('N38', Z, 'Begründen und Beweisen mit Variablen', 'Begründe: Das Produkt zweier aufeinanderfolgender ungerader Zahlen ist ungerade.', 'begruenden', None, None, 2, 'Ungerade Zahlen haben die Form 2a+1 und 2a+3. Das Produkt (2a+1)(2a+3) = 4a² + 8a + 3 = 2(2a² + 4a + 1) + 1 ist ungerade.'),
  N('N39', Z, 'Begründen und Beweisen mit Variablen', 'Begründe: (2n + 1)² − 1 ist für jede natürliche Zahl n durch 4 teilbar.', 'begruenden', None, None, 3, '(2n+1)² − 1 = 4n² + 4n + 1 − 1 = 4n(n + 1). Da n(n + 1) eine ganze Zahl ist, ist der Term durch 4 teilbar.'),
  # Daten und Zufall
  N('N40', D, 'Mittelwert, Median und Häufigkeit', 'Berechne den Mittelwert der Zahlen 4, 7, 9, 12 und 8.', 'rechnen', '(4+7+9+12+8)/5', '8', 1, '40 : 5 = 8'),
  N('N41', D, 'Mittelwert, Median und Häufigkeit', 'Ein Würfel wird 50-mal geworfen. Die Sechs fällt 9-mal. Wie groß ist die relative Häufigkeit?', 'rechnen', '9/50', '0.18', 1, '9 : 50 = 0,18'),
  N('N42', D, 'Mittelwert, Median und Häufigkeit', 'Bestimme den Median der Zahlen 3, 5, 6, 8, 9, 10, 12.', 'rechnen', '8', '8', 1, 'Die mittlere von 7 geordneten Zahlen ist die 4. Zahl: 8.'),
]

def main():
    items = from_presentation() + NEW
    fehlend = sorted({a['thema'] for a in items} - set(KAPITEL_OF))
    assert not fehlend, f'Thema ohne Kapitel: {fehlend}'
    for a in items:
        a['kapitel'] = KAPITEL_OF[a['thema']]
    os.makedirs(os.path.join(ROOT, 'aufgaben'), exist_ok=True)
    json.dump({'version': 1, 'klasse': 7, 'bildungsplan': 'Bildungsplan Gymnasium Baden-Württemberg 2016 (Leitideen)',
               'hinweis': 'Kapitel nach den Überschriften Klasse 7 (Lambacher Schweizer BW). Feld leitidee: Leitideen des Bildungsplans.',
               'aufgaben': items},
              open(os.path.join(ROOT, 'aufgaben/aufgaben.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    # Übersicht
    from collections import OrderedDict
    by = OrderedDict()
    for k in KAPITEL:
        by[k] = OrderedDict()
    for a in items:
        by[a['kapitel']].setdefault(a['thema'], []).append(a)
    lines = ['# Aufgabensammlung Klasse 7 – Übersicht', '',
             f'Insgesamt **{len(items)} Aufgaben** ({len(from_presentation())} aus der Terme-Monopoly-PowerPoint, {len(NEW)} eigene).', '',
             '> Kapitel nach den Überschriften Klasse 7 (Lambacher Schweizer BW). Unterthemen folgen den Leitideen des Bildungsplans Gymnasium BW 2016.', '']
    for kap, themen in by.items():
        lines.append(f'## {kap}')
        lines.append('')
        for th, al in themen.items():
            lines.append(f'### {th} ({len(al)})')
            for a in al:
                kurz = re.sub(r'\(\((\w+)\)/\((\w+)\)\)', r'\1/\2', a['aufgabe'] or ' / '.join(a['aufgabeTex']))
                kurz = kurz.replace('\n', ' ')
                if len(kurz) > 110: kurz = kurz[:107] + '…'
                lines.append(f'- `{a["id"]}` ({a["typ"]}, Stufe {a["schwierigkeit"]}): {kurz}')
            lines.append('')
    open(os.path.join(ROOT, 'aufgaben/UEBERSICHT.md'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('Aufgaben:', len(items), '| Themen:', sum(len(v) for v in by.values()))

if __name__ == '__main__':
    main()
