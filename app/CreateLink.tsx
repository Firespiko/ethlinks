"use client";
import { useState } from "react";

export default function GenerateLink() {
  const [contract, setContract] = useState("");
  const [method, setMethod] = useState("");
  const [params, setParams] = useState("");

  const generateLink = () => {
    try {
      const link = `${window.location.origin}/?tx=${encodeURIComponent(
        JSON.stringify({
          contract,
          method,
          params: JSON.parse(params),
        })
      )}`;
      navigator.clipboard.writeText(link);
      alert("Link copied!");
    } catch {
      alert("Invalid JSON for params!");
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
          <label className="phantom-label block">
            Contract Address
          </label>
          <input
            placeholder="0x..."
            value={contract}
            onChange={(e) => setContract(e.target.value)}
            className="glass-input w-full"
          />
        </div>
        
        <div>
          <label className="phantom-label block">
            Method Name
          </label>
          <input
            placeholder="transfer"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="glass-input w-full"
          />
        </div>
        
        <div>
          <label className="phantom-label block">
            Parameters (JSON Array)
          </label>
          <input
            placeholder='["0xabc", 1000]'
            value={params}
            onChange={(e) => setParams(e.target.value)}
            className="glass-input w-full"
          />
          <p className="phantom-text-secondary text-sm mt-2">
            Enter parameters as a JSON array
          </p>
        </div>
        
        <button
          onClick={generateLink}
          disabled={!contract || !method}
          className="phantom-button w-full"
        >
          Generate Link
        </button>
      </div>
    </div>
  );
}
