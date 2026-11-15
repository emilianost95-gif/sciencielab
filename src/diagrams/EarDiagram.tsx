import { AnatomyCanvas, type DiagramMode, type Structure } from './Anatomy';

/** Espiral de la cóclea: ~2,6 vueltas, del extremo ancho (base) al estrecho (ápice). */
function cochleaSegments() {
  const cx = 478, cy = 222;
  const turns = 2.6;
  const N = 90;
  const pts: [number, number][] = [];
  for (let i = 0; i <= N; i++) {
    const th = (i / N) * turns * 2 * Math.PI;
    const r = 52 * (1 - (0.8 * i) / N);
    pts.push([cx + r * Math.cos(Math.PI + th), cy - r * Math.sin(Math.PI + th) * 0.9]);
  }
  const segs = [];
  for (let i = 0; i < N; i++) {
    const [x1, y1] = pts[i]!, [x2, y2] = pts[i + 1]!;
    segs.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e879a8" strokeLinecap="round" strokeWidth={14 - (9 * i) / N} />);
  }
  return { segs, start: pts[0]! };
}

const C = cochleaSegments();

export const EAR_STRUCTURES: Structure[] = [
  {
    id: 'hueso',
    name: 'Hueso temporal',
    description: 'Hueso del cráneo que aloja y protege el oído medio e interno.',
    label: { x: 600, y: 350, to: [600, 330] },
    context: true,
    shape: <path d="M150 30 H680 V370 H150 C175 300 175 100 150 30 Z" fill="#0e1622" stroke="#1d2a3b" />,
  },
  {
    id: 'pabellon',
    name: 'Pabellón auricular',
    description: 'La «oreja» visible. Su forma de embudo recoge las ondas sonoras del aire y las dirige hacia el conducto auditivo. También ayuda a saber de dónde viene un sonido.',
    label: { x: 70, y: 40, to: [80, 90] },
    shape: (
      <g>
        <path d="M165 72 C110 30 40 60 38 140 C36 200 70 225 72 262 C74 300 100 335 135 330 C160 326 165 300 158 280 C150 258 132 250 140 222 L160 210" fill="#d9a07f" stroke="#a8735a" strokeWidth={2} />
        <path d="M150 95 C110 70 70 95 72 145 C74 185 100 200 105 235" fill="none" stroke="#a8735a" strokeWidth={3} strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'conducto',
    name: 'Conducto auditivo',
    description: 'Tubo de unos 2,5 cm que lleva el sonido hasta el tímpano. Tiene pelos y cera (cerumen) que lo protegen de polvo e insectos.',
    label: { x: 225, y: 150, to: [225, 182] },
    shape: <path d="M150 182 C200 176 255 171 302 168 L306 216 C255 216 200 220 150 222 Z" fill="#1b2738" stroke="#3b4d66" strokeWidth={1.5} />,
  },
  {
    id: 'oido-medio',
    name: 'Cavidad del oído medio',
    description: 'Pequeña cámara con aire, detrás del tímpano, donde están los tres huesecillos.',
    label: { x: 395, y: 278, to: [372, 238] },
    context: true,
    shape: <path d="M306 140 L402 128 L408 252 L310 242 Z" fill="#132033" stroke="#2c3d55" />,
  },
  {
    id: 'trompa',
    name: 'Trompa de Eustaquio',
    description: 'Conecta el oído medio con la garganta e iguala la presión del aire a ambos lados del tímpano (por eso «se tapan» los oídos en un avión).',
    label: { x: 330, y: 362, to: [392, 330] },
    context: true,
    shape: <path d="M360 244 C368 285 380 315 400 360" fill="none" stroke="#3a4d68" strokeWidth={10} strokeLinecap="round" />,
  },
  {
    id: 'timpano',
    name: 'Tímpano',
    description: 'Membrana fina y tensa que separa el oído externo del medio. Las ondas sonoras la hacen vibrar al mismo ritmo (frecuencia) que el sonido.',
    label: { x: 268, y: 300, to: [308, 222] },
    shape: <path d="M302 158 Q316 192 308 226" fill="none" stroke="#7dd3fc" strokeWidth={4} strokeLinecap="round" />,
    hit: <path d="M302 158 Q316 192 308 226" fill="none" stroke="#000" strokeWidth={18} />,
  },
  {
    id: 'martillo',
    name: 'Martillo',
    description: 'Primer huesecillo. Su mango está pegado al tímpano y recibe su vibración.',
    label: { x: 318, y: 110, to: [330, 145] },
    shape: (
      <g fill="#f5e6c8" stroke="#bfa782" strokeWidth={1.5}>
        <path d="M310 196 L327 150" stroke="#f5e6c8" strokeWidth={6} strokeLinecap="round" />
        <circle cx={331} cy={145} r={9} />
      </g>
    ),
    hit: <circle cx={322} cy={165} r={20} />,
  },
  {
    id: 'yunque',
    name: 'Yunque',
    description: 'Huesecillo del medio. Une el martillo con el estribo y transmite la vibración como una palanca.',
    label: { x: 372, y: 104, to: [352, 148] },
    shape: (
      <g fill="#f5e6c8" stroke="#bfa782" strokeWidth={1.5}>
        <path d="M352 152 L363 186" stroke="#f5e6c8" strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={350} cy={149} rx={10} ry={8} />
      </g>
    ),
    hit: <circle cx={356} cy={165} r={18} />,
  },
  {
    id: 'estribo',
    name: 'Estribo',
    description: 'El hueso más pequeño del cuerpo (unos 3 mm). Empuja la ventana oval y pasa la vibración al líquido de la cóclea.',
    label: { x: 380, y: 222, to: [380, 194] },
    shape: (
      <g fill="none" stroke="#f5e6c8" strokeWidth={4} strokeLinecap="round">
        <path d="M363 188 L378 181 L394 182" />
        <path d="M363 190 L378 200 L394 199" />
        <path d="M396 176 L396 205" strokeWidth={5} />
      </g>
    ),
    hit: <rect x={358} y={172} width={44} height={36} />,
  },
  {
    id: 'canales',
    name: 'Canales semicirculares',
    description: 'Tres tubos curvos con líquido. No sirven para oír: detectan los movimientos de la cabeza y ayudan al equilibrio.',
    label: { x: 470, y: 50, to: [452, 82] },
    context: true,
    shape: (
      <g fill="none" stroke="#93a3b8" strokeWidth={7}>
        <ellipse cx={432} cy={100} rx={18} ry={30} />
        <ellipse cx={468} cy={118} rx={28} ry={13} />
        <ellipse cx={450} cy={136} rx={14} ry={20} transform="rotate(-30 450 136)" />
        <path d="M398 178 C405 150 430 140 448 150 C460 172 440 205 418 214 Z" fill="#93a3b8" />
      </g>
    ),
  },
  {
    id: 'coclea',
    name: 'Cóclea (caracol)',
    description: 'Tubo en espiral lleno de líquido. Adentro, miles de células ciliadas convierten la vibración en señales eléctricas. Cada zona responde a una frecuencia: la base a los agudos y el ápice (el centro) a los graves.',
    label: { x: 548, y: 300, to: [500, 250] },
    shape: <g>{C.segs}</g>,
    hit: <circle cx={478} cy={222} r={58} />,
  },
  {
    id: 'nervio',
    name: 'Nervio auditivo',
    description: 'Haz de fibras nerviosas que lleva las señales eléctricas de la cóclea al cerebro.',
    label: { x: 560, y: 160, to: [556, 196] },
    shape: <path d="M488 214 C525 205 565 198 612 182" fill="none" stroke="#fde047" strokeWidth={9} strokeLinecap="round" />,
    hit: <path d="M488 214 C525 205 565 198 612 182" fill="none" stroke="#000" strokeWidth={22} />,
  },
  {
    id: 'cerebro',
    name: 'Corteza auditiva',
    description: 'Zona del cerebro, en el lóbulo temporal, que interpreta las señales: reconoce si es una voz, música o un ruido, de dónde viene y qué significa.',
    label: { x: 628, y: 120, to: [636, 165] },
    shape: (
      <g>
        <path d="M612 182 C608 160 625 145 640 150 C655 140 675 152 672 170 C682 185 668 202 652 198 C640 210 618 202 612 182 Z" fill="#c4b5fd" stroke="#8b78d9" strokeWidth={2} />
        <path d="M625 172 C635 165 645 180 655 170 M630 188 C640 182 650 192 662 184" fill="none" stroke="#8b78d9" strokeWidth={2} />
      </g>
    ),
  },
];

export const EAR_PATH_ORDER = ['pabellon', 'conducto', 'timpano', 'martillo', 'yunque', 'estribo', 'coclea', 'nervio', 'cerebro'] as const;

export function EarDiagram({
  mode = 'explore', selected, highlighted, onSelect, showLabels = mode === 'explore', showTonotopy,
}: {
  mode?: DiagramMode; selected?: string | null; highlighted?: string | null; onSelect?: (id: string) => void; showLabels?: boolean; showTonotopy?: boolean;
}) {
  return (
    <AnatomyCanvas
      viewBox="0 0 690 380"
      title="Corte del oído humano: oído externo, medio e interno"
      structures={EAR_STRUCTURES}
      mode={mode}
      selected={selected}
      highlighted={highlighted}
      onSelect={onSelect}
      showLabels={showLabels}
      background={
        <g fontSize={11} fill="#6f819a" className="font-sans" fontWeight={600} letterSpacing={1.5}>
          <text x={150} y={20}>OÍDO EXTERNO</text>
          <text x={300} y={20}>MEDIO</text>
          <text x={420} y={20}>OÍDO INTERNO</text>
        </g>
      }
    >
      {showTonotopy && (
        <g fontSize={12} className="font-sans" pointerEvents="none">
          <text x={C.start[0] - 6} y={C.start[1] + 34} fill="#fda4af" textAnchor="middle">base: agudos</text>
          <text x={478} y={226} fill="#fda4af" textAnchor="middle" fontSize={10}>ápice:</text>
          <text x={478} y={238} fill="#fda4af" textAnchor="middle" fontSize={10}>graves</text>
        </g>
      )}
    </AnatomyCanvas>
  );
}
