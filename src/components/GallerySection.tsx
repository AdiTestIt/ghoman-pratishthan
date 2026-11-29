import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import type { GalleryCategory, Lang } from '../data/content';
import { GALLERY_ITEMS } from '../data/content';
import { ArchivalImage } from './ArchivalImage';

interface GallerySectionProps {
  lang: Lang;
}

const CATEGORIES: Array<{ id: GalleryCategory; label: { mr: string; en: string } }> = [
  { id: 'all', label: { mr: 'सर्व छायाचित्रे', en: 'All Photos' } },
  { id: 'healthcare', label: { mr: 'आरोग्य व नेत्रशिबिर', en: 'Healthcare' } },
  { id: 'women', label: { mr: 'महिला सक्षमीकरण', en: 'Women Empowerment' } },
  { id: 'youth', label: { mr: 'क्रीडांगण व युवा', en: 'Youth & Sanskar' } },
  { id: 'community', label: { mr: 'सत्संग व सन्मान', en: 'Community & Press' } },
];

export function GallerySection({ lang }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-14 sm:py-16 lg:py-24 bg-[#F2EDE4]/55 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#6B1D24] mb-2">
              {lang === 'mr' ? '०४ / छायाचित्र दालन — प्रसंग व आठवणी' : '04 / Photographic Archive'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-stone-900">
              {lang === 'mr' ? 'कार्याचे प्रत्यक्ष क्षणचित्र' : 'Field Moments & Community Milestones'}
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E7DFD1] rounded-lg self-start w-full lg:w-auto"
            role="group"
            aria-label={lang === 'mr' ? 'दालन वर्गीकरण' : 'Gallery filter'}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilter(cat.id);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat.id
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-700 hover:text-stone-900'
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Curatorial Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-[4/3] w-full bg-[#F2EDE4] overflow-hidden cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D24]"
                aria-label={`${item.title[lang]} — ${lang === 'mr' ? 'मोठे पहा' : 'Enlarge photo'}`}
              >
                <ArchivalImage
                  src={item.src}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 right-3 min-w-[36px] min-h-[36px] flex items-center justify-center bg-black/60 text-white rounded-md sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-stone-500 mb-1 tabular-nums">{item.fig}</p>
                  <h3 className="font-editorial text-lg font-semibold text-stone-900 mb-1.5">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{item.caption[lang]}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (Responsive mobile viewport safe) */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-2 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92dvh] flex flex-col bg-[#FAF8F4] rounded-lg overflow-hidden border border-stone-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-stone-200 bg-white shrink-0">
              <div className="min-w-0 pr-3">
                <p className="font-mono text-xs text-[#6B1D24] tabular-nums">{activePhoto.fig}</p>
                <h3 className="font-editorial text-base sm:text-lg font-semibold text-stone-900 truncate">
                  {activePhoto.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-600 hover:text-stone-900 rounded-md border border-stone-200 cursor-pointer shrink-0"
                aria-label={lang === 'mr' ? 'बंद करा' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-stone-950 flex-1 flex items-center justify-center min-h-[220px] max-h-[65dvh] overflow-hidden">
              <ArchivalImage
                src={activePhoto.src}
                alt={activePhoto.title[lang]}
                className="max-h-[65dvh] w-auto max-w-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev === null ? 0 : (prev - 1 + visibleItems.length) % visibleItems.length)
                      )
                    }
                    className="absolute left-2 sm:left-3 min-w-[44px] min-h-[44px] flex items-center justify-center bg-black/65 hover:bg-black text-white rounded-md border border-white/20 cursor-pointer"
                    aria-label={lang === 'mr' ? 'मागील' : 'Previous'}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % visibleItems.length))
                    }
                    className="absolute right-2 sm:right-3 min-w-[44px] min-h-[44px] flex items-center justify-center bg-black/65 hover:bg-black text-white rounded-md border border-white/20 cursor-pointer"
                    aria-label={lang === 'mr' ? 'पुढील' : 'Next'}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 sm:px-5 py-3.5 bg-white border-t border-stone-200 flex items-center justify-between gap-4 shrink-0">
              <p className="text-xs sm:text-sm text-stone-700 leading-snug">{activePhoto.caption[lang]}</p>
              <p className="font-mono text-xs text-stone-500 shrink-0 tabular-nums">
                {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
