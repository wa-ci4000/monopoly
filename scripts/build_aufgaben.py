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
  'Wahrscheinlichkeit – Laplace': KAPITEL[4],
  'Lineare Funktionen – Steigung und Funktionswerte': KAPITEL[5],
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

def schwer_score(q):
    """Rechenaufwand: Operatoren, Brüche, Klammern, Potenzen, Variablen."""
    text = ' '.join(q.get('promptLines') or []) + ' ' + ' '.join(q.get('formulaMl') or [])
    ops = len(re.findall(r'[+\-*/^]', text))
    score = ops * 0.5
    score += 1.5 if ('frac' in text or '/' in text) else 0
    score += 1 if ('^' in text or '{2}' in text or 'x²' in text) else 0
    score += 0.5 * text.count('(')
    score += 0.5 * len(set(re.findall(r'[a-z]', text)))
    if q['kind'] == 'term':
        score += 1
    return score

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
            'schwierigkeit': None,
            '_score': schwer_score(q),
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

# ---- Text/Formel-Umwandlung für die Aufgabensammlung ----
# Wörter mit Ziffern oder Rechenzeichen werden als Formel gesetzt, alles andere als Text.
_MATH_OPS = {':', '+', '−', '-', '·', '*', '=', '/', '(', ')', '^'}
_VARS = {'x', 'y', 'a', 'b', 'c', 'n'}

def _is_math_core(w):
    if not w:
        return False
    if w in _VARS:
        return True
    if not re.search(r'\d|[+\-−·*/=:^]', w):
        return False
    return re.fullmatch(r'[0-9.,()\-−+·*/:^=²°%xyabcn]+', w) is not None

def _latex_math(c):
    c = c.replace('−', '-').replace('·', r'\cdot ').replace('*', r'\cdot ').replace(':', r'\div ')
    c = c.replace('%', r'\%').replace('°', r'^{\circ}').replace('²', '^{2}')
    c = re.sub(r'(\d),(\d)', r'\1{,}\2', c)            # Dezimalkomma ohne Zwischenabstand
    c = re.sub(r'([0-9a-z]+)/([0-9a-z]+)', lambda m: '\\frac{' + m.group(1) + '}{' + m.group(2) + '}', c)
    return c

def _esc_text(t):
    return (t.replace('\\', r'\textbackslash{}').replace('&', r'\&').replace('%', r'\%')
             .replace('$', r'\$').replace('#', r'\#').replace('_', r'\_'))

def to_lines(s):
    """Zerlegt einen Satz in gemischte LaTeX-Zeilen: Text in \text{}, Formeln als Formeln."""
    out = []
    for sentence in re.split(r'(?<=[.!?])\s+(?=[A-ZÄÖÜ(])', s.strip()):
        pieces = []  # (art, text)
        for w in sentence.split(' '):
            if not w:
                continue
            m = re.match(r'^(.*?)([.,;:!?]*)$', w)
            core, punct = m.group(1), m.group(2)
            if core and _is_math_core(core):
                pieces.append(('m', _latex_math(core)))
                if punct and punct != ':':
                    pieces.append(('t', punct))
            elif not core and w in _MATH_OPS:
                pieces.append(('m', _latex_math(w)))
            else:
                pieces.append(('t', w))
        line, run, kind = [], [], None
        def flush():
            if not run:
                return
            if kind == 't':
                line.append(r'\text{' + _esc_text(' '.join(run)) + '}')
            else:
                line.append(' '.join(run))
        for k, txt in pieces:
            if k != kind:
                flush()
                run, kind = [], k
            run.append(txt)
        flush()
        out.append(' '.join(line))
    return out

def N(id_, leitidee, thema, aufgabe, typ, formel, antwort, schwer, loesung, tex=None):
    return {
        'id': id_, 'quelle': 'eigene Aufgabe', 'leitidee': leitidee, 'thema': thema, 'kapitel': None,
        'typ': typ, 'schwierigkeit': schwer, 'aufgabe': aufgabe,
        'aufgabeTex': tex or to_lines(aufgabe), 'figur': None,
        'formel': formel, 'antwort': antwort, 'loesungTex': to_lines(loesung), 'hinweis': None,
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
  # ---- Stufe 1 (vordere Felder) ----
  N('N43', Z, 'Prozentrechnung – Grundaufgaben', 'Berechne 25 % von 80.', 'rechnen', '0.25*80', '20', 1, '0,25 · 80 = 20'),
  N('N44', F, 'Proportionale Zuordnungen', 'Ein Heft kostet 1,20 €. Was kosten 7 Hefte?', 'rechnen', '1.2*7', '8.4', 1, '7 · 1,20 € = 8,40 €'),
  N('N45', Z, 'Rationale Zahlen – Rechnen mit negativen Zahlen', 'Berechne: 7 · (−3)', 'rechnen', '7*(-3)', '-21', 1, '7 · (−3) = −21'),
  N('N46', Z, 'Rationale Zahlen – Brüche addieren und subtrahieren', 'Berechne: 3/4 + 1/8', 'rechnen', '3/4+1/8', '7/8', 1, '6/8 + 1/8 = 7/8'),
  N('N47', Z, 'Rationale Zahlen – Klammern und Vorzeichen', 'Berechne: 12 − (−5)', 'rechnen', '12-(-5)', '17', 1, '12 + 5 = 17'),
  N('N48', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Rechteck hat die Seiten 7 cm und 4 cm. Berechne den Flächeninhalt.', 'rechnen', '7*4', '28', 1, 'A = 7 · 4 = 28 cm²'),
  N('N49', R, 'Winkel an Geraden und Dreiecken', 'Ein Dreieck hat die Winkel 60° und 70°. Wie groß ist der dritte Winkel?', 'rechnen', '180-60-70', '50', 1, '180° − 60° − 70° = 50°'),
  N('N50', D, 'Wahrscheinlichkeit – Laplace', 'Ein Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für eine 2?', 'rechnen', '1/6', '1/6', 1, '1 günstiges Ergebnis von 6 gleich wahrscheinlichen: P = 1/6'),
  N('N51', Z, 'Lineare Gleichungen', 'Löse die Gleichung: 2x = 14', 'rechnen', '14/2', '7', 1, 'x = 14 : 2 = 7'),
  N('N52', F, 'Zahlenfolgen – Bildungsgesetz finden', 'Die Folge 3, 7, 11, 15, … hat das Bildungsgesetz a(n) = 4n − 1. Welches Glied steht an der 6. Stelle?', 'rechnen', '4*6-1', '23', 1, 'a(6) = 4 · 6 − 1 = 23'),
  # ---- Stufe 2 (mittlere Felder) ----
  N('N53', Z, 'Zinsrechnung', 'Ein Kapital von 2500 € wird 2 Jahre lang mit 4 % verzinst (einfache Zinsen). Wie hoch sind die Zinsen?', 'rechnen', '2500*0.04*2', '200', 2, '2500 · 0,04 · 2 = 200 €'),
  N('N54', Z, 'Prozentrechnung – Grundaufgaben', 'Ein Artikel kostet 65 €. Er wird um 30 % reduziert. Wie viel kostet er jetzt?', 'rechnen', '65*0.7', '45.5', 2, '65 · 0,70 = 45,50 €'),
  N('N55', Z, 'Prozentrechnung – Grundaufgaben', 'Ein Betrag von 240 € wird um 15 % erhöht. Wie hoch ist der neue Betrag?', 'rechnen', '240*1.15', '276', 2, '240 · 1,15 = 276 €'),
  N('N56', Z, 'Prozentrechnung – Grundaufgaben', '45 ist 15 % von einer Zahl. Wie groß ist diese Zahl?', 'rechnen', '45/0.15', '300', 2, '45 : 0,15 = 300'),
  N('N57', Z, 'Terme – Werte berechnen', 'Berechne: (−2)² − 3 · (−4)', 'rechnen', '(-2)^2-3*(-4)', '16', 2, '4 + 12 = 16'),
  N('N58', Z, 'Rationale Zahlen – Potenzen und Rechenreihenfolge', 'Berechne: (−3/4) · (−8/9) : (−2)', 'rechnen', '(-3/4)*(-8/9)/(-2)', '-1/3', 2, '(2/3) : (−2) = −1/3'),
  N('N59', Z, 'Rechengesetze – geschickt rechnen', 'Berechne geschickt: 25 · 17 · 4', 'rechnen', '25*17*4', '1700', 2, '(25 · 4) · 17 = 100 · 17 = 1700'),
  N('N60', Z, 'Terme – vereinfachen', 'Vereinfache: 4(2x − 3) − 3(x + 1)', 'term', '4*(2x-3)-3*(x+1)', '5x-15', 2, '8x − 12 − 3x − 3 = 5x − 15'),
  N('N61', Z, 'Terme – vereinfachen', 'Vereinfache: (3x² − 2x) + (x² + 5x)', 'term', '(3*x^2-2*x)+(x^2+5*x)', '4x^2+3x', 2, '3x² + x² − 2x + 5x = 4x² + 3x'),
  N('N62', Z, 'Lineare Gleichungen', 'Löse die Gleichung: 3(x − 4) = 2x + 1', 'rechnen', '(1+3*4)', '13', 2, '3x − 12 = 2x + 1, also x = 13'),
  N('N63', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Trapez hat die parallelen Seiten 5 cm und 9 cm und die Höhe 6 cm. Berechne den Flächeninhalt.', 'rechnen', '(5+9)/2*6', '42', 2, 'A = (5 + 9) : 2 · 6 = 42 cm²'),
  N('N64', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Dreieck hat die Grundseite 12 cm und die Höhe (x + 2) cm. Stelle einen Term für den Flächeninhalt auf und vereinfache ihn.', 'term', '12*(x+2)/2', '6x+12', 2, 'A = 12 · (x + 2) : 2 = 6x + 12'),
  N('N65', R, 'Volumen und Oberfläche von Körpern', 'Ein Quader hat die Kanten 5 cm, 4 cm und 3 cm. Berechne die Oberfläche.', 'rechnen', '2*(5*4+5*3+4*3)', '94', 2, 'O = 2 · (20 + 15 + 12) = 94 cm²'),
  N('N66', D, 'Wahrscheinlichkeit – Laplace', 'Zwei faire Münzen werden geworfen. Wie groß ist die Wahrscheinlichkeit, dass beide Kopf zeigen?', 'rechnen', '1/2*1/2', '1/4', 2, 'P = 1/2 · 1/2 = 1/4'),
  N('N67', D, 'Mittelwert, Median und Häufigkeit', 'Bestimme den Median der Zahlen 3, 9, 4, 7, 12, 1.', 'rechnen', '(4+7)/2', '5.5', 2, 'Geordnet: 1, 3, 4, 7, 9, 12. Median = (4 + 7) : 2 = 5,5'),
  N('N68', R, 'Winkel an Geraden und Dreiecken', 'Ein Winkel misst 47°. Wie groß ist sein Nebenwinkel?', 'rechnen', '180-47', '133', 2, '180° − 47° = 133°'),
  N('N69', D, 'Wahrscheinlichkeit – Laplace', 'Ein Glücksrad hat 8 gleich große Felder, 3 davon sind rot. Wie groß ist die Wahrscheinlichkeit, rot zu treffen?', 'rechnen', '3/8', '3/8', 2, '3 günstige von 8 Feldern: P = 3/8'),
  N('N70', F, 'Lineare Funktionen – Steigung und Funktionswerte', 'Eine Gerade geht durch die Punkte (0|1) und (2|5). Wie groß ist ihre Steigung?', 'rechnen', '(5-1)/(2-0)', '2', 2, 'm = (5 − 1) : (2 − 0) = 2'),
  N('N71', F, 'Proportionale Zuordnungen', 'Mit 12 Arbeitern dauert eine Baustelle 28 Tage. Wie viele Arbeiter braucht man für 16 Tage?', 'rechnen', '12*28/16', '21', 2, 'Antiproportional: 12 · 28 = 336, 336 : 16 = 21 Arbeiter'),
  N('N72', Z, 'Prozentrechnung – Grundaufgaben', 'Ein Preis von 200 € wird zuerst um 10 % gesenkt und danach um 10 % erhöht. Wie teuer ist er am Ende?', 'rechnen', '200*0.9*1.1', '198', 2, '200 · 0,9 · 1,1 = 198 €'),
  N('N73', Z, 'Lineare Gleichungen', 'Löse die Gleichung: x/4 − 3 = 5', 'rechnen', '(5+3)*4', '32', 2, 'x/4 = 8, also x = 32'),
  # ---- Stufe 3 (hintere Felder) ----
  N('N74', Z, 'Lineare Gleichungen', 'Löse die Gleichung: 3(2x − 1) − 2(x + 4) = 5x − 13', 'rechnen', '(13-11)/(5-4)', '2', 3, 'Linke Seite: 4x − 11. Also 4x − 11 = 5x − 13, somit x = 2.'),
  N('N75', Z, 'Lineare Gleichungen', 'Löse die Gleichung: x/2 + x/3 = 10', 'rechnen', '10*6/5', '12', 3, 'Gemeinsamer Nenner 6: 5x/6 = 10, also x = 12'),
  N('N76', Z, 'Terme – vereinfachen', 'Vereinfache: (x/2 − 1/3) · 6', 'term', '(x/2-1/3)*6', '3x-2', 3, '3x − 2'),
  N('N77', Z, 'Terme – vereinfachen', 'Vereinfache: (a + b)² − (a − b)²', 'term', '(a+b)^2-(a-b)^2', '4*a*b', 3, '(a² + 2ab + b²) − (a² − 2ab + b²) = 4ab'),
  N('N78', Z, 'Terme – vereinfachen', 'Vereinfache: 3x(x − 2) − 2(x² − 4x)', 'term', '3*x*(x-2)-2*(x^2-4*x)', 'x^2+2x', 3, '3x² − 6x − 2x² + 8x = x² + 2x'),
  N('N79', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Quadrat hat die Seitenlänge (x + 1). Man entfernt ein Quadrat der Seitenlänge x. Stelle einen Term für die verbleibende Fläche auf und vereinfache ihn.', 'term', '(x+1)^2-x^2', '2x+1', 3, '(x + 1)² − x² = x² + 2x + 1 − x² = 2x + 1'),
  N('N80', R, 'Volumen und Oberfläche von Körpern', 'Ein Würfel hat die Kante a, ein Quader hat die Kanten a, a und 3a. Stelle einen Term für die Summe ihrer Volumina auf und vereinfache ihn.', 'term', 'a^3+a*a*3*a', '4a^3', 3, 'a³ + 3a³ = 4a³'),
  N('N81', R, 'Volumen und Oberfläche von Körpern', 'Ein Quader hat die Kanten a, 2a und 3a. Stelle einen Term für die Oberfläche auf und vereinfache ihn.', 'term', '2*(a*2*a+a*3*a+2*a*3*a)', '22a^2', 3, 'O = 2 · (2a² + 3a² + 6a²) = 22a²'),
  N('N82', R, 'Winkel an Geraden und Dreiecken', 'Im Dreieck gilt: Der erste Winkel ist doppelt so groß wie β, der dritte Winkel ist dreimal so groß wie β. Wie groß ist β?', 'rechnen', '180/6', '30', 3, 'β + 2β + 3β = 6β = 180°, also β = 30°'),
  N('N83', D, 'Wahrscheinlichkeit – Laplace', 'Zwei faire Würfel werden gleichzeitig geworfen. Wie groß ist die Wahrscheinlichkeit für die Augensumme 7?', 'rechnen', '6/36', '1/6', 3, 'Günstig sind (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 von 36 Fällen, also 1/6'),
  N('N84', D, 'Mittelwert, Median und Häufigkeit', 'Der Mittelwert von vier Zahlen ist 12. Drei der Zahlen sind 10, 14 und 9. Wie lautet die vierte Zahl?', 'rechnen', '4*12-(10+14+9)', '15', 3, 'Summe aller vier: 4 · 12 = 48. Die vierte Zahl ist 48 − 33 = 15.'),
  N('N85', F, 'Zahlenfolgen – Bildungsgesetz finden', 'Eine Zahlenfolge hat das Bildungsgesetz a(n) = 4n − 3. Welche Nummer n hat das Glied 45?', 'rechnen', '(45+3)/4', '12', 3, '4n − 3 = 45, also 4n = 48 und n = 12'),
  N('N86', F, 'Lineare Funktionen – Steigung und Funktionswerte', 'Gegeben ist f(x) = 2x − 5. Berechne f(−3).', 'rechnen', '2*(-3)-5', '-11', 3, 'f(−3) = 2 · (−3) − 5 = −11'),
  N('N87', F, 'Lineare Funktionen – Steigung und Funktionswerte', 'Eine lineare Funktion hat f(0) = 4 und die Steigung −3. Berechne f(5).', 'rechnen', '4-3*5', '-11', 3, 'f(x) = −3x + 4, also f(5) = −15 + 4 = −11'),
  N('N88', Z, 'Terme – Klammern auflösen', 'Vereinfache: −2(3a − 4b) + 5(a − 2b)', 'term', '-2*(3*a-4*b)+5*(a-2*b)', '-a-2b', 3, '−6a + 8b + 5a − 10b = −a − 2b'),
  N('N89', Z, 'Terme – vereinfachen mit Brüchen', 'Vereinfache: (2x + 3)/2 + (x − 1)/3', 'term', '(2*x+3)/2+(x-1)/3', '4/3*x+7/6', 3, 'Gemeinsamer Nenner 6: (6x + 9 + 2x − 2)/6 = (8x + 7)/6 = 4/3 x + 7/6'),
  N('N90', Z, 'Terme – vereinfachen mit Ausklammern', 'Vereinfache den Bruch: (6x² − 9x) : 3x', 'term', '(6*x^2-9*x)/(3*x)', '2x-3', 3, '(6x² − 9x) : 3x = 2x − 3 (für x ≠ 0)'),
  N('N91', R, 'Flächeninhalt von Dreieck und Viereck', 'Ein Dreieck hat die Grundseite (2a + 4) und die Höhe 3a. Stelle einen Term für den Flächeninhalt auf und vereinfache ihn.', 'term', '(2*a+4)*3*a/2', '3a^2+6a', 3, 'A = (2a + 4) · 3a : 2 = 3a² + 6a'),
  N('N92', Z, 'Lineare Gleichungen', 'Löse die Gleichung: 5 − 2(x − 3) = 3x − 1', 'rechnen', '(5+6+1)/5', '12/5', 3, '5 − 2x + 6 = 3x − 1, also 12 = 5x und x = 12/5'),
  N('N93', Z, 'Rationale Zahlen – Potenzen und Rechenreihenfolge', 'Berechne: 2 − 3 · (−2)² + (−1)³', 'rechnen', '2-3*(-2)^2+(-1)^3', '-11', 3, '2 − 3 · 4 + (−1) = 2 − 12 − 1 = −11'),
  N('N94', Z, 'Rationale Zahlen – Brüche und Dezimalzahlen', 'Berechne: 1,5 : (3/4) − 0,8 · 2/5', 'rechnen', '1.5/(3/4)-0.8*2/5', '1.68', 3, '1,5 : 0,75 = 2; 0,8 · 0,4 = 0,32; 2 − 0,32 = 1,68'),
  N('N95', D, 'Wahrscheinlichkeit – Laplace', 'In einer Urne liegen 4 rote und 6 blaue Kugeln. Wie groß ist die Wahrscheinlichkeit, eine rote Kugel zu ziehen?', 'rechnen', '4/10', '2/5', 2, '4 von 10 Kugeln: P = 4/10 = 2/5'),
  N('N96', F, 'Proportionale Zuordnungen', 'Ein Fahrzeug fährt mit konstant 80 km/h. Welche Strecke legt es in 2,5 Stunden zurück?', 'rechnen', '80*2.5', '200', 1, 's = v · t = 80 · 2,5 = 200 km'),
]

def main():
    items = from_presentation() + NEW
    # Präsentationsaufgaben nach Rechenaufwand in drei gleich große Stufen teilen
    pres = sorted([a for a in items if a['id'].startswith('P')], key=lambda a: (a['_score'], a['id']))
    for i, a in enumerate(pres):
        a['schwierigkeit'] = 1 if i < len(pres) / 3 else (2 if i < 2 * len(pres) / 3 else 3)
    for a in items:
        a.pop('_score', None)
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
