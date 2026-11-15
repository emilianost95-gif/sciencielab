import { useRef, useState } from 'react';
import { Pause, Play, Zap } from 'lucide-react';
import { useCanvas, drawGrid } from '@/components/canvas';
import { Button, Segmented, Slider, Stat } from '@/components/ui';
import { crestsAndTroughs, formatNumber, waveDisplacement } from '@/lib/physics';

type Derived = 'v' | 'lambda' | 'f';
type Mode = 'continua' | 'pulso';

const LENGTH = 8; // metros visibles de cuerda
const PARTICLE_X = 1.5; // m

/**
 * Simulador de ondas en una cuerda. y(x,t) = A·sin(kx − ωt).
 * v, λ y f no son independientes (v = λ·f): el estudiante elige cuál se calcula.
 */
export function WaveSim({ initial }: { initial?: Partial<{ A: number; lambda: number; f: number; derived: Derived }> }) {
  const [A, setA] = useState(initial?.A ?? 0.5);
  const [lambda, setLambda] = useState(initial?.lambda ?? 2);
  const [f, setF] = useState(initial?.f ?? 0.5);
  const [v, setV] = useState((initial?.lambda ?? 2) * (initial?.f ?? 0.5));
  const [derived, setDerived] = useState<Derived>(initial?.derived ?? 'v');
  const [mode, setMode] = useState<Mode>('continua');
  const [paused, setPaused] = useState(false);
  const [slow, setSlow] = useState<'1' | '0.5' | '0.25'>('1');
  const [showMarks, setShowMarks] = useState(true);
  const pulseStart = useRef<number | null>(null);

  // Valores coherentes con v = λ·f según la variable que se calcula.
  const lam = derived === 'lambda' ? v / f : lambda;
  const freq = derived === 'f' ? v / lambda : f;
  const speed = derived === 'v' ? lambda * f : v;
  const T = 1 / freq;

  const params = { A, lam, freq, speed, mode, showMarks, slow: Number(slow) };
  const p = useRef(params);
  p.current = params;
  const simTime = useRef(0);
  const lastT = useRef(0);

  const { ref } = useCanvas(
    (ctx, w, h, t) => {
      const { A, lam, freq, speed, mode, showMarks, slow } = p.current;
      simTime.current += (t - lastT.current) * slow;
      lastT.current = t;
      const st = simTime.current;
      const left = 44, right = 14, top = 22, bottom = 34;
      const sx = (w - left - right) / LENGTH;
      const sy = (h - top - bottom) / 2 / 1.1; // ±1,1 m
      const cy = top + (h - top - bottom) / 2;
      const X = (x: number) => left + x * sx;
      const Y = (y: number) => cy - y * sy;

      ctx.clearRect(0, 0, w, h);
      drawGrid(ctx, w, h);

      // Ejes y escala
      ctx.strokeStyle = 'rgba(163,177,196,0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(left, cy); ctx.lineTo(w - right, cy); ctx.stroke();
      ctx.fillStyle = '#7d8ca1';
      ctx.font = '11px ui-monospace, Consolas, monospace';
      ctx.textAlign = 'center';
      for (let m = 0; m <= LENGTH; m++) {
        ctx.fillRect(X(m) - 0.5, h - bottom + 4, 1, 5);
        ctx.fillText(`${m} m`, X(m), h - bottom + 20);
      }
      ctx.textAlign = 'right';
      for (const yv of [-1, -0.5, 0, 0.5, 1]) ctx.fillText(`${formatNumber(yv)}`, left - 6, Y(yv) + 4);
      ctx.save(); ctx.translate(12, cy); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('desplazamiento (m)', 0, 0); ctx.restore();

      // Forma de la cuerda
      const y = (x: number) => {
        if (mode === 'continua') return waveDisplacement(x, st, A, lam, freq);
        if (pulseStart.current === null) return 0;
        const front = speed * (st - pulseStart.current);
        const width = lam / 2; // un pulso de media longitud de onda
        const s = front - x; // distancia detrás del frente
        if (s < 0 || s > width) return 0;
        return A * Math.sin((Math.PI * s) / width);
      };
      const lab = getComputedStyle(ctx.canvas).getPropertyValue('--lab').trim() || '#5ee6ff';
      ctx.strokeStyle = lab;
      ctx.lineWidth = 3;
      ctx.shadowColor = lab;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      const steps = Math.ceil(w);
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * LENGTH;
        const px = X(x), py = Y(y(x));
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Mano / fuente que produce la perturbación
      ctx.fillStyle = '#e8eef6';
      ctx.beginPath(); ctx.arc(X(0), Y(y(0)), 6, 0, Math.PI * 2); ctx.fill();

      if (mode === 'continua' && showMarks) {
        const { crests, troughs } = crestsAndTroughs(st, lam, freq, LENGTH);
        ctx.font = '600 11px Inter Variable, sans-serif';
        ctx.textAlign = 'center';
        for (const c of crests) {
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath(); ctx.moveTo(X(c), Y(A) - 6); ctx.lineTo(X(c) - 5, Y(A) - 14); ctx.lineTo(X(c) + 5, Y(A) - 14); ctx.fill();
          if (A > 0.15) ctx.fillText('cresta', X(c), Y(A) - 18);
        }
        for (const c of troughs) {
          ctx.fillStyle = '#a78bfa';
          ctx.beginPath(); ctx.moveTo(X(c), Y(-A) + 6); ctx.lineTo(X(c) - 5, Y(-A) + 14); ctx.lineTo(X(c) + 5, Y(-A) + 14); ctx.fill();
          if (A > 0.15) ctx.fillText('valle', X(c), Y(-A) + 26);
        }
        // λ entre dos crestas consecutivas
        const c0 = crests.find((c) => c + lam <= LENGTH);
        if (c0 !== undefined) {
          const yy = Math.min(Y(A) - 30, top + 4);
          ctx.strokeStyle = '#fbbf24'; ctx.fillStyle = '#fbbf24'; ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(X(c0), Y(A) - 6); ctx.lineTo(X(c0), yy); ctx.moveTo(X(c0 + lam), Y(A) - 6); ctx.lineTo(X(c0 + lam), yy); ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath(); ctx.moveTo(X(c0), yy); ctx.lineTo(X(c0 + lam), yy); ctx.stroke();
          ctx.fillText(`λ = ${formatNumber(lam)} m`, X(c0 + lam / 2), yy - 5 < 10 ? yy + 14 : yy - 5);
        }
        // Amplitud
        const ax = w - right - 18;
        ctx.strokeStyle = '#4ade80'; ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.moveTo(ax, cy); ctx.lineTo(ax, Y(A)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ax - 4, Y(A) + 6); ctx.lineTo(ax, Y(A)); ctx.lineTo(ax + 4, Y(A) + 6); ctx.stroke();
        ctx.textAlign = 'right';
        ctx.fillText(`A`, ax - 6, (cy + Y(A)) / 2 + 4);
      }

      // Partícula de la cuerda: solo sube y baja (la materia no viaja con la onda)
      const py = y(PARTICLE_X);
      ctx.strokeStyle = 'rgba(255,138,128,0.4)';
      ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(X(PARTICLE_X), Y(A)); ctx.lineTo(X(PARTICLE_X), Y(-A)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ff8a80';
      ctx.beginPath(); ctx.arc(X(PARTICLE_X), Y(py), 7, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#a3b1c4';
      ctx.textAlign = 'right';
      ctx.font = '11px ui-monospace, Consolas, monospace';
      ctx.fillText(`t = ${st.toFixed(2)} s`, w - right - 4, 12);
    },
    { animate: true, height: 300, paused },
  );

  const setter = (key: 'lambda' | 'f' | 'v') => (val: number) => {
    if (key === 'lambda') setLambda(val);
    if (key === 'f') setF(val);
    if (key === 'v') setV(val);
  };

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <Segmented label="Tipo de perturbación" value={mode} onChange={setMode} options={[{ value: 'continua', label: 'Onda continua' }, { value: 'pulso', label: 'Un solo pulso' }]} />
        <div className="flex flex-wrap items-center gap-2">
          {mode === 'pulso' && (
            <Button onClick={() => { pulseStart.current = simTime.current; setPaused(false); }}>
              <Zap size={16} /> Sacudir la cuerda
            </Button>
          )}
          <Button variant="outline" onClick={() => setPaused((x) => !x)} ariaLabel={paused ? 'Reanudar' : 'Pausar'}>
            {paused ? <Play size={16} /> : <Pause size={16} />} {paused ? 'Reanudar' : 'Pausar'}
          </Button>
          <Segmented label="Velocidad de reproducción" value={slow} onChange={setSlow} options={[{ value: '1', label: '1×' }, { value: '0.5', label: '½×' }, { value: '0.25', label: '¼×' }]} />
        </div>
      </div>

      <div className="relative bg-bg/60">
        <canvas ref={ref} aria-label={`Onda en una cuerda con amplitud ${formatNumber(A)} metros, longitud de onda ${formatNumber(lam)} metros y frecuencia ${formatNumber(freq)} hercios`} role="img" />
      </div>

      <div className="grid gap-x-6 gap-y-4 border-t border-line p-4 md:grid-cols-2">
        <div className="space-y-4">
          <Slider label="Amplitud (A)" value={A} min={0.05} max={1} step={0.05} onChange={setA} display={`${formatNumber(A)} m`} hint="Altura de la cresta medida desde la posición de reposo." />
          <div>
            <p className="mb-2 text-sm text-fg-muted">Como v = λ · f, solo podés elegir dos. ¿Cuál querés que se calcule?</p>
            <Segmented
              label="Variable calculada"
              value={derived}
              onChange={(d) => { setLambda(lam); setF(freq); setV(speed); setDerived(d); }}
              options={[{ value: 'v', label: 'Calcular v' }, { value: 'lambda', label: 'Calcular λ' }, { value: 'f', label: 'Calcular f' }]}
            />
          </div>
          {mode === 'pulso' && <p className="text-sm text-fg-subtle">En modo pulso, sacudís la cuerda una sola vez: mirá cómo la perturbación viaja y el punto rojo sube y baja una única vez.</p>}
        </div>
        <div className="space-y-4">
          <Slider label="Longitud de onda (λ)" value={lam} min={0.5} max={4} step={0.1} onChange={setter('lambda')} display={`${formatNumber(lam)} m`} disabled={derived === 'lambda'} hint={derived === 'lambda' ? 'Calculada: λ = v / f' : 'Distancia entre dos crestas seguidas.'} />
          <Slider label="Frecuencia (f)" value={freq} min={0.1} max={2} step={0.05} onChange={setter('f')} display={`${formatNumber(freq)} Hz`} disabled={derived === 'f'} hint={derived === 'f' ? 'Calculada: f = v / λ' : 'Oscilaciones completas por segundo.'} />
          <Slider label="Velocidad de propagación (v)" value={speed} min={0.2} max={6} step={0.1} onChange={setter('v')} display={`${formatNumber(speed)} m/s`} disabled={derived === 'v'} hint={derived === 'v' ? 'Calculada: v = λ · f' : 'La fija el medio (cuerda más tensa → más rápida).'} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-line p-4 sm:grid-cols-4">
        <Stat label="Período T = 1/f" value={`${formatNumber(T)} s`} />
        <Stat label="Frecuencia f" value={`${formatNumber(freq)} Hz`} />
        <Stat label="Longitud de onda λ" value={`${formatNumber(lam)} m`} />
        <Stat label="Velocidad v" value={`${formatNumber(speed)} m/s`} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <p className="mono text-sm text-fg-muted">
          v = λ · f → {formatNumber(lam)} m × {formatNumber(freq)} Hz = <span className="text-fg">{formatNumber(lam * freq)} m/s</span>
        </p>
        <label className="flex items-center gap-2 text-sm text-fg-muted">
          <input type="checkbox" checked={showMarks} onChange={(e) => setShowMarks(e.target.checked)} className="accent-[var(--lab)]" />
          Marcar crestas, valles, λ y A
        </label>
      </div>
      <p className="border-t border-line px-4 py-2 text-xs text-fg-subtle">
        El punto rojo es un trozo de cuerda: solo sube y baja. Lo que avanza es la forma de la onda, que transporta energía. Tiempo real a 1×.
      </p>
    </div>
  );
}
