import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Building2, 
  ShoppingCart, 
  Sparkles, 
  ArrowRight, 
  DollarSign, 
  Database, 
  ShieldCheck, 
  FileCheck2, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  Bot, 
  ExternalLink, 
  Cpu, 
  UserCheck, 
  Coins, 
  Zap, 
  Repeat, 
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { USD_PER_OD } from '../hooks/useTokenomics';

interface DataMarketplaceViewProps {
  earnedTokens: number;
  usdEquivalent: number;
  chunksUploaded: number;
  onSellDataBatch: (tokens: number, usd: number, datasetName: string) => void;
  marketMultiplier: number;
  setMarketMultiplier: (val: number) => void;
  onNavigateTab: (tab: string) => void;
}

export interface EnterpriseDataset {
  id: string;
  title: string;
  category: 'LLM Reasoning & Coding' | 'Computer-Use & Vision Agents' | 'Acoustic & Speech';
  sampleCount: string;
  totalValueUsd: number;
  pricePerRecordOd: number;
  buyers: string[];
  description: string;
  privacyProof: string;
  format: string;
  verified: boolean;
}

export const DataMarketplaceView: React.FC<DataMarketplaceViewProps> = ({
  earnedTokens,
  usdEquivalent,
  chunksUploaded,
  onSellDataBatch,
  marketMultiplier,
  setMarketMultiplier,
  onNavigateTab
}) => {
  const [activePortal, setActivePortal] = useState<'seller' | 'buyer' | 'architecture'>('seller');
  const [selectedDataset, setSelectedDataset] = useState<string | null>(null);
  const [purchaseSuccessMessage, setPurchaseSuccessMessage] = useState<string | null>(null);
  const [sellBatchSuccess, setSellBatchSuccess] = useState<string | null>(null);
  const [treasuryPoolUsd, setTreasuryPoolUsd] = useState<number>(1425800);

  // Enterprise Datasets curated from crowdsourced OpenData nodes
  const datasets: EnterpriseDataset[] = [
    {
      id: 'OD-DATA-101',
      title: 'Multimodal Coding & Logic Trajectories (1.8M Workflows)',
      category: 'LLM Reasoning & Coding',
      sampleCount: '1,840,000 trajectories',
      totalValueUsd: 184000,
      pricePerRecordOd: 1.0,
      buyers: ['Frontier AI Lab (RLHF)', 'Code Generation AI Corp', 'Autonomous Agent Foundation'],
      description: 'Zero-Knowledge keystroke cadence, error-correction traces, and multi-file code editing trajectories for training next-gen programming foundation models.',
      privacyProof: 'zk-SNARK PII Filtered (RFC-9401)',
      format: 'JSONL / Parquet (HuggingFace standard)',
      verified: true
    },
    {
      id: 'OD-DATA-102',
      title: 'Desktop UI & Computer-Use Action Maps (920K Workflows)',
      category: 'Computer-Use & Vision Agents',
      sampleCount: '920,000 UI events',
      totalValueUsd: 92000,
      pricePerRecordOd: 0.8,
      buyers: ['Robotic Process AI Corp', 'OS Agent Intelligence', 'Enterprise Workflow AI'],
      description: 'Privacy-blurred screen heatmaps, mouse trajectory curves, and application state transitions for training autonomous "Computer-Use" AI agents.',
      privacyProof: 'Pixel-level Blur + DOM Masking',
      format: 'HDF5 + WebP Keyframes',
      verified: true
    },
    {
      id: 'OD-DATA-103',
      title: 'Multilingual Acoustic Cadence & Voice Resonation (540K Chunks)',
      category: 'Acoustic & Speech',
      sampleCount: '540,000 audio bursts',
      totalValueUsd: 54000,
      pricePerRecordOd: 0.5,
      buyers: ['Conversational AI Labs', 'Realtime Speech Synthesis Group'],
      description: 'Anonymized speech rhythm, ambient frequency profiles, and vocal pause telemetry for zero-latency speech-to-speech AI models.',
      privacyProof: 'Spectrogram-only (Zero raw voice saved)',
      format: 'Mel-Spectrogram Array .npy',
      verified: true
    }
  ];

  // User Sells their own data batch to the AI Treasury Pool
  const handleUserSellData = () => {
    if (earnedTokens < 10) {
      alert("Aapke paas kam az kam 10 OD tokens hone chahiye data batch sell karne ke liye.");
      return;
    }

    const batchTokens = Math.min(earnedTokens, 50);
    const payoutUsd = Number((batchTokens * USD_PER_OD * marketMultiplier).toFixed(2));
    
    onSellDataBatch(batchTokens, payoutUsd, "AI Data Liquidity Pool (Frontier Labs)");
    setTreasuryPoolUsd(prev => prev + payoutUsd * 2); // Treasury expands

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.5 }
      });
    } catch (e) {
      console.log(e);
    }

    setSellBatchSuccess(`Zabardast! Aapka ${batchTokens.toFixed(2)} OD Data Batch $${payoutUsd.toFixed(2)} USD mein Big AI Liquidity Pool ne khareed liya hai! Funds aapke wallet mein add ho gaye.`);
    setTimeout(() => setSellBatchSuccess(null), 6000);
  };

  // Enterprise AI Buyer simulation: Buys $25,000 USD worth of dataset
  const handleEnterpriseBuySimulation = (dataset: EnterpriseDataset) => {
    const purchaseAmountUsd = 25000;
    setTreasuryPoolUsd(prev => prev + purchaseAmountUsd);
    
    // AI purchasing pressure increases token multiplier
    const newMultiplier = Number((marketMultiplier + 0.1).toFixed(2));
    setMarketMultiplier(newMultiplier);

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log(e);
    }

    setPurchaseSuccessMessage(
      `Enterprise Order Executed! Frontier AI Lab ne "${dataset.title}" ke liye $${purchaseAmountUsd.toLocaleString()} USD Treasury Escrow mein deposit kiye. OD Token demand barh gayi (Multiplier: ${newMultiplier}x)!`
    );
    setTimeout(() => setPurchaseSuccessMessage(null), 7000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Explaining the Economic Loop */}
      <div className="bg-gradient-to-r from-[#0d162a] via-[#091b34] to-[#062922] border border-cyan-500/40 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
                AI MARKETPLACE &amp; DATA LIQUIDITY
              </span>
              <span className="text-gray-400 text-xs">How Big AI Buys &amp; Users Sell Data</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Big AI Companies Data Kaise Buy Karti Hain?
            </h2>
            <p className="text-xs md:text-sm text-gray-300 mt-2 max-w-3xl leading-relaxed">
              OpenData ka contribute-to-earn model ek direct economic bridge hai: <strong>Contributors (Users)</strong> screen, cadence aur audio telemetry donate kar ke <strong>OD Tokens</strong> earn karte hain. <strong>Big AI Labs (OpenAI, Google, Meta, Anthropic)</strong> unhi verified datasets ko license karne ke liye millions of dollars Treasury mein deposit karte hain, jisse aap apne tokens direct cash out karte hain!
            </p>
          </div>

          {/* Treasury Pool Gauge */}
          <div className="bg-[#050811]/90 border border-cyan-500/50 rounded-2xl p-4 min-w-[240px] text-right font-mono">
            <div className="text-[11px] text-gray-400">AI Treasury Reserve Pool</div>
            <div className="text-2xl font-black text-emerald-400 tracking-tight">
              ${treasuryPoolUsd.toLocaleString()} <span className="text-xs font-sans text-emerald-300">USD</span>
            </div>
            <div className="text-[10px] text-cyan-300 mt-1 flex items-center justify-end gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>100% Backed for Instant User Cashout</span>
            </div>
          </div>
        </div>

        {/* 3 Tab Mode Switcher */}
        <div className="mt-6 pt-4 border-t border-gray-800/80 flex flex-wrap gap-2">
          <button
            onClick={() => setActivePortal('seller')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activePortal === 'seller'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-md'
                : 'bg-gray-900/80 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Coins className="w-4 h-4" />
            <span>1. User Perspective: Apna Data Kaise Bechein?</span>
          </button>

          <button
            onClick={() => setActivePortal('buyer')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activePortal === 'buyer'
                ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-black shadow-md'
                : 'bg-gray-900/80 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>2. Big AI Perspective: AI Data Kaise Buy Karta Hai?</span>
          </button>

          <button
            onClick={() => setActivePortal('architecture')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activePortal === 'architecture'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                : 'bg-gray-900/80 text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>3. Complete Architectural Flowchart</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {sellBatchSuccess && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-500/80 rounded-2xl text-xs text-emerald-200 flex items-center gap-3 shadow-lg">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{sellBatchSuccess}</span>
        </div>
      )}

      {purchaseSuccessMessage && (
        <div className="p-4 bg-cyan-950/80 border border-cyan-500/80 rounded-2xl text-xs text-cyan-200 flex items-center gap-3 shadow-lg">
          <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
          <span>{purchaseSuccessMessage}</span>
        </div>
      )}

      {/* MODE 1: USER / SELLER PORTAL */}
      {activePortal === 'seller' && (
        <div className="space-y-6">
          
          {/* How User Sells Data Step-by-Step Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-5">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold font-mono text-sm mb-3">
                1
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">Earning Mode ON Karein</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Aap extension ya PWA mein Earning Mode ON rakhte hain. System aapke typing cadence, screen actions aur audio frequency ka <strong>privacy-shielded chunk</strong> banata hai.
              </p>
            </div>

            <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold font-mono text-sm mb-3">
                2
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">OD Tokens Mint Hotay Hain</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Har chunk verify honay par aapko smart contract ke zariye <strong>OD Tokens</strong> milte hain (10 OD se 100 OD per hour activity tier ke mutabiq).
              </p>
            </div>

            <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-5">
              <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold font-mono text-sm mb-3">
                3
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">Direct Cash Out / Sell</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Aap apne tokens seedha <strong>Treasury Pool</strong> ko de kar PayPal, USDT, ya Bank Transfer mein cash out kar lete hain (100 OD = $10.00 USD).
              </p>
            </div>

          </div>

          {/* Interactive "Sell Data Batch to AI" Box */}
          <div className="bg-[#0b101d] border border-cyan-500/40 rounded-3xl p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Coins className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-bold text-white">
                    Aapka Live Data Inventory &amp; Instant Sell Option
                  </h3>
                </div>
                <p className="text-xs text-gray-400 max-w-xl">
                  Aapke paas is waqt <strong>{earnedTokens.toFixed(2)} OD Tokens</strong> ({chunksUploaded} verified data chunks) hain. Aap direct Big AI Liquidity Pool ko sell kar sakte hain.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleUserSellData}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition active:scale-95 flex items-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Sell 50 OD Batch to AI ($5.00 USD)</span>
                </button>

                <button
                  onClick={() => onNavigateTab('wallet')}
                  className="px-4 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <span>Go to PayPal / Crypto Cashout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Urdu Detail Box */}
            <div className="mt-5 p-4 bg-[#050811] border border-gray-800 rounded-2xl text-xs text-gray-300 space-y-2 leading-relaxed">
              <div className="font-bold text-cyan-300">💡 User Ke Liye Sell Karne Ke 2 Tariqe Hain:</div>
              <ul className="list-disc list-inside space-y-1 text-gray-400 text-[11px]">
                <li><strong className="text-gray-200">Tariqa 1 (Instant Pool Cashout):</strong> Aapko kisi buyer ka intezar nahi karna parta. OpenData ka Treasury Pool pehle se AI companies ke advance funds se bhara hota hai. Aap &quot;Withdraw&quot; dabate hain aur foran PayPal ya Crypto mil jati hai.</li>
                <li><strong className="text-gray-200">Tariqa 2 (High-Value Dataset Auction):</strong> Agar aap developer hain aur 50 hours coding logic contribute ki hai, toh AI companies aisi high-value coding trajectories ke liye 2x se 5x tak premium rates offer karti hain!</li>
              </ul>
            </div>
          </div>

        </div>
      )}

      {/* MODE 2: BIG AI BUYER PERSPECTIVE */}
      {activePortal === 'buyer' && (
        <div className="space-y-6">
          
          <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-5">
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-1">
              <Building2 className="w-5 h-5 text-emerald-400" />
              Big AI Companies (OpenAI, Anthropic, Google) Ye Data Kyun Aur Kaise Buy Karti Hain?
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Modern AI models (jaise Gemini 2.5, Claude 3.7, GPT-5) ko train karne ke liye internet ka public text khatam ho chuka hai (Data Wall). Ab AI companies ko <strong>Multimodal Human Thought Trajectories</strong> chahiye: Insan screen par kaise kaam karta hai, code likhtay waqt errors kaise fix karta hai, aur applications kaise operate karta hai.
            </p>
          </div>

          {/* Dataset Marketplace Catalog */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {datasets.map((ds) => (
              <div
                key={ds.id}
                className="bg-[#0b101d] border border-gray-800 hover:border-cyan-500/50 rounded-2xl p-5 flex flex-col justify-between transition shadow-lg group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-mono">
                      {ds.id}
                    </span>
                    <span className="text-[11px] text-emerald-400 font-mono font-bold">
                      ${ds.totalValueUsd.toLocaleString()} USD
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition mb-2">
                    {ds.title}
                  </h4>

                  <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                    {ds.description}
                  </p>

                  <div className="space-y-1.5 text-[11px] font-mono bg-[#050811] p-3 rounded-xl border border-gray-800/80 mb-4">
                    <div className="flex justify-between text-gray-400">
                      <span>Volume:</span>
                      <span className="text-gray-200">{ds.sampleCount}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Standard:</span>
                      <span className="text-emerald-400">{ds.privacyProof}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Format:</span>
                      <span className="text-gray-300">{ds.format}</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-gray-500 mb-3">
                    Active Enterprise Buyers: {ds.buyers.join(', ')}
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => handleEnterpriseBuySimulation(ds)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-md transition active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Simulate AI Buyer Purchase ($25,000)</span>
                  </button>
                  <p className="text-[9px] text-gray-500 text-center mt-1.5">
                    Deposits real USD into OpenData Treasury Liquidity Pool
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* MODE 3: COMPLETE ARCHITECTURAL FLOWCHART */}
      {activePortal === 'architecture' && (
        <div className="space-y-6">
          
          <div className="bg-[#0b101d] border border-gray-800 rounded-3xl p-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-purple-400" />
              Full Value Circulation Loop (From User Node to Big AI Treasury)
            </h3>

            {/* Visual Step-by-Step Flow */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              
              {/* Step 1 */}
              <div className="bg-[#050811] border border-cyan-500/40 rounded-2xl p-4 relative">
                <div className="text-[10px] font-bold text-cyan-400 font-mono mb-1">STAGE 1: COLLECTION</div>
                <div className="font-bold text-white text-xs mb-1">Contributor (User)</div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  User apne laptop par Chrome extension ya mobile PWA chalata hai. Screen gestures, typing rhythm aur audio frequencies capture hoti hain (passwords 100% masked).
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-[#050811] border border-blue-500/40 rounded-2xl p-4 relative">
                <div className="text-[10px] font-bold text-blue-400 font-mono mb-1">STAGE 2: VALIDATION</div>
                <div className="font-bold text-white text-xs mb-1">P2P Validator Mesh</div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Decentralized nodes data ko anonymize karte hain, anti-fraud check (&gt;50 keys/s macro bot filter) pass karte hain, aur ZK Proof of Contribution generate karte hain.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-[#050811] border border-emerald-500/40 rounded-2xl p-4 relative">
                <div className="text-[10px] font-bold text-emerald-400 font-mono mb-1">STAGE 3: CURATION &amp; SALE</div>
                <div className="font-bold text-white text-xs mb-1">AI Data Marketplace</div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Big AI labs (OpenAI, Google Gemini, Tesla) Parquet/JSONL formats mein verified datasets buy karte hain aur USD/USDC Treasury mein wire karte hain.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-[#050811] border border-purple-500/40 rounded-2xl p-4 relative">
                <div className="text-[10px] font-bold text-purple-400 font-mono mb-1">STAGE 4: LIQUIDITY PAYOUT</div>
                <div className="font-bold text-white text-xs mb-1">Treasury Payout Loop</div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Treasury se users ke OD Tokens redeem hotay hain: 100 OD Tokens = $10.00 USD. Users PayPal, USDT, Solana ya Direct Bank se apne paise withdraw kar lete hain!
                </p>
              </div>

            </div>

            {/* Summary Formula */}
            <div className="mt-6 p-4 bg-purple-950/20 border border-purple-800/40 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
              <div className="text-gray-300">
                <strong className="text-purple-300">Economic Equation:</strong> Total Enterprise Dataset License Fees = OpenData Liquidity Reserve = Guaranteed User Payouts ($0.10 / OD)
              </div>
              <button
                onClick={() => onNavigateTab('wallet')}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold whitespace-nowrap transition"
              >
                Withdraw My Tokens Now
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
