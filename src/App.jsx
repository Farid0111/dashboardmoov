import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import Offres from './pages/Offres';
import Demandes from './pages/Demandes';
import Parametres from './pages/Parametres';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Overview />} />
        <Route path="offres" element={<Offres />} />
        <Route path="demandes" element={<Demandes />} />
        <Route path="parametres" element={<Parametres />} />
      </Route>
    </Routes>
  );
}

export default App;
