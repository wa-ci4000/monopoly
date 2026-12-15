// src/data/board.json
var board_default = {
  ring: [
    {
      id: "los",
      name: "Los",
      type: "corner-start"
    },
    {
      id: "zimmern",
      name: "Zimmern",
      type: "town",
      color: "orange",
      slide: 11
    },
    {
      id: "ereignis",
      name: "Ereignisfeld",
      type: "event"
    },
    {
      id: "grossdeinbach",
      name: "Gro\xDFdeinbach",
      type: "town",
      color: "orange",
      slide: 18
    },
    {
      id: "durlangen",
      name: "Durlangen",
      type: "town",
      color: "blue",
      slide: 25
    },
    {
      id: "alfdorf",
      name: "Alfdorf",
      type: "town",
      color: "blue",
      slide: 32
    },
    {
      id: "rechberg",
      name: "Rechberg",
      type: "town",
      color: "blue",
      slide: 39
    },
    {
      id: "gefaengnis",
      name: "Gef\xE4ngnis",
      type: "jail"
    },
    {
      id: "rehnenhof",
      name: "Rehnenhof-Wetzgau",
      type: "town",
      color: "purple",
      slide: 46
    },
    {
      id: "lindach",
      name: "Lindach",
      type: "town",
      color: "purple",
      slide: 53
    },
    {
      id: "mutlangen",
      name: "Mutlangen",
      type: "town",
      color: "purple",
      slide: 60
    },
    {
      id: "frei",
      name: "Frei Parken",
      type: "free"
    },
    {
      id: "hussenhofen",
      name: "Hussenhofen",
      type: "town",
      color: "red",
      slide: 67
    },
    {
      id: "herlighofen",
      name: "Herlikofen",
      type: "town",
      color: "red",
      slide: 75
    },
    {
      id: "bettringen",
      name: "Bettringen",
      type: "town",
      color: "red",
      slide: 82
    },
    {
      id: "bargau",
      name: "Bargau",
      type: "town",
      color: "yellow",
      slide: 89
    },
    {
      id: "degenfeld",
      name: "Degenfeld",
      type: "town",
      color: "yellow",
      slide: 96
    },
    {
      id: "spraitbach",
      name: "Spraitbach",
      type: "town",
      color: "yellow",
      slide: 103
    },
    {
      id: "goto-jail",
      name: "Gehen Sie ins Gef\xE4ngnis",
      type: "goto-jail"
    },
    {
      id: "waldstetten",
      name: "Waldstetten",
      type: "town",
      color: "green",
      slide: 110
    },
    {
      id: "strassdorf",
      name: "Stra\xDFdorf",
      type: "town",
      color: "green",
      slide: 117
    },
    {
      id: "schwaebisch",
      name: "Schw\xE4bisch Gm\xFCnd",
      type: "town",
      color: "green",
      slide: 124
    }
  ],
  towns: [
    {
      id: "zimmern",
      name: "Zimmern",
      color: "orange",
      ring: 1,
      info: [
        [
          "H\xF6he:",
          "363 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "4 km\xB2"
        ],
        [
          "Einwohner:",
          "653 (2012)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "163 Einwohner/ km\xB2"
        ],
        [
          "Postleitzahl:",
          "73527"
        ]
      ],
      dice: {
        "1": 12,
        "2": 13,
        "3": 14,
        "4": 15,
        "5": 16,
        "6": 17
      }
    },
    {
      id: "grossdeinbach",
      name: "Gro\xDFdeinbach",
      color: "orange",
      ring: 3,
      info: [
        [
          "H\xF6he:",
          "448 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "14,29 km\xB2"
        ],
        [
          "Einwohner:",
          "3976 (31. Okt. 2017)"
        ],
        [
          "Postleitzahl:",
          "73527"
        ]
      ],
      dice: {
        "1": 19,
        "2": 20,
        "3": 21,
        "4": 22,
        "5": 23,
        "6": 24
      }
    },
    {
      id: "durlangen",
      name: "Durlangen",
      color: "blue",
      ring: 4,
      info: [
        [
          "H\xF6he:",
          "470 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "10,43 km\xB2"
        ],
        [
          "Einwohner:",
          "2898 (31. Dez. 2016)"
        ],
        [
          "Postleit- zahlen:",
          "73568, 73565"
        ]
      ],
      dice: {
        "1": 26,
        "2": 27,
        "3": 28,
        "4": 29,
        "5": 30,
        "6": 31
      }
    },
    {
      id: "alfdorf",
      name: "Alfdorf",
      color: "blue",
      ring: 5,
      info: [
        [
          "H\xF6he:",
          "487 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "68,52 km\xB2"
        ],
        [
          "Einwohner:",
          "7271 (31. Dez. 2016)"
        ],
        [
          "Postleit- zahlen:",
          "73553, 73655"
        ]
      ],
      dice: {
        "1": 33,
        "2": 34,
        "3": 35,
        "4": 36,
        "5": 37,
        "6": 38
      }
    },
    {
      id: "rechberg",
      name: "Rechberg",
      color: "blue",
      ring: 6,
      info: [
        [
          "H\xF6he:",
          "580 m \xFC. NHN (Spanne 410\u2013707 m)"
        ],
        [
          "Fl\xE4che:",
          "7,08 km\xB2"
        ],
        [
          "Einwohner:",
          "1324 (2012)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "187 Einwohner/ km\xB2"
        ],
        [
          "Eingemein-dung:",
          "1. Januar 1975"
        ],
        [
          "Postleitzahl:",
          "73529"
        ]
      ],
      dice: {
        "1": 40,
        "2": 41,
        "3": 42,
        "4": 43,
        "5": 44,
        "6": 45
      }
    },
    {
      id: "rehnenhof",
      name: "Rehnenhof-Wetzgau",
      color: "purple",
      ring: 8,
      info: [
        [
          "H\xF6he:",
          "448\u2013466 m \xFC. NHN"
        ],
        [
          "Einwohner:",
          "3845 (2012)"
        ],
        [
          "Eingemein-dung:",
          "1. April 1938"
        ],
        [
          "Postleitzahl:",
          "73527"
        ]
      ],
      dice: {
        "1": 47,
        "2": 48,
        "3": 49,
        "4": 50,
        "5": 51,
        "6": 52
      }
    },
    {
      id: "lindach",
      name: "Lindach",
      color: "purple",
      ring: 9,
      info: [
        [
          "H\xF6he:",
          "463 m \xFC. NHN (Spanne 461\u2013477 m)"
        ],
        [
          "Fl\xE4che:",
          "4,78 km\xB2"
        ],
        [
          "Einwohner:",
          "3090 (31. Mrz. 2017)"
        ],
        [
          "Bev\xF6lkerungsdichte:",
          "646 Einwohner/km\xB2"
        ],
        [
          "Eingemein-dung:",
          "1. Juli 1971"
        ],
        [
          "Postleitzahl:",
          "73527"
        ]
      ],
      dice: {
        "1": 54,
        "2": 55,
        "3": 56,
        "4": 57,
        "5": 58,
        "6": 59
      }
    },
    {
      id: "mutlangen",
      name: "Mutlangen",
      color: "purple",
      ring: 10,
      info: [
        [
          "H\xF6he:",
          "450 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "8,78 km\xB2"
        ],
        [
          "Einwohner:",
          "6582 (31. Dez. 2016)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "750 Einwohner je km\xB2"
        ],
        [
          "Postleitzahl:",
          "73557"
        ]
      ],
      dice: {
        "1": 61,
        "2": 62,
        "3": 63,
        "4": 64,
        "5": 65,
        "6": 66
      }
    },
    {
      id: "hussenhofen",
      name: "Hussenhofen",
      color: "red",
      ring: 12,
      info: [
        [
          "H\xF6he:",
          "345 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "7,09 km\xB2"
        ],
        [
          "Einwohner:",
          "2675 (2012)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "377 Einwohner/ km\xB2"
        ],
        [
          "Postleitzahl:",
          "73527"
        ]
      ],
      dice: {
        "1": 68,
        "2": 69,
        "3": 70,
        "4": 71,
        "5": 72,
        "6": 73
      }
    },
    {
      id: "herlighofen",
      name: "Herlikofen",
      color: "red",
      ring: 13,
      info: [
        [
          "H\xF6he:",
          "441 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "5,35 km\xB2"
        ],
        [
          "Einwohner:",
          "3317 (2012)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "620 Einwohner/km\xB2"
        ],
        [
          "Postleitzahl:",
          "73527"
        ]
      ],
      dice: {
        "1": 76,
        "2": 77,
        "3": 78,
        "4": 79,
        "5": 80,
        "6": 81
      }
    },
    {
      id: "bettringen",
      name: "Bettringen",
      color: "red",
      ring: 14,
      info: [
        [
          "H\xF6he:",
          "350\u2013549 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "10,86 km\xB2"
        ],
        [
          "Einwohner:",
          "8967 (31. Okt. 2014)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "826 Einwohner/ km\xB2"
        ],
        [
          "Eingemein-dung:",
          "1. April 1959"
        ],
        [
          "Postleitzahl:",
          "73529"
        ]
      ],
      dice: {
        "1": 83,
        "2": 84,
        "3": 85,
        "4": 86,
        "5": 87,
        "6": 88
      }
    },
    {
      id: "bargau",
      name: "Bargau",
      color: "yellow",
      ring: 15,
      info: [
        [
          "H\xF6he:",
          "432 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "8,51 km\xB2"
        ],
        [
          "Einwohner:",
          "2665 (30. Jun. 2017)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "313 Einwohner/ km\xB2"
        ],
        [
          "Eingemein-dung:",
          "1. Januar 1971"
        ],
        [
          "Postleitzahl:",
          "73529"
        ]
      ],
      dice: {
        "1": 90,
        "2": 91,
        "3": 92,
        "4": 93,
        "5": 94,
        "6": 95
      }
    },
    {
      id: "degenfeld",
      name: "Degenfeld",
      color: "yellow",
      ring: 16,
      info: [
        [
          "H\xF6he:",
          "526 m \xFC. NHN (Spanne 504\u2013770 m)"
        ],
        [
          "Fl\xE4che:",
          "9,26 km\xB2"
        ],
        [
          "Einwohner:",
          "455 (31. Okt. 2014)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "49 Einwohner/ km\xB2"
        ],
        [
          "Eingemein-dung:",
          "1. Januar 1971"
        ],
        [
          "Postleitzahl:",
          "73529"
        ]
      ],
      dice: {
        "1": 97,
        "2": 98,
        "3": 99,
        "4": 100,
        "5": 101,
        "6": 102
      }
    },
    {
      id: "spraitbach",
      name: "Spraitbach",
      color: "yellow",
      ring: 17,
      info: [
        [
          "H\xF6he:",
          "539 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "12,39 km\xB2"
        ],
        [
          "Einwohner:",
          "3339 (31. Dez. 2016)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "269 Einwoh-ner je km\xB2"
        ],
        [
          "Postleit-zahlen:",
          "73565, 73568, 73577"
        ]
      ],
      dice: {
        "1": 104,
        "2": 105,
        "3": 106,
        "4": 107,
        "5": 108,
        "6": 109
      }
    },
    {
      id: "waldstetten",
      name: "Waldstetten",
      color: "green",
      ring: 19,
      info: [
        [
          "H\xF6he:",
          "387 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "20,95 km\xB2"
        ],
        [
          "Einwohner:",
          "7081 (31. Dez. 2016)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "338 Einwoh-ner je km\xB2"
        ],
        [
          "Postleitzahl:",
          "73550"
        ]
      ],
      dice: {
        "1": 111,
        "2": 112,
        "3": 113,
        "4": 114,
        "5": 115,
        "6": 116
      }
    },
    {
      id: "strassdorf",
      name: "Stra\xDFdorf",
      color: "green",
      ring: 20,
      info: [
        [
          "H\xF6he:",
          "406 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "13,7 km\xB2"
        ],
        [
          "Einwohner:",
          "3721 (31.12.2014)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "272 Einwohner/ km\xB2"
        ],
        [
          "Eingemein-dung:",
          "1. April 1972"
        ],
        [
          "Postleitzahl:",
          "73529"
        ]
      ],
      dice: {
        "1": 118,
        "2": 119,
        "3": 120,
        "4": 121,
        "5": 122,
        "6": 123
      }
    },
    {
      id: "schwaebisch",
      name: "Schw\xE4bisch Gm\xFCnd",
      color: "green",
      ring: 21,
      info: [
        [
          "H\xF6he:",
          "321 m \xFC. NHN"
        ],
        [
          "Fl\xE4che:",
          "113,78 km\xB2"
        ],
        [
          "Einwohner:",
          "60.349 (31. Dez. 2016)"
        ],
        [
          "Bev\xF6lke-rungsdichte:",
          "530 Einwoh-ner je km\xB2"
        ],
        [
          "Postleit-zahlen:",
          "73525, 73527, 73529, 73072, 73550, 73553"
        ]
      ],
      dice: {
        "1": 125,
        "2": 126,
        "3": 127,
        "4": 128,
        "5": 129,
        "6": 130
      }
    }
  ]
};

// src/data/ereignisse.ts
var EREIGNISSE = [
  { die: 1, icon: "\u{1F9ED}", titel: "Verirrt!", text: "Du hast dich verlaufen. Gehe 3 Felder zur\xFCck.", effect: { type: "back", steps: 3 } },
  { die: 2, icon: "\u{1F680}", titel: "Schnellzug!", text: "Der Zug bringt dich direkt nach Schw\xE4bisch Gm\xFCnd.", effect: { type: "goto", target: "schwaebisch" } },
  { die: 3, icon: "\u{1F6A8}", titel: "Polizeikontrolle!", text: "Gehe direkt ins Gef\xE4ngnis. Du ziehst nicht \xFCber Los.", effect: { type: "jail" } },
  { die: 4, icon: "\u{1F32C}\uFE0F", titel: "R\xFCckenwind!", text: "Der Wind schiebt dich vorw\xE4rts. Gehe 2 Felder vor.", effect: { type: "forward", steps: 2 } },
  { die: 5, icon: "\u{1F6B2}", titel: "Abk\xFCrzung!", text: "Du f\xE4hrst mit dem Rad direkt nach Hussenhofen.", effect: { type: "goto", target: "hussenhofen" } },
  { die: 6, icon: "\u{1F389}", titel: "Gl\xFCckstag!", text: "Heute hast du Gl\xFCck: Du erh\xE4ltst 1 Leben.", effect: { type: "life", amount: 1 } },
  { die: 7, icon: "\u{1F9FE}", titel: "Steuerpr\xFCfung!", text: "Das Finanzamt kassiert: Zahle 1 Leben an die Bank.", effect: { type: "lifeLoss", amount: 1 } },
  { die: 8, icon: "\u{1F3C1}", titel: "Zur\xFCck zum Start!", text: "Du gehst zur\xFCck zu Los. Daf\xFCr gibt es hier kein Leben.", effect: { type: "gotoBack", target: "los" } },
  { die: 9, icon: "\u{1F9EE}", titel: "Mathe-Bonus!", text: "Du hast richtig gerechnet: Gehe 4 Felder vor.", effect: { type: "forward", steps: 4 } },
  { die: 10, icon: "\u{1F381}", titel: "Geschenk!", text: "Der reichste Mitspieler schenkt dir 1 Leben.", effect: { type: "lifeFromRichest" } },
  { die: 11, icon: "\u{1F91D}", titel: "Hilfe von allen!", text: "Jeder Mitspieler, der kann, gibt dir 1 Leben.", effect: { type: "lifeFromAll" } },
  { die: 12, icon: "\u{1F634}", titel: "Ruhetag!", text: "Hier passiert nichts. Genie\xDFe die Aussicht.", effect: { type: "nothing" } }
];
function ereignisFor(die) {
  const e = EREIGNISSE.find((x) => x.die === die);
  if (!e) throw new Error(`Kein Ereignis f\xFCr ${die}`);
  return e;
}

// src/data/board.ts
var board = board_default;
var ring = board.ring;
var towns = board.towns;
var RING_SIZE = ring.length;
var JAIL_INDEX = ring.findIndex((f) => f.type === "jail");
var LOS_INDEX = 0;
function townById(id) {
  const t = towns.find((x) => x.id === id);
  if (!t) throw new Error(`Unbekannter Ort ${id}`);
  return t;
}
function townAtRing(index) {
  const f = ring[index];
  if (!f || f.type !== "town") return void 0;
  return townById(f.id);
}
function groupOf(color) {
  return towns.filter((t) => t.color === color);
}
function eventFor(die12) {
  const e = ereignisFor(die12);
  return { slide: e.die, text: `${e.icon} ${e.titel} ${e.text}`, effect: e.effect, dice: [e.die] };
}

// src/engine/game.ts
var START_LIVES = 3;
var MAX_PLAYERS = 4;
function initialState() {
  return {
    players: [],
    owners: {},
    current: 0,
    phase: { k: "over" },
    turn: 0,
    endsAt: null,
    durationMs: 0,
    questionMs: 6e4,
    log: [],
    logSeq: 0,
    winnerIds: [],
    used: [],
    themen: null
  };
}
function addLog(s, text, tone = "info") {
  const seq = s.logSeq + 1;
  return { ...s, log: [...s.log, { id: seq, text, tone }].slice(-60), logSeq: seq };
}
function patchPlayer(s, idx, patch) {
  return { ...s, players: s.players.map((p, i) => i === idx ? { ...p, ...patch } : p) };
}
function walk(from, steps, dir) {
  const path = [];
  let passLos = false;
  let pos = from;
  for (let k = 0; k < steps; k++) {
    pos = (pos + dir + RING_SIZE) % RING_SIZE;
    path.push(pos);
    if (dir === 1 && pos === LOS_INDEX) passLos = true;
  }
  return { path, passLos };
}
function startMoving(s, path, passLos, then) {
  if (path.length === 0) {
    const pos = s.players[s.current].pos;
    return then === "end" ? endTurn(s) : resolveLanding(s, pos, then === "land");
  }
  return { ...s, phase: { k: "moving", path, i: 0, passLos, then } };
}
function endTurn(s) {
  if (s.players.length === 0) return s;
  let next = s.current;
  for (let k = 1; k <= s.players.length; k++) {
    const c = (s.current + k) % s.players.length;
    if (!s.players[c].out) {
      next = c;
      break;
    }
  }
  return { ...s, current: next, turn: s.turn + 1, phase: { k: "await_roll" } };
}
function ownsWholeGroup(s, ownerId, color) {
  return groupOf(color).every((t) => s.owners[t.id] === ownerId);
}
function resolveLanding(s, pos, allowEvent) {
  const field = ring[pos];
  const cur = s.players[s.current];
  if (field.type === "town") {
    const town = townAtRing(pos);
    const owner = s.owners[town.id];
    if (owner === null || owner === void 0) {
      return { ...s, phase: { k: "ask_buy", townId: town.id } };
    }
    if (owner === cur.id) {
      return addLog(endTurn(s), `${cur.name} ist auf dem eigenen Ort ${town.name}.`, "info");
    }
    const required = ownsWholeGroup(s, owner, town.color) ? 2 : 1;
    const withLog = addLog(s, `${cur.name} muss Miete an ${s.players[owner].name} zahlen (${town.name}).`, "info");
    return {
      ...withLog,
      phase: { k: "question", q: { purpose: "rent", townId: town.id, required, answered: 0, die: null, ownerId: owner, cands: null, aufgabeId: null } }
    };
  }
  if (field.type === "event") {
    return allowEvent ? { ...s, phase: { k: "event_draw" } } : endTurn(s);
  }
  if (field.type === "goto-jail") {
    const st = addLog(s, `${cur.name} muss ins Gef\xE4ngnis.`, "bad");
    return { ...st, phase: { k: "moving", path: [JAIL_INDEX], i: 0, passLos: false, then: "end" } };
  }
  return endTurn(s);
}
function winnersOf(players) {
  if (players.length === 0) return [];
  const max = Math.max(...players.map((p) => p.lives));
  return players.filter((p) => p.lives === max).map((p) => p.id);
}
function reduce(s, a) {
  switch (a.type) {
    case "start": {
      const players = a.players.slice(0, MAX_PLAYERS).map((p, i) => ({
        id: i,
        name: p.name,
        color: p.color,
        ai: !!p.ai,
        lives: START_LIVES,
        pos: LOS_INDEX,
        correct: 0,
        wrong: 0,
        cards: []
      }));
      const owners = {};
      for (const t of towns) owners[t.id] = null;
      const st = {
        ...initialState(),
        players,
        owners,
        phase: { k: "await_roll" },
        durationMs: a.durationMs,
        questionMs: a.questionMs,
        endsAt: a.now + a.durationMs,
        turn: 1,
        used: [],
        themen: a.themen ?? null
      };
      return addLog(st, `Spiel gestartet. Jeder hat ${START_LIVES} Leben.`, "info");
    }
    case "roll": {
      if (s.phase.k !== "await_roll") return s;
      const cur = s.players[s.current];
      const { path, passLos } = walk(cur.pos, a.value, 1);
      return startMoving(addLog(s, `${cur.name} w\xFCrfelt ${a.value}.`), path, passLos, "land");
    }
    case "arrive": {
      if (s.phase.k !== "moving") return s;
      const ph = s.phase;
      const idx = s.current;
      const newPos = ph.path[ph.path.length - 1];
      let st = patchPlayer(s, idx, { pos: newPos });
      if (ph.passLos) {
        const lives = st.players[idx].lives + 1;
        st = addLog(patchPlayer(st, idx, { lives }), `${s.players[idx].name} \xFCberquert Los und erh\xE4lt 1 Leben.`, "good");
      }
      if (ph.then === "end") return endTurn(st);
      return resolveLanding(st, newPos, ph.then === "land");
    }
    case "chooseBuy": {
      if (s.phase.k !== "ask_buy") return s;
      const townId = s.phase.townId;
      const cur = s.players[s.current];
      if (!a.accept) {
        return addLog(endTurn(s), `${cur.name} verzichtet auf ${townById(townId).name}.`);
      }
      const st = {
        ...s,
        phase: { k: "question", q: { purpose: "buy", townId, required: 1, answered: 0, die: null, ownerId: null, cands: null, aufgabeId: null } }
      };
      return addLog(st, `${cur.name} m\xF6chte ${townById(townId).name} erkaufen.`);
    }
    case "setCands": {
      if (s.phase.k !== "question" || s.phase.q.cands !== null) return s;
      return { ...s, phase: { k: "question", q: { ...s.phase.q, cands: a.cands } } };
    }
    case "setDie": {
      if (s.phase.k !== "question" || s.phase.q.die !== null) return s;
      const q = s.phase.q;
      const aufgabeId = q.cands ? q.cands[a.value - 1] ?? null : null;
      return { ...s, phase: { k: "question", q: { ...q, die: a.value, aufgabeId } } };
    }
    case "answer": {
      if (s.phase.k !== "question") return s;
      const q = s.phase.q;
      const idx = s.current;
      const cur = s.players[idx];
      const town = townById(q.townId);
      const correct = a.result === "correct";
      let st = patchPlayer(s, idx, correct ? { correct: cur.correct + 1 } : { wrong: cur.wrong + 1 });
      if (q.aufgabeId) st = { ...st, used: [...st.used ?? [], q.aufgabeId] };
      if (q.purpose === "buy") {
        if (correct) {
          st = { ...st, owners: { ...st.owners, [q.townId]: idx } };
          st = patchPlayer(st, idx, { cards: [...st.players[idx].cards, q.townId] });
          st = addLog(st, `${cur.name} hat ${town.name} erkauft!`, "good");
        } else {
          st = patchPlayer(st, idx, { lives: Math.max(0, cur.lives - 1) });
          st = addLog(st, `${cur.name} verliert 1 Leben (${town.name} nicht erkauft).`, "bad");
        }
        return endTurn(st);
      }
      if (correct) {
        st = addLog(st, `${cur.name} l\xF6st die Mietfrage richtig.`, "good");
      } else {
        const owner = q.ownerId;
        const amount = cur.lives > 0 ? 1 : 0;
        st = patchPlayer(st, idx, { lives: cur.lives - amount });
        st = patchPlayer(st, owner, { lives: st.players[owner].lives + amount });
        st = addLog(st, `${cur.name} gibt 1 Leben an ${st.players[owner].name} ab.`, "bad");
      }
      const answered = q.answered + 1;
      if (answered < q.required) {
        return { ...st, phase: { k: "question", q: { ...q, answered, die: null, cands: null, aufgabeId: null } } };
      }
      return endTurn(st);
    }
    case "eventDraw": {
      if (s.phase.k !== "event_draw") return s;
      return { ...s, phase: { k: "event", event: eventFor(a.die12) } };
    }
    case "applyEvent": {
      if (s.phase.k !== "event") return s;
      const eff = s.phase.event.effect;
      const idx = s.current;
      const cur = s.players[idx];
      if (eff.type === "life") {
        const amount = eff.amount ?? 1;
        const st = patchPlayer(s, idx, { lives: cur.lives + amount });
        return endTurn(addLog(st, `${cur.name} erh\xE4lt ${amount} Leben (Gl\xFCckstag).`, "good"));
      }
      if (eff.type === "jail") {
        return startMoving(addLog(s, `${cur.name} geht ins Gef\xE4ngnis.`, "bad"), [JAIL_INDEX], false, "end");
      }
      if (eff.type === "back") {
        const steps2 = eff.steps ?? 3;
        const { path: path2 } = walk(cur.pos, steps2, -1);
        return startMoving(addLog(s, `${cur.name} geht ${steps2} Felder zur\xFCck.`, "bad"), path2, false, "land_noevent");
      }
      if (eff.type === "forward") {
        const { path: path2, passLos: passLos2 } = walk(cur.pos, eff.steps, 1);
        return startMoving(addLog(s, `${cur.name} geht ${eff.steps} Felder vor.`), path2, passLos2, "land_noevent");
      }
      if (eff.type === "gotoBack") {
        const target2 = ring.findIndex((f) => f.id === eff.target);
        const steps2 = (cur.pos - target2 + RING_SIZE) % RING_SIZE;
        const { path: path2 } = walk(cur.pos, steps2, -1);
        return startMoving(addLog(s, `${cur.name} geht zur\xFCck zu ${ring[target2].name}.`), path2, false, "land_noevent");
      }
      if (eff.type === "lifeLoss") {
        const st = patchPlayer(s, idx, { lives: Math.max(0, cur.lives - eff.amount) });
        return endTurn(addLog(st, `${cur.name} zahlt ${eff.amount} Leben an die Bank.`, "bad"));
      }
      if (eff.type === "lifeFromRichest") {
        let st = s;
        const others = s.players.filter((p) => p.id !== idx && p.lives > 0);
        if (others.length > 0) {
          const richest = others.reduce((a2, b) => b.lives > a2.lives ? b : a2);
          st = patchPlayer(st, richest.id, { lives: richest.lives - 1 });
          st = patchPlayer(st, idx, { lives: cur.lives + 1 });
          st = addLog(st, `${richest.name} schenkt ${cur.name} 1 Leben.`, "good");
        } else {
          st = addLog(st, "Kein Mitspieler hat ein Leben zum Schenken.", "info");
        }
        return endTurn(st);
      }
      if (eff.type === "lifeFromAll") {
        let st = s;
        let gained = 0;
        for (const p of s.players) {
          if (p.id === idx || p.lives <= 0) continue;
          st = patchPlayer(st, p.id, { lives: p.lives - 1 });
          gained++;
        }
        st = patchPlayer(st, idx, { lives: st.players[idx].lives + gained });
        return endTurn(addLog(st, `${cur.name} bekommt ${gained} Leben von den Mitspielern.`, gained > 0 ? "good" : "info"));
      }
      if (eff.type === "nothing") {
        return endTurn(addLog(s, `${cur.name}: Ruhetag, nichts passiert.`));
      }
      const target = ring.findIndex((f) => f.id === eff.target);
      const steps = (target - cur.pos + RING_SIZE) % RING_SIZE;
      const { path, passLos } = walk(cur.pos, steps, 1);
      return startMoving(addLog(s, `${cur.name} r\xFCckt vor bis ${ring[target].name}.`), path, passLos, "land_noevent");
    }
    case "tick": {
      if (s.endsAt === null || s.phase.k === "over") return s;
      if (a.now >= s.endsAt) return { ...s, phase: { k: "over" }, winnerIds: winnersOf(s.players) };
      return s;
    }
    case "timeout": {
      if (s.phase.k !== "await_roll" && s.phase.k !== "question") return s;
      const cur = s.players[s.current];
      return endTurn(addLog(s, `${cur.name}: Zeit abgelaufen, die Runde wird ausgesetzt.`, "bad"));
    }
    case "leave": {
      const p = s.players[a.player];
      if (!p || p.out || s.phase.k === "over") return s;
      let st = patchPlayer(s, a.player, { out: true, lives: 0 });
      st = addLog(st, `${p.name} hat das Spiel verlassen.`, "bad");
      const active = st.players.filter((x) => !x.out);
      if (active.length <= 1) {
        return { ...st, phase: { k: "over" }, winnerIds: active.map((x) => x.id) };
      }
      return st.current === a.player ? endTurn(st) : st;
    }
    case "finish":
      return { ...s, phase: { k: "over" }, winnerIds: winnersOf(s.players) };
  }
}

// src/engine/expr.ts
var ExprError = class extends Error {
};
function normalize(input) {
  let s = input.replace(/[\u2212\u2013\u2014]/g, "-").replace(/[∙·×⋅]/g, "*").replace(/[:÷]/g, "/").replace(/\s+/g, "").replace(/(\d),(\d)/g, "$1.$2");
  if (s.includes("=")) s = s.slice(s.lastIndexOf("=") + 1);
  return s;
}
function tokenize(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const raw = s.slice(i, j);
      if (!/^(\d+\.?\d*|\.\d+)$/.test(raw)) throw new ExprError(`Ung\xFCltige Zahl "${raw}"`);
      out.push({ t: "num", v: parseFloat(raw) });
      i = j;
    } else if (/[a-zA-Z]/.test(c)) {
      out.push({ t: "id", v: c });
      i++;
    } else if ("+-*/^".includes(c)) {
      out.push({ t: "op", v: c });
      i++;
    } else if (c === "(") {
      out.push({ t: "lp" });
      i++;
    } else if (c === ")") {
      out.push({ t: "rp" });
      i++;
    } else {
      throw new ExprError(`Unerwartetes Zeichen "${c}"`);
    }
  }
  return out;
}
function parse(s) {
  const toks = tokenize(s);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v) => peek()?.t === "op" && peek().v === v;
  const startsFactor = () => {
    const t = peek();
    return !!t && (t.t === "num" || t.t === "id" || t.t === "lp");
  };
  function parseExpr() {
    let node2 = parseTerm();
    while (isOp("+") || isOp("-")) {
      const op = toks[p++].v;
      node2 = { k: "bin", op, a: node2, b: parseTerm() };
    }
    return node2;
  }
  function parseTerm() {
    let node2 = parseUnary();
    for (; ; ) {
      if (isOp("*") || isOp("/")) {
        const op = toks[p++].v;
        node2 = { k: "bin", op, a: node2, b: parseUnary() };
      } else if (startsFactor()) {
        node2 = { k: "bin", op: "*", a: node2, b: parseUnary() };
      } else break;
    }
    return node2;
  }
  function parseUnary() {
    if (isOp("-")) {
      p++;
      return { k: "neg", a: parseUnary() };
    }
    if (isOp("+")) {
      p++;
      return parseUnary();
    }
    return parsePower();
  }
  function parsePower() {
    const base = parseFactor();
    if (isOp("^")) {
      p++;
      return { k: "bin", op: "^", a: base, b: parseUnary() };
    }
    return base;
  }
  function parseFactor() {
    const t = peek();
    if (!t) throw new ExprError("Unvollst\xE4ndiger Ausdruck");
    if (t.t === "num") {
      p++;
      return { k: "num", v: t.v };
    }
    if (t.t === "id") {
      p++;
      return { k: "var", name: t.v };
    }
    if (t.t === "lp") {
      p++;
      const inner = parseExpr();
      if (!peek() || peek().t !== "rp") throw new ExprError("Klammer fehlt");
      p++;
      return inner;
    }
    throw new ExprError("Ausdruck unvollst\xE4ndig");
  }
  const node = parseExpr();
  if (p !== toks.length) throw new ExprError("Ausdruck nicht vollst\xE4ndig auswertbar");
  return node;
}
function evalNode(n, env) {
  switch (n.k) {
    case "num":
      return n.v;
    case "var":
      if (!(n.name in env)) throw new ExprError(`Variable ${n.name} unbekannt`);
      return env[n.name];
    case "neg":
      return -evalNode(n.a, env);
    case "bin": {
      const a = evalNode(n.a, env);
      const b = evalNode(n.b, env);
      switch (n.op) {
        case "+":
          return a + b;
        case "-":
          return a - b;
        case "*":
          return a * b;
        case "/":
          if (b === 0) throw new ExprError("Division durch 0");
          return a / b;
        case "^":
          return Math.pow(a, b);
      }
    }
  }
}
function varsOf(n, acc = /* @__PURE__ */ new Set()) {
  if (n.k === "var") acc.add(n.name);
  else if (n.k === "neg") varsOf(n.a, acc);
  else if (n.k === "bin") {
    varsOf(n.a, acc);
    varsOf(n.b, acc);
  }
  return acc;
}
function evalNumber(input) {
  try {
    const n = parse(normalize(input));
    if (varsOf(n).size > 0) return null;
    const v = evalNode(n, {});
    return Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}
function checkNumeric(input, answer) {
  const a = evalNumber(answer);
  const v = evalNumber(input);
  if (a === null || v === null) return false;
  const tol = Math.max(1e-6, 1e-3 * Math.abs(a));
  return Math.abs(v - a) <= tol;
}
var SAMPLE_VALUES = [2, -3, 5, 0.5, 7, -1.5, 4, 11];
function checkTerm(input, answer) {
  let ai, ui;
  try {
    ai = parse(normalize(answer));
    ui = parse(normalize(input));
  } catch {
    return false;
  }
  const av = [...varsOf(ai)];
  let uv = [...varsOf(ui)];
  if (av.length === 1 && uv.length === 1 && av[0] !== uv[0]) {
    ui = renameVar(ui, uv[0], av[0]);
    uv = [av[0]];
  }
  const allVars = [.../* @__PURE__ */ new Set([...av, ...uv])];
  for (let t = 0; t < 6; t++) {
    const env = {};
    allVars.forEach((name, i) => {
      env[name] = SAMPLE_VALUES[(t + i * 3) % SAMPLE_VALUES.length];
    });
    try {
      const a = evalNode(ai, env);
      const u = evalNode(ui, env);
      const tol = Math.max(1e-9, 1e-9 * Math.abs(a));
      if (!Number.isFinite(a) || !Number.isFinite(u)) return false;
      if (Math.abs(a - u) > tol) return false;
    } catch {
      return false;
    }
  }
  return true;
}
function renameVar(n, from, to) {
  switch (n.k) {
    case "var":
      return n.name === from ? { k: "var", name: to } : n;
    case "neg":
      return { k: "neg", a: renameVar(n.a, from, to) };
    case "bin":
      return { k: "bin", op: n.op, a: renameVar(n.a, from, to), b: renameVar(n.b, from, to) };
    default:
      return n;
  }
}

// src/data/aufgaben.json
var aufgaben_default = {
  version: 1,
  klasse: 7,
  bildungsplan: "Bildungsplan Gymnasium Baden-W\xFCrttemberg 2016 (Leitideen)",
  hinweis: "Kapitel nach den \xDCberschriften Klasse 7 (Lambacher Schweizer BW). Feld leitidee: Leitideen des Bildungsplans.",
  aufgaben: [
    {
      id: "P12",
      quelle: "Terme-Monopoly, Folie 12 (zimmern, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche und Dezimalzahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne. 0,4+((1)/(5))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "0,4+\\frac{1}{5}"
      ],
      figur: null,
      formel: null,
      antwort: "((3)/(5))",
      loesungTex: [
        "0,6\\text{ oder }\\frac{3}{5}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P13",
      quelle: "Terme-Monopoly, Folie 13 (zimmern, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche und Dezimalzahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne. 2,5 :((5)/(6))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "2,5 \\div \\frac{5}{6}"
      ],
      figur: null,
      formel: null,
      antwort: "3",
      loesungTex: [
        "3"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P14",
      quelle: "Terme-Monopoly, Folie 14 (zimmern, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche und Dezimalzahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne. ((1)/(8))*1,6",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{1}{8}\\cdot 1,6"
      ],
      figur: null,
      formel: null,
      antwort: "((1)/(5))",
      loesungTex: [
        "0,2\\text{ oder }\\frac{1}{5}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P15",
      quelle: "Terme-Monopoly, Folie 15 (zimmern, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche und Dezimalzahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne. 0,0032:0,008",
      aufgabeTex: [
        "\\text{Berechne.}",
        "0,0032\\div 0,008"
      ],
      figur: null,
      formel: null,
      antwort: "0.4",
      loesungTex: [
        "0,4"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P16",
      quelle: "Terme-Monopoly, Folie 16 (zimmern, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche und Dezimalzahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne. 3200:0,4",
      aufgabeTex: [
        "\\text{Berechne.}",
        "3200\\div 0,4"
      ],
      figur: null,
      formel: null,
      antwort: "8000",
      loesungTex: [
        "8000"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P17",
      quelle: "Terme-Monopoly, Folie 17 (zimmern, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche und Dezimalzahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne. ((2)/(3)):((3)/(2))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{2}{3}\\div \\frac{3}{2}"
      ],
      figur: null,
      formel: null,
      antwort: "((4)/(9))",
      loesungTex: [
        "\\frac{4}{9}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P19",
      quelle: "Terme-Monopoly, Folie 19 (grossdeinbach, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Rechnen mit negativen Zahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Addiere -((2)/(3)) und -0,4.",
      aufgabeTex: [
        "\\text{Addiere }-\\frac{2}{3}\\text{ und }-0,4\\text{. }"
      ],
      figur: null,
      formel: null,
      antwort: "-((16)/(15))",
      loesungTex: [
        "-\\frac{16}{15}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P20",
      quelle: "Terme-Monopoly, Folie 20 (grossdeinbach, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Rechnen mit negativen Zahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Subtrahiere -((2)/(5)) von -1,25.",
      aufgabeTex: [
        "\\text{Subtrahiere }-\\frac{2}{5}\\text{ von }-1,25\\text{.}"
      ],
      figur: null,
      formel: null,
      antwort: "-0.85",
      loesungTex: [
        "-0,85"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P21",
      quelle: "Terme-Monopoly, Folie 21 (grossdeinbach, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Rechnen mit negativen Zahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Bilde das Produkt von 2,4 und ((5)/(6)).",
      aufgabeTex: [
        "\\text{Bilde das Produkt von }2,4\\text{ und }\\frac{5}{6}\\text{.}"
      ],
      figur: null,
      formel: null,
      antwort: "2",
      loesungTex: [
        "2"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P22",
      quelle: "Terme-Monopoly, Folie 22 (grossdeinbach, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Rechnen mit negativen Zahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Dividiere ((9)/(10)) durch 0,3.",
      aufgabeTex: [
        "\\text{Dividiere }\\frac{9}{10}\\text{ durch }0,3\\text{.}"
      ],
      figur: null,
      formel: null,
      antwort: "3",
      loesungTex: [
        "3"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P23",
      quelle: "Terme-Monopoly, Folie 23 (grossdeinbach, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Rechnen mit negativen Zahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Subtrahiere -((2)/(7)) von ((23)/(14)).",
      aufgabeTex: [
        "\\text{Subtrahiere }-\\frac{2}{7}\\text{ von }\\frac{23}{14}\\text{.}"
      ],
      figur: null,
      formel: null,
      antwort: "((27)/(14))",
      loesungTex: [
        "\\frac{27}{14}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P24",
      quelle: "Terme-Monopoly, Folie 24 (grossdeinbach, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Rechnen mit negativen Zahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Multipliziere 0,2 zum Quotienten aus 3 und 5.",
      aufgabeTex: [
        "\\text{Multipliziere }0,2\\text{ zum Quotienten aus }3\\text{ und }5\\text{.}"
      ],
      figur: null,
      formel: null,
      antwort: "((3)/(25))",
      loesungTex: [
        "0,2\\cdot \\frac{3}{5}=\\frac{3}{25}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P26",
      quelle: "Terme-Monopoly, Folie 26 (durlangen, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche addieren und subtrahieren",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne. ((11)/(8))-((3)/(8))+((5)/(8))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{11}{8}-\\frac{3}{8}+\\frac{5}{8}"
      ],
      figur: null,
      formel: null,
      antwort: "((13)/(8))",
      loesungTex: [
        "\\frac{13}{8}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P27",
      quelle: "Terme-Monopoly, Folie 27 (durlangen, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche addieren und subtrahieren",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne. ((3)/(7))*7*((2)/(3))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{3}{7}\\cdot 7\\cdot \\frac{2}{3}"
      ],
      figur: null,
      formel: null,
      antwort: "2",
      loesungTex: [
        "2"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P28",
      quelle: "Terme-Monopoly, Folie 28 (durlangen, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche addieren und subtrahieren",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((1)/(2))-((7)/(4))+((5)/(4))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{1}{2}-\\frac{7}{4}+\\frac{5}{4}"
      ],
      figur: null,
      formel: null,
      antwort: "0",
      loesungTex: [
        "\\text{0}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P29",
      quelle: "Terme-Monopoly, Folie 29 (durlangen, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche addieren und subtrahieren",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((3)/(2))-((3)/(5))-((7)/(10))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{3}{2}-\\frac{3}{5}-\\frac{7}{10}"
      ],
      figur: null,
      formel: null,
      antwort: "((1)/(5))",
      loesungTex: [
        "\\frac{1}{5}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P30",
      quelle: "Terme-Monopoly, Folie 30 (durlangen, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche addieren und subtrahieren",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne. ((2)/(3))+4*((5)/(6))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{2}{3}+4\\cdot \\frac{5}{6}"
      ],
      figur: null,
      formel: null,
      antwort: "4",
      loesungTex: [
        "4"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P31",
      quelle: "Terme-Monopoly, Folie 31 (durlangen, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche addieren und subtrahieren",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((7)/(5))-((3)/(5))-((3)/(5))-((1)/(10))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{7}{5}-\\frac{3}{5}-\\frac{3}{5}-\\frac{1}{10}"
      ],
      figur: null,
      formel: null,
      antwort: "((1)/(10))",
      loesungTex: [
        "\\frac{1}{10}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P33",
      quelle: "Terme-Monopoly, Folie 33 (alfdorf, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Klammern und Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((3)/(5))*(((3)/(2))+((7)/(2)))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{3}{5}\\cdot \\left(\\frac{3}{2}+\\frac{7}{2}\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "3",
      loesungTex: [
        "\\text{Originall\xF6sung 6/5. Nachrechnung: 3/5 \xB7 (3/2 + 7/2) = 3/5 \xB7 5 = 3.}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung korrigiert"
    },
    {
      id: "P34",
      quelle: "Terme-Monopoly, Folie 34 (alfdorf, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Klammern und Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((18)/(7)):(((5)/(7))+((4)/(7)))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{18}{7}\\div \\left(\\frac{5}{7}+\\frac{4}{7}\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "2",
      loesungTex: [
        "2"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P35",
      quelle: "Terme-Monopoly, Folie 35 (alfdorf, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Klammern und Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne. 5*((8)/(5))-((7)/(5))*10",
      aufgabeTex: [
        "\\text{Berechne.}",
        "5\\cdot \\frac{8}{5}-\\frac{7}{5}\\cdot 10"
      ],
      figur: null,
      formel: null,
      antwort: "-6",
      loesungTex: [
        "-6"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P36",
      quelle: "Terme-Monopoly, Folie 36 (alfdorf, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Klammern und Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne. -5-4*(-2)",
      aufgabeTex: [
        "\\text{Berechne.}",
        "-5-4\\cdot (-2)"
      ],
      figur: null,
      formel: null,
      antwort: "3",
      loesungTex: [
        "3"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P37",
      quelle: "Terme-Monopoly, Folie 37 (alfdorf, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Klammern und Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. (((3)/(5))-((1)/(5))*3)*(-11)",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\left(\\frac{3}{5}-\\frac{1}{5}\\cdot 3\\right)\\cdot \\left(-11\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "0",
      loesungTex: [
        "0"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P38",
      quelle: "Terme-Monopoly, Folie 38 (alfdorf, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Klammern und Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne. 4,3-0,1*(-7)+7",
      aufgabeTex: [
        "\\text{Berechne.}",
        "4,3-0,1\\cdot \\left(-7\\right)+7"
      ],
      figur: null,
      formel: null,
      antwort: "12",
      loesungTex: [
        "12"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P40",
      quelle: "Terme-Monopoly, Folie 40 (rechberg, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Potenzen und Rechenreihenfolge",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. -1,2-((2)^(2))*(2,7-((3)/(2)))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "-1,2-{2}^{2}\\cdot \\left(2,7-\\frac{3}{2}\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "-6",
      loesungTex: [
        "-6"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P41",
      quelle: "Terme-Monopoly, Folie 41 (rechberg, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Potenzen und Rechenreihenfolge",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((4)/(3))*5+3*(((((4)/(3))))^(2))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{4}{3}\\cdot 5+3\\cdot {\\left(\\frac{4}{3}\\right)}^{2}"
      ],
      figur: null,
      formel: null,
      antwort: "12",
      loesungTex: [
        "\\frac{36}{3}=12"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P42",
      quelle: "Terme-Monopoly, Folie 42 (rechberg, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Potenzen und Rechenreihenfolge",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((((((3)/(2))))^(2))-((2)/(3)))*(12,5-((1)/(2)))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\left({\\left(\\frac{3}{2}\\right)}^{2}-\\frac{2}{3}\\right)\\cdot \\left(12,5-\\frac{1}{2}\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "19",
      loesungTex: [
        "\\text{Originall\xF6sung 15. Nachrechnung: (9/4 \u2212 2/3) \xB7 (25/2 \u2212 1/2) = 19/12 \xB7 12 = 19.}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung korrigiert"
    },
    {
      id: "P43",
      quelle: "Terme-Monopoly, Folie 43 (rechberg, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Potenzen und Rechenreihenfolge",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((3)/(7))*(((37)/(3))-((1)/(6))*((2)^(5)))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{3}{7}\\cdot \\left(\\frac{37}{3}-\\frac{1}{6}\\cdot {2}^{5}\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "3",
      loesungTex: [
        "3"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P44",
      quelle: "Terme-Monopoly, Folie 44 (rechberg, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Potenzen und Rechenreihenfolge",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne. (2,7+4,1*3):((15)/(8))",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\left(2,7+4,1\\cdot 3\\right)\\div \\frac{15}{8}"
      ],
      figur: null,
      formel: null,
      antwort: "8",
      loesungTex: [
        "8"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P45",
      quelle: "Terme-Monopoly, Folie 45 (rechberg, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Potenzen und Rechenreihenfolge",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne. ((5)/(4))+((5)/(4))*(((2)^(3))-5)",
      aufgabeTex: [
        "\\text{Berechne.}",
        "\\frac{5}{4}+\\frac{5}{4}\\cdot \\left({2}^{3}-5\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "5",
      loesungTex: [
        "5"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung fehlte (nachgerechnet)"
    },
    {
      id: "P47",
      quelle: "Terme-Monopoly, Folie 47 (rehnenhof, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 geschickt rechnen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne geschickt. 17+(83+59)",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "17+\\left(83+59\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "159",
      loesungTex: [
        "\\text{AG+}",
        "159"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P48",
      quelle: "Terme-Monopoly, Folie 48 (rehnenhof, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 geschickt rechnen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne geschickt. ((4)/(7))+(7+((3)/(7)))",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "\\frac{4}{7}+\\left(7+\\frac{3}{7}\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "8",
      loesungTex: [
        "\\text{AG+ und KG+}",
        "8"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P49",
      quelle: "Terme-Monopoly, Folie 49 (rehnenhof, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 geschickt rechnen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne geschickt. (3,6+11,8)+6,4",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "\\left(3,6+11,8\\right)+6,4"
      ],
      figur: null,
      formel: null,
      antwort: "21.8",
      loesungTex: [
        "\\text{AG+ und KG+}21,8"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P50",
      quelle: "Terme-Monopoly, Folie 50 (rehnenhof, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 geschickt rechnen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne geschickt. -87-36-13",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "-87-36-13"
      ],
      figur: null,
      formel: null,
      antwort: "-136",
      loesungTex: [
        "\\text{KG+}",
        "-136"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P51",
      quelle: "Terme-Monopoly, Folie 51 (rehnenhof, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 geschickt rechnen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne geschickt. ((4)/(5))-((1)/(4))+((1)/(5))",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "\\frac{4}{5}-\\frac{1}{4}+\\frac{1}{5}"
      ],
      figur: null,
      formel: null,
      antwort: "((3)/(4))",
      loesungTex: [
        "\\text{KG+}",
        "\\frac{3}{4}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P52",
      quelle: "Terme-Monopoly, Folie 52 (rehnenhof, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 geschickt rechnen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne geschickt. (3,4*0,2)*5",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "\\left(3,4\\cdot 0,2\\right)\\cdot 5"
      ],
      figur: null,
      formel: null,
      antwort: "3.4",
      loesungTex: [
        "\\text{AG+}",
        "3,4"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P54",
      quelle: "Terme-Monopoly, Folie 54 (lindach, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 Distributivgesetz",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne geschickt. ((5)/(3))*9,4-((5)/(3))*6,4",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "\\frac{5}{3}\\cdot 9,4-\\frac{5}{3}\\cdot 6,4"
      ],
      figur: null,
      formel: null,
      antwort: "5",
      loesungTex: [
        "\\text{DG:}\\frac{5}{3}\\cdot \\left(9,4-6,4\\right)=5"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P55",
      quelle: "Terme-Monopoly, Folie 55 (lindach, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 Distributivgesetz",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne geschickt. 5,8-(4,8-17,5)",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "5,8-\\left(4,8-17,5\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "37/2",
      loesungTex: [
        "\\text{Originall\xF6sung \u221216,5. Nachrechnung: 5,8 \u2212 (4,8 \u2212 17,5) = 5,8 + 12,7 = 18,5.}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung korrigiert"
    },
    {
      id: "P56",
      quelle: "Terme-Monopoly, Folie 56 (lindach, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 Distributivgesetz",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne geschickt. 12,5-(8,3-2,5)",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "12,5-\\left(8,3-2,5\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "6.7",
      loesungTex: [
        "\\text{KG+ und AG+}",
        "6,7"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P57",
      quelle: "Terme-Monopoly, Folie 57 (lindach, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 Distributivgesetz",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne geschickt. ((5)/(6))*16-10*((5)/(6))",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "\\frac{5}{6}\\cdot 16-10\\cdot \\frac{5}{6}"
      ],
      figur: null,
      formel: null,
      antwort: "5",
      loesungTex: [
        "\\text{DG}5"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P58",
      quelle: "Terme-Monopoly, Folie 58 (lindach, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 Distributivgesetz",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne geschickt. -((3)/(4))*(((8)/(3))-12)",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "-\\frac{3}{4}\\cdot \\left(\\frac{8}{3}-12\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "7",
      loesungTex: [
        "\\text{DG / Ausmultiplizieren}",
        "7"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P59",
      quelle: "Terme-Monopoly, Folie 59 (lindach, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 Distributivgesetz",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne geschickt. 7,2*((1)/(3))+((2)/(3))*7,2",
      aufgabeTex: [
        "\\text{Berechne geschickt.}",
        "7,2\\cdot \\frac{1}{3}+\\frac{2}{3}\\cdot 7,2"
      ],
      figur: null,
      formel: null,
      antwort: "7.2",
      loesungTex: [
        "\\text{DG}",
        "7,2"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P61",
      quelle: "Terme-Monopoly, Folie 61 (mutlangen, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Werte berechnen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne den Wert des Terms f\xFCr x=6. 5*x+10*x",
      aufgabeTex: [
        "\\text{Berechne den Wert des Terms f\xFCr }x=6.",
        "5\\cdot x+10\\cdot x"
      ],
      figur: null,
      formel: null,
      antwort: "90",
      loesungTex: [
        "90"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P62",
      quelle: "Terme-Monopoly, Folie 62 (mutlangen, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Werte berechnen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne den Wert des Terms f\xFCr x=6. 5*x-x",
      aufgabeTex: [
        "\\text{Berechne den Wert des Terms f\xFCr }x=6.",
        "5\\cdot x-x"
      ],
      figur: null,
      formel: null,
      antwort: "24",
      loesungTex: [
        "24"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P63",
      quelle: "Terme-Monopoly, Folie 63 (mutlangen, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Werte berechnen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne den Wert des Terms f\xFCr x=6. 4*(x-1)+6*x",
      aufgabeTex: [
        "\\text{Berechne den Wert des Terms f\xFCr }x=6.",
        "4\\cdot \\left(x-1\\right)+6\\cdot x"
      ],
      figur: null,
      formel: null,
      antwort: "56",
      loesungTex: [
        "56"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P64",
      quelle: "Terme-Monopoly, Folie 64 (mutlangen, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Werte berechnen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne den Wert des Terms f\xFCr x=6. 5*(x-1)+3",
      aufgabeTex: [
        "\\text{Berechne den Wert des Terms f\xFCr }x=6.",
        "5\\cdot \\left(x-1\\right)+3"
      ],
      figur: null,
      formel: null,
      antwort: "28",
      loesungTex: [
        "28"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P65",
      quelle: "Terme-Monopoly, Folie 65 (mutlangen, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Werte berechnen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne den Wert des Terms f\xFCr x=9. 5*x+10*x",
      aufgabeTex: [
        "\\text{Berechne den Wert des Terms f\xFCr }x=9.",
        "5\\cdot x+10\\cdot x"
      ],
      figur: null,
      formel: null,
      antwort: "135",
      loesungTex: [
        "135"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P66",
      quelle: "Terme-Monopoly, Folie 66 (mutlangen, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Werte berechnen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne den Wert des Terms f\xFCr x=-7. 5*x-10*x",
      aufgabeTex: [
        "\\text{Berechne den Wert des Terms f\xFCr }x=-7.",
        "5\\cdot x-10\\cdot x"
      ],
      figur: null,
      formel: null,
      antwort: "35",
      loesungTex: [
        "35"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P68",
      quelle: "Terme-Monopoly, Folie 68 (hussenhofen, W\xFCrfel 1)",
      leitidee: "Raum und Form",
      thema: "Fl\xE4chen- und K\xF6rperterme aufstellen",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Stelle einen Term f\xFCr den Fl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Stelle einen Term f\xFCr den Fl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.}"
      ],
      figur: "fig_68.png",
      formel: null,
      antwort: "5*x+75",
      loesungTex: [
        "\\text{Originall\xF6sung 62,5 + 5x. Nachrechnung: 10\xB7x + 5\xB7(15 \u2212 x) = 5x + 75.}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung korrigiert"
    },
    {
      id: "P69",
      quelle: "Terme-Monopoly, Folie 69 (hussenhofen, W\xFCrfel 2)",
      leitidee: "Raum und Form",
      thema: "Fl\xE4chen- und K\xF6rperterme aufstellen",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Stelle einen Term f\xFCr den Fl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Stelle einen Term f\xFCr den Fl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.}"
      ],
      figur: "fig_69.png",
      formel: null,
      antwort: "150-10x",
      loesungTex: [
        "150-10x"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P70",
      quelle: "Terme-Monopoly, Folie 70 (hussenhofen, W\xFCrfel 3)",
      leitidee: "Raum und Form",
      thema: "Fl\xE4chen- und K\xF6rperterme aufstellen",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Stelle einen Term f\xFCr den Fl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Stelle einen Term f\xFCr den Fl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.}"
      ],
      figur: "fig_70.png",
      formel: null,
      antwort: "7x+15",
      loesungTex: [
        "7x+15"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P71",
      quelle: "Terme-Monopoly, Folie 71 (hussenhofen, W\xFCrfel 4)",
      leitidee: "Raum und Form",
      thema: "Fl\xE4chen- und K\xF6rperterme aufstellen",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Stelle einen Term f\xFCr den Fl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Stelle einen Term f\xFCr den Fl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.}"
      ],
      figur: "fig_71.png",
      formel: null,
      antwort: "16x-42",
      loesungTex: [
        "9x+7\\cdot \\left(x-6\\right)=16x-42"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P72",
      quelle: "Terme-Monopoly, Folie 72 (hussenhofen, W\xFCrfel 5)",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Stelle einen Term f\xFCr das Volumen der Figur rechts auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Stelle einen Term f\xFCr das Volumen der Figur rechts auf und vereinfache ihn.}"
      ],
      figur: "fig_72.png",
      formel: null,
      antwort: "104b-224",
      loesungTex: [
        "104b-224"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P73",
      quelle: "Terme-Monopoly, Folie 73 (hussenhofen, W\xFCrfel 6)",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Stelle einen Term f\xFCr den Oberfl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Stelle einen Term f\xFCr den Oberfl\xE4cheninhalt der Figur rechts auf und vereinfache ihn.}"
      ],
      figur: "fig_73.png",
      formel: null,
      antwort: "42*b+152",
      loesungTex: [
        "\\text{Mehrere M\xF6glichkeiten f\xFCr die Berechnung}\\text{Vereinfacht: }42b+152"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P76",
      quelle: "Terme-Monopoly, Folie 76 (herlighofen, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 zusammenfassen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. ((1)/(2))*x-((2)/(3))+((3)/(4))*x+((5)/(6))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{1}{2}\\cdot x-\\frac{2}{3}+\\frac{3}{4}\\cdot x+\\frac{5}{6}"
      ],
      figur: null,
      formel: null,
      antwort: "((5)/(4))x+((1)/(6))",
      loesungTex: [
        "\\frac{5}{4}x+\\frac{1}{6}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P77",
      quelle: "Terme-Monopoly, Folie 77 (herlighofen, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 zusammenfassen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. ((1)/(4))*x+((3)/(7))+((1)/(8))*x-((20)/(14))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{1}{4}\\cdot x+\\frac{3}{7}+\\frac{1}{8}\\cdot x-\\frac{20}{14}"
      ],
      figur: null,
      formel: null,
      antwort: "((3)/(8))*x-1",
      loesungTex: [
        "\\frac{3}{8}\\cdot x-1"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P78",
      quelle: "Terme-Monopoly, Folie 78 (herlighofen, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 zusammenfassen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. -1,7*x+((3)/(5))*x+((7)/(5))-2,9*x",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "-1,7\\cdot x+\\frac{3}{5}\\cdot x+\\frac{7}{5}-2,9\\cdot x"
      ],
      figur: null,
      formel: null,
      antwort: "-4*x+7/5",
      loesungTex: [
        "\\text{Originall\xF6sung \u22123x + 7/5. Nachrechnung: (\u22121,7 + 0,6 \u2212 2,9)\xB7x = \u22124x, konstant 7/5.}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung korrigiert"
    },
    {
      id: "P79",
      quelle: "Terme-Monopoly, Folie 79 (herlighofen, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 zusammenfassen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. ((4)/(5))*x+((7)/(5))+((3)/(4))*x-1,4",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{4}{5}\\cdot x+\\frac{7}{5}+\\frac{3}{4}\\cdot x-1,4"
      ],
      figur: null,
      formel: null,
      antwort: "((31)/(20))x",
      loesungTex: [
        "\\frac{31}{20}x"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P80",
      quelle: "Terme-Monopoly, Folie 80 (herlighofen, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 zusammenfassen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. 5*y-((3)/(4))+((6)/(5))*y-((11)/(5))*y",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "5\\cdot y-\\frac{3}{4}+\\frac{6}{5}\\cdot y-\\frac{11}{5}\\cdot y"
      ],
      figur: null,
      formel: null,
      antwort: "4y-((3)/(4))",
      loesungTex: [
        "4y-\\frac{3}{4}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P81",
      quelle: "Terme-Monopoly, Folie 81 (herlighofen, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 zusammenfassen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. 14*x-0,25+1,7*x-((1)/(8))-((7)/(10))*x",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "14\\cdot x-0,25+1,7\\cdot x-\\frac{1}{8}-\\frac{7}{10}\\cdot x"
      ],
      figur: null,
      formel: null,
      antwort: "15*x-((3)/(8))",
      loesungTex: [
        "15\\cdot x-\\frac{3}{8}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P83",
      quelle: "Terme-Monopoly, Folie 83 (bettringen, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Br\xFCchen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache den Term. ((x)/(2))*3-0,5x",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{x}{2}\\cdot 3-0,5x"
      ],
      figur: null,
      formel: null,
      antwort: "x",
      loesungTex: [
        "x"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P84",
      quelle: "Terme-Monopoly, Folie 84 (bettringen, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Br\xFCchen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Vereinfache den Term. ((28)/(3))x:7",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{28}{3}x\\div 7"
      ],
      figur: null,
      formel: null,
      antwort: "((4)/(3))x",
      loesungTex: [
        "\\frac{4}{3}x"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P85",
      quelle: "Terme-Monopoly, Folie 85 (bettringen, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Br\xFCchen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache den Term. ((x)/(16))*((8)/(5))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{x}{16}\\cdot \\frac{8}{5}"
      ],
      figur: null,
      formel: null,
      antwort: "((x)/(10))",
      loesungTex: [
        "\\frac{x}{10}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P86",
      quelle: "Terme-Monopoly, Folie 86 (bettringen, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Br\xFCchen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. ((x)/(5))*6-((1)/(5))x",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{x}{5}\\cdot 6-\\frac{1}{5}x"
      ],
      figur: null,
      formel: null,
      antwort: "x",
      loesungTex: [
        "x"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P87",
      quelle: "Terme-Monopoly, Folie 87 (bettringen, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Br\xFCchen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. (-4x)*2+((3x)/(7))*14",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\left(-4x\\right)\\cdot 2+\\frac{3x}{7}\\cdot 14"
      ],
      figur: null,
      formel: null,
      antwort: "-2x",
      loesungTex: [
        "-2x"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P88",
      quelle: "Terme-Monopoly, Folie 88 (bettringen, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Br\xFCchen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. ((4y)/(5))+2+((6)/(5))y",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{4y}{5}+2+\\frac{6}{5}y"
      ],
      figur: null,
      formel: null,
      antwort: "2y+2",
      loesungTex: [
        "2y+2"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P90",
      quelle: "Terme-Monopoly, Folie 90 (bargau, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern aufl\xF6sen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. (((1)/(2))x-4)*5+((3)/(2))x",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\left(\\frac{1}{2}x-4\\right)\\cdot 5+\\frac{3}{2}x"
      ],
      figur: null,
      formel: null,
      antwort: "4x-20",
      loesungTex: [
        "4x-20"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P91",
      quelle: "Terme-Monopoly, Folie 91 (bargau, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern aufl\xF6sen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache den Term. 3,8r-2*(-0,1r+1)",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "3,8r-2\\cdot (-0,1r+1)"
      ],
      figur: null,
      formel: null,
      antwort: "4r-2",
      loesungTex: [
        "4r-2"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P92",
      quelle: "Terme-Monopoly, Folie 92 (bargau, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern aufl\xF6sen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. -((3)/(8))*(-4x-((4)/(3)))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "-\\frac{3}{8}\\cdot \\left(-4x-\\frac{4}{3}\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "3/2*x+1/2",
      loesungTex: [
        "\\text{Originall\xF6sung 3/4x + 1/2. Nachrechnung: \u22123/8 \xB7 (\u22124x) = 3/2 x.}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, L\xF6sung korrigiert"
    },
    {
      id: "P93",
      quelle: "Terme-Monopoly, Folie 93 (bargau, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern aufl\xF6sen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache den Term. 4y-2*(2y-5)",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "4y-2\\cdot \\left(2y-5\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "10",
      loesungTex: [
        "10"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P94",
      quelle: "Terme-Monopoly, Folie 94 (bargau, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern aufl\xF6sen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. s-7*(-((2)/(7))s-2)",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "s-7\\cdot \\left(-\\frac{2}{7}s-2\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "3s+14",
      loesungTex: [
        "3s+14"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P95",
      quelle: "Terme-Monopoly, Folie 95 (bargau, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern aufl\xF6sen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. ((4)/(3))(-z-0,9)-2(1,9+((2)/(3))z)",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{4}{3}\\left(-z-0,9\\right)-2\\left(1,9+\\frac{2}{3}z\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "-((8)/(3))z-5",
      loesungTex: [
        "-\\frac{8}{3}z-5"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P97",
      quelle: "Terme-Monopoly, Folie 97 (degenfeld, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche). Gib die ausgeklammerte Zahl (positiv) an.",
      aufgabeTex: [
        "\\text{Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche).}",
        "\\text{Gib die ausgeklammerte Zahl (positiv) an.}",
        "15x-25"
      ],
      figur: null,
      formel: null,
      antwort: "5",
      loesungTex: [
        "15x-25=5\\left(3x-5\\right)",
        "\\text{Antwort: 5}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P98",
      quelle: "Terme-Monopoly, Folie 98 (degenfeld, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche). Gib die ausgeklammerte Zahl (positiv) an.",
      aufgabeTex: [
        "\\text{Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche).}",
        "\\text{Gib die ausgeklammerte Zahl (positiv) an.}",
        "21x-14"
      ],
      figur: null,
      formel: null,
      antwort: "7",
      loesungTex: [
        "21x-14=7\\left(3x-2\\right)",
        "\\text{Antwort: 7}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P99",
      quelle: "Terme-Monopoly, Folie 99 (degenfeld, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche). Gib die ausgeklammerte Zahl (positiv) an.",
      aufgabeTex: [
        "\\text{Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche).}",
        "\\text{Gib die ausgeklammerte Zahl (positiv) an.}",
        "33+22x"
      ],
      figur: null,
      formel: null,
      antwort: "11",
      loesungTex: [
        "33+22x=11\\left(3+2x\\right)",
        "\\text{Antwort: 11}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P100",
      quelle: "Terme-Monopoly, Folie 100 (degenfeld, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche). Gib die ausgeklammerte Zahl (positiv) an.",
      aufgabeTex: [
        "\\text{Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche).}",
        "\\text{Gib die ausgeklammerte Zahl (positiv) an.}",
        "-17c+51"
      ],
      figur: null,
      formel: null,
      antwort: "17",
      loesungTex: [
        "-17c+51=17\\left(-c+3\\right)",
        "\\text{Antwort: 17}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P101",
      quelle: "Terme-Monopoly, Folie 101 (degenfeld, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche). Gib die ausgeklammerte Zahl (positiv) an.",
      aufgabeTex: [
        "\\text{Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche).}",
        "\\text{Gib die ausgeklammerte Zahl (positiv) an.}",
        "-18b-27"
      ],
      figur: null,
      formel: null,
      antwort: "9",
      loesungTex: [
        "-18b-27=9\\left(-2b-3\\right)",
        "\\text{Antwort: 9}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P102",
      quelle: "Terme-Monopoly, Folie 102 (degenfeld, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche). Gib die ausgeklammerte Zahl (positiv) an.",
      aufgabeTex: [
        "\\text{Klammere die Zahl mit dem gr\xF6\xDFtm\xF6glichen Betrag aus (ohne Br\xFCche).}",
        "\\text{Gib die ausgeklammerte Zahl (positiv) an.}",
        "81a+153"
      ],
      figur: null,
      formel: null,
      antwort: "9",
      loesungTex: [
        "81a+153=9\\left(9a+17\\right)",
        "\\text{Antwort: 9}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P104",
      quelle: "Terme-Monopoly, Folie 104 (spraitbach, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache den Term. ((12x+6)/(3))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{12x+6}{3}"
      ],
      figur: null,
      formel: null,
      antwort: "4x+2",
      loesungTex: [
        "\\frac{3\\cdot (4x+2)}{3}=4x+2"
      ],
      hinweis: [
        "Denke an das Ausklammern..."
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P105",
      quelle: "Terme-Monopoly, Folie 105 (spraitbach, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache den Term. ((8-16x)/(4))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{8-16x}{4}"
      ],
      figur: null,
      formel: null,
      antwort: "2-4x",
      loesungTex: [
        "\\frac{4\\cdot (2-4x)}{4}=2-4x"
      ],
      hinweis: [
        "Denke an das Ausklammern..."
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P106",
      quelle: "Terme-Monopoly, Folie 106 (spraitbach, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache den Term. 5u-((18u-3)/(6))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "5u-\\frac{18u-3}{6}"
      ],
      figur: null,
      formel: null,
      antwort: "2u+((1)/(2))",
      loesungTex: [
        "5u-\\frac{6\\cdot \\left(3u-\\frac{1}{2}\\right)}{6}=5u-3u+\\frac{1}{2}",
        "=2u+\\frac{1}{2}"
      ],
      hinweis: [
        "Denke an das Ausklammern..."
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P107",
      quelle: "Terme-Monopoly, Folie 107 (spraitbach, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. ((45w+6)/(9))-3w+((1)/(3))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{45w+6}{9}-3w+\\frac{1}{3}"
      ],
      figur: null,
      formel: null,
      antwort: "2w+1",
      loesungTex: [
        "\\frac{9\\cdot \\left(5w+\\frac{2}{3}\\right)}{9}-3w+\\frac{1}{3}",
        "=2w+1"
      ],
      hinweis: [
        "Denke an das Ausklammern..."
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P108",
      quelle: "Terme-Monopoly, Folie 108 (spraitbach, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. ((14k-6)/(7))-((1)/(7))",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "\\frac{14k-6}{7}-\\frac{1}{7}"
      ],
      figur: null,
      formel: null,
      antwort: "2k-1",
      loesungTex: [
        "\\frac{7\\cdot \\left(2k-\\frac{6}{7}\\right)}{7}-\\frac{1}{7}",
        "=2k-1"
      ],
      hinweis: [
        "Denke an das Ausklammern..."
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P109",
      quelle: "Terme-Monopoly, Folie 109 (spraitbach, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Term. 7a-((1)/(4))*(8-4a)",
      aufgabeTex: [
        "\\text{Vereinfache den Term.}",
        "7a-\\frac{1}{4}\\cdot \\left(8-4a\\right)"
      ],
      figur: null,
      formel: null,
      antwort: "8a-2",
      loesungTex: [
        "7a-\\frac{4\\cdot (2-a)}{4}",
        "=8a-2"
      ],
      hinweis: [
        "Denke an das Ausklammern..."
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P111",
      quelle: "Terme-Monopoly, Folie 111 (waldstetten, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern setzen und Terme aufstellen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?",
      aufgabeTex: [
        "\\text{Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?}",
        "3\\left(x+\\square\\right)+10=3x-5"
      ],
      figur: null,
      formel: null,
      antwort: "-5",
      loesungTex: [
        "3\\left(x-5\\right)+10=3x-15+10=3x-5",
        "\\text{Antwort: -5}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P112",
      quelle: "Terme-Monopoly, Folie 112 (waldstetten, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern setzen und Terme aufstellen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?",
      aufgabeTex: [
        "\\text{Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?}",
        "x-\\left(3+\\square\\right)+2x=3x-5"
      ],
      figur: null,
      formel: null,
      antwort: "2",
      loesungTex: [
        "x-\\left(3+2\\right)+2x=3x-5",
        "\\text{Antwort: 2}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P113",
      quelle: "Terme-Monopoly, Folie 113 (waldstetten, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern setzen und Terme aufstellen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?",
      aufgabeTex: [
        "\\text{Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?}",
        "\\frac{1}{2}\\cdot \\left(10x-4\\right)-\\left(2x+\\square\\right)=3x-5"
      ],
      figur: null,
      formel: null,
      antwort: "3",
      loesungTex: [
        "\\frac{1}{2}\\cdot \\left(10x-4\\right)-\\left(2x+3\\right)=5x-2-2x-3=3x-5",
        "\\text{Antwort: 3}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P114",
      quelle: "Terme-Monopoly, Folie 114 (waldstetten, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern setzen und Terme aufstellen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?",
      aufgabeTex: [
        "\\text{Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?}",
        "2\\cdot \\left(6x+\\square\\right)-3\\cdot \\left(3x+5\\right)=3x-5"
      ],
      figur: null,
      formel: null,
      antwort: "5",
      loesungTex: [
        "2\\cdot \\left(6x+5\\right)-3\\cdot \\left(3x+5\\right)=12x+10-9x-15=3x-5",
        "\\text{Antwort: 5}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P115",
      quelle: "Terme-Monopoly, Folie 115 (waldstetten, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme aufstellen \u2013 Sachkontext",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Eine Taxifahrt hat eine Grundgeb\xFChr von 3,50\u20AC. Jeder Kilometer kostet 1,50\u20AC. Stelle einen Term f\xFCr die Kosten einer Taxifahrt mit x Kilometern auf.",
      aufgabeTex: [
        "\\text{Eine Taxifahrt hat eine Grundgeb\xFChr von 3,50\u20AC. Jeder Kilometer kostet 1,50\u20AC. Stelle einen Term f\xFCr die Kosten einer Taxifahrt mit }x\\text{ Kilometern auf.}"
      ],
      figur: null,
      formel: null,
      antwort: "3.5+1.5*x",
      loesungTex: [
        "3,5+1,5\\cdot x"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P116",
      quelle: "Terme-Monopoly, Folie 116 (waldstetten, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Koeffizienten vergleichen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne das Produkt aus t und q.",
      aufgabeTex: [
        "\\text{Die Gleichung gilt f\xFCr alle x. Berechne das Produkt aus t und q.}",
        "t\\cdot \\left(2x+q\\right)=-6x+12"
      ],
      figur: null,
      formel: null,
      antwort: "12",
      loesungTex: [
        "2t=-6 \\Rightarrow t=-3",
        "\\text{Konstantes Glied: } tq=12 \\Rightarrow q=-4",
        "\\text{Also } t\\cdot q=12"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P118",
      quelle: "Terme-Monopoly, Folie 118 (strassdorf, W\xFCrfel 1)",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Zahlenfolgen \u2013 Bildungsgesetz finden",
      kapitel: "VI. Lineare Funktionen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl n soll der Term die n-te Zahl der Zahlenreihe angeben. 2,4,6,8,10,12,...",
      aufgabeTex: [
        "\\text{Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl }n\\text{ soll der Term die }n\\text{-}\\text{te}\\text{ Zahl der Zahlenreihe angeben.}",
        "2,4,6,8,10,12,\\text{...}"
      ],
      figur: null,
      formel: null,
      antwort: "2n",
      loesungTex: [
        "2n"
      ],
      hinweis: [
        "Wenn du f\xFCr n die 1 in deinen Term einsetzt muss der Wert 2 rauskommen,",
        "F\xFCr n=2 muss 4 rauskommen, usw."
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P119",
      quelle: "Terme-Monopoly, Folie 119 (strassdorf, W\xFCrfel 2)",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Zahlenfolgen \u2013 Bildungsgesetz finden",
      kapitel: "VI. Lineare Funktionen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl n soll der Term die n-te Zahl der Zahlenreihe angeben. 4,7,10,13,16,...",
      aufgabeTex: [
        "\\text{Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl }n\\text{ soll der Term die }n\\text{-}\\text{te}\\text{ Zahl der Zahlenreihe angeben.}",
        "4,7,10,13,16,..."
      ],
      figur: null,
      formel: null,
      antwort: "4+3*(n-1)",
      loesungTex: [
        "4+3\\cdot (n-1)"
      ],
      hinweis: [
        "Wenn du f\xFCr n die 1 in deinen Term einsetzt muss der Wert 4 rauskommen,",
        "F\xFCr n=2 muss 7 rauskommen, usw"
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P120",
      quelle: "Terme-Monopoly, Folie 120 (strassdorf, W\xFCrfel 3)",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Zahlenfolgen \u2013 Bildungsgesetz finden",
      kapitel: "VI. Lineare Funktionen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl n soll der Term die n-te Zahl der Zahlenreihe angeben. 5,-1,-7,-13,-19,...",
      aufgabeTex: [
        "\\text{Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl }n\\text{ soll der Term die }n\\text{-}\\text{te}\\text{ Zahl der Zahlenreihe angeben.}",
        "5,-1,-7,-13,-19,..."
      ],
      figur: null,
      formel: null,
      antwort: "5-6*(n-1)",
      loesungTex: [
        "5-6\\cdot (n-1)"
      ],
      hinweis: [
        "Wenn du f\xFCr n die 1 in deinen Term einsetzt muss der Wert 5 rauskommen,",
        "F\xFCr n=2 muss -1 rauskommen, usw"
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P121",
      quelle: "Terme-Monopoly, Folie 121 (strassdorf, W\xFCrfel 4)",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Zahlenfolgen \u2013 Bildungsgesetz finden",
      kapitel: "VI. Lineare Funktionen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl n soll der Term die n-te Zahl der Zahlenreihe angeben. 3; 3,1; 3,2; 3,3; 3,4; ....",
      aufgabeTex: [
        "\\text{Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl }n\\text{ soll der Term die }n\\text{-}\\text{te}\\text{ Zahl der Zahlenreihe angeben.}",
        "3;  3,1;   3,2;    3,3;   3,4;   ...."
      ],
      figur: null,
      formel: null,
      antwort: "3+0.1*(n-1)",
      loesungTex: [
        "3+0,1\\cdot (n-1)"
      ],
      hinweis: [
        "Wenn du f\xFCr n die 1 in deinen Term einsetzt muss der Wert 3 rauskommen,",
        "F\xFCr n=2 muss 3,1 rauskommen, usw"
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P122",
      quelle: "Terme-Monopoly, Folie 122 (strassdorf, W\xFCrfel 5)",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Zahlenfolgen \u2013 Bildungsgesetz finden",
      kapitel: "VI. Lineare Funktionen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl n soll der Term die n-te Zahl der Zahlenreihe angeben. 19, 27, 35, 43, 51, 59, ...",
      aufgabeTex: [
        "\\text{Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl }n\\text{ soll der Term die }n\\text{-}\\text{te}\\text{ Zahl der Zahlenreihe angeben.}",
        "19, 27, 35, 43, 51, 59, ..."
      ],
      figur: null,
      formel: null,
      antwort: "19+8*(n-1)",
      loesungTex: [
        "19+8\\cdot (n-1)"
      ],
      hinweis: [
        "Wenn du f\xFCr n die 1 in deinen Term einsetzt muss der Wert 19 rauskommen,",
        "F\xFCr n=2 muss 27 rauskommen, usw"
      ],
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "P123",
      quelle: "Terme-Monopoly, Folie 123 (strassdorf, W\xFCrfel 6)",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Zahlenfolgen \u2013 Bildungsgesetz finden",
      kapitel: "VI. Lineare Funktionen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl n soll der Term die n-te Zahl der Zahlenreihe angeben. 0;3;6;9;12;15;18;...",
      aufgabeTex: [
        "\\text{Stelle f\xFCr die Zahlenreihe einen passenden Term mit Variable n auf. F\xFCr eine nat\xFCrliche Zahl }n\\text{ soll der Term die }n\\text{-}\\text{te}\\text{ Zahl der Zahlenreihe angeben.}",
        "0;3;6;9;12;15;18;..."
      ],
      figur: null,
      formel: null,
      antwort: "3*(n-1)",
      loesungTex: [
        "\\text{Originall\xF6sung 2\xB7(n\u22121). Die Zahlenreihe 0, 3, 6, \u2026 hat die Differenz 3; Tipp: f\xFCr n = 2 muss 3 herauskommen.}"
      ],
      hinweis: [
        "Wenn du f\xFCr n die 1 in deinen Term einsetzt muss der Wert 0 rauskommen,",
        "F\xFCr n=2 muss 3 rauskommen, usw"
      ],
      status: "aus Pr\xE4sentation, L\xF6sung korrigiert"
    },
    {
      id: "P125",
      quelle: "Terme-Monopoly, Folie 125 (schwaebisch, W\xFCrfel 1)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Begr\xFCnden und Beweisen mit Variablen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?",
      aufgabeTex: [
        "\\text{Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?}",
        "a+\\left(a+1\\right)+\\left(a-1\\right)=\\square\\cdot a"
      ],
      figur: null,
      formel: null,
      antwort: "3",
      loesungTex: [
        "a+\\left(a+1\\right)+\\left(a-1\\right)=a+a+1+a-1=3a",
        "\\text{Antwort: 3}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P126",
      quelle: "Terme-Monopoly, Folie 126 (schwaebisch, W\xFCrfel 2)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Begr\xFCnden und Beweisen mit Variablen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?",
      aufgabeTex: [
        "\\text{Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?}",
        "a+\\left(a+1\\right)+\\left(a+2\\right)+\\left(a+3\\right)=4a+\\square"
      ],
      figur: null,
      formel: null,
      antwort: "6",
      loesungTex: [
        "a+\\left(a+1\\right)+\\left(a+2\\right)+\\left(a+3\\right)=4a+6",
        "\\text{Antwort: 6}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P127",
      quelle: "Terme-Monopoly, Folie 127 (schwaebisch, W\xFCrfel 3)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Begr\xFCnden und Beweisen mit Variablen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?",
      aufgabeTex: [
        "\\text{Welche Zahl steht im K\xE4stchen, damit die Gleichung stimmt?}",
        "a+\\left(a+1\\right)=2a+\\square"
      ],
      figur: null,
      formel: null,
      antwort: "1",
      loesungTex: [
        "a+\\left(a+1\\right)=2a+1",
        "\\text{Antwort: 1}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P128",
      quelle: "Terme-Monopoly, Folie 128 (schwaebisch, W\xFCrfel 4)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Begr\xFCnden und Beweisen mit Variablen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Das Wievielfache der Zahl ist das Ergebnis?",
      aufgabeTex: [
        "\\text{Das Dreifache einer nat\xFCrlichen Zahl wird mit 2/15 multipliziert, das Ergebnis wird verf\xFCnffacht.}",
        "\\text{Das Wievielfache der Zahl ist das Ergebnis?}"
      ],
      figur: null,
      formel: null,
      antwort: "2",
      loesungTex: [
        "\\left(\\left(a\\cdot 3\\right)\\cdot \\frac{2}{15}\\right)\\cdot 5=a\\cdot 2",
        "\\text{Antwort: 2 (das Doppelte der Zahl)}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P129",
      quelle: "Terme-Monopoly, Folie 129 (schwaebisch, W\xFCrfel 5)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Begr\xFCnden und Beweisen mit Variablen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Das Wievielfache der Ausgangszahl ist das Ergebnis?",
      aufgabeTex: [
        "\\text{Eine Zahl wird verdreifacht, 1 subtrahiert, durch 3 geteilt und anschlie\xDFend 1/3 addiert.}",
        "\\text{Das Wievielfache der Ausgangszahl ist das Ergebnis?}"
      ],
      figur: null,
      formel: null,
      antwort: "1",
      loesungTex: [
        "\\frac{3a-1}{3}+\\frac{1}{3}=\\frac{3a}{3}=a",
        "\\text{Antwort: 1 (das Ergebnis ist immer die Ausgangszahl)}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, f\xFCr eindeutige Eingabe umformuliert"
    },
    {
      id: "P130",
      quelle: "Terme-Monopoly, Folie 130 (schwaebisch, W\xFCrfel 6)",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Begr\xFCnden und Beweisen mit Variablen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Zu einer nat\xFCrlichen Zahl wird das Dreifache und das Sechsfache der Zahl addiert. Welche Einerziffer hat die Summe?",
      aufgabeTex: [
        "\\text{Zu einer nat\xFCrlichen Zahl wird das Dreifache und das Sechsfache der Zahl addiert. Welche }\\text{Einerziffer}\\text{ hat die Summe?}"
      ],
      figur: null,
      formel: null,
      antwort: "0",
      loesungTex: [
        "a+3a+6a=10a",
        "\\text{Somit hat die Zahl immer die }0\\text{ als }\\text{Einerziffer}\\text{.}"
      ],
      hinweis: null,
      status: "aus Pr\xE4sentation, gepr\xFCft"
    },
    {
      id: "N01",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne 15 % von 240 \u20AC.",
      aufgabeTex: [
        "\\text{Berechne} 15 \\text{\\% von} 240 \\text{\u20AC.}"
      ],
      figur: null,
      formel: "0.15*240",
      antwort: "36",
      loesungTex: [
        "0{,}15 \\cdot  240 = 36"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N02",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "In einer Klasse mit 28 Sch\xFClern sind 21 Jungen. Wie viel Prozent sind das?",
      aufgabeTex: [
        "\\text{In einer Klasse mit} 28 \\text{Sch\xFClern sind} 21 \\text{Jungen.}",
        "\\text{Wie viel Prozent sind das?}"
      ],
      figur: null,
      formel: "21/28*100",
      antwort: "75",
      loesungTex: [
        "21 \\div  28 \\cdot  100 = 75"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N03",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Preis von 45 \u20AC wird um 20 % erh\xF6ht. Wie teuer ist er danach?",
      aufgabeTex: [
        "\\text{Ein Preis von} 45 \\text{\u20AC wird um} 20 \\text{\\% erh\xF6ht.}",
        "\\text{Wie teuer ist er danach?}"
      ],
      figur: null,
      formel: "45*1.2",
      antwort: "54",
      loesungTex: [
        "45 \\cdot  1{,}2 = 54"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N04",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Nach einem Rabatt von 15 % kostet ein Buch 34 \u20AC. Wie teuer war es vorher?",
      aufgabeTex: [
        "\\text{Nach einem Rabatt von} 15 \\text{\\% kostet ein Buch} 34 \\text{\u20AC.}",
        "\\text{Wie teuer war es vorher?}"
      ],
      figur: null,
      formel: "34/0.85",
      antwort: "40",
      loesungTex: [
        "\\text{Neuer Preis} = 85 \\text{\\% des alten Preises, also} 34 \\div  0{,}85 = 40"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N05",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Grundst\xFCck hat 400 m\xB2. 30 % davon sind bebaut. Wie viele m\xB2 sind bebaut?",
      aufgabeTex: [
        "\\text{Ein Grundst\xFCck hat} 400 \\text{m\xB2.} 30 \\text{\\% davon sind bebaut.}",
        "\\text{Wie viele m\xB2 sind bebaut?}"
      ],
      figur: null,
      formel: "0.3*400",
      antwort: "120",
      loesungTex: [
        "0{,}3 \\cdot  400 = 120"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N06",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Zinsrechnung",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Auf ein Konto mit 2000 \u20AC werden 3 % Zinsen f\xFCr ein Jahr gezahlt. Wie viel Zinsen gibt es?",
      aufgabeTex: [
        "\\text{Auf ein Konto mit} 2000 \\text{\u20AC werden} 3 \\text{\\% Zinsen f\xFCr ein Jahr gezahlt.}",
        "\\text{Wie viel Zinsen gibt es?}"
      ],
      figur: null,
      formel: "2000*0.03",
      antwort: "60",
      loesungTex: [
        "2000 \\cdot  0{,}03 = 60"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N07",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Zinsrechnung",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Kapital von 1500 \u20AC wird 3 Jahre lang mit 4 % pro Jahr verzinst (einfache Zinsen). Wie hoch sind die Zinsen insgesamt?",
      aufgabeTex: [
        "\\text{Ein Kapital von} 1500 \\text{\u20AC wird} 3 \\text{Jahre lang mit} 4 \\text{\\% pro Jahr verzinst (einfache Zinsen).}",
        "\\text{Wie hoch sind die Zinsen insgesamt?}"
      ],
      figur: null,
      formel: "1500*0.04*3",
      antwort: "180",
      loesungTex: [
        "1500 \\cdot  0{,}04 \\cdot  3 = 180"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N08",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Zinsrechnung",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Aus 800 \u20AC entstehen in einem Jahr 28 \u20AC Zinsen. Wie hoch ist der Zinssatz?",
      aufgabeTex: [
        "\\text{Aus} 800 \\text{\u20AC entstehen in einem Jahr} 28 \\text{\u20AC Zinsen.}",
        "\\text{Wie hoch ist der Zinssatz?}"
      ],
      figur: null,
      formel: "28/800*100",
      antwort: "3.5",
      loesungTex: [
        "28 \\div  800 \\cdot  100 = 3{,}5 \\text{(\\%)}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N09",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Proportionale Zuordnungen",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "3 kg \xC4pfel kosten 4,50 \u20AC. Was kosten 5 kg?",
      aufgabeTex: [
        "3 \\text{kg \xC4pfel kosten} 4{,}50 \\text{\u20AC.}",
        "\\text{Was kosten} 5 \\text{kg?}"
      ],
      figur: null,
      formel: "4.5/3*5",
      antwort: "7.5",
      loesungTex: [
        "4{,}50 \\text{\u20AC} \\div  3 \\cdot  5 = 7{,}50 \\text{\u20AC}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N10",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Proportionale Zuordnungen",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Auto braucht auf 100 km 6 Liter. Wie viel Liter braucht es f\xFCr 350 km?",
      aufgabeTex: [
        "\\text{Ein Auto braucht auf} 100 \\text{km} 6 \\text{Liter.}",
        "\\text{Wie viel Liter braucht es f\xFCr} 350 \\text{km?}"
      ],
      figur: null,
      formel: "6/100*350",
      antwort: "21",
      loesungTex: [
        "6 \\div  100 \\cdot  350 = 21 \\text{Liter}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N11",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Proportionale Zuordnungen",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Zug f\xE4hrt konstant 60 km/h. Wie lange braucht er f\xFCr 300 km?",
      aufgabeTex: [
        "\\text{Ein Zug f\xE4hrt konstant} 60 \\text{km/h.}",
        "\\text{Wie lange braucht er f\xFCr} 300 \\text{km?}"
      ],
      figur: null,
      formel: "300/60",
      antwort: "5",
      loesungTex: [
        "300 \\div  60 = 5 \\text{Stunden}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N12",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Antiproportionale Zuordnungen",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "5 Arbeiter brauchen f\xFCr eine Aufgabe 12 Tage. Wie lange brauchen 4 Arbeiter (gleiche Leistung)?",
      aufgabeTex: [
        "5 \\text{Arbeiter brauchen f\xFCr eine Aufgabe} 12 \\text{Tage.}",
        "\\text{Wie lange brauchen} 4 \\text{Arbeiter (gleiche Leistung)?}"
      ],
      figur: null,
      formel: "5*12/4",
      antwort: "15",
      loesungTex: [
        "\\text{Produkt Arbeiter} \\cdot  \\text{Tage bleibt gleich:} 5 \\cdot  12 = 60 \\text{, also} 60 \\div  4 = 15 \\text{Tage}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N13",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Antiproportionale Zuordnungen",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "12 Maler streichen einen Raum in 6 Tagen. Wie viele Maler schaffen es in 4 Tagen?",
      aufgabeTex: [
        "12 \\text{Maler streichen einen Raum in} 6 \\text{Tagen.}",
        "\\text{Wie viele Maler schaffen es in} 4 \\text{Tagen?}"
      ],
      figur: null,
      formel: "12*6/4",
      antwort: "18",
      loesungTex: [
        "12 \\cdot  6 = 72 \\text{, also} 72 \\div  4 = 18 \\text{Maler}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N14",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "L\xF6se die Gleichung: 3x + 7 = 22",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} 3x + 7 = 22"
      ],
      figur: null,
      formel: "(22-7)/3",
      antwort: "5",
      loesungTex: [
        "3x = 15 \\text{, also} x = 5"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N15",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "L\xF6se die Gleichung: 5x \u2212 4 = 2x + 11",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} 5x - 4 = 2x + 11"
      ],
      figur: null,
      formel: "(11+4)/(5-2)",
      antwort: "5",
      loesungTex: [
        "3x = 15 \\text{, also} x = 5"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N16",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "L\xF6se die Gleichung: 4(x \u2212 2) = 20",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} 4(x - 2) = 20"
      ],
      figur: null,
      formel: "20/4+2",
      antwort: "7",
      loesungTex: [
        "x - 2 = 5 \\text{, also} x = 7"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N17",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "L\xF6se die Gleichung: x/3 + 5 = 9",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} \\frac{x}{3} + 5 = 9"
      ],
      figur: null,
      formel: "(9-5)*3",
      antwort: "12",
      loesungTex: [
        "\\frac{x}{3} = 4 \\text{, also} x = 12"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N18",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Zwei Scheitelwinkel: Einer misst 47\xB0. Wie gro\xDF ist der andere?",
      aufgabeTex: [
        "\\text{Zwei Scheitelwinkel: Einer misst} 47^{\\circ} \\text{.}",
        "\\text{Wie gro\xDF ist der andere?}"
      ],
      figur: null,
      formel: "47",
      antwort: "47",
      loesungTex: [
        "\\text{Scheitelwinkel sind gleich gro\xDF.}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N19",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Nebenwinkel misst 123\xB0. Wie gro\xDF ist der andere Nebenwinkel?",
      aufgabeTex: [
        "\\text{Ein Nebenwinkel misst} 123^{\\circ} \\text{.}",
        "\\text{Wie gro\xDF ist der andere Nebenwinkel?}"
      ],
      figur: null,
      formel: "180-123",
      antwort: "57",
      loesungTex: [
        "\\text{Nebenwinkel erg\xE4nzen sich zu} 180^{\\circ} \\text{.}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N20",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "In einem Dreieck messen zwei Winkel 58\xB0 und 67\xB0. Wie gro\xDF ist der dritte?",
      aufgabeTex: [
        "\\text{In einem Dreieck messen zwei Winkel} 58^{\\circ} \\text{und} 67^{\\circ} \\text{.}",
        "\\text{Wie gro\xDF ist der dritte?}"
      ],
      figur: null,
      formel: "180-58-67",
      antwort: "55",
      loesungTex: [
        "\\text{Die Winkelsumme im Dreieck ist} 180^{\\circ} \\text{.}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N21",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein gleichschenkliges Dreieck hat an der Basis je 40\xB0. Wie gro\xDF ist der Winkel an der Spitze?",
      aufgabeTex: [
        "\\text{Ein gleichschenkliges Dreieck hat an der Basis je} 40^{\\circ} \\text{.}",
        "\\text{Wie gro\xDF ist der Winkel an der Spitze?}"
      ],
      figur: null,
      formel: "180-2*40",
      antwort: "100",
      loesungTex: [
        "180^{\\circ} - 2 \\cdot  40^{\\circ} = 100^{\\circ}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N22",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Viereck hat die Winkel 85\xB0, 110\xB0 und 70\xB0. Wie gro\xDF ist der vierte Winkel?",
      aufgabeTex: [
        "\\text{Ein Viereck hat die Winkel} 85^{\\circ} \\text{,} 110^{\\circ} \\text{und} 70^{\\circ} \\text{.}",
        "\\text{Wie gro\xDF ist der vierte Winkel?}"
      ],
      figur: null,
      formel: "360-85-110-70",
      antwort: "95",
      loesungTex: [
        "\\text{Die Winkelsumme im Viereck ist} 360^{\\circ} \\text{.}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N23",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "begruenden",
      schwierigkeit: 2,
      aufgabe: "Begr\xFCnde: Stufenwinkel an parallelen Geraden sind gleich gro\xDF.",
      aufgabeTex: [
        "\\text{Begr\xFCnde: Stufenwinkel an parallelen Geraden sind gleich gro\xDF.}"
      ],
      figur: null,
      formel: null,
      antwort: null,
      loesungTex: [
        "\\text{Parallele Geraden schneiden eine Querschnittsgerade unter gleichen Winkeln.}",
        "\\text{Die Stufenwinkel liegen in gleicher Lage an dieser Querschnittsgeraden, also sind sie gleich gro\xDF.}"
      ],
      hinweis: null,
      status: "neu, L\xF6sung von Hand"
    },
    {
      id: "N24",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Dreieck hat die Grundseite g = 8 cm und die H\xF6he h = 5 cm. Berechne den Fl\xE4cheninhalt.",
      aufgabeTex: [
        "\\text{Ein Dreieck hat die Grundseite g} = 8 \\text{cm und die H\xF6he h} = 5 \\text{cm.}",
        "\\text{Berechne den Fl\xE4cheninhalt.}"
      ],
      figur: null,
      formel: "8*5/2",
      antwort: "20",
      loesungTex: [
        "\\text{A} = \\text{g} \\cdot  \\text{h} \\div  2 = 20 \\text{cm\xB2}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N25",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Trapez hat die parallelen Seiten a = 6 cm und c = 10 cm und die H\xF6he h = 4 cm. Berechne den Fl\xE4cheninhalt.",
      aufgabeTex: [
        "\\text{Ein Trapez hat die parallelen Seiten} a = 6 \\text{cm und} c = 10 \\text{cm und die H\xF6he h} = 4 \\text{cm.}",
        "\\text{Berechne den Fl\xE4cheninhalt.}"
      ],
      figur: null,
      formel: "(6+10)/2*4",
      antwort: "32",
      loesungTex: [
        "\\text{A} = \\text{(a} + \\text{c)} \\div  2 \\cdot  \\text{h} = 32 \\text{cm\xB2}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N26",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Ein Rechteck hat die Seiten x und x + 3. Stelle einen Term f\xFCr den Fl\xE4cheninhalt auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Ein Rechteck hat die Seiten} x \\text{und} x + 3 \\text{.}",
        "\\text{Stelle einen Term f\xFCr den Fl\xE4cheninhalt auf und vereinfache ihn.}"
      ],
      figur: null,
      formel: "x*(x+3)",
      antwort: "x^2+3*x",
      loesungTex: [
        "\\text{A} = x \\cdot  \\text{(x} + 3) = \\text{x\xB2} + 3x"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N27",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Ein Dreieck hat die Grundseite 2x und die H\xF6he x + 1. Stelle einen Term f\xFCr den Fl\xE4cheninhalt auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Ein Dreieck hat die Grundseite} 2x \\text{und die H\xF6he} x + 1 \\text{.}",
        "\\text{Stelle einen Term f\xFCr den Fl\xE4cheninhalt auf und vereinfache ihn.}"
      ],
      figur: null,
      formel: "2*x*(x+1)/2",
      antwort: "x^2+x",
      loesungTex: [
        "\\text{A} = 2x \\cdot  \\text{(x} + 1) \\div  2 = \\text{x\xB2} + x"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N28",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Quader hat die Kanten 4 cm, 3 cm und 2 cm. Berechne das Volumen.",
      aufgabeTex: [
        "\\text{Ein Quader hat die Kanten} 4 \\text{cm,} 3 \\text{cm und} 2 \\text{cm.}",
        "\\text{Berechne das Volumen.}"
      ],
      figur: null,
      formel: "4*3*2",
      antwort: "24",
      loesungTex: [
        "\\text{V} = a \\cdot  b \\cdot  c = 24 \\text{cm\xB3}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N29",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein W\xFCrfel hat die Kantenl\xE4nge 5 cm. Berechne die Oberfl\xE4che.",
      aufgabeTex: [
        "\\text{Ein W\xFCrfel hat die Kantenl\xE4nge} 5 \\text{cm.}",
        "\\text{Berechne die Oberfl\xE4che.}"
      ],
      figur: null,
      formel: "6*5^2",
      antwort: "150",
      loesungTex: [
        "\\text{O} = 6 \\cdot  \\text{a\xB2} = 150 \\text{cm\xB2}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N30",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Ein Quader hat die Kanten a, a und 2a. Stelle einen Term f\xFCr das Volumen auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Ein Quader hat die Kanten} a \\text{,} a \\text{und} 2a \\text{.}",
        "\\text{Stelle einen Term f\xFCr das Volumen auf und vereinfache ihn.}"
      ],
      figur: null,
      formel: "a*a*2*a",
      antwort: "2*a^3",
      loesungTex: [
        "\\text{V} = a \\cdot  a \\cdot  2a = \\text{2a\xB3}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N31",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Prisma hat als Grundfl\xE4che ein Dreieck mit g = 6 cm und h = 4 cm. Die H\xF6he des Prismas ist 10 cm. Berechne das Volumen.",
      aufgabeTex: [
        "\\text{Ein Prisma hat als Grundfl\xE4che ein Dreieck mit g} = 6 \\text{cm und h} = 4 \\text{cm.}",
        "\\text{Die H\xF6he des Prismas ist} 10 \\text{cm.}",
        "\\text{Berechne das Volumen.}"
      ],
      figur: null,
      formel: "6*4/2*10",
      antwort: "120",
      loesungTex: [
        "\\text{V} = \\text{Grundfl\xE4che} \\cdot  \\text{H\xF6he} = (6 \\cdot  4 \\div  2) \\cdot  10 = 120 \\text{cm\xB3}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N32",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne: (\u22123) \xB7 (\u22124) \u2212 2 \xB7 5",
      aufgabeTex: [
        "\\text{Berechne:} (-3) \\cdot  (-4) - 2 \\cdot  5"
      ],
      figur: null,
      formel: "(-3)*(-4)-2*5",
      antwort: "2",
      loesungTex: [
        "12 - 10 = 2"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N33",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne: \u221215 : 3 + (\u22122) \xB7 (\u22124)",
      aufgabeTex: [
        "\\text{Berechne:} -15 \\div  3 + (-2) \\cdot  (-4)"
      ],
      figur: null,
      formel: "-15/3+(-2)*(-4)",
      antwort: "3",
      loesungTex: [
        "-5 + 8 = 3"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N34",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Die Temperatur betr\xE4gt 4 \xB0C und f\xE4llt um 9 Grad. Welche Temperatur herrscht danach?",
      aufgabeTex: [
        "\\text{Die Temperatur betr\xE4gt} 4 \\text{\xB0C und f\xE4llt um} 9 \\text{Grad.}",
        "\\text{Welche Temperatur herrscht danach?}"
      ],
      figur: null,
      formel: "4-9",
      antwort: "-5",
      loesungTex: [
        "4 - 9 = -5 \\text{\xB0C}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N35",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Vereinfache: 3(x + 4) \u2212 2x",
      aufgabeTex: [
        "\\text{Vereinfache:} 3(x + 4) - 2x"
      ],
      figur: null,
      formel: "3*(x+4)-2*x",
      antwort: "x+12",
      loesungTex: [
        "3x + 12 - 2x = x + 12"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N36",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache: 5a \u2212 (2a \u2212 3) + 4",
      aufgabeTex: [
        "\\text{Vereinfache:} 5a - (2a - 3) + 4"
      ],
      figur: null,
      formel: "5*a-(2*a-3)+4",
      antwort: "3*a+7",
      loesungTex: [
        "5a - 2a + 3 + 4 = 3a + 7"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N37",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 1,
      aufgabe: "Vereinfache: (6x \u2212 9) : 3",
      aufgabeTex: [
        "\\text{Vereinfache:} (6x - 9) \\div  3"
      ],
      figur: null,
      formel: "(6*x-9)/3",
      antwort: "2*x-3",
      loesungTex: [
        "6x \\div  3 - 9 \\div  3 = 2x - 3"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N38",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Begr\xFCnden und Beweisen mit Variablen",
      kapitel: "III. Terme und Gleichungen",
      typ: "begruenden",
      schwierigkeit: 2,
      aufgabe: "Begr\xFCnde: Das Produkt zweier aufeinanderfolgender ungerader Zahlen ist ungerade.",
      aufgabeTex: [
        "\\text{Begr\xFCnde: Das Produkt zweier aufeinanderfolgender ungerader Zahlen ist ungerade.}"
      ],
      figur: null,
      formel: null,
      antwort: null,
      loesungTex: [
        "\\text{Ungerade Zahlen haben die Form} 2a+1 \\text{und} 2a+3 \\text{.}",
        "\\text{Das Produkt} (2a+1)(2a+3) = 4a^{2} + 8a + 3 = 2(2a^{2} + 4a + 1) + 1 \\text{ist ungerade.}"
      ],
      hinweis: null,
      status: "neu, L\xF6sung von Hand"
    },
    {
      id: "N39",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Begr\xFCnden und Beweisen mit Variablen",
      kapitel: "III. Terme und Gleichungen",
      typ: "begruenden",
      schwierigkeit: 3,
      aufgabe: "Begr\xFCnde: (2n + 1)\xB2 \u2212 1 ist f\xFCr jede nat\xFCrliche Zahl n durch 4 teilbar.",
      aufgabeTex: [
        "\\text{Begr\xFCnde:} (2n + 1)^{2} - 1 \\text{ist f\xFCr jede nat\xFCrliche Zahl} n \\text{durch} 4 \\text{teilbar.}"
      ],
      figur: null,
      formel: null,
      antwort: null,
      loesungTex: [
        "(2n+1)^{2} - 1 = 4n^{2} + 4n + 1 - 1 = 4n(n + 1) \\text{.}",
        "\\text{Da n(n} + 1) \\text{eine ganze Zahl ist, ist der Term durch} 4 \\text{teilbar.}"
      ],
      hinweis: null,
      status: "neu, L\xF6sung von Hand"
    },
    {
      id: "N40",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Mittelwert, Median und H\xE4ufigkeit",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne den Mittelwert der Zahlen 4, 7, 9, 12 und 8.",
      aufgabeTex: [
        "\\text{Berechne den Mittelwert der Zahlen} 4 \\text{,} 7 \\text{,} 9 \\text{,} 12 \\text{und} 8 \\text{.}"
      ],
      figur: null,
      formel: "(4+7+9+12+8)/5",
      antwort: "8",
      loesungTex: [
        "40 \\div  5 = 8"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N41",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Mittelwert, Median und H\xE4ufigkeit",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein W\xFCrfel wird 50-mal geworfen. Die Sechs f\xE4llt 9-mal. Wie gro\xDF ist die relative H\xE4ufigkeit?",
      aufgabeTex: [
        "\\text{Ein W\xFCrfel wird 50-mal geworfen.}",
        "\\text{Die Sechs f\xE4llt 9-mal.}",
        "\\text{Wie gro\xDF ist die relative H\xE4ufigkeit?}"
      ],
      figur: null,
      formel: "9/50",
      antwort: "0.18",
      loesungTex: [
        "9 \\div  50 = 0{,}18"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N42",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Mittelwert, Median und H\xE4ufigkeit",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Bestimme den Median der Zahlen 3, 5, 6, 8, 9, 10, 12.",
      aufgabeTex: [
        "\\text{Bestimme den Median der Zahlen} 3 \\text{,} 5 \\text{,} 6 \\text{,} 8 \\text{,} 9 \\text{,} 10 \\text{,} 12 \\text{.}"
      ],
      figur: null,
      formel: "8",
      antwort: "8",
      loesungTex: [
        "\\text{Die mittlere von} 7 \\text{geordneten Zahlen ist die} 4 \\text{.}",
        "\\text{Zahl:} 8 \\text{.}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N43",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne 25 % von 80.",
      aufgabeTex: [
        "\\text{Berechne} 25 \\text{\\% von} 80 \\text{.}"
      ],
      figur: null,
      formel: "0.25*80",
      antwort: "20",
      loesungTex: [
        "0{,}25 \\cdot  80 = 20"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N44",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Proportionale Zuordnungen",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Heft kostet 1,20 \u20AC. Was kosten 7 Hefte?",
      aufgabeTex: [
        "\\text{Ein Heft kostet} 1{,}20 \\text{\u20AC.}",
        "\\text{Was kosten} 7 \\text{Hefte?}"
      ],
      figur: null,
      formel: "1.2*7",
      antwort: "8.4",
      loesungTex: [
        "7 \\cdot  1{,}20 \\text{\u20AC} = 8{,}40 \\text{\u20AC}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N45",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Rechnen mit negativen Zahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne: 7 \xB7 (\u22123)",
      aufgabeTex: [
        "\\text{Berechne:} 7 \\cdot  (-3)"
      ],
      figur: null,
      formel: "7*(-3)",
      antwort: "-21",
      loesungTex: [
        "7 \\cdot  (-3) = -21"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N46",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche addieren und subtrahieren",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne: 3/4 + 1/8",
      aufgabeTex: [
        "\\text{Berechne:} \\frac{3}{4} + \\frac{1}{8}"
      ],
      figur: null,
      formel: "3/4+1/8",
      antwort: "7/8",
      loesungTex: [
        "\\frac{6}{8} + \\frac{1}{8} = \\frac{7}{8}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N47",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Klammern und Vorzeichen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Berechne: 12 \u2212 (\u22125)",
      aufgabeTex: [
        "\\text{Berechne:} 12 - (-5)"
      ],
      figur: null,
      formel: "12-(-5)",
      antwort: "17",
      loesungTex: [
        "12 + 5 = 17"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N48",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Rechteck hat die Seiten 7 cm und 4 cm. Berechne den Fl\xE4cheninhalt.",
      aufgabeTex: [
        "\\text{Ein Rechteck hat die Seiten} 7 \\text{cm und} 4 \\text{cm.}",
        "\\text{Berechne den Fl\xE4cheninhalt.}"
      ],
      figur: null,
      formel: "7*4",
      antwort: "28",
      loesungTex: [
        "\\text{A} = 7 \\cdot  4 = 28 \\text{cm\xB2}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N49",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Dreieck hat die Winkel 60\xB0 und 70\xB0. Wie gro\xDF ist der dritte Winkel?",
      aufgabeTex: [
        "\\text{Ein Dreieck hat die Winkel} 60^{\\circ} \\text{und} 70^{\\circ} \\text{.}",
        "\\text{Wie gro\xDF ist der dritte Winkel?}"
      ],
      figur: null,
      formel: "180-60-70",
      antwort: "50",
      loesungTex: [
        "180^{\\circ} - 60^{\\circ} - 70^{\\circ} = 50^{\\circ}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N50",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Wahrscheinlichkeit \u2013 Laplace",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein W\xFCrfel wird einmal geworfen. Wie gro\xDF ist die Wahrscheinlichkeit f\xFCr eine 2?",
      aufgabeTex: [
        "\\text{Ein W\xFCrfel wird einmal geworfen.}",
        "\\text{Wie gro\xDF ist die Wahrscheinlichkeit f\xFCr eine} 2 \\text{?}"
      ],
      figur: null,
      formel: "1/6",
      antwort: "1/6",
      loesungTex: [
        "1 \\text{g\xFCnstiges Ergebnis von} 6 \\text{gleich wahrscheinlichen: P} = \\frac{1}{6}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N51",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "L\xF6se die Gleichung: 2x = 14",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} 2x = 14"
      ],
      figur: null,
      formel: "14/2",
      antwort: "7",
      loesungTex: [
        "x = 14 \\div  2 = 7"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N52",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Zahlenfolgen \u2013 Bildungsgesetz finden",
      kapitel: "VI. Lineare Funktionen",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Die Folge 3, 7, 11, 15, \u2026 hat das Bildungsgesetz a(n) = 4n \u2212 1. Welches Glied steht an der 6. Stelle?",
      aufgabeTex: [
        "\\text{Die Folge} 3 \\text{,} 7 \\text{,} 11 \\text{,} 15 \\text{, \u2026 hat das Bildungsgesetz a(n)} = 4n - 1 \\text{.}",
        "\\text{Welches Glied steht an der} 6 \\text{.}",
        "\\text{Stelle?}"
      ],
      figur: null,
      formel: "4*6-1",
      antwort: "23",
      loesungTex: [
        "a(6) = 4 \\cdot  6 - 1 = 23"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N53",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Zinsrechnung",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Kapital von 2500 \u20AC wird 2 Jahre lang mit 4 % verzinst (einfache Zinsen). Wie hoch sind die Zinsen?",
      aufgabeTex: [
        "\\text{Ein Kapital von} 2500 \\text{\u20AC wird} 2 \\text{Jahre lang mit} 4 \\text{\\% verzinst (einfache Zinsen).}",
        "\\text{Wie hoch sind die Zinsen?}"
      ],
      figur: null,
      formel: "2500*0.04*2",
      antwort: "200",
      loesungTex: [
        "2500 \\cdot  0{,}04 \\cdot  2 = 200 \\text{\u20AC}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N54",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Artikel kostet 65 \u20AC. Er wird um 30 % reduziert. Wie viel kostet er jetzt?",
      aufgabeTex: [
        "\\text{Ein Artikel kostet} 65 \\text{\u20AC.}",
        "\\text{Er wird um} 30 \\text{\\% reduziert.}",
        "\\text{Wie viel kostet er jetzt?}"
      ],
      figur: null,
      formel: "65*0.7",
      antwort: "45.5",
      loesungTex: [
        "65 \\cdot  0{,}70 = 45{,}50 \\text{\u20AC}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N55",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Betrag von 240 \u20AC wird um 15 % erh\xF6ht. Wie hoch ist der neue Betrag?",
      aufgabeTex: [
        "\\text{Ein Betrag von} 240 \\text{\u20AC wird um} 15 \\text{\\% erh\xF6ht.}",
        "\\text{Wie hoch ist der neue Betrag?}"
      ],
      figur: null,
      formel: "240*1.15",
      antwort: "276",
      loesungTex: [
        "240 \\cdot  1{,}15 = 276 \\text{\u20AC}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N56",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "45 ist 15 % von einer Zahl. Wie gro\xDF ist diese Zahl?",
      aufgabeTex: [
        "45 \\text{ist} 15 \\text{\\% von einer Zahl.}",
        "\\text{Wie gro\xDF ist diese Zahl?}"
      ],
      figur: null,
      formel: "45/0.15",
      antwort: "300",
      loesungTex: [
        "45 \\div  0{,}15 = 300"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N57",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Werte berechnen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne: (\u22122)\xB2 \u2212 3 \xB7 (\u22124)",
      aufgabeTex: [
        "\\text{Berechne:} (-2)^{2} - 3 \\cdot  (-4)"
      ],
      figur: null,
      formel: "(-2)^2-3*(-4)",
      antwort: "16",
      loesungTex: [
        "4 + 12 = 16"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N58",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Potenzen und Rechenreihenfolge",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne: (\u22123/4) \xB7 (\u22128/9) : (\u22122)",
      aufgabeTex: [
        "\\text{Berechne:} (-\\frac{3}{4}) \\cdot  (-\\frac{8}{9}) \\div  (-2)"
      ],
      figur: null,
      formel: "(-3/4)*(-8/9)/(-2)",
      antwort: "-1/3",
      loesungTex: [
        "(\\frac{2}{3}) \\div  (-2) = -\\frac{1}{3}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N59",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rechengesetze \u2013 geschickt rechnen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Berechne geschickt: 25 \xB7 17 \xB7 4",
      aufgabeTex: [
        "\\text{Berechne geschickt:} 25 \\cdot  17 \\cdot  4"
      ],
      figur: null,
      formel: "25*17*4",
      antwort: "1700",
      loesungTex: [
        "(25 \\cdot  4) \\cdot  17 = 100 \\cdot  17 = 1700"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N60",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache: 4(2x \u2212 3) \u2212 3(x + 1)",
      aufgabeTex: [
        "\\text{Vereinfache:} 4(2x - 3) - 3(x + 1)"
      ],
      figur: null,
      formel: "4*(2x-3)-3*(x+1)",
      antwort: "5x-15",
      loesungTex: [
        "8x - 12 - 3x - 3 = 5x - 15"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N61",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Vereinfache: (3x\xB2 \u2212 2x) + (x\xB2 + 5x)",
      aufgabeTex: [
        "\\text{Vereinfache:} (3x^{2} - 2x) + \\text{(x\xB2} + 5x)"
      ],
      figur: null,
      formel: "(3*x^2-2*x)+(x^2+5*x)",
      antwort: "4x^2+3x",
      loesungTex: [
        "3x^{2} + \\text{x\xB2} - 2x + 5x = 4x^{2} + 3x"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N62",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "L\xF6se die Gleichung: 3(x \u2212 4) = 2x + 1",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} 3(x - 4) = 2x + 1"
      ],
      figur: null,
      formel: "(1+3*4)",
      antwort: "13",
      loesungTex: [
        "3x - 12 = 2x + 1 \\text{, also} x = 13"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N63",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Trapez hat die parallelen Seiten 5 cm und 9 cm und die H\xF6he 6 cm. Berechne den Fl\xE4cheninhalt.",
      aufgabeTex: [
        "\\text{Ein Trapez hat die parallelen Seiten} 5 \\text{cm und} 9 \\text{cm und die H\xF6he} 6 \\text{cm.}",
        "\\text{Berechne den Fl\xE4cheninhalt.}"
      ],
      figur: null,
      formel: "(5+9)/2*6",
      antwort: "42",
      loesungTex: [
        "\\text{A} = (5 + 9) \\div  2 \\cdot  6 = 42 \\text{cm\xB2}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N64",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 2,
      aufgabe: "Ein Dreieck hat die Grundseite 12 cm und die H\xF6he (x + 2) cm. Stelle einen Term f\xFCr den Fl\xE4cheninhalt auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Ein Dreieck hat die Grundseite} 12 \\text{cm und die H\xF6he (x} + 2) \\text{cm.}",
        "\\text{Stelle einen Term f\xFCr den Fl\xE4cheninhalt auf und vereinfache ihn.}"
      ],
      figur: null,
      formel: "12*(x+2)/2",
      antwort: "6x+12",
      loesungTex: [
        "\\text{A} = 12 \\cdot  \\text{(x} + 2) \\div  2 = 6x + 12"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N65",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Quader hat die Kanten 5 cm, 4 cm und 3 cm. Berechne die Oberfl\xE4che.",
      aufgabeTex: [
        "\\text{Ein Quader hat die Kanten} 5 \\text{cm,} 4 \\text{cm und} 3 \\text{cm.}",
        "\\text{Berechne die Oberfl\xE4che.}"
      ],
      figur: null,
      formel: "2*(5*4+5*3+4*3)",
      antwort: "94",
      loesungTex: [
        "\\text{O} = 2 \\cdot  (20 + 15 + 12) = 94 \\text{cm\xB2}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N66",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Wahrscheinlichkeit \u2013 Laplace",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Zwei faire M\xFCnzen werden geworfen. Wie gro\xDF ist die Wahrscheinlichkeit, dass beide Kopf zeigen?",
      aufgabeTex: [
        "\\text{Zwei faire M\xFCnzen werden geworfen.}",
        "\\text{Wie gro\xDF ist die Wahrscheinlichkeit, dass beide Kopf zeigen?}"
      ],
      figur: null,
      formel: "1/2*1/2",
      antwort: "1/4",
      loesungTex: [
        "\\text{P} = \\frac{1}{2} \\cdot  \\frac{1}{2} = \\frac{1}{4}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N67",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Mittelwert, Median und H\xE4ufigkeit",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Bestimme den Median der Zahlen 3, 9, 4, 7, 12, 1.",
      aufgabeTex: [
        "\\text{Bestimme den Median der Zahlen} 3 \\text{,} 9 \\text{,} 4 \\text{,} 7 \\text{,} 12 \\text{,} 1 \\text{.}"
      ],
      figur: null,
      formel: "(4+7)/2",
      antwort: "5.5",
      loesungTex: [
        "\\text{Geordnet:} 1 \\text{,} 3 \\text{,} 4 \\text{,} 7 \\text{,} 9 \\text{,} 12 \\text{.}",
        "\\text{Median} = (4 + 7) \\div  2 = 5{,}5"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N68",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Winkel misst 47\xB0. Wie gro\xDF ist sein Nebenwinkel?",
      aufgabeTex: [
        "\\text{Ein Winkel misst} 47^{\\circ} \\text{.}",
        "\\text{Wie gro\xDF ist sein Nebenwinkel?}"
      ],
      figur: null,
      formel: "180-47",
      antwort: "133",
      loesungTex: [
        "180^{\\circ} - 47^{\\circ} = 133^{\\circ}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N69",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Wahrscheinlichkeit \u2013 Laplace",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Gl\xFCcksrad hat 8 gleich gro\xDFe Felder, 3 davon sind rot. Wie gro\xDF ist die Wahrscheinlichkeit, rot zu treffen?",
      aufgabeTex: [
        "\\text{Ein Gl\xFCcksrad hat} 8 \\text{gleich gro\xDFe Felder,} 3 \\text{davon sind rot.}",
        "\\text{Wie gro\xDF ist die Wahrscheinlichkeit, rot zu treffen?}"
      ],
      figur: null,
      formel: "3/8",
      antwort: "3/8",
      loesungTex: [
        "3 \\text{g\xFCnstige von} 8 \\text{Feldern: P} = \\frac{3}{8}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N70",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Lineare Funktionen \u2013 Steigung und Funktionswerte",
      kapitel: "VI. Lineare Funktionen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Eine Gerade geht durch die Punkte (0|1) und (2|5). Wie gro\xDF ist ihre Steigung?",
      aufgabeTex: [
        "\\text{Eine Gerade geht durch die Punkte (0|1) und (2|5).}",
        "\\text{Wie gro\xDF ist ihre Steigung?}"
      ],
      figur: null,
      formel: "(5-1)/(2-0)",
      antwort: "2",
      loesungTex: [
        "\\text{m} = (5 - 1) \\div  (2 - 0) = 2"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N71",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Proportionale Zuordnungen",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Mit 12 Arbeitern dauert eine Baustelle 28 Tage. Wie viele Arbeiter braucht man f\xFCr 16 Tage?",
      aufgabeTex: [
        "\\text{Mit} 12 \\text{Arbeitern dauert eine Baustelle} 28 \\text{Tage.}",
        "\\text{Wie viele Arbeiter braucht man f\xFCr} 16 \\text{Tage?}"
      ],
      figur: null,
      formel: "12*28/16",
      antwort: "21",
      loesungTex: [
        "\\text{Antiproportional:} 12 \\cdot  28 = 336 \\text{,} 336 \\div  16 = 21 \\text{Arbeiter}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N72",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Prozentrechnung \u2013 Grundaufgaben",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "Ein Preis von 200 \u20AC wird zuerst um 10 % gesenkt und danach um 10 % erh\xF6ht. Wie teuer ist er am Ende?",
      aufgabeTex: [
        "\\text{Ein Preis von} 200 \\text{\u20AC wird zuerst um} 10 \\text{\\% gesenkt und danach um} 10 \\text{\\% erh\xF6ht.}",
        "\\text{Wie teuer ist er am Ende?}"
      ],
      figur: null,
      formel: "200*0.9*1.1",
      antwort: "198",
      loesungTex: [
        "200 \\cdot  0{,}9 \\cdot  1{,}1 = 198 \\text{\u20AC}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N73",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "L\xF6se die Gleichung: x/4 \u2212 3 = 5",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} \\frac{x}{4} - 3 = 5"
      ],
      figur: null,
      formel: "(5+3)*4",
      antwort: "32",
      loesungTex: [
        "\\frac{x}{4} = 8 \\text{, also} x = 32"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N74",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "L\xF6se die Gleichung: 3(2x \u2212 1) \u2212 2(x + 4) = 5x \u2212 13",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} 3(2x - 1) - 2(x + 4) = 5x - 13"
      ],
      figur: null,
      formel: "(13-11)/(5-4)",
      antwort: "2",
      loesungTex: [
        "\\text{Linke Seite:} 4x - 11 \\text{.}",
        "\\text{Also} 4x - 11 = 5x - 13 \\text{, somit} x = 2 \\text{.}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N75",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "L\xF6se die Gleichung: x/2 + x/3 = 10",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} \\frac{x}{2} + \\frac{x}{3} = 10"
      ],
      figur: null,
      formel: "10*6/5",
      antwort: "12",
      loesungTex: [
        "\\text{Gemeinsamer Nenner} 6 \\frac{5x}{6} = 10 \\text{, also} x = 12"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N76",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache: (x/2 \u2212 1/3) \xB7 6",
      aufgabeTex: [
        "\\text{Vereinfache:} (\\frac{x}{2} - \\frac{1}{3}) \\cdot  6"
      ],
      figur: null,
      formel: "(x/2-1/3)*6",
      antwort: "3x-2",
      loesungTex: [
        "3x - 2"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N77",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache: (a + b)\xB2 \u2212 (a \u2212 b)\xB2",
      aufgabeTex: [
        "\\text{Vereinfache: (a} + \\text{b)\xB2} - \\text{(a} - \\text{b)\xB2}"
      ],
      figur: null,
      formel: "(a+b)^2-(a-b)^2",
      antwort: "4*a*b",
      loesungTex: [
        "\\text{(a\xB2} + 2ab + \\text{b\xB2)} - \\text{(a\xB2} - 2ab + \\text{b\xB2)} = 4ab"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N78",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache: 3x(x \u2212 2) \u2212 2(x\xB2 \u2212 4x)",
      aufgabeTex: [
        "\\text{Vereinfache:} 3x(x - 2) - 2(x^{2} - 4x)"
      ],
      figur: null,
      formel: "3*x*(x-2)-2*(x^2-4*x)",
      antwort: "x^2+2x",
      loesungTex: [
        "3x^{2} - 6x - 2x^{2} + 8x = \\text{x\xB2} + 2x"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N79",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Ein Quadrat hat die Seitenl\xE4nge (x + 1). Man entfernt ein Quadrat der Seitenl\xE4nge x. Stelle einen Term f\xFCr die verbleibende Fl\xE4che auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Ein Quadrat hat die Seitenl\xE4nge (x} + 1) \\text{.}",
        "\\text{Man entfernt ein Quadrat der Seitenl\xE4nge} x \\text{.}",
        "\\text{Stelle einen Term f\xFCr die verbleibende Fl\xE4che auf und vereinfache ihn.}"
      ],
      figur: null,
      formel: "(x+1)^2-x^2",
      antwort: "2x+1",
      loesungTex: [
        "\\text{(x} + 1)^{2} - \\text{x\xB2} = \\text{x\xB2} + 2x + 1 - \\text{x\xB2} = 2x + 1"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N80",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Ein W\xFCrfel hat die Kante a, ein Quader hat die Kanten a, a und 3a. Stelle einen Term f\xFCr die Summe ihrer Volumina auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Ein W\xFCrfel hat die Kante} a \\text{, ein Quader hat die Kanten} a \\text{,} a \\text{und} 3a \\text{.}",
        "\\text{Stelle einen Term f\xFCr die Summe ihrer Volumina auf und vereinfache ihn.}"
      ],
      figur: null,
      formel: "a^3+a*a*3*a",
      antwort: "4a^3",
      loesungTex: [
        "\\text{a\xB3} + \\text{3a\xB3} = \\text{4a\xB3}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N81",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Volumen und Oberfl\xE4che von K\xF6rpern",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Ein Quader hat die Kanten a, 2a und 3a. Stelle einen Term f\xFCr die Oberfl\xE4che auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Ein Quader hat die Kanten} a \\text{,} 2a \\text{und} 3a \\text{.}",
        "\\text{Stelle einen Term f\xFCr die Oberfl\xE4che auf und vereinfache ihn.}"
      ],
      figur: null,
      formel: "2*(a*2*a+a*3*a+2*a*3*a)",
      antwort: "22a^2",
      loesungTex: [
        "\\text{O} = 2 \\cdot  (2a^{2} + 3a^{2} + 6a^{2}) = 22a^{2}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N82",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Winkel an Geraden und Dreiecken",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Im Dreieck gilt: Der erste Winkel ist doppelt so gro\xDF wie \u03B2, der dritte Winkel ist dreimal so gro\xDF wie \u03B2. Wie gro\xDF ist \u03B2?",
      aufgabeTex: [
        "\\text{Im Dreieck gilt: Der erste Winkel ist doppelt so gro\xDF wie \u03B2, der dritte Winkel ist dreimal so gro\xDF wie \u03B2.}",
        "\\text{Wie gro\xDF ist \u03B2?}"
      ],
      figur: null,
      formel: "180/6",
      antwort: "30",
      loesungTex: [
        "\\text{\u03B2} + \\text{2\u03B2} + \\text{3\u03B2} = \\text{6\u03B2} = 180^{\\circ} \\text{, also \u03B2} = 30^{\\circ}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N83",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Wahrscheinlichkeit \u2013 Laplace",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Zwei faire W\xFCrfel werden gleichzeitig geworfen. Wie gro\xDF ist die Wahrscheinlichkeit f\xFCr die Augensumme 7?",
      aufgabeTex: [
        "\\text{Zwei faire W\xFCrfel werden gleichzeitig geworfen.}",
        "\\text{Wie gro\xDF ist die Wahrscheinlichkeit f\xFCr die Augensumme} 7 \\text{?}"
      ],
      figur: null,
      formel: "6/36",
      antwort: "1/6",
      loesungTex: [
        "\\text{G\xFCnstig sind} (1{,}6) \\text{,} (2{,}5) \\text{,} (3{,}4) \\text{,} (4{,}3) \\text{,} (5{,}2) \\text{,} (6{,}1) 6 \\text{von} 36 \\text{F\xE4llen, also} \\frac{1}{6}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N84",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Mittelwert, Median und H\xE4ufigkeit",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Der Mittelwert von vier Zahlen ist 12. Drei der Zahlen sind 10, 14 und 9. Wie lautet die vierte Zahl?",
      aufgabeTex: [
        "\\text{Der Mittelwert von vier Zahlen ist} 12 \\text{.}",
        "\\text{Drei der Zahlen sind} 10 \\text{,} 14 \\text{und} 9 \\text{.}",
        "\\text{Wie lautet die vierte Zahl?}"
      ],
      figur: null,
      formel: "4*12-(10+14+9)",
      antwort: "15",
      loesungTex: [
        "\\text{Summe aller vier:} 4 \\cdot  12 = 48 \\text{.}",
        "\\text{Die vierte Zahl ist} 48 - 33 = 15 \\text{.}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N85",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Zahlenfolgen \u2013 Bildungsgesetz finden",
      kapitel: "VI. Lineare Funktionen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Eine Zahlenfolge hat das Bildungsgesetz a(n) = 4n \u2212 3. Welche Nummer n hat das Glied 45?",
      aufgabeTex: [
        "\\text{Eine Zahlenfolge hat das Bildungsgesetz a(n)} = 4n - 3 \\text{.}",
        "\\text{Welche Nummer} n \\text{hat das Glied} 45 \\text{?}"
      ],
      figur: null,
      formel: "(45+3)/4",
      antwort: "12",
      loesungTex: [
        "4n - 3 = 45 \\text{, also} 4n = 48 \\text{und} n = 12"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N86",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Lineare Funktionen \u2013 Steigung und Funktionswerte",
      kapitel: "VI. Lineare Funktionen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Gegeben ist f(x) = 2x \u2212 5. Berechne f(\u22123).",
      aufgabeTex: [
        "\\text{Gegeben ist f(x)} = 2x - 5 \\text{.}",
        "\\text{Berechne f(\u22123).}"
      ],
      figur: null,
      formel: "2*(-3)-5",
      antwort: "-11",
      loesungTex: [
        "\\text{f(\u22123)} = 2 \\cdot  (-3) - 5 = -11"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N87",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Lineare Funktionen \u2013 Steigung und Funktionswerte",
      kapitel: "VI. Lineare Funktionen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Eine lineare Funktion hat f(0) = 4 und die Steigung \u22123. Berechne f(5).",
      aufgabeTex: [
        "\\text{Eine lineare Funktion hat f(0)} = 4 \\text{und die Steigung} -3 \\text{.}",
        "\\text{Berechne f(5).}"
      ],
      figur: null,
      formel: "4-3*5",
      antwort: "-11",
      loesungTex: [
        "\\text{f(x)} = -3x + 4 \\text{, also f(5)} = -15 + 4 = -11"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N88",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 Klammern aufl\xF6sen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache: \u22122(3a \u2212 4b) + 5(a \u2212 2b)",
      aufgabeTex: [
        "\\text{Vereinfache:} -2(3a - 4b) + 5(a - 2b)"
      ],
      figur: null,
      formel: "-2*(3*a-4*b)+5*(a-2*b)",
      antwort: "-a-2b",
      loesungTex: [
        "-6a + 8b + 5a - 10b = -a - 2b"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N89",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Br\xFCchen",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache: (2x + 3)/2 + (x \u2212 1)/3",
      aufgabeTex: [
        "\\text{Vereinfache:} (2x + 3)/2 + \\text{(x} - 1)/3"
      ],
      figur: null,
      formel: "(2*x+3)/2+(x-1)/3",
      antwort: "4/3*x+7/6",
      loesungTex: [
        "\\text{Gemeinsamer Nenner} 6 (6x + 9 + 2x - 2)/6 = (8x + 7)/6 = \\frac{4}{3} x + \\frac{7}{6}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N90",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Terme \u2013 vereinfachen mit Ausklammern",
      kapitel: "III. Terme und Gleichungen",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Vereinfache den Bruch: (6x\xB2 \u2212 9x) : 3x",
      aufgabeTex: [
        "\\text{Vereinfache den Bruch:} (6x^{2} - 9x) \\div  3x"
      ],
      figur: null,
      formel: "(6*x^2-9*x)/(3*x)",
      antwort: "2x-3",
      loesungTex: [
        "(6x^{2} - 9x) \\div  3x = 2x - 3 \\text{(f\xFCr} x \\text{\u2260} 0)"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N91",
      quelle: "eigene Aufgabe",
      leitidee: "Raum und Form",
      thema: "Fl\xE4cheninhalt von Dreieck und Viereck",
      kapitel: "IV. Winkel und Figuren (Dreiecke, Vierecke)",
      typ: "term",
      schwierigkeit: 3,
      aufgabe: "Ein Dreieck hat die Grundseite (2a + 4) und die H\xF6he 3a. Stelle einen Term f\xFCr den Fl\xE4cheninhalt auf und vereinfache ihn.",
      aufgabeTex: [
        "\\text{Ein Dreieck hat die Grundseite} (2a + 4) \\text{und die H\xF6he} 3a \\text{.}",
        "\\text{Stelle einen Term f\xFCr den Fl\xE4cheninhalt auf und vereinfache ihn.}"
      ],
      figur: null,
      formel: "(2*a+4)*3*a/2",
      antwort: "3a^2+6a",
      loesungTex: [
        "\\text{A} = (2a + 4) \\cdot  3a \\div  2 = 3a^{2} + 6a"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N92",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Lineare Gleichungen",
      kapitel: "III. Terme und Gleichungen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "L\xF6se die Gleichung: 5 \u2212 2(x \u2212 3) = 3x \u2212 1",
      aufgabeTex: [
        "\\text{L\xF6se die Gleichung:} 5 - 2(x - 3) = 3x - 1"
      ],
      figur: null,
      formel: "(5+6+1)/5",
      antwort: "12/5",
      loesungTex: [
        "5 - 2x + 6 = 3x - 1 \\text{, also} 12 = 5x \\text{und} x = \\frac{12}{5}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N93",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Potenzen und Rechenreihenfolge",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne: 2 \u2212 3 \xB7 (\u22122)\xB2 + (\u22121)\xB3",
      aufgabeTex: [
        "\\text{Berechne:} 2 - 3 \\cdot  (-2)^{2} + \\text{(\u22121)\xB3}"
      ],
      figur: null,
      formel: "2-3*(-2)^2+(-1)^3",
      antwort: "-11",
      loesungTex: [
        "2 - 3 \\cdot  4 + (-1) = 2 - 12 - 1 = -11"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N94",
      quelle: "eigene Aufgabe",
      leitidee: "Zahl \u2013 Variable \u2013 Operation",
      thema: "Rationale Zahlen \u2013 Br\xFCche und Dezimalzahlen",
      kapitel: "II. Rationale Zahlen",
      typ: "rechnen",
      schwierigkeit: 3,
      aufgabe: "Berechne: 1,5 : (3/4) \u2212 0,8 \xB7 2/5",
      aufgabeTex: [
        "\\text{Berechne:} 1{,}5 \\div  (\\frac{3}{4}) - 0{,}8 \\cdot  \\frac{2}{5}"
      ],
      figur: null,
      formel: "1.5/(3/4)-0.8*2/5",
      antwort: "1.68",
      loesungTex: [
        "1{,}5 \\div  0{,}75 = 2 \\text{;} 0{,}8 \\cdot  0{,}4 = 0{,}32 \\text{;} 2 - 0{,}32 = 1{,}68"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N95",
      quelle: "eigene Aufgabe",
      leitidee: "Daten und Zufall",
      thema: "Wahrscheinlichkeit \u2013 Laplace",
      kapitel: "V. Wahrscheinlichkeit",
      typ: "rechnen",
      schwierigkeit: 2,
      aufgabe: "In einer Urne liegen 4 rote und 6 blaue Kugeln. Wie gro\xDF ist die Wahrscheinlichkeit, eine rote Kugel zu ziehen?",
      aufgabeTex: [
        "\\text{In einer Urne liegen} 4 \\text{rote und} 6 \\text{blaue Kugeln.}",
        "\\text{Wie gro\xDF ist die Wahrscheinlichkeit, eine rote Kugel zu ziehen?}"
      ],
      figur: null,
      formel: "4/10",
      antwort: "2/5",
      loesungTex: [
        "4 \\text{von} 10 \\text{Kugeln: P} = \\frac{4}{10} = \\frac{2}{5}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    },
    {
      id: "N96",
      quelle: "eigene Aufgabe",
      leitidee: "Funktionaler Zusammenhang",
      thema: "Proportionale Zuordnungen",
      kapitel: "I. Zuordnungen und Prozentrechnung",
      typ: "rechnen",
      schwierigkeit: 1,
      aufgabe: "Ein Fahrzeug f\xE4hrt mit konstant 80 km/h. Welche Strecke legt es in 2,5 Stunden zur\xFCck?",
      aufgabeTex: [
        "\\text{Ein Fahrzeug f\xE4hrt mit konstant} 80 \\text{km/h.}",
        "\\text{Welche Strecke legt es in} 2{,}5 \\text{Stunden zur\xFCck?}"
      ],
      figur: null,
      formel: "80*2.5",
      antwort: "200",
      loesungTex: [
        "\\text{s} = \\text{v} \\cdot  \\text{t} = 80 \\cdot  2{,}5 = 200 \\text{km}"
      ],
      hinweis: null,
      status: "neu, Antwort maschinell gepr\xFCft"
    }
  ]
};

// src/data/aufgaben.ts
var spielAufgaben = aufgaben_default.aufgaben.filter(
  (a) => a.typ !== "begruenden" && a.antwort !== null
);
var byId = new Map(spielAufgaben.map((a) => [a.id, a]));
function aufgabeById(id) {
  const a = byId.get(id);
  if (!a) throw new Error(`Aufgabe ${id} nicht gefunden`);
  return a;
}
var themen = (() => {
  const m = /* @__PURE__ */ new Map();
  for (const a of spielAufgaben) {
    const cur = m.get(a.thema) ?? { kapitel: a.kapitel, thema: a.thema, anzahl: 0 };
    cur.anzahl++;
    m.set(a.thema, cur);
  }
  return [...m.values()].sort((x, y) => x.kapitel.localeCompare(y.kapitel, "de") || x.thema.localeCompare(y.thema, "de"));
})();
var KAPITEL = [...new Set(themen.map((t) => t.kapitel))];

// src/engine/pool.ts
function tierOf(ringIndex) {
  if (ring[ringIndex]?.type !== "town") return null;
  if (ringIndex >= 1 && ringIndex <= 7) return 1;
  if (ringIndex >= 8 && ringIndex <= 14) return 2;
  if (ringIndex >= 15 && ringIndex <= 21) return 3;
  return null;
}
function nextAufgabe(tier, themen2, used) {
  const selected = spielAufgaben.filter((a) => themen2 === null || themen2.includes(a.thema));
  if (selected.length === 0) throw new Error("Keine Aufgaben f\xFCr die Themenauswahl");
  const order = [tier, ...[1, 2, 3].filter((t) => t !== tier).sort((a, b) => Math.abs(a - tier) - Math.abs(b - tier))];
  for (const t of order) {
    const next = selected.find((a) => a.schwierigkeit === t && !used.includes(a.id));
    if (next) return next.id;
  }
  return (selected.find((a) => a.schwierigkeit === tier) ?? selected[0]).id;
}
export {
  JAIL_INDEX,
  aufgabeById,
  checkNumeric,
  checkTerm,
  initialState,
  nextAufgabe,
  reduce,
  ring,
  spielAufgaben,
  tierOf,
  towns,
  winnersOf
};
