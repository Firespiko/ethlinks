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
    <main className="p-8 flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold">⚡ EthLinks</h1>
      <ConnectButton />

      {!txData ? (
        <>
          <p className="text-gray-600">
            Connect your wallet and generate a transaction link.
          </p>
          <GenerateLink />
        </>
      ) : (
        <div className="border p-4 rounded-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-2">Transaction Details</h2>
          <p><b>Contract:</b> {txData.contract}</p>
          <p><b>Method:</b> {txData.method}</p>
          <p><b>Params:</b> {JSON.stringify(txData.params)}</p>

          {isConnected ? (
            <button
              onClick={handleExecute}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Execute Transaction
            </button>
          ) : (
            <p className="text-red-500 mt-4">Please connect your wallet.</p>
          )}
        </div>
      )}

      <p className="text-sm text-gray-500 mt-8">
        EthLinks — open Ethereum actions via shareable links.
      </p>
    </main>
  );
}
