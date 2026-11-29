import { FileText, Mail, MapPin } from 'lucide-react';
import type { Lang } from '../data/content';
import { TRUST_INFO } from '../data/content';

interface FooterProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Footer({ lang, onChangeLang }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#4F1419] text-[#FAF8F4] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-white">
              {TRUST_INFO.fullName[lang]}
            </h2>
            <p className="text-sm font-medium text-[#F2EDE4]">{TRUST_INFO.motto[lang]}</p>
            <p className="text-sm text-[#F2EDE4]/80 leading-relaxed max-w-md">
              {lang === 'mr'
                ? '“सक्षम आणि सुदृढ राष्ट्रनिर्मितीची सुरुवात भावी पिढीच्या सर्वांगीण विकासातून होते.” — निरोगी बालपण · प्रशिक्षित महिला · दृष्टी मिळालेले वंचित बांधव.'
                : '“Strong nation-building begins with the holistic development of the next generation.” — Healthy childhoods, skilled women, and dignified healthcare for all.'}
            </p>
            <div className="pt-2">
              <a
                href={TRUST_INFO.prospectusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-white underline underline-offset-4 hover:text-[#F2EDE4]"
              >
                <FileText className="w-4 h-4" />
                <span>
                  {lang === 'mr'
                    ? 'संपूर्ण कार्य-अहवाल व प्रकल्प परिचय पुस्तिका (१८ पाने PDF)'
                    : 'Download Complete 18-Page Annual Prospectus (PDF)'}
                </span>
              </a>
            </div>
          </div>

          {/* Contact & Registered Office */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F2EDE4]/70 mb-3">
              {lang === 'mr' ? 'नोंदणीकृत कार्यालय व संपर्क' : 'Registered Office & Contact'}
            </h3>
            <div className="flex items-start gap-2.5 text-[#F2EDE4]/90 leading-relaxed">
              <MapPin className="w-4 h-4 shrink-0 mt-1 text-[#F2EDE4]/70" />
              <span>{TRUST_INFO.address[lang]}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#F2EDE4]/90">
              <Mail className="w-4 h-4 shrink-0 text-[#F2EDE4]/70" />
              <a href={`mailto:${TRUST_INFO.email}`} className="hover:underline">
                {TRUST_INFO.email}
              </a>
            </div>
          </div>

          {/* Navigation & Language */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F2EDE4]/70 mb-3">
              {lang === 'mr' ? 'विभाग' : 'Sections'}
            </h3>
            <ul className="space-y-2 text-[#F2EDE4]/90">
              <li>
                <a href="#about" className="hover:text-white hover:underline">
                  {lang === 'mr' ? 'संस्था परिचय' : 'About & Legacy'}
                </a>
              </li>
              <li>
                <a href="#initiatives" className="hover:text-white hover:underline">
                  {lang === 'mr' ? '५ मुख्य कार्यप्रकल्प' : 'Our 5 Initiatives'}
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-white hover:underline">
                  {lang === 'mr' ? 'प्रभाव व सन्मान' : 'Impact & Awards'}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white hover:underline">
                  {lang === 'mr' ? 'छायाचित्र दालन' : 'Photo Gallery'}
                </a>
              </li>
              <li>
                <a href="#donate" className="hover:text-white hover:underline">
                  {lang === 'mr' ? '८०G देणगी पोर्टल' : '80G Donation Portal'}
                </a>
              </li>
            </ul>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => onChangeLang(lang === 'mr' ? 'en' : 'mr')}
                className="min-h-[44px] px-4 py-2 text-xs font-medium bg-[#3B0E12] hover:bg-black/30 border border-white/20 rounded-md cursor-pointer"
              >
                {lang === 'mr' ? 'Switch to English' : 'मराठीत पहा'}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2EDE4]/70 tabular-nums">
          <p>
            © {new Date().getFullYear()} {TRUST_INFO.fullName[lang]}
          </p>
          <p>
            {lang === 'mr'
              ? 'नोंदणी क्र. E/९३४४ · ८०G व १२A मान्यताप्राप्त · पॅन ABITS७६२४M'
              : 'Reg. No. E/9344 · 80G & 12A Certified · PAN ABITS7624M'}
          </p>
        </div>
      </div>
    </footer>
  );
}
