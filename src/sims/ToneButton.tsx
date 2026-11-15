import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui';
import { audioSupported, playTone, stopTone } from '@/lib/audio';

/** Botón para reproducir un tono de prueba con los mismos parámetros que se grafican. */
export function ToneButton({ frequency, harmonics, duration, volume, label = 'Escuchar' }: { frequency: number; harmonics?: number[]; duration: number; volume: number; label?: string }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stopTone(), []);
  if (!audioSupported()) return <p className="text-xs text-fg-subtle">Este navegador no permite generar audio.</p>;
  return (
    <Button
      variant="outline"
      ariaPressed={playing}
      onClick={async () => {
        if (playing) { stopTone(); setPlaying(false); return; }
        setPlaying(true);
        await playTone({ frequency, harmonics, duration, volume, onEnd: () => setPlaying(false) });
      }}
    >
      {playing ? <Square size={15} /> : <Volume2 size={16} />} {playing ? 'Detener' : label}
    </Button>
  );
}

export function AudioSafetyNote() {
  return (
    <p className="text-xs leading-relaxed text-fg-subtle">
      🔈 Antes de escuchar, bajá el volumen de tu dispositivo. Los tonos arrancan suaves y nunca superan un nivel moderado.
      Los parlantes de celulares y notebooks casi no reproducen frecuencias por debajo de ~100 Hz, y con la edad se pierde
      la audición de agudos (muchos adultos no oyen más de 12–15 kHz): no escuchar un tono no siempre significa que no exista.
    </p>
  );
}
