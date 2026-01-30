
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Icons } from '../constants';

// Fix: SidebarLinkProps and NavLink for standard react-router-dom v6 navigation
interface SidebarLinkProps {
  to: string;
  children: React.ReactNode;
  icon: React.ElementType;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ to, children, icon: Icon }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center space-x-3 p-3 rounded-xl transition-all ${
        isActive 
          ? 'bg-sky-500 text-white shadow-lg shadow-sky-200' 
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
      }`
    }
  >
    <Icon />
    <span className="font-medium">{children}</span>
  </NavLink>
);

const PriceTicker = () => (
  <div className="bg-slate-900 text-xs py-1.5 overflow-hidden whitespace-nowrap">
    <div className="flex animate-scroll space-x-12 items-center text-slate-300">
      <span>PET: <span className="text-sky-400 font-bold">$0.52/kg</span> <span className="text-emerald-400">▲ 2.4%</span></span>
      <span>HDPE: <span className="text-sky-400 font-bold">$0.31/kg</span> <span className="text-rose-400">▼ 0.8%</span></span>
      <span>LDPE: <span className="text-sky-400 font-bold">$0.25/kg</span> <span className="text-emerald-400">▲ 1.1%</span></span>
      <span>PP: <span className="text-sky-400 font-bold">$0.28/kg</span> <span className="text-emerald-400">▲ 0.5%</span></span>
      <span>ECO Token: <span className="text-emerald-400 font-bold">$1.12</span> <span className="text-emerald-400">▲ 4.2%</span></span>
      {/* Duplicating for seamless loop */}
      <span>PET: <span className="text-sky-400 font-bold">$0.52/kg</span> <span className="text-emerald-400">▲ 2.4%</span></span>
      <span>HDPE: <span className="text-sky-400 font-bold">$0.31/kg</span> <span className="text-rose-400">▼ 0.8%</span></span>
    </div>
  </div>
);

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PriceTicker />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 glass border-r border-slate-200 flex flex-col p-6 space-y-8 sticky top-0 h-screen">
          <div className="flex items-center space-x-3 text-sky-600">
            <div className="p-2 bg-sky-100 rounded-lg">
              <Icons.Leaf />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-800">EcoCycle</span>
          </div>

          <nav className="flex-1 space-y-2">
            <SidebarLink to="/" icon={Icons.Dashboard}>Dashboard</SidebarLink>
            <SidebarLink to="/scanner" icon={Icons.Scanner}>AI Scanner</SidebarLink>
            <SidebarLink to="/impact" icon={Icons.Impact}>Impact Hub</SidebarLink>
            <SidebarLink to="/wallet" icon={Icons.Wallet}>Credit Wallet</SidebarLink>
          </nav>

          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <p className="text-xs text-emerald-600 font-semibold mb-1 uppercase tracking-wider">Your Impact</p>
            <p className="text-xl font-bold text-slate-800">12.5 kg CO₂</p>
            <div className="w-full bg-emerald-200 h-1.5 rounded-full mt-2">
              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>
        </aside>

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
          
          {/* Fix: Outlet is used to render children components in nested routes */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
