import { useState, type ReactNode } from 'react';
import { Check, Lightbulb, X, Eye } from 'lucide-react';
import { isNumericCorrect, parseNumber } from '@/lib/questions';
import { progressStore, useProgress } from '@/lib/progress';
import { Button, cx } from './ui';

export type GuidedExerciseSpec =
  | {
      id: string;
      topic: string;
      kind: 'numeric';
      prompt: ReactNode;
      answer: number;
      unit: string;
      tolerance?: number;
      hints: ReactNode[];
      solution: ReactNode[];
      /** Errores típicos: si el valor ingresado coincide, se explica qué pasó. */
      mistakes?: { value: number; message: ReactNode }[];
    }
  | {
      id: string;
      topic: string;
      kind: 'choice';
      prompt: ReactNode;
      options: { text: string; feedback: ReactNode }[];
      answer: number;
      hints: ReactNode[];
      solution: ReactNode[];
    };

/**
 * Ejercicio guiado: no muestra la respuesta de entrada.
 * Pistas progresivas (una por vez) y retroalimentación específica.
 * La solución completa se habilita después de 2 intentos o de usar todas las pistas.
 */
export function GuidedExercise({ spec, index }: { spec: GuidedExerciseSpec; index: number }) {
  const p = useProgress();
  const saved = p.exercises[spec.id] ?? { solved: false, hintsUsed: 0, tries: 0, revealed: false };
  const [raw, setRaw] = useState('');
  const [choice, setChoice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: ReactNode } | null>(
    saved.solved ? { ok: true, text: 'Ya lo resolviste. Podés volver a intentarlo para practicar.' } : null,
  );

  const canReveal = saved.tries >= 2 || saved.hintsUsed >= spec.hints.length;

  function check() {
    let ok = false;
    let text: ReactNode = '';
    if (spec.kind === 'numeric') {
      const v = parseNumber(raw);
      if (v === null) {
        setFeedback({ ok: false, text: 'Escribí solo el número (podés usar coma decimal, por ejemplo 0,25).' });
        return;
      }
      ok = isNumericCorrect(v, spec.answer, spec.tolerance);
      const mistake = spec.mistakes?.find((m) => isNumericCorrect(v, m.value, 0.01));
      text = ok ? '¡Correcto! Revisá la solución para comparar tu razonamiento.' : mistake?.message ?? 'Todavía no. Revisá los datos y la fórmula; si te trabás, pedí una pista.';
    } else {
      if (choice === null) return;
      ok = choice === spec.answer;
      text = spec.options[choice]!.feedback;
    }
    setFeedback({ ok, text });
    progressStore.updateExercise(spec.id, { tries: saved.tries + 1, solved: saved.solved || ok });
    progressStore.recordAnswer(spec.topic, ok);
  }

  return (
    <article className="panel p-4 sm:p-5" aria-labelledby={`${spec.id}-title`}>
      <div className="flex items-start gap-3">
        <span className={cx('mono mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold', saved.solved ? 'bg-ok/15 text-ok' : 'bg-surface-3 text-fg')}>
          {saved.solved ? <Check size={15} /> : index + 1}
        </span>
        <div id={`${spec.id}-title`} className="prose-lab min-w-0 flex-1 text-[0.95rem] [&_p]:text-fg">{spec.prompt}</div>
      </div>

      <div className="mt-4 pl-0 sm:pl-10">
        {spec.kind === 'numeric' ? (
          <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); check(); }}>
            <label className="sr-only" htmlFor={`${spec.id}-in`}>Tu respuesta</label>
            <input
              id={`${spec.id}-in`}
              inputMode="decimal"
              autoComplete="off"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              placeholder="Tu respuesta"
              className="mono h-10 w-40 rounded-xl border border-line-strong bg-bg px-3 text-fg placeholder:text-fg-subtle focus:border-[var(--lab)] focus:outline-none"
            />
            <span className="mono text-sm text-fg-muted">{spec.unit}</span>
            <Button type="submit" disabled={!raw.trim()}>Comprobar</Button>
          </form>
        ) : (
          <div className="space-y-2">
            <div role="radiogroup" className="grid gap-2">
              {spec.options.map((o, i) => (
                <button
                  key={i}
                  role="radio"
                  aria-checked={choice === i}
                  onClick={() => setChoice(i)}
                  className={cx('min-h-10 rounded-xl border px-3 py-2 text-left text-sm transition-colors', choice === i ? 'border-[var(--lab)] bg-surface-3 text-fg' : 'border-line bg-surface-2 text-fg-muted hover:text-fg')}
                >
                  {o.text}
                </button>
              ))}
            </div>
            <Button onClick={check} disabled={choice === null}>Comprobar</Button>
          </div>
        )}

        {feedback && (
          <p role="status" className={cx('mt-3 flex gap-2 rounded-xl px-3 py-2 text-sm', feedback.ok ? 'bg-ok/10 text-ok' : 'bg-bad/10 text-bad')}>
            {feedback.ok ? <Check size={16} className="mt-0.5 shrink-0" /> : <X size={16} className="mt-0.5 shrink-0" />}
            <span>{feedback.text}</span>
          </p>
        )}

        {saved.hintsUsed > 0 && (
          <ol className="mt-3 space-y-2">
            {spec.hints.slice(0, saved.hintsUsed).map((h, i) => (
              <li key={i} className="flex gap-2 rounded-xl border border-amber/25 bg-amber/5 px-3 py-2 text-sm text-fg-muted">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-amber" />
                <span><strong className="text-amber">Pista {i + 1}.</strong> {h}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          {saved.hintsUsed < spec.hints.length && (
            <Button variant="ghost" onClick={() => progressStore.updateExercise(spec.id, { hintsUsed: saved.hintsUsed + 1 })}>
              <Lightbulb size={16} /> {saved.hintsUsed === 0 ? 'Pedir una pista' : 'Otra pista'}
            </Button>
          )}
          {!saved.revealed && (
            <Button variant="ghost" disabled={!canReveal} onClick={() => progressStore.updateExercise(spec.id, { revealed: true })}>
              <Eye size={16} /> Ver solución {canReveal ? '' : '(intentá 2 veces o usá las pistas)'}
            </Button>
          )}
        </div>

        {saved.revealed && (
          <div className="mt-3 rounded-xl border border-line bg-surface-2 p-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-fg-subtle">Solución paso a paso</p>
            <ol className="space-y-1.5 text-sm text-fg-muted">
              {spec.solution.map((s, i) => (
                <li key={i} className="flex gap-2"><span className="mono text-fg-subtle">{i + 1}.</span><span>{s}</span></li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </article>
  );
}
