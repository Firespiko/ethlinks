"use client";

import { useEffect, useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useWriteContract } from "wagmi";
import GenerateLink from "./CreateLink";

export default function Home() {
  const { address, isConnected } = useAccount();
  const { writeContract } = useWriteContract();

  const [txData, setTxData] = useState<{
    contract: string;
    method: string;
    params: any[];
  } | null>(null);

  useEffect(() => {
    // read ?tx=... from URL
    const urlParams = new URLSearchParams(window.location.search);
    const tx = urlParams.get("tx");
    if (tx) {
      try {
        const decoded = JSON.parse(decodeURIComponent(tx));
        setTxData(decoded);
      } catch (err) {
        console.error("Invalid tx data:", err);
      }
    }
  }, []);

  const handleExecute = async () => {
    if (!txData) return alert("No transaction data!");
    try {
      await writeContract({
        address: txData.contract as `0x${string}`,
        abi: [
          // Minimal ABI — replace or extend with your contract's ABI if needed
          {
            name: txData.method,
            type: "function",
            stateMutability: "nonpayable",
            inputs: txData.params.map(() => ({
              type: "string",
              name: "",
            })),
            outputs: [],
          },
        ],
        functionName: txData.method,
        args: txData.params,
      });
    } catch (err) {
      console.error(err);
      alert("Transaction failed!");
    }
  };

  return (
    <main className="min-h-screen p-6 relative">
      {/* Floating background elements */}
      <div className="floating-elements">
        <div className="floating-blob blob-1"></div>
        <div className="floating-blob blob-2"></div>
        <div className="floating-blob blob-3"></div>
      </div>

      {/* Large animated colorful shapes for depth */}
      <div className="animated-bg" aria-hidden>
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      <div className="max-w-lg mx-auto space-y-8 pt-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="phantom-hero-text">
            Your <span className="phantom-gradient-text">⚡</span> trusted
            <br />
            companion
          </h1>

        </div>

        {/* Connect Wallet Section */}
  <div className="phantom-card glass-card p-8 text-center">
          <div className="mb-4">
            <h3 className="phantom-text-primary text-lg font-semibold mb-2 ">
              Connect Your Wallet
            </h3>
            <p className="phantom-text-secondary">
              Get started by connecting your Web3 wallet
            </p>
          </div>
          <div className="flex justify-center">
            <ConnectButton />
          </div>
        </div>

        {!txData ? (
          <>

            
            {/* Generate Link Form */}
            <GenerateLink />
          </>
        ) : (
          /* Transaction Details */
          <div className="phantom-card glass-card p-6">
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
                  {JSON.stringify(txData.params)}
                </p>
              </div>
            </div>

            {isConnected ? (
              <button
                onClick={handleExecute}
                className="phantom-button w-full"
              >
                Execute Transaction
              </button>
            ) : (
              <div className="error-card rounded-2xl p-4 text-center">
                <p className="font-semibold">
                  Please connect your wallet to execute this transaction
                </p>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="text-center pt-8">
          <p className="phantom-text-secondary text-sm">
            EthLinks — Open Ethereum actions via shareable links
          </p>
        </div>
      </div>
    </main>
  );
}
