"use client";

import { useRouter } from "next/navigation";

export default function HeroSection() {
  const router = useRouter();

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="space-y-8">
          <h1 className="phantom-hero-text">
            Share Smart Contract Interactions
            <br />
            with <span className="phantom-gradient-text">One Click</span>
          </h1>
          <p className="phantom-subtitle max-w-3xl mx-auto text-xl">
            EthLinks transforms complex blockchain transactions into simple, shareable links. 
            Create, share, and execute any smart contract interaction with ease.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => router.push("/create")}
              className="phantom-button text-lg px-8 py-4 flex items-center gap-2"
            >
              <span>✨</span>
              Create Your First Link
            </button>
            <button className="glass-button text-lg px-8 py-4">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}