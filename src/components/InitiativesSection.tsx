import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { Lang } from '../data/content';
import {
  BACHAT_GAT_TABLE,
  HEALTH_CAMPS_TABLE,
  INITIATIVES,
  KREEDANGAN_TIMETABLE,
  SHIVAN_BATCHES_TABLE,
} from '../data/content';
import { ArchivalImage } from './ArchivalImage';

interface InitiativesSectionProps {
  lang: Lang;
  onSponsorCause: (causeId: string) => void;
}

export function InitiativesSection({ lang, onSponsorCause }: InitiativesSectionProps) {
  const [activeId, setActiveId] = useState<string>(INITIATIVES[0].id);
  const active = INITIATIVES.find((item) => item.id === activeId) ?? INITIATIVES[0];

  const mappedCauseId = active.id === 'bachatgat' ? 'swadhar' : active.id;

  return (
    <section id="initiatives" className="py-14 sm:py-16 lg:py-24 bg-[#F2EDE4]/55 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#6B1D24] mb-2">
              {lang === 'mr' ? '०२ / आमचे ५ मुख्य कार्यप्रकल्प' : '02 / Five Core Initiatives'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-stone-900">
              {lang === 'mr'
                ? 'शिक्षण, आरोग्य आणि महिला सक्षमीकरणाचा बहुआयामी प्रकल्प'
                : 'Holistic Grassroots Programs Across Health, Youth & Livelihoods'}
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md">
            {lang === 'mr'
              ? 'प्रत्येक प्रकल्पाचे सविस्तर वेळापत्रक, शिबिर तपशील व लाभार्थी आकडेवारी पाहण्यासाठी खालील प्रकल्प निवडा.'
              : 'Select any initiative below to inspect verified beneficiary data, schedules, and neighborhood coverage.'}
          </p>
        </div>

        {/* Interactive 5-Project Segmented Selector (Compact 2-col on mobile, 5-col on desktop) */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 p-1.5 bg-[#E7DFD1] rounded-lg mb-6 sm:mb-8"
          role="tablist"
          aria-label={lang === 'mr' ? 'कार्यप्रकल्प निवडा' : 'Select Initiative'}
        >
          {INITIATIVES.map((item, idx) => {
            const isSelected = item.id === active.id;
            const spanClass = idx === 4 ? 'col-span-2 sm:col-span-1' : '';
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`text-left px-3.5 py-3 min-h-[48px] rounded-md transition-colors cursor-pointer ${spanClass} ${
                  isSelected
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-700 hover:bg-white/60 hover:text-stone-900'
                }`}
              >
                <span className="block font-mono text-xs text-[#6B1D24] font-semibold tabular-nums">
                  {item.index}
                </span>
                <span className="block text-xs sm:text-sm font-semibold truncate mt-0.5">
                  {item.title[lang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Initiative Dossier */}
        <div className="bg-white border border-stone-200 rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-stone-200">
            {/* Left Details */}
            <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-stone-500 mb-2">
                  {`${active.index}. ${active.subtitle[lang]}`}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900 mb-3 sm:mb-4">
                  {active.title[lang]}
                </h3>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed mb-6">
                  {active.summary[lang]}
                </p>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 py-4 border-t border-b border-stone-200 mb-6">
                  {active.metrics.map((m) => (
                    <div key={m.label.en}>
                      <p className="font-mono text-lg sm:text-2xl font-semibold text-[#6B1D24] tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-xs text-stone-600 mt-0.5 leading-snug">{m.label[lang]}</p>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-3 mb-6">
                  {active.highlights.map((hl) => (
                    <li key={hl.en} className="flex items-start gap-2.5 text-sm text-stone-700 leading-relaxed">
                      <Check className="w-4 h-4 text-[#6B1D24] shrink-0 mt-1" />
                      <span>{hl[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSponsorCause(mappedCauseId)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[48px] bg-[#6B1D24] hover:bg-[#4F1419] text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
                >
                  <span>{lang === 'mr' ? 'या प्रकल्पासाठी देणगी द्या' : 'Sponsor This Initiative'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Image Frame */}
            <div className="lg:col-span-5 bg-[#F2EDE4] flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-stone-200">
              <div className="relative flex-1 min-h-[220px] sm:min-h-[260px]">
                <ArchivalImage
                  src={active.image}
                  alt={active.imageCaption[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-4 sm:px-5 py-3 text-xs font-serif italic text-stone-600 border-t border-stone-200 bg-[#FAF8F4]">
                {active.imageCaption[lang]}
              </p>
            </div>
          </div>

          {/* Program-Specific Verified Data (Native Cards on Mobile, Tables on sm+) */}
          {active.id === 'kreedangan' && (
            <div className="p-5 sm:p-8 bg-[#FAF8F4]">
              <h4 className="font-editorial text-lg font-semibold text-stone-900 mb-4">
                {lang === 'mr' ? 'दैनिक वेळापत्रक (९० मिनिटे)' : 'Structured Daily 90-Minute Timetable'}
              </h4>
              <div className="sm:hidden divide-y divide-stone-200 border-t border-b border-stone-200 bg-white rounded-md px-4">
                {KREEDANGAN_TIMETABLE.map((row) => (
                  <div key={row.activity.en} className="py-3.5 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-stone-900">{row.activity[lang]}</span>
                      <span className="font-mono text-xs font-semibold text-[#6B1D24] shrink-0 tabular-nums">
                        {row.duration[lang]}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{row.purpose[lang]}</p>
                  </div>
                ))}
              </div>
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-stone-300 text-xs uppercase tracking-wider text-stone-500">
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'वेळ' : 'Duration'}</th>
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'उपक्रम घटक' : 'Activity Module'}</th>
                      <th className="py-2.5 font-semibold">{lang === 'mr' ? 'मुख्य उद्दिष्ट व शैक्षणिक महत्त्व' : 'Developmental Objective'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {KREEDANGAN_TIMETABLE.map((row) => (
                      <tr key={row.activity.en}>
                        <td className="py-3 pr-4 font-mono text-xs font-semibold text-[#6B1D24] whitespace-nowrap tabular-nums">
                          {row.duration[lang]}
                        </td>
                        <td className="py-3 pr-4 font-medium text-stone-900">{row.activity[lang]}</td>
                        <td className="py-3 text-stone-600">{row.purpose[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {active.id === 'sevarth' && (
            <div className="p-5 sm:p-8 bg-[#FAF8F4]">
              <h4 className="font-editorial text-lg font-semibold text-stone-900 mb-4">
                {lang === 'mr'
                  ? 'शिबिरांचा तपशील — लाभार्थी संख्या (एकूण १,११०)'
                  : 'Medical & Eye Camp Ledger (Total: 1,110 Beneficiaries)'}
              </h4>
              <div className="sm:hidden space-y-2.5">
                {HEALTH_CAMPS_TABLE.map((row, idx) => (
                  <div key={`${row.date}-${idx}`} className="bg-white border border-stone-200 rounded-md p-3.5">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div>
                        <p className="font-semibold text-sm text-stone-900">{row.location[lang]}</p>
                        <p className="font-mono text-xs text-stone-500 tabular-nums">{row.date}</p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#6B1D24] tabular-nums">
                        {row.total}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 tabular-nums">
                      {lang === 'mr'
                        ? `पुरुष: ${row.men ?? '—'} · स्त्री: ${row.women ?? '—'} · मुले: ${row.children}`
                        : `Men: ${row.men ?? '—'} · Women: ${row.women ?? '—'} · Children: ${row.children}`}
                    </p>
                  </div>
                ))}
                <div className="bg-[#F2EDE4] border border-stone-300 rounded-md p-3.5 flex items-center justify-between font-semibold text-sm">
                  <span>{lang === 'mr' ? 'एकूण लाभार्थी (९ शिबिरे)' : 'Total (9 Camps)'}</span>
                  <span className="font-mono text-[#6B1D24] tabular-nums">1,110</span>
                </div>
              </div>
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-stone-300 text-xs uppercase tracking-wider text-stone-500">
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'दिनांक' : 'Date'}</th>
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'शिबिर व ठिकाण' : 'Camp Location'}</th>
                      <th className="py-2.5 pr-4 font-semibold text-right">{lang === 'mr' ? 'पुरुष' : 'Men'}</th>
                      <th className="py-2.5 pr-4 font-semibold text-right">{lang === 'mr' ? 'स्त्री' : 'Women'}</th>
                      <th className="py-2.5 pr-4 font-semibold text-right">{lang === 'mr' ? 'मुले' : 'Children'}</th>
                      <th className="py-2.5 font-semibold text-right">{lang === 'mr' ? 'एकूण लाभार्थी' : 'Total'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {HEALTH_CAMPS_TABLE.map((row, idx) => (
                      <tr key={`${row.date}-${idx}`}>
                        <td className="py-2.5 pr-4 font-mono text-xs text-stone-600 whitespace-nowrap">{row.date}</td>
                        <td className="py-2.5 pr-4 font-medium text-stone-900">{row.location[lang]}</td>
                        <td className="py-2.5 pr-4 text-right font-mono text-stone-700">{row.men ?? '—'}</td>
                        <td className="py-2.5 pr-4 text-right font-mono text-stone-700">{row.women ?? '—'}</td>
                        <td className="py-2.5 pr-4 text-right font-mono text-stone-700">{row.children}</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-[#6B1D24]">{row.total}</td>
                      </tr>
                    ))}
                    <tr className="bg-[#F2EDE4] font-semibold">
                      <td colSpan={5} className="py-3 pr-4 text-stone-900">
                        {lang === 'mr' ? 'एकूण लाभार्थी (९ शिबिरे)' : 'Total Beneficiaries Across 9 Camps'}
                      </td>
                      <td className="py-3 text-right font-mono text-[#6B1D24]">1,110</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {active.id === 'shivan' && (
            <div className="p-5 sm:p-8 bg-[#FAF8F4]">
              <h4 className="font-editorial text-lg font-semibold text-stone-900 mb-4">
                {lang === 'mr'
                  ? 'प्रशिक्षण वर्गांचा तपशील (एकूण १२५ प्रशिक्षित महिला)'
                  : 'Certified Training Batches (Total: 125 Women)'}
              </h4>
              <div className="sm:hidden space-y-2.5">
                {SHIVAN_BATCHES_TABLE.map((row, idx) => (
                  <div key={idx} className="bg-white border border-stone-200 rounded-md p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-stone-900">{row.location[lang]}</p>
                      <p className="font-mono text-xs text-stone-500 mt-0.5 tabular-nums">{row.period}</p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#6B1D24] tabular-nums shrink-0">
                      {row.count}
                    </span>
                  </div>
                ))}
                <div className="bg-[#F2EDE4] border border-stone-300 rounded-md p-3.5 flex items-center justify-between font-semibold text-sm">
                  <span>{lang === 'mr' ? 'एकूण प्रमाणित महिला' : 'Total Certified Women'}</span>
                  <span className="font-mono text-[#6B1D24] tabular-nums">125</span>
                </div>
              </div>
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-stone-300 text-xs uppercase tracking-wider text-stone-500">
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'कालावधी' : 'Duration'}</th>
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'स्थान व स्तर' : 'Center & Level'}</th>
                      <th className="py-2.5 font-semibold text-right">{lang === 'mr' ? 'लाभार्थी स्त्रिया' : 'Graduates'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {SHIVAN_BATCHES_TABLE.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 pr-4 font-mono text-xs text-stone-600 whitespace-nowrap">{row.period}</td>
                        <td className="py-2.5 pr-4 font-medium text-stone-900">{row.location[lang]}</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-[#6B1D24]">{row.count}</td>
                      </tr>
                    ))}
                    <tr className="bg-[#F2EDE4] font-semibold">
                      <td colSpan={2} className="py-3 pr-4 text-stone-900">
                        {lang === 'mr' ? 'एकूण प्रमाणित महिला (१००% अभ्यासक्रम पूर्ण)' : 'Total Certified Women (100% Completion)'}
                      </td>
                      <td className="py-3 text-right font-mono text-[#6B1D24]">125</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(active.id === 'bachatgat' || active.id === 'swadhar') && (
            <div className="p-5 sm:p-8 bg-[#FAF8F4]">
              <h4 className="font-editorial text-lg font-semibold text-stone-900 mb-4">
                {lang === 'mr'
                  ? 'प्रतिष्ठानच्या पुढाकाराने स्थापन झालेले ८ महिला बचत गट (९६ सदस्या)'
                  : '8 Active Women Self-Help Groups (96 Total Members)'}
              </h4>
              <div className="sm:hidden space-y-2.5">
                {BACHAT_GAT_TABLE.map((row) => (
                  <div key={row.id} className="bg-white border border-stone-200 rounded-md p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-stone-900">
                        <span className="font-mono text-xs text-stone-400 mr-1.5">0{row.id}</span>
                        {row.name[lang]}
                      </p>
                      <p className="text-xs text-stone-600 mt-0.5">{row.area[lang]}</p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#6B1D24] tabular-nums shrink-0">
                      {row.members}
                    </span>
                  </div>
                ))}
                <div className="bg-[#F2EDE4] border border-stone-300 rounded-md p-3.5 flex items-center justify-between font-semibold text-sm">
                  <span>{lang === 'mr' ? 'एकूण सदस्या (८ गट)' : 'Total Members (8 SHGs)'}</span>
                  <span className="font-mono text-[#6B1D24] tabular-nums">96</span>
                </div>
              </div>
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-stone-300 text-xs uppercase tracking-wider text-stone-500">
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'अ. क्र.' : 'No.'}</th>
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'बचत गटाचे नाव' : 'Self-Help Group Name'}</th>
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'कार्यक्षेत्र परिसर' : 'Neighborhood'}</th>
                      <th className="py-2.5 font-semibold text-right">{lang === 'mr' ? 'सदस्य संख्या' : 'Members'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {BACHAT_GAT_TABLE.map((row) => (
                      <tr key={row.id}>
                        <td className="py-2.5 pr-4 font-mono text-xs text-stone-500">0{row.id}</td>
                        <td className="py-2.5 pr-4 font-medium text-stone-900">{row.name[lang]}</td>
                        <td className="py-2.5 pr-4 text-stone-600">{row.area[lang]}</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-[#6B1D24]">{row.members}</td>
                      </tr>
                    ))}
                    <tr className="bg-[#F2EDE4] font-semibold">
                      <td colSpan={3} className="py-3 pr-4 text-stone-900">
                        {lang === 'mr' ? 'एकूण सदस्य (८ गट × १२)' : 'Total Active Women Members (8 SHGs × 12)'}
                      </td>
                      <td className="py-3 text-right font-mono text-[#6B1D24]">96</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
