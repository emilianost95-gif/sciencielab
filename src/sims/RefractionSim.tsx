import { useState } from 'react';
import { Slider, Stat } from '@/components/ui';
import { formatNumber, lightSpeedInMedium, refractionAngle, REFRACTIVE_INDEX } from '@/lib/physics';

type Medium = keyof typeof REFRACTIVE_INDEX;
const NAMES: Record<Medium, string> = { aire: 'Aire', agua: 'Agua', vidrio: 'Vidrio', cornea: 'Córnea', diamante: 'Diamante' };
const FILL: Record<Medium, string> = { aire: '#0b1220', agua: '#0c2a44', vidrio: '#16304a', cornea: '#173a4a', diamante: '#1f3550' };

const W = 600, H = 340, CX = 300, CY = 170, Lr = 160;
const rad = (d: number) => (d * Math.PI) / 180;

/** Reflexión y refracción de un rayo de luz en la superficie entre dos medios (ley de Snell). */
export function RefractionSim() {
  const [top, setTop] = useState<Medium>('aire');
  const [bottom, setBottom] = useState<Medium>('agua');
  const [angle, setAngle] = useState(40);
  const n1 = REFRACTIVE_INDEX[top], n2 = REFRACTIVE_INDEX[bottom];
  const refr = refractionAngle(n1, n2, angle);
  const total = refr === null;
  const critical = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null;

  const inStart = [CX - Lr * Math.sin(rad(angle)), CY - Lr * Math.cos(rad(angle))];
  const reflEnd = [CX + Lr * Math.sin(rad(angle)), CY - Lr * Math.cos(rad(angle))];
  const refrEnd = refr !== null ? [CX + Lr * Math.sin(rad(refr)), CY + Lr * Math.cos(rad(refr))] : null;

  const select = (value: Medium, set: (m: Medium) => void, label: string) => (
    <label className="flex items-center justify-between gap-2 text-sm text-fg-muted">
      {label}
      <select value={value} onChange={(e) => set(e.target.value as Medium)} className="h-9 rounded-lg border border-line-strong bg-surface-2 px-2 text-fg">
        {(Object.keys(REFRACTIVE_INDEX) as Medium[]).map((m) => <option key={m} value={m}>{NAMES[m]} (n = {REFRACTIVE_INDEX[m]})</option>)}
      </select>
    </label>
  );

  return (
    <div className="panel overflow-hidden">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Rayo de luz pasando de ${NAMES[top]} a ${NAMES[bottom]}`}>
        <rect x={0} y={0} width={W} height={CY} fill={FILL[top]} />
        <rect x={0} y={CY} width={W} height={H - CY} fill={FILL[bottom]} />
        <line x1={0} x2={W} y1={CY} y2={CY} stroke="#5b6b82" strokeWidth={1.5} />
        <line x1={CX} x2={CX} y1={10} y2={H - 10} stroke="#7d8ca1" strokeDasharray="5 5" />
        <text x={CX + 6} y={22} fontSize={11} fill="#7d8ca1">normal</text>
        <text x={14} y={24} fontSize={13} fontWeight={600} fill="#c9d4e3">{NAMES[top]} · n₁ = {n1}</text>
        <text x={14} y={H - 14} fontSize={13} fontWeight={600} fill="#c9d4e3">{NAMES[bottom]} · n₂ = {n2}</text>
        {/* Incidente */}
        <line x1={inStart[0]} y1={inStart[1]} x2={CX} y2={CY} stroke="#fde047" strokeWidth={3.5} />
        <circle cx={inStart[0]} cy={inStart[1]} r={5} fill="#fde047" />
        {/* Reflejado: más intenso cuando hay reflexión total */}
        <line x1={CX} y1={CY} x2={reflEnd[0]} y2={reflEnd[1]} stroke="#fde047" strokeWidth={total ? 3.5 : 1.8} opacity={total ? 1 : 0.45} />
        {refrEnd && <line x1={CX} y1={CY} x2={refrEnd[0]} y2={refrEnd[1]} stroke="#a3e635" strokeWidth={3.5} />}
        {/* Arcos de ángulo */}
        <path d={`M${CX} ${CY - 50} A50 50 0 0 0 ${CX - 50 * Math.sin(rad(angle))} ${CY - 50 * Math.cos(rad(angle))}`} fill="none" stroke="#fde047" />
        <text x={CX - 30 * Math.sin(rad(angle / 2)) - 18} y={CY - 62} fontSize={12} fill="#fde047">θ₁ = {angle}°</text>
        {refr !== null && (
          <>
            <path d={`M${CX} ${CY + 50} A50 50 0 0 0 ${CX + 50 * Math.sin(rad(refr))} ${CY + 50 * Math.cos(rad(refr))}`} fill="none" stroke="#a3e635" />
            <text x={CX + 12} y={CY + 72} fontSize={12} fill="#a3e635">θ₂ = {formatNumber(refr)}°</text>
          </>
        )}
        <text x={CX + 50} y={CY - 52} fontSize={11} fill="#fde047" opacity={0.8}>reflejado ({angle}°)</text>
        {total && <text x={W / 2} y={CY + 60} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fbbf24">Reflexión total interna: la luz no sale</text>}
      </svg>
      <div className="grid gap-4 border-t border-line p-4 md:grid-cols-3">
        <Slider label="Ángulo de incidencia (θ₁)" value={angle} min={0} max={89} step={1} onChange={setAngle} display={`${angle}°`} hint="Se mide desde la normal (la línea perpendicular a la superficie)." />
        {select(top, setTop, 'Medio de arriba')}
        {select(bottom, setBottom, 'Medio de abajo')}
      </div>
      <div className="grid grid-cols-2 gap-2 border-t border-line p-4 sm:grid-cols-4">
        <Stat label={`v en ${NAMES[top].toLowerCase()}`} value={`${formatNumber(lightSpeedInMedium(n1) / 1000, 3)} km/s`} />
        <Stat label={`v en ${NAMES[bottom].toLowerCase()}`} value={`${formatNumber(lightSpeedInMedium(n2) / 1000, 3)} km/s`} />
        <Stat label="Ángulo refractado" value={refr === null ? '—' : `${formatNumber(refr)}°`} />
        <Stat label="Ángulo crítico" value={critical === null ? 'no existe' : `${formatNumber(critical)}°`} sub={critical === null ? 'solo si n₁ > n₂' : undefined} />
      </div>
      <p className="border-t border-line px-4 py-3 text-sm text-fg-muted">
        Ley de Snell: n₁ · sen θ₁ = n₂ · sen θ₂. Al pasar a un medio donde la luz va más lenta (n mayor), el rayo se acerca a la normal.
        La reflexión siempre cumple: ángulo reflejado = ángulo de incidencia. Así funciona la fibra óptica (reflexión total).
      </p>
    </div>
  );
}
