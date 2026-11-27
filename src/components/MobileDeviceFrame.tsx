import React from 'react';
import { Smartphone, Monitor, X } from 'lucide-react';

interface MobileDeviceFrameProps {
  children: React.ReactNode;
  onClose: () => void;
}

export const MobileDeviceFrame: React.FC<MobileDeviceFrameProps> = ({ children, onClose }) => {
  return (
    <div className="flex flex-col items-center justify-center py-4">
      
      {/* Top Banner indicating Mobile PWA Simulator Mode */}
      <div className="flex items-center gap-3 bg-[#0b101d] border border-cyan-500/40 px-4 py-2 rounded-xl mb-4 text-xs">
        <Smartphone className="w-4 h-4 text-cyan-400" />
        <span className="text-gray-300 font-mono">
          Mobile PWA Simulator Active (390 x 844 px Viewport)
        </span>
        <button
          onClick={onClose}
          className="text-xs text-cyan-400 hover:text-cyan-300 font-bold ml-2 underline"
        >
          Exit to Full Desktop
        </button>
      </div>

      {/* Simulated Smartphone Bezel */}
      <div className="relative w-full max-w-[390px] h-[780px] bg-black rounded-[48px] p-3 shadow-2xl ring-1 ring-gray-700/80 shadow-cyan-950/40 flex flex-col overflow-hidden">
        
        {/* Dynamic Island / Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-900 ml-auto mr-3"></div>
        </div>

        {/* Screen Content Wrapper */}
        <div className="w-full h-full bg-[#030712] rounded-[36px] overflow-y-auto overflow-x-hidden pt-7 pb-4 px-3 flex flex-col text-gray-100 relative">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-600 rounded-full pointer-events-none"></div>
      </div>
    </div>
  );
};
