import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { LABS } from '@/content/labs';
import { topicLabel, TOPICS } from '@/content/topics';
import { Button, ProgressBar } from '@/components/ui';
import { bestScore, frequentMistakes, labCompletion, progressStore, topicsToReview, useProgress } from '@/lib/progress';

export function ProgressPage() {
  const p = useProgress();
  const review = topicsToReview(p);
  const mistakes = frequentMistakes(p);
  const totalStages = LABS.length * 7;
  const doneStages = LABS.reduce((n, l) => n + (p.stages[l.id]?.length ?? 0), 0);
  const solved = Object.values(p.exercises).filter((e) => e.solved).length;
  const totalEx = LABS.reduce((n, l) => n + l.exercises.length, 0);
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const download = () => {
    const blob = new Blob([progressStore.export()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sciencelab-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-fg">Mi progreso</h1>
        <p className="mt-1 text-sm text-fg-muted">Se guarda automáticamente en este navegador. Podés descargar una copia para pasarla a otro dispositivo.</p>
      </header>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ['Etapas completadas', `${doneStages}/${totalStages}`],
          ['Ejercicios resueltos', `${solved}/${totalEx}`],
          ['Evaluaciones hechas', String(p.attempts.length)],
          ['Temas para repasar', String(review.length)],
        ].map(([l, v]) => (
          <div key={l} className="panel p-4">
            <p className="text-xs text-fg-subtle">{l}</p>
            <p className="mono mt-1 text-2xl font-semibold text-fg">{v}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold text-fg">Por laboratorio</h2>
        <div className="mt-3 grid gap-3">
          {LABS.map((l) => {
            const att = p.attempts.filter((a) => a.labId === l.id);
            const b = bestScore(p, l.id);
            return (
              <Link key={l.id} to={`/lab/${l.id}`} className="panel grid items-center gap-3 p-4 hover:border-line-strong sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]" style={{ ['--lab' as string]: l.color }}>
                <div className="min-w-0">
                  <p className="font-semibold text-fg"><span className="mono mr-2" style={{ color: l.color }}>{l.number}</span>{l.title}</p>
                  <div className="mt-2"><ProgressBar value={labCompletion(p, l.id)} label={`Progreso de ${l.title}`} /></div>
                </div>
                <div className="flex items-end gap-1" aria-label="Historial de evaluaciones">
                  {att.slice(-10).map((a, i) => (
                    <span key={i} title={`${a.score}/${a.total} · ${new Date(a.date).toLocaleDateString('es-AR')}`} className="w-3 rounded-sm bg-[var(--lab)]" style={{ height: `${6 + (a.score / a.total) * 30}px`, opacity: 0.4 + 0.6 * (a.score / a.total) }} />
                  ))}
                  {!att.length && <span className="text-xs text-fg-subtle">Sin evaluaciones todavía</span>}
                </div>
                <p className="mono text-sm text-fg-muted">{b === null ? '—' : `mejor: ${Math.round(b * 100)} %`}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="panel p-4">
          <h2 className="font-display text-lg font-semibold text-fg">Pendiente de repaso</h2>
          <p className="mt-1 text-xs text-fg-subtle">Temas cuya última respuesta fue incorrecta, o con 40 % de errores o más.</p>
          {review.length ? (
            <ul className="mt-3 space-y-2">
              {review.map((r) => (
                <li key={r.topic} className="flex items-center justify-between gap-3 text-sm">
                  <Link to={`/lab/${TOPICS[r.topic]?.lab ?? ''}/concepto`} className="text-fg hover:underline">{topicLabel(r.topic)}</Link>
                  <span className="mono shrink-0 text-xs text-fg-subtle">{r.attempts - r.wrong}/{r.attempts} bien</span>
                </li>
              ))}
            </ul>
          ) : <p className="mt-3 text-sm text-fg-muted">Nada pendiente. 🎉</p>}
        </section>
        <section className="panel p-4">
          <h2 className="font-display text-lg font-semibold text-fg">Errores frecuentes</h2>
          <p className="mt-1 text-xs text-fg-subtle">Temas donde acumulaste más respuestas incorrectas (ejercicios y evaluaciones).</p>
          {mistakes.length ? (
            <ul className="mt-3 space-y-2.5">
              {mistakes.map((m) => (
                <li key={m.topic} className="text-sm">
                  <div className="flex justify-between gap-3"><span className="text-fg">{topicLabel(m.topic)}</span><span className="mono text-xs text-bad">{m.wrong} {m.wrong === 1 ? 'error' : 'errores'}</span></div>
                  <div className="mt-1 h-1 rounded-full bg-line"><div className="h-full rounded-full bg-bad/70" style={{ width: `${(m.wrong / m.attempts) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          ) : <p className="mt-3 text-sm text-fg-muted">Todavía no hay errores registrados.</p>}
        </section>
      </div>

      <section className="panel p-4">
        <h2 className="font-display text-lg font-semibold text-fg">Copia de seguridad</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="outline" onClick={download}><Download size={16} /> Descargar progreso</Button>
          <Button variant="outline" onClick={() => fileRef.current?.click()}><Upload size={16} /> Cargar progreso</Button>
          <Button variant="ghost" onClick={() => { if (confirm('¿Borrar todo el progreso de este navegador? No se puede deshacer.')) { progressStore.reset(); setMsg('Progreso borrado.'); } }}><RotateCcw size={16} /> Empezar de cero</Button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try { setMsg(progressStore.import(await f.text()) ? 'Progreso cargado.' : 'El archivo no es un progreso válido de ScienceLab.'); }
            catch { setMsg('No se pudo leer el archivo.'); }
            e.target.value = '';
          }}
        />
        {msg && <p role="status" className="mt-2 text-sm text-fg-muted">{msg}</p>}
      </section>
    </div>
  );
}
