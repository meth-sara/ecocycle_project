
import { PlasticType, CreditListing, Transaction } from '../types';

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
