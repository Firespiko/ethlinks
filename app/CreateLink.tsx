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
    <div className="flex flex-col gap-2">
      <input
        placeholder="Contract Address"
        value={contract}
        onChange={(e) => setContract(e.target.value)}
        className="border p-2"
      />
      <input
        placeholder="Method Name"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        className="border p-2"
      />
      <input
        placeholder='Params as JSON array e.g. ["0xabc", 1000]'
        value={params}
        onChange={(e) => setParams(e.target.value)}
        className="border p-2"
      />
      <button
        onClick={generateLink}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Generate Link
      </button>
    </div>
  );
}
