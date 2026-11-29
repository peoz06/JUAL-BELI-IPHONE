import { useState } from 'react';
import { Instagram, Menu, X, Globe } from 'lucide-react';
import { STORE_CONFIG } from '../data/iphones';

export default function Navbar({ lang, onToggleLang, t }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#catalog', label: t.nav.catalog },
    { href: '#highlights', label: t.nav.highlights },
    { href: '#closer-look', label: t.nav.closerLook },
    { href: '#reviews', label: t.nav.reviews },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white ring-1 ring-white/15">
            JB
          </span>
          <span>{STORE_CONFIG.brandName}</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#a1a1a6] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: 1-Click Language Toggle + IG CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/10"
          >
            <Globe className="h-3.5 w-3.5 text-[#2997ff]" />
            <span className={lang === 'id' ? 'font-bold text-white' : 'text-[#86868b]'}>ID</span>
            <span className="text-white/25">/</span>
            <span className={lang === 'en' ? 'font-bold text-white' : 'text-[#86868b]'}>EN</span>
          </button>

          <a
            href={STORE_CONFIG.igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-[#0071e3] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#0077ed] sm:inline-flex"
          >
            <Instagram className="h-3.5 w-3.5" />
            <span>{t.nav.orderIg}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#a1a1a6] hover:bg-white/10 hover:text-white md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b0b0d] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#d2d2d7] hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={STORE_CONFIG.igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0071e3] px-4 py-2 text-sm font-medium text-white"
            >
              <Instagram className="h-4 w-4" />
              <span>{t.nav.orderIg}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

