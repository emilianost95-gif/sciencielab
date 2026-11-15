import { useRef, useState } from 'react';
import { useCanvas } from '@/components/canvas';

/**
 * Onda electromagnética: campo eléctrico E (vertical) y magnético B (horizontal, en perspectiva)
 * oscilan en fase, perpendiculares entre sí y a la dirección de propagación.
 */
export function EMWaveSim() {
  const [showB, setShowB] = useState(true);
  const p = useRef({ showB });
  p.current = { showB };

  const { ref } = useCanvas(
    (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);
      const left = 30, right = 30;
      const cy = h / 2;
      const lam = (w - left - right) / 2.5;
      const A = h / 2 - 34;
      const phaseAt = (x: number) => (2 * Math.PI * (x - left)) / lam - 2 * Math.PI * 0.5 * t;
      // Eje de propagación
      ctx.strokeStyle = 'rgba(232,238,246,0.6)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(left, cy); ctx.lineTo(w - right + 10, cy); ctx.stroke();
      ctx.fillStyle = '#e8eef6';
      ctx.beginPath(); ctx.moveTo(w - right + 14, cy); ctx.lineTo(w - right + 4, cy - 5); ctx.lineTo(w - right + 4, cy + 5); ctx.fill();
      // Proyección oblicua para B: el eje «z» se dibuja en diagonal
      const zx = 0.55, zy = 0.35;
      const field = (color: string, fn: (x: number) => [number, number]) => {
        ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let x = left; x <= w - right; x += 2) {
          const [dx, dy] = fn(x);
          if (x === left) ctx.moveTo(x + dx, cy + dy); else ctx.lineTo(x + dx, cy + dy);
        }
        ctx.stroke();
        ctx.lineWidth = 1; ctx.globalAlpha = 0.35;
        for (let x = left; x <= w - right; x += 12) {
          const [dx, dy] = fn(x);
          ctx.beginPath(); ctx.moveTo(x, cy); ctx.lineTo(x + dx, cy + dy); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      };
      if (p.current.showB) field('#5ee6ff', (x) => { const b = Math.sin(phaseAt(x)) * A * 0.75; return [b * zx, b * zy]; });
      field('#fbbf24', (x) => [0, -Math.sin(phaseAt(x)) * A]);
      ctx.font = '600 12px Inter Variable, sans-serif';
      ctx.fillStyle = '#fbbf24'; ctx.fillText('E (campo eléctrico)', left, 16);
      if (p.current.showB) { ctx.fillStyle = '#5ee6ff'; ctx.fillText('B (campo magnético)', left + 150, 16); }
      ctx.fillStyle = '#a3b1c4'; ctx.textAlign = 'right'; ctx.fillText('dirección de propagación · velocidad c', w - right, h - 8); ctx.textAlign = 'left';
    },
    { animate: true, height: 240 },
  );

  return (
    <div className="panel overflow-hidden">
      <div className="bg-bg/60"><canvas ref={ref} role="img" aria-label="Onda electromagnética con campos eléctrico y magnético perpendiculares" /></div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-sm text-fg-muted">
        <p className="max-w-2xl">No hay partículas moviéndose: lo que oscila son los campos. Un campo que cambia genera al otro, y así la onda se sostiene sola, incluso en el vacío.</p>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={showB} onChange={(e) => setShowB(e.target.checked)} className="accent-[var(--lab)]" /> Mostrar B
        </label>
      </div>
    </div>
  );
}
