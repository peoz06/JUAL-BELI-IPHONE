import { ArrowUpRight, BadgeCheck, Instagram, Star } from 'lucide-react';
import { STORE_CONFIG } from '../data/iphones';

export default function TestimonialsAndCta({ t }) {
  return (
    <>
      {/* Testimonials Section */}
      <section id="reviews" className="border-t border-white/10 bg-[#050507] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {t.reviews.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#86868b] sm:text-base">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.reviews.items.map((review) => (
              <div
                key={review.name}
                className="apple-card flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#d2d2d7]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-semibold text-white">{review.name}</p>
                  <p className="text-xs text-[#86868b]">{review.unit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Instagram Direct Purchase CTA */}
      <section className="relative overflow-hidden border-t border-white/10 bg-black py-24 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(220,39,67,0.16)_0%,rgba(0,113,227,0.12)_45%,transparent_70%)] blur-2xl"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold tracking-wider text-[#d2d2d7]">
            <BadgeCheck className="h-3.5 w-3.5 text-[#2997ff]" />
            <span>{t.finalCta.eyebrow}</span>
          </div>
          <h2 className="titanium-text mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">
            {t.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#a1a1a6] sm:text-base">
            {t.finalCta.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <a
              href={STORE_CONFIG.igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ig-gradient inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold text-white shadow-[0_14px_40px_-10px_rgba(220,39,67,0.6)] transition hover:scale-[1.03]"
            >
              <Instagram className="h-5 w-5" />
              <span>{t.finalCta.button}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-xs text-[#86868b]">{t.finalCta.note}</p>
          </div>
        </div>
      </section>

      {/* Minimal Apple-style Footer */}
      <footer className="border-t border-white/10 bg-[#050507] py-8 text-xs text-[#86868b]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <p>
            Copyright &copy; {new Date().getFullYear()} {STORE_CONFIG.brandName}. {t.footer.copy}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={STORE_CONFIG.igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#d2d2d7] hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>
                {t.footer.igLink} ({STORE_CONFIG.igHandle})
              </span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

