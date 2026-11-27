import React, { useState } from 'react';
import { 
  BarChart3, 
  ShieldAlert, 
  ShieldCheck, 
  Zap, 
  Calculator, 
  Coins, 
  DollarSign, 
  Sliders, 
  AlertTriangle,
  Flame,
  ArrowRight
} from 'lucide-react';
import { AntiFraudStatus, ActivityTier } from '../types/opendata';
import { TIER_RATES, USD_PER_OD } from '../hooks/useTokenomics';

interface TokenomicsViewProps {
  antiFraud: AntiFraudStatus;
  keystrokeRateSec: number;
  simulateBotAttack: () => void;
  clearFraudFlag: () => void;
  registerKeystroke: (isSensitive?: boolean) => void;
  marketMultiplier: number;
  setMarketMultiplier: (val: number) => void;
  onNavigateTab: (tab: string) => void;
}

export const TokenomicsView: React.FC<TokenomicsViewProps> = ({
  antiFraud,
  keystrokeRateSec,
  simulateBotAttack,
  clearFraudFlag,
  registerKeystroke,
  marketMultiplier,
  setMarketMultiplier,
  onNavigateTab
}) => {
  // Simulator inputs
  const [hoursLow, setHoursLow] = useState<number>(3);
  const [hoursMedium, setHoursMedium] = useState<number>(2);
  const [hoursHigh, setHoursHigh] = useState<number>(3);
  const [testTypingInput, setTestTypingInput] = useState<string>('');

  // Daily Calculations
  const dailyTokens = (
    hoursLow * TIER_RATES.low +
    hoursMedium * TIER_RATES.medium +
    hoursHigh * TIER_RATES.high
  ) * marketMultiplier;

  const dailyUsd = dailyTokens * USD_PER_OD;
  const monthlyTokens = dailyTokens * 30;
  const monthlyUsd = dailyUsd * 30;

  const handleTestType = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTestTypingInput(e.target.value);
    registerKeystroke(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Overview Header */}
      <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono">
                TOKENOMICS ENGINE #3
              </span>
              <span className="text-gray-400 text-xs">Generation, Valuation &amp; Anti-Fraud AI</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              Decentralized Tokenomics &amp; Anti-Fraud Architecture
            </h2>
            <p className="text-xs md:text-sm text-gray-400 mt-1 max-w-2xl">
              Mathematical rate equations, economic loop peg (100 OD = $10.00 USD), and real-time biomechanical anti-bot detection.
            </p>
          </div>

          <div className="bg-[#050811] border border-gray-800 rounded-xl p-3 flex items-center gap-4 font-mono text-xs">
            <div>
              <div className="text-gray-500 text-[10px]">Economic Base Peg</div>
              <div className="font-bold text-emerald-400">100 OD = $10.00 USD</div>
            </div>
            <div className="h-6 w-[1px] bg-gray-800"></div>
            <div>
              <div className="text-gray-500 text-[10px]">Unit Price</div>
              <div className="font-bold text-white">$0.10 / OD Token</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Tier Rate Cards (The 3 Prompt Formulas) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Low Tier */}
        <div className="bg-[#0b101d] border border-blue-900/50 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Tier 1: Base Activity</span>
            <span className="text-[10px] font-mono text-gray-400">10 OD/hr</span>
          </div>
          <div className="text-3xl font-black font-mono text-white mb-1">
            10 <span className="text-xs font-sans text-blue-400">OD Tokens / Hour</span>
          </div>
          <div className="text-xs font-bold text-emerald-400 mb-3">
            ≈ ${(10 * USD_PER_OD * marketMultiplier).toFixed(2)} USD / Hour
          </div>
          <div className="text-xs text-gray-400 space-y-1 pt-3 border-t border-gray-800/80">
            <div>• Web browsing, reading articles &amp; documentation</div>
            <div>• Passive video learning &amp; research scanning</div>
            <div>• Keystroke cadence: 0 - 2 keys/sec</div>
          </div>
        </div>

        {/* Medium Tier */}
        <div className="bg-[#0b101d] border border-emerald-900/50 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Tier 2: Medium Activity</span>
            <span className="text-[10px] font-mono text-gray-400">30 OD/hr</span>
          </div>
          <div className="text-3xl font-black font-mono text-white mb-1">
            30 <span className="text-xs font-sans text-emerald-400">OD Tokens / Hour</span>
          </div>
          <div className="text-xs font-bold text-emerald-400 mb-3">
            ≈ ${(30 * USD_PER_OD * marketMultiplier).toFixed(2)} USD / Hour
          </div>
          <div className="text-xs text-gray-400 space-y-1 pt-3 border-t border-gray-800/80">
            <div>• Graphic &amp; UI design (Figma, Photoshop, CAD)</div>
            <div>• Data entry, spreadsheets, form processing</div>
            <div>• Keystroke cadence: 3 - 7 keys/sec</div>
          </div>
        </div>

        {/* High Tier */}
        <div className="bg-[#0b101d] border border-purple-900/50 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Tier 3: High-Value Activity</span>
            <span className="text-[10px] font-mono text-gray-400">100 OD/hr</span>
          </div>
          <div className="text-3xl font-black font-mono text-white mb-1">
            100 <span className="text-xs font-sans text-purple-400">OD Tokens / Hour</span>
          </div>
          <div className="text-xs font-bold text-emerald-400 mb-3">
            ≈ ${(100 * USD_PER_OD * marketMultiplier).toFixed(2)} USD / Hour
          </div>
          <div className="text-xs text-gray-400 space-y-1 pt-3 border-t border-gray-800/80">
            <div>• Coding, algorithms, software development</div>
            <div>• Logic formulation, complex technical writing</div>
            <div>• Keystroke cadence: 8+ keys/sec or high WPM</div>
          </div>
        </div>

      </div>

      {/* Anti-Fraud Security Laboratory */}
      <div className={`border rounded-2xl p-6 transition-all ${
        antiFraud.isFlagged
          ? 'bg-red-950/30 border-red-500/80 shadow-xl shadow-red-950/50'
          : 'bg-[#0b101d] border-gray-800'
      }`}>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-800/80">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {antiFraud.isFlagged ? (
                <ShieldAlert className="w-5 h-5 text-red-400 animate-bounce" />
              ) : (
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              )}
              <h3 className="text-lg font-bold text-white">
                Biomechanical Anti-Fraud AI Layer
              </h3>
            </div>
            <p className="text-xs text-gray-400 max-w-xl">
              Monitors keystroke frequency &amp; Gaussian micro-delays. Anomaly condition: if typing speed &gt; 50 keystrokes/sec (macro/bot), automatically freezes node token generation.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={simulateBotAttack}
              className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-600 text-white text-xs font-bold transition flex items-center gap-1.5 active:scale-95 shadow-md shadow-red-900/40"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Simulate Bot Macro Attack (&gt;50 keys/s)</span>
            </button>

            {antiFraud.isFlagged && (
              <button
                onClick={clearFraudFlag}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition active:scale-95 shadow-md"
              >
                Clear Flag &amp; Unfreeze
              </button>
            )}
          </div>
        </div>

        {/* Live Speed Meter & Status Readout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Velocity Gauge */}
          <div className="md:col-span-5 bg-[#050811] border border-gray-800 rounded-xl p-4 text-center">
            <div className="text-xs text-gray-400 mb-1">Current Keystroke Velocity</div>
            <div className={`text-4xl font-black font-mono ${
              keystrokeRateSec > 50 ? 'text-red-400 animate-pulse' : 'text-cyan-400'
            }`}>
              {keystrokeRateSec} <span className="text-sm font-sans text-gray-400">keys/sec</span>
            </div>
            
            {/* Visual Bar with 50 keys/sec Red Line */}
            <div className="relative mt-4 mb-2">
              <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden p-0.5">
                <div
                  className={`h-full rounded-full transition-all duration-200 ${
                    keystrokeRateSec > 50 ? 'bg-red-500' : 'bg-gradient-to-r from-cyan-500 to-emerald-400'
                  }`}
                  style={{ width: `${Math.min(100, (keystrokeRateSec / 70) * 100)}%` }}
                />
              </div>
              {/* Threshold indicator at ~71% */}
              <div className="absolute top-0 left-[71.4%] -mt-1 h-6 w-0.5 bg-red-400 z-10 shadow-[0_0_8px_rgba(248,113,113,0.8)]"></div>
            </div>

            <div className="flex justify-between text-[10px] text-gray-500 font-mono">
              <span>0 (Idle)</span>
              <span className="text-red-400 font-bold">50 keys/s (BOT THRESHOLD)</span>
              <span>70+ (Macro)</span>
            </div>
          </div>

          {/* Test Speed Input Area */}
          <div className="md:col-span-7 space-y-3">
            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">
                Live Speed Test Input (Type rapidly to test threshold)
              </label>
              <input
                type="text"
                value={testTypingInput}
                onChange={handleTestType}
                placeholder="Spam keys here as fast as you can to test the live velocity gauge..."
                className="w-full bg-[#050811] border border-gray-800 focus:border-cyan-500 rounded-xl px-4 py-2.5 text-sm text-gray-200 font-mono focus:outline-none"
              />
            </div>

            {/* Diagnostic Alert Box */}
            <div className={`p-3 rounded-xl border text-xs leading-relaxed ${
              antiFraud.isFlagged
                ? 'bg-red-950/60 border-red-500/80 text-red-200'
                : 'bg-emerald-950/30 border-emerald-900/50 text-emerald-300'
            }`}>
              <div className="font-bold flex items-center gap-1.5 mb-1">
                {antiFraud.isFlagged ? (
                  <>
                    <ShieldAlert className="w-4 h-4 text-red-400" />
                    <span>SECURITY FREEZE TRIGGERED: BOT_SCRIPT_DETECTED</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>ANTI-FRAUD STATUS: SECURE (HUMAN TELEMETRY CONFIRMED)</span>
                  </>
                )}
              </div>
              <p className="text-[11px] opacity-90">
                {antiFraud.isFlagged 
                  ? antiFraud.reason 
                  : "All typing cadence exhibits natural human inter-keystroke variance (std_dev > 12ms) and is well below the 50 keys/sec macro threshold."}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Yield Calculator & Market Multiplier */}
      <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-cyan-400" />
              Contribute-to-Earn Earnings Projection Calculator
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Simulate daily hours across low, medium, and high activity tiers to project token yield and USD digital cash payouts.
            </p>
          </div>

          {/* AI Market Multiplier Slider */}
          <div className="bg-[#050811] border border-gray-800 rounded-xl p-3 flex items-center gap-3">
            <Sliders className="w-4 h-4 text-cyan-400 shrink-0" />
            <div>
              <div className="text-[10px] text-gray-400">AI Market Demand Multiplier: <strong className="text-cyan-300">{marketMultiplier.toFixed(1)}x</strong></div>
              <input
                type="range"
                min="1.0"
                max="2.5"
                step="0.1"
                value={marketMultiplier}
                onChange={(e) => setMarketMultiplier(parseFloat(e.target.value))}
                className="w-36 accent-cyan-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Sliders for Each Tier */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          
          <div className="bg-[#050811] border border-gray-800/80 rounded-xl p-4">
            <div className="flex justify-between text-xs font-bold text-gray-300 mb-2">
              <span>Base Browsing (10 OD/hr)</span>
              <span className="text-blue-400 font-mono">{hoursLow} hrs/day</span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              value={hoursLow}
              onChange={(e) => setHoursLow(parseInt(e.target.value, 10))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <div className="text-[11px] text-gray-500 mt-2 font-mono">
              Yield: {(hoursLow * TIER_RATES.low * marketMultiplier).toFixed(1)} OD/day
            </div>
          </div>

          <div className="bg-[#050811] border border-gray-800/80 rounded-xl p-4">
            <div className="flex justify-between text-xs font-bold text-gray-300 mb-2">
              <span>Medium Design/Entry (30 OD/hr)</span>
              <span className="text-emerald-400 font-mono">{hoursMedium} hrs/day</span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              value={hoursMedium}
              onChange={(e) => setHoursMedium(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="text-[11px] text-gray-500 mt-2 font-mono">
              Yield: {(hoursMedium * TIER_RATES.medium * marketMultiplier).toFixed(1)} OD/day
            </div>
          </div>

          <div className="bg-[#050811] border border-gray-800/80 rounded-xl p-4">
            <div className="flex justify-between text-xs font-bold text-gray-300 mb-2">
              <span>High Coding/Logic (100 OD/hr)</span>
              <span className="text-purple-400 font-mono">{hoursHigh} hrs/day</span>
            </div>
            <input
              type="range"
              min="0"
              max="12"
              value={hoursHigh}
              onChange={(e) => setHoursHigh(parseInt(e.target.value, 10))}
              className="w-full accent-purple-500 cursor-pointer"
            />
            <div className="text-[11px] text-gray-500 mt-2 font-mono">
              Yield: {(hoursHigh * TIER_RATES.high * marketMultiplier).toFixed(1)} OD/day
            </div>
          </div>

        </div>

        {/* Calculated Totals Box */}
        <div className="bg-gradient-to-r from-[#06152a] via-[#051c22] to-[#0d162a] border border-cyan-500/40 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full md:w-auto text-center md:text-left">
            <div>
              <div className="text-xs text-gray-400">Total Active Hours</div>
              <div className="text-xl font-black font-mono text-white">{hoursLow + hoursMedium + hoursHigh} hrs/day</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Daily OD Tokens</div>
              <div className="text-xl font-black font-mono text-cyan-400">{dailyTokens.toFixed(1)} OD</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Daily USD Payout</div>
              <div className="text-xl font-black font-mono text-emerald-400">${dailyUsd.toFixed(2)} USD</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">Monthly Projected</div>
              <div className="text-xl font-black font-mono text-emerald-300">${monthlyUsd.toFixed(2)} USD</div>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('wallet')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md transition whitespace-nowrap active:scale-95"
          >
            <span>Proceed to Wallet Withdrawal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
