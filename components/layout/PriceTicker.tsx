
import React from 'react';

const PriceTicker: React.FC = () => (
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

export default PriceTicker;
