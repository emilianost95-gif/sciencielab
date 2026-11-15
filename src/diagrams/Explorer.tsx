import { useState } from 'react';
import { EarDiagram, EAR_STRUCTURES } from './EarDiagram';
import { EyeDiagram, eyeStructures } from './EyeDiagram';

/** Diagrama anatómico explorable: tocá una estructura para leer qué es y qué hace. */
export function AnatomyExplorer({ which }: { which: 'ear' | 'eye' }) {
  const [sel, setSel] = useState<string | null>(null);
  const [labels, setLabels] = useState(true);
  const list = which === 'ear' ? EAR_STRUCTURES : eyeStructures();
  const s = list.find((x) => x.id === sel);
  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
        <p className="text-sm text-fg-muted">Tocá cada parte para ver qué es y para qué sirve.</p>
        <label className="flex items-center gap-2 text-sm text-fg-muted">
          <input type="checkbox" checked={labels} onChange={(e) => setLabels(e.target.checked)} className="accent-[var(--lab)]" /> Nombres
        </label>
      </div>
      <div className="bg-bg/60 p-2">
        {which === 'ear'
          ? <EarDiagram selected={sel} onSelect={setSel} showLabels={labels} />
          : <EyeDiagram selected={sel} onSelect={setSel} showLabels={labels} />}
      </div>
      <div className="min-h-24 border-t border-line p-4" aria-live="polite">
        {s ? (
          <>
            <h4 className="font-display text-lg font-semibold text-[var(--lab)]">{s.name}</h4>
            <p className="mt-1 text-sm leading-relaxed text-fg-muted">{s.description}</p>
          </>
        ) : (
          <div className="flex flex-wrap gap-2">
            {list.filter((x) => !x.context).map((x) => (
              <button key={x.id} onClick={() => setSel(x.id)} className="rounded-full border border-line px-3 py-1 text-xs text-fg-muted hover:border-[var(--lab)] hover:text-fg">{x.name}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
