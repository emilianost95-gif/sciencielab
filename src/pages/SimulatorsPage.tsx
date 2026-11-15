import type { ComponentType } from 'react';
import { Link, useParams } from 'react-router-dom';
import { cx } from '@/components/ui';
import { WaveSim } from '@/sims/WaveSim';
import { SoundSim } from '@/sims/SoundSim';
import { TimbreSim } from '@/sims/TimbreSim';
import { SpectrumSim } from '@/sims/SpectrumSim';
import { EyeSim } from '@/sims/EyeSim';
import { DecibelSim } from '@/sims/DecibelSim';
import { MediumSim } from '@/sims/MediumSim';
import { RefractionSim } from '@/sims/RefractionSim';
import { useLabColor } from './LabPage';

export const SIMULATORS: { id: string; name: string; icon: string; description: string; color: string; lab: string; Component: ComponentType }[] = [
  { id: 'ondas', name: 'Ondas', icon: '〰️', description: 'Amplitud, frecuencia, λ y velocidad en tiempo real; crestas y valles.', color: '#5ee6ff', lab: 'ondas', Component: WaveSim },
  { id: 'medios', name: 'Transversal y longitudinal', icon: '⋯', description: 'Cómo vibran las partículas del medio, y qué pasa en el vacío.', color: '#a78bfa', lab: 'tipos', Component: MediumSim },
  { id: 'sonido', name: 'Sonido', icon: '🔊', description: 'Graves y agudos, amplitudes y tonos de prueba en un osciloscopio.', color: '#fbbf24', lab: 'sonido', Component: SoundSim },
  { id: 'timbre', name: 'Timbre y armónicos', icon: '🎻', description: 'Forma de onda y espectro; creá tu propio timbre.', color: '#fb7199', lab: 'percepcion', Component: TimbreSim },
  { id: 'decibeles', name: 'Escala de decibeles', icon: '📶', description: 'Intensidad física, sensación de volumen y riesgo auditivo.', color: '#fb7199', lab: 'percepcion', Component: DecibelSim },
  { id: 'espectro', name: 'Espectro electromagnético', icon: '🌈', description: 'De la radio a los rayos gamma: λ, frecuencia y energía.', color: '#a78bfa', lab: 'tipos', Component: SpectrumSim },
  { id: 'refraccion', name: 'Reflexión y refracción', icon: '🔦', description: 'Un rayo que cambia de medio: ley de Snell y reflexión total.', color: '#a3e635', lab: 'luz', Component: RefractionSim },
  { id: 'ojo', name: 'El ojo', icon: '👁️', description: 'Recorrido de la luz, enfoque del cristalino e imagen en la retina.', color: '#a3e635', lab: 'luz', Component: EyeSim },
];

export function SimulatorsPage() {
  const { sim } = useParams();
  const current = SIMULATORS.find((s) => s.id === sim) ?? SIMULATORS[0]!;
  useLabColor(current.color);
  const C = current.Component;
  return (
    <div>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-fg">Simuladores</h1>
      <p className="mt-1 max-w-2xl text-sm text-fg-muted">Todos calculan con las ecuaciones reales. Usalos libremente o dentro de cada laboratorio, donde vienen con experimentos guiados.</p>
      <nav aria-label="Simuladores" className="-mx-4 mt-5 overflow-x-auto px-4">
        <ul className="flex gap-2">
          {SIMULATORS.map((s) => (
            <li key={s.id} className="shrink-0">
              <Link to={`/simuladores/${s.id}`} aria-current={s.id === current.id ? 'page' : undefined} className={cx('inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm', s.id === current.id ? 'border-[var(--lab)] bg-surface-3 text-fg' : 'border-line text-fg-muted hover:text-fg')}>
                <span aria-hidden>{s.icon}</span> {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <section className="mt-5" aria-label={current.name}>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-semibold text-fg">{current.name}</h2>
          <Link to={`/lab/${current.lab}/concepto`} className="text-sm text-[var(--lab)] hover:underline">Estudiar la teoría →</Link>
        </div>
        <C key={current.id} />
      </section>
    </div>
  );
}
