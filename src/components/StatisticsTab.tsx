import React, { useState } from 'react';
import { HISTORICAL_DRAWS } from '../data/totoData';
import { BarChart3, TrendingUp, Sparkles, Filter } from 'lucide-react';

export const StatisticsTab: React.FC = () => {
  const [filterType, setFilterType] = useState<'all' | 'hot' | 'cold'>('all');

  // Compute frequencies for 1 - maxNumber
  const maxNumber = Math.max(49, ...HISTORICAL_DRAWS.flatMap(d => [...d.winningNumbers, d.additionalNumber]));
  const stats: { number: number; count: number; asMain: number; asAdd: number; lastDrawnDraw: number }[] = [];

  for (let num = 1; num <= maxNumber; num++) {
    let mainCount = 0;
    let addCount = 0;
    let lastDraw = 0;

    HISTORICAL_DRAWS.forEach((draw) => {
      if (draw.winningNumbers.includes(num)) {
        mainCount++;
        if (draw.drawNo > lastDraw) lastDraw = draw.drawNo;
      }
      if (draw.additionalNumber === num) {
        addCount++;
        if (draw.drawNo > lastDraw) lastDraw = draw.drawNo;
      }
    });

    stats.push({
      number: num,
      count: mainCount + addCount,
      asMain: mainCount,
      asAdd: addCount,
      lastDrawnDraw: lastDraw,
    });
  }

  const maxCount = Math.max(...stats.map(s => s.count), 1);

  const filteredStats = stats.filter(s => {
    if (filterType === 'hot') return s.count >= 2;
    if (filterType === 'cold') return s.count <= 1;
    return true;
  });

  return (
    <div className="bg-slate-50 p-4 md:p-8 rounded-none border-2 border-slate-900 shadow-xs" id="statistics-box">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 pb-4 border-b-2 border-slate-200">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-slate-900 rounded-none flex items-center justify-center">
              <div className="w-2 h-2 bg-indigo-400 rotate-45"></div>
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight uppercase">
              Statistical Analysis // 走势统计
            </h3>
          </div>
          <p className="text-xs font-mono text-slate-500 mt-1 pl-9">
            Frequency distribution across latest official Singapore TOTO draws (1–49).
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Filter:</span>
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider cursor-pointer border-2 transition-colors ${
              filterType === 'all'
                ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                : 'bg-white border-slate-300 text-slate-700 hover:border-slate-900'
            }`}
          >
            All (1–49)
          </button>
          <button
            onClick={() => setFilterType('hot')}
            className={`px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider cursor-pointer border-2 transition-colors ${
              filterType === 'hot'
                ? 'bg-amber-600 text-white border-amber-600 shadow-2xs'
                : 'bg-white border-slate-300 text-slate-700 hover:border-slate-900'
            }`}
          >
            Hot (≥2)
          </button>
          <button
            onClick={() => setFilterType('cold')}
            className={`px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider cursor-pointer border-2 transition-colors ${
              filterType === 'cold'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                : 'bg-white border-slate-300 text-slate-700 hover:border-slate-900'
            }`}
          >
            Cold (≤1)
          </button>
        </div>
      </div>

      {/* Grid of Number Frequency Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 font-mono">
        {filteredStats.map((item) => {
          const percentage = (item.count / maxCount) * 100;
          const isHot = item.count >= 2;

          return (
            <div
              key={item.number}
              className="bg-white p-3 rounded-none border-2 border-slate-200 shadow-2xs flex flex-col justify-between hover:border-slate-900 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-none bg-slate-900 text-white font-extrabold text-xs flex items-center justify-center border border-slate-950">
                  {item.number}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-none border ${
                    isHot
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {item.count} {item.count === 1 ? 'hit' : 'hits'}
                </span>
              </div>

              {/* Mini progress bar */}
              <div className="w-full bg-slate-100 h-2 rounded-none overflow-hidden my-2.5 border border-slate-200">
                <div
                  className={`h-full ${isHot ? 'bg-amber-500' : 'bg-indigo-600'}`}
                  style={{ width: `${Math.max(percentage, 10)}%` }}
                />
              </div>

              <div className="text-[10px] text-slate-500 flex justify-between font-mono">
                <span>Main: {item.asMain}</span>
                <span>Add: {item.asAdd}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
