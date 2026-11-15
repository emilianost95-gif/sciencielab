/**
 * Progreso del estudiante en localStorage, versionado y validado con zod.
 * Si los datos están corruptos se descartan sin romper la app.
 */
import { useSyncExternalStore } from 'react';
import { z } from 'zod';

const KEY = 'sciencelab:progress:v1';

export const STAGES = ['intro', 'concepto', 'visual', 'cotidiano', 'simulacion', 'ejercicios', 'evaluacion'] as const;
export type Stage = (typeof STAGES)[number];

const AttemptSchema = z.object({
  labId: z.string(),
  date: z.string(),
  score: z.number(),
  total: z.number(),
  answers: z.array(z.object({ questionId: z.string(), topic: z.string(), correct: z.boolean() })),
});
export type Attempt = z.infer<typeof AttemptSchema>;

const TopicStatSchema = z.object({ attempts: z.number(), wrong: z.number(), lastCorrect: z.boolean(), lastSeen: z.string() });
export type TopicStat = z.infer<typeof TopicStatSchema>;

const ExerciseSchema = z.object({ solved: z.boolean(), hintsUsed: z.number(), tries: z.number(), revealed: z.boolean() });
export type ExerciseState = z.infer<typeof ExerciseSchema>;

const ProgressSchema = z.object({
  version: z.literal(1),
  stages: z.record(z.string(), z.array(z.string())), // labId → etapas completadas
  exercises: z.record(z.string(), ExerciseSchema), // exerciseId → estado
  attempts: z.array(AttemptSchema),
  topics: z.record(z.string(), TopicStatSchema),
  lastVisited: z.string().optional(),
  notes: z.record(z.string(), z.string()).default({}), // labId → explicación con sus palabras
});
export type Progress = z.infer<typeof ProgressSchema>;

const empty = (): Progress => ({ version: 1, stages: {}, exercises: {}, attempts: [], topics: {}, notes: {} });

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = ProgressSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : empty();
  } catch {
    return empty();
  }
}

let state: Progress = typeof window === 'undefined' ? empty() : load();
const listeners = new Set<() => void>();

function commit(next: Progress) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* almacenamiento lleno o bloqueado */ }
  listeners.forEach((l) => l());
}

export const progressStore = {
  get: () => state,
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  completeStage(labId: string, stage: Stage) {
    const done = new Set(state.stages[labId] ?? []);
    if (done.has(stage)) return;
    done.add(stage);
    commit({ ...state, stages: { ...state.stages, [labId]: [...done] } });
  },
  visit(labId: string) {
    if (state.lastVisited !== labId) commit({ ...state, lastVisited: labId });
  },
  updateExercise(id: string, patch: Partial<ExerciseState>) {
    const prev = state.exercises[id] ?? { solved: false, hintsUsed: 0, tries: 0, revealed: false };
    commit({ ...state, exercises: { ...state.exercises, [id]: { ...prev, ...patch } } });
  },
  /** Registra la respuesta a una pregunta suelta (ejercicio guiado o evaluación). */
  recordTopic(topic: string, correct: boolean, base: Progress = state): Progress {
    const prev = base.topics[topic] ?? { attempts: 0, wrong: 0, lastCorrect: true, lastSeen: '' };
    return {
      ...base,
      topics: {
        ...base.topics,
        [topic]: { attempts: prev.attempts + 1, wrong: prev.wrong + (correct ? 0 : 1), lastCorrect: correct, lastSeen: new Date().toISOString() },
      },
    };
  },
  saveNote(labId: string, text: string) {
    commit({ ...state, notes: { ...state.notes, [labId]: text } });
  },
  recordAnswer(topic: string, correct: boolean) {
    commit(progressStore.recordTopic(topic, correct));
  },
  recordAttempt(attempt: Attempt) {
    let next: Progress = { ...state, attempts: [...state.attempts, attempt] };
    for (const a of attempt.answers) next = progressStore.recordTopic(a.topic, a.correct, next);
    commit(next);
  },
  reset() {
    commit(empty());
  },
  export: () => JSON.stringify(state, null, 2),
  import(json: string) {
    const parsed = ProgressSchema.safeParse(JSON.parse(json));
    if (!parsed.success) return false;
    commit(parsed.data);
    return true;
  },
};

export function useProgress() {
  return useSyncExternalStore(progressStore.subscribe, progressStore.get, progressStore.get);
}

// ─── Derivados ──────────────────────────────────────────────────────────────

export function bestScore(p: Progress, labId: string) {
  const mine = p.attempts.filter((a) => a.labId === labId);
  if (!mine.length) return null;
  return Math.max(...mine.map((a) => a.score / a.total));
}

export function labCompletion(p: Progress, labId: string) {
  return (p.stages[labId]?.length ?? 0) / STAGES.length;
}

/**
 * Un tema queda pendiente de repaso si su última respuesta fue incorrecta,
 * o si acumula ≥ 40 % de errores con al menos 2 intentos.
 */
export function topicsToReview(p: Progress) {
  return Object.entries(p.topics)
    .filter(([, s]) => !s.lastCorrect || (s.attempts >= 2 && s.wrong / s.attempts >= 0.4))
    .sort(([, a], [, b]) => b.wrong / b.attempts - a.wrong / a.attempts)
    .map(([topic, s]) => ({ topic, ...s }));
}

/** Temas con más errores acumulados (errores frecuentes). */
export function frequentMistakes(p: Progress, limit = 5) {
  return Object.entries(p.topics)
    .filter(([, s]) => s.wrong > 0)
    .sort(([, a], [, b]) => b.wrong - a.wrong)
    .slice(0, limit)
    .map(([topic, s]) => ({ topic, ...s }));
}
