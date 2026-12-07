import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/menu';

interface HeroProps {
  onStartOrder: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartOrder }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="border-b border-[#E6E2DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#57534E] mb-4">
                Neighborhood Bakery · 418 Alder Street
              </p>
              <h1
                className="font-display font-medium tracking-tight text-[#1A1917] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.4rem)' }}
              >
                Naturally leavened bread, baked daily from stone-milled grain.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#57534E] max-w-md">
                Small-batch country loaves, laminated cultured butter pastries, and midday focaccia.
                Reserve your morning bakes online for counter pickup or local bicycle delivery.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#234235] text-[#FAF9F6] text-sm font-medium hover:bg-[#1B3329] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234235] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
              >
                <span>Browse Today&apos;s Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onStartOrder}
                className="inline-flex items-center px-5 py-3 min-h-[44px] rounded-lg border border-[#D8D3C8] bg-white text-[#1A1917] text-sm font-medium hover:border-[#1A1917] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234235] cursor-pointer"
              >
                Schedule Pickup
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] lg:min-h-[420px] aspect-[16/9] lg:aspect-auto rounded-xl overflow-hidden bg-[#EFECE5] border border-[#E6E2DA]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Hearth & Rye bakery counter displaying golden sourdough loaves and croissants in morning light"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <span className="font-display text-2xl text-[#1A1917]">Hearth &amp; Rye</span>
                  <span className="mt-1 text-sm text-[#57534E]">
                    Morning Counter · 418 Alder Street
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#E6E2DA] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#57534E]">Daily Hours</p>
            <p className="mt-1 text-sm font-medium text-[#1A1917] tabular-nums">
              7:00 AM – 4:00 PM
            </p>
          </div>
          <div>
            <p className="text-xs text-[#57534E]">Fermentation</p>
            <p className="mt-1 text-sm font-medium text-[#1A1917] tabular-nums">
              36-Hour Cold Proof
            </p>
          </div>
          <div>
            <p className="text-xs text-[#57534E]">Pickup &amp; Courier</p>
            <p className="mt-1 text-sm font-medium text-[#1A1917]">
              15-Min Counter Windows
            </p>
          </div>
          <div>
            <p className="text-xs text-[#57534E]">Free Local Delivery</p>
            <p className="mt-1 text-sm font-medium text-[#1A1917] tabular-nums">
              Orders $35.00+
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
