import { useEffect, useState } from 'react';
import type { Lang } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { InitiativesSection } from './components/InitiativesSection';
import { ImpactSection } from './components/ImpactSection';
import { GallerySection } from './components/GallerySection';
import { DonationPortal } from './components/DonationPortal';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [selectedCauseId, setSelectedCauseId] = useState<string>('general');

  useEffect(() => {
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
  }, [lang]);

  const scrollToDonate = (causeId?: string) => {
    if (causeId) {
      setSelectedCauseId(causeId);
    }
    const el = document.getElementById('donate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-stone-900 overflow-x-clip">
      <Navbar lang={lang} onChangeLang={setLang} onDonateClick={() => scrollToDonate()} />
      <main className="flex-1">
        <Hero lang={lang} onDonateClick={() => scrollToDonate()} />
        <AboutSection lang={lang} />
        <InitiativesSection
          lang={lang}
          onSponsorCause={(causeId) => scrollToDonate(causeId)}
        />
        <ImpactSection lang={lang} />
        <GallerySection lang={lang} />
        <DonationPortal
          lang={lang}
          selectedCauseId={selectedCauseId}
          onChangeCause={setSelectedCauseId}
        />
      </main>
      <Footer lang={lang} onChangeLang={setLang} />
    </div>
  );
}
