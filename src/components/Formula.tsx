import type { ReactNode } from 'react';

export interface FormulaVar {
  symbol: ReactNode;
  name: string;
  unit: string;
}

/**
 * Bloque de fórmula: la expresión, qué significa cada letra y su unidad,
 * cuándo usarla, y un ejemplo resuelto paso a paso.
 */
export function Formula({
  expression, read, variables, when, example,
}: {
  expression: ReactNode;
  /** Cómo se lee en voz alta. */
  read: string;
  variables: FormulaVar[];
  when: ReactNode;
  example?: { statement: ReactNode; steps: ReactNode[]; result: ReactNode };
}) {
  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-col items-center gap-1 border-b border-line bg-surface-2/60 px-4 py-6 text-center">
        <p className="font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{expression}</p>
        <p className="text-sm text-fg-subtle">Se lee: «{read}»</p>
      </div>
      <div className="grid gap-0 md:grid-cols-2">
        <div className="border-b border-line p-4 md:border-r md:border-b-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-fg-subtle">Cada letra significa</p>
          <dl className="space-y-2">
            {variables.map((v, i) => (
              <div key={i} className="flex items-baseline gap-3">
                <dt className="w-10 shrink-0 text-center font-display text-xl font-semibold text-[var(--lab)]">{v.symbol}</dt>
                <dd className="text-sm text-fg-muted">
                  <span className="text-fg">{v.name}</span> · se mide en <span className="mono text-fg">{v.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-fg-subtle">¿Cuándo se usa?</p>
          <div className="prose-lab text-sm">{when}</div>
        </div>
      </div>
      {example && (
        <div className="border-t border-line p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-fg-subtle">Ejemplo resuelto paso a paso</p>
          <div className="prose-lab text-sm">{example.statement}</div>
          <ol className="mt-3 space-y-2">
            {example.steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm text-fg-muted">
                <span className="mono flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-strong text-xs text-fg">{i + 1}</span>
                <span className="pt-0.5 leading-relaxed">{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 rounded-lg bg-surface-3 px-3 py-2 text-sm text-fg">
            <span className="text-fg-subtle">Resultado: </span>
            {example.result}
          </p>
        </div>
      )}
    </div>
  );
}
