
export enum PlasticType {
  PET = 'PET',
  HDPE = 'HDPE',
  LDPE = 'LDPE',
  PP = 'PP',
  PS = 'PS',
  OTHER = 'OTHER'
}

export interface CreditListing {
  id: string;
  type: PlasticType;
  weight: number; // in kg
  location: string;
  pricePerKg: number;
  quality: 'Grade A' | 'Grade B' | 'Recycled';
  seller: string;
}

export interface Transaction {
  id: string;
  hash: string;
  block: number;
  amount: number;
  type: 'BUY' | 'SELL' | 'MINT';
  timestamp: string;
}

export interface AIAnalysisResult {
  identifiedType: PlasticType;
  quality: string;
  estimatedValue: number;
  confidence: number;
}
