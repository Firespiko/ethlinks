// app/tx/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useAccount, useWriteContract } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import type { TxData } from "@/lib/types";

export default function TransactionPreviewPage() {
  const { isConnected } = useAccount();
  const { writeContract, isPending, data: txHash } = useWriteContract();
  const [txData, setTxData] = useState<TxData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const txParam = urlParams.get("tx");

    if (!txParam) {
      setError("No transaction data provided.");
      return;
    }

    try {
      const decoded = JSON.parse(decodeURIComponent(txParam));
      if (!decoded.contract || !decoded.method || !Array.isArray(decoded.params)) {
        throw new Error("Invalid format");
      }
      setTxData(decoded);
    } catch (err) {
      setError("Invalid or malformed transaction data.");
    }
  }, []);

  const handleExecute = async () => {
    if (!txData) return;
    try {
      await writeContract({
        address: txData.contract as `0x${string}`,
        abi: [
          {
            name: txData.method,
            type: "function",
            stateMutability: "nonpayable",
            inputs: txData.params.map(() => ({ type: "string", name: "" })),
            outputs: [],
          },
        ],
        functionName: txData.method,
        args: txData.params,
      });
      setIsSuccess(true); // Mark as successful
    } catch (err) {
      console.error(err);
      alert("Transaction failed!");
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="animated-bg">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="floating-shape shape-4"></div>
        </div>

        {/* Error Card */}
        <div className="phantom-card glass-card p-6 max-w-xl w-full z-10"> {/* ← Changed to max-w-xl */}
          <div className="text-center">
            <p className="text-red-500 font-semibold">❌ {error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!txData) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="animated-bg">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="floating-shape shape-4"></div>
        </div>

        {/* Loading Card */}
        <div className="phantom-card glass-card p-6 max-w-xl w-full z-10"> {/* ← Changed to max-w-xl */}
          <div className="text-center">
            <p>Loading transaction...</p>
          </div>
        </div>
      </div>
    );
  }

  // Success State — Show Etherscan Link
  if (isSuccess && txHash) {
    const etherscanLink = `https://sepolia.etherscan.io/tx/${txHash}`; // ← Fixed: removed extra spaces
    return (
      <div className="min-h-screen flex items-center justify-center p-6 relative w-full overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="animated-bg">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
          <div className="floating-shape shape-4"></div>
        </div>

        {/* Success Card */}
        <div className="phantom-card glass-card p-6 max-w-xl w-full z-10"> {/* ← Changed to max-w-xl */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✅</span>
            </div>
            <h2 className="phantom-text-primary text-xl font-bold mb-2">
              Transaction Sent!
            </h2>
            <p className="phantom-text-secondary">
              Your transaction has been submitted to the network.
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="bg-gray-50 rounded-2xl p-4">
              <label className="phantom-label block mb-2">Contract Address</label>
              <p className="text-sm font-mono phantom-text-primary break-all">
                {txData.contract}
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4">
              <label className="phantom-label block mb-2">Method</label>
              <p className="phantom-text-primary font-semibold">
                {txData.method}
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4">
              <label className="phantom-label block mb-2">Parameters</label>
              <p className="text-sm font-mono phantom-text-secondary break-all">
                {JSON.stringify(txData.params, null, 2)}
              </p>
            </div>
          </div>

          <div className="text-center">
            <a
              href={etherscanLink}
              target="_blank"
              rel="noopener noreferrer"
              className="phantom-button inline-block px-6 py-3"
            >
              View on Etherscan →
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Default State — Show Form
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="animated-bg">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      {/* Main Card */}
      <div className="phantom-card glass-card p-6 max-w-xl w-full z-10"> {/* ← Changed to max-w-xl */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✓</span>
          </div>
          <h2 className="phantom-text-primary text-xl font-bold mb-2">
            Ready to Execute
          </h2>
          <p className="phantom-text-secondary">
            Review transaction details below
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-gray-50 rounded-2xl p-4">
            <label className="phantom-label block mb-2">Contract Address</label>
            <p className="text-sm font-mono phantom-text-primary break-all">
              {txData.contract}
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4">
            <label className="phantom-label block mb-2">Method</label>
            <p className="phantom-text-primary font-semibold">
              {txData.method}
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4">
            <label className="phantom-label block mb-2">Parameters</label>
            <p className="text-sm font-mono phantom-text-secondary break-all">
              {JSON.stringify(txData.params, null, 2)}
            </p>
          </div>
        </div>

        {!isConnected ? (
          <div className="text-center">
            <p className="mb-3">Connect your wallet to continue:</p>
            <ConnectButton />
          </div>
        ) : (
          <button
            onClick={handleExecute}
            disabled={isPending}
            className="phantom-button w-full"
          >
            {isPending ? "Confirming..." : "Execute Transaction"}
          </button>
        )}
      </div>
    </div>
  );
}