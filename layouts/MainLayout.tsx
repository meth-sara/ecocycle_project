
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import PriceTicker from '../components/layout/PriceTicker';

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PriceTicker />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-[#fdfdfd]">
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-slate-800">
              Welcome back, <span className="text-sky-600">EcoTrader</span>
            </h1>
            <div className="flex items-center space-x-4">
              <button className="px-5 py-2.5 bg-slate-800 text-white rounded-xl font-medium hover:bg-slate-700 transition-colors shadow-sm">
                Connect Wallet
              </button>
            </div>
          </header>
          
          {/* Fix: Ensure Outlet is imported from react-router-dom to render nested routes */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
