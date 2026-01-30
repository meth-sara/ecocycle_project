
import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Impact3D from '../components/three-d/Impact3D';

const Impact: React.FC = () => {
  const [level, setLevel] = useState(300);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tight">The Biosphere</h2>
          <p className="text-slate-500 font-medium">Visualizing marine life recovery.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 h-[600px] glass rounded-[40px] overflow-hidden relative bg-slate-900 border-none">
           <Canvas>
             <Impact3D creditLevel={level} />
           </Canvas>
           
           <div className="absolute top-8 right-8 space-y-4">
              <button 
                onClick={() => setLevel(prev => Math.min(prev + 100, 1000))}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-white/10"
              >
                +
              </button>
              <button 
                onClick={() => setLevel(prev => Math.max(prev - 100, 0))}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-white/10"
              >
                -
              </button>
           </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800">Global Milestones</h3>
          <div className="space-y-4">
            <div className="glass p-5 rounded-2xl border-white/40">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold text-slate-700">Ocean Cleanup</span>
                <span className="text-xs font-bold text-slate-400">85%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full">
                <div className="bg-emerald-500 h-2 rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Impact;
