// app/components/layout/Header.tsx
import Link from 'next/link';

export default function Header() {
  return (
   <header className="phantom-card glass-card flex justify-between items-center mb-20 p-6 mx-[5px]">
            <div className="text-2xl font-bold phantom-gradient-text">
              Linkio
            </div>
            <Link href="/linkpage" className="phantom-button">
              Create+
            </Link>
          </header>
  );
}