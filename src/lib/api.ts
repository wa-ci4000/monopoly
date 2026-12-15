import type { League, Match } from '../engine/league';

/** Adresse des Liga-Servers, zur Build-Zeit über VITE_API_URL gesetzt. Leer = Online-Ligen aus. */
export const API_BASE: string = ((import.meta.env.VITE_API_URL as string | undefined) ?? '').replace(/\/$/, '');
export const onlineConfigured = API_BASE !== '';

const KEY_SESSION = 'mm.session.v1';

export interface Session {
  token: string;
  user: { id: string; name: string };
}

export interface OnlineLeague extends League {
  status: 'anmeldung' | 'laufend';
  ownerId: string;
  isOwner: boolean;
  code?: string;
}

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEY_SESSION);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function setSession(s: Session | null) {
  if (s) localStorage.setItem(KEY_SESSION, JSON.stringify(s));
  else localStorage.removeItem(KEY_SESSION);
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const token = getSession()?.token;
  let res: Response;
  try {
    res = await fetch(API_BASE + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Der Liga-Server ist nicht erreichbar. Bitte Internetverbindung prüfen.');
  }
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    if (res.status === 401) setSession(null);
    throw new Error(data.error || `Fehler ${res.status}`);
  }
  return data;
}

export const api = {
  async register(name: string, password: string): Promise<Session> {
    const s = await request<Session>('POST', '/api/register', { name, password });
    setSession(s);
    return s;
  },
  async login(name: string, password: string): Promise<Session> {
    const s = await request<Session>('POST', '/api/login', { name, password });
    setSession(s);
    return s;
  },
  async logout(): Promise<void> {
    try {
      await request('POST', '/api/logout');
    } finally {
      setSession(null);
    }
  },
  async listLeagues(): Promise<OnlineLeague[]> {
    return (await request<{ leagues: OnlineLeague[] }>('GET', '/api/leagues')).leagues;
  },
  async getLeague(id: string): Promise<OnlineLeague> {
    return (await request<{ league: OnlineLeague }>('GET', `/api/leagues/${id}`)).league;
  },
  async createLeague(input: { name: string; gameMinutes: number; questionSeconds: number; doubleRound: boolean; themen: string[] }): Promise<OnlineLeague> {
    return (await request<{ league: OnlineLeague }>('POST', '/api/leagues', input)).league;
  },
  async join(code: string): Promise<OnlineLeague> {
    return (await request<{ league: OnlineLeague }>('POST', '/api/leagues/join', { code })).league;
  },
  async start(id: string): Promise<OnlineLeague> {
    return (await request<{ league: OnlineLeague }>('POST', `/api/leagues/${id}/start`)).league;
  },
  async removeMember(id: string, userId: string): Promise<OnlineLeague> {
    return (await request<{ league: OnlineLeague }>('POST', `/api/leagues/${id}/members/${userId}/remove`)).league;
  },
  async leave(id: string): Promise<void> {
    await request('POST', `/api/leagues/${id}/leave`);
  },
  async submitResult(leagueId: string, match: Match, r: { lives: Record<string, number>; correct: Record<string, number>; wrong: Record<string, number> }): Promise<OnlineLeague> {
    return (await request<{ league: OnlineLeague }>('POST', `/api/leagues/${leagueId}/matches/${match.id}/result`, r)).league;
  },
};

/* ---------- PvP-Spiele auf dem Server ---------- */
export interface PvpSeat { userId: string; name: string }
export interface PvpInvite { userId: string; name: string; status: 'pending' | 'accepted' | 'declined' }
export interface PvpView {
  id: string;
  status: 'lobby' | 'running' | 'over';
  hostId: string;
  maxPlayers: number;
  questionMs: number;
  seats: PvpSeat[];
  invites: PvpInvite[];
  engine: GameStateLike | null;
  deadline: number | null;
  pause: { until: number; resumeAt: number; minutes: number; start: number } | null;
  pauseRequest: { id: string; from: string; minutes: number; pending: string[]; accepted: string[] } | null;
  result: { reason: string; winnerIds: string[]; lives: { userId: string; name: string; lives: number }[] } | null;
  you: number | null;
  serverNow: number;
}
/* Form des Spielstands, den der Server schickt (wie in src/engine/game.ts) */
export type GameStateLike = import('../engine/game').GameState;

export const pvp = {
  users: (q: string) => request<{ users: { id: string; name: string }[] }>('GET', `/api/users?q=${encodeURIComponent(q)}`),
  list: () => request<{ matches: PvpView[] }>('GET', '/api/pvp/matches'),
  get: (id: string) => request<{ match: PvpView }>('GET', `/api/pvp/matches/${id}`),
  create: (input: { maxPlayers: number; minutes: number; questionSec: number }) =>
    request<{ match: PvpView }>('POST', '/api/pvp/matches', input),
  invite: (id: string, userIds: string[]) => request<{ match: PvpView }>('POST', `/api/pvp/matches/${id}/invite`, { userIds }),
  respond: (id: string, accept: boolean) => request<{ match: PvpView }>('POST', `/api/pvp/matches/${id}/respond`, { accept }),
  start: (id: string) => request<{ match: PvpView }>('POST', `/api/pvp/matches/${id}/start`),
  action: (id: string, body: { type: string; accept?: boolean; text?: string }) =>
    request<{ match: PvpView }>('POST', `/api/pvp/matches/${id}/action`, body),
  pauseRequest: (id: string, minutes: number) => request<{ match: PvpView }>('POST', `/api/pvp/matches/${id}/pause-request`, { minutes }),
  pauseRespond: (id: string, accept: boolean) => request<{ match: PvpView }>('POST', `/api/pvp/matches/${id}/pause-respond`, { accept }),
  leave: (id: string) => request<{ ok: boolean }>('POST', `/api/pvp/matches/${id}/leave`),
};
