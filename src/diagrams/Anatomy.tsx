import type { ReactNode } from 'react';
import { cx } from '@/components/ui';

export interface Structure {
  id: string;
  name: string;
  /** Qué es y qué hace, en lenguaje simple. */
  description: string;
  /** Posición de la etiqueta y punto al que apunta (coordenadas del viewBox). */
  label: { x: number; y: number; to: [number, number]; anchor?: 'start' | 'end' | 'middle' };
  /** Forma visible. */
  shape: ReactNode;
  /** Zona de clic (más grande que la forma cuando la estructura es fina). */
  hit?: ReactNode;
  /** Las estructuras de contexto se dibujan pero no son seleccionables. */
  context?: boolean;
}

export type DiagramMode = 'explore' | 'quiz';

/**
 * Lienzo SVG común a los diagramas anatómicos.
 * En modo «explore» muestra nombres y permite seleccionar; en modo «quiz» oculta los nombres.
 */
export function AnatomyCanvas({
  viewBox, title, structures, mode, selected, highlighted, onSelect, showLabels, children, background,
}: {
  viewBox: string;
  title: string;
  structures: Structure[];
  mode: DiagramMode;
  selected?: string | null;
  highlighted?: string | null;
  onSelect?: (id: string) => void;
  showLabels: boolean;
  children?: ReactNode;
  background?: ReactNode;
}) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={title} className="h-auto w-full select-none">
      <title>{title}</title>
      {background}
      {structures.map((s, i) => {
        const active = selected === s.id || highlighted === s.id;
        const interactive = !s.context && !!onSelect;
        return (
          <g
            key={s.id}
            data-structure={s.id}
            className={cx('anat', interactive && 'cursor-pointer', active && 'anat-active', highlighted && highlighted !== s.id && 'anat-dim')}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? (mode === 'quiz' ? `Estructura ${i + 1}` : s.name) : undefined}
            aria-pressed={interactive ? selected === s.id : undefined}
            onClick={interactive ? () => onSelect(s.id) : undefined}
            onKeyDown={interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(s.id); } } : undefined}
          >
            {s.shape}
            {s.hit && <g opacity={0}>{s.hit}</g>}
          </g>
        );
      })}
      {children}
      {showLabels &&
        structures.filter((s) => !s.context || mode === 'explore').map((s) => {
          const active = selected === s.id || highlighted === s.id;
          return (
            <g key={`l-${s.id}`} pointerEvents="none" opacity={highlighted && highlighted !== s.id ? 0.35 : 1}>
              <line x1={s.label.x} y1={s.label.y - 4} x2={s.label.to[0]} y2={s.label.to[1]} stroke={active ? 'var(--lab)' : '#5b6b82'} strokeWidth={1} />
              <circle cx={s.label.to[0]} cy={s.label.to[1]} r={2.5} fill={active ? 'var(--lab)' : '#8fa0b6'} />
              <text
                x={s.label.x}
                y={s.label.y}
                textAnchor={s.label.anchor ?? 'middle'}
                className="font-sans"
                fontSize={13}
                fontWeight={active ? 700 : 500}
                fill={active ? 'var(--lab)' : '#c9d4e3'}
                paintOrder="stroke"
                stroke="#060a10"
                strokeWidth={4}
              >
                {s.name}
              </text>
            </g>
          );
        })}
      <style>{`
        .anat { transition: opacity .25s, filter .25s; }
        .anat-dim { opacity: .35; }
        .anat-active { filter: drop-shadow(0 0 6px var(--lab)); }
        .anat[role=button]:hover { filter: brightness(1.35); }
        .anat[role=button]:focus-visible { outline: none; filter: drop-shadow(0 0 4px #fff); }
      `}</style>
    </svg>
  );
}
