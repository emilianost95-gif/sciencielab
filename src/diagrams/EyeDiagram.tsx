import { AnatomyCanvas, type DiagramMode, type Structure } from './Anatomy';

const CX = 390, CY = 190, R = 140;

/** Punto sobre la circunferencia del globo ocular (ángulo en grados, 0 = derecha). */
const onEye = (deg: number, r = R) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)] as const;
const arc = (from: number, to: number, r: number) => {
  const [x1, y1] = onEye(from, r), [x2, y2] = onEye(to, r);
  return `M${x1} ${y1} A${r} ${r} 0 ${Math.abs(to - from) > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};

/** Cristalino: más grueso cuando el ojo acomoda para ver de cerca (0 = relajado, 1 = máximo). */
export function lensShape(accommodation: number) {
  const rx = 16 + 8 * accommodation;
  return <ellipse cx={278} cy={CY} rx={rx} ry={46 - 3 * accommodation} fill="#bfe3ff" fillOpacity={0.55} stroke="#93c5fd" strokeWidth={2} />;
}

export function eyeStructures(pupilMm = 4, accommodation = 0): Structure[] {
  const half = 6 + pupilMm * 3.2; // apertura en px
  const blindSpot = onEye(12, R - 8);
  const fovea = onEye(0, R - 8);
  return [
    {
      id: 'esclerotica',
      name: 'Esclerótica',
      description: 'La capa blanca y resistente que envuelve el ojo y le da forma.',
      label: { x: 470, y: 30, to: [470, 66] },
      context: true,
      shape: <path d={arc(-150, 150, R)} fill="#0f1a28" stroke="#d6dde8" strokeWidth={6} />,
    },
    {
      id: 'vitreo',
      name: 'Humor vítreo',
      description: 'Gel transparente que llena el ojo y mantiene su forma redonda. La luz lo atraviesa hasta la retina.',
      label: { x: 400, y: 300, to: [400, 270] },
      context: true,
      shape: <circle cx={CX + 10} cy={CY} r={2} fill="none" />,
    },
    {
      id: 'retina',
      name: 'Retina',
      description: 'Capa del fondo del ojo con millones de células sensibles a la luz (conos y bastones). Es como el sensor de una cámara: ahí se forma la imagen, invertida.',
      label: { x: 600, y: 120, to: [onEye(-30, R - 8)[0], onEye(-30, R - 8)[1]], anchor: 'start' },
      shape: <path d={arc(-70, 70, R - 8)} fill="none" stroke="#f87171" strokeWidth={6} strokeLinecap="round" />,
      hit: <path d={arc(-70, 6, R - 8)} fill="none" stroke="#000" strokeWidth={20} />,
    },
    {
      id: 'fovea',
      name: 'Fóvea',
      description: 'Pequeña zona central de la retina con muchísimos conos y casi ningún bastón: es donde vemos con más detalle y color.',
      label: { x: 600, y: 196, to: [fovea[0], fovea[1]], anchor: 'start' },
      context: true,
      shape: <circle cx={fovea[0]} cy={fovea[1]} r={5} fill="#fca5a5" />,
    },
    {
      id: 'punto-ciego',
      name: 'Punto ciego',
      description: 'Lugar donde el nervio óptico sale del ojo. Ahí no hay conos ni bastones, así que no se detecta luz. El cerebro «rellena» ese hueco y no lo notamos.',
      label: { x: 545, y: 300, to: [blindSpot[0], blindSpot[1]], anchor: 'start' },
      shape: <circle cx={blindSpot[0]} cy={blindSpot[1]} r={8} fill="#0f1a28" stroke="#fbbf24" strokeWidth={3} />,
      hit: <circle cx={blindSpot[0]} cy={blindSpot[1]} r={16} />,
    },
    {
      id: 'nervio-optico',
      name: 'Nervio óptico',
      description: 'Cable de más de un millón de fibras nerviosas que lleva las señales de la retina al cerebro.',
      label: { x: 640, y: 345, to: [632, 266] },
      shape: <path d={`M${blindSpot[0]} ${blindSpot[1]} C ${blindSpot[0] + 40} ${blindSpot[1] + 10}, 600 260, 660 268`} fill="none" stroke="#fde047" strokeWidth={14} strokeLinecap="round" />,
    },
    {
      id: 'cornea',
      name: 'Córnea',
      description: 'Ventana transparente y curva en el frente del ojo. Es la que más desvía (refracta) la luz: hace cerca de 2/3 del enfoque.',
      label: { x: 160, y: 168, to: [234, 172] },
      shape: <path d={`M${onEye(-150)[0]} ${onEye(-150)[1]} Q 196 ${CY} ${onEye(150)[0]} ${onEye(150)[1]}`} fill="#7dd3fc" fillOpacity={0.12} stroke="#7dd3fc" strokeWidth={4} />,
      hit: <path d={`M${onEye(-150)[0]} ${onEye(-150)[1]} Q 196 ${CY} ${onEye(150)[0]} ${onEye(150)[1]}`} fill="none" stroke="#000" strokeWidth={20} />,
    },
    {
      id: 'iris',
      name: 'Iris',
      description: 'Músculo con color (marrón, verde, azul…) que rodea la pupila. Se contrae o se relaja para regular cuánta luz entra.',
      label: { x: 262, y: 328, to: [262, CY + half + 18] },
      shape: (
        <g fill="#34a37a" stroke="#1f7a58" strokeWidth={1.5}>
          <rect x={256} y={CY - 72} width={9} height={72 - half} rx={3} />
          <rect x={256} y={CY + half} width={9} height={72 - half} rx={3} />
        </g>
      ),
      hit: <g><rect x={248} y={CY - 76} width={24} height={76 - half} /><rect x={248} y={CY + half} width={24} height={76 - half} /></g>,
    },
    {
      id: 'pupila',
      name: 'Pupila',
      description: 'El agujero negro en el centro del iris. No es una estructura: es una abertura por donde entra la luz. Se achica con mucha luz y se agranda en la oscuridad.',
      label: { x: 150, y: 330, to: [258, CY + 6] },
      shape: <rect x={256} y={CY - half} width={9} height={half * 2} fill="#000" stroke="#475569" strokeDasharray="3 3" />,
      hit: <rect x={248} y={CY - half} width={24} height={half * 2} />,
    },
    {
      id: 'cristalino',
      name: 'Cristalino',
      description: 'Lente transparente y flexible detrás del iris. Cambia de forma (acomodación) para enfocar objetos cercanos o lejanos.',
      label: { x: 300, y: 80, to: [282, 146] },
      shape: lensShape(accommodation),
    },
    {
      id: 'conos',
      name: 'Conos',
      description: 'Células de la retina que funcionan con buena luz. Hay tres tipos (sensibles a rojo, verde y azul) y gracias a ellos vemos colores y detalles. Unos 6 millones.',
      label: { x: 92, y: 110, to: [92, 94] },
      shape: (
        <g>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${74 + i * 18} 92 L${80 + i * 18} 50 L${86 + i * 18} 92 Z`} fill={['#f87171', '#4ade80', '#60a5fa'][i]} />
          ))}
        </g>
      ),
      hit: <rect x={66} y={44} width={58} height={52} />,
    },
    {
      id: 'bastones',
      name: 'Bastones',
      description: 'Células de la retina muy sensibles: funcionan con poca luz pero no distinguen colores (por eso de noche vemos en grises). Unos 120 millones, sobre todo fuera de la fóvea.',
      label: { x: 170, y: 110, to: [170, 94] },
      shape: (
        <g fill="#cbd5e1">
          {[0, 1, 2, 3].map((i) => <rect key={i} x={146 + i * 13} y={42} width={7} height={52} rx={3.5} />)}
        </g>
      ),
      hit: <rect x={140} y={38} width={60} height={60} />,
    },
  ];
}

export function EyeDiagram({
  mode = 'explore', selected, highlighted, onSelect, showLabels = mode === 'explore', pupilMm = 4, accommodation = 0, showLight = true,
}: {
  mode?: DiagramMode; selected?: string | null; highlighted?: string | null; onSelect?: (id: string) => void;
  showLabels?: boolean; pupilMm?: number; accommodation?: number; showLight?: boolean;
}) {
  const half = 6 + pupilMm * 3.2;
  const [fx, fy] = onEye(0, R - 8);
  return (
    <AnatomyCanvas
      viewBox="0 0 700 360"
      title="Corte del ojo humano visto de costado"
      structures={eyeStructures(pupilMm, accommodation)}
      mode={mode}
      selected={selected}
      highlighted={highlighted}
      onSelect={onSelect}
      showLabels={showLabels}
      background={
        <g>
          <rect x={40} y={14} width={180} height={104} rx={12} fill="#0c121b" stroke="#2e3e55" />
          <text x={130} y={32} textAnchor="middle" fontSize={10} fill="#7d8ca1" className="font-sans" fontWeight={600} letterSpacing={1}>RETINA AMPLIADA</text>
        </g>
      }
    >
      {showLight && (
        <g pointerEvents="none" opacity={0.7}>
          {[-1, 0, 1].map((k) => {
            const y = CY + k * half * 0.75;
            return <path key={k} d={`M20 ${y} L232 ${y} L278 ${y + (CY - y) * 0.15} L${fx} ${fy}`} fill="none" stroke="#fde68a" strokeWidth={1.5} strokeDasharray="5 5" />;
          })}
          <text x={22} y={CY + half + 22} fontSize={11} fill="#fde68a" className="font-sans">luz →</text>
        </g>
      )}
    </AnatomyCanvas>
  );
}
