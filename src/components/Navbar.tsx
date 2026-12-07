import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenBag: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenBag }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E2DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#1A1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234235] rounded"
        >
          Hearth &amp; Rye
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <a
            href="#menu"
            className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Menu
          </a>
          <a
            href="#schedule"
            className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Bake Schedule
          </a>
          <a
            href="#craft"
            className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Our Craft
          </a>
          <a
            href="#visit"
            className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Visit
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#234235] text-[#FAF9F6] text-sm font-medium hover:bg-[#1B3329] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234235] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Order Bag</span>
            <span className="tabular-nums font-mono text-xs opacity-90">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
