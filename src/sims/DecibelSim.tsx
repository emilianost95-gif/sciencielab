import { useState } from 'react';
import { Slider, Stat } from '@/components/ui';
import { DECIBEL_EXAMPLES, formatNumber, intensityFromDecibels } from '@/lib/physics';

/**
 * Escala de decibeles interactiva: relaciona el nivel (dB) con la intensidad física (W/m²)
 * y con la sensación de volumen (regla práctica: +10 dB ≈ el doble de fuerte).
 */
export function DecibelSim() {
  const [db, setDb] = useState(60);
  const I = intensityFromDecibels(db);
  const ref = 60;
  const ratio = 10 ** ((db - ref) / 10);
  const loud = 2 ** ((db - ref) / 10);
  const risk = db >= 120 ? 'dolor y daño inmediato posible' : db >= 85 ? 'riesgo de daño si la exposición es prolongada' : 'seguro';
  const riskColor = db >= 120 ? 'text-bad' : db >= 85 ? 'text-warn' : 'text-ok';

  return (
    <div className="panel overflow-hidden">
      <div className="space-y-4 p-4">
        <Slider label="Nivel sonoro" value={db} min={0} max={140} step={1} onChange={setDb} display={`${db} dB`} />
        <div className="relative h-10 overflow-hidden rounded-lg" aria-hidden>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #4ade80 0%, #4ade80 55%, #fcd34d 61%, #fcd34d 80%, #ff8a80 86%)' }} />
          {DECIBEL_EXAMPLES.map((e) => (
            <div key={e.db} className="absolute top-0 h-full w-px bg-bg/70" style={{ left: `${(e.db / 140) * 100}%` }} />
          ))}
          <div className="absolute top-0 h-full w-1 -translate-x-1/2 rounded bg-white shadow" style={{ left: `${(db / 140) * 100}%` }} />
        </div>
        <ul className="grid gap-1 text-sm sm:grid-cols-2">
          {DECIBEL_EXAMPLES.map((e) => (
            <li key={e.db}>
              <button onClick={() => setDb(e.db)} className={`flex w-full items-baseline gap-3 rounded-lg px-2 py-1 text-left hover:bg-surface-3 ${e.db === db ? 'bg-surface-3 text-fg' : 'text-fg-muted'}`}>
                <span className="mono w-14 shrink-0 text-fg">{e.db} dB</span>
                <span>{e.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-2 border-t border-line p-4 sm:grid-cols-4">
        <Stat label="Intensidad física" value={`${formatNumber(I)} W/m²`} />
        <Stat label="Comparado con 60 dB" value={`${formatNumber(ratio)} × intensidad`} />
        <Stat label="Sensación (aprox.)" value={`${formatNumber(loud, 2)} × de fuerte`} />
        <Stat label="Para el oído" value={<span className={riskColor}>{risk}</span>} />
      </div>
      <p className="border-t border-line px-4 py-3 text-xs leading-relaxed text-fg-subtle">
        Cada +10 dB la intensidad se multiplica por 10, pero el oído lo percibe solo como «el doble de fuerte» (regla práctica).
        La sensación de volumen también depende de la frecuencia: el oído es más sensible entre 2 000 y 5 000 Hz.
      </p>
    </div>
  );
}
