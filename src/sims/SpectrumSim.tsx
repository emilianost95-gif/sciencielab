import { useRef, useState } from 'react';
import { useCanvas } from '@/components/canvas';
import { Slider, Stat, cx } from '@/components/ui';
import {
  EM_BANDS, bandForWavelength, emFrequency, formatFrequency, formatLength, formatNumber, photonEnergyEv, visibleColorName, wavelengthToRgb,
} from '@/lib/physics';

const MIN = 1e-13, MAX = 1e4;
const lmin = Math.log10(MIN), lmax = Math.log10(MAX);
/** Posición (0–1) en la barra, con las ondas largas (radio) a la izquierda. */
const pos = (lambda: number) => 1 - (Math.log10(lambda) - lmin) / (lmax - lmin);

const PRESETS = [
  { label: 'Radio FM (100 MHz)', lambda: 3 },
  { label: 'Wi-Fi (2,4 GHz)', lambda: 0.125 },
  { label: 'Control remoto', lambda: 9.4e-7 },
  { label: 'Luz roja', lambda: 6.5e-7 },
  { label: 'Luz verde', lambda: 5.3e-7 },
  { label: 'Luz violeta', lambda: 4.1e-7 },
  { label: 'UV del sol', lambda: 3e-7 },
  { label: 'Radiografía', lambda: 5e-11 },
  { label: 'Gamma', lambda: 1e-12 },
];

/** Simulador del espectro electromagnético: c = λ·f y E = h·f para cualquier longitud de onda. */
export function SpectrumSim({ initial = 5.5e-7 }: { initial?: number }) {
  const [lambda, setLambda] = useState(initial);
  const band = bandForWavelength(lambda);
  const f = emFrequency(lambda);
  const eV = photonEnergyEv(f);
  const nm = lambda * 1e9;
  const visible = band.id === 'visible';
  const rgb = visible ? wavelengthToRgb(nm) : null;
  const p = useRef({ lambda, color: rgb ? `rgb(${rgb.join(',')})` : band.color });
  p.current = { lambda, color: rgb ? `rgb(${rgb.join(',')})` : band.color };

  // Dibujo ilustrativo: cantidad de ciclos en pantalla crece con la frecuencia (escala logarítmica).
  const { ref } = useCanvas(
    (ctx, w, h, t) => {
      const { lambda, color } = p.current;
      ctx.clearRect(0, 0, w, h);
      const cycles = 1 + 22 * (1 - (Math.log10(lambda) - lmin) / (lmax - lmin));
      const cy = h / 2;
      ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.shadowColor = color; ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let x = 0; x <= w; x++) {
        const y = cy - (h / 2 - 12) * Math.sin(2 * Math.PI * (cycles * x / w - 0.6 * t));
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.shadowBlur = 0;
    },
    { animate: true, height: 90 },
  );

  return (
    <div className="panel overflow-hidden">
      <div className="p-4">
        {/* Barra del espectro */}
        <div className="relative">
          <div className="flex h-12 overflow-hidden rounded-lg" aria-hidden>
            {[...EM_BANDS].reverse().map((b) => {
              const a = pos(Math.min(b.maxWavelength, MAX)), z = pos(Math.max(b.minWavelength, MIN));
              return (
                <button
                  key={b.id}
                  tabIndex={-1}
                  onClick={() => setLambda(Math.sqrt(Math.max(b.minWavelength, MIN) * Math.min(b.maxWavelength, MAX)))}
                  className="relative h-full border-r border-bg/60 text-[10px] font-semibold text-bg sm:text-xs"
                  style={{
                    width: `${(z - a) * 100}%`,
                    background: b.id === 'visible' ? 'linear-gradient(to right, #ff2a00, #ffd000, #3cff00, #00a0ff, #7a00ff)' : b.color,
                  }}
                  title={b.name}
                >
                  <span className="hidden md:inline">{b.id === 'visible' ? '' : b.name.replace('Ondas de ', '')}</span>
                </button>
              );
            })}
          </div>
          <div className="pointer-events-none absolute -top-1 h-14 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_white]" style={{ left: `${pos(lambda) * 100}%` }} />
        </div>
        <div className="mono mt-1 flex justify-between text-[11px] text-fg-subtle">
          <span>← ondas largas · baja frecuencia · poca energía</span>
          <span className="hidden sm:inline">ondas cortas · alta frecuencia · mucha energía →</span>
        </div>

        <div className="mt-4">
          <Slider label="Longitud de onda (λ)" value={lambda} min={MIN} max={MAX} log reverse onChange={setLambda} display={formatLength(lambda)} hint="Escala logarítmica, como la barra: hacia la derecha la longitud de onda se achica (cada tramo la divide por 10)." />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((x) => (
            <button key={x.label} onClick={() => setLambda(x.lambda)} className={cx('rounded-full border px-3 py-1 text-xs', Math.abs(Math.log10(x.lambda / lambda)) < 0.01 ? 'border-[var(--lab)] text-fg' : 'border-line text-fg-muted hover:text-fg')}>
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-line bg-bg/60"><canvas ref={ref} role="img" aria-label="Representación ilustrativa de la onda elegida" /></div>
      <p className="px-4 pt-1 text-[11px] text-fg-subtle">Dibujo ilustrativo: la diferencia real entre una onda de radio y un rayo gamma es de más de 10¹⁵ veces y no cabe en una pantalla.</p>

      <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4">
        <Stat label="Tipo" value={<span style={{ color: band.color }}>{band.name}</span>} />
        <Stat label="Frecuencia f = c/λ" value={formatFrequency(f)} />
        <Stat label="Energía de cada fotón" value={`${formatNumber(eV)} eV`} />
        <Stat label="¿Ionizante?" value={band.ionizing === 'sí' ? 'Sí' : band.ionizing === 'parcial' ? 'Solo UV de alta energía' : 'No'} />
      </div>
      {visible && rgb && (
        <div className="mx-4 mb-4 flex items-center gap-3 rounded-xl border border-line p-3">
          <span className="h-10 w-10 shrink-0 rounded-lg" style={{ background: `rgb(${rgb.join(',')})` }} />
          <p className="text-sm text-fg-muted">
            {formatNumber(nm)} nm se ve de color <strong className="text-fg">{visibleColorName(nm)}</strong>. El color es cómo nuestro cerebro interpreta cada longitud de onda.
          </p>
        </div>
      )}
      <p className="border-t border-line px-4 py-3 text-sm text-fg-muted">{band.uses}</p>
      <p className="px-4 pb-3 text-xs text-fg-subtle">
        Todas viajan en el vacío a c ≈ 300 000 km/s. Los límites entre bandas son aproximados: el espectro es continuo.
        Ionizante = con energía suficiente para arrancar electrones de los átomos y dañar el ADN (a partir de ~10 eV).
      </p>
    </div>
  );
}
