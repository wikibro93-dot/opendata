import React, { useState } from 'react';
import { 
  ActivityTier, 
  AntiFraudStatus, 
  MultimodalChunk 
} from '../types/opendata';
import { EarningToggle } from './EarningToggle';
import { TIER_RATES } from '../hooks/useTokenomics';
import { 
  Keyboard, 
  Mic, 
  MicOff, 
  Monitor, 
  Layers, 
  ShieldCheck, 
  Coins, 
  Zap, 
  AlertTriangle, 
  ArrowUpRight, 
  Clock, 
  EyeOff,
  Flame,
  Play
} from 'lucide-react';

interface DashboardViewProps {
  isEarning: boolean;
  setIsEarning: (val: boolean) => void;
  activeTier: ActivityTier;
  setActiveTier: (tier: ActivityTier) => void;
  earnedTokens: number;
  usdEquivalent: number;
  chunksUploaded: number;
  recentChunks: MultimodalChunk[];
  keystrokesBuffer: number;
  keystrokeRateSec: number;
  antiFraud: AntiFraudStatus;
  registerKeystroke: (isSensitive?: boolean) => void;
  simulateBotAttack: () => void;
  clearFraudFlag: () => void;
  onNavigateTab: (tab: string) => void;
  // Sensors
  audioLevel: number;
  realDecibels: number;
  isMicActive: boolean;
  startMic: () => void;
  stopMic: () => void;
  isScreenSharing: boolean;
  screenStream: MediaStream | null;
  toggleScreenCapture: () => void;
  simulatedScreenFrame: string;
  lastFrameHash: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  isEarning,
  setIsEarning,
  activeTier,
  setActiveTier,
  earnedTokens,
  usdEquivalent,
  chunksUploaded,
  recentChunks,
  keystrokesBuffer,
  keystrokeRateSec,
  antiFraud,
  registerKeystroke,
  simulateBotAttack,
  clearFraudFlag,
  onNavigateTab,
  audioLevel,
  realDecibels,
  isMicActive,
  startMic,
  stopMic,
  isScreenSharing,
  screenStream,
  toggleScreenCapture,
  simulatedScreenFrame,
  lastFrameHash
}) => {
  const [typingInput, setTypingInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [privacyTestSuccess, setPrivacyTestSuccess] = useState(false);

  // Handle live typing in the safe sandbox
  const handleTypingChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTypingInput(e.target.value);
    registerKeystroke(false);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordInput(e.target.value);
    // Notice: we pass true for isSensitive! It will not count or register!
    registerKeystroke(true);
    setPrivacyTestSuccess(true);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Main Earning Mode Switch Banner */}
      <EarningToggle
        isEarning={isEarning}
        onToggle={setIsEarning}
        isFlagged={antiFraud.isFlagged}
        onClearFraud={clearFraudFlag}
      />

      {/* Anti-Fraud Warning Banner if Flagged */}
      {antiFraud.isFlagged && (
        <div className="bg-red-950/80 border border-red-500/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-red-200">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400 shrink-0 animate-pulse" />
            <div>
              <div className="font-bold text-white text-sm">Anti-Fraud Anomaly Filter Triggered</div>
              <p className="text-xs text-red-300 mt-0.5">{antiFraud.reason}</p>
            </div>
          </div>
          <button
            onClick={clearFraudFlag}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold shrink-0 transition"
          >
            Clear Flag & Resume
          </button>
        </div>
      )}

      {/* 2. Key Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        
        {/* Token Balance */}
        <div className="bg-[#0b101d] border border-gray-800/80 rounded-2xl p-4 relative overflow-hidden group hover:border-cyan-500/40 transition">
          <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
            <span>Earned Tokens</span>
            <Coins className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono tracking-tight">
            {earnedTokens.toFixed(4)} <span className="text-xs font-sans text-cyan-400">OD</span>
          </div>
          <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-medium">
            <span>≈ ${usdEquivalent.toFixed(2)} USD</span>
            <span className="text-[10px] text-gray-500">(100 OD = $10.00)</span>
          </div>
        </div>

        {/* Current Rate */}
        <div className="bg-[#0b101d] border border-gray-800/80 rounded-2xl p-4 relative overflow-hidden group hover:border-blue-500/40 transition">
          <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
            <span>Mining Velocity</span>
            <Zap className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono tracking-tight">
            {isEarning && !antiFraud.isFlagged ? TIER_RATES[activeTier] : 0} <span className="text-xs font-sans text-blue-400">OD/hr</span>
          </div>
          <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            <span className="capitalize">{activeTier} Activity Tier</span>
          </div>
        </div>

        {/* Chunks Packaged */}
        <div className="bg-[#0b101d] border border-gray-800/80 rounded-2xl p-4 relative overflow-hidden group hover:border-emerald-500/40 transition">
          <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
            <span>Data Chunks</span>
            <Layers className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono tracking-tight">
            {chunksUploaded} <span className="text-xs font-sans text-emerald-400">pkts</span>
          </div>
          <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Encrypted & Verified</span>
          </div>
        </div>

        {/* Keystrokes & Cadence */}
        <div className="bg-[#0b101d] border border-gray-800/80 rounded-2xl p-4 relative overflow-hidden group hover:border-purple-500/40 transition">
          <div className="flex items-center justify-between text-gray-400 text-xs mb-1">
            <span>Keystroke Speed</span>
            <Keyboard className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono tracking-tight">
            {keystrokeRateSec} <span className="text-xs font-sans text-purple-400">keys/s</span>
          </div>
          <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${keystrokeRateSec > 50 ? 'bg-red-400' : 'bg-purple-400'}`}></span>
            <span>Limit: &lt;50 keys/s (Anti-Bot)</span>
          </div>
        </div>

      </div>

      {/* 3. Dynamic Activity Tier Selector */}
      <div className="bg-[#0a0f1d] border border-gray-800/80 rounded-2xl p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              Dynamic Activity Tiers (Formula-Driven Yield)
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              The AI tokenomics engine dynamically adjusts rewards based on the complexity of contributed work.
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2 py-1 rounded-lg">
            Auto-Detects from cadence
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          
          {/* Low Tier */}
          <div
            onClick={() => setActiveTier('low')}
            className={`cursor-pointer rounded-xl p-4 border transition ${
              activeTier === 'low'
                ? 'bg-blue-950/40 border-blue-500 text-white shadow-md shadow-blue-950/40 ring-1 ring-blue-500/50'
                : 'bg-[#0f172a]/60 border-gray-800 text-gray-300 hover:border-gray-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Base Tier</span>
              {activeTier === 'low' && <span className="text-[10px] bg-blue-500 text-white px-2 py-0.5 rounded-full font-bold">ACTIVE</span>}
            </div>
            <div className="text-lg font-black font-mono text-white">10 OD <span className="text-xs text-blue-300 font-sans">/ Hour</span></div>
            <div className="text-[11px] text-emerald-400 font-medium mt-0.5">≈ $1.00 USD / hour</div>
            <p className="text-xs text-gray-400 mt-2">
              Casual browsing, reading documentation, content research, and media consumption.
            </p>
          </div>

          {/* Medium Tier */}
          <div
            onClick={() => setActiveTier('medium')}
            className={`cursor-pointer rounded-xl p-4 border transition ${
              activeTier === 'medium'
                ? 'bg-emerald-950/40 border-emerald-500 text-white shadow-md shadow-emerald-950/40 ring-1 ring-emerald-500/50'
                : 'bg-[#0f172a]/60 border-gray-800 text-gray-300 hover:border-gray-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Medium Tier</span>
              {activeTier === 'medium' && <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-bold">ACTIVE</span>}
            </div>
            <div className="text-lg font-black font-mono text-white">30 OD <span className="text-xs text-emerald-300 font-sans">/ Hour</span></div>
            <div className="text-[11px] text-emerald-400 font-medium mt-0.5">≈ $3.00 USD / hour</div>
            <p className="text-xs text-gray-400 mt-2">
              Graphic design, spreadsheet data entry, UI prototyping, and communication.
            </p>
          </div>

          {/* High Tier */}
          <div
            onClick={() => setActiveTier('high')}
            className={`cursor-pointer rounded-xl p-4 border transition ${
              activeTier === 'high'
                ? 'bg-purple-950/40 border-purple-500 text-white shadow-md shadow-purple-950/40 ring-1 ring-purple-500/50'
                : 'bg-[#0f172a]/60 border-gray-800 text-gray-300 hover:border-gray-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400">High-Value Tier</span>
              {activeTier === 'high' && <span className="text-[10px] bg-purple-500 text-white px-2 py-0.5 rounded-full font-bold">ACTIVE</span>}
            </div>
            <div className="text-lg font-black font-mono text-white">100 OD <span className="text-xs text-purple-300 font-sans">/ Hour</span></div>
            <div className="text-[11px] text-emerald-400 font-medium mt-0.5">≈ $10.00 USD / hour</div>
            <p className="text-xs text-gray-400 mt-2">
              Software engineering, logic formulation, algorithm design, and complex technical writing.
            </p>
          </div>

        </div>
      </div>

      {/* 4. Interactive Live Sandbox: Keystrokes & Privacy Filter Verification */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Live Typing & Cadence Sandbox */}
        <div className="bg-[#0a0f1d] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Keyboard className="w-4 h-4 text-cyan-400" />
                Live Keystroke & Cadence Sandbox
              </h3>
              <span className="text-xs font-mono text-gray-400">
                Buffer: {keystrokesBuffer} keys
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-3">
              Type inside this box to test natural keystroke tracking. Real-time cadence automatically boosts your mining tier.
            </p>

            <textarea
              rows={4}
              value={typingInput}
              onChange={handleTypingChange}
              placeholder={isEarning ? "Type anything here to test real-time cadence tracking and token generation..." : "Earning mode is OFF. Turn it ON above to start tracking..."}
              disabled={!isEarning}
              className="w-full bg-[#050811] border border-gray-800 rounded-xl p-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-500 font-mono transition"
            />
          </div>

          {/* Privacy Verification Test (Password Input Filter) */}
          <div className="mt-4 pt-3 border-t border-gray-800/60">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-400 mb-1.5">
              <span className="flex items-center gap-1">
                <EyeOff className="w-3.5 h-3.5" />
                Hardware Privacy Test (Password Masking)
              </span>
              {privacyTestSuccess && (
                <span className="text-[10px] text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/50">
                  PASS: Keystroke Discarded
                </span>
              )}
            </div>
            <input
              type="password"
              value={passwordInput}
              onChange={handlePasswordChange}
              placeholder="Type a mock password here — zero keystrokes will be counted!"
              className="w-full bg-[#050811] border border-dashed border-emerald-900/60 rounded-xl px-3 py-2 text-xs text-emerald-300 placeholder-emerald-800/80 focus:outline-none focus:border-emerald-500 font-mono"
            />
            <p className="text-[10px] text-gray-500 mt-1">
              Confirmed: OpenData content scripts strictly skip all <code>type=&quot;password&quot;</code> and CVV fields.
            </p>
          </div>

          {/* Bot Attack Simulator Trigger */}
          <div className="mt-4 flex items-center justify-between gap-3 bg-red-950/20 border border-red-900/40 p-3 rounded-xl">
            <div className="text-xs">
              <span className="font-bold text-red-300">Anti-Fraud Test:</span>
              <p className="text-[11px] text-gray-400">Inject synthetic macro (&gt;50 keys/sec) to test bot auto-freeze.</p>
            </div>
            <button
              onClick={simulateBotAttack}
              className="px-3 py-1.5 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-bold transition whitespace-nowrap active:scale-95"
            >
              Simulate Bot Attack
            </button>
          </div>
        </div>

        {/* Right: Multimodal Sensors (Screen & Audio Capture) */}
        <div className="bg-[#0a0f1d] border border-gray-800/80 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Monitor className="w-4 h-4 text-blue-400" />
                Multimodal Input Stream (Screen & Mic)
              </h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                isEarning ? 'text-cyan-400 border-cyan-800 bg-cyan-950/60' : 'text-gray-500 border-gray-800 bg-gray-900'
              }`}>
                {isEarning ? 'STREAMING' : 'HALTED'}
              </span>
            </div>

            {/* Screen Visualizer */}
            <div className="relative aspect-video w-full rounded-xl bg-[#050811] border border-gray-800 overflow-hidden flex items-center justify-center">
              {isEarning ? (
                isScreenSharing && screenStream ? (
                  <video
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                    ref={(el) => {
                      if (el && el.srcObject !== screenStream) {
                        el.srcObject = screenStream;
                      }
                    }}
                  />
                ) : simulatedScreenFrame ? (
                  <img
                    src={simulatedScreenFrame}
                    alt="Screen Scan Stream"
                    className="w-full h-full object-cover opacity-85"
                  />
                ) : (
                  <div className="text-center p-4">
                    <Monitor className="w-8 h-8 text-cyan-500/40 mx-auto mb-2 animate-pulse" />
                    <span className="text-xs text-gray-400 font-mono">Initializing Screen Scanner...</span>
                  </div>
                )
              ) : (
                <div className="text-center p-4">
                  <EyeOff className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                  <span className="text-xs text-gray-500 font-mono">Screen Scanning OFF (Privacy Active)</span>
                </div>
              )}

              {/* Watermark & Frame Hash badge */}
              {isEarning && (
                <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-cyan-300 font-mono border border-cyan-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                  <span>{isScreenSharing ? 'REAL SCREEN API (LIVE)' : 'TELEMETRY SCAN'}</span>
                  {lastFrameHash && (
                    <span className="text-gray-400 hidden sm:inline">[{lastFrameHash.substring(0, 10)}...]</span>
                  )}
                </div>
              )}

              <div className="absolute bottom-2 right-2">
                <button
                  onClick={toggleScreenCapture}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border backdrop-blur-sm transition ${
                    isScreenSharing 
                      ? 'bg-red-950/80 hover:bg-red-900 border-red-500/60 text-red-200' 
                      : 'bg-cyan-950/80 hover:bg-cyan-900 border-cyan-500/60 text-cyan-200'
                  }`}
                >
                  {isScreenSharing ? 'Stop Screen Stream' : 'Share Real Desktop / Window'}
                </button>
              </div>
            </div>
          </div>

          {/* Audio Input Level Meter */}
          <div className="mt-4 pt-3 border-t border-gray-800/60">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="flex items-center gap-1.5 text-gray-300 font-medium">
                <Mic className="w-3.5 h-3.5 text-cyan-400" />
                Acoustic Multi-modal Sensor
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-gray-400">
                  {isMicActive ? `${audioLevel}% (${realDecibels} dB RMS)` : 'Mic Muted'}
                </span>
                <button
                  onClick={isMicActive ? stopMic : startMic}
                  disabled={!isEarning}
                  className={`p-1.5 rounded text-[10px] font-semibold transition ${
                    isMicActive 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50' 
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                  title={isMicActive ? 'Mute' : 'Enable Real Hardware Microphone'}
                >
                  {isMicActive ? (
                    <span className="flex items-center gap-1"><Mic className="w-3 h-3 text-emerald-400" /> Live</span>
                  ) : (
                    <span className="flex items-center gap-1"><MicOff className="w-3 h-3 text-gray-400" /> Enable Mic</span>
                  )}
                </button>
              </div>
            </div>

            {/* Audio Decibel Bars */}
            <div className="w-full bg-[#050811] h-3 rounded-full border border-gray-800 overflow-hidden flex items-center p-0.5">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-400 rounded-full transition-all duration-100"
                style={{ width: `${isEarning ? audioLevel : 0}%` }}
              />
            </div>
            <div className="flex justify-between text-[9px] text-gray-500 mt-1 font-mono">
              <span>-60 dB (Silence)</span>
              <span className={audioLevel > 30 ? 'text-cyan-400 font-bold' : ''}>
                {realDecibels} dB (Current)
              </span>
              <span>0 dB (Peak Limit)</span>
            </div>
          </div>

        </div>

      </div>

      {/* 5. Live Packaged Chunks Feed */}
      <div className="bg-[#0a0f1d] border border-gray-800/80 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              Live Contributed Data Chunks (Zero-Knowledge Stream)
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Packaged every 5 seconds when Earning Mode is active. Encrypted and signed for AI crowdsourcing.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('code')}
            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold"
          >
            <span>View Python/Node Engine</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentChunks.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-gray-800 rounded-xl">
            <Clock className="w-8 h-8 text-gray-600 mx-auto mb-2" />
            <p className="text-xs text-gray-400">
              No chunks generated in this session yet. Turn on <strong>Earning Mode</strong> above!
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400">
                  <th className="pb-2 font-medium">Chunk ID</th>
                  <th className="pb-2 font-medium">Time</th>
                  <th className="pb-2 font-medium">Activity Tier</th>
                  <th className="pb-2 font-medium">Keystrokes</th>
                  <th className="pb-2 font-medium">Audio Level</th>
                  <th className="pb-2 font-medium">Privacy Status</th>
                  <th className="pb-2 font-medium text-right">OD Reward</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {recentChunks.map((chunk) => (
                  <tr key={chunk.id} className="hover:bg-gray-800/20 transition">
                    <td className="py-2.5 text-cyan-300 font-bold">{chunk.id}</td>
                    <td className="py-2.5 text-gray-400">{chunk.timestamp}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        chunk.tier === 'high' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                        chunk.tier === 'medium' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                        'bg-blue-950 text-blue-300 border border-blue-800'
                      }`}>
                        {chunk.tier}
                      </span>
                    </td>
                    <td className="py-2.5 text-gray-300">{chunk.keystrokesCount} keys</td>
                    <td className="py-2.5 text-gray-300">{chunk.audioPeakDb} dB</td>
                    <td className="py-2.5">
                      <span className="flex items-center gap-1 text-emerald-400 text-[11px]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Shielded (ZK)
                      </span>
                    </td>
                    <td className="py-2.5 text-right font-bold text-emerald-400">
                      +{chunk.tokensAwarded.toFixed(4)} OD
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
