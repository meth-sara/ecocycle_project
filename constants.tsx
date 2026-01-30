
import React from 'react';
import { PlasticType, CreditListing, Transaction } from './types';

export const MOCK_LISTINGS: CreditListing[] = [
  { id: '1', type: PlasticType.PET, weight: 500, location: 'Colombo, LK', pricePerKg: 0.50, quality: 'Grade A', seller: 'OceanClean Corp' },
  { id: '2', type: PlasticType.HDPE, weight: 1200, location: 'Jakarta, ID', pricePerKg: 0.35, quality: 'Grade B', seller: 'ReCycle Asia' },
  { id: '3', type: PlasticType.PET, weight: 350, location: 'Mumbai, IN', pricePerKg: 0.48, quality: 'Grade A', seller: 'GreenNodes' },
  { id: '4', type: PlasticType.PP, weight: 800, location: 'Bangkok, TH', pricePerKg: 0.28, quality: 'Recycled', seller: 'ThaiPlastic Lab' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', hash: '0x8f3a...2e1', block: 14201, amount: 250, type: 'BUY', timestamp: '2023-11-01 14:20' },
  { id: 't2', hash: '0x4b1c...9a2', block: 14195, amount: 1500, type: 'MINT', timestamp: '2023-11-01 12:45' },
  { id: 't3', hash: '0x2d9e...f5b', block: 14188, amount: 420, type: 'SELL', timestamp: '2023-10-31 09:15' },
];

export const PRICE_HISTORY = [
  { name: 'Mon', PET: 0.45, HDPE: 0.32 },
  { name: 'Tue', PET: 0.48, HDPE: 0.31 },
  { name: 'Wed', PET: 0.50, HDPE: 0.30 },
  { name: 'Thu', PET: 0.47, HDPE: 0.33 },
  { name: 'Fri', PET: 0.51, HDPE: 0.34 },
  { name: 'Sat', PET: 0.50, HDPE: 0.32 },
  { name: 'Sun', PET: 0.52, HDPE: 0.31 },
];

export const Icons = {
  Leaf: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C10.9 14.51 12 15 15 15"/>
    </svg>
  ),
  Wallet: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>
    </svg>
  ),
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  ),
  Scanner: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>
    </svg>
  ),
  Impact: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>
    </svg>
  )
};
