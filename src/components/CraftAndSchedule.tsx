import React, { useState } from 'react';
import { BAKE_SCHEDULE, CRAFT_IMAGE_PATH, NEIGHBOR_REVIEWS } from '../data/menu';

export const CraftAndSchedule: React.FC = () => {
  const [craftImgFailed, setCraftImgFailed] = useState(false);

  return (
    <section id="craft" className="py-14 lg:py-20 border-b border-[#E6E2DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[280px] aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden bg-[#EFECE5] border border-[#E6E2DA]">
              {!craftImgFailed ? (
                <img
                  src={CRAFT_IMAGE_PATH}
                  alt="Baker shaping fermented sourdough dough by hand on a flour-dusted maple workbench"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setCraftImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <span className="font-display text-lg text-[#57534E]">
                    Hand-Shaped Daily at 4:30 AM
                  </span>
                </div>
              )}
            </div>
          </div>

          <div id="schedule" className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#57534E]">
                Our Craft &amp; Oven Rhythm
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1A1917]">
                From 4:30 AM dough bench to your morning table
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#57534E] max-w-2xl">
                Every loaf begins with wild levain maintained since 2018 and organic Pacific
                Northwest grains milled within 48 hours of mixing. Our hearth runs in four timed
                waves so bread arrives warm throughout the day.
              </p>
            </div>

            <div className="mt-8 bg-white border border-[#E6E2DA] rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#E6E2DA] bg-[#F3F1EC] flex items-center justify-between">
                <span className="text-xs font-medium text-[#1A1917]">Daily Bake Schedule</span>
                <span className="text-xs text-[#57534E]">Tuesday – Sunday</span>
              </div>
              <div className="divide-y divide-[#F0EDE6]">
                {BAKE_SCHEDULE.map((entry) => (
                  <div
                    key={entry.time}
                    className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-3 font-mono text-xs font-medium text-[#234235] tabular-nums">
                      {entry.time}
                    </div>
                    <div className="sm:col-span-9">
                      <p className="text-sm font-medium text-[#1A1917]">{entry.batchName}</p>
                      <p className="mt-0.5 text-xs text-[#57534E]">
                        {entry.itemsIncluded}
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#1A1917]">{entry.availabilityNote}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-[#E6E2DA] grid grid-cols-1 md:grid-cols-2 gap-6">
          {NEIGHBOR_REVIEWS.map((review) => (
            <blockquote
              key={review.author}
              className="p-6 bg-white border border-[#E6E2DA] rounded-xl flex flex-col justify-between gap-4"
            >
              <p className="font-display text-lg leading-relaxed text-[#1A1917]">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="text-xs text-[#57534E]">
                <span className="font-medium text-[#1A1917]">{review.author}</span>
                <span aria-hidden="true"> · </span>
                <span>{review.context}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
