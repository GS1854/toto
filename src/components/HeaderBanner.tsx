import React, { useState } from 'react';
import { NEXT_DRAW_INFO } from '../data/totoData';
import { PlayCircle, ArrowLeft, Info, Sparkles, X } from 'lucide-react';

interface HeaderBannerProps {
  onOpenLiveDraw: () => void;
  onResetToHome: () => void;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({ onOpenLiveDraw, onResetToHome }) => {
  const [showPromoDetails, setShowPromoDetails] = useState(false);

  return (
    <header className="mb-8">
      {/* Promotional Banner Image with Geometric Frame */}
      <div 
        className="relative group cursor-pointer overflow-hidden rounded-none shadow-xs border border-slate-300 mb-6 bg-slate-900"
        onClick={() => setShowPromoDetails(true)}
        title="Click to view National Day Draw Promotion Details"
        id="promo-banner-card"
      >
        <img
          src={NEXT_DRAW_INFO.promoBannerUrl}
          alt="National Day Draw Promo - Singapore TOTO"
          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.005]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3 bg-slate-900/90 border border-slate-700 text-white text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-none flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
          <Info className="w-3.5 h-3.5 text-indigo-400" />
          <span>Promo Info</span>
        </div>
      </div>

      {/* Top Navigation Action Buttons with Geometric Balance styling */}
      <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-6">
        <button
          id="btn-back-home"
          onClick={onResetToHome}
          className="border-2 border-slate-900 bg-white hover:bg-slate-900 text-slate-900 hover:text-white font-bold py-3 px-6 rounded-none text-xs uppercase tracking-widest flex items-center gap-2.5 transition-all shadow-2xs active:scale-[0.99]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Lottery Home</span>
        </button>

        <button
          id="btn-live-broadcast"
          onClick={onOpenLiveDraw}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-none text-xs uppercase tracking-widest flex items-center gap-2.5 transition-all border-2 border-indigo-600 shadow-2xs active:scale-[0.99]"
        >
          <PlayCircle className="w-4 h-4 text-white" />
          <span>Watch Live Draw (开彩直播)</span>
        </button>
      </div>

      {/* Promotion Details Modal */}
      {showPromoDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-none max-w-lg w-full p-6 md:p-8 shadow-2xl relative border-2 border-slate-900 animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setShowPromoDetails(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-1.5 rounded-none hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 text-slate-900 font-bold text-lg mb-4 pb-3 border-b border-slate-200">
              <div className="w-6 h-6 bg-indigo-600 rounded-none flex items-center justify-center">
                <div className="w-2 h-2 bg-white rotate-45"></div>
              </div>
              <span className="uppercase tracking-tight">National Day Draw 2026</span>
            </div>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="p-4 bg-indigo-50 border-l-4 border-indigo-600 text-indigo-900 font-medium">
                <div className="text-[10px] font-mono uppercase tracking-widest text-indigo-600 font-bold mb-1">Jackpot Target</div>
                <div className="text-2xl font-extrabold text-indigo-950 font-mono">$5,000,000 <span className="text-xs font-normal text-indigo-700">ESTIMATED</span></div>
              </div>
              <div className="space-y-2 text-xs leading-relaxed text-slate-600">
                <p>
                  <strong className="text-slate-900">Draw Date & Time:</strong> Friday, 07 August 2026, 21:30 SGT (Live Draw at Singapore Pools Building).
                </p>
                <p>
                  <strong className="text-slate-900">Participation:</strong> Purchase any TOTO ticket (minimum $10 single receipt) at Singapore Pools branches or authorized retailers between 1 Aug 2026 and 7 Aug 2026.
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-500 font-mono text-[11px]">
                  <li>Prizes worth over $250,000 in lucky draw luxury car & vouchers.</li>
                  <li>Group 1 jackpot snowballs up to 4 consecutive draws if not won.</li>
                  <li>Live draw broadcast streamed online at 21:30 SGT.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowPromoDetails(false)}
                className="border-2 border-slate-900 bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest transition-colors"
              >
                Close 了解
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

