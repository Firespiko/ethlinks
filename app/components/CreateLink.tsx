"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GenerateLink() {
  const [contract, setContract] = useState("");
  const [method, setMethod] = useState("");
  const [params, setParams] = useState("");
  const router = useRouter();

  const generateLink = () => {
    try {
      const txData = {
        contract,
        method,
        params: params ? JSON.parse(params) : []
      };
      
      const link = `${window.location.origin}/execute?tx=${encodeURIComponent(
        JSON.stringify(txData)
      )}`;
      
      navigator.clipboard.writeText(link);
      alert("Link copied to clipboard!");
    } catch {
      alert("Invalid JSON for parameters!");
    }
  };

  return (
    <div className="phantom-card p-6">
      <div className="space-y-5">
        <div>
          <label className="phantom-label block">
            Contract Address
          </label>
          <input
            placeholder="0x..."
            value={contract}
            onChange={(e) => setContract(e.target.value)}
            className="phantom-input"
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
            className="phantom-input"
          />
        </div>
        
        <div>
          <label className="phantom-label block">
            Parameters (JSON Array)
          </label>
          <input
            placeholder='["0xabc...", 1000]'
            value={params}
            onChange={(e) => setParams(e.target.value)}
            className="phantom-input"
          />
          <p className="phantom-text-secondary text-sm mt-2">
            Enter parameters as a JSON array. Leave empty for no parameters.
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