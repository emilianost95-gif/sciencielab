import { useRef, useState } from 'react';
import { useCanvas } from '@/components/canvas';
import { Segmented } from '@/components/ui';

type Kind = 'transversal' | 'longitudinal';

/**
 * Partículas de un medio vibrando al paso de una onda.
 * Transversal: vibran perpendicular a la propagación. Longitudinal: en la misma dirección
 * (compresiones y rarefacciones). Con «vacío» no hay partículas y la onda mecánica no existe.
 */
export function MediumSim({ initial = 'transversal', allowVacuum = true }: { initial?: Kind; allowVacuum?: boolean }) {
  const [kind, setKind] = useState<Kind>(initial);
  const [vacuum, setVacuum] = useState(false);
  const p = useRef({ kind, vacuum });
  p.current = { kind, vacuum };

  const { ref } = useCanvas(
    (ctx, w, h, t) => {
      const { kind, vacuum } = p.current;
      ctx.clearRect(0, 0, w, h);
      const cols = Math.max(24, Math.floor(w / 18));
      const rows = kind === 'longitudinal' ? 7 : 1;
      const lam = w / 2.5;
      const f = 0.6;
      const A = kind === 'longitudinal' ? 7 : 34;
      const cy = h / 2;
      // Emisor a la izquierda
      const srcPhase = Math.sin(-2 * Math.PI * f * t);
      ctx.fillStyle = '#334155';
      if (kind === 'longitudinal') ctx.fillRect(4 + srcPhase * A, cy - 60, 8, 120);
      else ctx.fillRect(4, cy - 6 + srcPhase * -A, 14, 12);

      if (vacuum) {
        ctx.fillStyle = '#7d8ca1';
        ctx.font = '600 14px Inter Variable, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Vacío: no hay partículas que empujar, la onda mecánica no se propaga', w / 2, cy + 5);
        return;
      }
      const lab = getComputedStyle(ctx.canvas).getPropertyValue('--lab').trim() || '#a78bfa';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = 30 + (c / (cols - 1)) * (w - 50);
          const y0 = rows === 1 ? cy : cy - 54 + (r * 108) / (rows - 1);
          const phase = (2 * Math.PI * x0) / lam - 2 * Math.PI * f * t;
          const d = Math.sin(phase);
          const highlight = c === Math.floor(cols / 3) && r === Math.floor(rows / 2);
          const x = kind === 'longitudinal' ? x0 - A * d : x0;
          const y = kind === 'transversal' ? y0 - A * d : y0;
          ctx.fillStyle = highlight ? '#ff8a80' : lab;
          ctx.globalAlpha = highlight ? 1 : 0.85;
          ctx.beginPath(); ctx.arc(x, y, highlight ? 6 : 4, 0, Math.PI * 2); ctx.fill();
          if (highlight) {
            ctx.strokeStyle = 'rgba(255,138,128,0.5)';
            ctx.setLineDash([2, 3]);
            ctx.beginPath();
            if (kind === 'longitudinal') { ctx.moveTo(x0 - A, y0 + 12); ctx.lineTo(x0 + A, y0 + 12); }
            else { ctx.moveTo(x0 + 12, y0 - A); ctx.lineTo(x0 + 12, y0 + A); }
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }
      ctx.globalAlpha = 1;
      // Flecha de propagación
      ctx.strokeStyle = '#e8eef6'; ctx.fillStyle = '#e8eef6'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(w - 150, 18); ctx.lineTo(w - 24, 18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w - 24, 18); ctx.lineTo(w - 32, 13); ctx.lineTo(w - 32, 23); ctx.fill();
      ctx.font = '11px Inter Variable, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText('propagación de la energía', w - 156, 22);
      if (kind === 'longitudinal') {
        // Desplazamiento s = −A·sin φ ⇒ densidad ∝ 1/(1 − A·k·cos φ): máxima en φ = 2πn (compresión), mínima en φ = π (rarefacción).
        ctx.font = '600 11px Inter Variable, sans-serif'; ctx.textAlign = 'center';
        for (let n = -2; n < 6; n++) {
          const xc = ((2 * Math.PI * n + 2 * Math.PI * f * t) * lam) / (2 * Math.PI);
          const xr = xc + lam / 2;
          if (xc > 30 && xc < w - 20) { ctx.fillStyle = '#fbbf24'; ctx.fillText('compresión', xc, h - 10); }
          if (xr > 30 && xr < w - 20) { ctx.fillStyle = '#7d8ca1'; ctx.fillText('rarefacción', xr, h - 10); }
        }
      }
    },
    { animate: true, height: 200 },
  );

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <Segmented label="Tipo de onda mecánica" value={kind} onChange={setKind} options={[{ value: 'transversal', label: 'Transversal (cuerda)' }, { value: 'longitudinal', label: 'Longitudinal (sonido)' }]} />
        {allowVacuum && (
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" checked={vacuum} onChange={(e) => setVacuum(e.target.checked)} className="accent-[var(--lab)]" />
            Quitar el medio (vacío)
          </label>
        )}
      </div>
      <div className="bg-bg/60"><canvas ref={ref} role="img" aria-label={`Partículas de un medio con una onda ${kind}`} /></div>
      <p className="border-t border-line px-4 py-3 text-sm text-fg-muted">
        {kind === 'transversal'
          ? 'Cada partícula sube y baja (perpendicular) mientras la onda avanza hacia la derecha. La partícula roja nunca viaja con la onda.'
          : 'Cada partícula va y viene en la misma dirección en que avanza la onda. Se forman zonas apretadas (compresiones) y zonas separadas (rarefacciones): así viaja el sonido.'}
      </p>
    </div>
  );
}
