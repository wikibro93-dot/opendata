export type ActivityTier = 'low' | 'medium' | 'high';

export interface TierInfo {
  id: ActivityTier;
  label: string;
  description: string;
  tokensPerHour: number;
  usdPerHour: number;
  color: string;
}

export interface KeystrokeMetric {
  timestamp: number;
  count: number;
  instantaneousWpm: number;
  isPasswordInputExcluded: boolean;
}

export interface MultimodalChunk {
  id: string;
  timestamp: string;
  tier: ActivityTier;
  tokensAwarded: number;
  screenSnapshotUrl?: string;
  keystrokesCount: number;
  audioPeakDb: number;
  privacyShielded: boolean;
  hash: string;
  status: 'buffered' | 'encrypted' | 'submitted';
}

export interface AntiFraudStatus {
  isFlagged: boolean;
  fraudScore: number; // 0 to 100
  reason: string | null;
  flaggedTimestamp: number | null;
  unnaturalSpeedDetected: boolean;
  keystrokesPerSecond: number;
}

export interface WalletTransaction {
  id: string;
  type: 'earn' | 'withdraw';
  tokenAmount: number;
  usdAmount: number;
  method: 'PayPal' | 'USDT (ERC-20)' | 'Solana (SOL)' | 'Ethereum (ETH)' | 'Bank Transfer';
  recipient: string;
  timestamp: string;
  status: 'completed' | 'processing' | 'flagged';
  txHash: string;
}

export interface ExtensionSettings {
  screenScanningEnabled: boolean;
  audioInputEnabled: boolean;
  keystrokeMetricsEnabled: boolean;
  autoPauseOnIdle: boolean;
  idleTimeoutMinutes: number;
  privacyPasswordFilter: boolean;
}
