import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LabPage } from './pages/LabPage';
import { SimulatorsPage } from './pages/SimulatorsPage';
import { ProgressPage } from './pages/ProgressPage';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="lab/:labId" element={<LabPage />} />
          <Route path="lab/:labId/:stage" element={<LabPage />} />
          <Route path="simuladores" element={<SimulatorsPage />} />
          <Route path="simuladores/:sim" element={<SimulatorsPage />} />
          <Route path="progreso" element={<ProgressPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
