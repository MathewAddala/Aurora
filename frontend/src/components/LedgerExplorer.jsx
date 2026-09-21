import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Lock, Link as LinkIcon, Layers } from 'lucide-react';

export default function LedgerExplorer({ blocks, settlements, onVerify }) {
  const [verificationResult, setVerificationResult] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerify = async () => {
    setIsVerifying(true);
    try {
      const result = await onVerify();
      setVerificationResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-5">
      
      {/* Top Banner: Cryptographic Ledger & Audit Engine */}
      <div className="bg-[#0C0C0C] border border-neutral-800/80 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-neutral-900 text-neutral-300 border border-neutral-800 rounded">
              CRYPTOGRAPHIC LEDGER
            </span>
            <span className="text-xs text-neutral-400 font-mono">SHA-256 Settlement Chain</span>
          </div>
          <p className="text-sm font-semibold text-white mt-1">
            Immutable Peer-to-Peer Energy Clearance Proofs
          </p>
        </div>

        <button
          onClick={handleVerify}
          disabled={isVerifying}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#00A3FF] text-white font-medium text-xs tracking-wider uppercase transition disabled:opacity-50 shadow-[0_0_15px_rgba(0,163,255,0.25)]"
        >
          <ShieldCheck className={`w-3.5 h-3.5 ${isVerifying ? 'animate-spin' : ''}`} />
          <span>{isVerifying ? 'Auditing Hash Integrity...' : 'Audit Ledger Integrity'}</span>
        </button>
      </div>

      {/* Verification Result Banner */}
      {verificationResult && (
        <div className={`p-4 rounded-xl border transition-all ${
          verificationResult.valid
            ? 'bg-neutral-900 border-neutral-800 text-neutral-200'
            : 'bg-red-950/40 border-red-500/30 text-red-200'
        }`}>
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#00A3FF] flex-shrink-0" />
            <span className="font-semibold text-xs tracking-wide text-white">{verificationResult.statusMessage}</span>
          </div>
          <div className="mt-2 text-xs font-mono pl-6 space-y-1 text-neutral-400">
            <div>Validated Blocks: <span className="text-white font-semibold">{verificationResult.totalBlocks}</span> | Merkle Root Validated</div>
            <div className="text-[11px] text-neutral-500 break-all">Root Hash: {verificationResult.latestBlockHash}</div>
            {verificationResult.auditLogs?.map((log, i) => (
              <div key={i} className="text-[11px] text-neutral-400 font-mono">
                [VERIFIED] {log}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Visual Blockchain Chain Explorer */}
      <div className="bg-[#0C0C0C] border border-neutral-800/80 p-5 rounded-2xl">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-800/60">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-[#00A3FF]" />
            <h3 className="text-sm font-semibold text-white tracking-tight">
              Micro-Ledger Block Sequence
            </h3>
          </div>
          <span className="text-xs text-neutral-400 font-mono">
            {blocks.length} Blocks Anchored
          </span>
        </div>

        <div className="space-y-3.5">
          {blocks.map((block, index) => (
            <div key={block.blockId || index} className="relative">
              
              {/* Chaining link between blocks */}
              {index > 0 && (
                <div className="flex justify-center -my-2 relative z-10">
                  <div className="bg-black border border-neutral-800 p-1 rounded-full text-neutral-400">
                    <LinkIcon className="w-2.5 h-2.5" />
                  </div>
                </div>
              )}

              <div className="bg-[#141414] border border-neutral-800/80 p-4 rounded-xl font-mono text-xs hover:border-neutral-700 transition">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 mb-2 border-b border-neutral-800/60 gap-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-neutral-900 text-white font-semibold">
                      Block #{block.blockIndex}
                    </span>
                    <span className="text-[10px] text-neutral-500">
                      Nonce: {block.nonce}
                    </span>
                  </div>
                  <span className="text-[10px] text-neutral-500">
                    {block.minedAt ? new Date(block.minedAt).toLocaleString() : 'Just now'}
                  </span>
                </div>

                <div className="space-y-1.5 text-[11px]">
                  <div>
                    <span className="text-neutral-500 text-[10px] block">Block SHA-256 Hash:</span>
                    <span className="text-white font-medium break-all">{block.blockHash}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 text-[10px] block">Parent Block Hash:</span>
                    <span className="text-neutral-400 break-all">{block.previousHash}</span>
                  </div>
                  <div className="pt-1.5 mt-1.5 border-t border-neutral-800/60">
                    <span className="text-neutral-500 text-[10px] block">Payload / Settled Trade Record:</span>
                    <span className="text-neutral-300 break-all">{block.transactionsData}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
