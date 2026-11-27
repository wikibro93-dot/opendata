import React, { useState } from 'react';
import JSZip from 'jszip';
import { 
  Code2, 
  Copy, 
  Check, 
  Download, 
  FileCode, 
  Terminal, 
  FileText, 
  Cpu, 
  Layers,
  Sparkles
} from 'lucide-react';
import { 
  ALL_SNIPPETS, 
  EXTENSION_MANIFEST, 
  EXTENSION_POPUP_HTML, 
  EXTENSION_POPUP_JS, 
  EXTENSION_BACKGROUND_JS, 
  EXTENSION_CONTENT_JS, 
  TOKENOMICS_NODE_JS, 
  TOKENOMICS_PYTHON_PY, 
  INSTALLATION_GUIDE_MD,
  CodeSnippet 
} from '../constants/extensionCode';

export const CodeExportView: React.FC = () => {
  const [selectedSnippet, setSelectedSnippet] = useState<CodeSnippet>(ALL_SNIPPETS[0]);
  const [copied, setCopied] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadAllZip = async () => {
    try {
      setDownloadingZip(true);
      const zip = new JSZip();

      // Extension folder
      const extFolder = zip.folder('chrome_extension');
      if (extFolder) {
        extFolder.file('manifest.json', EXTENSION_MANIFEST);
        extFolder.file('popup.html', EXTENSION_POPUP_HTML);
        extFolder.file('popup.js', EXTENSION_POPUP_JS);
        extFolder.file('background.js', EXTENSION_BACKGROUND_JS);
        extFolder.file('content.js', EXTENSION_CONTENT_JS);
        const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><circle cx="64" cy="64" r="60" fill="#06b6d4"/><circle cx="64" cy="64" r="40" fill="#0f172a"/><path d="m50 40 40 24-40 24z" fill="#38bdf8"/></svg>`;
        const icons = extFolder.folder('icons');
        icons?.file('icon16.png', iconSvg);
        icons?.file('icon48.png', iconSvg);
        icons?.file('icon128.png', iconSvg);
      }

      // Backend Tokenomics folder
      const backendFolder = zip.folder('tokenomics_backend');
      if (backendFolder) {
        backendFolder.file('tokenomics_engine.js', TOKENOMICS_NODE_JS);
        backendFolder.file('tokenomics_engine.py', TOKENOMICS_PYTHON_PY);
      }

      // Guides
      zip.file('INSTALLATION_GUIDE.md', INSTALLATION_GUIDE_MD);

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'OpenData-Full-System-Suite.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
              SOURCE REPOSITORY &amp; ARTIFACTS
            </span>
            <span className="text-gray-400 text-xs">Production Ready Files</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Complete OpenData Codebase Suite
          </h2>
          <p className="text-xs md:text-sm text-gray-400 mt-1 max-w-2xl">
            Inspect, copy, or download the exact modular source code for the Chrome Extension (Manifest V3), PWA, and Node.js &amp; Python Tokenomics backends.
          </p>
        </div>

        <button
          onClick={handleDownloadAllZip}
          disabled={downloadingZip}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-extrabold text-xs shadow-lg shadow-cyan-500/25 transition active:scale-95 disabled:opacity-50 whitespace-nowrap"
        >
          {downloadingZip ? (
            <span>Generating ZIP...</span>
          ) : downloadSuccess ? (
            <>
              <Check className="w-4 h-4 text-black" />
              <span>Full Suite Downloaded!</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download Full Suite (.ZIP)</span>
            </>
          )}
        </button>
      </div>

      {/* Code Browser Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Sidebar: File List */}
        <div className="lg:col-span-4 bg-[#0b101d] border border-gray-800 rounded-2xl p-4 space-y-4">
          
          <div>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-2 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Chrome Extension (V3)</span>
            </div>
            <div className="space-y-1">
              {ALL_SNIPPETS.filter(s => s.category === 'extension').map(snippet => (
                <button
                  key={snippet.filename}
                  onClick={() => setSelectedSnippet(snippet)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono flex items-center justify-between transition ${
                    selectedSnippet.filename === snippet.filename
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                      : 'text-gray-400 hover:bg-gray-800/60 hover:text-gray-200'
                  }`}
                >
                  <span className="truncate">{snippet.filename}</span>
                  <span className="text-[10px] text-gray-500 uppercase">{snippet.language}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-gray-800/80">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-2 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>Backend Engines</span>
            </div>
            <div className="space-y-1">
              {ALL_SNIPPETS.filter(s => s.category === 'tokenomics').map(snippet => (
                <button
                  key={snippet.filename}
                  onClick={() => setSelectedSnippet(snippet)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono flex items-center justify-between transition ${
                    selectedSnippet.filename === snippet.filename
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
                      : 'text-gray-400 hover:bg-gray-800/60 hover:text-gray-200'
                  }`}
                >
                  <span className="truncate">{snippet.filename}</span>
                  <span className="text-[10px] text-gray-500 uppercase">{snippet.language}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Main: Code Viewer */}
        <div className="lg:col-span-8 bg-[#0b101d] border border-gray-800 rounded-2xl overflow-hidden flex flex-col">
          
          {/* Header Bar */}
          <div className="bg-[#0f172a] border-b border-gray-800 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-cyan-400" />
              <span className="font-bold font-mono text-xs text-white">
                {selectedSnippet.filename}
              </span>
              <span className="text-[11px] text-gray-400 hidden sm:inline">
                — {selectedSnippet.description}
              </span>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-medium transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          {/* Syntax Content Box */}
          <div className="p-4 bg-[#050811] overflow-x-auto max-h-[580px]">
            <pre className="text-xs font-mono text-gray-300 leading-relaxed">
              <code>{selectedSnippet.code}</code>
            </pre>
          </div>

        </div>

      </div>

    </div>
  );
};
