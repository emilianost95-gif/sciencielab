/**
 * Generador de tonos de prueba con Web Audio.
 *
 * Seguridad auditiva: el volumen arranca bajo (SAFE_DEFAULT_VOLUME), nunca supera
 * MAX_VOLUME, y cada tono entra y sale con una rampa corta para no producir «clics».
 * El nivel real que llega al oído depende del volumen del dispositivo; por eso la
 * interfaz recomienda bajar el volumen del sistema antes de probar.
 */

export const SAFE_DEFAULT_VOLUME = 0.15; // 0–1 en la interfaz
export const MAX_GAIN = 0.25; // ganancia lineal máxima que realmente se aplica
const RAMP = 0.03; // s

let ctx: AudioContext | null = null;
let current: { stop: () => void } | null = null;

export function audioSupported() {
  return typeof window !== 'undefined' && ('AudioContext' in window || 'webkitAudioContext' in window);
}

function getContext() {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new Ctor();
  }
  return ctx;
}

export interface ToneOptions {
  frequency: number; // Hz
  duration: number; // s
  volume: number; // 0–1 (relativo; se escala a MAX_GAIN)
  harmonics?: number[]; // amplitudes relativas 1, 2, 3…; por defecto tono puro
  onEnd?: () => void;
}

/** Reproduce un tono. Si ya hay uno sonando, lo detiene primero. */
export async function playTone({ frequency, duration, volume, harmonics = [1], onEnd }: ToneOptions) {
  stopTone();
  const ac = getContext();
  if (ac.state === 'suspended') await ac.resume();

  const osc = ac.createOscillator();
  const real = new Float32Array(harmonics.length + 1);
  const imag = new Float32Array(harmonics.length + 1);
  harmonics.forEach((a, i) => (imag[i + 1] = a)); // componentes seno, igual que la gráfica
  // normalize: true escala la onda para que su pico sea 1, como additiveSample().
  osc.setPeriodicWave(ac.createPeriodicWave(real, imag, { disableNormalization: false }));
  osc.frequency.value = frequency;

  const gain = ac.createGain();
  const target = Math.min(1, Math.max(0, volume)) * MAX_GAIN;
  const t0 = ac.currentTime;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(target, t0 + RAMP);
  gain.gain.setValueAtTime(target, t0 + Math.max(RAMP, duration - RAMP));
  gain.gain.linearRampToValueAtTime(0, t0 + duration);

  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.01);

  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    const now = ac.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + RAMP);
    try { osc.stop(now + RAMP + 0.01); } catch { /* ya detenido */ }
  };
  osc.onended = () => {
    if (current?.stop === stop) current = null;
    stopped = true;
    onEnd?.();
  };
  current = { stop };
}

export function stopTone() {
  current?.stop();
  current = null;
}
