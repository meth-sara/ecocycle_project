
import React from 'react';
import { CreditListing } from '../../types';
import { formatCurrency } from '../../lib/utils';

interface ListingCardProps {
  listing: CreditListing;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing }) => (
  <div className="glass p-5 rounded-3xl group hover:shadow-xl transition-all border-white/40">
    <div className="flex justify-between items-start mb-4">
      <span className="px-3 py-1 bg-sky-100 text-sky-600 rounded-lg text-xs font-bold uppercase">{listing.type}</span>
      <span className="text-xs text-slate-400 font-medium">{listing.location}</span>
    </div>
    <div className="mb-4">
      <h4 className="text-2xl font-bold text-slate-800">{listing.weight} <span className="text-base font-normal text-slate-400">kg</span></h4>
      <p className="text-sm text-slate-500 mt-1">{listing.quality} Verification</p>
    </div>
    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
      <div>
        <p className="text-[10px] text-slate-400 font-bold uppercase">Price</p>
        <p className="text-lg font-bold text-emerald-600">{formatCurrency(listing.weight * listing.pricePerKg)}</p>
      </div>
      <button className="p-2.5 bg-sky-500 text-white rounded-xl group-hover:bg-emerald-500 transition-colors shadow-lg shadow-sky-100 group-hover:shadow-emerald-100">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
      </button>
    </div>
  </div>
);

export default ListingCard;
