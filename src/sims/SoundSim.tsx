import { useState } from 'react';
import { useCanvas, drawGrid } from '@/components/canvas';
import { Segmented, Slider, Stat } from '@/components/ui';
import { SAFE_DEFAULT_VOLUME } from '@/lib/audio';
import { additiveSample, classifySound, formatNumber, harmonicPeak, nearestNote, speedOfSoundInAir, TIMBRES } from '@/lib/physics';
import { AudioSafetyNote, ToneButton } from './ToneButton';

interface Tone { f: number; amp: number; timbre: string }

const COLORS = ['#5ee6ff', '#fbbf24'];
const WINDOWS = [
  { value: '2', label: '2 ms' },
  { value: '5', label: '5 ms' },
  { value: '10', label: '10 ms' },
  { value: '20', label: '20 ms' },
  { value: '50', label: '50 ms' },
] as const;

/**
 * Osciloscopio de dos sonidos: presión del aire en función del tiempo, con escala real en ms.
 * Permite comparar graves y agudos, amplitudes y timbres, y escucharlos.
 */
export function SoundSim({ initial, showTimbre = true }: { initial?: [Tone, Tone]; showTimbre?: boolean }) {
  const [tones, setTones] = useState<[Tone, Tone]>(initial ?? [{ f: 220, amp: 0.8, timbre: 'pura' }, { f: 880, amp: 0.8, timbre: 'pura' }]);
  const [windowMs, setWindowMs] = useState<(typeof WINDOWS)[number]['value']>('10');
  const [overlay, setOverlay] = useState<'separadas' | 'superpuestas'>('separadas');
  const [duration, setDuration] = useState(1);
  const [volume, setVolume] = useState(SAFE_DEFAULT_VOLUME);
  const [temp, setTemp] = useState(20);
  const vSound = speedOfSoundInAir(temp);

  const update = (i: 0 | 1, patch: Partial<Tone>) => setTones((t) => { const n = [...t] as [Tone, Tone]; n[i] = { ...n[i], ...patch }; return n; });
  const harmonicsOf = (id: string) => TIMBRES.find((x) => x.id === id)?.harmonics ?? [1];

  const { ref } = useCanvas(
    (ctx, w, h) => {
      const left = 40, right = 12, top = 12, bottom = 30;
      const win = Number(windowMs) / 1000;
      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, w, h, 28);
      const lanes = overlay === 'separadas' ? 2 : 1;
      const laneH = (h - top - bottom) / lanes;
      ctx.font = '11px ui-monospace, Consolas, monospace';
      ctx.fillStyle = '#7d8ca1';
      ctx.textAlign = 'center';
      for (let k = 0; k <= 5; k++) {
        const x = left + (k / 5) * (w - left - right);
        ctx.fillText(`${formatNumber((Number(windowMs) * k) / 5)} ms`, x, h - 10);
      }
      tones.forEach((tone, i) => {
        const lane = overlay === 'separadas' ? i : 0;
        const cy = top + laneH * lane + laneH / 2;
        const sy = laneH / 2 - 8;
        ctx.strokeStyle = 'rgba(163,177,196,0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(left, cy); ctx.lineTo(w - right, cy); ctx.stroke();
        const harm = harmonicsOf(tone.timbre);
        const peak = harmonicPeak(harm);
        // Muestreo suficiente para no «inventar» formas (≥ 24 muestras por ciclo o 2 por píxel).
        const n = Math.min(20000, Math.max((w - left - right) * 2, Math.ceil(win * tone.f * 24)));
        ctx.strokeStyle = COLORS[i]!;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let s = 0; s <= n; s++) {
          const t = (s / n) * win;
          const x = left + (s / n) * (w - left - right);
          const y = cy - tone.amp * sy * additiveSample(t, tone.f, harm, peak);
          if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = COLORS[i]!;
        ctx.textAlign = 'left';
        ctx.fillText(`Sonido ${i === 0 ? 'A' : 'B'}`, left + 4, cy - sy + 4);
      });
      ctx.save(); ctx.translate(12, top + (h - top - bottom) / 2); ctx.rotate(-Math.PI / 2); ctx.fillStyle = '#7d8ca1'; ctx.textAlign = 'center'; ctx.fillText('presión del aire', 0, 0); ctx.restore();
    },
    { animate: false, height: 300 },
  );

  const cyclesShown = (f: number) => (f * Number(windowMs)) / 1000;
  const ampRatio = tones[1].amp / tones[0].amp;
  const dbDiff = 20 * Math.log10(ampRatio);

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <Segmented label="Ventana de tiempo" value={windowMs} onChange={setWindowMs} options={WINDOWS.map((x) => ({ ...x }))} />
        <Segmented label="Disposición" value={overlay} onChange={setOverlay} options={[{ value: 'separadas', label: 'Separadas' }, { value: 'superpuestas', label: 'Superpuestas' }]} />
      </div>
      <div className="bg-bg/60"><canvas ref={ref} role="img" aria-label={`Dos ondas sonoras: A de ${Math.round(tones[0].f)} Hz y B de ${Math.round(tones[1].f)} Hz`} /></div>

      <div className="grid gap-4 border-t border-line p-4 md:grid-cols-2">
        {tones.map((tone, i) => {
          const range = classifySound(tone.f);
          return (
            <section key={i} className="space-y-3 rounded-xl border border-line p-3" style={{ borderTop: `3px solid ${COLORS[i]}` }} aria-label={`Sonido ${i === 0 ? 'A' : 'B'}`}>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display font-semibold" style={{ color: COLORS[i] }}>Sonido {i === 0 ? 'A' : 'B'}</h4>
                <ToneButton frequency={tone.f} harmonics={harmonicsOf(tone.timbre)} duration={duration} volume={volume * tone.amp} />
              </div>
              <Slider label="Frecuencia (tono)" value={tone.f} min={20} max={20000} log onChange={(f) => update(i as 0 | 1, { f: Math.round(f) })} display={`${Math.round(tone.f)} Hz`} />
              <Slider label="Amplitud (intensidad)" value={tone.amp} min={0.1} max={1} step={0.05} onChange={(amp) => update(i as 0 | 1, { amp })} display={`${Math.round(tone.amp * 100)} %`} />
              {showTimbre && (
                <label className="flex items-center justify-between gap-2 text-sm text-fg-muted">
                  Timbre
                  <select value={tone.timbre} onChange={(e) => update(i as 0 | 1, { timbre: e.target.value })} className="h-9 rounded-lg border border-line-strong bg-surface-2 px-2 text-fg">
                    {TIMBRES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </label>
              )}
              <div className="grid grid-cols-2 gap-2">
                <Stat label="Período T" value={`${formatNumber(1000 / tone.f)} ms`} />
                <Stat label="λ en el aire" value={`${formatNumber(vSound / tone.f)} m`} />
                <Stat label="Nota cercana" value={range === 'audible' ? nearestNote(tone.f) : '—'} />
                <Stat label="Tipo" value={range === 'audible' ? (tone.f < 250 ? 'Grave' : tone.f < 2000 ? 'Medio' : 'Agudo') : range} />
              </div>
              {cyclesShown(tone.f) > 60 && <p className="text-xs text-warn">Se ven {Math.round(cyclesShown(tone.f))} ciclos y la gráfica parece una banda: elegí una ventana de tiempo más corta.</p>}
              {cyclesShown(tone.f) < 0.5 && <p className="text-xs text-warn">La ventana muestra menos de medio ciclo: elegí una ventana más larga.</p>}
            </section>
          );
        })}
      </div>

      <div className="grid gap-4 border-t border-line p-4 md:grid-cols-3">
        <Slider label="Duración del tono" value={duration} min={0.25} max={3} step={0.25} onChange={setDuration} display={`${formatNumber(duration)} s`} />
        <Slider label="Volumen de prueba" value={volume} min={0} max={1} step={0.05} onChange={setVolume} display={`${Math.round(volume * 100)} %`} hint="Empieza en un nivel seguro." />
        <Slider label="Temperatura del aire" value={temp} min={-20} max={40} step={1} onChange={setTemp} display={`${temp} °C → v ≈ ${Math.round(vSound)} m/s`} />
      </div>
      <div className="space-y-2 border-t border-line px-4 py-3 text-sm text-fg-muted">
        <p>
          B tiene <strong className="text-fg">{formatNumber(tones[1].f / tones[0].f)} veces</strong> la frecuencia de A. Su amplitud es {formatNumber(ampRatio)} veces la de A,
          o sea <strong className="text-fg">{formatNumber(ampRatio ** 2)} veces</strong> su intensidad ({dbDiff >= 0 ? '+' : ''}{formatNumber(dbDiff, 2)} dB): la intensidad crece con el cuadrado de la amplitud.
        </p>
        <AudioSafetyNote />
      </div>
    </div>
  );
}
