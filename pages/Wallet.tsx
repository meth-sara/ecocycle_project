
import React from 'react';
import { MOCK_TRANSACTIONS } from '../config/constants';
import { formatCurrency } from '../lib/utils';

const Wallet: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="relative overflow-hidden rounded-[40px] p-12 eco-gradient text-white shadow-2xl">
        <div className="relative z-10">
          <p className="text-sm font-bold uppercase tracking-[0.3em] opacity-80 mb-2">Total Balance</p>
          <h2 className="text-6xl font-black">500.24 <span className="text-2xl font-medium opacity-60">ECO</span></h2>
          <p className="text-lg mt-4 font-medium opacity-90">≈ {formatCurrency(560.27)}</p>
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden border-white/60">
        <table className="w-full">
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Hash</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Type</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {MOCK_TRANSACTIONS.map((tx) => (
              <tr key={tx.id}>
                <td className="px-6 py-6 font-mono text-sm text-sky-600">{tx.hash}</td>
                <td className="px-6 py-6 font-bold">{tx.type}</td>
                <td className="px-6 py-6 font-bold text-slate-800">{tx.amount} ECO</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Wallet;
