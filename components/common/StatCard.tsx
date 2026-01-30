
import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  unit: string;
  delta: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, delta }) => (
  <div className="glass p-5 rounded-2xl border border-white/50 shadow-sm">
    <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">{label}</p>
    <div className="flex items-baseline space-x-1 mt-1">
      <span className="text-2xl font-bold text-slate-800">{value}</span>
      <span className="text-sm font-semibold text-slate-400">{unit}</span>
    </div>
    <p className="text-xs font-bold text-emerald-500 mt-2">{delta} from last month</p>
  </div>
);

export default StatCard;
