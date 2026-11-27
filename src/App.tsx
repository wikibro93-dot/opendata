/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useTokenomics } from './hooks/useTokenomics';
import { useSensors } from './hooks/useSensors';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ChromeExtensionSimulator } from './components/ChromeExtensionSimulator';
import { TokenomicsView } from './components/TokenomicsView';
import { DataMarketplaceView } from './components/DataMarketplaceView';
import { WalletView } from './components/WalletView';
import { CodeExportView } from './components/CodeExportView';
import { MobileDeviceFrame } from './components/MobileDeviceFrame';
import { PWAInstallModal } from './components/PWAInstallModal';
import { Shield, Sparkles, Terminal, Download, Radio, Lock } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMobilePreview, setIsMobilePreview] = useState<boolean>(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState<boolean>(false);

  // Core Tokenomics & Anti-Fraud Engine
  const {
    isEarning,
    setIsEarning,
    activeTier,
    setActiveTier,
    earnedTokens,
    setEarnedTokens,
    chunksUploaded,
    recentChunks,
    keystrokesBuffer,
    keystrokeRateSec,
    antiFraud,
    registerKeystroke,
    simulateBotAttack,
    clearFraudFlag,
    transactions,
    withdrawFunds,
    marketMultiplier,
    setMarketMultiplier,
    usdEquivalent
  } = useTokenomics();

  // Handle direct data batch sale to Big AI Liquidity Pool
  const handleSellDataBatch = (tokens: number, usd: number, datasetName: string) => {
    withdrawFunds(tokens, 'USDT (ERC-20)', `${datasetName} [Smart Escrow: 0x9f2...a1]`);
  };

  // Multimodal Sensors (Screen & Audio Decibel)
  const {
    audioLevel,
    realDecibels,
    isMicActive,
    startMic,
    stopMic,
    isScreenSharing,
    screenStream,
    toggleScreenCapture,
    lastFrameHash
  } = useSensors(isEarning);

  // Render the current active view
  const renderCurrentTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            isEarning={isEarning}
            setIsEarning={setIsEarning}
            activeTier={activeTier}
            setActiveTier={setActiveTier}
            earnedTokens={earnedTokens}
            usdEquivalent={usdEquivalent}
            chunksUploaded={chunksUploaded}
            recentChunks={recentChunks}
            keystrokesBuffer={keystrokesBuffer}
            keystrokeRateSec={keystrokeRateSec}
            antiFraud={antiFraud}
            registerKeystroke={registerKeystroke}
            simulateBotAttack={simulateBotAttack}
            clearFraudFlag={clearFraudFlag}
            onNavigateTab={setActiveTab}
            audioLevel={audioLevel}
            realDecibels={realDecibels}
            isMicActive={isMicActive}
            startMic={startMic}
            stopMic={stopMic}
            isScreenSharing={isScreenSharing}
            screenStream={screenStream}
            toggleScreenCapture={toggleScreenCapture}
            simulatedScreenFrame=""
            lastFrameHash={lastFrameHash}
          />
        );
      case 'marketplace':
        return (
          <DataMarketplaceView
            earnedTokens={earnedTokens}
            usdEquivalent={usdEquivalent}
            chunksUploaded={chunksUploaded}
            onSellDataBatch={handleSellDataBatch}
            marketMultiplier={marketMultiplier}
            setMarketMultiplier={setMarketMultiplier}
            onNavigateTab={setActiveTab}
          />
        );
      case 'extension':
        return (
          <ChromeExtensionSimulator
            isEarning={isEarning}
            setIsEarning={setIsEarning}
            earnedTokens={earnedTokens}
            usdEquivalent={usdEquivalent}
            chunksUploaded={chunksUploaded}
            activeTier={activeTier}
            onNavigateTab={setActiveTab}
          />
        );
      case 'tokenomics':
        return (
          <TokenomicsView
            antiFraud={antiFraud}
            keystrokeRateSec={keystrokeRateSec}
            simulateBotAttack={simulateBotAttack}
            clearFraudFlag={clearFraudFlag}
            registerKeystroke={registerKeystroke}
            marketMultiplier={marketMultiplier}
            setMarketMultiplier={setMarketMultiplier}
            onNavigateTab={setActiveTab}
          />
        );
      case 'wallet':
        return (
          <WalletView
            earnedTokens={earnedTokens}
            usdEquivalent={usdEquivalent}
            transactions={transactions}
            withdrawFunds={withdrawFunds}
            antiFraud={antiFraud}
            marketMultiplier={marketMultiplier}
          />
        );
      case 'code':
        return <CodeExportView />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* Top Protocol Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        earnedTokens={earnedTokens}
        usdEquivalent={usdEquivalent}
        isEarning={isEarning}
        isMobilePreview={isMobilePreview}
        setIsMobilePreview={setIsMobilePreview}
        onOpenInstallModal={() => setIsInstallModalOpen(true)}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 lg:px-6 py-6 md:py-8">
        {isMobilePreview ? (
          <MobileDeviceFrame onClose={() => setIsMobilePreview(false)}>
            {renderCurrentTab()}
          </MobileDeviceFrame>
        ) : (
          renderCurrentTab()
        )}
      </main>

      {/* Protocol Footer */}
      <footer className="border-t border-gray-900 bg-[#050811] py-8 px-4 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-gray-300 font-mono">OpenData Decentralized Protocol</span>
            <span>•</span>
            <span>Contribute-to-Earn Multimodal AI Mesh</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-gray-400">
            <span className="flex items-center gap-1 text-emerald-400">
              <Shield className="w-3.5 h-3.5" />
              100% Privacy Halt on Standby
            </span>
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5" />
              Passphrase &amp; CVV Redacted
            </span>
            <button
              onClick={() => setActiveTab('code')}
              className="text-cyan-400 hover:text-cyan-300 font-mono underline"
            >
              Export Manifest V3 &amp; Backends
            </button>
          </div>
        </div>
      </footer>

      {/* PWA Guided Install Modal */}
      <PWAInstallModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
      />

    </div>
  );
}
