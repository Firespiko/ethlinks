import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TestimonialsSection from '@/components/HomePageComponents/TestimonilasSection';
import StatsSection from '@/components/HomePageComponents/StatsSection';
import CtaSection from '@/components/HomePageComponents/CtaSection';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      {/* Animated background from globals.css */}
      <div className="animated-bg">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

     <div className="min-h-screen relative">
        <div className="container mx-auto px-4 py-8 relative z-10 w-[90%] max-w-[100%]">
          <Header />
          <TestimonialsSection />
          <CtaSection />
          <StatsSection />
          <Footer />
        </div>
      </div>
    </>
  );
}
