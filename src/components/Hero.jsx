import { ArrowDownRight, Instagram, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '../data/iphones';

export default function Hero({ t }) {
  return (
    <section className="relative overflow-hidden bg-black pt-12 pb-20 sm:pt-16 sm:pb-24">
      {/* Lightweight ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(41,151,255,0.14)_0%,rgba(196,190,182,0.06)_45%,transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-[#d2d2d7]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2997ff]" />
          <span>{t.hero.eyebrow}</span>
        </div>

        <p className="animate-fade-up mt-6 text-lg font-semibold tracking-tight text-[#d2d2d7] sm:text-xl">
          {t.hero.titleTop}
        </p>

        {/* Giant Apple Titanium style display heading */}
        <h1 className="animate-fade-up titanium-text mt-1 text-5xl font-extrabold tracking-tighter sm:text-7xl md:text-8xl">
          {t.hero.titleMain}
        </h1>

        <p className="animate-fade-up mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#86868b] sm:text-base">
          {t.hero.subtitle}
        </p>

        {/* Flagship Hero Showcase Frame (lightweight image, zero 3D overhead) */}
        <div className="animate-fade-up relative mx-auto mt-10 max-w-xs sm:max-w-sm">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#121214] p-2 shadow-[0_30px_80px_-20px_rgba(41,151,255,0.22)]">
            <img
              src="/images/iphones/iphone-15-pro-blue-128.jpg"
              alt="iPhone 15 Pro Blue Titanium"
              className="aspect-[9/13] w-full rounded-[1.5rem] object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/75 px-4 py-2.5 text-left backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-white">iPhone 15 Pro • 128GB</p>
                  <p className="text-[11px] text-[#a1a1a6]">iBox Resmi • Blue Titanium</p>
                </div>
                <span className="rounded-full bg-[#2997ff]/20 px-2.5 py-1 text-xs font-semibold text-[#2997ff]">
                  Rp 13jt-an
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#catalog"
            className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0077ed]"
          >
            <span>{t.hero.ctaPrimary}</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href={STORE_CONFIG.igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
          >
            <Instagram className="h-4 w-4 text-pink-400" />
            <span>{t.hero.ctaSecondary}</span>
          </a>
        </div>

        <p className="mt-4 text-xs font-medium text-[#86868b]">{t.hero.priceTag}</p>
      </div>
    </section>
  );
}

