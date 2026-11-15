import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { getLab, LABS } from '@/content/labs';
import { STAGE_LABELS, type Lab } from '@/content/types';
import { GuidedExercise } from '@/components/GuidedExercise';
import { Quiz } from '@/components/Quiz';
import { Button, cx, ProgressBar } from '@/components/ui';
import { bestScore, labCompletion, progressStore, STAGES, useProgress, type Stage } from '@/lib/progress';

export function useLabColor(color: string | undefined) {
  useEffect(() => {
    if (!color) return;
    const root = document.documentElement;
    root.style.setProperty('--lab', color);
    return () => { root.style.removeProperty('--lab'); };
  }, [color]);
}

function ExplainBox({ lab }: { lab: Lab }) {
  const p = useProgress();
  const [text, setText] = useState(p.notes[lab.id] ?? '');
  const [checked, setChecked] = useState<boolean[]>(lab.explainChecklist.map(() => false));
  const saved = (p.notes[lab.id] ?? '') === text;
  return (
    <section className="panel mt-6 p-4 sm:p-5" aria-labelledby="explain-title">
      <h3 id="explain-title" className="font-display text-lg font-semibold text-fg">Explicalo con tus palabras</h3>
      <p className="mt-1 text-sm text-fg-muted">{lab.explainPrompt}</p>
      <label htmlFor="explain" className="sr-only">Tu explicación</label>
      <textarea
        id="explain"
        rows={5}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-3 w-full rounded-xl border border-line-strong bg-bg p-3 text-sm leading-relaxed text-fg focus:border-[var(--lab)] focus:outline-none"
        placeholder="Escribí como si se lo contaras a alguien que nunca estudió el tema…"
      />
      <div className="mt-2 flex items-center gap-3">
        <Button variant="outline" disabled={saved || !text.trim()} onClick={() => progressStore.saveNote(lab.id, text)}>{saved && text ? <><Check size={16} /> Guardado</> : 'Guardar'}</Button>
      </div>
      <p className="mt-4 text-sm font-semibold text-fg">Autoevaluación: ¿tu explicación incluye…?</p>
      <ul className="mt-2 space-y-1.5">
        {lab.explainChecklist.map((c, i) => (
          <li key={c}>
            <label className="flex items-start gap-2 text-sm text-fg-muted">
              <input type="checkbox" className="mt-1 accent-[var(--lab)]" checked={checked[i]} onChange={() => setChecked((x) => x.map((v, j) => (j === i ? !v : v)))} />
              {c}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LabPage() {
  const { labId, stage } = useParams();
  const lab = getLab(labId);
  const navigate = useNavigate();
  const p = useProgress();
  useLabColor(lab?.color);
  useEffect(() => { if (lab) progressStore.visit(lab.id); }, [lab]);

  if (!lab) return <Navigate to="/" replace />;
  const current = (STAGES as readonly string[]).includes(stage ?? '') ? (stage as Stage) : null;
  if (!current) {
    const done = p.stages[lab.id] ?? [];
    const firstPending = STAGES.find((s) => !done.includes(s)) ?? 'intro';
    return <Navigate to={`/lab/${lab.id}/${firstPending}`} replace />;
  }

  const idx = STAGES.indexOf(current);
  const done = new Set(p.stages[lab.id] ?? []);
  const next = STAGES[idx + 1];
  const prev = STAGES[idx - 1];
  const labIdx = LABS.findIndex((l) => l.id === lab.id);
  const nextLab = LABS[labIdx + 1];
  const best = bestScore(p, lab.id);

  const advance = () => {
    progressStore.completeStage(lab.id, current);
    if (next) navigate(`/lab/${lab.id}/${next}`);
  };

  const StageBody = current !== 'ejercicios' && current !== 'evaluacion' ? lab.stages[current] : null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="min-w-0 lg:sticky lg:top-20 lg:self-start">
        <Link to="/" className="mb-3 inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg"><ArrowLeft size={15} /> Laboratorios</Link>
        <p className="mono text-xs uppercase tracking-[0.18em] text-[var(--lab)]">Laboratorio {lab.number}</p>
        <h1 className="mt-1 font-display text-xl font-semibold leading-tight text-fg">{lab.title}</h1>
        <div className="mt-3"><ProgressBar value={labCompletion(p, lab.id)} label="Progreso del laboratorio" /></div>
        <nav aria-label="Etapas del laboratorio" className="-mx-4 mt-4 overflow-x-auto px-4 lg:mx-0 lg:overflow-visible lg:px-0">
          <ol className="flex gap-1 lg:flex-col">
            {STAGES.map((s, i) => (
              <li key={s} className="shrink-0">
                <Link
                  to={`/lab/${lab.id}/${s}`}
                  aria-current={s === current ? 'step' : undefined}
                  className={cx('flex h-10 items-center gap-2.5 rounded-xl px-3 text-sm transition-colors', s === current ? 'bg-surface-3 text-fg shadow-[inset_2px_0_0_var(--lab)]' : 'text-fg-muted hover:bg-surface-2 hover:text-fg')}
                >
                  <span className={cx('mono flex h-5 w-5 items-center justify-center rounded-full text-[10px]', done.has(s) ? 'bg-[var(--lab)] text-bg' : 'border border-line-strong')}>
                    {done.has(s) ? <Check size={12} strokeWidth={3} /> : i + 1}
                  </span>
                  {STAGE_LABELS[s]}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        {best !== null && <p className="mt-4 text-xs text-fg-subtle">Mejor evaluación: <span className="mono text-fg">{Math.round(best * 100)} %</span></p>}
      </aside>

      <article className="min-w-0">
        <header className="mb-6">
          <p className="mono text-xs uppercase tracking-[0.18em] text-fg-subtle">Etapa {idx + 1} de {STAGES.length}</p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-fg">{STAGE_LABELS[current]}</h2>
        </header>

        {StageBody && <StageBody />}

        {current === 'ejercicios' && (
          <div className="space-y-4">
            <p className="prose-lab max-w-3xl">Resolvé cada ejercicio. Si te trabás, pedí una pista: aparecen de a una, de la más general a la más concreta. La solución completa se habilita después de dos intentos o de usar todas las pistas.</p>
            {lab.exercises.map((e, i) => <GuidedExercise key={e.id} spec={e} index={i} />)}
          </div>
        )}

        {current === 'evaluacion' && (
          <div>
            <p className="prose-lab mb-4 max-w-3xl">
              {lab.questions.length} preguntas de distintos tipos. Al terminar se guarda el resultado y los temas con errores pasan a tu lista de repaso. Podés repetir la evaluación las veces que quieras.
            </p>
            <Quiz labId={lab.id} questions={lab.questions} onFinish={() => progressStore.completeStage(lab.id, 'evaluacion')} />
            <ExplainBox lab={lab} />
          </div>
        )}

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          {prev ? <Button variant="ghost" onClick={() => navigate(`/lab/${lab.id}/${prev}`)}><ArrowLeft size={16} /> {STAGE_LABELS[prev]}</Button> : <span />}
          {next ? (
            <Button onClick={advance}>{done.has(current) ? 'Seguir' : 'Completé esta etapa'}: {STAGE_LABELS[next]} <ArrowRight size={16} /></Button>
          ) : done.has('evaluacion') ? (
            nextLab ? <Button onClick={() => navigate(`/lab/${nextLab.id}`)}><CheckCircle2 size={16} /> Siguiente laboratorio: {nextLab.title}</Button> : <Button onClick={() => navigate('/progreso')}><CheckCircle2 size={16} /> Ver mi progreso</Button>
          ) : (
            <p className="text-sm text-fg-subtle">Terminá la evaluación para completar el laboratorio.</p>
          )}
        </footer>
      </article>
    </div>
  );
}
