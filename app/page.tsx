"use client";

import { useRouter } from "next/navigation";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  const router = useRouter();

  const features = [
    {
      icon: "🔗",
      title: "Shareable Transaction Links",
      description: "Transform complex smart contract calls into simple, shareable URLs"
    },
    {
      icon: "⚡",
      title: "One-Click Execution",
      description: "Users can execute transactions with just one click - no setup required"
    },
    {
      icon: "🔒",
      title: "Trustless & Secure",
      description: "All transactions are signed directly by users. No middlemen, no custody"
    }
  ];

  const stats = [
    { number: "10K+", label: "Links Created" },
    { number: "50K+", label: "Transactions Executed" },
    { number: "99.9%", label: "Success Rate" },
    { number: "24/7", label: "Uptime" }
  ];

  const useCases = [
    {
      category: "Fundraising",
      title: "Charity & Donations",
      description: "Create donation links for causes that matter. Support flood relief, healthcare, and community projects.",
      raised: "1.3 ETH",
      goal: "2.5 ETH"
    },
    {
      category: "DAO Governance",
      title: "Community Voting",
      description: "Share voting links for DAO proposals. Make governance accessible to all members.",
      raised: "3.2 ETH",
      goal: "5 ETH"
    },
    {
      category: "NFT Collections",
      title: "Mint & Airdrops",
      description: "Generate minting links for NFT launches and airdrop claims for your community.",
      raised: "8.7 ETH",
      goal: "10 ETH"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="glass-card max-w-4xl mx-auto p-12 mb-12">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 bg-clip-text text-transparent">
                EthLinks
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
                Share smart contract interactions with beautiful, 
                <span className="font-semibold text-purple-600"> glass-morphic </span>
                links
              </p>
              <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
                Connect with communities, execute transactions, and support causes that matter 
                in a seamless Web3 experience
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => router.push("/create")}
                  className="glass-button text-lg px-8 py-4 flex items-center gap-3"
                >
                  <span className="text-xl">✨</span>
                  Create Your First Link
                </button>
                <button className="glass-card text-lg px-8 py-4 text-gray-700 hover:scale-105 transition-transform duration-300">
                  Learn More
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="glass-card p-6 text-center backdrop-blur-xl">
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features Section */}
          <section className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
                Why Choose EthLinks?
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Beautiful, functional, and secure - everything you need for Web3 interactions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="glass-card p-8 text-center backdrop-blur-xl hover:scale-105 transition-transform duration-300">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl">{feature.icon}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Use Cases Section */}
          <section className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
                Popular Use Cases
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                See how communities are using EthLinks to make Web3 accessible
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <div key={index} className="glass-card p-6 backdrop-blur-xl hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                      {useCase.category}
                    </span>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Raised</div>
                      <div className="font-semibold text-gray-800">{useCase.raised}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {useCase.description}
                  </p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                      <span>Progress</span>
                      <span>Goal: {useCase.goal}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" 
                           style={{ width: '65%' }}></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                    <div className="flex space-x-4 text-sm text-gray-500">
                      <span>42</span>
                      <span>5</span>
                    </div>
                    <button className="glass-button text-sm px-4 py-2">
                      Support
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section>
            <div className="glass-card max-w-4xl mx-auto p-12 text-center backdrop-blur-xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
                Ready to Create Magic?
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of users who are making Web3 accessible with beautiful, 
                functional transaction links.
              </p>
              <button
                onClick={() => router.push("/create")}
                className="glass-button text-lg px-8 py-4 mx-auto"
              >
                Start Creating EthLinks
              </button>
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </div>
  );
}