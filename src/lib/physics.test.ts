import { describe, expect, it } from 'vitest';
import {
  additiveSample, bandForWavelength, blurDiameter, classifySound, crestsAndTroughs, decibelsFromIntensity, EYE, emFrequency,
  formatNumber, harmonicPeak, imageDistance, intensityFromDecibels, intensityRatioFromDbDifference, nearestNote, periodFromFrequency,
  photonEnergyEv, powerToFocus, refractionAngle, speedOfSoundInAir, waveDisplacement, waveSpeed, wavelengthFrom, wavelengthToRgb,
} from './physics';

describe('ondas', () => {
  it('v = λ·f y T = 1/f', () => {
    expect(waveSpeed(1.5, 4)).toBe(6);
    expect(wavelengthFrom(340, 170)).toBe(2);
    expect(periodFromFrequency(4)).toBe(0.25);
  });

  it('la onda armónica es periódica en el espacio (λ) y en el tiempo (T)', () => {
    const A = 0.5, lam = 2, f = 0.75;
    const y = waveDisplacement(0.3, 1.1, A, lam, f);
    expect(waveDisplacement(0.3 + lam, 1.1, A, lam, f)).toBeCloseTo(y, 10);
    expect(waveDisplacement(0.3, 1.1 + 1 / f, A, lam, f)).toBeCloseTo(y, 10);
  });

  it('las crestas valen +A y los valles −A, y la cresta avanza a v', () => {
    const A = 0.4, lam = 2, f = 0.5, t = 1.3;
    const { crests, troughs } = crestsAndTroughs(t, lam, f, 8);
    expect(crests.length).toBeGreaterThan(0);
    for (const c of crests) expect(waveDisplacement(c, t, A, lam, f)).toBeCloseTo(A, 9);
    for (const v of troughs) expect(waveDisplacement(v, t, A, lam, f)).toBeCloseTo(-A, 9);
    const later = crestsAndTroughs(t + 0.5, lam, f, 8).crests;
    const expected = crests[0]! + lam * f * 0.5; // la misma cresta, desplazada v·Δt
    expect(later.some((c) => Math.abs(c - expected) < 1e-9)).toBe(true);
  });
});

describe('sonido', () => {
  it('velocidad en aire ≈ 343 m/s a 20 °C', () => {
    expect(speedOfSoundInAir(20)).toBeCloseTo(343.4, 0);
    expect(speedOfSoundInAir(0)).toBeCloseTo(331.3, 1);
  });

  it('clasifica infra/audible/ultra', () => {
    expect(classifySound(10)).toBe('infrasonido');
    expect(classifySound(440)).toBe('audible');
    expect(classifySound(25_000)).toBe('ultrasonido');
  });

  it('decibeles', () => {
    expect(decibelsFromIntensity(1e-12)).toBeCloseTo(0, 9);
    expect(decibelsFromIntensity(1e-6)).toBeCloseTo(60, 9);
    expect(intensityFromDecibels(120)).toBeCloseTo(1, 9);
    expect(intensityRatioFromDbDifference(30)).toBeCloseTo(1000, 6);
    expect(10 * Math.log10(4)).toBeCloseTo(6.02, 2); // amplitud ×2 → +6 dB
  });

  it('notas musicales', () => {
    expect(nearestNote(440)).toBe('La4');
    expect(nearestNote(261.63)).toBe('Do4');
    expect(nearestNote(880)).toBe('La5');
  });

  it('síntesis aditiva: pico normalizado a 1 y periódica en T', () => {
    const h = [1, 0.5, 1 / 3];
    const peak = harmonicPeak(h);
    let max = 0;
    for (let i = 0; i < 1000; i++) max = Math.max(max, Math.abs(additiveSample(i / 1000 / 220, 220, h, peak)));
    expect(max).toBeLessThanOrEqual(1.0001);
    expect(max).toBeGreaterThan(0.99);
    expect(additiveSample(0.001 + 1 / 220, 220, h, peak)).toBeCloseTo(additiveSample(0.001, 220, h, peak), 9);
  });
});

describe('espectro electromagnético', () => {
  it('c = λ·f y E = h·f', () => {
    expect(emFrequency(500e-9)).toBeCloseTo(5.996e14, -11);
    expect(photonEnergyEv(emFrequency(500e-9))).toBeCloseTo(2.48, 2);
  });

  it('bandas', () => {
    expect(bandForWavelength(550e-9).id).toBe('visible');
    expect(bandForWavelength(0.125).id).toBe('micro');
    expect(bandForWavelength(3).id).toBe('radio');
    expect(bandForWavelength(9.4e-7).id).toBe('ir');
    expect(bandForWavelength(3e-7).id).toBe('uv');
    expect(bandForWavelength(5e-11).id).toBe('x');
    expect(bandForWavelength(1e-12).id).toBe('gamma');
  });

  it('colores visibles', () => {
    const [r, g, b] = wavelengthToRgb(650);
    expect(r).toBeGreaterThan(200); expect(g).toBeLessThan(80); expect(b).toBe(0);
    expect(wavelengthToRgb(300)).toEqual([0, 0, 0]);
  });
});

describe('óptica', () => {
  it('Snell: aire → agua se acerca a la normal; reflexión total del agua al aire', () => {
    const t2 = refractionAngle(1.0003, 1.333, 40)!;
    expect(t2).toBeLessThan(40);
    expect(t2).toBeCloseTo(28.84, 1);
    expect(refractionAngle(1.333, 1.0003, 60)).toBeNull();
  });

  it('ojo reducido: relajado enfoca el infinito sobre la retina', () => {
    expect(imageDistance(EYE.relaxedPower, Infinity)).toBeCloseTo(0.017, 9);
    expect(blurDiameter(0.004, 0.017, 0.017)).toBe(0);
  });

  it('acomodación necesaria para 25 cm = 4 D', () => {
    expect(powerToFocus(0.25, 0.017) - EYE.relaxedPower).toBeCloseTo(4, 9);
    expect(imageDistance(EYE.relaxedPower + 4, 0.25)).toBeCloseTo(0.017, 9);
  });

  it('miopía: la imagen de lo lejano cae delante de la retina', () => {
    const di = imageDistance(EYE.relaxedPower, Infinity);
    expect(di).toBeLessThan(0.0178);
    expect(blurDiameter(0.004, di, 0.0178)).toBeGreaterThan(0.0001);
  });
});

describe('formato', () => {
  it('usa coma decimal y notación científica', () => {
    expect(formatNumber(0.25)).toBe('0,25');
    expect(formatNumber(3e8)).toBe('3 × 10⁸');
    expect(formatNumber(5e-7)).toBe('5 × 10⁻⁷');
  });
});
