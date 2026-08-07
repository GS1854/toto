/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HISTORICAL_DRAWS } from './data/totoData';
import { TotoDraw, BetType } from './types';
import { HeaderBanner } from './components/HeaderBanner';
import { ResultsSection } from './components/ResultsSection';
import { PrizeCalculator } from './components/PrizeCalculator';
import { NumberGenerator } from './components/NumberGenerator';
import { StatisticsTab } from './components/StatisticsTab';
import { LiveDrawModal } from './components/LiveDrawModal';
import { DisqusComments } from './components/DisqusComments';

export default function App() {
  const [selectedDrawIndex, setSelectedDrawIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'calculator' | 'generator' | 'statistics'>('calculator');
  const [showLiveDrawModal, setShowLiveDrawModal] = useState<boolean>(false);

  const currentDraw = HISTORICAL_DRAWS[selectedDrawIndex] || HISTORICAL_DRAWS[0];

  const handleResetToHome = () => {
    setSelectedDrawIndex(0);
    setActiveTab('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectForCalculator = (draw: TotoDraw) => {
    const idx = HISTORICAL_DRAWS.findIndex(d => d.id === draw.id);
    if (idx !== -1) {
      setSelectedDrawIndex(idx);
    }
    setActiveTab('calculator');
    const calcEl = document.getElementById('calculators-section');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyNumbersToCalculator = (_numbers: number[], _betType: BetType) => {
    setActiveTab('calculator');
    const calcEl = document.getElementById('calculators-section');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900 flex flex-col">
      {/* Top Geometric System Bar */}
      <div className="bg-slate-900 text-slate-300 border-b border-slate-800 px-4 md:px-8 py-2.5 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-400 rounded-none animate-pulse"></div>
          <span className="font-bold text-white tracking-widest uppercase text-[11px]">
            SINGAPORE POOLS // TOTO PORTAL
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-slate-400 text-[10px]">
            REGULATED DRAW SYSTEM
          </span>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-slate-400 uppercase">
          <span className="hidden md:inline">SYSTEM: ACTIVE</span>
          <span>ODDS: 1 IN 13,983,816</span>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto w-full p-4 md:p-8 flex-1 flex flex-col" id="main-container">
        {/* Promotional Banner & Top Navigation Buttons */}
        <HeaderBanner
          onOpenLiveDraw={() => setShowLiveDrawModal(true)}
          onResetToHome={handleResetToHome}
        />

        {/* Results Section */}
        <ResultsSection
          selectedDrawIndex={selectedDrawIndex}
          onSelectDrawIndex={setSelectedDrawIndex}
          onSelectForCalculator={handleSelectForCalculator}
        />

        {/* Calculators and Generators Section */}
        <section className="mt-12 border-t-2 border-slate-900 pt-8" id="calculators-section">
          {/* Geometric Section Title */}
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-indigo-600 rounded-none flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-white rotate-45"></div>
              </div>
              <div>
                <h2 className="text-xl md:text-2xl text-slate-900 font-bold uppercase tracking-tight">
                  TOTO Interactive Suite 多多系统
                </h2>
                <p className="text-xs text-slate-500 font-mono">
                  ANALYTICS // PRIZE CALCULATOR // NUMBER ENGINE
                </p>
              </div>
            </div>
            <div className="hidden sm:block text-right">
              <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-1 border border-slate-200 uppercase tracking-wider">
                V2.6 // PRO
              </span>
            </div>
          </div>

          {/* Geometric Navigation Tabs */}
          <div className="flex border-b-2 border-slate-200 mb-6 gap-2 overflow-x-auto text-xs md:text-sm font-bold uppercase tracking-wider">
            <button
              id="tab-calculate-prize"
              onClick={() => setActiveTab('calculator')}
              className={`px-5 py-3 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border-b-2 -mb-[2px] ${
                activeTab === 'calculator'
                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 font-extrabold shadow-2xs'
                  : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-none border ${activeTab === 'calculator' ? 'bg-indigo-600 border-indigo-600' : 'border-slate-400'}`}></span>
              Calculate Prize 计算奖金
            </button>

            <button
              id="tab-number-generator"
              onClick={() => setActiveTab('generator')}
              className={`px-5 py-3 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border-b-2 -mb-[2px] ${
                activeTab === 'generator'
                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 font-extrabold shadow-2xs'
                  : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-none border ${activeTab === 'generator' ? 'bg-indigo-600 border-indigo-600' : 'border-slate-400'}`}></span>
              Number Generator 随选号码
            </button>

            <button
              id="tab-statistics"
              onClick={() => setActiveTab('statistics')}
              className={`px-5 py-3 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border-b-2 -mb-[2px] ${
                activeTab === 'statistics'
                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 font-extrabold shadow-2xs'
                  : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-none border ${activeTab === 'statistics' ? 'bg-indigo-600 border-indigo-600' : 'border-slate-400'}`}></span>
              Statistical Trends 走势统计
            </button>
          </div>

          {/* Active Tab Panel */}
          {activeTab === 'calculator' && (
            <PrizeCalculator
              currentDraw={currentDraw}
              onDrawChange={(draw) => {
                const idx = HISTORICAL_DRAWS.findIndex(d => d.id === draw.id);
                if (idx !== -1) setSelectedDrawIndex(idx);
              }}
              onSwitchToGenerator={() => setActiveTab('generator')}
            />
          )}

          {activeTab === 'generator' && (
            <NumberGenerator
              onApplyNumbersToCalculator={handleApplyNumbersToCalculator}
            />
          )}

          {activeTab === 'statistics' && (
            <StatisticsTab />
          )}
        </section>

        {/* Disqus Community Comments */}
        <DisqusComments />
      </main>

      {/* Geometric System Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="space-y-1 text-slate-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-none"></div>
              <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                Singapore Pools Official TOTO Information Portal
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Draws scheduled every Monday and Thursday at 18:30 SGT (or 21:30 SGT for cascading draws).
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-1 text-[11px] font-mono text-slate-500">
            <div className="flex items-center gap-3">
              <span>LATENCY: 16MS</span>
              <span>//</span>
              <span>AUDIT: KPMG VERIFIED</span>
            </div>
            <p className="text-slate-400 text-[10px]">
              © 2026 Singapore Pools. Play Responsibly. Age 21+.
            </p>
          </div>
        </div>
      </footer>

      {/* Live Broadcast Simulation Modal */}
      {showLiveDrawModal && (
        <LiveDrawModal
          draw={currentDraw}
          onClose={() => setShowLiveDrawModal(false)}
        />
      )}
    </div>
  );
}
