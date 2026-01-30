
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Scanner from './pages/Scanner';
import Impact from './pages/Impact';
import Wallet from './pages/Wallet';

const App: React.FC = () => {
  return (
    // Fix: Use BrowserRouter as it is the standard for modern React web applications
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="scanner" element={<Scanner />} />
          <Route path="impact" element={<Impact />} />
          <Route path="wallet" element={<Wallet />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
