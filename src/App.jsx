import { useState } from 'react';
import { TRANSLATIONS } from './data/translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import HighlightsCarousel from './components/HighlightsCarousel';
import CloserLookSection from './components/CloserLookSection';
import TestimonialsAndCta from './components/TestimonialsAndCta';

export default function App() {
  const [lang, setLang] = useState('id');
  const t = TRANSLATIONS[lang];

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7]">
      <Navbar lang={lang} onToggleLang={handleToggleLang} t={t} />
      <main>
        <Hero t={t} />
        <CatalogSection lang={lang} t={t} />
        <HighlightsCarousel t={t} />
        <CloserLookSection lang={lang} t={t} />
        <TestimonialsAndCta t={t} />
      </main>
    </div>
  );
}

