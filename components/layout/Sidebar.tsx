
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Icons } from '../common/Icons';

interface SidebarLinkProps {
  to: string;
  children: React.ReactNode;
  icon: React.ElementType;
}

// Fix: NavLink is standard in react-router-dom v6 for handling active link states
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

const Sidebar: React.FC = () => {
  return (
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
  );
};

export default Sidebar;
