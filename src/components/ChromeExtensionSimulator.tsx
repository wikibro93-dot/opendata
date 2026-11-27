import React, { useState } from 'react';
import JSZip from 'jszip';
import { 
  Puzzle, 
  Download, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  Shield, 
  Info, 
  Sparkles, 
  Laptop,
  Flame,
  Power
} from 'lucide-react';
import { 
  EXTENSION_MANIFEST, 
  EXTENSION_POPUP_HTML, 
  EXTENSION_POPUP_JS, 
  EXTENSION_BACKGROUND_JS, 
  EXTENSION_CONTENT_JS, 
  INSTALLATION_GUIDE_MD 
} from '../constants/extensionCode';
import { ActivityTier } from '../types/opendata';

interface ChromeExtensionSimulatorProps {
  isEarning: boolean;
  setIsEarning: (val: boolean) => void;
  earnedTokens: number;
  usdEquivalent: number;
  chunksUploaded: number;
  activeTier: ActivityTier;
  onNavigateTab: (tab: string) => void;
}

export const ChromeExtensionSimulator: React.FC<ChromeExtensionSimulatorProps> = ({
  isEarning,
  setIsEarning,
  earnedTokens,
  usdEquivalent,
  chunksUploaded,
  activeTier,
  onNavigateTab
}) => {
  const [isPopupOpen, setIsPopupOpen] = useState(true);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copiedUrduGuide, setCopiedUrduGuide] = useState(false);

  // Generate real ZIP file of the Chrome Extension
  const handleDownloadZip = async () => {
    try {
      setDownloadingZip(true);
      const zip = new JSZip();

      // Extension files
      zip.file('manifest.json', EXTENSION_MANIFEST);
      zip.file('popup.html', EXTENSION_POPUP_HTML);
      zip.file('popup.js', EXTENSION_POPUP_JS);
      zip.file('background.js', EXTENSION_BACKGROUND_JS);
      zip.file('content.js', EXTENSION_CONTENT_JS);
      zip.file('README.md', INSTALLATION_GUIDE_MD);

      // Icons folder
      const iconsFolder = zip.folder('icons');
      if (iconsFolder) {
        // Minimal valid PNG data URI fallback or SVG
        const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><circle cx="64" cy="64" r="60" fill="#06b6d4"/><circle cx="64" cy="64" r="40" fill="#0f172a"/><path d="m50 40 40 24-40 24z" fill="#38bdf8"/></svg>`;
        iconsFolder.file('icon16.png', iconSvg);
        iconsFolder.file('icon48.png', iconSvg);
        iconsFolder.file('icon128.png', iconSvg);
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'OpenData-Chrome-Extension-v3.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (e) {
      console.error('Failed to create ZIP:', e);
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleCopyGuide = () => {
    navigator.clipboard.writeText(INSTALLATION_GUIDE_MD);
    setCopiedUrduGuide(true);
    setTimeout(() => setCopiedUrduGuide(false), 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner with 1-Click Download Button */}
      <div className="bg-gradient-to-r from-[#09152b] via-[#091c33] to-[#072421] border border-cyan-500/40 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
                DESKTOP COMPONENT #1
              </span>
              <span className="text-gray-400 text-xs">Google Chrome Manifest V3</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              OpenData Chrome Browser Extension
            </h2>
            <p className="text-xs md:text-sm text-gray-300 mt-1 max-w-2xl leading-relaxed">
              Complete, production-ready codebase with background Service Worker, safe keystroke cadence tracking (passwords strictly excluded), audio metrics &amp; instant privacy pause.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleDownloadZip}
              disabled={downloadingZip}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-sm shadow-lg shadow-cyan-500/25 transition active:scale-95 disabled:opacity-50"
            >
              {downloadingZip ? (
                <span>Packing ZIP...</span>
              ) : downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-black" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Extension (.ZIP)</span>
                </>
              )}
            </button>

            <button
              onClick={handleCopyGuide}
              className="flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 border border-gray-700 text-xs font-semibold transition"
            >
              {copiedUrduGuide ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedUrduGuide ? 'Guide Copied!' : 'Copy Install Guide'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Simulator Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Interactive Browser Shell with Popup (7 cols) */}
        <div className="lg:col-span-7 bg-[#0b101d] border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
          
          {/* Simulated Browser Chrome Top Bar */}
          <div className="bg-[#0f172a] border-b border-gray-800 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <div className="ml-3 text-[11px] font-mono text-gray-400">Google Chrome (Desktop)</div>
            </div>

            {/* Omnibox */}
            <div className="flex-1 max-w-sm mx-4 bg-[#090d16] border border-gray-700/60 rounded-lg px-3 py-1 text-[11px] text-gray-300 font-mono truncate flex items-center justify-between">
              <span>https://github.com/developer/workspace</span>
              <span className="text-[10px] text-gray-500">🔒 Secure</span>
            </div>

            {/* Browser Extension Toolbar Icons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPopupOpen(!isPopupOpen)}
                className={`relative p-1.5 rounded-lg border transition ${
                  isPopupOpen
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                    : 'bg-gray-800/80 border-gray-700 text-gray-300 hover:text-white'
                }`}
                title="Click to toggle OpenData Chrome Extension popup"
              >
                <Puzzle className="w-4 h-4 text-cyan-400" />
                {isEarning && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0f172a]"></span>
                )}
              </button>
            </div>
          </div>

          {/* Browser Window Body + Floating Popup Simulation */}
          <div className="p-6 bg-[#060911] min-h-[460px] relative flex items-center justify-center">
            
            {/* Background Web Page Mock (e.g. VS Code / Web research tab) */}
            <div className="absolute inset-4 rounded-xl border border-dashed border-gray-800 p-6 opacity-30 pointer-events-none select-none">
              <div className="h-4 bg-gray-800 rounded w-1/3 mb-4"></div>
              <div className="h-3 bg-gray-800/60 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-800/60 rounded w-4/5 mb-2"></div>
              <div className="h-3 bg-gray-800/60 rounded w-3/4 mb-4"></div>
              <div className="h-20 bg-gray-900 rounded-lg border border-gray-800 p-3">
                <div className="h-2.5 bg-cyan-900/40 rounded w-1/2 mb-2"></div>
                <div className="h-2.5 bg-cyan-900/40 rounded w-2/3"></div>
              </div>
            </div>

            {/* The Actual Simulated Extension Popup (matches popup.html 1:1) */}
            {isPopupOpen ? (
              <div className="relative z-20 w-[340px] bg-[#090d16] border border-gray-700/80 rounded-2xl p-4 shadow-2xl text-gray-100 animate-in fade-in zoom-in-95 duration-150">
                
                {/* Popup Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-800">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                      <Puzzle className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <span className="font-bold text-sm text-cyan-300 font-mono">OpenData Node</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    isEarning 
                      ? 'bg-emerald-950 text-emerald-400 border-emerald-800' 
                      : 'bg-gray-800 text-gray-400 border-gray-700'
                  }`}>
                    {isEarning ? 'EARNING ACTIVE' : 'STANDBY'}
                  </span>
                </div>

                {/* Earning Mode Toggle Box */}
                <div className={`p-3.5 rounded-xl border mb-3 flex items-center justify-between transition ${
                  isEarning 
                    ? 'bg-cyan-950/30 border-cyan-500/50 shadow-md shadow-cyan-950/40' 
                    : 'bg-[#111827] border-gray-800'
                }`}>
                  <div>
                    <div className="font-bold text-xs text-white">Earning Mode</div>
                    <div className="text-[10px] text-gray-400">
                      {isEarning ? 'Screen & typing data streaming' : 'All tracking paused. Privacy safe.'}
                    </div>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isEarning}
                      onChange={(e) => setIsEarning(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-12 h-6 bg-gray-700 rounded-full peer peer-checked:bg-emerald-500 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-6"></div>
                  </label>
                </div>

                {/* Metrics 2-Col Grid */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-[#0f172a] border border-gray-800 rounded-lg p-2.5">
                    <div className="text-[10px] text-gray-400">Earned Today</div>
                    <div className="text-sm font-bold text-cyan-400 font-mono">{earnedTokens.toFixed(2)} OD</div>
                    <div className="text-[9px] text-emerald-400">≈ ${usdEquivalent.toFixed(2)} USD</div>
                  </div>

                  <div className="bg-[#0f172a] border border-gray-800 rounded-lg p-2.5">
                    <div className="text-[10px] text-gray-400">Chunks Uploaded</div>
                    <div className="text-sm font-bold text-emerald-400 font-mono">{chunksUploaded} pkts</div>
                    <div className="text-[9px] text-gray-500">Zero-Knowledge P2P</div>
                  </div>
                </div>

                {/* Active Tier */}
                <div className="bg-[#0b1329] border border-blue-900/60 rounded-lg p-2.5 mb-3 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-blue-300">Active Mining Tier</div>
                    <div className="text-xs font-bold text-white capitalize">
                      {activeTier === 'high' ? 'High Coding (100 OD/hr)' : activeTier === 'medium' ? 'Medium Design (30 OD/hr)' : 'Base Browsing (10 OD/hr)'}
                    </div>
                  </div>
                  <span className="text-[9px] font-bold bg-blue-900 text-blue-200 px-1.5 py-0.5 rounded">
                    {isEarning ? 'ONLINE' : 'IDLE'}
                  </span>
                </div>

                {/* Privacy Guarantee Note */}
                <div className="text-[10px] text-gray-400 bg-[#050811] p-2.5 rounded-lg border border-gray-800/80 leading-relaxed mb-3">
                  🛡️ <strong>100% Privacy Guarantee:</strong> When turned OFF, tracking halts instantly. Password inputs, credit cards, and private windows are strictly excluded.
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => onNavigateTab('dashboard')}
                    className="flex-1 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition"
                  >
                    Open Dashboard
                  </button>
                  <button
                    onClick={() => onNavigateTab('wallet')}
                    className="flex-1 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold transition"
                  >
                    Withdraw
                  </button>
                </div>

              </div>
            ) : (
              <div className="text-center p-8 bg-[#090d16] border border-gray-800 rounded-xl max-w-xs">
                <Puzzle className="w-10 h-10 text-gray-600 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-gray-300">Extension Popup Closed</h4>
                <p className="text-xs text-gray-500 mt-1 mb-3">
                  Click the extension icon in the simulated Chrome toolbar above to reopen the popup.
                </p>
                <button
                  onClick={() => setIsPopupOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-semibold"
                >
                  Open Extension Popup
                </button>
              </div>
            )}

          </div>

          <div className="bg-[#0f172a] border-t border-gray-800 px-4 py-2 flex items-center justify-between text-[11px] text-gray-400 font-mono">
            <span>Extension State: {isEarning ? 'Active' : 'Standby'}</span>
            <span>Synced with Applet Engine</span>
          </div>
        </div>

        {/* Right: Step-by-Step Installation Instructions in Urdu & English (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Urdu / Hindi / English Installation Card */}
          <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Laptop className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">
                Chrome Mein Run / Test Karne Ka Tariqa
              </h3>
            </div>
            
            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              Aap is poore Chrome Extension ko apne laptop ya computer par asani se direct test kar sakte hain:
            </p>

            <ol className="space-y-3 text-xs text-gray-300">
              <li className="flex items-start gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold shrink-0 text-[11px]">1</span>
                <div>
                  <strong className="text-white">ZIP Download Karein:</strong> Upar diye gaye button se <code>OpenData-Chrome-Extension-v3.zip</code> download kar ke kisi folder mein Extract (Unzip) kar lein.
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold shrink-0 text-[11px]">2</span>
                <div>
                  <strong className="text-white">Chrome Extensions Page Kholein:</strong> Google Chrome ke URL bar mein likhein:
                  <div className="bg-[#050811] border border-gray-800 px-2 py-1 rounded font-mono text-[11px] text-cyan-300 mt-1 select-all">
                    chrome://extensions
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold shrink-0 text-[11px]">3</span>
                <div>
                  <strong className="text-white">Developer Mode ON Karein:</strong> Top-right corner par <strong>&quot;Developer mode&quot;</strong> ka toggle switch on karein.
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold shrink-0 text-[11px]">4</span>
                <div>
                  <strong className="text-white">Load Unpacked Par Click Karein:</strong> Top-left par <strong>&quot;Load unpacked&quot;</strong> button par click karein aur apna unzipped folder select karein!
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold shrink-0 text-[11px]">5</span>
                <div>
                  <strong className="text-white">Extension Start:</strong> Chrome toolbar mein OpenData ka icon aa jayega. Toggle switch ON karte hi background worker tokens generate karna shuru kar dega!
                </div>
              </li>
            </ol>
          </div>

          {/* Files Inside the Package */}
          <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-5">
            <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
              Included Extension Files
            </h4>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#050811] border border-gray-800/80">
                <span className="text-cyan-300">manifest.json</span>
                <span className="text-gray-500 text-[11px]">Manifest V3 config</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#050811] border border-gray-800/80">
                <span className="text-cyan-300">popup.html &amp; popup.js</span>
                <span className="text-gray-500 text-[11px]">UI &amp; Earning Toggle</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#050811] border border-gray-800/80">
                <span className="text-cyan-300">background.js</span>
                <span className="text-gray-500 text-[11px]">Service Worker &amp; Token Pulse</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#050811] border border-gray-800/80">
                <span className="text-cyan-300">content.js</span>
                <span className="text-gray-500 text-[11px]">Safe keystroke cadence filter</span>
              </div>
            </div>

            <div className="mt-4">
              <button
                onClick={() => onNavigateTab('code')}
                className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <span>Inspect Full Source Code</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
