
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import Earth3D from '../components/three-d/Earth3D';
import StatCard from '../components/common/StatCard';
import ListingCard from '../features/market/ListingCard';
import { MOCK_LISTINGS, PRICE_HISTORY } from '../config/constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Hero 3D Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass h-[400px] rounded-3xl relative overflow-hidden bg-slate-900 border-none">
          <Canvas camera={{ position: [0, 0, 8] }}>
            <Earth3D />
          </Canvas>
          <div className="absolute top-8 left-8 p-6 glass border-white/10 text-white rounded-2xl max-w-xs pointer-events-none">
            <h2 className="text-xl font-bold mb-2">Global Impact View</h2>
            <p className="text-sm opacity-80">Real-time visualization of verified plastic credits across the globe.</p>
          </div>
        </div>

        <div className="glass p-6 rounded-3xl space-y-6">
          <h3 className="font-bold text-slate-800">Market Price Trends</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PRICE_HISTORY}>
                <defs>
                  <linearGradient id="colorPet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'white', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  itemStyle={{ color: '#0ea5e9', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="PET" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorPet)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <StatCard label="Total Recycled" value="1,240" unit="Tons" delta="▲ 8.2%" />
        <StatCard label="Carbon Offset" value="482" unit="MtCO₂" delta="▲ 12.5%" />
        <StatCard label="Collectors" value="8.5k" unit="Verified" delta="▲ 2.1%" />
        <StatCard label="Token Value" value="1.12" unit="USD" delta="▲ 4.2%" />
      </div>

      {/* Active Listings */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Recent Credit Listings</h2>
          <button className="text-sky-600 text-sm font-semibold hover:underline">View All Market</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_LISTINGS.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
