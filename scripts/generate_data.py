"""
Erzeugt die Datendateien für die App aus der Mathe-Monopoly-PowerPoint.
Aufruf:
  mkdir -p /tmp/pptx && unzip -q Monopoly.pptx -d /tmp/pptx
  python3 scripts/generate_data.py Monopoly.pptx /tmp/pptx build/data
Ergebnis: build/data/{board,questions,events}.json und build/data/fig/*.png.
Die JSON-Dateien nach src/data/ kopieren, die Bilder nach public/fig/.
Die Figuren (scripts/assets/fig_*.png) wurden aus einer Folienvorschau ausgeschnitten.
"""
import re, json, sys, unicodedata, os, shutil
from lxml import etree
from pptx import Presentation

PPTX, BASE, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
NS = {'a':'http://schemas.openxmlformats.org/drawingml/2006/main',
      'p':'http://schemas.openxmlformats.org/presentationml/2006/main',
      'm':'http://schemas.openxmlformats.org/officeDocument/2006/math',
      'r':'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
M='{%s}'%NS['m']; A='{%s}'%NS['a']; P='{%s}'%NS['p']; R='{%s}'%NS['r']

def nfkc(s): return unicodedata.normalize('NFKC', s)

def esc_text(s):
    return s.replace('\\','\\textbackslash{}').replace('&','\\&').replace('%','\\%').replace('$','\\$').replace('#','\\#').replace('_','\\_').replace('{','\\{').replace('}','\\}')

# ---------- OMML ----------
def tex(el):
    t = el.tag
    if t == M+'r':
        s = ''.join(x.text or '' for x in el.iter(M+'t'))
        s = nfkc(s).replace('−','-').replace('∙','\\cdot ').replace(':', '\\div ')
        return s
    if t == M+'f':   return '\\frac{%s}{%s}' % (tex(el.find(M+'num')), tex(el.find(M+'den')))
    if t == M+'sSup': return '{%s}^{%s}' % (tex(el.find(M+'e')), tex(el.find(M+'sup')))
    if t == M+'sSub': return '{%s}_{%s}' % (tex(el.find(M+'e')), tex(el.find(M+'sub')))
    if t == M+'rad':  return '\\sqrt{%s}' % tex(el.find(M+'e'))
    if t == M+'d':    return '\\left(%s\\right)' % ','.join(tex(e) for e in el.findall(M+'e'))
    if t == M+'bar':  return tex(el.find(M+'e'))
    return ''.join(tex(c) for c in el)

def ml(el):
    """Ausdruck im Format des Auswertungsmoduls (Klammern, *, /, ^)."""
    t = el.tag
    if t == M+'r':
        s = ''.join(x.text or '' for x in el.iter(M+'t'))
        return nfkc(s).replace('−','-').replace('∙','*').replace('×','*')
    if t == M+'f':   return '((%s)/(%s))' % (ml(el.find(M+'num')), ml(el.find(M+'den')))
    if t == M+'sSup':return '((%s)^(%s))' % (ml(el.find(M+'e')), ml(el.find(M+'sup')))
    if t == M+'d':   return '(%s)' % ','.join(ml(e) for e in el.findall(M+'e'))
    return ''.join(ml(c) for c in el)

def para_parts(p):
    parts = []
    for ch in p:
        if ch.tag == A+'r':
            t = ch.find(A+'t'); parts.append(('text', (t.text or '') if t is not None else ''))
        elif ch.tag == A+'br': parts.append(('text', ' '))
        elif ch.tag == M+'oMath': parts.append(('math', ch))
        elif ch.tag == M+'oMathPara':
            for o in ch.findall(M+'oMath'): parts.append(('math', o))
        elif ch.tag.endswith('}m'):
            for o in ch.iter(M+'oMath'): parts.append(('math', o))
    return parts

def paragraphs(shape):
    txb = shape.find('.//'+P+'txBody')
    out = []
    if txb is None: return out
    for p in txb.iter(A+'p'):
        lat, mlx, plain = [], [], []
        for kind, v in para_parts(p):
            if kind == 'text':
                s = nfkc(v)
                plain.append(s); lat.append('\\text{%s}' % esc_text(s) if s.strip() else ''); mlx.append(s)
            else:
                plain.append(nfkc(ml(v))); lat.append(tex(v)); mlx.append(ml(v))
        p_plain = ''.join(plain).strip()
        p_latex = ''.join(lat).strip()
        p_ml = nfkc(''.join(mlx)).strip()
        if p_plain:
            out.append({'plain': re.sub(r'\s+', ' ', p_plain), 'latex': p_latex, 'ml': p_ml,
                        'math': any(k=='math' for k,_ in para_parts(p))})
    return out


# ---- Umformulierung: Begründungen/Klammern als eindeutige Zahleneingabe ----
# Original-Aufgaben verlangen eine Begründung, die man nur selbst bewerten kann.
# Hier wird jede Aufgabe so gestellt, dass genau eine Zahl die Antwort ist.
# Die Formeln bleiben (soweit möglich) aus dem Original.
def _ausklammern(formula_latex, rhs, answer):
    return {
        'prompt': 'Klammere die Zahl mit dem größtmöglichen Betrag aus (ohne Brüche). Gib die ausgeklammerte Zahl (positiv) an.',
        'lines': ['\\text{Klammere die Zahl mit dem größtmöglichen Betrag aus (ohne Brüche).}',
                  '\\text{Gib die ausgeklammerte Zahl (positiv) an.}', formula_latex],
        'answer': answer,
        'solution': [f'{formula_latex}={rhs}', f'\\text{{Antwort: {answer}}}'],
    }

def _kaestchen(formula_latex, answer, solution_latex):
    return {
        'prompt': 'Welche Zahl steht im Kästchen, damit die Gleichung stimmt?',
        'lines': ['\\text{Welche Zahl steht im Kästchen, damit die Gleichung stimmt?}', formula_latex],
        'answer': answer,
        'solution': solution_latex + [f'\\text{{Antwort: {answer}}}'],
    }

REWRITE = {
  97: _ausklammern('15x-25', '5\\left(3x-5\\right)', '5'),
  98: _ausklammern('21x-14', '7\\left(3x-2\\right)', '7'),
  99: _ausklammern('33+22x', '11\\left(3+2x\\right)', '11'),
  100: _ausklammern('-17c+51', '17\\left(-c+3\\right)', '17'),
  101: _ausklammern('-18b-27', '9\\left(-2b-3\\right)', '9'),
  102: _ausklammern('81a+153', '9\\left(9a+17\\right)', '9'),
  111: _kaestchen('3\\left(x+\\square\\right)+10=3x-5', '-5', ['3\\left(x-5\\right)+10=3x-15+10=3x-5']),
  112: _kaestchen('x-\\left(3+\\square\\right)+2x=3x-5', '2', ['x-\\left(3+2\\right)+2x=3x-5']),
  113: _kaestchen('\\frac{1}{2}\\cdot \\left(10x-4\\right)-\\left(2x+\\square\\right)=3x-5', '3',
                  ['\\frac{1}{2}\\cdot \\left(10x-4\\right)-\\left(2x+3\\right)=5x-2-2x-3=3x-5']),
  114: _kaestchen('2\\cdot \\left(6x+\\square\\right)-3\\cdot \\left(3x+5\\right)=3x-5', '5',
                  ['2\\cdot \\left(6x+5\\right)-3\\cdot \\left(3x+5\\right)=12x+10-9x-15=3x-5']),
  116: {
    'prompt': 'Berechne das Produkt aus t und q.',
    'lines': ['\\text{Die Gleichung gilt für alle x. Berechne das Produkt aus t und q.}',
              't\\cdot \\left(2x+q\\right)=-6x+12'],
    'answer': '12',
    'solution': ['2t=-6 \\Rightarrow t=-3', '\\text{Konstantes Glied: } tq=12 \\Rightarrow q=-4', '\\text{Also } t\\cdot q=12'],
  },
  125: _kaestchen('a+\\left(a+1\\right)+\\left(a-1\\right)=\\square\\cdot a', '3',
                  ['a+\\left(a+1\\right)+\\left(a-1\\right)=a+a+1+a-1=3a']),
  126: _kaestchen('a+\\left(a+1\\right)+\\left(a+2\\right)+\\left(a+3\\right)=4a+\\square', '6',
                  ['a+\\left(a+1\\right)+\\left(a+2\\right)+\\left(a+3\\right)=4a+6']),
  127: _kaestchen('a+\\left(a+1\\right)=2a+\\square', '1', ['a+\\left(a+1\\right)=2a+1']),
  128: {
    'prompt': 'Das Wievielfache der Zahl ist das Ergebnis?',
    'lines': ['\\text{Das Dreifache einer natürlichen Zahl wird mit 2/15 multipliziert, das Ergebnis wird verfünffacht.}',
              '\\text{Das Wievielfache der Zahl ist das Ergebnis?}'],
    'answer': '2',
    'solution': ['\\left(\\left(a\\cdot 3\\right)\\cdot \\frac{2}{15}\\right)\\cdot 5=a\\cdot 2', '\\text{Antwort: 2 (das Doppelte der Zahl)}'],
  },
  129: {
    'prompt': 'Das Wievielfache der Ausgangszahl ist das Ergebnis?',
    'lines': ['\\text{Eine Zahl wird verdreifacht, 1 subtrahiert, durch 3 geteilt und anschließend 1/3 addiert.}',
              '\\text{Das Wievielfache der Ausgangszahl ist das Ergebnis?}'],
    'answer': '1',
    'solution': ['\\frac{3a-1}{3}+\\frac{1}{3}=\\frac{3a}{3}=a', '\\text{Antwort: 1 (das Ergebnis ist immer die Ausgangszahl)}'],
  },
}

# ---------- slides ----------
def load(n): return etree.parse(f'{BASE}/ppt/slides/slide{n}.xml').getroot()
def rels(n):
    r = etree.parse(f'{BASE}/ppt/slides/_rels/slide{n}.xml.rels').getroot()
    return {x.get('Id'): x.get('Target') for x in r}
def named(root):
    d = {}
    for sp in root.iter(P+'sp'):
        nv = sp.find('.//'+P+'cNvPr')
        if nv is not None: d.setdefault(nv.get('name'), sp)
    return d
def links(root, rm):
    out = {}
    for sp in root.iter(P+'sp'):
        nv = sp.find('.//'+P+'cNvPr'); h = sp.find('.//'+A+'hlinkClick')
        if nv is None or h is None: continue
        tgt = rm.get(h.get(R+'id'), '')
        m = re.search(r'slide(\d+)\.xml', tgt)
        if m: out.setdefault(nv.get('name'), int(m.group(1)))
    return out

# ---------- board ----------
# Ring of 22 fields, clockwise order starting at Los (bottom-right corner).
# Verified against label coordinates on slide 2.
RING = [
 {'id':'los',    'name':'Los',               'type':'corner-start'},
 {'id':'zimmern','name':'Zimmern',           'type':'town','color':'orange','slide':11},
 {'id':'ereignis','name':'Ereignisfeld',     'type':'event'},
 {'id':'grossdeinbach','name':'Großdeinbach','type':'town','color':'orange','slide':18},
 {'id':'durlangen','name':'Durlangen',       'type':'town','color':'blue','slide':25},
 {'id':'alfdorf','name':'Alfdorf',           'type':'town','color':'blue','slide':32},
 {'id':'rechberg','name':'Rechberg',         'type':'town','color':'blue','slide':39},
 {'id':'gefaengnis','name':'Gefängnis',      'type':'jail'},
 {'id':'rehnenhof','name':'Rehnenhof-Wetzgau','type':'town','color':'purple','slide':46},
 {'id':'lindach','name':'Lindach',           'type':'town','color':'purple','slide':53},
 {'id':'mutlangen','name':'Mutlangen',       'type':'town','color':'purple','slide':60},
 {'id':'frei',   'name':'Frei Parken',       'type':'free'},
 {'id':'hussenhofen','name':'Hussenhofen',   'type':'town','color':'red','slide':67},
 {'id':'herlighofen','name':'Herlikofen',   'type':'town','color':'red','slide':75},
 {'id':'bettringen','name':'Bettringen',     'type':'town','color':'red','slide':82},
 {'id':'bargau', 'name':'Bargau',            'type':'town','color':'yellow','slide':89},
 {'id':'degenfeld','name':'Degenfeld',       'type':'town','color':'yellow','slide':96},
 {'id':'spraitbach','name':'Spraitbach',     'type':'town','color':'yellow','slide':103},
 {'id':'goto-jail','name':'Gehen Sie ins Gefängnis','type':'goto-jail'},
 {'id':'waldstetten','name':'Waldstetten',   'type':'town','color':'green','slide':110},
 {'id':'strassdorf','name':'Straßdorf',      'type':'town','color':'green','slide':117},
 {'id':'schwaebisch','name':'Schwäbisch Gmünd','type':'town','color':'green','slide':124},
]
assert len(RING) == 22
TOWN_SLIDES = {f['slide']: i for i, f in enumerate(RING) if f.get('slide')}

# ---------- Einheiten in den Ortsinfos vereinheitlichen ----------
def normalize_info_value(key, value):
    v = value.replace('\xa0', ' ')
    v = re.sub(r'\s+', ' ', v).strip()
    # Hochzahlen: km2 / m2 -> km² / m² (Fläche, Einwohnerdichte)
    v = re.sub(r'\b(km|m)2\b', lambda m: m.group(1) + '²', v)
    if key.startswith('Höhe'):
        # Höhe immer als "… m ü. NHN"; Spannen in Klammern bleiben erhalten
        v = v.replace('ü. NN', 'ü. NHN')
        m = re.match(r'^([\d–\- ]+?)\s*\(([\d–\-]+)\)\s*m(?:\s*ü\. NHN)?$', v)
        if m:
            v = f'{m.group(1).strip()} m ü. NHN (Spanne {m.group(2)} m)'
        elif re.match(r'^[\d–\-]+ m$', v):
            v = v + ' ü. NHN'
        elif re.match(r'^[\d–\-]+ m ü\. NHN$', v):
            pass
    return v

def normalize_info(rows):
    return [[k, normalize_info_value(k, v)] for k, v in rows]

# ---------- infos per town (table on info slide) ----------
prs = Presentation(PPTX)
towns_out = []
questions_out = []
flagged = {}  # slide -> reason, für korrigierte Lösungen (Original-Lösung in Daten vermerkt)

# Overrides: korrigierte Antworten (Original-Folie enthält nachweisbar falsche Lösung)
ANSWER_OVERRIDE = {130: ('0', None), 73: ('42*b+152', None)}
CORRECTIONS = {
  33:  ('3',          'Originallösung 6/5. Nachrechnung: 3/5 · (3/2 + 7/2) = 3/5 · 5 = 3.'),
  42:  ('19',         'Originallösung 15. Nachrechnung: (9/4 − 2/3) · (25/2 − 1/2) = 19/12 · 12 = 19.'),
  55:  ('37/2',       'Originallösung −16,5. Nachrechnung: 5,8 − (4,8 − 17,5) = 5,8 + 12,7 = 18,5.'),
  68:  ('5*x+75',     'Originallösung 62,5 + 5x. Nachrechnung: 10·x + 5·(15 − x) = 5x + 75.'),
  78:  ('-4*x+7/5',   'Originallösung −3x + 7/5. Nachrechnung: (−1,7 + 0,6 − 2,9)·x = −4x, konstant 7/5.'),
  92:  ('3/2*x+1/2',  'Originallösung 3/4x + 1/2. Nachrechnung: −3/8 · (−4x) = 3/2 x.'),
  123: ('3*(n-1)',    'Originallösung 2·(n−1). Die Zahlenreihe 0, 3, 6, … hat die Differenz 3; Tipp: für n = 2 muss 3 herauskommen.'),
}
# Folien ohne Lösungsbubble im Original: Lösung wurde nachgerechnet
COMPUTED = {13:'3', 21:'2', 22:'3', 27:'2', 30:'4', 34:'2', 36:'3', 43:'3', 45:'5'}

PROOF_PREFIX = ('Begründe', 'Zeige', 'Klammere', 'Setze Klammern', 'Welche Zahlen', 'Das Dreifache')
TERM_PREFIX  = ('Stelle einen Term', 'Stelle für die Zahlenreihe', 'Vereinfache den Term', 'Eine Taxifahrt')

def kind_of(prompt):
    if prompt.startswith(PROOF_PREFIX) or 'Zeige, dass' in prompt or 'Begründe, dass' in prompt:
        return 'proof'
    if prompt.startswith(TERM_PREFIX): return 'term'
    return 'calc'

def answer_from_solution(sol_paras):
    """Ableitung der Antwort aus der letzten Lösungszeile (nach '=' bzw. ':')."""
    last = sol_paras[-1]['ml']
    if '=' in last:
        last = last.split('=')[-1]
    elif 'Vereinfacht:' in last:
        last = last.split('Vereinfacht:',1)[1]
    elif len(last.split()) > 1 and re.fullmatch(r'[-\d.,/()]+', last.split()[-1]):
        # Beschriftung + Zahl in einer Zeile (z.B. "AG+ und KG+ 21,8")
        last = last.split()[-1]
    last = last.split(' oder ')[0].strip()
    last = re.sub(r'(\d),(\d)', r'\1.\2', last)
    return last

def info_table(slide_no):
    s = prt_slide = prs.slides[slide_no-1]
    for sh in s.shapes:
        if sh.has_table:
            rows = []
            for r in sh.table.rows:
                cells = [c.text.replace('\n',' ').replace('\xa0',' ').replace('\x0b',' ').strip() for c in r.cells]
                if any(cells): rows.append(cells)
            return rows
    return []

for slide_no, ring_idx in sorted(TOWN_SLIDES.items(), key=lambda kv: kv[1]):
    town = RING[ring_idx]
    root = load(slide_no); rm = rels(slide_no); lk = links(root, rm)
    dice = {}
    for k in range(1, 7):
        tgt = lk.get(f'Textfeld {4+k}')
        # Blockstruktur: Infofolie n, Aufgaben n+1..n+6. Abweichende Links werden korrigiert.
        if tgt != slide_no + k:
            print(f'  Hinweis: Folie {slide_no} Würfel {k} verlinkt auf {tgt}, verwende {slide_no+k}')
            tgt = slide_no + k
        dice[k] = tgt
    info = normalize_info(info_table(slide_no))
    towns_out.append({'id': town['id'], 'name': town['name'], 'color': town['color'], 'ring': ring_idx,
                      'info': info, 'dice': {str(k): v for k, v in dice.items()}})
    for k in range(1, 7):
        qn = dice[k]
        qroot = load(qn); byname = named(qroot)
        qparas = paragraphs(byname['Textfeld 5']) if 'Textfeld 5' in byname else []
        # Aufgabe: Anweisung (Text) und Formel (Math)
        instr = ' '.join(p['plain'] for p in qparas).strip()
        prompt_lines = [p['latex'] for p in qparas]
        formula_ml = [p['ml'] for p in qparas if p['math']]
        # Formel mit eingebetteten Textteilen: nur Mathe-Teile
        # Lösung
        sol_shape = None; hint_shape = None
        for nm, sp in byname.items():
            if nm.startswith('Sprechblase') and sol_shape is None and paragraphs(sp): sol_shape = sp
            if nm.startswith('Denkblase') and hint_shape is None and paragraphs(sp): hint_shape = sp
        sol_paras = paragraphs(sol_shape) if sol_shape is not None else []
        hint = [p['plain'] for p in paragraphs(hint_shape)] if hint_shape is not None else []
        kind = kind_of(instr)
        answer = None; orig = None; sol_latex = [p['latex'] for p in sol_paras]
        note = None
        if kind == 'calc' or kind == 'term':
            if qn in CORRECTIONS:
                answer, note = CORRECTIONS[qn]; orig = ' '.join(p['plain'] for p in sol_paras)
                sol_latex = [f'\\text{{{esc_text(note)}}}']
            elif qn in COMPUTED:
                answer = COMPUTED[qn]; note = 'Im Original fehlt die Lösung; hier nachgerechnet.'
                sol_latex = [answer]
            elif qn in ANSWER_OVERRIDE:
                answer = ANSWER_OVERRIDE[qn][0]
            elif sol_paras:
                answer = answer_from_solution(sol_paras)
            else:
                raise SystemExit(f'Keine Lösung für Folie {qn}')
        if kind == 'proof' and not sol_paras:
            raise SystemExit(f'Beweis ohne Lösung auf Folie {qn}')
        umformuliert = None
        if qn in REWRITE:
            rw = REWRITE[qn]
            umformuliert = instr
            kind = 'calc'
            instr = rw['prompt']
            prompt_lines = rw['lines']
            formula_ml = []
            answer = rw['answer']
            sol_latex = rw['solution']
            hint = []
        # Bild (Figur) für Aufgaben mit Abbildung
        fig = f'fig_{qn}.png' if qn in (68,69,70,71,72,73) else None
        if qn in (68,69,70,71,72,73): pass
        questions_out.append({
            'id': f'{town["id"]}-{k}', 'town': town['id'], 'dice': k, 'slide': qn,
            'kind': kind, 'prompt': instr, 'promptLines': prompt_lines, 'formulaMl': formula_ml,
            'answer': answer, 'solution': sol_latex, 'hint': hint or None,
            'figure': fig, 'corrected': note if (qn in CORRECTIONS or qn in COMPUTED) else None,
            'originalSolution': orig,
            'umformuliert': umformuliert,
        })

# ---------- events ----------
ev_root = load(4); ev_rm = rels(4); ev_lk = links(ev_root, ev_rm)
ev_map = {}
for k in range(1, 13):
    tgt = ev_lk.get(f'Textfeld {4+k}')  # 'Textfeld 5' .. 'Textfeld 16'
    ev_map[str(k)] = tgt
events_out = {}
for k, slide_no in ev_map.items():
    if str(slide_no) in events_out: continue
    root = load(slide_no); bn = named(root)
    text = paragraphs(bn['Textfeld 5'])[0]['plain']
    events_out[str(slide_no)] = {'slide': slide_no, 'text': text}

EVENT_EFFECT = {
  5: {'type':'back', 'steps':3},
  6: {'type':'goto', 'target':'schwaebisch'},
  7: {'type':'jail'},
  8: {'type':'back', 'steps':3},
  9: {'type':'goto', 'target':'hussenhofen'},
  10:{'type':'life', 'amount':1},
}
events_list = []
for slide_no in sorted(events_out):
    e = events_out[slide_no]
    eff = EVENT_EFFECT[int(slide_no)]
    dice_numbers = [int(k) for k, v in ev_map.items() if v == int(slide_no)]
    events_list.append({'slide': int(slide_no), 'text': e['text'], 'effect': eff, 'dice': sorted(dice_numbers)})

# Figuren kopieren
figdir = os.path.join(OUT, 'fig'); os.makedirs(figdir, exist_ok=True)
for f in ['fig_68.png','fig_69.png','fig_70.png','fig_71.png','fig_72.png','fig_73.png']:
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', f)
    shutil.copy(src, os.path.join(figdir, f))

json.dump({'ring': RING, 'towns': towns_out}, open(f'{OUT}/board.json','w'), ensure_ascii=False, indent=1)
json.dump(questions_out, open(f'{OUT}/questions.json','w'), ensure_ascii=False, indent=1)
json.dump(events_list, open(f'{OUT}/events.json','w'), ensure_ascii=False, indent=1)
print('towns', len(towns_out), 'questions', len(questions_out), 'events', len(events_list))
from collections import Counter
print(Counter(q['kind'] for q in questions_out))
