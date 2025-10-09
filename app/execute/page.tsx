"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccount, useWriteContract } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ExecutePage() {
  const router = useRouter();
  const { address, isConnected } = useAccount();
  const { writeContract } = useWriteContract();

  const [txData, setTxData] = useState<{
    contract: string;
    method: string;
    params: any[];
  } | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tx = urlParams.get("tx");
    if (tx) {
      try {
        const decoded = JSON.parse(decodeURIComponent(tx));
        setTxData(decoded);
      } catch (err) {
        console.error("Invalid tx data:", err);
        alert("Invalid transaction data!");
        router.push("/");
      }
    } else {
      router.push("/");
    }
  }, [router]);

  const handleExecute = async () => {
    if (!txData) return alert("No transaction data!");
    try {
      await writeContract({
        address: txData.contract as `0x${string}`,
        abi: [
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

  if (!txData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="phantom-text-secondary">Loading transaction...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="floating-elements">
        <div className="floating-blob blob-1"></div>
        <div className="floating-blob blob-2"></div>
        <div className="floating-blob blob-3"></div>
      </div>

      <Navbar />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <button
              onClick={() => router.push("/")}
              className="phantom-text-secondary hover:phantom-text-accent transition-colors duration-200 mb-4 flex items-center gap-2 mx-auto"
            >
              ← Back to Home
            </button>
          </div>

          <div className="phantom-card p-6">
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
              <div className="text-center">
                <p className="phantom-text-secondary mb-4">
                  Connect your wallet to execute this transaction
                </p>
                <ConnectButton />
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}