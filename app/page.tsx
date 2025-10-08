"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import GenerateLink from "./CreateLink";



export default function Home() {
  return (
    <main className="p-8 flex flex-col items-center gap-4">
      <h1 className="text-3xl font-bold">⚡ EthLinks</h1>
      <ConnectButton />
      <p className="text-gray-600">
        Connect your wallet to start generating transaction links.
      </p>
      <GenerateLink />
      <p className="text-sm text-gray-500 mt-8">
        EthLinks is an open-source link shortener on Ethereum.{" "}
      </p>
    </main>
  );
}
