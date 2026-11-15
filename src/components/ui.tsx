import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(' ');
}

export function Button({
  children, onClick, variant = 'primary', disabled, type = 'button', className, ariaLabel, ariaPressed,
}: {
  children: ReactNode; onClick?: () => void; variant?: 'primary' | 'ghost' | 'outline'; disabled?: boolean;
  type?: 'button' | 'submit'; className?: string; ariaLabel?: string; ariaPressed?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      className={cx(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45',
        variant === 'primary' && 'bg-[var(--lab)] text-[#05080d] hover:brightness-110',
        variant === 'outline' && 'border border-line-strong bg-surface-2 text-fg hover:border-[var(--lab)]',
        variant === 'ghost' && 'text-fg-muted hover:bg-surface-3 hover:text-fg',
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Slider({
  label, value, min, max, step, onChange, display, disabled, hint, log, reverse,
}: {
  label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void;
  display: string; disabled?: boolean; hint?: string;
  /** Escala logarítmica: el control se mueve en log10(valor). */
  log?: boolean;
  /** Invierte el sentido: el máximo queda a la izquierda. */
  reverse?: boolean;
}) {
  const id = useId();
  const raw = (v: number) => (log ? Math.log10(v) : v);
  const lo = raw(min), hi = raw(max);
  const toPos = (v: number) => (reverse ? lo + hi - raw(v) : raw(v));
  const fromPos = (p: number) => { const r = reverse ? lo + hi - p : p; return log ? 10 ** r : r; };
  const pMin = lo, pMax = hi, pos = toPos(value);
  const fill = ((pos - pMin) / (pMax - pMin)) * 100;
  return (
    <div className={cx('min-w-0', disabled && 'opacity-60')}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm text-fg-muted">{label}</label>
        <output htmlFor={id} className="mono text-sm font-semibold text-fg">{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={pMin}
        max={pMax}
        step={log ? (pMax - pMin) / 400 : step}
        value={pos}
        disabled={disabled}
        onChange={(e) => onChange(fromPos(Number(e.target.value)))}
        style={{ ['--fill' as string]: `${fill}%` }}
        aria-valuetext={display}
      />
      {hint && <p className="text-xs text-fg-subtle">{hint}</p>}
    </div>
  );
}

export function Segmented<T extends string>({
  value, options, onChange, label,
}: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-surface-2 p-1">
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cx(
            'min-h-8 rounded-lg px-3 text-sm transition-colors',
            value === o.value ? 'bg-surface-3 font-semibold text-fg shadow-[inset_0_0_0_1px_var(--lab)]' : 'text-fg-muted hover:text-fg',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Callout({ tone = 'info', title, children }: { tone?: 'info' | 'warn' | 'ok' | 'idea'; title?: string; children: ReactNode }) {
  const color = { info: 'var(--lab)', warn: 'var(--color-warn)', ok: 'var(--color-ok)', idea: 'var(--color-amber)' }[tone];
  return (
    <div className="rounded-xl border border-line bg-surface-2/70 p-4" style={{ borderLeft: `3px solid ${color}` }}>
      {title && <p className="mb-1 text-sm font-semibold" style={{ color }}>{title}</p>}
      <div className="prose-lab text-sm">{children}</div>
    </div>
  );
}

/** Término científico con definición desplegable. Se usa la primera vez que aparece una palabra técnica. */
export function Term({ children, def }: { children: ReactNode; def: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);
  return (
    <span ref={ref} className="relative inline">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="font-semibold text-fg underline decoration-[var(--lab)] decoration-dotted decoration-2 underline-offset-4"
      >
        {children}
      </button>
      {open && (
        <span role="note" className="absolute left-0 top-full z-30 mt-2 block w-72 max-w-[80vw] rounded-xl border border-line-strong bg-surface-3 p-3 text-sm font-normal leading-relaxed text-fg shadow-2xl">
          {def}
        </span>
      )}
    </span>
  );
}

export function SectionTitle({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-5">
      {eyebrow && <p className="mono text-xs uppercase tracking-[0.18em] text-[var(--lab)]">{eyebrow}</p>}
      <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-fg sm:text-[1.7rem]">{title}</h2>
      {children && <div className="prose-lab mt-2 max-w-3xl">{children}</div>}
    </header>
  );
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-line bg-surface-2 px-3 py-2">
      <p className="text-xs text-fg-subtle">{label}</p>
      <p className="mono truncate text-base font-semibold text-fg">{value}</p>
      {sub && <p className="text-xs text-fg-subtle">{sub}</p>}
    </div>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100} className="h-1.5 overflow-hidden rounded-full bg-line">
      <div className="h-full rounded-full bg-[var(--lab)] transition-[width] duration-500" style={{ width: `${value * 100}%` }} />
    </div>
  );
}
