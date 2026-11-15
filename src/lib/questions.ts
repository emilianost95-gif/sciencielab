/** Tipos de pregunta y su corrección. La corrección es pura y está testeada. */

export interface BaseQuestion {
  id: string;
  /** Tema al que pertenece (para registrar errores frecuentes y repaso). */
  topic: string;
  prompt: string;
  /** Explicación que se muestra después de responder. */
  explanation: string;
}

export interface McqQuestion extends BaseQuestion {
  kind: 'mcq';
  options: string[];
  answer: number;
}

export interface TrueFalseQuestion extends BaseQuestion {
  kind: 'tf';
  answer: boolean;
}

export interface MatchQuestion extends BaseQuestion {
  kind: 'match';
  /** Pares [concepto, definición]. Las definiciones se presentan mezcladas. */
  pairs: [string, string][];
}

export interface NumericQuestion extends BaseQuestion {
  kind: 'numeric';
  answer: number;
  unit: string;
  /** Tolerancia relativa (0,02 = ±2 %). */
  tolerance?: number;
  hints?: string[];
}

export type GraphSpec =
  | { type: 'wave'; series: { label: string; amplitude: number; wavelength: number; color: string }[]; xMax: number; xLabel: string; yLabel: string }
  | { type: 'bars'; bars: { label: string; value: number }[]; yLabel: string };

export interface GraphQuestion extends BaseQuestion {
  kind: 'graph';
  graph: GraphSpec;
  options: string[];
  answer: number;
}

export interface AnatomyQuestion extends BaseQuestion {
  kind: 'anatomy';
  diagram: 'ear' | 'eye';
  /** id de la estructura que hay que señalar. */
  answer: string;
}

export type Question = McqQuestion | TrueFalseQuestion | MatchQuestion | NumericQuestion | GraphQuestion | AnatomyQuestion;

export type Response =
  | { kind: 'mcq' | 'graph'; choice: number }
  | { kind: 'tf'; choice: boolean }
  | { kind: 'match'; mapping: Record<number, number> }
  | { kind: 'numeric'; value: number }
  | { kind: 'anatomy'; structure: string };

/** Interpreta texto numérico admitiendo coma decimal y notación 3e8 o 3×10^8. */
export function parseNumber(raw: string): number | null {
  const s = raw.trim().replace(/\s+/g, '').replace(',', '.').replace(/[×x*]10\^?/i, 'e');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function isNumericCorrect(value: number, answer: number, tolerance = 0.02) {
  if (answer === 0) return Math.abs(value) < 1e-9;
  return Math.abs(value - answer) <= Math.abs(answer) * tolerance;
}

export function grade(q: Question, r: Response): boolean {
  switch (q.kind) {
    case 'mcq':
    case 'graph':
      return (r.kind === 'mcq' || r.kind === 'graph') && r.choice === q.answer;
    case 'tf':
      return r.kind === 'tf' && r.choice === q.answer;
    case 'match':
      return r.kind === 'match' && q.pairs.every((_, i) => r.mapping[i] === i);
    case 'numeric':
      return r.kind === 'numeric' && isNumericCorrect(r.value, q.answer, q.tolerance);
    case 'anatomy':
      return r.kind === 'anatomy' && r.structure === q.answer;
  }
}
