import React, { useState } from 'react';
import { BetType, TotoDraw } from '../types';
import { BET_TYPES, HISTORICAL_DRAWS } from '../data/totoData';
import { Dices, Sparkles, Copy, Check, ArrowRight, Flame, Snowflake, SlidersHorizontal, RefreshCw } from 'lucide-react';

interface NumberGeneratorProps {
  onApplyNumbersToCalculator?: (numbers: number[], betType: BetType) => void;
}

export const NumberGenerator: React.FC<NumberGeneratorProps> = ({
  onApplyNumbersToCalculator,
}) => {
  const [betType, setBetType] = useState<BetType>('ordinary');
  const [quantity, setQuantity] = useState<number>(3);
  const [mode, setMode] = useState<'quick' | 'hot' | 'cold' | 'balanced' | 'zodiac'>('quick');
  const [zodiacSign, setZodiacSign] = useState<string>('Dragon');
  const [generatedSets, setGeneratedSets] = useState<{ id: string; numbers: number[]; betType: BetType }[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Compute hot & cold frequencies from historical draws
  const frequencyMap: Record<number, number> = {};
  for (let i = 1; i <= 49; i++) frequencyMap[i] = 0;
  HISTORICAL_DRAWS.forEach(draw => {
    draw.winningNumbers.forEach(n => frequencyMap[n] = (frequencyMap[n] || 0) + 1);
    frequencyMap[draw.additionalNumber] = (frequencyMap[draw.additionalNumber] || 0) + 1;
  });

  const sortedByFrequency = Object.entries(frequencyMap)
    .map(([num, count]) => ({ num: Number(num), count }))
    .sort((a, b) => b.count - a.count);

  const hotNumbers = sortedByFrequency.slice(0, 15).map(x => x.num);
  const coldNumbers = sortedByFrequency.slice(-15).map(x => x.num);

  const zodiacNumbers: Record<string, number[]> = {
    Rat: [4, 16, 28, 40, 7, 19, 31, 43],
    Ox: [5, 17, 29, 41, 8, 20, 32, 44],
    Tiger: [6, 18, 30, 42, 9, 21, 33, 45],
    Rabbit: [7, 19, 31, 43, 10, 22, 34, 46],
    Dragon: [8, 20, 32, 44, 1, 13, 25, 37],
    Snake: [9, 21, 33, 45, 2, 14, 26, 38],
    Horse: [10, 22, 34, 46, 3, 15, 27, 39],
    Goat: [11, 23, 35, 47, 4, 16, 28, 40],
    Monkey: [12, 24, 36, 48, 5, 17, 29, 41],
    Rooster: [1, 13, 25, 37, 6, 18, 30, 42],
    Dog: [2, 14, 26, 38, 7, 19, 31, 43],
    Pig: [3, 15, 27, 39, 8, 20, 32, 44],
  };

  const generateSingleSet = (targetCount: number): number[] => {
    const picked: number[] = [];
    const pool: number[] = [];

    if (mode === 'hot') {
      // 60% probability from hot numbers pool
      const hotPool = [...hotNumbers];
      while (picked.length < Math.min(targetCount, 4) && hotPool.length > 0) {
        const randIdx = Math.floor(Math.random() * hotPool.length);
        const val = hotPool.splice(randIdx, 1)[0];
        if (!picked.includes(val)) picked.push(val);
      }
    } else if (mode === 'cold') {
      // 60% probability from overdue cold numbers pool
      const coldPool = [...coldNumbers];
      while (picked.length < Math.min(targetCount, 4) && coldPool.length > 0) {
        const randIdx = Math.floor(Math.random() * coldPool.length);
        const val = coldPool.splice(randIdx, 1)[0];
        if (!picked.includes(val)) picked.push(val);
      }
    } else if (mode === 'zodiac') {
      const zPool = [...(zodiacNumbers[zodiacSign] || [])];
      while (picked.length < Math.min(targetCount, 3) && zPool.length > 0) {
        const randIdx = Math.floor(Math.random() * zPool.length);
        const val = zPool.splice(randIdx, 1)[0];
        if (!picked.includes(val)) picked.push(val);
      }
    } else if (mode === 'balanced') {
      // 3 odd, 3 even numbers (or proportional)
      const oddHalf = Math.floor(targetCount / 2);
      const evenHalf = targetCount - oddHalf;
      const odds = Array.from({ length: 49 }, (_, i) => i + 1).filter(n => n % 2 !== 0);
      const evens = Array.from({ length: 49 }, (_, i) => i + 1).filter(n => n % 2 === 0);

      while (picked.filter(n => n % 2 !== 0).length < oddHalf && odds.length > 0) {
        const idx = Math.floor(Math.random() * odds.length);
        picked.push(odds.splice(idx, 1)[0]);
      }
      while (picked.filter(n => n % 2 === 0).length < evenHalf && evens.length > 0) {
        const idx = Math.floor(Math.random() * evens.length);
        picked.push(evens.splice(idx, 1)[0]);
      }
    }

    // Fill remaining numbers randomly from 1-49
    while (picked.length < targetCount) {
      const r = Math.floor(Math.random() * 49) + 1;
      if (!picked.includes(r)) {
        picked.push(r);
      }
    }

    return picked.sort((a, b) => a - b);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    const requiredCount = BET_TYPES[betType].numbersCount;

    setTimeout(() => {
      const sets = Array.from({ length: quantity }, (_, idx) => ({
        id: `gen-${Date.now()}-${idx}`,
        numbers: generateSingleSet(requiredCount),
        betType,
      }));
      setGeneratedSets(sets);
      setIsGenerating(false);
    }, 300);
  };

  const handleCopySet = (set: { id: string; numbers: number[] }) => {
    const text = `TOTO Quick Pick: ${set.numbers.join(', ')}`;
    navigator.clipboard.writeText(text);
    setCopiedId(set.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-slate-50 p-4 md:p-8 rounded-none border-2 border-slate-900 shadow-xs" id="number-generator-box">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-3 pb-4 border-b-2 border-slate-200">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-slate-900 rounded-none flex items-center justify-center">
              <div className="w-2 h-2 bg-indigo-400 rotate-45"></div>
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight uppercase">
              Lucky Number Generator // 随选号码
            </h3>
          </div>
          <p className="text-xs font-mono text-slate-500 mt-1 pl-9">
            Generate random quick picks, hot/cold statistical numbers, or Chinese Zodiac combinations.
          </p>
        </div>
      </div>

      {/* Generator Configuration Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Strategy Mode */}
        <div>
          <label className="block font-bold text-[10px] font-mono uppercase tracking-widest text-slate-700 mb-2">
            Strategy // 选号策略
          </label>
          <div className="space-y-2 font-mono">
            <button
              type="button"
              onClick={() => setMode('quick')}
              className={`w-full text-left px-3.5 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-between border-2 transition-colors cursor-pointer ${
                mode === 'quick'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <Dices className="w-4 h-4" /> Standard Quick Pick
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMode('hot')}
              className={`w-full text-left px-3.5 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-between border-2 transition-colors cursor-pointer ${
                mode === 'hot'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500" /> Hot Numbers Bias
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMode('cold')}
              className={`w-full text-left px-3.5 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-between border-2 transition-colors cursor-pointer ${
                mode === 'cold'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <Snowflake className="w-4 h-4 text-indigo-400" /> Cold / Overdue Bias
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMode('balanced')}
              className={`w-full text-left px-3.5 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-between border-2 transition-colors cursor-pointer ${
                mode === 'balanced'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" /> Odd-Even Balanced
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMode('zodiac')}
              className={`w-full text-left px-3.5 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-between border-2 transition-colors cursor-pointer ${
                mode === 'zodiac'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" /> Zodiac Lucky (生肖)
              </span>
            </button>
          </div>
        </div>

        {/* Bet Type Selection */}
        <div>
          <label className="block font-bold text-[10px] font-mono uppercase tracking-widest text-slate-700 mb-2">
            Bet Type // 下注种类
          </label>
          <select
            value={betType}
            onChange={(e) => setBetType(e.target.value as BetType)}
            className="w-full border-2 border-slate-300 rounded-none px-3 py-2.5 bg-white text-xs font-mono font-bold shadow-2xs focus:outline-hidden focus:border-slate-900"
          >
            {(Object.keys(BET_TYPES) as BetType[]).map((typeKey) => (
              <option key={typeKey} value={typeKey}>
                {BET_TYPES[typeKey].name} ({BET_TYPES[typeKey].numbersCount} nums · ${BET_TYPES[typeKey].cost})
              </option>
            ))}
          </select>

          {mode === 'zodiac' && (
            <div className="mt-4">
              <label className="block font-bold text-[10px] font-mono uppercase tracking-widest text-slate-700 mb-1.5">
                Chinese Zodiac Sign // 生肖
              </label>
              <select
                value={zodiacSign}
                onChange={(e) => setZodiacSign(e.target.value)}
                className="w-full border-2 border-slate-300 rounded-none px-3 py-2 bg-white text-xs font-mono font-bold"
              >
                {Object.keys(zodiacNumbers).map((sign) => (
                  <option key={sign} value={sign}>
                    {sign}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-4 p-3 bg-white rounded-none border border-slate-300 text-xs font-mono">
            <span className="font-bold text-slate-900 uppercase text-[10px] block mb-1">Details:</span>
            <p className="text-slate-600 font-sans text-xs">{BET_TYPES[betType].description}</p>
          </div>
        </div>

        {/* Quantity and Generate Action */}
        <div className="flex flex-col justify-between font-mono">
          <div>
            <label className="block font-bold text-[10px] font-mono uppercase tracking-widest text-slate-700 mb-2">
              Number of Boards // 组数 (1–10)
            </label>
            <div className="flex items-center gap-2 mb-4">
              {[1, 2, 3, 5, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setQuantity(num)}
                  className={`px-3.5 py-2 rounded-none text-xs font-bold transition-colors cursor-pointer border-2 ${
                    quantity === num
                      ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                      : 'bg-white border-slate-300 text-slate-700 hover:border-slate-900'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full border-2 border-indigo-600 bg-indigo-600 hover:bg-indigo-700 text-white font-mono font-bold text-xs uppercase tracking-widest py-3.5 px-4 rounded-none flex items-center justify-center gap-2 transition-all shadow-2xs active:scale-[0.99] cursor-pointer"
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Dices className="w-4 h-4" />
            )}
            <span>Generate Numbers // 产生号码</span>
          </button>
        </div>
      </div>

      {/* Generated Results Area */}
      {generatedSets.length > 0 && (
        <div className="mt-8 pt-6 border-t-2 border-slate-200 animate-in fade-in duration-200 font-mono">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-tight flex items-center gap-2">
              <span>Generated Lucky Picks // 随机号码结果</span>
              <span className="text-[10px] bg-slate-900 text-white px-2 py-0.5 rounded-none font-mono font-bold">
                {generatedSets.length} Sets
              </span>
            </h4>
          </div>

          <div className="space-y-3">
            {generatedSets.map((set, idx) => (
              <div
                key={set.id}
                className="bg-white p-4 rounded-none border-2 border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs hover:border-slate-900 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-xs text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-none border border-indigo-200">
                    Board {String.fromCharCode(65 + idx)}
                  </span>

                  {/* Balls row */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {set.numbers.map((num) => (
                      <span
                        key={num}
                        className="w-8 h-8 rounded-none bg-slate-900 text-white font-bold text-xs flex items-center justify-center border border-slate-950"
                      >
                        {num}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => handleCopySet(set)}
                    className="border-2 border-slate-300 hover:border-slate-900 bg-white text-slate-800 px-3 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Copy numbers to clipboard"
                  >
                    {copiedId === set.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  {onApplyNumbersToCalculator && (
                    <button
                      onClick={() => onApplyNumbersToCalculator(set.numbers, set.betType)}
                      className="border-2 border-emerald-700 bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                      title="Load into prize calculator"
                    >
                      <span>Check Prize</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
