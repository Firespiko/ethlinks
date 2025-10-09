"use client";

import { useRouter } from "next/navigation";
import GenerateLink from "../components/CreateLink";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CreatePage() {
  const router = useRouter();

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
          {/* Header */}
          <div className="text-center mb-8">
            <button
              onClick={() => router.push("/")}
              className="phantom-text-secondary hover:phantom-text-accent transition-colors duration-200 mb-4 flex items-center gap-2 mx-auto"
            >
              ← Back to Home
            </button>
            <h1 className="phantom-text-primary text-3xl font-bold mb-4">
              Create New EthLink
            </h1>
            <p className="phantom-text-secondary">
              Configure your smart contract interaction and generate a shareable link
            </p>
          </div>

          <GenerateLink />
        </div>
      </main>

      <Footer />
    </div>
  );
}