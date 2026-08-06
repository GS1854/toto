import React, { useState, useEffect, useRef } from 'react';
import { TotoDraw } from '../types';
import { Play, Pause, RotateCcw, Volume2, VolumeX, FastForward, CheckCircle2, ShieldCheck, X } from 'lucide-react';

interface LiveDrawModalProps {
  draw: TotoDraw;
  onClose: () => void;
}

export const LiveDrawModal: React.FC<LiveDrawModalProps> = ({ draw, onClose }) => {
  const [drawnMainBalls, setDrawnMainBalls] = useState<number[]>([]);
  const [drawnAdditional, setDrawnAdditional] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [drawSpeed, setDrawSpeed] = useState<'normal' | 'fast'>('normal');
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [currentAnnounce, setCurrentAnnounce] = useState<string>('Live Broadcast connecting... Official draw supervised by external auditors.');

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Winning target numbers for current draw
  const targetMain = draw.winningNumbers;
  const targetAdd = draw.additionalNumber;

  const stepDraw = () => {
    if (drawnMainBalls.length < targetMain.length) {
      const nextBall = targetMain[drawnMainBalls.length];
      setDrawnMainBalls(prev => [...prev, nextBall]);
      setCurrentAnnounce(`Drawn Winning Ball #${drawnMainBalls.length + 1}: [ ${nextBall} ]`);
    } else if (drawnAdditional === null) {
      setDrawnAdditional(targetAdd);
      setCurrentAnnounce(`Drawn Additional Number: [ ${targetAdd} ]`);
      setIsCompleted(true);
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (!isPlaying || isCompleted) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalTime = drawSpeed === 'normal' ? 1800 : 800;
    timerRef.current = setInterval(() => {
      stepDraw();
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, isCompleted, drawnMainBalls, drawnAdditional, drawSpeed]);

  const handleReset = () => {
    setDrawnMainBalls([]);
    setDrawnAdditional(null);
    setIsCompleted(false);
    setIsPlaying(true);
    setCurrentAnnounce('Draw machine reset. Starting new official live ball extraction.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 md:p-6 backdrop-blur-xs animate-in fade-in duration-150 font-mono">
      <div className="bg-slate-900 text-white rounded-none max-w-2xl w-full p-4 md:p-8 shadow-2xl border-2 border-slate-700 relative overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-slate-800 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-500 rounded-none animate-pulse" />
            <div>
              <h3 className="font-extrabold text-base md:text-lg text-white uppercase tracking-tight flex items-center gap-2">
                <span>TOTO Live Broadcast // 开彩现场直播</span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {draw.drawDate} | Official Draw No. #{draw.drawNo}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-none hover:bg-slate-800 border border-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Stage Machine View */}
        <div className="relative bg-slate-950 rounded-none p-6 border-2 border-slate-800 mb-6 text-center">
          {/* Machine Tumbler Illustration */}
          <div className="relative mx-auto w-36 h-36 md:w-44 md:h-44 rounded-none border-2 border-slate-700 bg-slate-900 flex items-center justify-center shadow-inner overflow-hidden mb-5">
            {/* Spinning/shuffling lottery balls inside */}
            <div className={`absolute inset-2 border border-indigo-500/30 flex items-center justify-center ${isPlaying && !isCompleted ? 'animate-spin' : ''}`}>
              <div className="w-8 h-8 rounded-none bg-indigo-600 font-bold flex items-center justify-center text-white m-1 border border-indigo-400">?</div>
              <div className="w-8 h-8 rounded-none bg-emerald-600 font-bold flex items-center justify-center text-white m-1 border border-emerald-400">?</div>
              <div className="w-8 h-8 rounded-none bg-amber-600 font-bold flex items-center justify-center text-white m-1 border border-amber-400">?</div>
            </div>

            <div className="z-10 bg-slate-950 px-3 py-1.5 rounded-none border-2 border-slate-700 text-xs font-mono text-indigo-400 font-bold uppercase tracking-wider">
              {isCompleted ? 'DRAW COMPLETE' : isPlaying ? 'EXTRACTING...' : 'PAUSED'}
            </div>
          </div>

          {/* Current Announcer Subtitle */}
          <div className="bg-slate-900 text-amber-300 font-mono text-xs md:text-sm py-2.5 px-4 rounded-none border-2 border-slate-800 mb-6">
            {currentAnnounce}
          </div>

          {/* Winning Drawn Balls Row */}
          <div className="mb-5">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-2">
              Winning Numbers (6 Balls)
            </span>
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {Array.from({ length: 6 }).map((_, idx) => {
                const num = drawnMainBalls[idx];
                return (
                  <div
                    key={idx}
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-none flex items-center justify-center font-extrabold text-sm md:text-base font-mono transition-all ${
                      num !== undefined
                        ? 'bg-indigo-600 text-white border-2 border-indigo-400 shadow-md animate-in zoom-in-75 duration-200'
                        : 'bg-slate-900 text-slate-600 border-2 border-slate-800'
                    }`}
                  >
                    {num !== undefined ? num : '-'}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Additional Number Ball */}
          <div>
            <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block mb-2">
              Additional Number (1 Ball)
            </span>
            <div className="flex justify-center">
              <div
                className={`w-10 h-10 md:w-12 md:h-12 rounded-none flex items-center justify-center font-extrabold text-sm md:text-base font-mono transition-all ${
                  drawnAdditional !== null
                    ? 'bg-amber-600 text-white border-2 border-amber-400 shadow-md animate-in zoom-in-75 duration-200'
                    : 'bg-slate-900 text-slate-600 border-2 border-slate-800'
                }`}
              >
                {drawnAdditional !== null ? drawnAdditional : '-'}
              </div>
            </div>
          </div>
        </div>

        {/* Live Draw Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3.5 rounded-none border-2 border-slate-800 text-xs font-mono">
          <div className="flex items-center gap-2">
            {!isCompleted && (
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-1.5 rounded-none font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer border border-indigo-500"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Resume'}</span>
              </button>
            )}

            <button
              onClick={handleReset}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-1.5 rounded-none font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>

            <button
              onClick={() => setDrawSpeed(drawSpeed === 'normal' ? 'fast' : 'normal')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-none font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer border border-slate-700"
            >
              <FastForward className="w-3.5 h-3.5" />
              <span>Speed: {drawSpeed.toUpperCase()}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-[10px] uppercase">Audit Certified by KPMG Singapore</span>
          </div>
        </div>

        {/* Modal Bottom Close */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="border-2 border-slate-700 hover:border-slate-500 bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-none text-xs font-bold uppercase tracking-widest cursor-pointer"
          >
            Close Broadcast
          </button>
        </div>
      </div>
    </div>
  );
};
