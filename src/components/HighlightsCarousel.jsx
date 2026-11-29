import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { STORE_CONFIG } from '../data/iphones';

export default function HighlightsCarousel({ t }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index) => {
    const clamped = Math.max(0, Math.min(index, t.highlights.cards.length - 1));
    setActiveIndex(clamped);
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.children[clamped];
      if (card) {
        container.scrollTo({
          left: card.offsetLeft - container.offsetLeft,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section id="highlights" className="border-t border-white/10 bg-[#101012] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {t.highlights.title}
          </h2>
          <a
            href={STORE_CONFIG.igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2997ff] hover:underline"
          >
            <span>{t.highlights.watchIg}</span>
            <Instagram className="h-4 w-4" />
          </a>
        </div>

        {/* Horizontal Apple-style Cards */}
        <div
          ref={scrollRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {t.highlights.cards.map((card, idx) => (
            <div
              key={card.eyebrow}
              onClick={() => setActiveIndex(idx)}
              className={`relative flex min-h-[260px] w-[85%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-black p-7 sm:w-[46%] lg:w-[38%]`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.accent}`}
              />
              <div className="relative z-10">
                <p className="text-[11px] font-semibold tracking-widest text-[#86868b]">
                  {card.eyebrow}
                </p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {card.title}
                </h3>
              </div>
              <p className="relative z-10 mt-6 text-sm leading-relaxed text-[#a1a1a6]">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Apple-style pill dot controls */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            aria-label="Previous highlight"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5">
            {t.highlights.cards.map((card, idx) => (
              <button
                key={card.eyebrow}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => scrollToCard(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  activeIndex === idx ? 'w-7 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            aria-label="Next highlight"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

