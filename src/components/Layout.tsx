import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { BarChart3, FlaskConical, Home, SlidersHorizontal } from 'lucide-react';
import { cx } from './ui';

function Logo() {
  return (
    <NavLink to="/" className="flex items-center gap-2.5" aria-label="ScienceLab, inicio">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
        <rect width="32" height="32" rx="9" fill="#0f1a28" stroke="#2e3e55" />
        <path d="M4 16c2-6 4-6 6 0s4 6 6 0 4-6 6 0 4 6 6 0" fill="none" stroke="var(--lab)" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight text-fg">
        Science<span className="text-[var(--lab)]">Lab</span>
      </span>
    </NavLink>
  );
}

const NAV = [
  { to: '/', label: 'Inicio', icon: Home, end: true },
  { to: '/simuladores', label: 'Simuladores', icon: SlidersHorizontal },
  { to: '/progreso', label: 'Mi progreso', icon: BarChart3 },
];

export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface-3 focus:px-3 focus:py-2">Saltar al contenido</a>
      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          <Logo />
          <nav aria-label="Principal" className="hidden items-center gap-1 sm:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cx('flex h-9 items-center gap-2 rounded-lg px-3 text-sm', isActive ? 'bg-surface-3 text-fg' : 'text-fg-muted hover:text-fg')}>
                <n.icon size={16} /> {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 sm:pb-16">
        <Outlet />
      </main>
      <footer className="hidden border-t border-line py-6 text-center text-xs text-fg-subtle sm:block">
        <FlaskConical size={14} className="mr-1 inline" /> ScienceLab · tu progreso se guarda solo en este dispositivo
      </footer>
      <nav aria-label="Principal (móvil)" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md sm:hidden">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cx('flex h-16 flex-col items-center justify-center gap-1 text-xs', isActive ? 'text-[var(--lab)]' : 'text-fg-muted')}>
            <n.icon size={20} /> {n.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
