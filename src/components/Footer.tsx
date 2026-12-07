import React from 'react';

interface FooterProps {
  onOpenBag: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBag }) => {
  return (
    <footer id="visit" className="bg-[#F3F1EC] py-12 lg:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E6E2DA]">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium text-[#1A1917]">Hearth &amp; Rye</p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E] max-w-sm">
              Neighborhood sourdough bakery, viennoiserie kitchen, and espresso bar. Walk-in
              counter and scheduled online pickups.
            </p>
          </div>

          <div className="md:col-span-3 space-y-1.5 text-sm">
            <p className="text-xs font-medium text-[#57534E] mb-2">Bakery Counter</p>
            <p className="text-[#1A1917]">418 Alder Street</p>
            <p className="text-[#57534E]">Portland, OR 97205</p>
            <p className="text-[#57534E] tabular-nums pt-1">(503) 555-0192</p>
            <p className="text-[#57534E]">orders@hearthandrye.local</p>
          </div>

          <div className="md:col-span-2 space-y-1.5 text-sm">
            <p className="text-xs font-medium text-[#57534E] mb-2">Hours</p>
            <p className="text-[#1A1917]">Tue – Sun</p>
            <p className="text-[#57534E] tabular-nums">7:00 AM – 4:00 PM</p>
            <p className="text-[#57534E] pt-1">Mon · Closed (Starter Prep)</p>
          </div>

          <div className="md:col-span-2 space-y-2 text-sm">
            <p className="text-xs font-medium text-[#57534E] mb-2">Quick Links</p>
            <div className="flex flex-col items-start gap-1.5">
              <a href="#menu" className="text-[#1A1917] hover:underline underline-offset-4">
                Daily Menu
              </a>
              <a href="#schedule" className="text-[#1A1917] hover:underline underline-offset-4">
                Bake Schedule
              </a>
              <button
                type="button"
                onClick={onOpenBag}
                className="text-[#1A1917] hover:underline underline-offset-4 cursor-pointer"
              >
                Open Order Bag
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <p>© {new Date().getFullYear()} Hearth &amp; Rye Bakery. All rights reserved.</p>
          <p>Naturally leavened bread · Local pickup &amp; bicycle courier</p>
        </div>
      </div>
    </footer>
  );
};
