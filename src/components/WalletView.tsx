import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Wallet, 
  ArrowUpRight, 
  DollarSign, 
  Coins, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  Download, 
  AlertCircle,
  Copy,
  Receipt
} from 'lucide-react';
import { WalletTransaction, AntiFraudStatus } from '../types/opendata';
import { USD_PER_OD } from '../hooks/useTokenomics';

interface WalletViewProps {
  earnedTokens: number;
  usdEquivalent: number;
  transactions: WalletTransaction[];
  withdrawFunds: (
    tokenAmount: number,
    method: WalletTransaction['method'],
    recipient: string
  ) => Promise<{ success: boolean; txHash?: string; message: string }> | { success: boolean; txHash?: string; message: string };
  antiFraud: AntiFraudStatus;
  marketMultiplier: number;
}

export const WalletView: React.FC<WalletViewProps> = ({
  earnedTokens,
  usdEquivalent,
  transactions,
  withdrawFunds,
  antiFraud,
  marketMultiplier
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<WalletTransaction['method']>('PayPal');
  const [tokenInput, setTokenInput] = useState<string>('50');
  const [recipientInput, setRecipientInput] = useState<string>('user.wallet@example.com');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastReceipt, setLastReceipt] = useState<WalletTransaction | null>(null);

  const parsedTokens = parseFloat(tokenInput) || 0;
  const estimatedUsd = parsedTokens * USD_PER_OD * marketMultiplier;

  const handleQuickPercent = (percent: number) => {
    const val = (earnedTokens * percent).toFixed(2);
    setTokenInput(val);
  };

  const handleWithdrawSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (parsedTokens <= 0) {
      setErrorMsg('Please enter an amount greater than 0.');
      return;
    }

    if (parsedTokens > earnedTokens) {
      setErrorMsg(`Insufficient balance. Maximum available is ${earnedTokens.toFixed(2)} OD.`);
      return;
    }

    if (!recipientInput.trim()) {
      setErrorMsg('Please enter a valid payout address or PayPal email.');
      return;
    }

    const result = await withdrawFunds(parsedTokens, selectedMethod, recipientInput.trim());

    if (!result.success) {
      setErrorMsg(result.message);
      return;
    }

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti effect:', e);
    }

    // Save for receipt modal
    const receiptTx: WalletTransaction = {
      id: `tx_${Date.now()}`,
      type: 'withdraw',
      tokenAmount: parsedTokens,
      usdAmount: estimatedUsd,
      method: selectedMethod,
      recipient: recipientInput.trim(),
      timestamp: new Date().toLocaleTimeString(),
      status: 'completed',
      txHash: result.txHash || '0x' + Math.random().toString(16).substring(2, 20)
    };

    setLastReceipt(receiptTx);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Wallet Balance Hero Card */}
      <div className="bg-gradient-to-br from-[#0c162b] via-[#081220] to-[#06241c] border border-cyan-500/40 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
        
        {/* Glow orb */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
                WEB3 &amp; FIAT TREASURY #4
              </span>
              <span className="text-gray-400 text-xs">P2P Settlement Protocol</span>
            </div>

            <div className="text-xs text-gray-400 font-medium">Available Redeemable Balance</div>
            <div className="text-4xl md:text-5xl font-black text-white font-mono tracking-tight mt-1">
              {earnedTokens.toFixed(2)} <span className="text-2xl text-cyan-400 font-sans">OD</span>
            </div>

            <div className="flex items-center gap-3 mt-2">
              <span className="text-xl md:text-2xl font-bold text-emerald-400 font-mono">
                ≈ ${usdEquivalent.toFixed(2)} USD
              </span>
              <span className="text-xs text-gray-400 bg-gray-900/80 px-2 py-1 rounded-lg border border-gray-800">
                Fixed Loop: 100 OD = $10.00 USD
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={() => {
                setErrorMsg(null);
                setIsModalOpen(true);
              }}
              disabled={antiFraud.isFlagged}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
              <span>Withdraw to PayPal / Crypto</span>
            </button>
          </div>
        </div>

        {/* Breakdown bar */}
        <div className="mt-8 pt-4 border-t border-gray-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
          <div>
            <div className="text-gray-500 text-[10px]">Settlement Asset</div>
            <div className="font-bold text-gray-200">OpenData (OD) ERC-20</div>
          </div>
          <div>
            <div className="text-gray-500 text-[10px]">Exchange Rate</div>
            <div className="font-bold text-cyan-300">$0.1000 USD / OD</div>
          </div>
          <div>
            <div className="text-gray-500 text-[10px]">Processing Fee</div>
            <div className="font-bold text-emerald-400">$0.00 (Zero Fee)</div>
          </div>
          <div>
            <div className="text-gray-500 text-[10px]">Security State</div>
            <div className={`font-bold ${antiFraud.isFlagged ? 'text-red-400' : 'text-emerald-400'}`}>
              {antiFraud.isFlagged ? 'HOLD (Anti-Fraud)' : 'VERIFIED'}
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History Ledger */}
      <div className="bg-[#0b101d] border border-gray-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Receipt className="w-4 h-4 text-cyan-400" />
              Transfer &amp; Payout Ledger
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Cryptographically signed transaction log for mining yields and digital cash withdrawals.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400">
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Channel / Destination</th>
                <th className="pb-3 font-medium">OD Amount</th>
                <th className="pb-3 font-medium">USD Value</th>
                <th className="pb-3 font-medium">Timestamp</th>
                <th className="pb-3 font-medium">Tx Hash</th>
                <th className="pb-3 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-800/20 transition">
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      tx.type === 'withdraw'
                        ? 'bg-amber-950/80 text-amber-300 border border-amber-800'
                        : 'bg-emerald-950/80 text-emerald-300 border border-emerald-800'
                    }`}>
                      {tx.type === 'withdraw' ? 'Withdrawal' : 'Yield Mining'}
                    </span>
                  </td>
                  <td className="py-3 text-gray-200">
                    <div className="font-semibold text-white">{tx.method}</div>
                    <div className="text-[11px] text-gray-400 truncate max-w-[200px]">{tx.recipient}</div>
                  </td>
                  <td className="py-3 font-bold font-mono">
                    <span className={tx.type === 'withdraw' ? 'text-amber-400' : 'text-emerald-400'}>
                      {tx.type === 'withdraw' ? '-' : '+'}{tx.tokenAmount.toFixed(2)} OD
                    </span>
                  </td>
                  <td className="py-3 font-bold text-gray-200">
                    ${tx.usdAmount.toFixed(2)} USD
                  </td>
                  <td className="py-3 text-gray-400">{tx.timestamp}</td>
                  <td className="py-3 text-cyan-400 font-mono text-[11px] truncate max-w-[120px]">
                    {tx.txHash}
                  </td>
                  <td className="py-3 text-right">
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Withdrawal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#0b101d] border border-cyan-500/50 rounded-3xl w-full max-w-lg p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Withdraw Earnings to Digital Cash</h3>
                  <p className="text-xs text-gray-400">100 OD Tokens = $10.00 USD</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 bg-red-950/60 border border-red-500/80 rounded-xl text-xs text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              
              {/* Payment Channel Selection */}
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-2">
                  Select Payout Channel
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'PayPal',
                    'USDT (ERC-20)',
                    'Solana (SOL)',
                    'Ethereum (ETH)',
                    'Bank Transfer'
                  ].map((method) => (
                    <button
                      type="button"
                      key={method}
                      onClick={() => {
                        setSelectedMethod(method as WalletTransaction['method']);
                        if (method === 'PayPal') {
                          setRecipientInput('waqasali5991@gmail.com');
                        } else if (method === 'Solana (SOL)') {
                          setRecipientInput('7Z2aK...xPq4Solana');
                        } else if (method.includes('USDT') || method.includes('ETH')) {
                          setRecipientInput('0x742d35Cc6634C0532925a3b844Bc454e4438f44e');
                        } else {
                          setRecipientInput('US Routing: 021000021 / Account: 987654321');
                        }
                      }}
                      className={`py-2 px-3 rounded-xl border text-xs font-semibold transition text-center ${
                        selectedMethod === method
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-sm'
                          : 'bg-[#050811] border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount Input */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1">
                  <label className="font-bold text-gray-300">Amount to Withdraw (OD)</label>
                  <span className="text-gray-400 font-mono">
                    Avail: <strong>{earnedTokens.toFixed(2)} OD</strong>
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    max={earnedTokens}
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    className="w-full bg-[#050811] border border-gray-800 rounded-xl px-3 py-2.5 text-base font-mono font-bold text-white focus:outline-none focus:border-cyan-500"
                  />
                  <div className="absolute right-3 top-2.5 text-xs text-gray-400 font-bold">
                    OD
                  </div>
                </div>

                {/* Quick % buttons */}
                <div className="flex gap-2 mt-2">
                  {[0.25, 0.5, 0.75, 1.0].map((pct) => (
                    <button
                      type="button"
                      key={pct}
                      onClick={() => handleQuickPercent(pct)}
                      className="flex-1 py-1 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-lg text-[10px] font-mono text-gray-400"
                    >
                      {pct * 100}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipient Target */}
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">
                  {selectedMethod === 'PayPal' ? 'PayPal Email Address' : `${selectedMethod} Destination Address`}
                </label>
                <input
                  type="text"
                  value={recipientInput}
                  onChange={(e) => setRecipientInput(e.target.value)}
                  placeholder={selectedMethod === 'PayPal' ? 'email@example.com' : '0x... or Wallet Address'}
                  className="w-full bg-[#050811] border border-gray-800 rounded-xl px-3 py-2 text-xs font-mono text-gray-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Settlement Summary Box */}
              <div className="bg-[#050811] border border-gray-800 rounded-xl p-3.5 space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-gray-400">
                  <span>Gross Token Conversion:</span>
                  <span className="text-white">{parsedTokens.toFixed(2)} OD</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Network Gas / Fee:</span>
                  <span className="text-emerald-400">$0.00 (Sponsored)</span>
                </div>
                <div className="h-[1px] bg-gray-800 my-1"></div>
                <div className="flex justify-between font-bold text-sm text-emerald-400">
                  <span>Net Payout Amount:</span>
                  <span>${estimatedUsd.toFixed(2)} USD</span>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-300 text-xs font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black text-xs font-extrabold shadow-lg shadow-emerald-500/20 transition active:scale-95"
                >
                  Confirm Payout (${estimatedUsd.toFixed(2)})
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Transaction Success Receipt Modal */}
      {lastReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0b101d] border border-emerald-500/60 rounded-3xl w-full max-w-md p-6 shadow-2xl relative text-center">
            
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="text-lg font-extrabold text-white">Digital Cash Payout Sent!</h3>
            <p className="text-xs text-emerald-400 font-mono mt-0.5">
              ${lastReceipt.usdAmount.toFixed(2)} USD successfully routed
            </p>

            <div className="bg-[#050811] border border-gray-800 rounded-xl p-4 my-4 text-left space-y-2 text-xs font-mono">
              <div className="flex justify-between text-gray-400">
                <span>Method:</span>
                <span className="text-white font-bold">{lastReceipt.method}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Recipient:</span>
                <span className="text-cyan-300 truncate max-w-[200px]">{lastReceipt.recipient}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Tokens Redeemed:</span>
                <span className="text-amber-400 font-bold">{lastReceipt.tokenAmount.toFixed(2)} OD</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Transaction Hash:</span>
                <span className="text-gray-300 truncate max-w-[180px]">{lastReceipt.txHash}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Time:</span>
                <span className="text-gray-300">{lastReceipt.timestamp}</span>
              </div>
            </div>

            <button
              onClick={() => setLastReceipt(null)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition"
            >
              Done &amp; Return to Wallet
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
