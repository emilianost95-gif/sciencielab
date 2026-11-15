/**
 * Modelos físicos de ScienceLab. Todo lo que los simuladores muestran sale de aquí,
 * y cada función tiene tests en physics.test.ts.
 * Unidades SI salvo que el nombre indique otra cosa.
 */

export const SPEED_OF_LIGHT = 299_792_458; // m/s (exacta por definición)
export const PLANCK = 6.626_070_15e-34; // J·s (exacta por definición)
export const ELECTRON_VOLT = 1.602_176_634e-19; // J (exacta por definición)
export const HEARING_THRESHOLD_INTENSITY = 1e-12; // W/m², I₀ de referencia

// ─── Ondas ──────────────────────────────────────────────────────────────────

export const waveSpeed = (wavelength: number, frequency: number) => wavelength * frequency;
export const wavelengthFrom = (speed: number, frequency: number) => speed / frequency;
export const frequencyFrom = (speed: number, wavelength: number) => speed / wavelength;
export const periodFromFrequency = (frequency: number) => 1 / frequency;
export const frequencyFromPeriod = (period: number) => 1 / period;

/** Desplazamiento de una onda armónica que viaja hacia +x: y = A·sin(kx − ωt). */
export function waveDisplacement(x: number, t: number, amplitude: number, wavelength: number, frequency: number) {
  const k = (2 * Math.PI) / wavelength;
  const omega = 2 * Math.PI * frequency;
  return amplitude * Math.sin(k * x - omega * t);
}

/**
 * Posiciones x (en [0, length]) de crestas y valles en el instante t.
 * Cresta: kx − ωt = π/2 + 2πn. Valle: kx − ωt = 3π/2 + 2πn.
 */
export function crestsAndTroughs(t: number, wavelength: number, frequency: number, length: number) {
  const shift = wavelength * frequency * t; // la onda avanzó v·t
  const collect = (phaseOffset: number) => {
    const out: number[] = [];
    const base = wavelength * phaseOffset + shift;
    const nMin = Math.ceil((0 - base) / wavelength);
    const nMax = Math.floor((length - base) / wavelength);
    for (let n = nMin; n <= nMax; n++) out.push(base + n * wavelength);
    return out;
  };
  return { crests: collect(0.25), troughs: collect(0.75) };
}

// ─── Sonido ─────────────────────────────────────────────────────────────────

/** Velocidad del sonido en aire seco, aproximación lineal válida entre −20 °C y 40 °C. */
export const speedOfSoundInAir = (celsius: number) => 331.3 + 0.606 * celsius;

export const SOUND_SPEED_IN_MEDIA = [
  { id: 'aire', name: 'Aire (20 °C)', speed: 343 },
  { id: 'agua', name: 'Agua (25 °C)', speed: 1497 },
  { id: 'madera', name: 'Madera (a lo largo de la fibra)', speed: 3800 },
  { id: 'acero', name: 'Acero', speed: 5900 },
] as const;

export const HUMAN_HEARING = { min: 20, max: 20_000 } as const;

export type SoundRange = 'infrasonido' | 'audible' | 'ultrasonido';
export function classifySound(frequency: number): SoundRange {
  if (frequency < HUMAN_HEARING.min) return 'infrasonido';
  if (frequency > HUMAN_HEARING.max) return 'ultrasonido';
  return 'audible';
}

/** Nivel de intensidad sonora en decibeles: L = 10·log₁₀(I / I₀). */
export const decibelsFromIntensity = (intensity: number) => 10 * Math.log10(intensity / HEARING_THRESHOLD_INTENSITY);
export const intensityFromDecibels = (db: number) => HEARING_THRESHOLD_INTENSITY * 10 ** (db / 10);
/** Cuántas veces más intensa es una diferencia de ΔL dB. */
export const intensityRatioFromDbDifference = (deltaDb: number) => 10 ** (deltaDb / 10);

export const DECIBEL_EXAMPLES = [
  { db: 0, label: 'Umbral de audición' },
  { db: 20, label: 'Susurro, hojas moviéndose' },
  { db: 40, label: 'Biblioteca silenciosa' },
  { db: 60, label: 'Conversación normal' },
  { db: 80, label: 'Tránsito intenso' },
  { db: 85, label: 'Límite recomendado para 8 h de exposición' },
  { db: 100, label: 'Moto o martillo neumático cerca' },
  { db: 110, label: 'Concierto de rock cerca de los parlantes' },
  { db: 120, label: 'Umbral de dolor (aprox.)' },
  { db: 140, label: 'Avión a reacción a 30 m' },
] as const;

/** Nota musical más cercana (A4 = 440 Hz, temperamento igual). Solo para orientar al estudiante. */
export function nearestNote(frequency: number) {
  const names = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
  const midi = Math.round(69 + 12 * Math.log2(frequency / 440));
  const name = names[((midi % 12) + 12) % 12]!;
  const octave = Math.floor(midi / 12) - 1;
  return `${name}${octave}`;
}

// ─── Timbre (síntesis aditiva) ──────────────────────────────────────────────

export interface TimbreProfile {
  id: string;
  name: string;
  /** Amplitud relativa de los armónicos 1, 2, 3… (el 1 es la fundamental). */
  harmonics: number[];
  description: string;
}

export const TIMBRES: TimbreProfile[] = [
  {
    id: 'pura',
    name: 'Tono puro',
    harmonics: [1],
    description: 'Solo la fundamental. Así suena un diapasón o un tono de prueba: liso y sin color.',
  },
  {
    id: 'flauta',
    name: 'Tipo flauta',
    harmonics: [1, 0.35, 0.12, 0.05],
    description: 'Fundamental fuerte y pocos armónicos débiles: sonido suave y redondo.',
  },
  {
    id: 'clarinete',
    name: 'Tipo clarinete',
    harmonics: [1, 0, 1 / 3, 0, 1 / 5, 0, 1 / 7, 0, 1 / 9],
    description: 'Predominan los armónicos impares (1, 3, 5…), lo que da un sonido hueco.',
  },
  {
    id: 'violin',
    name: 'Tipo violín',
    harmonics: [1, 1 / 2, 1 / 3, 1 / 4, 1 / 5, 1 / 6, 1 / 7, 1 / 8, 1 / 9, 1 / 10],
    description: 'Todos los armónicos, decreciendo de a poco (onda «diente de sierra»): sonido brillante.',
  },
];

/** Valor de la onda compuesta en el instante t, normalizado para que el pico no supere 1. */
export function additiveSample(t: number, fundamental: number, harmonics: number[], peak = harmonicPeak(harmonics)) {
  let y = 0;
  for (let i = 0; i < harmonics.length; i++) y += harmonics[i]! * Math.sin(2 * Math.PI * (i + 1) * fundamental * t);
  return peak > 0 ? y / peak : 0;
}

/** Máximo de |Σ aₙ sin(nθ)| en un período (por muestreo fino). */
export function harmonicPeak(harmonics: number[]) {
  let peak = 0;
  const N = 2048;
  for (let s = 0; s < N; s++) {
    const theta = (2 * Math.PI * s) / N;
    let y = 0;
    for (let i = 0; i < harmonics.length; i++) y += harmonics[i]! * Math.sin((i + 1) * theta);
    peak = Math.max(peak, Math.abs(y));
  }
  return peak;
}

// ─── Espectro electromagnético ──────────────────────────────────────────────

export interface EmBand {
  id: string;
  name: string;
  /** Límites de longitud de onda en metros (aproximados; no hay fronteras exactas). */
  minWavelength: number;
  maxWavelength: number;
  uses: string;
  ionizing: 'no' | 'parcial' | 'sí';
  color: string;
}

export const EM_BANDS: EmBand[] = [
  { id: 'gamma', name: 'Rayos gamma', minWavelength: 1e-14, maxWavelength: 1e-11, uses: 'Radioterapia contra el cáncer, esterilización de material médico. Se emiten en procesos nucleares.', ionizing: 'sí', color: '#f472b6' },
  { id: 'x', name: 'Rayos X', minWavelength: 1e-11, maxWavelength: 1e-8, uses: 'Radiografías, tomografías, control de equipaje en aeropuertos.', ionizing: 'sí', color: '#c084fc' },
  { id: 'uv', name: 'Ultravioleta', minWavelength: 1e-8, maxWavelength: 3.8e-7, uses: 'Broncea y quema la piel, produce vitamina D, desinfecta agua. La capa de ozono filtra gran parte.', ionizing: 'parcial', color: '#818cf8' },
  { id: 'visible', name: 'Luz visible', minWavelength: 3.8e-7, maxWavelength: 7.5e-7, uses: 'Lo único que el ojo humano detecta: del violeta (~380 nm) al rojo (~750 nm).', ionizing: 'no', color: '#facc15' },
  { id: 'ir', name: 'Infrarrojo', minWavelength: 7.5e-7, maxWavelength: 1e-3, uses: 'Calor que sentimos del sol o una estufa, controles remotos, cámaras térmicas.', ionizing: 'no', color: '#fb923c' },
  { id: 'micro', name: 'Microondas', minWavelength: 1e-3, maxWavelength: 1, uses: 'Horno de microondas, Wi-Fi, telefonía móvil, radar.', ionizing: 'no', color: '#f87171' },
  { id: 'radio', name: 'Ondas de radio', minWavelength: 1, maxWavelength: 1e5, uses: 'Radio AM y FM, televisión, comunicación con barcos y aviones.', ionizing: 'no', color: '#4ade80' },
];

export const emFrequency = (wavelength: number) => SPEED_OF_LIGHT / wavelength;
export const photonEnergyJoules = (frequency: number) => PLANCK * frequency;
export const photonEnergyEv = (frequency: number) => photonEnergyJoules(frequency) / ELECTRON_VOLT;

export function bandForWavelength(wavelength: number): EmBand {
  for (const band of EM_BANDS) if (wavelength >= band.minWavelength && wavelength < band.maxWavelength) return band;
  return wavelength < EM_BANDS[0]!.minWavelength ? EM_BANDS[0]! : EM_BANDS[EM_BANDS.length - 1]!;
}

/**
 * Color aproximado (sRGB) de una longitud de onda visible. Aproximación clásica por tramos
 * (Bruton), con atenuación en los extremos donde el ojo es menos sensible.
 */
export function wavelengthToRgb(nm: number): [number, number, number] {
  let r = 0, g = 0, b = 0;
  if (nm >= 380 && nm < 440) { r = -(nm - 440) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
  else if (nm <= 750) { r = 1; }
  if (nm < 380 || nm > 750) return [0, 0, 0];
  let factor = 1;
  if (nm < 420) factor = 0.3 + (0.7 * (nm - 380)) / 40;
  else if (nm > 700) factor = 0.3 + (0.7 * (750 - nm)) / 50;
  const gamma = (c: number) => Math.round(255 * (c * factor) ** 0.8);
  return [gamma(r), gamma(g), gamma(b)];
}

export function visibleColorName(nm: number) {
  if (nm < 380 || nm > 750) return null;
  if (nm < 450) return 'violeta';
  if (nm < 495) return 'azul';
  if (nm < 570) return 'verde';
  if (nm < 590) return 'amarillo';
  if (nm < 620) return 'naranja';
  return 'rojo';
}

// ─── Óptica: refracción y ojo reducido ──────────────────────────────────────

/** Ley de Snell: n₁·sin θ₁ = n₂·sin θ₂. Devuelve θ₂ en grados, o null si hay reflexión total interna. */
export function refractionAngle(n1: number, n2: number, incidentDeg: number) {
  const s = (n1 / n2) * Math.sin((incidentDeg * Math.PI) / 180);
  if (Math.abs(s) > 1) return null;
  return (Math.asin(s) * 180) / Math.PI;
}

export const REFRACTIVE_INDEX = { aire: 1.0003, agua: 1.333, vidrio: 1.5, cornea: 1.376, diamante: 2.42 } as const;
export const lightSpeedInMedium = (n: number) => SPEED_OF_LIGHT / n;

/**
 * Ojo reducido: córnea + cristalino tratados como una única lente delgada en aire
 * con la retina a 17 mm. Relajado tiene ~58,8 D y enfoca objetos lejanos.
 */
export const EYE = {
  retinaDistance: 0.017, // m, eje normal
  relaxedPower: 1 / 0.017, // dioptrías
  maxAccommodation: 10, // D, adulto joven (disminuye con la edad: presbicia)
} as const;

export const EYE_LENGTHS = {
  normal: { label: 'Ojo normal (emétrope)', retina: 0.017 },
  miopia: { label: 'Miopía (ojo más largo)', retina: 0.0178 },
  hipermetropia: { label: 'Hipermetropía (ojo más corto)', retina: 0.0164 },
} as const;
export type EyeLength = keyof typeof EYE_LENGTHS;

/** Distancia imagen de una lente delgada: 1/dᵢ = P − 1/dₒ. dₒ = Infinity para objeto muy lejano. */
export function imageDistance(powerDiopters: number, objectDistance: number) {
  const vergence = powerDiopters - (Number.isFinite(objectDistance) ? 1 / objectDistance : 0);
  return vergence > 0 ? 1 / vergence : Infinity;
}

/** Potencia necesaria para formar la imagen de un objeto a dₒ justo sobre la retina. */
export function powerToFocus(objectDistance: number, retina: number) {
  return 1 / retina + (Number.isFinite(objectDistance) ? 1 / objectDistance : 0);
}

/**
 * Diámetro del círculo de desenfoque sobre la retina (m) para una pupila de diámetro `pupil`.
 * Geometría paraxial: los rayos convergen en dᵢ; en la retina el cono mide pupil·|R − dᵢ|/dᵢ.
 */
export function blurDiameter(pupil: number, image: number, retina: number) {
  if (!Number.isFinite(image)) return pupil;
  return (pupil * Math.abs(retina - image)) / image;
}

/** Diámetro aproximado de la pupila según la iluminación (0 = oscuridad, 1 = pleno sol). */
export const pupilDiameterMm = (light: number) => 8 - 6 * Math.min(1, Math.max(0, light));

// ─── Formato numérico ───────────────────────────────────────────────────────

const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };

/** Número en formato es-AR con notación científica legible (3,0 × 10⁸) cuando hace falta. */
export function formatNumber(value: number, digits = 3) {
  if (!Number.isFinite(value)) return '∞';
  if (value === 0) return '0';
  const abs = Math.abs(value);
  if (abs >= 1e-3 && abs < 1e6) {
    return value.toLocaleString('es-AR', { maximumSignificantDigits: digits });
  }
  const exp = Math.floor(Math.log10(abs));
  const mant = value / 10 ** exp;
  const mantStr = mant.toLocaleString('es-AR', { maximumSignificantDigits: digits });
  const expStr = String(exp).split('').map((c) => SUPERSCRIPT[c] ?? c).join('');
  return `${mantStr} × 10${expStr}`;
}

/** Longitud con el prefijo SI más legible. */
export function formatLength(meters: number) {
  const abs = Math.abs(meters);
  const units: [number, string][] = [[1e3, 'km'], [1, 'm'], [1e-2, 'cm'], [1e-3, 'mm'], [1e-6, 'µm'], [1e-9, 'nm'], [1e-12, 'pm']];
  for (const [scale, unit] of units) if (abs >= scale) return `${formatNumber(meters / scale)} ${unit}`;
  return `${formatNumber(meters)} m`;
}

export function formatFrequency(hz: number) {
  const units: [number, string][] = [[1e18, 'EHz'], [1e15, 'PHz'], [1e12, 'THz'], [1e9, 'GHz'], [1e6, 'MHz'], [1e3, 'kHz']];
  for (const [scale, unit] of units) if (hz >= scale) return `${formatNumber(hz / scale)} ${unit}`;
  return `${formatNumber(hz)} Hz`;
}
