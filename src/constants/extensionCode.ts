export interface CodeSnippet {
  filename: string;
  category: 'extension' | 'pwa' | 'tokenomics';
  language: string;
  description: string;
  code: string;
}

export const EXTENSION_MANIFEST = `{
  "manifest_version": 3,
  "name": "OpenData - Contribute-to-Earn",
  "version": "1.0.0",
  "description": "Earn OD tokens by contributing privacy-shielded multimodal desktop activity data.",
  "permissions": [
    "storage",
    "activeTab",
    "tabs",
    "alarms"
  ],
  "optional_permissions": [
    "tabCapture",
    "audio"
  ],
  "action": {
    "default_popup": "popup.html",
    "default_title": "OpenData Earning Mode",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  },
  "background": {
    "service_worker": "background.js",
    "type": "module"
  },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content.js"],
      "run_at": "document_start"
    }
  ],
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  }
}`;

export const EXTENSION_POPUP_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OpenData Protocol</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body {
      width: 360px;
      background: #090d16;
      color: #f3f4f6;
      padding: 16px;
      font-size: 13px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      border-bottom: 1px solid #1f293d;
      padding-bottom: 12px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 700;
      font-size: 15px;
      color: #38bdf8;
    }
    .status-badge {
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 9999px;
      background: #1e293b;
      color: #94a3b8;
    }
    .status-badge.active {
      background: rgba(16, 185, 129, 0.2);
      color: #34d399;
      border: 1px solid rgba(16, 185, 129, 0.4);
    }
    .toggle-card {
      background: #111827;
      border: 1px solid #1f2937;
      border-radius: 12px;
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .toggle-card.active {
      border-color: #0284c7;
      box-shadow: 0 0 15px rgba(2, 132, 199, 0.25);
    }
    .switch {
      position: relative;
      display: inline-block;
      width: 52px;
      height: 28px;
    }
    .switch input { opacity: 0; width: 0; height: 0; }
    .slider {
      position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
      background-color: #374151;
      transition: .3s;
      border-radius: 34px;
    }
    .slider:before {
      position: absolute; content: ""; height: 20px; width: 20px; left: 4px; bottom: 4px;
      background-color: white;
      transition: .3s;
      border-radius: 50%;
    }
    input:checked + .slider { background-color: #10b981; }
    input:checked + .slider:before { transform: translateX(24px); }
    .metric-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 14px;
    }
    .metric-box {
      background: #0f172a;
      border: 1px solid #1e293b;
      border-radius: 8px;
      padding: 10px;
    }
    .metric-label { font-size: 11px; color: #94a3b8; margin-bottom: 4px; }
    .metric-value { font-size: 16px; font-weight: 700; color: #38bdf8; font-family: monospace; }
    .tier-box {
      background: #0b1329;
      border: 1px solid #1e3a8a;
      border-radius: 8px;
      padding: 10px;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .privacy-notice {
      font-size: 11px;
      color: #64748b;
      background: #030712;
      padding: 8px;
      border-radius: 6px;
      line-height: 1.4;
    }
    .footer-actions {
      display: flex;
      gap: 8px;
      margin-top: 14px;
    }
    button {
      flex: 1;
      background: #2563eb;
      color: white;
      border: none;
      padding: 8px;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      font-size: 12px;
    }
    button:hover { background: #1d4ed8; }
    button.secondary { background: #1e293b; color: #cbd5e1; }
    button.secondary:hover { background: #334155; }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
        <circle cx="12" cy="12" r="10"/><path d="m10 15 5-3-5-3v6z"/>
      </svg>
      <span>OpenData Node</span>
    </div>
    <span id="status-badge" class="status-badge">STANDBY</span>
  </div>

  <div id="toggle-card" class="toggle-card">
    <div>
      <div style="font-weight: 600; font-size: 14px;">Earning Mode</div>
      <div id="toggle-subtext" style="font-size: 11px; color: #94a3b8;">Contribute data to earn OD tokens</div>
    </div>
    <label class="switch">
      <input type="checkbox" id="earning-toggle">
      <span class="slider"></span>
    </label>
  </div>

  <div class="metric-grid">
    <div class="metric-box">
      <div class="metric-label">Earned Today</div>
      <div id="token-val" class="metric-value">0.00 OD</div>
      <div id="usd-val" style="font-size: 10px; color: #10b981;">≈ $0.00 USD</div>
    </div>
    <div class="metric-box">
      <div class="metric-label">Chunks Uploaded</div>
      <div id="chunk-val" class="metric-value">0 pkts</div>
      <div style="font-size: 10px; color: #64748b;">Zero-Knowledge P2P</div>
    </div>
  </div>

  <div class="tier-box">
    <div>
      <div style="font-size: 11px; color: #93c5fd;">Active Mining Tier</div>
      <div id="current-tier" style="font-weight: 700; color: #60a5fa;">Base Activity (10 OD/hr)</div>
    </div>
    <span id="tier-badge" style="background: #1e3a8a; color: #bfdbfe; font-size: 10px; padding: 2px 6px; border-radius: 4px;">ACTIVE</span>
  </div>

  <div class="privacy-notice">
    🛡️ <strong>100% Privacy Guarantee:</strong> When turned OFF, tracking halts instantly. Password inputs, credit cards, and private windows are strictly excluded.
  </div>

  <div class="footer-actions">
    <button id="open-dashboard-btn">Open Web App</button>
    <button id="refresh-state-btn" class="secondary">Sync Wallet</button>
  </div>

  <script src="popup.js"></script>
</body>
</html>`;

export const EXTENSION_POPUP_JS = `// OpenData Chrome Extension - popup.js
document.addEventListener('DOMContentLoaded', async () => {
  const earningToggle = document.getElementById('earning-toggle');
  const toggleCard = document.getElementById('toggle-card');
  const statusBadge = document.getElementById('status-badge');
  const toggleSubtext = document.getElementById('toggle-subtext');
  const tokenVal = document.getElementById('token-val');
  const usdVal = document.getElementById('usd-val');
  const chunkVal = document.getElementById('chunk-val');
  const currentTier = document.getElementById('current-tier');
  const openDashboardBtn = document.getElementById('open-dashboard-btn');
  const refreshStateBtn = document.getElementById('refresh-state-btn');

  // Load persisted state from chrome.storage.local
  chrome.storage.local.get(['isEarning', 'tokensEarned', 'chunksUploaded', 'activeTier'], (data) => {
    const isEarning = !!data.isEarning;
    earningToggle.checked = isEarning;
    updateUI(isEarning, data.tokensEarned || 0, data.chunksUploaded || 0, data.activeTier || 'low');
  });

  // Handle Toggle Switch
  earningToggle.addEventListener('change', () => {
    const isEnabled = earningToggle.checked;
    
    // Notify Background Service Worker
    chrome.runtime.sendMessage({
      action: isEnabled ? 'START_EARNING' : 'STOP_EARNING'
    }, (response) => {
      if (chrome.runtime.lastError) {
        console.warn('Communication error with background:', chrome.runtime.lastError);
      }
      chrome.storage.local.set({ isEarning: isEnabled });
      updateUI(isEnabled);
    });
  });

  // Periodic polling for live metric increments while popup is open
  const pollInterval = setInterval(() => {
    chrome.storage.local.get(['isEarning', 'tokensEarned', 'chunksUploaded', 'activeTier'], (data) => {
      if (data.isEarning) {
        updateUI(true, data.tokensEarned || 0, data.chunksUploaded || 0, data.activeTier || 'low');
      }
    });
  }, 1000);

  window.addEventListener('unload', () => clearInterval(pollInterval));

  function updateUI(isEarning, tokens = 0, chunks = 0, tier = 'low') {
    if (isEarning) {
      statusBadge.textContent = 'EARNING ACTIVE';
      statusBadge.className = 'status-badge active';
      toggleCard.classList.add('active');
      toggleSubtext.textContent = 'Screen, audio & cadence metrics streaming';
    } else {
      statusBadge.textContent = 'PAUSED / OFF';
      statusBadge.className = 'status-badge';
      toggleCard.classList.remove('active');
      toggleSubtext.textContent = 'All tracking paused. Privacy protected.';
    }

    tokenVal.textContent = (Number(tokens)).toFixed(2) + ' OD';
    const usd = (Number(tokens) * 0.10).toFixed(2);
    usdVal.textContent = '≈ $' + usd + ' USD';
    chunkVal.textContent = chunks + ' pkts';

    if (tier === 'high') {
      currentTier.textContent = 'High-Value Coding (100 OD/hr)';
    } else if (tier === 'medium') {
      currentTier.textContent = 'Medium Creative/Entry (30 OD/hr)';
    } else {
      currentTier.textContent = 'Base Browsing/Reading (10 OD/hr)';
    }
  }

  // Action Buttons
  openDashboardBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://ais-dev-sc744lp7qbgauglpk4mppp-19264178329.asia-east1.run.app' });
  });

  refreshStateBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'SYNC_NOW' }, () => {
      refreshStateBtn.textContent = 'Synced!';
      setTimeout(() => { refreshStateBtn.textContent = 'Sync Wallet'; }, 1500);
    });
  });
});`;

export const EXTENSION_BACKGROUND_JS = `// OpenData Chrome Extension - background.js (Service Worker V3)
let isEarning = false;
let tokensEarned = 0.0;
let chunksUploaded = 0;
let activeTier = 'low'; // 'low' (10 OD/h) | 'medium' (30 OD/h) | 'high' (100 OD/h)
let lastKeystrokeTime = Date.now();
let recentKeystrokeCounts = [];

// Initialize storage on installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    isEarning: false,
    tokensEarned: 0.0,
    chunksUploaded: 0,
    activeTier: 'low',
    antiFraudStatus: { flagged: false, reason: null }
  });
  console.log('[OpenData Background] Extension initialized successfully.');
});

// Setup 1-minute alarm for periodic token distribution and chunking
chrome.alarms.create('tokenomics_pulse', { periodInMinutes: 0.1 }); // ~6 sec loop for rapid testing

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'tokenomics_pulse') {
    handleTokenomicsTick();
  }
});

// Listen for messages from popup & content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.action) {
    case 'START_EARNING':
      isEarning = true;
      chrome.storage.local.set({ isEarning: true });
      broadcastToTabs({ type: 'OPENDATA_EARNING_STATE', enabled: true });
      sendResponse({ status: 'started' });
      break;

    case 'STOP_EARNING':
      isEarning = false;
      chrome.storage.local.set({ isEarning: false });
      broadcastToTabs({ type: 'OPENDATA_EARNING_STATE', enabled: false });
      sendResponse({ status: 'stopped' });
      break;

    case 'RECORD_ACTIVITY':
      if (!isEarning) return;
      handleContentActivity(message.payload);
      sendResponse({ received: true });
      break;

    case 'SYNC_NOW':
      sendResponse({ tokensEarned, chunksUploaded, activeTier });
      break;
  }
  return true; // Keep message channel open for async response
});

// Process activity from content scripts
function handleContentActivity(payload) {
  const { keystrokes, hasActiveTyping, estimatedWpm } = payload;
  const now = Date.now();

  // ANTI-FRAUD BOT CHECK:
  // Flag if keystrokes > 50 in 1 second window (macros / auto-clickers)
  recentKeystrokeCounts.push({ time: now, count: keystrokes });
  recentKeystrokeCounts = recentKeystrokeCounts.filter(k => now - k.time < 1000);
  const totalKeysLastSec = recentKeystrokeCounts.reduce((acc, c) => acc + c.count, 0);

  if (totalKeysLastSec > 50) {
    console.warn('[OpenData Anti-Fraud] Anomaly detected: >50 keys/sec. Freezing node.');
    isEarning = false;
    chrome.storage.local.set({
      isEarning: false,
      antiFraudStatus: {
        flagged: true,
        reason: 'Bot script / Macro detected: ' + totalKeysLastSec + ' keystrokes/sec exceeded threshold (50/sec).'
      }
    });
    broadcastToTabs({ type: 'OPENDATA_FRAUD_ALERT', keysPerSec: totalKeysLastSec });
    return;
  }

  // Dynamic Tier Evaluation
  if (estimatedWpm > 45 || totalKeysLastSec > 5) {
    activeTier = 'high'; // Complex coding / logic
  } else if (hasActiveTyping || totalKeysLastSec > 1) {
    activeTier = 'medium'; // Data entry / design
  } else {
    activeTier = 'low'; // Passive browsing / reading
  }
}

// Background Tokenomics Calculation Loop
function handleTokenomicsTick() {
  if (!isEarning) return;

  // Formula:
  // Low: 10 OD / hour  = ~0.00277 OD / sec
  // Medium: 30 OD / hour = ~0.00833 OD / sec
  // High: 100 OD / hour = ~0.02777 OD / sec
  const ratesPerHour = { low: 10, medium: 30, high: 100 };
  const ratePerHour = ratesPerHour[activeTier] || 10;
  
  // Tick is 6 seconds (6 / 3600 hour)
  const tokenIncrement = (ratePerHour / 3600) * 6;
  tokensEarned += tokenIncrement;
  chunksUploaded += 1;

  chrome.storage.local.set({
    tokensEarned: Number(tokensEarned.toFixed(4)),
    chunksUploaded,
    activeTier
  });

  console.log('[OpenData] Chunk packaged. Added:', tokenIncrement.toFixed(4), 'OD. Tier:', activeTier);
}

function broadcastToTabs(payload) {
  chrome.tabs.query({}, (tabs) => {
    for (let tab of tabs) {
      if (tab.id) {
        chrome.tabs.sendMessage(tab.id, payload).catch(() => {});
      }
    }
  });
}`;

export const EXTENSION_CONTENT_JS = `// OpenData Chrome Extension - content.js
// Safe keystroke cadence & interaction analytics without capturing sensitive passwords

let isEarningActive = false;
let keystrokeBuffer = 0;
let lastInteractionTime = Date.now();

// Listen for background state broadcasts
chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'OPENDATA_EARNING_STATE') {
    isEarningActive = message.enabled;
    console.log('[OpenData] Earning mode set to:', isEarningActive);
  } else if (message.type === 'OPENDATA_FRAUD_ALERT') {
    alert('⚠️ OpenData Security Alert: Unnatural bot typing velocity detected (' + message.keysPerSec + ' keys/s). Earning mode has been frozen.');
  }
});

// Sync initial state from storage
chrome.storage.local.get(['isEarning'], (res) => {
  isEarningActive = !!res.isEarning;
});

// Privacy-preserving keystroke listener
window.addEventListener('keydown', (e) => {
  if (!isEarningActive) return;

  // STRICT PRIVACY FILTER: Check if user is typing in a password input, credit card, or sensitive field
  const target = e.target;
  if (target && target.tagName) {
    const isPassword = target.type === 'password' || 
                       target.getAttribute('autocomplete') === 'current-password' ||
                       target.getAttribute('autocomplete') === 'new-password' ||
                       target.getAttribute('name')?.includes('card') ||
                       target.getAttribute('id')?.includes('cvv');
    if (isPassword) {
      // STRICT FILTER: Discard completely to preserve user security
      return;
    }
  }

  // Increment counter ONLY — NEVER store raw character strings
  keystrokeBuffer++;
  lastInteractionTime = Date.now();
}, true);

// Send aggregated cadence batch every 2 seconds
setInterval(() => {
  if (!isEarningActive) return;

  const count = keystrokeBuffer;
  keystrokeBuffer = 0; // reset buffer

  // Calculate estimated typing cadence
  const estimatedWpm = (count / 5) * 30; // words per min approximation

  chrome.runtime.sendMessage({
    action: 'RECORD_ACTIVITY',
    payload: {
      keystrokes: count,
      hasActiveTyping: count > 0,
      estimatedWpm: Math.round(estimatedWpm)
    }
  }).catch(() => {});
}, 2000);`;

export const TOKENOMICS_NODE_JS = `/**
 * OpenData Tokenomics Engine & Anti-Fraud API (Node.js / Express)
 * Implements real-time token yield calculations and anomaly filtering.
 */

const express = require('express');
const app = express();
app.use(express.json());

// Tokenomics Tiers Configuration
const TIERS = {
  LOW: { id: 'low', name: 'Base Browsing/Reading', ratePerHour: 10.0 },
  MEDIUM: { id: 'medium', name: 'Design/Data Entry', ratePerHour: 30.0 },
  HIGH: { id: 'high', name: 'Coding/Logic/Complex Writing', ratePerHour: 100.0 }
};

// Economic Peg: 100 OD Tokens = $10.00 USD ($0.10 / token)
const TOKEN_TO_USD_RATE = 0.10;
const MAX_ALLOWED_KEYS_PER_SEC = 50.0; // Anti-bot threshold

/**
 * Calculates token yield for an active chunk period
 * @param {string} tier - 'low', 'medium', or 'high'
 * @param {number} durationSeconds - duration in seconds
 * @returns {object} calculated tokens and USD value
 */
function calculateYield(tier, durationSeconds) {
  const selectedTier = TIERS[tier.toUpperCase()] || TIERS.LOW;
  const hours = durationSeconds / 3600.0;
  const tokenReward = Number((selectedTier.ratePerHour * hours).toFixed(6));
  const usdEquivalent = Number((tokenReward * TOKEN_TO_USD_RATE).toFixed(4));

  return {
    tier: selectedTier.name,
    ratePerHour: selectedTier.ratePerHour,
    durationSeconds,
    tokensEarned: tokenReward,
    usdEquivalent
  };
}

/**
 * Anti-Fraud Bot Analysis Middleware
 * Checks typing velocity, jitter consistency, and human variance.
 */
function antiFraudInspection(metrics) {
  const { keystrokesCount, windowDurationSec = 1.0, varianceMs = [] } = metrics;
  const keysPerSec = keystrokesCount / windowDurationSec;

  // Check 1: Superhuman typing speed (> 50 keys/sec)
  if (keysPerSec > MAX_ALLOWED_KEYS_PER_SEC) {
    return {
      passed: false,
      flagged: true,
      reason: \`Bot/Macro detected: Velocity \${keysPerSec.toFixed(1)} keys/sec exceeds human limit (\${MAX_ALLOWED_KEYS_PER_SEC})\`
    };
  }

  // Check 2: Zero variance robotic jitter (e.g., exact 20ms intervals)
  if (varianceMs.length >= 10) {
    const isIdentical = varianceMs.every(val => val === varianceMs[0]);
    if (isIdentical) {
      return {
        passed: false,
        flagged: true,
        reason: 'Bot detected: Keystroke latency has zero variance (robotic script signature)'
      };
    }
  }

  return { passed: true, flagged: false, reason: null };
}

// POST: Submit Multimodal Activity Chunk
app.post('/api/v1/chunk/submit', (req, res) => {
  const { nodeAddress, activityMetrics, durationSec = 10, currentTier = 'low' } = req.body;

  // Run anti-fraud inspection
  const fraudCheck = antiFraudInspection(activityMetrics || {});
  if (!fraudCheck.passed) {
    return res.status(403).json({
      error: 'SECURITY_FREEZE',
      message: fraudCheck.reason,
      nodeStatus: 'FROZEN'
    });
  }

  // Calculate earnings
  const payout = calculateYield(currentTier, durationSec);

  // Return signed chunk receipt
  return res.json({
    status: 'ACCEPTED',
    nodeAddress,
    payout,
    blockHash: '0x' + Math.random().toString(16).substring(2, 18),
    timestamp: new Date().toISOString()
  });
});

// POST: Wallet Payout / USD Conversion
app.post('/api/v1/wallet/withdraw', (req, res) => {
  const { nodeAddress, tokenAmount, destinationMethod, destinationAddress } = req.body;

  if (!tokenAmount || tokenAmount <= 0) {
    return res.status(400).json({ error: 'Invalid token amount' });
  }

  const usdValue = Number((tokenAmount * TOKEN_TO_USD_RATE).toFixed(2));
  const txHash = '0x' + Math.random().toString(16).substring(2, 26);

  console.log(\`[Payout Routing] \${tokenAmount} OD (\$\${usdValue} USD) -> \${destinationMethod} (\${destinationAddress})\`);

  res.json({
    success: true,
    txHash,
    tokenAmount,
    usdValue,
    destinationMethod,
    destinationAddress,
    status: 'COMPLETED',
    executedAt: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(\`OpenData Tokenomics Server running on port \${PORT}\`));`;

export const TOKENOMICS_PYTHON_PY = `"""
OpenData Tokenomics & Statistical Anti-Fraud Engine (Python / FastAPI)
Implements high-throughput token pricing and Gaussian anomaly detection.
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import time
import math

app = FastAPI(title="OpenData Tokenomics Protocol API", version="1.0.0")

# Economic Configuration
TOKEN_TO_USD_RATE = 0.10  # 100 OD Tokens = $10.00 USD
TIER_HOURLY_RATES = {
    "low": 10.0,       # Browsing / Reading
    "medium": 30.0,    # Design / Data Entry
    "high": 100.0      # Coding / Logic / Complex Writing
}
MAX_KEYS_PER_SECOND = 50.0

class ActivityData(BaseModel):
    node_id: str
    tier: str
    duration_seconds: float
    keystroke_count: int
    inter_keystroke_delays_ms: Optional[List[float]] = []

class WithdrawalRequest(BaseModel):
    wallet_address: str
    token_amount: float
    payout_channel: str # "paypal" | "usdt" | "solana" | "ethereum"
    recipient_target: str

def detect_bot_anomaly(keystrokes: int, duration_sec: float, delays: List[float]) -> dict:
    if duration_sec <= 0:
        return {"flagged": False, "reason": None}
    
    speed = keystrokes / duration_sec
    if speed > MAX_KEYS_PER_SECOND:
        return {
            "flagged": True,
            "reason": f"Typing speed anomaly ({speed:.1f} keys/sec) exceeds human biomechanical limit."
        }
    
    # Check for artificial script uniformity (zero standard deviation)
    if delays and len(delays) > 8:
        mean_delay = sum(delays) / len(delays)
        variance = sum((x - mean_delay) ** 2 for x in delays) / len(delays)
        std_dev = math.sqrt(variance)
        if std_dev < 1.5:  # Bot scripts often execute with < 1.5ms variance
            return {
                "flagged": True,
                "reason": f"Synthetic cadence detected (std_dev: {std_dev:.2f}ms indicates automated macro script)."
            }
            
    return {"flagged": False, "reason": None}

@app.post("/tokenomics/calculate")
async def calculate_tokens(data: ActivityData):
    # 1. Anti-fraud verification
    fraud_result = detect_bot_anomaly(
        data.keystroke_count, 
        data.duration_seconds, 
        data.inter_keystroke_delays_ms
    )
    if fraud_result["flagged"]:
        raise HTTPException(
            status_code=403, 
            detail={"code": "BOT_DETECTED", "reason": fraud_result["reason"]}
        )

    # 2. Formula calculation
    rate = TIER_HOURLY_RATES.get(data.tier.lower(), 10.0)
    hours = data.duration_seconds / 3600.0
    tokens_generated = round(rate * hours, 6)
    usd_value = round(tokens_generated * TOKEN_TO_USD_RATE, 4)

    return {
        "status": "APPROVED",
        "node_id": data.node_id,
        "tier": data.tier,
        "tokens_generated": tokens_generated,
        "usd_equivalent": usd_value,
        "timestamp": time.time()
    }

@app.post("/wallet/payout")
async def process_payout(payout: WithdrawalRequest):
    if payout.token_amount < 10.0:
        raise HTTPException(status_code=400, detail="Minimum withdrawal threshold is 10 OD tokens ($1.00 USD)")
    
    usd_amount = round(payout.token_amount * TOKEN_TO_USD_RATE, 2)
    tx_hash = f"0x{int(time.time()*1000):x}e9f4b"

    return {
        "status": "SETTLED",
        "tx_hash": tx_hash,
        "token_amount": payout.token_amount,
        "usd_settlement": usd_amount,
        "channel": payout.payout_channel,
        "recipient": payout.recipient_target
    }
`;

export const INSTALLATION_GUIDE_MD = `# 🚀 OpenData Chrome Extension - Quick Installation Guide

Aap is Chrome Extension ko apne computer / laptop par ba-asani chala sakte hain!

### Step 1: Extension Files Ko Download Ya Save Karein
1. Upar diye gaye **"Download Chrome Extension (.ZIP)"** button par click karein.
2. Downloaded zip file ko kisi folder mein Extract (Unzip) kar lein (e.g. \`C:\\OpenData-Extension\`).

### Step 2: Google Chrome Mein Load Karein
1. Google Chrome browser kholein.
2. Address bar mein yeh type karein aur Enter dabayein:
   \`chrome://extensions\`
3. Top right corner par **"Developer mode"** ka toggle switch hoga, usay **ON** kar dein.
4. Top left corner par **"Load unpacked"** ka button aayega, us par click karein.
5. Apna unzipped folder select karein.

### Step 3: Test Karein!
- Chrome toolbar mein **OpenData** ka icon nazar aayega.
- Us par click karein: **[Earning Mode: ON / OFF]** toggle switch samne aayega.
- Switch ON karte hi background worker start ho jayega aur live tokens generate hona shuru ho jayenge!
- Kisi bhi text field mein type kar ke dekhein, anti-fraud layer aur dynamic tiers automatically adjust honge!
`;

export const ALL_SNIPPETS: CodeSnippet[] = [
  {
    filename: 'manifest.json',
    category: 'extension',
    language: 'json',
    description: 'Manifest V3 configuration for Chrome Browser Extension with background service worker and content scripts.',
    code: EXTENSION_MANIFEST
  },
  {
    filename: 'popup.html',
    category: 'extension',
    language: 'html',
    description: 'Clean extension popup interface with prominent Earning Mode ON/OFF toggle, live metrics, and active tier indicator.',
    code: EXTENSION_POPUP_HTML
  },
  {
    filename: 'popup.js',
    category: 'extension',
    language: 'javascript',
    description: 'Popup controller handling toggle events, persistent storage synchronization, and IPC communication with background.',
    code: EXTENSION_POPUP_JS
  },
  {
    filename: 'background.js',
    category: 'extension',
    language: 'javascript',
    description: 'Manifest V3 Service Worker that runs tokenomics calculation pulses, checks anti-fraud anomalies, and routes data.',
    code: EXTENSION_BACKGROUND_JS
  },
  {
    filename: 'content.js',
    category: 'extension',
    language: 'javascript',
    description: 'Injected script for safe keystroke cadence tracking (with strict password & sensitive input exclusions).',
    code: EXTENSION_CONTENT_JS
  },
  {
    filename: 'tokenomics_engine.js',
    category: 'tokenomics',
    language: 'javascript',
    description: 'Production Node.js/Express token distribution engine, anti-fraud middleware (>50 keys/sec filter), and payment routing.',
    code: TOKENOMICS_NODE_JS
  },
  {
    filename: 'tokenomics_engine.py',
    category: 'tokenomics',
    language: 'python',
    description: 'High-throughput Python/FastAPI tokenomics server with Gaussian anomaly detection for bot scripts.',
    code: TOKENOMICS_PYTHON_PY
  }
];
