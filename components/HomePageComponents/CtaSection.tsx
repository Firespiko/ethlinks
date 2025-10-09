// app/components/homepage/CtaSection.tsx
import Link from 'next/link';

export default function CtaSection() {
  return (
     <section className="text-center mb-20 mx-[5px]">
            <h2 className="phantom-hero-text mb-6">Create your link now</h2>
            <Link href="/linkpage" className="phantom-button inline-block">
              Create+
            </Link>
          </section>
  );
}