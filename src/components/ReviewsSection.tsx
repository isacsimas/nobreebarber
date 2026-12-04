import React, { useState } from 'react';
import { BARBER_CONFIG, ReviewItem } from '../data/barberConfig';
import { SplitTextReveal } from './MotionPrimitives';
import { Reveal } from './ScrollReveal';

export const ReviewsSection: React.FC = () => {
  const [hoveredReviewId, setHoveredReviewId] = useState<string | null>(null);

  return (
    <section className="py-10 sm:py-20 bg-[#09090b]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="mb-5 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-4 sm:pb-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading tracking-[0.03em] text-[#f4f4f2] uppercase">
                <SplitTextReveal
                  text="QUEM VIVE A EXPERIÊNCIA, VOLTA."
                  baseDelay={0.05}
                  wordStagger={0.05}
                />
              </h2>
            </div>

            <Reveal direction="up" delay={140}>
              <p className="text-xs tracking-[0.16em] uppercase text-neutral-400 tabular-nums mt-1.5 md:mt-0">
                Nota média <span className="text-[#c5a869] font-semibold">5,0</span> no Google
              </p>
            </Reveal>
          </div>
          <Reveal variant="line" delay={160} className="h-px bg-white/10 w-full" />
        </div>

        <div
          onMouseLeave={() => setHoveredReviewId(null)}
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10"
        >
          {BARBER_CONFIG.reviews.map((review: ReviewItem, index: number) => {
            const isDimmed = hoveredReviewId !== null && hoveredReviewId !== review.id;
            return (
              <Reveal
                key={review.id}
                direction="up"
                delay={60 + index * 80}
                className={`group py-3.5 md:py-1 md:px-7 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0 flex flex-col justify-between transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:hover:-translate-y-1 ${
                  isDimmed ? 'md:opacity-55' : 'md:opacity-100'
                }`}
              >
                <div onMouseEnter={() => setHoveredReviewId(review.id)} className="h-full flex flex-col justify-between">
                  <div>
                    <div
                      aria-hidden="true"
                      className="hidden md:block h-px w-6 bg-[#c5a869]/55 mb-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-14 group-hover:bg-[#c5a869]"
                    />
                    <blockquote className="text-[14px] sm:text-base text-neutral-200 leading-relaxed mb-3 sm:mb-5 transition-colors duration-300 group-hover:text-white">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 pt-2.5 sm:pt-3.5 border-t border-white/8">
                    <div>
                      <div className="text-sm font-medium text-[#f4f4f2]">
                        {review.author}
                      </div>
                      {review.role && (
                        <div className="text-xs text-neutral-500 mt-0.5">
                          {review.role}
                        </div>
                      )}
                    </div>
                    <span className="text-xs text-[#c5a869] tabular-nums shrink-0">
                      5,0 · {review.date}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
