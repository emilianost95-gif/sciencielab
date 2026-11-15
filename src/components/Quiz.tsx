import { useMemo, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { EarDiagram, EAR_STRUCTURES } from '@/diagrams/EarDiagram';
import { EyeDiagram, eyeStructures } from '@/diagrams/EyeDiagram';
import { progressStore, type Attempt } from '@/lib/progress';
import { grade, parseNumber, type GraphSpec, type Question, type Response } from '@/lib/questions';
import { topicLabel } from '@/content/topics';
import { Button, cx, ProgressBar } from './ui';

const KIND_LABEL: Record<Question['kind'], string> = {
  mcq: 'Selección múltiple', tf: 'Verdadero o falso', match: 'Asociación de conceptos', numeric: 'Problema', graph: 'Interpretación de gráficos', anatomy: 'Identificación anatómica',
};

function shuffled<T>(arr: T[], seed: number) {
  const a = arr.map((v, i) => ({ v, k: Math.sin(seed * 9301 + i * 49297) }));
  return a.sort((x, y) => x.k - y.k).map((x) => x.v);
}

export function Graph({ spec }: { spec: GraphSpec }) {
  const W = 560, H = 200, L = 46, B = 30, T = 14;
  if (spec.type === 'wave') {
    const sx = (W - L - 10) / spec.xMax;
    const maxA = Math.max(...spec.series.map((s) => s.amplitude)) * 1.2;
    const sy = (H - B - T) / 2 / maxA;
    const cy = T + (H - B - T) / 2;
    const ticks = Array.from({ length: spec.xMax + 1 }, (_, i) => i);
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full rounded-xl border border-line bg-bg/60" role="img" aria-label="Gráfico de ondas">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L + t * sx} y1={T} x2={L + t * sx} y2={H - B} stroke="#1f2b3c" />
            <text x={L + t * sx} y={H - 12} fontSize={11} textAnchor="middle" fill="#7d8ca1">{t}</text>
          </g>
        ))}
        {[-1, 0, 1].map((k) => (
          <g key={k}>
            <line x1={L} x2={W - 10} y1={cy - k * maxA * sy * 0.83} y2={cy - k * maxA * sy * 0.83} stroke={k === 0 ? '#2e3e55' : '#1f2b3c'} />
            <text x={L - 6} y={cy - k * maxA * sy * 0.83 + 4} fontSize={11} textAnchor="end" fill="#7d8ca1">{(k * maxA * 0.83).toLocaleString('es-AR', { maximumFractionDigits: 2 })}</text>
          </g>
        ))}
        {spec.series.map((s) => {
          let d = '';
          for (let i = 0; i <= 400; i++) {
            const x = (i / 400) * spec.xMax;
            d += `${i ? 'L' : 'M'}${L + x * sx} ${cy - s.amplitude * Math.sin((2 * Math.PI * x) / s.wavelength) * sy}`;
          }
          return <path key={s.label} d={d} fill="none" stroke={s.color} strokeWidth={2.5} />;
        })}
        <text x={W - 10} y={H - 12} fontSize={11} textAnchor="end" fill="#a3b1c4">{spec.xLabel}</text>
        <text x={L + 4} y={T + 10} fontSize={11} fill="#a3b1c4">{spec.yLabel}</text>
        {spec.series.map((s, i) => (
          <text key={s.label} x={W - 14} y={T + 12 + i * 15} fontSize={12} textAnchor="end" fill={s.color} fontWeight={600}>{s.label}</text>
        ))}
      </svg>
    );
  }
  const max = Math.max(...spec.bars.map((b) => b.value));
  const bw = (W - L - 10) / spec.bars.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full rounded-xl border border-line bg-bg/60" role="img" aria-label="Gráfico de barras">
      {spec.bars.map((b, i) => {
        const h = (b.value / max) * (H - B - T - 10);
        return (
          <g key={b.label}>
            <rect x={L + i * bw + bw * 0.18} y={H - B - h} width={bw * 0.64} height={h} rx={4} fill="var(--lab)" opacity={0.85} />
            <text x={L + i * bw + bw / 2} y={H - 12} fontSize={11} textAnchor="middle" fill="#a3b1c4">{b.label}</text>
          </g>
        );
      })}
      <line x1={L} x2={W - 10} y1={H - B} y2={H - B} stroke="#2e3e55" />
      <text x={L} y={T} fontSize={11} fill="#a3b1c4">{spec.yLabel}</text>
    </svg>
  );
}

/** Evaluación de una unidad: una pregunta por vez, retroalimentación, resumen y registro. */
export function Quiz({ labId, questions, onFinish }: { labId: string; questions: Question[]; onFinish?: (a: Attempt) => void }) {
  const [round, setRound] = useState(1);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Attempt['answers']>([]);
  const [result, setResult] = useState<boolean | null>(null);
  const [done, setDone] = useState<Attempt | null>(null);
  // Respuesta en curso
  const [choice, setChoice] = useState<number | null>(null);
  const [tf, setTf] = useState<boolean | null>(null);
  const [raw, setRaw] = useState('');
  const [mapping, setMapping] = useState<Record<number, number>>({});
  const [structure, setStructure] = useState<string | null>(null);

  const q = questions[i]!;
  const defs = useMemo(() => (q.kind === 'match' ? shuffled(q.pairs.map((p, k) => ({ text: p[1], k })), round + i) : []), [q, round, i]);

  const response = (): Response | null => {
    switch (q.kind) {
      case 'mcq': case 'graph': return choice === null ? null : { kind: q.kind, choice };
      case 'tf': return tf === null ? null : { kind: 'tf', choice: tf };
      case 'numeric': { const v = parseNumber(raw); return v === null ? null : { kind: 'numeric', value: v }; }
      case 'match': return Object.keys(mapping).length === q.pairs.length ? { kind: 'match', mapping } : null;
      case 'anatomy': return structure ? { kind: 'anatomy', structure } : null;
    }
  };
  const r = response();

  function submit() {
    if (!r) return;
    const ok = grade(q, r);
    setResult(ok);
    setAnswers((a) => [...a, { questionId: q.id, topic: q.topic, correct: ok }]);
  }

  function next() {
    setResult(null); setChoice(null); setTf(null); setRaw(''); setMapping({}); setStructure(null);
    if (i < questions.length - 1) { setI(i + 1); return; }
    const attempt: Attempt = { labId, date: new Date().toISOString(), score: answers.filter((a) => a.correct).length, total: questions.length, answers };
    progressStore.recordAttempt(attempt);
    setDone(attempt);
    onFinish?.(attempt);
  }

  function restart() {
    setRound((n) => n + 1); setI(0); setAnswers([]); setDone(null);
  }

  if (done) {
    const pct = done.score / done.total;
    const wrongTopics = [...new Set(done.answers.filter((a) => !a.correct).map((a) => a.topic))];
    return (
      <div className="panel p-5">
        <p className="mono text-xs uppercase tracking-wider text-fg-subtle">Resultado</p>
        <p className="mt-1 font-display text-4xl font-semibold text-fg">{done.score} / {done.total}</p>
        <div className="mt-3 max-w-sm"><ProgressBar value={pct} label="Porcentaje de aciertos" /></div>
        <p className="mt-3 text-sm text-fg-muted">
          {pct >= 0.8 ? '¡Muy bien! Dominás los contenidos de esta unidad.' : pct >= 0.6 ? 'Vas bien. Repasá los temas marcados y volvé a intentarlo.' : 'Conviene repasar la unidad antes de volver a intentarlo. Equivocarse es parte de aprender.'}
        </p>
        {wrongTopics.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-semibold text-fg">Temas para repasar</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {wrongTopics.map((t) => <li key={t} className="rounded-full border border-warn/40 bg-warn/10 px-3 py-1 text-xs text-warn">{topicLabel(t)}</li>)}
            </ul>
          </div>
        )}
        <Button className="mt-5" variant="outline" onClick={restart}><RotateCcw size={16} /> Volver a intentar</Button>
      </div>
    );
  }

  const locked = result !== null;
  const optBtn = (selected: boolean, correct: boolean | null) =>
    cx(
      'min-h-11 w-full rounded-xl border px-3 py-2 text-left text-sm transition-colors disabled:cursor-default',
      correct === true ? 'border-ok bg-ok/10 text-fg' : correct === false ? 'border-bad bg-bad/10 text-fg' : selected ? 'border-[var(--lab)] bg-surface-3 text-fg' : 'border-line bg-surface-2 text-fg-muted hover:text-fg',
    );

  return (
    <div className="panel p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="mono text-xs uppercase tracking-wider text-fg-subtle">Pregunta {i + 1} de {questions.length} · {KIND_LABEL[q.kind]}</p>
        <p className="mono text-xs text-fg-subtle">{answers.filter((a) => a.correct).length} aciertos</p>
      </div>
      <ProgressBar value={i / questions.length} label="Avance de la evaluación" />
      <p className="mt-4 text-[1.02rem] font-medium leading-relaxed text-fg">{q.prompt}</p>

      <div className="mt-4">
        {q.kind === 'graph' && <div className="mb-3"><Graph spec={q.graph} /></div>}

        {(q.kind === 'mcq' || q.kind === 'graph') && (
          <div role="radiogroup" className="grid gap-2">
            {q.options.map((o, k) => (
              <button key={k} role="radio" aria-checked={choice === k} disabled={locked} onClick={() => setChoice(k)} className={optBtn(choice === k, locked ? (k === q.answer ? true : choice === k ? false : null) : null)}>
                {o}
              </button>
            ))}
          </div>
        )}

        {q.kind === 'tf' && (
          <div role="radiogroup" className="grid grid-cols-2 gap-2">
            {[true, false].map((v) => (
              <button key={String(v)} role="radio" aria-checked={tf === v} disabled={locked} onClick={() => setTf(v)} className={optBtn(tf === v, locked ? (v === q.answer ? true : tf === v ? false : null) : null)}>
                {v ? 'Verdadero' : 'Falso'}
              </button>
            ))}
          </div>
        )}

        {q.kind === 'numeric' && (
          <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); if (!locked) submit(); }}>
            <label htmlFor={`${q.id}-n`} className="sr-only">Respuesta</label>
            <input id={`${q.id}-n`} inputMode="decimal" autoComplete="off" disabled={locked} value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="Tu respuesta" className="mono h-11 w-44 rounded-xl border border-line-strong bg-bg px-3 text-fg focus:border-[var(--lab)] focus:outline-none" />
            <span className="mono text-sm text-fg-muted">{q.unit}</span>
          </form>
        )}

        {q.kind === 'match' && (
          <div className="grid gap-2">
            {q.pairs.map(([concept], k) => {
              const ok = locked ? mapping[k] === k : null;
              return (
                <div key={k} className={cx('grid gap-2 rounded-xl border p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] sm:items-center', ok === true ? 'border-ok/60' : ok === false ? 'border-bad/60' : 'border-line')}>
                  <span className="px-1 text-sm font-semibold text-fg">{concept}</span>
                  <select
                    aria-label={`Definición para ${concept}`}
                    disabled={locked}
                    value={mapping[k] ?? ''}
                    onChange={(e) => setMapping((m) => ({ ...m, [k]: Number(e.target.value) }))}
                    className="min-h-10 w-full rounded-lg border border-line-strong bg-surface-2 px-2 text-sm text-fg"
                  >
                    <option value="" disabled>Elegí…</option>
                    {defs.map((d) => <option key={d.k} value={d.k}>{d.text}</option>)}
                  </select>
                  {ok === false && <span className="text-xs text-ok sm:col-start-2">Correcto: {q.pairs[k]![1]}</span>}
                </div>
              );
            })}
          </div>
        )}

        {q.kind === 'anatomy' && (
          <div className="rounded-xl border border-line bg-bg/60 p-2">
            {q.diagram === 'ear'
              ? <EarDiagram mode="quiz" selected={locked ? q.answer : structure} onSelect={locked ? undefined : setStructure} />
              : <EyeDiagram mode="quiz" selected={locked ? q.answer : structure} onSelect={locked ? undefined : setStructure} showLight={false} />}
            <p className="px-2 pb-1 text-xs text-fg-subtle">
              {structure ? 'Seleccionaste una estructura. Podés cambiarla antes de responder.' : 'Tocá la estructura en el diagrama.'}
            </p>
          </div>
        )}
      </div>

      {locked && (
        <div role="status" className={cx('mt-4 rounded-xl p-3 text-sm', result ? 'bg-ok/10' : 'bg-bad/10')}>
          <p className={cx('flex items-center gap-2 font-semibold', result ? 'text-ok' : 'text-bad')}>
            {result ? <Check size={16} /> : <X size={16} />} {result ? 'Correcto' : 'Incorrecto'}
            {!result && q.kind === 'numeric' && <span className="font-normal text-fg-muted">· respuesta: {q.answer.toLocaleString('es-AR')} {q.unit}</span>}
            {!result && q.kind === 'anatomy' && (
              <span className="font-normal text-fg-muted">· la estructura resaltada es: {(q.diagram === 'ear' ? EAR_STRUCTURES : eyeStructures()).find((s) => s.id === q.answer)?.name}</span>
            )}
          </p>
          <p className="mt-1 leading-relaxed text-fg-muted">{q.explanation}</p>
        </div>
      )}

      <div className="mt-4 flex justify-end">
        {locked ? <Button onClick={next}>{i < questions.length - 1 ? 'Siguiente' : 'Ver resultado'}</Button> : <Button onClick={submit} disabled={!r}>Responder</Button>}
      </div>
    </div>
  );
}
