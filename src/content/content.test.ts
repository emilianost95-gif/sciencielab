import { describe, expect, it } from 'vitest';
import { LABS } from './labs';
import { TOPICS } from './topics';
import { EAR_STRUCTURES } from '@/diagrams/EarDiagram';
import { eyeStructures } from '@/diagrams/EyeDiagram';

/** Integridad del contenido: evita respuestas imposibles o temas sin registrar. */
describe('contenido de los laboratorios', () => {
  const allIds = new Set<string>();

  for (const lab of LABS) {
    describe(`Laboratorio ${lab.number}: ${lab.title}`, () => {
      it('tiene ejercicios guiados con pistas y solución, y una evaluación variada', () => {
        expect(lab.exercises.length).toBeGreaterThanOrEqual(5);
        for (const e of lab.exercises) {
          expect(e.hints.length, e.id).toBeGreaterThan(0);
          expect(e.solution.length, e.id).toBeGreaterThan(0);
        }
        expect(lab.questions.length).toBeGreaterThanOrEqual(8);
        expect(new Set(lab.questions.map((q) => q.kind)).size).toBeGreaterThanOrEqual(4);
      });

      it('cada pregunta tiene una respuesta válida y un tema registrado', () => {
        for (const q of [...lab.questions, ...lab.exercises]) {
          expect(allIds.has(q.id), `id duplicado ${q.id}`).toBe(false);
          allIds.add(q.id);
          expect(TOPICS[q.topic], `tema ${q.topic}`).toBeDefined();
        }
        for (const q of lab.questions) {
          if (q.kind === 'mcq' || q.kind === 'graph') expect(q.answer).toBeLessThan(q.options.length);
          if (q.kind === 'numeric') expect(Number.isFinite(q.answer)).toBe(true);
          if (q.kind === 'match') {
            expect(new Set(q.pairs.map((p) => p[1])).size, `definiciones repetidas en ${q.id}`).toBe(q.pairs.length);
          }
          if (q.kind === 'anatomy') {
            const list = q.diagram === 'ear' ? EAR_STRUCTURES : eyeStructures();
            const s = list.find((x) => x.id === q.answer);
            expect(s, q.id).toBeDefined();
            expect(s!.context, `${q.id} apunta a una estructura no seleccionable`).toBeFalsy();
          }
        }
        for (const e of lab.exercises) if (e.kind === 'choice') expect(e.answer).toBeLessThan(e.options.length);
      });
    });
  }
});
