import React, { useState, useEffect } from 'react';
import { Smartphone, Download, Check, Share, PlusSquare, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ isOpen, onClose }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Detect standalone mode
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const handleBeforePrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforePrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforePrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0b101d] border border-cyan-500/50 rounded-3xl w-full max-w-md p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3">
          <Smartphone className="w-6 h-6" />
        </div>

        <h3 className="text-lg font-extrabold text-white">Install OpenData PWA</h3>
        <p className="text-xs text-gray-400 mt-1">
          Component #2: Progressive Web App for Mobile &amp; Tablet devices with background media recording and offline capabilities.
        </p>

        {isInstalled ? (
          <div className="my-5 p-4 bg-emerald-950/60 border border-emerald-500/50 rounded-2xl text-xs text-emerald-300 flex items-center gap-3">
            <Check className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>OpenData is already running in native standalone PWA mode!</span>
          </div>
        ) : deferredPrompt ? (
          <div className="my-5 space-y-3">
            <p className="text-xs text-gray-300">
              One-tap direct browser installation is supported on this device.
            </p>
            <button
              onClick={handleInstallClick}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-black font-extrabold text-xs shadow-lg transition active:scale-95 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Install to Home Screen Now</span>
            </button>
          </div>
        ) : isIOS ? (
          <div className="my-5 p-4 bg-[#050811] border border-gray-800 rounded-2xl text-xs text-gray-300 space-y-2.5">
            <div className="font-bold text-white flex items-center gap-1.5">
              <span>Apple iOS Safari Instructions:</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold shrink-0 text-[10px]">1</span>
              <span>Tap the <strong className="text-cyan-300">Share</strong> button <Share className="w-3.5 h-3.5 inline mx-1" /> in Safari&apos;s bottom toolbar.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold shrink-0 text-[10px]">2</span>
              <span>Scroll down and tap <strong className="text-cyan-300">Add to Home Screen</strong> <PlusSquare className="w-3.5 h-3.5 inline mx-1" />.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold shrink-0 text-[10px]">3</span>
              <span>Open the app from your home screen for full standalone experience.</span>
            </div>
          </div>
        ) : (
          <div className="my-5 p-4 bg-[#050811] border border-gray-800 rounded-2xl text-xs text-gray-300 space-y-2">
            <div className="font-bold text-white">Browser Installation Guide:</div>
            <p className="text-[11px] text-gray-400">
              In your Chrome or Chromium browser menu (⋮), tap <strong>&quot;Install app&quot;</strong> or <strong>&quot;Add to Home Screen&quot;</strong> to run OpenData with native app acceleration and offline sync.
            </p>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-xs font-semibold transition"
        >
          Close
        </button>

      </div>
    </div>
  );
};
