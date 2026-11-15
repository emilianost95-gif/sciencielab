import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { LABS, getLab } from '@/content/labs';
import { SIMULATORS } from './SimulatorsPage';
import { bestScore, labCompletion, topicsToReview, useProgress } from '@/lib/progress';
import { topicLabel, TOPICS } from '@/content/topics';
import { ProgressBar } from '@/components/ui';
import { useCanvas } from '@/components/canvas';

/** Fondo animado del encabezado: superposición de ondas (no es decorativo: muestra interferencia). */
function HeroWaves() {
  const { ref } = useCanvas(
    (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);
      const colors = ['#5ee6ff', '#a78bfa', '#fbbf24'];
      const params = [[1, 260, 0.35], [0.7, 170, -0.25], [0.5, 110, 0.5]] as const;
      params.forEach(([a, lam, f], i) => {
        ctx.strokeStyle = colors[i]!;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const y = h / 2 + a * 28 * Math.sin((2 * Math.PI * x) / lam - 2 * Math.PI * f * t);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#e8eef6';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        let y = h / 2;
        for (const [a, lam, f] of params) y += a * 28 * Math.sin((2 * Math.PI * x) / lam - 2 * Math.PI * f * t);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    },
    { animate: true, height: 150 },
  );
  return <canvas ref={ref} aria-hidden />;
}

export function HomePage() {
  const p = useProgress();
  const last = getLab(p.lastVisited);
  const review = topicsToReview(p).slice(0, 4);
  const started = Object.keys(p.stages).length > 0;

  return (
    <div>
      <section className="relative overflow-hidden rounded-3xl border border-line bg-surface/80 px-5 pb-2 pt-8 sm:px-8">
        <p className="mono text-xs uppercase tracking-[0.2em] text-cyan">Laboratorio digital · Física, ondas y percepción</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-5xl">
          Entendé las ondas, el sonido y la luz <span className="text-cyan">experimentando</span>.
        </h1>
        <p className="mt-4 max-w-2xl text-fg-muted">
          Cinco laboratorios que empiezan desde cero. Cada uno explica, muestra, te deja manipular un simulador y te propone ejercicios con pistas hasta que puedas explicarlo con tus palabras.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={`/lab/${last?.id ?? LABS[0]!.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan px-5 text-sm font-semibold text-bg hover:brightness-110">
            {started && last ? `Continuar: ${last.title}` : 'Empezar por el Laboratorio 01'} <ArrowRight size={16} />
          </Link>
          <Link to="/simuladores" className="inline-flex min-h-11 items-center rounded-xl border border-line-strong px-5 text-sm font-semibold text-fg hover:border-cyan">Ir a los simuladores</Link>
        </div>
        <div className="-mx-5 mt-4 sm:-mx-8"><HeroWaves /></div>
        <p className="mono -mt-3 pb-3 text-right text-[10px] text-fg-subtle">blanco = suma de las tres ondas de color (superposición)</p>
      </section>

      {review.length > 0 && (
        <section className="mt-6 rounded-2xl border border-warn/30 bg-warn/5 p-4">
          <p className="text-sm font-semibold text-warn">Pendiente de repaso</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {review.map((r) => (
              <li key={r.topic}>
                <Link to={`/lab/${TOPICS[r.topic]?.lab ?? ''}/concepto`} className="inline-block rounded-full border border-warn/40 px-3 py-1 text-xs text-fg hover:bg-warn/10">{topicLabel(r.topic)}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-fg">Laboratorios</h2>
        <p className="mt-1 text-sm text-fg-muted">Se recomienda seguirlos en orden: cada uno usa ideas del anterior.</p>
        <ol className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LABS.map((lab) => {
            const c = labCompletion(p, lab.id);
            const b = bestScore(p, lab.id);
            return (
              <li key={lab.id}>
                <Link to={`/lab/${lab.id}`} className="group panel flex h-full flex-col p-5 transition-colors hover:border-[color:var(--c)]" style={{ ['--c' as string]: lab.color }}>
                  <div className="flex items-start justify-between">
                    <span className="mono text-3xl font-semibold" style={{ color: lab.color }}>{lab.number}</span>
                    {c === 1 && <span className="flex items-center gap-1 rounded-full bg-ok/15 px-2 py-0.5 text-xs text-ok"><Check size={12} /> Completo</span>}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-fg">{lab.title}</h3>
                  <p className="mt-1 flex-1 text-sm text-fg-muted">{lab.tagline}</p>
                  <div className="mt-4" style={{ ['--lab' as string]: lab.color }}><ProgressBar value={c} label={`Progreso de ${lab.title}`} /></div>
                  <p className="mono mt-2 text-xs text-fg-subtle">
                    {Math.round(c * 7)}/7 etapas{b !== null ? ` · evaluación ${Math.round(b * 100)} %` : ''}
                  </p>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-fg">Simuladores</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SIMULATORS.map((s) => (
            <Link key={s.id} to={`/simuladores/${s.id}`} className="panel p-4 hover:border-line-strong">
              <p className="text-2xl" aria-hidden>{s.icon}</p>
              <p className="mt-2 font-semibold text-fg">{s.name}</p>
              <p className="mt-1 text-xs text-fg-muted">{s.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
