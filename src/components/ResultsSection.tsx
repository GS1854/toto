import React, { useState } from 'react';
import { TotoDraw } from '../types';
import { HISTORICAL_DRAWS, NEXT_DRAW_INFO } from '../data/totoData';
import { ChevronLeft, ChevronRight, MapPin, Eye, Award } from 'lucide-react';

interface ResultsSectionProps {
  selectedDrawIndex: number;
  onSelectDrawIndex: (index: number) => void;
  onSelectForCalculator?: (draw: TotoDraw) => void;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({
  selectedDrawIndex,
  onSelectDrawIndex,
  onSelectForCalculator,
}) => {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [showOutletsModal, setShowOutletsModal] = useState<TotoDraw | null>(null);

  const currentDraw = HISTORICAL_DRAWS[selectedDrawIndex] || HISTORICAL_DRAWS[0];
  const nextDrawIndex = selectedDrawIndex + 1 < HISTORICAL_DRAWS.length ? selectedDrawIndex + 1 : null;
  const prevDrawIndex = selectedDrawIndex > 0 ? selectedDrawIndex - 1 : null;
  const companionDraw = nextDrawIndex !== null ? HISTORICAL_DRAWS[nextDrawIndex] : null;

  const toggleExpand = (drawId: string) => {
    setExpandedCards(prev => ({ ...prev, [drawId]: !prev[drawId] }));
  };

  const formatCurrency = (val: number | null | undefined) => {
    if (val === null || val === undefined) return '-';
    return `$${val.toLocaleString()}`;
  };

  const handleNextPage = () => {
    if (selectedDrawIndex + 1 < HISTORICAL_DRAWS.length) {
      onSelectDrawIndex(selectedDrawIndex + 1);
    }
  };

  const handlePrevPage = () => {
    if (selectedDrawIndex > 0) {
      onSelectDrawIndex(selectedDrawIndex - 1);
    }
  };

  const renderCard = (draw: TotoDraw, isMain: boolean = true) => {
    const isExpanded = expandedCards[draw.id] || false;
    const group1Share = draw.winningShares.find(s => s.prizeGroup === 'Group 1');

    return (
      <div 
        key={draw.id} 
        className="border-2 border-slate-900 rounded-none overflow-hidden bg-white shadow-xs flex flex-col justify-between"
        id={`draw-card-${draw.drawNo}`}
      >
        <div>
          {/* Header */}
          <div className="bg-slate-900 text-white flex justify-between items-center px-4 py-3 font-mono font-bold text-xs uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-400 rounded-none"></span>
              <span>{draw.drawDate}</span>
            </div>
            <span className="border-l border-slate-700 pl-3 text-slate-300">Draw #{draw.drawNo}</span>
          </div>

          {/* Winning Numbers Bar */}
          <div className="bg-slate-800 text-slate-200 text-center py-2 text-[11px] font-mono font-bold uppercase tracking-widest border-b border-slate-700">
            Winning Numbers (中奖号码)
          </div>

          {/* Winning Numbers Grid (6 items) */}
          <div className="grid grid-cols-6 border-b border-slate-200 font-mono font-extrabold text-base md:text-lg">
            {draw.winningNumbers.map((num, idx) => (
              <div
                key={idx}
                className={`py-3 text-center transition-colors ${
                  idx < 5 ? 'border-r border-slate-200' : ''
                } ${idx % 2 === 0 ? 'bg-slate-50 text-slate-900' : 'bg-white text-slate-900'}`}
              >
                {num}
              </div>
            ))}
          </div>

          {/* Additional Number Bar */}
          <div className="bg-slate-800 text-slate-200 text-center py-2 text-[11px] font-mono font-bold uppercase tracking-widest border-b border-slate-700">
            Additional Number (特别号码)
          </div>

          {/* Additional Number Cell */}
          <div className="py-3 text-center border-b border-slate-200 bg-indigo-50/70 font-mono font-extrabold text-base md:text-lg text-indigo-700">
            {draw.additionalNumber}
          </div>

          {/* Group 1 Prize Bar */}
          <div className="bg-slate-800 text-slate-200 text-center py-2 text-[11px] font-mono font-bold uppercase tracking-widest border-b border-slate-700">
            Group 1 Prize (首奖奖金)
          </div>

          {/* Group 1 Prize Cell */}
          <div className="py-3 text-center border-b border-slate-200 bg-white font-mono font-extrabold text-base md:text-lg text-slate-900">
            {formatCurrency(draw.group1Prize)}
          </div>

          {/* Winning Shares Bar */}
          <div className="bg-slate-800 text-slate-200 text-center py-2 text-[11px] font-mono font-bold uppercase tracking-widest border-b border-slate-700">
            Winning Shares (中奖份数)
          </div>

          {/* Winning Shares Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono text-center">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 text-slate-600 font-bold uppercase">
                  <th className="py-2.5 px-2 w-1/3 text-[10px] tracking-wider">Prize Group</th>
                  <th className="py-2.5 px-2 w-1/3 border-l border-slate-200 text-[10px] tracking-wider">Share Amount</th>
                  <th className="py-2.5 px-2 w-1/3 border-l border-slate-200 text-[10px] tracking-wider">Winning Shares</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200 bg-white hover:bg-indigo-50/40 transition-colors">
                  <td className="py-2.5 px-2 font-bold text-slate-900">Group 1</td>
                  <td className="py-2.5 px-2 border-l border-slate-200 font-bold text-indigo-600">
                    {formatCurrency(group1Share?.shareAmount)}
                  </td>
                  <td className="py-2.5 px-2 border-l border-slate-200 font-bold text-slate-900">
                    {group1Share?.numWinningShares ?? '-'}
                  </td>
                </tr>

                {/* Expanded full prize tiers (Group 2 - Group 7) */}
                {isExpanded && draw.winningShares.slice(1).map((share, sIdx) => (
                  <tr 
                    key={sIdx}
                    className={`border-b border-slate-200 ${sIdx % 2 === 0 ? 'bg-slate-50/70' : 'bg-white'} text-xs`}
                  >
                    <td className="py-2.5 px-2 text-left pl-3">
                      <span className="font-bold text-slate-800">{share.prizeGroup}</span>
                      <span className="block text-[10px] text-slate-500 font-sans">{share.prizeDescription}</span>
                    </td>
                    <td className="py-2.5 px-2 border-l border-slate-200 font-medium text-slate-700">
                      {formatCurrency(share.shareAmount)}
                    </td>
                    <td className="py-2.5 px-2 border-l border-slate-200 font-medium text-slate-700">
                      {share.numWinningShares ? share.numWinningShares.toLocaleString() : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="bg-slate-50 p-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <button
            onClick={() => toggleExpand(draw.id)}
            className="text-indigo-600 hover:text-indigo-800 font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isExpanded ? 'Hide Tiers (2–7)' : 'View All Tiers (1–7)'}</span>
          </button>

          {draw.winningOutlets && draw.winningOutlets.length > 0 && (
            <button
              onClick={() => setShowOutletsModal(draw)}
              className="text-slate-600 hover:text-slate-900 flex items-center gap-1 font-bold uppercase tracking-wider cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-600" />
              <span>Outlets ({draw.winningOutlets.length})</span>
            </button>
          )}

          {onSelectForCalculator && (
            <button
              onClick={() => onSelectForCalculator(draw)}
              className="ml-auto text-emerald-700 hover:text-emerald-900 font-bold uppercase tracking-wider cursor-pointer"
            >
              Calculate Prize →
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="mb-10" id="results-section">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-slate-900 rounded-none flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-indigo-400 rotate-45"></div>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight uppercase">
            Official Results // 开彩结果
          </h1>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest hidden sm:inline">
            ARCHIVE: ACTIVE
          </span>
        </div>
      </div>

      {/* Next Draw Info & Date Selector */}
      <div className="bg-white border-2 border-slate-200 p-4 md:p-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        {/* Next Draw Details */}
        <div className="flex flex-wrap items-center gap-6">
          <div className="bg-indigo-600 text-white font-mono font-extrabold text-2xl md:text-3xl px-4 py-2 tracking-widest select-none">
            TOTO
          </div>
          <div className="space-y-1 font-mono text-xs">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">NEXT JACKPOT</span>
              <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200 font-extrabold text-sm md:text-base">
                ${NEXT_DRAW_INFO.estimatedJackpot.toLocaleString()} EST
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">NEXT DRAW DATE</span>
              <span className="text-slate-900 font-bold">{NEXT_DRAW_INFO.date}</span>
            </div>
          </div>
        </div>

        {/* Draw Date Dropdown & Pagination Controls */}
        <div className="flex items-end gap-2 w-full md:w-auto">
          <div className="flex flex-col gap-1 w-full md:w-auto">
            <label className="font-bold text-[10px] font-mono uppercase tracking-widest text-slate-600" htmlFor="draw-date-select">
              Select Draw Date
            </label>
            <select
              id="draw-date-select"
              value={selectedDrawIndex}
              onChange={(e) => onSelectDrawIndex(Number(e.target.value))}
              className="border-2 border-slate-300 rounded-none px-3 py-2 min-w-[230px] bg-white shadow-2xs text-xs font-mono font-bold text-slate-900 focus:outline-hidden focus:border-slate-900 cursor-pointer"
            >
              {HISTORICAL_DRAWS.map((draw, idx) => (
                <option key={draw.id} value={idx}>
                  {draw.drawDate} (Draw #{draw.drawNo})
                </option>
              ))}
            </select>
          </div>

          {/* Prev / Next buttons for browsing */}
          <div className="flex gap-1">
            <button
              onClick={handlePrevPage}
              disabled={prevDrawIndex === null}
              title="Newer draw"
              className="border-2 border-slate-300 hover:border-slate-900 rounded-none p-2 bg-white disabled:opacity-30 disabled:cursor-not-allowed text-slate-900 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextPage}
              disabled={nextDrawIndex === null}
              title="Older draw"
              className="border-2 border-slate-300 hover:border-slate-900 rounded-none p-2 bg-white disabled:opacity-30 disabled:cursor-not-allowed text-slate-900 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Cards Side-by-Side with Navigation Indicator */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Main Selected Draw Card */}
          {renderCard(currentDraw, true)}

          {/* Companion Draw Card (Previous Draw) or Placeholder */}
          {companionDraw ? (
            renderCard(companionDraw, false)
          ) : (
            <div className="border-2 border-dashed border-slate-300 rounded-none p-8 flex flex-col items-center justify-center text-center text-slate-400 bg-slate-50 font-mono">
              <Award className="w-12 h-12 text-slate-300 mb-2" />
              <p className="text-xs font-bold uppercase tracking-wider">End of archived records</p>
              <button 
                onClick={() => onSelectDrawIndex(0)}
                className="mt-4 border border-slate-900 bg-slate-900 text-white px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-slate-800"
              >
                Return to Latest
              </button>
            </div>
          )}
        </div>

        {/* Decorative navigation arrow */}
        {nextDrawIndex !== null && (
          <button
            onClick={handleNextPage}
            title="View earlier draws"
            className="hidden lg:flex absolute -right-10 top-1/2 -translate-y-1/2 w-8 h-16 items-center justify-center text-slate-400 hover:text-slate-900 text-4xl font-light hover:scale-110 transition-transform cursor-pointer"
          >
            &gt;
          </button>
        )}
      </div>

      {/* Rounding Footnote */}
      <div className="mt-4 text-[11px] font-mono text-slate-500 flex items-center gap-2">
        <span className="w-1.5 h-1.5 bg-slate-400"></span>
        <span>Group 1 prize and total share amount for Group 1 may differ due to rounding.</span>
      </div>

      {/* Winning Outlets Modal */}
      {showOutletsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-none max-w-lg w-full p-6 md:p-8 shadow-2xl relative border-2 border-slate-900 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-900 uppercase tracking-tight">
                  Winning Outlets // 中奖地点
                </h3>
                <p className="text-xs font-mono text-slate-500">
                  {showOutletsModal.drawDate} | DRAW #{showOutletsModal.drawNo}
                </p>
              </div>
              <button
                onClick={() => setShowOutletsModal(null)}
                className="text-slate-400 hover:text-slate-900 text-base font-bold p-1 rounded-none hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1 font-mono text-xs">
              {showOutletsModal.winningOutlets && showOutletsModal.winningOutlets.length > 0 ? (
                showOutletsModal.winningOutlets.map((outlet, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-none border text-xs ${
                      outlet.isJackpot ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>{outlet.outlet}</span>
                      {outlet.isJackpot && (
                        <span className="text-[10px] bg-amber-600 text-white px-2 py-0.5 font-bold uppercase tracking-wider">
                          JACKPOT WINNER
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 font-sans">{outlet.location}</p>
                    <p className="text-[11px] text-indigo-700 font-bold mt-1">
                      ENTRY: {outlet.ticketType}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 italic text-center py-6">
                  No registered jackpot outlet for this draw (Snowballed or online entries).
                </p>
              )}
            </div>

            <div className="mt-6 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowOutletsModal(null)}
                className="border-2 border-slate-900 bg-slate-900 text-white px-6 py-2 rounded-none text-xs font-bold uppercase tracking-widest hover:bg-slate-800"
              >
                Close 关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
