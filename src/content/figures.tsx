/** Figuras estáticas, dibujadas con las mismas ecuaciones que los simuladores. */

function sinePath(x0: number, x1: number, cy: number, A: number, lambdaPx: number, phase = 0) {
  let d = '';
  for (let x = x0; x <= x1; x += 2) d += `${x === x0 ? 'M' : 'L'}${x} ${cy - A * Math.sin((2 * Math.PI * (x - x0)) / lambdaPx + phase)}`;
  return d;
}

/** Partes de una onda: cresta, valle, amplitud, longitud de onda y posición de equilibrio. */
export function WaveAnatomyFigure() {
  const x0 = 50, x1 = 650, cy = 130, A = 70, L = 240;
  const crest1 = x0 + L / 4, crest2 = crest1 + L, trough = x0 + (3 * L) / 4;
  return (
    <svg viewBox="0 0 700 260" className="h-auto w-full rounded-2xl border border-line bg-bg/60" role="img" aria-label="Diagrama de una onda con cresta, valle, amplitud y longitud de onda">
      <line x1={x0} x2={x1} y1={cy} y2={cy} stroke="#3b4d66" strokeDasharray="5 5" />
      <text x={x1} y={cy - 8} textAnchor="end" fontSize={12} fill="#7d8ca1">posición de equilibrio (reposo)</text>
      <path d={sinePath(x0, x1, cy, A, L)} fill="none" stroke="var(--lab)" strokeWidth={3.5} />
      {/* Cresta y valle */}
      <circle cx={crest1} cy={cy - A} r={6} fill="#fbbf24" />
      <text x={crest1} y={cy - A - 14} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fbbf24">cresta</text>
      <circle cx={trough} cy={cy + A} r={6} fill="#a78bfa" />
      <text x={trough} y={cy + A + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill="#a78bfa">valle</text>
      {/* Amplitud */}
      <line x1={crest1 - 30} x2={crest1 - 30} y1={cy} y2={cy - A} stroke="#4ade80" strokeWidth={2} />
      <path d={`M${crest1 - 35} ${cy - A + 7} L${crest1 - 30} ${cy - A} L${crest1 - 25} ${cy - A + 7}`} fill="none" stroke="#4ade80" strokeWidth={2} />
      <text x={crest1 - 38} y={cy - A / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill="#4ade80">amplitud A</text>
      {/* Longitud de onda */}
      <line x1={crest1} x2={crest1} y1={cy - A - 30} y2={cy - A - 50} stroke="#fbbf24" />
      <line x1={crest2} x2={crest2} y1={cy - A + 4} y2={cy - A - 50} stroke="#fbbf24" strokeDasharray="3 3" />
      <line x1={crest1} x2={crest2} y1={cy - A - 42} y2={cy - A - 42} stroke="#fbbf24" strokeWidth={2} />
      <text x={(crest1 + crest2) / 2} y={cy - A - 48} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fbbf24">longitud de onda λ (de cresta a cresta)</text>
      <line x1={trough} x2={trough + L} y1={cy + A + 40} y2={cy + A + 40} stroke="#a78bfa" strokeWidth={1.5} strokeDasharray="4 3" />
      <text x={trough + L / 2} y={cy + A + 56} textAnchor="middle" fontSize={12} fill="#a78bfa">también de valle a valle: la misma λ</text>
      <path d={`M${x1 - 70} 236 L${x1 - 10} 236`} stroke="#e8eef6" strokeWidth={1.5} />
      <path d={`M${x1 - 10} 236 l-7 -4 v8 z`} fill="#e8eef6" />
      <text x={x1 - 76} y={240} textAnchor="end" fontSize={12} fill="#a3b1c4">la onda avanza</text>
    </svg>
  );
}

/** Movimiento de un solo punto en el tiempo: período T. */
export function PeriodFigure() {
  const x0 = 60, x1 = 650, cy = 90, A = 55, Tpx = 196;
  return (
    <svg viewBox="0 0 700 200" className="h-auto w-full rounded-2xl border border-line bg-bg/60" role="img" aria-label="Gráfico de la posición de un punto en función del tiempo, mostrando el período">
      <line x1={x0} x2={x1} y1={cy} y2={cy} stroke="#3b4d66" />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <line x1={x0 + k * Tpx} x2={x0 + k * Tpx} y1={cy + 4} y2={cy - 4 + 80} stroke="#1f2b3c" />
          <text x={x0 + k * Tpx} y={185} textAnchor="middle" fontSize={12} fill="#7d8ca1">{k === 0 ? '0' : `${k}T`}</text>
        </g>
      ))}
      <path d={sinePath(x0, x1, cy, A, Tpx)} fill="none" stroke="#ff8a80" strokeWidth={3} />
      <line x1={x0 + Tpx / 4} x2={x0 + Tpx / 4 + Tpx} y1={cy - A - 12} y2={cy - A - 12} stroke="#e8eef6" strokeWidth={1.5} />
      <text x={x0 + Tpx / 4 + Tpx / 2} y={cy - A - 18} textAnchor="middle" fontSize={13} fontWeight={700} fill="#e8eef6">período T: una oscilación completa</text>
      <text x={x1} y={160} textAnchor="end" fontSize={12} fill="#a3b1c4">tiempo (s) →</text>
      <text x={14} y={28} fontSize={12} fill="#a3b1c4">altura del punto</text>
    </svg>
  );
}

/** Mismo medio (misma v): al duplicar la frecuencia, la longitud de onda se reduce a la mitad. */
export function FrequencyCompareFigure() {
  const x0 = 40, x1 = 660;
  return (
    <svg viewBox="0 0 700 230" className="h-auto w-full rounded-2xl border border-line bg-bg/60" role="img" aria-label="Dos ondas: la de mayor frecuencia tiene menor longitud de onda">
      <text x={x0} y={22} fontSize={13} fontWeight={700} fill="#5ee6ff">f = 1 Hz → λ = 2 m</text>
      <path d={sinePath(x0, x1, 65, 32, 310)} fill="none" stroke="#5ee6ff" strokeWidth={3} />
      <text x={x0} y={132} fontSize={13} fontWeight={700} fill="#fbbf24">f = 2 Hz → λ = 1 m</text>
      <path d={sinePath(x0, x1, 175, 32, 155)} fill="none" stroke="#fbbf24" strokeWidth={3} />
      <text x={x1} y={222} textAnchor="end" fontSize={12} fill="#a3b1c4">las dos en la misma cuerda: v = 2 m/s</text>
    </svg>
  );
}
