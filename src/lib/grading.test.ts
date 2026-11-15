import { beforeEach, describe, expect, it } from 'vitest';
import { grade, isNumericCorrect, parseNumber, type Question } from './questions';
import { frequentMistakes, progressStore, topicsToReview } from './progress';

describe('parseNumber', () => {
  it.each([
    ['0,25', 0.25], ['3e8', 3e8], ['3×10^8', 3e8], ['6 x 10^14', 6e14], ['2.058', 2.058], ['-4', -4], [' 1500 ', 1500],
  ])('%s → %d', (raw, n) => expect(parseNumber(raw)).toBe(n));
  it('rechaza texto', () => {
    expect(parseNumber('abc')).toBeNull();
    expect(parseNumber('')).toBeNull();
    expect(parseNumber('3 m/s')).toBeNull();
  });
});

describe('grade', () => {
  it('numérica con tolerancia relativa', () => {
    expect(isNumericCorrect(0.79, 0.78, 0.02)).toBe(true);
    expect(isNumericCorrect(0.9, 0.78, 0.02)).toBe(false);
  });

  it('asociación: todos los pares deben coincidir', () => {
    const q: Question = { id: 'x', topic: 't', kind: 'match', prompt: '', explanation: '', pairs: [['a', '1'], ['b', '2']] };
    expect(grade(q, { kind: 'match', mapping: { 0: 0, 1: 1 } })).toBe(true);
    expect(grade(q, { kind: 'match', mapping: { 0: 1, 1: 0 } })).toBe(false);
  });

  it('anatomía y V/F', () => {
    expect(grade({ id: 'a', topic: 't', kind: 'anatomy', diagram: 'ear', prompt: '', explanation: '', answer: 'coclea' }, { kind: 'anatomy', structure: 'coclea' })).toBe(true);
    expect(grade({ id: 'b', topic: 't', kind: 'tf', prompt: '', explanation: '', answer: false }, { kind: 'tf', choice: true })).toBe(false);
  });
});

describe('progreso', () => {
  beforeEach(() => progressStore.reset());

  it('registra intentos y deriva temas a repasar y errores frecuentes', () => {
    progressStore.recordAttempt({
      labId: 'ondas', date: new Date().toISOString(), score: 1, total: 3,
      answers: [
        { questionId: 'q1', topic: 'velocidad-onda', correct: false },
        { questionId: 'q2', topic: 'velocidad-onda', correct: false },
        { questionId: 'q3', topic: 'cresta-valle', correct: true },
      ],
    });
    const review = topicsToReview(progressStore.get()).map((r) => r.topic);
    expect(review).toEqual(['velocidad-onda']);
    expect(frequentMistakes(progressStore.get())[0]).toMatchObject({ topic: 'velocidad-onda', wrong: 2 });
    // Acertar después saca el tema de repaso solo si baja del 40 % de errores
    progressStore.recordAnswer('velocidad-onda', true);
    expect(topicsToReview(progressStore.get()).map((r) => r.topic)).toEqual(['velocidad-onda']); // 2/3 errores
  });

  it('exporta e importa, y rechaza datos inválidos', () => {
    progressStore.completeStage('ondas', 'intro');
    const json = progressStore.export();
    progressStore.reset();
    expect(progressStore.import(json)).toBe(true);
    expect(progressStore.get().stages.ondas).toEqual(['intro']);
    expect(progressStore.import('{"version":2}')).toBe(false);
  });
});
