import type { ComponentType } from 'react';
import type { GuidedExerciseSpec } from '@/components/GuidedExercise';
import type { Stage } from '@/lib/progress';
import type { Question } from '@/lib/questions';

export interface Lab {
  id: string;
  number: string;
  title: string;
  tagline: string;
  /** Color de acento del laboratorio. */
  color: string;
  /** Al terminar, el estudiante podrá… */
  objectives: string[];
  stages: Record<Exclude<Stage, 'ejercicios' | 'evaluacion'>, ComponentType>;
  exercises: GuidedExerciseSpec[];
  questions: Question[];
  /** Ideas clave que debería incluir la explicación con sus propias palabras. */
  explainPrompt: string;
  explainChecklist: string[];
}

export const STAGE_LABELS: Record<Stage, string> = {
  intro: 'Introducción',
  concepto: 'Explicación',
  visual: 'Visualización',
  cotidiano: 'En la vida diaria',
  simulacion: 'Simulación',
  ejercicios: 'Ejercicios guiados',
  evaluacion: 'Evaluación',
};
