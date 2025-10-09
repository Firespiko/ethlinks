// app/page.tsx
"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function HomePage() {
  return (
    <main className="min-h-screen p-6 relative">
      {/* Optional: keep your animated background elements if you have them */}

      <div className="max-w-lg mx-auto space-y-8 pt-12">
        

        {/* <div className="phantom-card glass-card p-8 text-center">
          <h3 className="phantom-text-primary text-lg font-semibold mb-2">
            Connect Your Wallet
          </h3>
          <p className="phantom-text-secondary mb-4">
            Get started by connecting your Web3 wallet
          </p>
          <div className="flex justify-center">
            <ConnectButton />
          </div>
        </div> */}

        <div className="text-center">
          <a
            href="/create"
            className="phantom-button inline-block px-6 py-3"
          >
            Create Your First Link →
          </a>
        </div>

        <div className="text-center pt-8">
          <p className="phantom-text-secondary text-sm">
            EthLinks — Open Ethereum actions via shareable links
          </p>
        </div>
      </div>
    </main>
  );
}