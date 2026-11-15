import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="mono text-6xl text-cyan">404</p>
      <p className="mt-3 text-fg-muted">Esta página no existe.</p>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-cyan px-5 py-2.5 text-sm font-semibold text-bg">Volver al inicio</Link>
    </div>
  );
}
