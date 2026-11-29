import { useState } from 'react';
import { Instagram } from 'lucide-react';
import { IPHONES, STORE_CONFIG } from '../data/iphones';

export default function CloserLookSection({ lang, t }) {
  const featuredUnits = IPHONES.filter((u) => u.featured);
  const [selectedId, setSelectedId] = useState(featuredUnits[0].id);

  const activeUnit = featuredUnits.find((u) => u.id === selectedId) || featuredUnits[0];
  const activeColor = lang === 'id' ? activeUnit.colorId : activeUnit.colorEn;
  const activeCondition = lang === 'id' ? activeUnit.conditionId : activeUnit.conditionEn;

  return (
    <section id="closer-look" className="border-t border-white/10 bg-black py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {t.closerLook.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#86868b] sm:text-base">
          {t.closerLook.subtitle}
        </p>

        {/* Interactive Showcase */}
        <div className="mt-10 flex flex-col items-center">
          <div className="relative w-full max-w-xs overflow-hidden rounded-[2rem] border border-white/15 bg-[#161618] p-2 shadow-2xl">
            <img
              key={activeUnit.id}
              src={activeUnit.image}
              alt={`${activeUnit.model} ${activeColor}`}
              className="aspect-[9/13] w-full rounded-[1.5rem] object-cover transition-opacity duration-300"
            />
          </div>

          {/* Caption */}
          <div className="mt-6">
            <p className="text-lg font-bold text-white">
              {activeUnit.model} — {activeColor}
            </p>
            <p className="mt-1 text-xs text-[#a1a1a6]">
              {activeUnit.storage} • {activeUnit.resmi} • BH {activeUnit.batteryHealth} •{' '}
              <span className="font-semibold text-[#2997ff]">{activeUnit.priceDisplay}</span>
            </p>
            <p className="mt-1 text-xs text-[#86868b]">{activeCondition}</p>
          </div>

          {/* Apple-style Floating Color Swatch Pill */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/15 bg-[#1d1d1f]/90 px-5 py-3 backdrop-blur-md">
            {featuredUnits.map((unit) => {
              const isSelected = unit.id === activeUnit.id;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setSelectedId(unit.id)}
                  title={`${unit.model} (${unit.colorEn})`}
                  aria-label={`${unit.model} ${unit.colorEn}`}
                  className={`h-7 w-7 cursor-pointer rounded-full transition-transform ${
                    isSelected
                      ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#1d1d1f]'
                      : 'opacity-75 hover:scale-105 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: unit.swatch }}
                />
              );
            })}
            <span className="ml-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              {activeUnit.storage}
            </span>
          </div>

          <a
            href={STORE_CONFIG.igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0077ed]"
          >
            <Instagram className="h-4 w-4" />
            <span>{t.closerLook.buyThis}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

