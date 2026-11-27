import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Wallet, 
  Puzzle, 
  BarChart3, 
  Code2, 
  Smartphone, 
  Monitor, 
  Download, 
  ShieldCheck,
  Radio,
  Building2
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  earnedTokens: number;
  usdEquivalent: number;
  isEarning: boolean;
  isMobilePreview: boolean;
  setIsMobilePreview: (val: boolean) => void;
  onOpenInstallModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  earnedTokens,
  usdEquivalent,
  isEarning,
  isMobilePreview,
  setIsMobilePreview,
  onOpenInstallModal
}) => {
  const [onlineNodes] = useState(14892);

  return (
    <header className="sticky top-0 z-40 bg-[#070b14]/90 backdrop-blur-md border-b border-gray-800/80 px-4 lg:px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Brand & Network Status */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-emerald-500 p-[1px] shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#0a0f1d] rounded-xl flex items-center justify-center">
                <Radio className={`w-5 h-5 ${isEarning ? 'text-cyan-400 animate-pulse' : 'text-gray-400'}`} />
              </div>
              {isEarning && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-lg text-white font-mono">OpenData</span>
                <span className="text-[10px] font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800/60 px-1.5 py-0.5 rounded">v3.2 PRO</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-gray-400">
                <span className="flex items-center gap-1 text-emerald-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  {onlineNodes.toLocaleString()} Nodes
                </span>
                <span>•</span>
                <span className="text-gray-500">Decentralized P2P</span>
              </div>
            </div>
          </div>

          {/* Quick Mobile PWA Toggle */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              onClick={() => setIsMobilePreview(!isMobilePreview)}
              className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-white"
              title="Toggle Mobile View"
            >
              <Smartphone className="w-4 h-4 text-cyan-400" />
            </button>
            <button
              onClick={onOpenInstallModal}
              className="px-2.5 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold"
            >
              PWA
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-[#0a0f1d] p-1 rounded-xl border border-gray-800/80 overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'dashboard'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('extension')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'extension'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
            }`}
          >
            <Puzzle className="w-3.5 h-3.5" />
            <span>Chrome Extension</span>
          </button>

          <button
            onClick={() => setActiveTab('tokenomics')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'tokenomics'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Tokenomics & AI Guard</span>
          </button>

          <button
            onClick={() => setActiveTab('marketplace')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition relative ${
              activeTab === 'marketplace'
                ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Buy & Sell Hub</span>
            <span className="hidden lg:inline text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-1 rounded font-mono">
              SELL
            </span>
          </button>

          <button
            onClick={() => setActiveTab('wallet')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'wallet'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>Wallet & Payout</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'code'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code & Exporter</span>
          </button>
        </nav>

        {/* Live Token Balance & Device View Switcher */}
        <div className="hidden md:flex items-center gap-3">
          {/* Viewport Frame Toggle */}
          <button
            onClick={() => setIsMobilePreview(!isMobilePreview)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
              isMobilePreview 
                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300' 
                : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-gray-200'
            }`}
            title="Toggle between Desktop and Mobile PWA frame"
          >
            {isMobilePreview ? <Smartphone className="w-3.5 h-3.5 text-cyan-400" /> : <Monitor className="w-3.5 h-3.5" />}
            <span>{isMobilePreview ? 'Mobile Frame' : 'Full Screen'}</span>
          </button>

          {/* PWA Install Button */}
          <button
            onClick={onOpenInstallModal}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Install PWA</span>
          </button>

          {/* Live Wallet Pill */}
          <div 
            onClick={() => setActiveTab('wallet')}
            className="flex items-center gap-2 bg-[#0c1322] border border-cyan-900/60 hover:border-cyan-500/60 px-3 py-1.5 rounded-xl cursor-pointer transition shadow-inner group"
          >
            <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-125 transition"></div>
            <div className="text-right">
              <div className="text-xs font-bold text-white font-mono tracking-tight">
                {earnedTokens.toFixed(2)} <span className="text-cyan-400 font-sans">OD</span>
              </div>
              <div className="text-[10px] text-emerald-400 font-medium">
                ≈ ${usdEquivalent.toFixed(2)} USD
              </div>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};
