import { ArrowRight, FileText } from 'lucide-react';
import type { Lang } from '../data/content';
import { HERO_METRICS, TRUST_INFO } from '../data/content';
import { ArchivalImage } from './ArchivalImage';

interface HeroProps {
  lang: Lang;
  onDonateClick: () => void;
}

const FEATURED_HIGHLIGHTS = [
  {
    src: '/assets/gallery/tailoring_convocation_group.jpg',
    title: { mr: 'महिला शिवण प्रशिक्षण वर्ग', en: 'Women’s Tailoring Convocation' },
    caption: {
      mr: '१२५ प्रमाणित भगिनी व शिलाई यंत्र वाटप',
      en: '125 certified women graduates & sewing machines',
    },
  },
  {
    src: '/assets/gallery/kreedangan_meditation.jpg',
    title: { mr: 'प्रकल्प क्रीडांगण', en: 'Project Kreedangan' },
    caption: {
      mr: '४८ बालकांचे दैनंदिन ध्यान व संस्कार सत्र',
      en: 'Daily mindfulness & value education for 48 youth',
    },
  },
  {
    src: '/assets/gallery/sevarth_camp_checkup.jpg',
    title: { mr: 'सेवार्थ रुग्णालय', en: 'Sevarth Rugnalaya' },
    caption: {
      mr: 'अंतुलेनगर वस्तीत मोफत आरोग्य व नेत्रशिबिर',
      en: 'Free medical & eye camps in Antulenagar',
    },
  },
];

export function Hero({ lang, onDonateClick }: HeroProps) {
  return (
    <section id="top" className="border-b border-stone-200 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16">
        {/* Centered First-Page Tribute Medallion & Masthead */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm sm:text-base font-semibold text-[#6B1D24] tracking-wide mb-4">
            {TRUST_INFO.motto[lang]}
          </p>

          {/* Page 1 Image Placed Centrally on Home Page */}
          <div className="mx-auto w-40 h-40 sm:w-48 sm:h-48 lg:w-52 lg:h-52 rounded-full bg-[#F2EDE4] p-1.5 border-2 border-[#6B1D24]/30 ring-4 ring-[#B45309]/15 mb-5 overflow-hidden">
            <div className="w-full h-full rounded-full bg-[#FBF9F5] overflow-hidden flex items-center justify-center">
              <ArchivalImage
                src="/assets/gallery/bhau_portrait.jpg"
                alt={
                  lang === 'mr'
                    ? 'श्रद्धेय शिवाजीराव रामचंद्र घोमण (“भाऊ”)'
                    : 'Shraddhey Shivajirao Ramchandra Ghoman ("Bhau")'
                }
                className="w-full h-full object-cover object-top mix-blend-multiply scale-[1.04]"
              />
            </div>
          </div>

          <p className="text-[6px] leading-tight font-medium tracking-widest uppercase text-stone-500 mb-3 tabular-nums">
            {lang === 'mr'
              ? 'नोंदणी क्र. E/९३४४ · स्थापना २०२२ · पुणे'
              : 'REG. NO. E/9344 · EST. 2022 · PUNE, MAHARASHTRA'}
          </p>

          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 leading-[1.16] tracking-tight mb-4">
            {TRUST_INFO.fullName[lang]}
          </h1>

          <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-2xl mx-auto mb-6">
            {lang === 'mr'
              ? 'पुणे परिसरातील वंचित, मागास व गरजू घटकांच्या सर्वांगीण विकासासाठी अखंड कार्यरत. बालसंस्कार व सुजाण युवा पिढीची जडणघडण, मोफत सर्वसमावेशक आरोग्यसेवा आणि महिलांचे व्यावसायिक स्वावलंबन यांचा परिपूर्ण मेळ साधून आम्ही सन्मानपूर्वक भविष्य घडवत आहोत.'
              : 'Dedicated to uplifting underprivileged communities across Pune through holistic social development—uniting children’s value education, bi-weekly free medical and eye care camps, and women’s vocational entrepreneurship toward dignified self-reliance.'}
          </p>

          <div className="border-t border-b border-stone-200 py-4 my-6 max-w-2xl mx-auto">
            <p className="font-editorial italic text-sm sm:text-base text-stone-700 leading-relaxed">
              {TRUST_INFO.dedicationQuote[lang]}
            </p>
          </div>

          {/* Mobile-friendly Full-Width Stacked -> Inline Desktop CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-1">
            <button
              type="button"
              onClick={onDonateClick}
              className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] bg-[#6B1D24] hover:bg-[#4F1419] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D24]"
            >
              <span>{lang === 'mr' ? 'कार्याला हातभार लावा (८०G)' : 'Support Our Work (80G)'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={TRUST_INFO.prospectusUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] bg-[#F2EDE4] hover:bg-[#E7DFD1] text-stone-900 text-sm font-medium rounded-md border border-stone-300 transition-colors"
            >
              <FileText className="w-4 h-4 text-[#6B1D24]" />
              <span>{lang === 'mr' ? 'माहिती पुस्तिका (PDF)' : 'View Prospectus (PDF)'}</span>
            </a>
          </div>
        </div>

        {/* 4-Column Institutional Impact Strip (2x2 on mobile, 4-col on desktop) */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#6B1D24] tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-stone-700 leading-snug">{metric.label[lang]}</p>
            </div>
          ))}
        </div>

        {/* Curated Field Strip (Swipeable on Mobile, 3-Column Grid on Desktop) */}
        <div className="mt-10 flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto pb-2 md:pb-0 snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
          {FEATURED_HIGHLIGHTS.map((item) => (
            <div
              key={item.src}
              className="min-w-[82%] sm:min-w-[60%] md:min-w-0 snap-center bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#F2EDE4] overflow-hidden">
                <ArchivalImage
                  src={item.src}
                  alt={item.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="font-editorial text-base font-semibold text-stone-900">
                  {item.title[lang]}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">{item.caption[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
