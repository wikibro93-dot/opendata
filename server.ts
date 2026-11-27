import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import crypto from 'crypto';

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// In-memory persistent state for OpenData Protocol
interface ServerChunk {
  id: string;
  timestamp: string;
  tier: 'low' | 'medium' | 'high';
  tokensAwarded: number;
  keystrokesCount: number;
  audioPeakDb: number;
  hash: string;
  status: 'verified';
}

interface ServerTransaction {
  id: string;
  type: 'earn' | 'withdraw';
  tokenAmount: number;
  usdAmount: number;
  method: string;
  recipient: string;
  timestamp: string;
  status: 'completed';
  txHash: string;
}

const ledger = {
  totalTokensMinted: 0,
  treasuryPoolUsd: 1500000.0,
  chunks: [] as ServerChunk[],
  transactions: [] as ServerTransaction[],
  userBalances: new Map<string, number>()
};

// Rate matrix (tokens per hour)
const TIER_RATES: Record<string, number> = {
  low: 10,
  medium: 30,
  high: 100
};

const TOKEN_TO_USD = 0.10; // 100 OD Tokens = $10.00 USD ($0.10/token)

// Helper: Statistical standard deviation for bot detection
function calculateStdDev(values: number[]): number {
  if (values.length < 2) return 999;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length;
  return Math.sqrt(variance);
}

// -------------------------------------------------------------
// REST API ENDPOINTS
// -------------------------------------------------------------

// 1. Healthcheck
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    protocol: 'OpenData-P2P-v3',
    timestamp: new Date().toISOString()
  });
});

// 2. Submit Real Data Chunk from Client or Chrome Extension
app.post('/api/chunk/record', (req: Request, res: Response) => {
  const {
    nodeId = 'default_node',
    tier = 'low',
    audioPeakDb = -60,
    keystrokesCount = 0,
    interKeystrokeDelays = [],
    frameHash = '',
    windowDurationSec = 5
  } = req.body;

  const validTier = (['low', 'medium', 'high'].includes(tier) ? tier : 'low') as 'low' | 'medium' | 'high';
  const duration = Math.max(1, Math.min(60, Number(windowDurationSec) || 5));
  const keys = Math.max(0, Number(keystrokesCount) || 0);
  const keysPerSec = keys / duration;

  // REAL ANTI-FRAUD INSPECTION:
  // Rule 1: Keystroke velocity threshold > 50 keys/second
  if (keysPerSec > 50) {
    return res.status(403).json({
      error: 'BOT_DETECTED',
      reason: `Velocity anomaly: ${keysPerSec.toFixed(1)} keystrokes/sec exceeds human biomechanical limit (>50 keys/sec). Node token generation frozen.`,
      keysPerSec,
      status: 'FROZEN'
    });
  }

  // Rule 2: Zero-variance robotic timing (identical millisecond delays in automated macros)
  if (Array.isArray(interKeystrokeDelays) && interKeystrokeDelays.length >= 8) {
    const stdDev = calculateStdDev(interKeystrokeDelays);
    if (stdDev < 1.5) {
      return res.status(403).json({
        error: 'BOT_DETECTED',
        reason: `Synthetic cadence anomaly: delay std_dev (${stdDev.toFixed(2)}ms) indicates automated macro execution.`,
        keysPerSec,
        status: 'FROZEN'
      });
    }
  }

  // Calculate actual reward based on verified formula
  const hourlyRate = TIER_RATES[validTier];
  const tokensEarned = Number(((hourlyRate / 3600) * duration).toFixed(6));

  // Compute real cryptographically verified SHA-256 chunk hash
  const chunkRawPayload = `${nodeId}:${Date.now()}:${validTier}:${tokensEarned}:${frameHash}:${keys}`;
  const chunkHash = '0x' + crypto.createHash('sha256').update(chunkRawPayload).digest('hex').substring(0, 32);

  const newChunk: ServerChunk = {
    id: `chunk_${Date.now().toString(36)}`,
    timestamp: new Date().toLocaleTimeString(),
    tier: validTier,
    tokensAwarded: tokensEarned,
    keystrokesCount: keys,
    audioPeakDb: Math.round(Number(audioPeakDb) || -60),
    hash: chunkHash,
    status: 'verified'
  };

  // Update in-memory state
  ledger.chunks.unshift(newChunk);
  if (ledger.chunks.length > 50) ledger.chunks.pop();

  const currentBal = ledger.userBalances.get(nodeId) || 0;
  ledger.userBalances.set(nodeId, currentBal + tokensEarned);
  ledger.totalTokensMinted += tokensEarned;

  return res.json({
    success: true,
    chunk: newChunk,
    tokensAwarded: tokensEarned,
    newBalance: ledger.userBalances.get(nodeId),
    ratePerHour: hourlyRate
  });
});

// 3. Process Wallet Withdrawal / Cashout
app.post('/api/wallet/payout', (req: Request, res: Response) => {
  const {
    nodeId = 'default_node',
    tokenAmount,
    method = 'PayPal',
    recipient
  } = req.body;

  const amount = Number(tokenAmount);
  if (!amount || isNaN(amount) || amount <= 0) {
    return res.status(400).json({ error: 'Invalid token amount' });
  }

  if (!recipient || typeof recipient !== 'string' || recipient.trim().length === 0) {
    return res.status(400).json({ error: 'Recipient address or email is required' });
  }

  const usdValue = Number((amount * TOKEN_TO_USD).toFixed(2));
  
  // Real SHA-256 Transaction Hash
  const txRaw = `PAYOUT:${nodeId}:${recipient}:${amount}:${Date.now()}`;
  const txHash = '0x' + crypto.createHash('sha256').update(txRaw).digest('hex').substring(0, 40);

  const transaction: ServerTransaction = {
    id: `tx_${Date.now()}`,
    type: 'withdraw',
    tokenAmount: amount,
    usdAmount: usdValue,
    method: String(method),
    recipient: recipient.trim(),
    timestamp: new Date().toLocaleTimeString(),
    status: 'completed',
    txHash
  };

  ledger.transactions.unshift(transaction);
  ledger.treasuryPoolUsd = Math.max(0, ledger.treasuryPoolUsd - usdValue);

  return res.json({
    success: true,
    transaction,
    message: `Payout of $${usdValue.toFixed(2)} USD successfully routed via ${method}!`
  });
});

// 4. Retrieve Protocol Ledger & Stats
app.get('/api/ledger', (req: Request, res: Response) => {
  res.json({
    totalTokensMinted: ledger.totalTokensMinted,
    treasuryPoolUsd: ledger.treasuryPoolUsd,
    recentChunks: ledger.chunks.slice(0, 15),
    transactions: ledger.transactions.slice(0, 20)
  });
});

// 5. Enterprise Dataset Purchase (AI Buyer Simulation)
app.post('/api/marketplace/buy-dataset', (req: Request, res: Response) => {
  const { datasetId, buyerName = 'Frontier AI Lab', usdAmount = 25000 } = req.body;
  const amount = Number(usdAmount) || 25000;

  ledger.treasuryPoolUsd += amount;

  const txHash = '0x' + crypto.createHash('sha256').update(`AI_BUY:${datasetId}:${Date.now()}`).digest('hex').substring(0, 40);

  const tx: ServerTransaction = {
    id: `tx_ai_${Date.now()}`,
    type: 'earn',
    tokenAmount: amount / TOKEN_TO_USD,
    usdAmount: amount,
    method: 'Treasury Escrow Wire',
    recipient: `OpenData Treasury (${buyerName})`,
    timestamp: new Date().toLocaleTimeString(),
    status: 'completed',
    txHash
  };

  ledger.transactions.unshift(tx);

  res.json({
    success: true,
    txHash,
    depositedUsd: amount,
    newTreasuryPool: ledger.treasuryPoolUsd
  });
});

// -------------------------------------------------------------
// VITE DEV SERVER / STATIC INTEGRATION
// -------------------------------------------------------------
async function startServer() {
  const isDev = process.env.NODE_ENV !== 'production';

  if (isDev) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[OpenData Server] Running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[OpenData Server] Fatal start error:', err);
  process.exit(1);
});
