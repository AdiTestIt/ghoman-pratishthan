import { useState } from 'react';
import type { Lang } from '../data/content';
import { ANNUAL_AWARDS, IMPACT_STORIES, WOMENS_DAY_HONOREES } from '../data/content';
import { ArchivalImage } from './ArchivalImage';

interface ImpactSectionProps {
  lang: Lang;
}

export function ImpactSection({ lang }: ImpactSectionProps) {
  const [honorsTab, setHonorsTab] = useState<'annual' | 'womens_day'>('annual');
  const leadStory = IMPACT_STORIES[0];
  const secondaryStories = IMPACT_STORIES.slice(1);

  return (
    <section id="impact" className="py-14 sm:py-16 lg:py-24 bg-[#FAF8F4] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-medium tracking-widest uppercase text-[#6B1D24] mb-2">
            {lang === 'mr' ? '०३ / सामाजिक प्रभाव, प्रसिद्धी व सन्मान' : '03 / Impact Stories & Civic Recognition'}
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-stone-900 mb-3">
            {lang === 'mr'
              ? 'तळागाळातील परिवर्तनाच्या यशोगाथा व समाजगौरव'
              : 'Stories of Dignified Transformation & Community Honors'}
          </h2>
        </div>

        {/* Editorial Lead Story */}
        <div className="bg-white border border-stone-200 rounded-lg overflow-hidden mb-8 sm:mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-[#6B1D24] mb-2 sm:mb-3">
                  {leadStory.kicker[lang]}
                </p>
                <h3 className="font-editorial text-xl sm:text-3xl font-semibold text-stone-900 mb-3 sm:mb-4 leading-snug">
                  {leadStory.title[lang]}
                </h3>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed mb-6">
                  {leadStory.excerpt[lang]}
                </p>
              </div>
              <div className="pt-4 border-t border-stone-200">
                <p className="text-xs uppercase tracking-wider text-stone-500 mb-1">
                  {lang === 'mr' ? 'प्रत्यक्ष फलनिष्पत्ती' : 'Verified Outcome'}
                </p>
                <p className="text-sm font-medium text-stone-900">{leadStory.outcome[lang]}</p>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F2EDE4] border-t lg:border-t-0 lg:border-l border-stone-200 flex flex-col">
              <div className="flex-1 min-h-[240px] sm:min-h-[280px] overflow-hidden">
                <ArchivalImage
                  src={leadStory.image}
                  alt={leadStory.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-4 sm:px-5 py-3 text-xs font-serif italic text-stone-600 bg-[#FAF8F4] border-t border-stone-200">
                {lang === 'mr'
                  ? 'दैनिक तरुण भारत, पुणे आवृत्ती (१० जुलै २०२४) — ‘सेवार्थ रुग्णालय’ विशेष लेख'
                  : 'Dainik Tarun Bharat, Pune Edition (10 July 2024) — Feature on Sevarth Clinic Launch'}
              </p>
            </div>
          </div>
        </div>

        {/* Secondary Impact Stories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {secondaryStories.map((story) => (
            <article key={story.id} className="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-[#F2EDE4] border-b border-stone-200 overflow-hidden">
                <ArchivalImage
                  src={story.image}
                  alt={story.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#6B1D24] mb-2">
                    {story.kicker[lang]}
                  </p>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-stone-900 mb-3">
                    {story.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed mb-5">
                    {story.excerpt[lang]}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-200">
                  <p className="text-xs font-medium text-stone-900">{story.outcome[lang]}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Awards & Community Honors Roster */}
        <div className="bg-white border border-stone-200 rounded-lg p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-stone-200">
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-stone-900">
                {lang === 'mr' ? 'पुरस्कार प्राप्त सन्मानित व्यक्ती व समाजगौरव' : 'Annual Foundation Awards & Women’s Day Honors'}
              </h3>
              <p className="text-sm text-stone-600 mt-1">
                {lang === 'mr'
                  ? 'शैक्षणिक, सांस्कृतिक, क्रीडा व विविध सेवा क्षेत्रांत उल्लेखनीय कार्य करणाऱ्या विभूतींचा वर्धापन दिनी सत्कार.'
                  : 'Recognizing grassroots educators, cultural mentors, coaches, and everyday women heroes serving society.'}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:inline-flex p-1 bg-[#F2EDE4] rounded-md shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setHonorsTab('annual')}
                className={`min-h-[42px] px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  honorsTab === 'annual' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {lang === 'mr' ? 'वार्षिक पुरस्कार' : 'Annual Awards'}
              </button>
              <button
                type="button"
                onClick={() => setHonorsTab('womens_day')}
                className={`min-h-[42px] px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  honorsTab === 'womens_day' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {lang === 'mr' ? 'महिला दिन २०२५–२६' : 'Women’s Day'}
              </button>
            </div>
          </div>

          {honorsTab === 'annual' ? (
            <>
              <div className="sm:hidden divide-y divide-stone-200 pt-2">
                {ANNUAL_AWARDS.map((award, i) => (
                  <div key={i} className="py-3 space-y-0.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#6B1D24]">{award.category[lang]}</span>
                      <span className="font-mono text-stone-500 tabular-nums">{award.year}</span>
                    </div>
                    <p className="text-sm font-medium text-stone-900">{award.recipient[lang]}</p>
                  </div>
                ))}
              </div>
              <div className="hidden sm:block overflow-x-auto pt-4">
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'क्षेत्र' : 'Category'}</th>
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'वर्ष' : 'Year'}</th>
                      <th className="py-2.5 font-semibold">{lang === 'mr' ? 'सन्मानित व्यक्ती' : 'Honoree'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {ANNUAL_AWARDS.map((award, i) => (
                      <tr key={i}>
                        <td className="py-3 pr-4 font-medium text-[#6B1D24]">{award.category[lang]}</td>
                        <td className="py-3 pr-4 font-mono text-xs text-stone-600 whitespace-nowrap">{award.year}</td>
                        <td className="py-3 font-medium text-stone-900">{award.recipient[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <>
              <div className="sm:hidden divide-y divide-stone-200 pt-2">
                {WOMENS_DAY_HONOREES.map((person) => (
                  <div key={person.sr} className="py-3 space-y-0.5">
                    <p className="text-sm font-medium text-stone-900">
                      <span className="font-mono text-xs text-stone-400 mr-2">{person.sr}</span>
                      {person.name[lang]}
                    </p>
                    <p className="text-xs text-stone-600 pl-6">{person.field[lang]}</p>
                  </div>
                ))}
              </div>
              <div className="hidden sm:block overflow-x-auto pt-4">
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500">
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'क्र.' : 'No.'}</th>
                      <th className="py-2.5 pr-4 font-semibold">{lang === 'mr' ? 'सन्मानित भगिनी' : 'Honored Woman Leader'}</th>
                      <th className="py-2.5 font-semibold">{lang === 'mr' ? 'कार्यक्षेत्र' : 'Field of Service'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {WOMENS_DAY_HONOREES.map((person) => (
                      <tr key={person.sr}>
                        <td className="py-3 pr-4 font-mono text-xs text-stone-500">{person.sr}</td>
                        <td className="py-3 pr-4 font-medium text-stone-900">{person.name[lang]}</td>
                        <td className="py-3 text-stone-700">{person.field[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
