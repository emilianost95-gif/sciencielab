import type { ReactNode } from 'react';

/** Piezas de contenido reutilizables en todos los laboratorios. */

export function Prose({ children }: { children: ReactNode }) {
  return <div className="prose-lab max-w-3xl text-[0.98rem]">{children}</div>;
}

export function Block({ title, children, step }: { title: string; children: ReactNode; step?: number }) {
  return (
    <section className="mt-8 first:mt-0">
      <h3 className="mb-3 flex items-baseline gap-3 font-display text-xl font-semibold text-fg">
        {step !== undefined && <span className="mono text-sm text-[var(--lab)]">{String(step).padStart(2, '0')}</span>}
        {title}
      </h3>
      {children}
    </section>
  );
}

export function Figure({ children, caption }: { children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className="my-5">
      {children}
      {caption && <figcaption className="mt-2 text-sm leading-relaxed text-fg-subtle">{caption}</figcaption>}
    </figure>
  );
}

export function KeyIdea({ children }: { children: ReactNode }) {
  return (
    <div className="my-5 rounded-2xl border border-[color-mix(in_oklab,var(--lab)_40%,transparent)] bg-[color-mix(in_oklab,var(--lab)_8%,transparent)] p-4">
      <p className="mono mb-1 text-xs uppercase tracking-wider text-[var(--lab)]">Idea clave</p>
      <div className="text-[1.02rem] font-medium leading-relaxed text-fg">{children}</div>
    </div>
  );
}

export function Examples({ items }: { items: { icon: string; title: string; text: ReactNode; numbers?: ReactNode }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((e) => (
        <article key={e.title} className="panel p-4">
          <p className="text-2xl" aria-hidden>{e.icon}</p>
          <h4 className="mt-2 font-display font-semibold text-fg">{e.title}</h4>
          <div className="prose-lab mt-1 text-sm">{e.text}</div>
          {e.numbers && <p className="mono mt-3 rounded-lg bg-surface-3 px-3 py-2 text-xs text-fg-muted">{e.numbers}</p>}
        </article>
      ))}
    </div>
  );
}

export function Compare({ headers, rows }: { headers: string[]; rows: (ReactNode)[][] }) {
  return (
    <div className="panel overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead>
          <tr className="border-b border-line">
            {headers.map((h, i) => <th key={i} className="px-4 py-3 font-semibold text-fg first:text-fg-subtle">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-0">
              {r.map((c, j) => <td key={j} className={j === 0 ? 'px-4 py-3 font-medium text-fg-subtle' : 'px-4 py-3 text-fg-muted'}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Lista de experimentos sugeridos para hacer con un simulador. */
export function Experiments({ items }: { items: ReactNode[] }) {
  return (
    <div className="panel mt-4 p-4">
      <p className="mb-2 text-sm font-semibold text-fg">Experimentos para hacer con el simulador</p>
      <ol className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-sm text-fg-muted">
            <span className="mono flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-3 text-xs text-[var(--lab)]">{i + 1}</span>
            <span className="pt-0.5 leading-relaxed">{it}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Objectives({ items, question }: { items: string[]; question: ReactNode }) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-[1.3fr_1fr]">
      <div className="panel p-4">
        <p className="mb-2 text-sm font-semibold text-fg">Al terminar vas a poder…</p>
        <ul className="space-y-1.5 text-sm text-fg-muted">
          {items.map((o) => <li key={o} className="flex gap-2"><span className="text-[var(--lab)]">→</span>{o}</li>)}
        </ul>
      </div>
      <div className="panel flex flex-col justify-center p-4">
        <p className="mono text-xs uppercase tracking-wider text-fg-subtle">Pregunta para pensar</p>
        <p className="mt-2 font-display text-lg leading-snug text-fg">{question}</p>
        <p className="mt-2 text-xs text-fg-subtle">No hace falta saber la respuesta ahora: la vas a poder contestar al final.</p>
      </div>
    </div>
  );
}
