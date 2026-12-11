import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';

/**
 * Root layout + route table.
 * Phase 1 ships only the landing page; editor/project routes are
 * added in later phases (see README roadmap).
 */
export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </div>
  );
}
