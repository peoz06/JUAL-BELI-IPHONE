import { useMemo, useState } from 'react';
import { BatteryCharging, CheckCircle2, Eye, HardDrive, Instagram, X } from 'lucide-react';
import { IPHONES, STORE_CONFIG } from '../data/iphones';

export default function CatalogSection({ lang, t }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedUnit, setSelectedUnit] = useState(null);

  const filteredUnits = useMemo(() => {
    const base =
      activeFilter === 'all'
        ? [...IPHONES]
        : IPHONES.filter((item) => item.series === activeFilter);

    if (sortBy === 'low') {
      return base.sort((a, b) => a.priceNumeric - b.priceNumeric);
    }
    if (sortBy === 'high') {
      return base.sort((a, b) => b.priceNumeric - a.priceNumeric);
    }
    return base;
  }, [activeFilter, sortBy]);

  const filterKeys = ['all', '15', '14', '13', 'classic'];

  return (
    <section id="catalog" className="border-t border-white/10 bg-[#050507] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {t.catalog.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#86868b] sm:text-base">
              {t.catalog.subtitle}
            </p>
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="text-xs text-[#86868b]">{t.catalog.sortLabel}</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-white/15 bg-[#161618] px-3.5 py-1.5 text-xs font-medium text-white outline-none focus:border-[#2997ff]"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="low">{t.catalog.sortLow}</option>
              <option value="high">{t.catalog.sortHigh}</option>
            </select>
          </div>
        </div>

        {/* Series Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {filterKeys.map((key) => {
            const isActive = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition ${
                  isActive
                    ? 'bg-white text-black'
                    : 'border border-white/10 bg-[#161618] text-[#a1a1a6] hover:border-white/25 hover:text-white'
                }`}
              >
                {t.catalog.filters[key]}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUnits.map((unit) => {
            const badge = lang === 'id' ? unit.badgeId : unit.badgeEn;
            const color = lang === 'id' ? unit.colorId : unit.colorEn;
            const condition = lang === 'id' ? unit.conditionId : unit.conditionEn;
            const bonus = lang === 'id' ? unit.bonusId : unit.bonusEn;

            return (
              <article
                key={unit.id}
                className="apple-card group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#121214]">
                  <img
                    src={unit.image}
                    alt={`${unit.model} ${color}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      {badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedUnit(unit)}
                      aria-label={t.catalog.previewBtn}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-white">
                          {unit.model}
                        </h3>
                        <p className="text-xs text-[#86868b]">
                          {color} • {unit.resmi}
                        </p>
                      </div>
                      <span className="text-base font-bold text-[#2997ff]">
                        {unit.priceDisplay}
                      </span>
                    </div>

                    {/* Key Spec Pills */}
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2">
                        <HardDrive className="h-3.5 w-3.5 text-[#a1a1a6]" />
                        <div>
                          <p className="text-[10px] text-[#86868b]">{t.catalog.storageLabel}</p>
                          <p className="text-xs font-semibold text-white">{unit.storage}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2">
                        <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
                        <div>
                          <p className="text-[10px] text-[#86868b]">{t.catalog.bhLabel}</p>
                          <p className="text-xs font-semibold text-white">{unit.batteryHealth}</p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-xs text-[#d2d2d7]">{condition}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{bonus}</span>
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex items-center gap-2">
                    <a
                      href={STORE_CONFIG.igUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0071e3] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0077ed]"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>{t.catalog.orderBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedUnit(unit)}
                      className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-white/10"
                    >
                      {t.catalog.previewBtn}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for inspecting real unit photo */}
      {selectedUnit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedUnit(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#161618] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedUnit(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-white hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selectedUnit.image}
              alt={selectedUnit.model}
              className="max-h-[70vh] w-full object-contain bg-black"
            />
            <div className="flex items-center justify-between gap-4 border-t border-white/10 p-4">
              <div>
                <h4 className="text-base font-bold text-white">
                  {selectedUnit.model} • {selectedUnit.storage}
                </h4>
                <p className="text-xs text-[#a1a1a6]">
                  {selectedUnit.resmi} • BH {selectedUnit.batteryHealth} • {selectedUnit.priceDisplay}
                </p>
              </div>
              <a
                href={STORE_CONFIG.igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0071e3] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0077ed]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{t.catalog.orderBtn}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

