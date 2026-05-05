import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TransportPage from './pages/TransportPage';
import PoliceHealthPage from './pages/PoliceHealthPage';
import UtilitiesPage from './pages/UtilitiesPage';
import EcoSOSPage from './pages/EcoSOSPage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/transport" element={<TransportPage />} />
          <Route path="/police-health" element={<PoliceHealthPage />} />
          <Route path="/utilities" element={<UtilitiesPage />} />
          <Route path="/eco-sos" element={<EcoSOSPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;