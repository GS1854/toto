import React, { useState, useEffect } from 'react';
import { TotoDraw, BetOptionCategory, BetType, BoardSelection, OverallPrizeResult } from '../types';
import { BET_TYPES, HISTORICAL_DRAWS } from '../data/totoData';
import { calculateOverallPrizes } from '../utils/totoCalculator';
import { CheckCircle2, RotateCcw, Sparkles, Plus, Trash2, Trophy, HelpCircle, ArrowRight, Dices } from 'lucide-react';

interface PrizeCalculatorProps {
  currentDraw: TotoDraw;
  onDrawChange: (draw: TotoDraw) => void;
  onSwitchToGenerator?: () => void;
}

export const PrizeCalculator: React.FC<PrizeCalculatorProps> = ({
  currentDraw,
  onDrawChange,
  onSwitchToGenerator,
}) => {
  const [category, setCategory] = useState<BetOptionCategory>('toto');
  const [betType, setBetType] = useState<BetType>('ordinary');
  const [itotoUnits, setItotoUnits] = useState<number>(1);
  const [groupShares, setGroupShares] = useState<number>(10);

  // Multi-board state
  const [boards, setBoards] = useState<BoardSelection[]>([
    { id: 'board-1', label: 'Board A (第一组)', numbers: [9, 29, 30, 35, 36, 40], betType: 'ordinary' },
  ]);
  const [activeBoardIndex, setActiveBoardIndex] = useState<number>(0);

  // Calculation output state
  const [calculationResult, setCalculationResult] = useState<OverallPrizeResult | null>(null);
  const [hasCalculated, setHasCalculated] = useState<boolean>(false);
  const [showHelperModal, setShowHelperModal] = useState<boolean>(false);

  // Adjust boards bet type when user changes top-level bet type
  const handleBetTypeChange = (newType: BetType) => {
    setBetType(newType);
    const requiredCount = BET_TYPES[newType].numbersCount;
    setBoards(prev =>
      prev.map(b => ({
        ...b,
        betType: newType,
        numbers: b.numbers.slice(0, requiredCount),
      }))
    );
    setHasCalculated(false);
  };

  const handleCategoryChange = (newCat: BetOptionCategory) => {
    setCategory(newCat);
    if (newCat === 'itoto') {
      handleBetTypeChange('system12');
    }
    setHasCalculated(false);
  };

  const activeBoard = boards[activeBoardIndex] || boards[0];
  const requiredCount = BET_TYPES[activeBoard?.betType || betType].numbersCount;

  // Toggle number on active board
  const toggleNumber = (num: number) => {
    if (!activeBoard) return;
    const current = activeBoard.numbers;
    let next: number[];

    if (current.includes(num)) {
      next = current.filter(n => n !== num);
    } else {
      if (current.length >= requiredCount) {
        // Replace earliest or notify
        return;
      }
      next = [...current, num].sort((a, b) => a - b);
    }

    setBoards(prev =>
      prev.map((b, idx) => (idx === activeBoardIndex ? { ...b, numbers: next } : b))
    );
    setHasCalculated(false);
  };

  // Quick Pick for active board
  const handleQuickPick = () => {
    const nums: number[] = [];
    while (nums.length < requiredCount) {
      const r = Math.floor(Math.random() * 49) + 1;
      if (!nums.includes(r)) nums.push(r);
    }
    nums.sort((a, b) => a - b);

    setBoards(prev =>
      prev.map((b, idx) => (idx === activeBoardIndex ? { ...b, numbers: nums } : b))
    );
    setHasCalculated(false);
  };

  // Clear active board
  const handleClearBoard = () => {
    setBoards(prev =>
      prev.map((b, idx) => (idx === activeBoardIndex ? { ...b, numbers: [] } : b))
    );
    setHasCalculated(false);
  };

  // Add new board
  const handleAddBoard = () => {
    if (boards.length >= 6) return;
    const labels = ['Board A (第一组)', 'Board B (第二组)', 'Board C (第三组)', 'Board D (第四组)', 'Board E (第五组)', 'Board F (第六组)'];
    const nextIdx = boards.length;
    const newBoard: BoardSelection = {
      id: `board-${Date.now()}`,
      label: labels[nextIdx] || `Board ${nextIdx + 1}`,
      numbers: [],
      betType: betType,
    };
    setBoards([...boards, newBoard]);
    setActiveBoardIndex(nextIdx);
    setHasCalculated(false);
  };

  // Remove board
  const handleRemoveBoard = (idxToRemove: number) => {
    if (boards.length <= 1) return;
    const newBoards = boards.filter((_, idx) => idx !== idxToRemove);
    setBoards(newBoards);
    setActiveBoardIndex(Math.max(0, activeBoardIndex - 1));
    setHasCalculated(false);
  };

  // Run calculation
  const handleCalculate = () => {
    // Validate each board has required count
    const incomplete = boards.find(b => b.numbers.length < BET_TYPES[b.betType].numbersCount);
    if (incomplete) {
      alert(`Please select all ${BET_TYPES[incomplete.betType].numbersCount} numbers for ${incomplete.label}.`);
      return;
    }

    const result = calculateOverallPrizes(
      boards,
      currentDraw,
      category,
      groupShares,
      itotoUnits
    );
    setCalculationResult(result);
    setHasCalculated(true);
  };

  // Reset all
  const handleReset = () => {
    setBoards([
      { id: 'board-1', label: 'Board A (第一组)', numbers: [], betType: 'ordinary' },
    ]);
    setActiveBoardIndex(0);
    setBetType('ordinary');
    setCategory('toto');
    setCalculationResult(null);
    setHasCalculated(false);
  };

  return (
    <div className="bg-slate-50 p-4 md:p-8 rounded-none border-2 border-slate-900 shadow-xs" id="prize-calculator-box">
      {/* Top Configuration Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Draw Date Select */}
        <div>
          <label className="block font-bold text-[10px] font-mono uppercase tracking-widest text-slate-700 mb-1.5" htmlFor="calc-draw-date">
            Draw Date // 开彩日期
          </label>
          <select
            id="calc-draw-date"
            value={currentDraw.id}
            onChange={(e) => {
              const d = HISTORICAL_DRAWS.find(item => item.id === e.target.value);
              if (d) {
                onDrawChange(d);
                setHasCalculated(false);
              }
            }}
            className="border-2 border-slate-300 rounded-none px-3 py-2.5 w-full max-w-sm bg-white shadow-2xs text-xs font-mono font-bold text-slate-900 focus:outline-hidden focus:border-slate-900 cursor-pointer"
          >
            {HISTORICAL_DRAWS.map((draw) => (
              <option key={draw.id} value={draw.id}>
                {draw.drawDate} (Draw #{draw.drawNo})
              </option>
            ))}
          </select>
        </div>

        {/* Bet Options Radio Buttons */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block font-bold text-[10px] font-mono uppercase tracking-widest text-slate-700">
              Bet Options // 投注选项
            </label>
            <button
              onClick={() => setShowHelperModal(true)}
              className="text-[11px] font-mono text-indigo-600 hover:text-indigo-800 uppercase tracking-wider flex items-center gap-1 font-bold cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Rules Guide</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-4 md:gap-6 pt-1 text-xs font-mono font-bold text-slate-800">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="radio"
                name="bet_opt"
                value="toto"
                checked={category === 'toto'}
                onChange={() => handleCategoryChange('toto')}
                className="text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
              />
              <span>TOTO (多多)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="radio"
                name="bet_opt"
                value="itoto"
                checked={category === 'itoto'}
                onChange={() => handleCategoryChange('itoto')}
                className="text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
              />
              <span>iTOTO (i多多)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="radio"
                name="bet_opt"
                value="groupToto"
                checked={category === 'groupToto'}
                onChange={() => handleCategoryChange('groupToto')}
                className="text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
              />
              <span>Group TOTO (集体)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Sub-Option Settings */}
      <div className="mb-6 p-4 bg-white rounded-none border border-slate-300 text-xs font-mono">
        {category === 'toto' && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Bet Type // 下注种类:</span>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(BET_TYPES) as BetType[]).map((typeKey) => {
                const info = BET_TYPES[typeKey];
                const isSelected = betType === typeKey;
                return (
                  <button
                    key={typeKey}
                    type="button"
                    onClick={() => handleBetTypeChange(typeKey)}
                    className={`px-3 py-1.5 rounded-none text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white border border-indigo-600 shadow-2xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    {info.name} ({info.numbersCount} nums · ${info.cost})
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {category === 'itoto' && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="font-bold text-indigo-700 uppercase tracking-wider">iTOTO System 12 Unit Bet (28 Units Pool)</span>
              <p className="text-[11px] text-slate-500 font-sans">
                A System 12 entry ($924) split into 28 equal units of $33 each.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="itoto-units" className="font-bold text-[11px] text-slate-700 uppercase">
                Units // 认购单位:
              </label>
              <select
                id="itoto-units"
                value={itotoUnits}
                onChange={(e) => setItotoUnits(Number(e.target.value))}
                className="border-2 border-slate-300 rounded-none px-3 py-1 bg-white text-xs font-mono font-bold"
              >
                {Array.from({ length: 28 }, (_, i) => i + 1).map((u) => (
                  <option key={u} value={u}>
                    {u} Unit{u > 1 ? 's' : ''} (${u * 33})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {category === 'groupToto' && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Bet Type:</span>
              <select
                value={betType}
                onChange={(e) => handleBetTypeChange(e.target.value as BetType)}
                className="border-2 border-slate-300 rounded-none px-3 py-1 bg-white text-xs font-mono font-bold"
              >
                {(Object.keys(BET_TYPES) as BetType[]).map((typeKey) => (
                  <option key={typeKey} value={typeKey}>
                    {BET_TYPES[typeKey].name} (${BET_TYPES[typeKey].cost})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="group-shares" className="font-bold text-[11px] text-slate-700 uppercase">
                Syndicate Shares // 集体份数:
              </label>
              <input
                id="group-shares"
                type="number"
                min="2"
                max="100"
                value={groupShares}
                onChange={(e) => setGroupShares(Math.max(2, Number(e.target.value)))}
                className="w-16 border-2 border-slate-300 rounded-none px-2 py-1 bg-white text-xs font-mono font-bold text-center"
              />
              <span className="text-[11px] text-slate-500 font-sans">members</span>
            </div>
          </div>
        )}
      </div>

      {/* Board Selector Tabs (Board A, Board B, etc.) */}
      <div className="flex items-center justify-between border-b-2 border-slate-900 mb-4 pb-2">
        <div className="flex flex-wrap gap-2">
          {boards.map((b, idx) => {
            const isFull = b.numbers.length === BET_TYPES[b.betType].numbersCount;
            const isActive = idx === activeBoardIndex;
            return (
              <div key={b.id} className="flex items-center">
                <button
                  onClick={() => setActiveBoardIndex(idx)}
                  className={`px-4 py-2 rounded-none text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  <span>{b.label.split(' ')[0]}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-none font-mono ${
                    isFull ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-200'
                  }`}>
                    {b.numbers.length}/{BET_TYPES[b.betType].numbersCount}
                  </span>
                </button>
                {boards.length > 1 && (
                  <button
                    onClick={() => handleRemoveBoard(idx)}
                    title="Remove Board"
                    className="text-slate-400 hover:text-red-600 p-1 text-xs -ml-1 mr-1 cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}

          {boards.length < 6 && (
            <button
              onClick={handleAddBoard}
              className="text-xs font-mono font-bold text-indigo-700 hover:bg-indigo-50 border border-dashed border-indigo-300 px-3 py-1.5 rounded-none flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Add Board</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleQuickPick}
            className="bg-white border-2 border-slate-300 hover:border-slate-900 text-slate-900 px-3 py-1.5 rounded-none text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Dices className="w-3.5 h-3.5 text-indigo-600" />
            <span>Quick Pick</span>
          </button>
          <button
            onClick={handleClearBoard}
            className="text-slate-500 hover:text-red-600 px-2 py-1 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Main Board Interactive Number Grid */}
      <div className="bg-white p-5 rounded-none border-2 border-slate-200 mb-6">
        <div className="flex flex-wrap items-center justify-between mb-4 text-xs font-mono">
          <p className="text-slate-600 font-bold uppercase tracking-wider text-[11px]">
            Select all numbers for active board // 选择每组号码
          </p>
          <div className="text-xs font-bold text-slate-800">
            Selected: <span className="text-indigo-600 font-extrabold text-sm font-mono">{activeBoard?.numbers.length || 0}</span> / {requiredCount} numbers
            {activeBoard?.numbers.length === requiredCount && (
              <span className="ml-2 text-emerald-700 font-bold inline-flex items-center gap-1 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" /> Complete
              </span>
            )}
          </div>
        </div>

        {/* Number Matrix Grid (1 to max number, default 50) */}
        <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-12 gap-1.5 md:gap-2">
          {Array.from({ length: Math.max(50, ...currentDraw.winningNumbers, currentDraw.additionalNumber || 49) }, (_, i) => i + 1).map((num) => {
            const isSelected = activeBoard?.numbers.includes(num);
            const isWinningNumber = currentDraw.winningNumbers.includes(num);
            const isAdditionalNumber = currentDraw.additionalNumber === num;

            return (
              <button
                key={num}
                type="button"
                onClick={() => toggleNumber(num)}
                className={`h-10 rounded-none font-mono font-bold text-xs sm:text-sm flex items-center justify-center transition-all cursor-pointer relative border ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-2xs scale-105 font-extrabold'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                }`}
              >
                <span>{num}</span>
                {/* Visual marker if already calculated */}
                {hasCalculated && isSelected && isWinningNumber && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-none border border-white" title="Main Winning Match" />
                )}
                {hasCalculated && isSelected && isAdditionalNumber && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-none border border-white" title="Additional Number Match" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected numbers chips preview */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Active Selection:</span>
          {activeBoard?.numbers.length === 0 ? (
            <span className="text-slate-400 italic text-[11px]">No numbers picked yet (click grid or use Quick Pick)</span>
          ) : (
            activeBoard?.numbers.map((n) => (
              <span
                key={n}
                className="bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-none border border-indigo-200"
              >
                {n}
              </span>
            ))
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 mb-6">
        <button
          id="btn-calculate"
          onClick={handleCalculate}
          className="border-2 border-indigo-600 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-none font-mono font-bold text-xs uppercase tracking-widest transition-all shadow-2xs active:scale-[0.99] flex items-center gap-2.5 cursor-pointer"
        >
          <Trophy className="w-4 h-4" />
          <span>Calculate Prize // 计算奖金</span>
        </button>

        <button
          id="btn-reset"
          onClick={handleReset}
          className="border-2 border-slate-900 bg-white hover:bg-slate-900 text-slate-900 hover:text-white px-6 py-3 rounded-none font-mono font-bold text-xs uppercase tracking-widest transition-all shadow-2xs active:scale-[0.99] flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset // 重置</span>
        </button>

        {onSwitchToGenerator && (
          <button
            onClick={onSwitchToGenerator}
            className="ml-auto text-indigo-600 hover:text-indigo-800 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 py-3 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Lucky Number Generator →</span>
          </button>
        )}
      </div>

      {/* Calculation Outcome Display */}
      {hasCalculated && calculationResult && (
        <div className="mb-6 p-6 md:p-8 bg-white rounded-none border-2 border-slate-900 shadow-md animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-4 border-b-2 border-slate-200 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono bg-slate-900 text-white px-2.5 py-1 rounded-none font-bold uppercase tracking-wider">
                  Draw #{calculationResult.drawNo} ({calculationResult.drawDate})
                </span>
                <span className="text-xs font-mono text-slate-500 font-bold uppercase">
                  {calculationResult.boards.length} Board{calculationResult.boards.length > 1 ? 's' : ''} Analyzed
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mt-2 uppercase tracking-tight">
                Prize Calculation Report // 计算结果
              </h3>
            </div>

            {/* Total Prize Badge */}
            <div className="text-right">
              <div className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">TOTAL PRIZE WON</div>
              <div className={`text-2xl md:text-3xl font-mono font-extrabold ${
                calculationResult.totalPrizeWon > 0 ? 'text-emerald-700' : 'text-slate-700'
              }`}>
                ${calculationResult.totalPrizeWon.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 p-4 bg-slate-50 rounded-none border border-slate-200 font-mono text-xs">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Total Bet Cost</span>
              <span className="font-bold text-sm text-slate-900">
                ${calculationResult.totalBetCost.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Net Return</span>
              <span className={`font-bold text-sm ${
                calculationResult.netProfitLoss >= 0 ? 'text-emerald-700' : 'text-rose-600'
              }`}>
                {calculationResult.netProfitLoss >= 0 ? '+' : ''}${calculationResult.netProfitLoss.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Winning Combos</span>
              <span className="font-bold text-sm text-indigo-700">
                {calculationResult.totalWinningCombinations} combo{calculationResult.totalWinningCombinations !== 1 ? 's' : ''}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Bet Mode</span>
              <span className="font-bold text-sm uppercase text-slate-900">
                {calculationResult.category}
                {calculationResult.sharesSplit ? ` (${calculationResult.sharesSplit} sh)` : ''}
              </span>
            </div>
          </div>

          {/* Winning Numbers Reference */}
          <div className="mb-5 p-3.5 bg-indigo-50 border border-indigo-200 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-indigo-900 uppercase text-[10px]">Winning Numbers:</span>
              <div className="flex gap-1">
                {currentDraw.winningNumbers.map(n => (
                  <span key={n} className="w-6 h-6 rounded-none bg-slate-900 text-white font-bold flex items-center justify-center text-xs">
                    {n}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-amber-900 uppercase text-[10px]">Additional:</span>
              <span className="w-6 h-6 rounded-none bg-amber-600 text-white font-bold flex items-center justify-center text-xs">
                {currentDraw.additionalNumber}
              </span>
            </div>
          </div>

          {/* Per Board Match Breakdowns */}
          <div className="space-y-4 font-mono">
            {calculationResult.boards.map((b, bIdx) => (
              <div key={bIdx} className="border-2 border-slate-200 rounded-none p-4 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm uppercase">{b.boardLabel}</span>
                    <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 border border-slate-300 font-bold uppercase">
                      {BET_TYPES[b.betType].name} ({b.totalCombinations} combos)
                    </span>
                  </div>
                  <div className="text-sm font-bold">
                    Board Prize: <span className={b.boardPrizeTotal > 0 ? 'text-emerald-700' : 'text-slate-600'}>
                      ${b.boardPrizeTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Number Match Badges */}
                <div className="flex flex-wrap items-center gap-1.5 my-2">
                  {b.selectedNumbers.map((num) => {
                    const isMain = b.matchedMainNumbers.includes(num);
                    const isAdd = num === currentDraw.additionalNumber;
                    return (
                      <span
                        key={num}
                        className={`w-7 h-7 rounded-none font-bold text-xs flex items-center justify-center border ${
                          isMain
                            ? 'bg-emerald-600 text-white border-emerald-700'
                            : isAdd
                            ? 'bg-amber-600 text-white border-amber-700'
                            : 'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                        title={isMain ? 'Matched Main Winning Number' : isAdd ? 'Matched Additional Number' : 'Unmatched'}
                      >
                        {num}
                      </span>
                    );
                  })}
                  <span className="text-xs text-slate-500 ml-2">
                    ({b.matchedMainNumbers.length} main {b.matchedAdditional ? '+ 1 add' : ''})
                  </span>
                </div>

                {/* Tier Wins Table for this board */}
                {b.tierWins.length > 0 ? (
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-xs text-left border border-slate-200">
                      <thead className="bg-slate-100 text-slate-700 font-bold uppercase">
                        <tr>
                          <th className="p-2 text-[10px]">Prize Tier</th>
                          <th className="p-2 text-[10px]">Requirement</th>
                          <th className="p-2 text-center text-[10px]">Winning Combos</th>
                          <th className="p-2 text-right text-[10px]">Unit Prize</th>
                          <th className="p-2 text-right text-[10px]">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {b.tierWins.map((tier, tIdx) => (
                          <tr key={tIdx} className="border-t border-slate-200">
                            <td className="p-2 font-bold text-indigo-700">{tier.tierName}</td>
                            <td className="p-2 text-slate-600 font-sans">{tier.matchRequirement}</td>
                            <td className="p-2 text-center font-bold text-slate-900">{tier.count}</td>
                            <td className="p-2 text-right">${tier.unitPrize.toLocaleString()}</td>
                            <td className="p-2 text-right font-bold text-emerald-700">
                              ${tier.totalPrize.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic mt-2 font-sans">
                    No prize tier matched for this board. (Requires minimum 3 main winning numbers).
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <p className="text-[11px] font-mono text-slate-500 mt-6">
        By using the Prize Calculator above, you agree to the official Singapore Pools Terms and Conditions.
      </p>

      {/* Bet Rules Guide Modal */}
      {showHelperModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-none max-w-xl w-full p-6 md:p-8 shadow-2xl relative border-2 border-slate-900 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <h3 className="font-bold text-lg text-slate-900 uppercase tracking-tight">
                Singapore TOTO Bet Rules & Prize Structure
              </h3>
              <button
                onClick={() => setShowHelperModal(false)}
                className="text-slate-400 hover:text-slate-900 text-base font-bold p-1 rounded-none hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs font-mono text-slate-700">
              <div>
                <h4 className="font-bold text-slate-900 text-xs mb-1 uppercase tracking-wider">Prize Structure // 奖金结构</h4>
                <ul className="list-disc pl-4 space-y-1 text-slate-600 font-sans text-xs">
                  <li><strong>Group 1 (Jackpot):</strong> Match 6 numbers (38% of prize pool, min $1M).</li>
                  <li><strong>Group 2:</strong> Match 5 numbers + Additional number (8% of pool).</li>
                  <li><strong>Group 3:</strong> Match 5 numbers (5.5% of pool).</li>
                  <li><strong>Group 4:</strong> Match 4 numbers + Additional number (3% of pool).</li>
                  <li><strong>Group 5:</strong> Match 4 numbers ($50 fixed).</li>
                  <li><strong>Group 6:</strong> Match 3 numbers + Additional number ($25 fixed).</li>
                  <li><strong>Group 7:</strong> Match 3 numbers ($10 fixed).</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-xs mb-1 uppercase tracking-wider">System Bets Combinations // 系统下注</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-50 p-3 rounded-none border border-slate-200">
                  <div>• System 7: 7 nums (7 combos = $7)</div>
                  <div>• System 8: 8 nums (28 combos = $28)</div>
                  <div>• System 9: 9 nums (84 combos = $84)</div>
                  <div>• System 10: 10 nums (210 combos = $210)</div>
                  <div>• System 11: 11 nums (462 combos = $462)</div>
                  <div>• System 12: 12 nums (924 combos = $924)</div>
                  <div>• System Roll: 5 nums + Roll (44 combos = $44)</div>
                  <div>• iTOTO: 1/28th share of Sys 12 ($33/unit)</div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setShowHelperModal(false)}
                className="border-2 border-slate-900 bg-slate-900 text-white px-6 py-2 rounded-none text-xs font-bold uppercase tracking-widest hover:bg-slate-800"
              >
                Got it 明白
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
