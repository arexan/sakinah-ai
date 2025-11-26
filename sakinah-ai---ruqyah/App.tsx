import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Screening from './pages/Screening';
import Emergency from './pages/Emergency';
import AudioGenerator from './pages/AudioGenerator';
import HouseCleansing from './pages/HouseCleansing';
import Parenting from './pages/Parenting';
import Pricing from './pages/Pricing';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="screening" element={<Screening />} />
          <Route path="audio-generator" element={<AudioGenerator />} />
          <Route path="house-cleansing" element={<HouseCleansing />} />
          <Route path="parenting" element={<Parenting />} />
          <Route path="pricing" element={<Pricing />} />
        </Route>
        {/* Emergency mode has its own layout for focus */}
        <Route path="/emergency" element={<Emergency />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;