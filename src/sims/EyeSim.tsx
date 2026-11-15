import { useState } from 'react';
import { Segmented, Slider, Stat, cx } from '@/components/ui';
import { EYE_LENGTHS, blurDiameter, formatNumber, imageDistance, powerToFocus, pupilDiameterMm, type EyeLength } from '@/lib/physics';

const AGE_ACCOMMODATION: Record<string, { label: string; D: number }> = {
  '20': { label: '20 años', D: 10 },
  '30': { label: '30 años', D: 8 },
  '40': { label: '40 años', D: 5.5 },
  '50': { label: '50 años', D: 2.5 },
  '60': { label: '60 años', D: 1 },
};

// Geometría del dibujo (SVG): x en mm × SX desde la lente, y en mm × SY (escala vertical ampliada).
const LENS_X = 250, AXIS_Y = 170, SX = 16, SY = 11;
const EYE_LEFT = LENS_X - 62, EYE_RY = 140, CORNEA_H = 70;
const THETA = 0.07; // rad: ángulo con que se ve la punta del objeto (para el rayo que pasa por el centro)

/**
 * Simulador del ojo con el modelo de ojo reducido (una lente equivalente).
 * Trazado paraxial: un rayo que llega a la altura y con pendiente u sale con u' = u − P·y.
 */
export function EyeSim() {
  const [distance, setDistance] = useState(0.5); // m
  const [far, setFar] = useState(false);
  const [eye, setEye] = useState<EyeLength>('normal');
  const [age, setAge] = useState('20');
  const [auto, setAuto] = useState(true);
  const [manualAcc, setManualAcc] = useState(0);
  const [light, setLight] = useState(0.5);

  const retina = EYE_LENGTHS[eye].retina; // m
  const relaxed = 1 / 0.017; // potencia relajada del ojo modelo (D)
  const maxAcc = AGE_ACCOMMODATION[age]!.D;
  const dObj = far ? Infinity : distance;
  const needed = powerToFocus(dObj, retina) - relaxed; // acomodación necesaria (D)
  const acc = auto ? Math.min(maxAcc, Math.max(0, needed)) : Math.min(manualAcc, maxAcc);
  const P = relaxed + acc;
  const di = imageDistance(P, dObj); // m
  const pupil = pupilDiameterMm(light); // mm
  const blur = blurDiameter(pupil / 1000, di, retina) * 1000; // mm
  const nearPoint = 1 / (relaxed + maxAcc - 1 / retina); // m (para el ojo elegido)
  const quality = blur < 0.01 ? 'nítida' : blur < 0.06 ? 'algo borrosa' : 'borrosa';

  // Rayos desde la punta del objeto, entrando por distintos puntos de la pupila.
  const yObj = Number.isFinite(dObj) ? THETA * dObj : 0; // m
  const ys = [-0.5, -0.25, 0, 0.25, 0.5].map((k) => (k * pupil) / 1000);
  const rays = ys.map((y) => {
    const u = Number.isFinite(dObj) ? (y - yObj) / dObj : -THETA;
    const u2 = u - P * y;
    return { y, yR: y + u2 * retina, u2 };
  });
  const toX = (m: number) => LENS_X + m * 1000 * SX;
  const toY = (m: number) => AXIS_Y - m * 1000 * SY;
  const retX = toX(retina);
  const lensRx = 7 + acc * 1.4;
  const eyeCx = (EYE_LEFT + retX) / 2, eyeRx = (retX - EYE_LEFT) / 2;
  const onEyeX = (dy: number) => eyeCx + eyeRx * Math.sqrt(1 - (dy / EYE_RY) ** 2);
  const corneaX = 2 * eyeCx - onEyeX(CORNEA_H); // borde de la córnea sobre el frente del globo
  const corneaCtrl = 2 * (EYE_LEFT - 8) - corneaX; // abombada unos píxeles hacia afuera
  const retinaPath = `M${onEyeX(-118)} ${AXIS_Y - 118} A ${eyeRx} ${EYE_RY} 0 0 1 ${onEyeX(118)} ${AXIS_Y + 118}`;
  const imgSpread = rays.map((r) => r.yR);
  const imgTop = Math.max(...imgSpread), imgBot = Math.min(...imgSpread);
  const behind = Number.isFinite(di) && di > retina;
  const blurPx = Math.min(10, blur * 60);

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
        <Segmented label="Tipo de ojo" value={eye} onChange={setEye} options={(Object.keys(EYE_LENGTHS) as EyeLength[]).map((k) => ({ value: k, label: EYE_LENGTHS[k].label.split(' (')[0]! }))} />
      </div>

      <svg viewBox="0 0 720 340" className="h-auto w-full bg-bg/60" role="img" aria-label={`Rayos de luz entrando al ojo; la imagen en la retina está ${quality}`}>
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#e8eef6" /></marker>
        </defs>
        {/* Objeto (no a escala) */}
        <line x1={40} y1={AXIS_Y} x2={40} y2={AXIS_Y - 60} stroke="#e8eef6" strokeWidth={3} markerEnd="url(#arrowhead)" />
        <text x={40} y={AXIS_Y + 22} textAnchor="middle" fontSize={12} fill="#a3b1c4">objeto</text>
        <text x={40} y={AXIS_Y + 38} textAnchor="middle" fontSize={11} fill="#7d8ca1">{far ? 'muy lejos (∞)' : `a ${formatNumber(distance * 100)} cm`}</text>
        <text x={120} y={24} textAnchor="middle" fontSize={10} fill="#7d8ca1">lado del objeto: no a escala</text>
        <line x1={0} y1={AXIS_Y} x2={720} y2={AXIS_Y} stroke="#2e3e55" strokeDasharray="4 4" />

        {/* Globo ocular (escala horizontal real, vertical ampliada): la retina es la pared trasera */}
        <ellipse cx={eyeCx} cy={AXIS_Y} rx={eyeRx} ry={EYE_RY} fill="#0f1a28" stroke="#d6dde8" strokeWidth={3} />
        <path d={`M${corneaX} ${AXIS_Y - CORNEA_H} Q ${corneaCtrl} ${AXIS_Y} ${corneaX} ${AXIS_Y + CORNEA_H}`} fill="#0f1a28" stroke="#7dd3fc" strokeWidth={3} />
        <text x={EYE_LEFT - 30} y={AXIS_Y - CORNEA_H - 10} fontSize={11} fill="#7dd3fc">córnea</text>
        {/* Iris y pupila */}
        <rect x={LENS_X - 18} y={AXIS_Y - 64} width={7} height={64 - (pupil / 2) * SY} fill="#34a37a" rx={2} />
        <rect x={LENS_X - 18} y={AXIS_Y + (pupil / 2) * SY} width={7} height={64 - (pupil / 2) * SY} fill="#34a37a" rx={2} />
        <text x={LENS_X - 14} y={AXIS_Y + 82} fontSize={11} fill="#4ade80" textAnchor="middle">iris</text>
        {/* Cristalino */}
        <ellipse cx={LENS_X} cy={AXIS_Y} rx={lensRx} ry={60} fill="#bfe3ff" fillOpacity={0.35} stroke="#93c5fd" strokeWidth={2} />
        <text x={LENS_X + 14} y={AXIS_Y - 68} fontSize={11} fill="#93c5fd">cristalino</text>
        {/* Retina: arco de la pared trasera del globo */}
        <path d={retinaPath} fill="none" stroke="#f87171" strokeWidth={5} strokeLinecap="round" />
        <text x={retX + 6} y={AXIS_Y - 128} fontSize={11} fill="#f87171">retina</text>
        <path d={`M${retX - 4} ${AXIS_Y + 30} C ${retX + 40} ${AXIS_Y + 40}, ${retX + 80} ${AXIS_Y + 60}, 715 ${AXIS_Y + 70}`} fill="none" stroke="#fde047" strokeWidth={10} strokeLinecap="round" />
        <text x={retX + 40} y={AXIS_Y + 92} fontSize={11} fill="#fde047">nervio óptico</text>

        {/* Rayos: del objeto a la lente (esquemático) y de la lente a la retina (calculado) */}
        {rays.map((r, i) => (
          <g key={i} stroke="#fde68a" strokeWidth={1.4} fill="none" opacity={0.9}>
            <line x1={40} y1={AXIS_Y - 60} x2={LENS_X} y2={toY(r.y)} />
            <line x1={LENS_X} y1={toY(r.y)} x2={retX} y2={toY(r.yR)} />
            {behind && <line x1={retX} y1={toY(r.yR)} x2={toX(di)} y2={toY(r.y + r.u2 * di)} strokeDasharray="4 4" opacity={0.5} />}
          </g>
        ))}
        {Number.isFinite(di) && di < 0.03 && (
          <circle cx={toX(di)} cy={toY(rays[2]!.y + rays[2]!.u2 * di)} r={3.5} fill="#fde68a">
            <title>Punto donde se cruzan los rayos (imagen)</title>
          </circle>
        )}
        {/* Mancha sobre la retina */}
        <line x1={retX - 2} y1={toY(imgTop)} x2={retX - 2} y2={toY(imgBot)} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.9} />
        <text x={retX - 10} y={toY((imgTop + imgBot) / 2) + 26} textAnchor="end" fontSize={11} fill="#e8eef6">imagen invertida</text>
        <text x={(LENS_X + retX) / 2} y={332} textAnchor="middle" fontSize={10} fill="#7d8ca1">lente → retina: {formatNumber(retina * 1000)} mm (horizontal a escala, vertical ampliada)</text>
      </svg>

      <div className="grid gap-x-6 gap-y-4 border-t border-line p-4 md:grid-cols-2">
        <div className="space-y-4">
          <Slider label="Distancia del objeto" value={distance} min={0.05} max={20} log disabled={far} onChange={setDistance} display={far ? '∞' : distance < 1 ? `${formatNumber(distance * 100)} cm` : `${formatNumber(distance)} m`} />
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" checked={far} onChange={(e) => setFar(e.target.checked)} className="accent-[var(--lab)]" /> Objeto muy lejano (estrellas, horizonte)
          </label>
          <Slider label="Luz del ambiente" value={light} min={0} max={1} step={0.05} onChange={setLight} display={light < 0.2 ? 'Oscuridad' : light < 0.7 ? 'Interior' : 'Pleno sol'} hint={`Pupila: ${formatNumber(pupil)} mm. ${light < 0.2 ? 'Predominan los bastones: vemos en grises.' : 'Trabajan los conos: vemos colores y detalle.'}`} />
        </div>
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm text-fg-muted">Edad (la capacidad de acomodar baja con los años: presbicia)</p>
            <Segmented label="Edad" value={age} onChange={setAge} options={Object.entries(AGE_ACCOMMODATION).map(([v, a]) => ({ value: v, label: a.label }))} />
          </div>
          <Segmented label="Modo de enfoque" value={auto ? 'auto' : 'manual'} onChange={(v) => setAuto(v === 'auto')} options={[{ value: 'auto', label: 'El ojo enfoca solo' }, { value: 'manual', label: 'Enfoco yo' }]} />
          {!auto && <Slider label="Acomodación del cristalino" value={manualAcc} min={0} max={maxAcc} step={0.1} onChange={setManualAcc} display={`+${formatNumber(manualAcc, 2)} D`} hint="Más dioptrías = cristalino más curvo = enfoca más cerca." />}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-line p-4 sm:grid-cols-4">
        <Stat label="Potencia del ojo" value={`${formatNumber(P)} D`} sub={`relajado ${formatNumber(relaxed)} D + ${formatNumber(acc, 2)} D`} />
        <Stat label="Imagen se forma a" value={Number.isFinite(di) ? `${formatNumber(di * 1000)} mm` : '∞'} sub={`retina a ${formatNumber(retina * 1000)} mm`} />
        <Stat label="Mancha en la retina" value={`${formatNumber(blur, 2)} mm`} sub={`imagen ${quality}`} />
        <Stat label="Punto cercano" value={nearPoint > 0 ? `${formatNumber(nearPoint * 100)} cm` : '—'} sub="lo más cerca que enfoca" />
      </div>

      <div className="flex flex-col gap-4 border-t border-line p-4 sm:flex-row sm:items-center">
        <div className={cx('flex h-20 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line sm:w-48', light < 0.2 ? 'bg-[#1a1d22]' : 'bg-[#f4efe6]')}>
          <span className="font-display text-3xl font-bold tracking-wide" style={{ filter: `blur(${blurPx}px) ${light < 0.2 ? 'grayscale(1) brightness(.55)' : ''}`, color: light < 0.2 ? '#cbd5e1' : '#1d4ed8' }}>
            Hola
          </span>
        </div>
        <p className="text-sm text-fg-muted">
          {Number.isFinite(dObj) && needed > maxAcc && auto && (
            <><strong className="text-warn">Demasiado cerca.</strong> Haría falta +{formatNumber(needed, 2)} D y el cristalino solo llega a +{formatNumber(maxAcc, 2)} D. </>
          )}
          {eye === 'miopia' && 'En la miopía el ojo es un poco más largo: la imagen de lo lejano se forma delante de la retina. Se corrige con lentes divergentes. '}
          {eye === 'hipermetropia' && 'En la hipermetropía el ojo es más corto: la imagen se formaría detrás de la retina y el cristalino debe esforzarse incluso para lo lejano. Se corrige con lentes convergentes. '}
          {quality === 'nítida' ? 'Los rayos se juntan justo sobre la retina: la persona ve nítido.' : behind ? 'Los rayos todavía no se juntaron al llegar a la retina (la línea punteada muestra dónde lo harían).' : 'Los rayos se juntan antes de la retina y se vuelven a separar.'}
          {' '}Probá la luz: con la pupila chica la mancha se achica (por eso con mucha luz se ve mejor).
        </p>
      </div>
      <p className="border-t border-line px-4 py-2 text-xs text-fg-subtle">
        Modelo de ojo reducido: córnea y cristalino se combinan en una sola lente de ~59 D con la retina a 17 mm. Valores de acomodación por edad aproximados (promedios).
      </p>
    </div>
  );
}
