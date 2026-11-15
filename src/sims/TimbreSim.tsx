import { useState } from 'react';
import { useCanvas, drawGrid } from '@/components/canvas';
import { Segmented, Slider } from '@/components/ui';
import { SAFE_DEFAULT_VOLUME } from '@/lib/audio';
import { additiveSample, formatNumber, harmonicPeak, nearestNote, TIMBRES } from '@/lib/physics';
import { AudioSafetyNote, ToneButton } from './ToneButton';

const N_HARM = 10;
const pad = (h: number[]) => Array.from({ length: N_HARM }, (_, i) => h[i] ?? 0);

/**
 * Laboratorio de timbre: síntesis aditiva. La forma de onda (arriba) y el espectro (abajo)
 * se calculan con los mismos armónicos que se usan para generar el sonido.
 */
export function TimbreSim() {
  const [preset, setPreset] = useState('violin');
  const [harm, setHarm] = useState(pad(TIMBRES.find((t) => t.id === 'violin')!.harmonics));
  const [f0, setF0] = useState(220);
  const [volume, setVolume] = useState(SAFE_DEFAULT_VOLUME);
  const custom = preset === 'propio';

  const choose = (id: string) => {
    setPreset(id);
    const t = TIMBRES.find((x) => x.id === id);
    if (t) setHarm(pad(t.harmonics));
  };

  const wave = useCanvas(
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, w, h, 28);
      const peak = harmonicPeak(harm);
      const cy = h / 2;
      ctx.strokeStyle = 'rgba(163,177,196,0.3)';
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
      // Fundamental sola, de referencia
      const periods = 3;
      const T = 1 / f0;
      ctx.strokeStyle = 'rgba(163,177,196,0.45)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x++) {
        const t = (x / w) * periods * T;
        const y = cy - (h / 2 - 16) * Math.sin(2 * Math.PI * f0 * t);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = getComputedStyle(ctx.canvas).getPropertyValue('--lab').trim() || '#fb7199';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x++) {
        const t = (x / w) * periods * T;
        const y = cy - (h / 2 - 16) * additiveSample(t, f0, harm, peak);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#7d8ca1';
      ctx.font = '11px ui-monospace, Consolas, monospace';
      ctx.fillText(`3 períodos = ${formatNumber(3000 / f0)} ms · línea punteada: fundamental sola`, 8, h - 8);
    },
    { animate: false, height: 200 },
  );

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
        <Segmented
          label="Instrumento"
          value={preset}
          onChange={choose}
          options={[...TIMBRES.map((t) => ({ value: t.id, label: t.name })), { value: 'propio', label: 'Mi timbre' }]}
        />
      </div>
      <div className="bg-bg/60"><canvas ref={wave.ref} role="img" aria-label="Forma de onda del timbre elegido" /></div>

      <div className="border-t border-line p-4">
        <p className="mb-3 text-sm text-fg-muted">
          <strong className="text-fg">Espectro:</strong> cada barra es un armónico, un tono puro de frecuencia n × f.
          {custom ? ' Arrastrá las barras para crear tu propio timbre.' : ' Elegí «Mi timbre» para modificarlas.'}
        </p>
        <div className="flex h-44 items-end gap-1.5 sm:gap-3" role="group" aria-label="Amplitud de cada armónico">
          {harm.map((a, i) => (
            <div key={i} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
              <span className="mono text-[10px] text-fg-subtle">{Math.round(a * 100)}%</span>
              <div className="relative w-full flex-1">
                <div className="absolute bottom-0 w-full rounded-t-md bg-[var(--lab)] transition-[height]" style={{ height: `${a * 100}%`, opacity: i === 0 ? 1 : 0.75 }} />
                {custom && (
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={a}
                    aria-label={`Armónico ${i + 1}`}
                    onChange={(e) => setHarm((h) => h.map((x, j) => (j === i ? Number(e.target.value) : x)))}
                    className="harm-slider absolute inset-0 cursor-ns-resize opacity-0"
                  />
                )}
              </div>
              <span className="mono text-[10px] text-fg-muted">{i + 1}f</span>
              <span className="mono hidden text-[10px] text-fg-subtle sm:block">{Math.round((i + 1) * f0)}</span>
            </div>
          ))}
        </div>
        <p className="mono mt-1 text-right text-[10px] text-fg-subtle">frecuencia (Hz)</p>
      </div>

      <div className="grid gap-4 border-t border-line p-4 md:grid-cols-3">
        <Slider label="Frecuencia fundamental" value={f0} min={80} max={1000} log onChange={(f) => setF0(Math.round(f))} display={`${f0} Hz (${nearestNote(f0)})`} />
        <Slider label="Volumen de prueba" value={volume} min={0} max={1} step={0.05} onChange={setVolume} display={`${Math.round(volume * 100)} %`} />
        <div className="flex items-end"><ToneButton frequency={f0} harmonics={harm.some((x) => x > 0) ? harm : [1]} duration={1.5} volume={volume} label="Escuchar este timbre" /></div>
      </div>
      <div className="space-y-2 border-t border-line px-4 py-3 text-sm text-fg-muted">
        <p>{TIMBRES.find((t) => t.id === preset)?.description ?? 'Tu propio timbre: cambiá la mezcla de armónicos. Fijate que el tono (la nota) no cambia, porque la fundamental sigue siendo la misma.'}</p>
        <p className="text-xs text-fg-subtle">Los perfiles «tipo flauta/clarinete/violín» son aproximaciones didácticas. Un instrumento real además cambia su espectro con el tiempo (ataque y caída), y eso también forma parte del timbre.</p>
        <AudioSafetyNote />
      </div>
    </div>
  );
}
