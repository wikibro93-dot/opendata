import React from 'react';
import { Power, Shield, ShieldAlert, Cpu, Sparkles } from 'lucide-react';

interface EarningToggleProps {
  isEarning: boolean;
  onToggle: (checked: boolean) => void;
  isFlagged: boolean;
  onClearFraud: () => void;
  size?: 'normal' | 'large' | 'compact';
}

export const EarningToggle: React.FC<EarningToggleProps> = ({
  isEarning,
  onToggle,
  isFlagged,
  onClearFraud,
  size = 'large'
}) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
      isFlagged
        ? 'bg-red-950/40 border-red-500/60 shadow-lg shadow-red-900/30'
        : isEarning
        ? 'bg-gradient-to-r from-[#0c1a2e] via-[#09182b] to-[#0a231f] border-cyan-500/60 shadow-xl shadow-cyan-950/50 earning-active-glow'
        : 'bg-[#0d121f] border-gray-800 shadow-md'
    } ${size === 'compact' ? 'p-3' : 'p-5 md:p-6'}`}>

      {/* Futuristic Scanline Effect when Active */}
      {isEarning && !isFlagged && <div className="scanline-effect" />}

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        
        {/* Left Side: Status Info */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className={`relative flex items-center justify-center rounded-2xl p-3 transition-colors ${
            isFlagged
              ? 'bg-red-500/20 text-red-400 border border-red-500/50'
              : isEarning
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/50'
              : 'bg-gray-800/60 text-gray-400 border border-gray-700/60'
          }`}>
            {isFlagged ? (
              <ShieldAlert className="w-8 h-8 animate-bounce text-red-400" />
            ) : (
              <Power className={`w-8 h-8 ${isEarning ? 'text-cyan-300 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]' : ''}`} />
            )}
          </div>

          <div>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                Earning Mode:
                <span className={
                  isFlagged 
                    ? 'text-red-400 font-mono font-black' 
                    : isEarning 
                    ? 'text-emerald-400 font-mono font-black' 
                    : 'text-gray-400 font-mono font-bold'
                }>
                  {isFlagged ? 'FROZEN (BOT DETECTED)' : isEarning ? 'ACTIVE [ON]' : 'STANDBY [OFF]'}
                </span>
              </h2>
            </div>
            <p className="text-xs md:text-sm text-gray-400 mt-1 max-w-xl">
              {isFlagged ? (
                <span className="text-red-300">
                  Security Lock: Rapid typing anomaly detected. Token generation paused. Click reset below to verify humanity.
                </span>
              ) : isEarning ? (
                <span className="text-cyan-200/90 flex items-center justify-center md:justify-start gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  Multimodal streams active. Screen scanning, audio decibel metrics & typing cadence generating OD tokens.
                </span>
              ) : (
                <span className="text-gray-400 flex items-center justify-center md:justify-start gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  All tracking is strictly stopped. 100% privacy guaranteed. Turn ON to resume earning tokens.
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Right Side: High Voltage Interactive Toggle Switch */}
        <div className="flex items-center gap-3">
          {isFlagged ? (
            <button
              onClick={onClearFraud}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-900/40 transition active:scale-95"
            >
              Verify & Unfreeze Node
            </button>
          ) : (
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isEarning}
                onChange={(e) => onToggle(e.target.checked)}
                className="sr-only peer"
              />
              {/* Outer track */}
              <div className="w-20 h-10 bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:bg-gradient-to-r peer-checked:from-cyan-500 peer-checked:to-emerald-500 transition-all duration-300 border border-gray-700 peer-checked:border-emerald-300/60 shadow-inner"></div>
              {/* Sliding knob */}
              <div className="absolute left-1 top-1 bg-white w-8 h-8 rounded-full transition-all duration-300 flex items-center justify-center shadow-md peer-checked:translate-x-10 peer-checked:bg-[#030712]">
                <Cpu className={`w-4 h-4 transition-colors ${isEarning ? 'text-emerald-400' : 'text-gray-600'}`} />
              </div>
            </label>
          )}
        </div>

      </div>

      {/* Privacy Guarantee Strip */}
      <div className="mt-4 pt-3 border-t border-gray-800/60 flex flex-wrap items-center justify-between text-[11px] text-gray-400 gap-2">
        <div className="flex items-center gap-1.5 text-emerald-400">
          <Shield className="w-3.5 h-3.5" />
          <span>Zero-Knowledge Proofs: Passwords, card numbers & PII are hardware-filtered before transmission</span>
        </div>
        <div className="text-gray-500 font-mono">
          State: {isEarning ? 'CONNECTED TO VALIDATOR MESH' : 'DISCONNECTED / ISOLATED'}
        </div>
      </div>

    </div>
  );
};
