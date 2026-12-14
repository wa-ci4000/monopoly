export type ColorGroup = 'red' | 'yellow' | 'green' | 'blue' | 'purple' | 'orange';

export interface RingField {
  id: string;
  name: string;
  type: 'corner-start' | 'town' | 'event' | 'jail' | 'free' | 'goto-jail';
  color?: ColorGroup;
  slide?: number;
}

export interface TownData {
  id: string;
  name: string;
  color: ColorGroup;
  ring: number;
  info: string[][];
  dice: Record<string, number>;
}

export type QuestionKind = 'calc' | 'term' | 'proof';

export interface QuestionData {
  id: string;
  town: string;
  dice: number;
  slide: number;
  kind: QuestionKind;
  prompt: string;
  promptLines: string[];
  formulaMl: string[];
  answer: string | null;
  solution: string[];
  hint: string[] | null;
  figure: string | null;
  corrected: string | null;
  originalSolution: string | null;
  umformuliert?: string | null; // ursprünglicher Aufgabentext, wenn für eindeutige Eingabe umformuliert
}

export type EventEffect =
  | { type: 'back'; steps: number }
  | { type: 'forward'; steps: number }
  | { type: 'goto'; target: string }
  | { type: 'gotoBack'; target: string }
  | { type: 'jail' }
  | { type: 'life'; amount: number }
  | { type: 'lifeLoss'; amount: number }
  | { type: 'lifeFromRichest' }
  | { type: 'lifeFromAll' }
  | { type: 'nothing' };

export interface EventData {
  slide: number;
  text: string;
  effect: EventEffect;
  dice: number[];
}

export interface BoardData {
  ring: RingField[];
  towns: TownData[];
}
