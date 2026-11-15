import { useEffect, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Button, cx } from '@/components/ui';

export interface JourneyStep {
  highlight: string;
  title: string;
  text: ReactNode;
  /** Qué tipo de energía/señal viaja en este tramo. */
  carrier: string;
}

/**
 * Recorrido paso a paso por un diagrama: resalta una estructura por vez y explica qué ocurre.
 * `render` recibe la estructura resaltada.
 */
export function Journey({ steps, render, title }: { steps: JourneyStep[]; render: (highlight: string) => ReactNode; title: string }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => (i < steps.length - 1 ? setI(i + 1) : setAuto(false)), 4200);
    return () => clearTimeout(id);
  }, [auto, i, steps.length]);
  const step = steps[i]!;
  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <p className="font-display font-semibold text-fg">{title}</p>
        <Button variant="outline" onClick={() => { if (i === steps.length - 1) setI(0); setAuto((a) => !a); }}>
          {auto ? <Pause size={16} /> : <Play size={16} />} {auto ? 'Pausar' : 'Reproducir recorrido'}
        </Button>
      </div>
      <div className="bg-bg/60 p-2">{render(step.highlight)}</div>
      <div className="border-t border-line p-4" aria-live="polite">
        <div className="mb-3 flex gap-1" role="tablist" aria-label="Pasos del recorrido">
          {steps.map((s, k) => (
            <button
              key={k}
              role="tab"
              aria-selected={k === i}
              aria-label={`Paso ${k + 1}: ${s.title}`}
              onClick={() => { setAuto(false); setI(k); }}
              className={cx('h-1.5 flex-1 rounded-full transition-colors', k <= i ? 'bg-[var(--lab)]' : 'bg-line-strong')}
            />
          ))}
        </div>
        <p className="mono text-xs uppercase tracking-wider text-fg-subtle">Paso {i + 1} de {steps.length} · viaja como: <span className="text-[var(--lab)]">{step.carrier}</span></p>
        <h4 className="mt-1 font-display text-lg font-semibold text-fg">{step.title}</h4>
        <div className="prose-lab mt-1 text-sm">{step.text}</div>
        <div className="mt-4 flex justify-between gap-2">
          <Button variant="ghost" disabled={i === 0} onClick={() => { setAuto(false); setI(i - 1); }}><ChevronLeft size={16} /> Anterior</Button>
          <Button variant="outline" disabled={i === steps.length - 1} onClick={() => { setAuto(false); setI(i + 1); }}>Siguiente <ChevronRight size={16} /></Button>
        </div>
      </div>
    </div>
  );
}
