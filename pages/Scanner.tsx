
import React, { useState, useRef } from 'react';
import { analyzeWasteImage } from '../services/gemini';
import { AIAnalysisResult } from '../types';

const Scanner: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImage(base64);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setAnalyzing(true);
    try {
      const base64Data = image.split(',')[1];
      const data = await analyzeWasteImage(base64Data);
      setResult(data);
    } catch (err) {
      alert("Failed to analyze image. Ensure your API key is configured.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="glass p-8 rounded-[40px] shadow-2xl overflow-hidden relative border-white/60">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="relative group">
            <div className={`aspect-square rounded-3xl border-4 border-dashed border-sky-100 flex items-center justify-center overflow-hidden bg-slate-50 transition-all ${image ? 'border-sky-500' : ''}`}>
              {image ? (
                <div className="relative w-full h-full">
                  <img src={image} className="w-full h-full object-cover" alt="Waste" />
                  {analyzing && (
                    <div className="absolute inset-0 bg-sky-500/20">
                      <div className="absolute top-0 left-0 w-full h-1 bg-sky-500 shadow-[0_0_15px_#0ea5e9] animate-bounce" style={{ animationDuration: '3s' }}></div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center p-6 cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  <div className="w-16 h-16 bg-sky-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-sky-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  </div>
                  <p className="font-bold text-slate-700">Upload Waste Image</p>
                </div>
              )}
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
            {image && !analyzing && !result && (
              <button onClick={handleAnalyze} className="absolute inset-0 bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl backdrop-blur-sm">
                <span className="bg-sky-500 px-6 py-3 rounded-full font-bold shadow-xl">START ANALYSIS</span>
              </button>
            )}
          </div>

          <div className="flex flex-col justify-center">
            {analyzing ? (
              <div className="space-y-6 animate-pulse text-sky-600 font-bold italic">Processing request...</div>
            ) : result ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Analysis Successful</h3>
                  <h2 className="text-4xl font-black text-slate-800">{result.identifiedType}</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Quality Grade</p>
                    <p className="text-xl font-bold text-slate-800">{result.quality}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Value (per kg)</p>
                    <p className="text-xl font-bold text-emerald-600">${result.estimatedValue.toFixed(2)}</p>
                  </div>
                </div>
                <button className="w-full py-4 bg-slate-800 text-white rounded-2xl font-bold hover:bg-slate-700 transition-all shadow-xl">
                  MINT PLASTIC CREDITS
                </button>
              </div>
            ) : (
              <div className="text-slate-400 space-y-4">
                <h2 className="text-2xl font-bold text-slate-600">AI Classifier</h2>
                <p className="text-sm">Identifies plastic polymers and quality instantly via Gemini AI.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
