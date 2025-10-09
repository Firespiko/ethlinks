// components/GenerateLink/index.tsx
"use client";

import { useState } from "react";

export default function GenerateLink() {
  const [contract, setContract] = useState("");
  const [method, setMethod] = useState("");
  const [params, setParams] = useState("");

  const generateLink = () => {
    try {
      // Parse user input as JSON
      const parsed = JSON.parse(params);
      if (!Array.isArray(parsed)) {
        throw new Error("Parameters must be a JSON array");
      }

      // Convert every parameter to string (required by Wagmi's minimal ABI)
      const stringParams = parsed.map((p) => String(p));

      // Build the transaction payload
      const txPayload = {
        contract: contract.trim(),
        method: method.trim(),
        params: stringParams,
      };

      // Validate
      if (!txPayload.contract || !txPayload.method) {
        throw new Error("Contract and method are required");
      }

      // Generate shareable link
      const link = `${window.location.origin}/tx?tx=${encodeURIComponent(
        JSON.stringify(txPayload)
      )}`;

      // Copy to clipboard
      navigator.clipboard.writeText(link);
      alert("✅ Link copied to clipboard!");
    } catch (error) {
      console.error("Generate link error:", error);
      alert("❌ Invalid input. Please check:\n- Valid JSON array for parameters\n- Non-empty contract & method");
    }
  };

  return (
    <div className="phantom-card glass-card p-6">
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">✨</span>
        </div>
        <h2 className="phantom-text-primary text-lg font-bold mb-2">
          Generate Transaction Link
        </h2>
        <p className="phantom-text-secondary">
          Create a shareable link for any smart contract interaction
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="phantom-label block mb-2">Contract Address</label>
          <input
            placeholder="0x..."
            value={contract}
            onChange={(e) => setContract(e.target.value)}
            className="glass-input w-full"
          />
        </div>

        <div>
          <label className="phantom-label block mb-2">Method Name</label>
          <input
            placeholder="transfer"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="glass-input w-full"
          />
        </div>

        <div>
          <label className="phantom-label block mb-2">Parameters (JSON Array)</label>
          <input
            placeholder='["0xabc", 1000]'
            value={params}
            onChange={(e) => setParams(e.target.value)}
            className="glass-input w-full"
          />
          <p className="phantom-text-secondary text-sm mt-2">
            Enter parameters as a JSON array (e.g. <code>["0x...", 1000]</code>)
          </p>
        </div>

        <button
          onClick={generateLink}
          disabled={!contract.trim() || !method.trim()}
          className="phantom-button w-full"
        >
          Generate Link
        </button>
      </div>
    </div>
  );
}