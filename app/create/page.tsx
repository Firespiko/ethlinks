// app/create/page.tsx
import GenerateLink from "@/components/GenerateLink";

export default function CreateLinkPage() {
  return (
    <div className="min-h-screen relative p-6 overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="animated-bg">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      {/* Hero Section */}
      <div className="text-center mb-8 pt-12">
        <h1 className="phantom-hero-text">
          Your <span className="phantom-gradient-text">⚡</span> trusted
          <br />
          companion
        </h1>
      </div>

      {/* Main Card — Centered, Wider, Full Opacity Glass */}
      <div className="max-w-lg mx-auto z-10 relative mb-12"> {/* ← Added mb-12 here */}
        <GenerateLink />
      </div>

      {/* Footer / CTA */}
      <div className="text-center pb-8">
        <p className="phantom-text-secondary text-sm">
          EthLinks — Open Ethereum actions via shareable links
        </p>
      </div>
    </div>
  );
}