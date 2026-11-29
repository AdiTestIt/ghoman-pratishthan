import type { Lang } from '../data/content';
import { BHAU_MILESTONES, LEGAL_RECORDS, PARTNER_ORGS, TRUST_INFO } from '../data/content';
import { ArchivalImage } from './ArchivalImage';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section id="about" className="py-14 sm:py-16 lg:py-24 bg-[#FAF8F4] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-medium tracking-widest uppercase text-[#6B1D24] mb-2">
            {lang === 'mr' ? '०१ / श्रद्धांजली, प्रेरणा व संस्था परिचय' : '01 / Tribute, Legacy & Governance'}
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-stone-900 mb-4">
            {lang === 'mr'
              ? 'कर्मयोगी श्रद्धेय भाऊंचा जीवनप्रवास आणि संस्थेची संकल्पना'
              : 'The Lifelong Seva of Shraddhey Bhau & Our Institutional Foundation'}
          </h2>
          <p className="text-base text-stone-700 leading-relaxed">
            {lang === 'mr'
              ? 'अखंड आयुष्य समाजसेवेसाठी वाहून घेणाऱ्या कर्मयोगी श्रद्धेय शिवाजीराव रामचंद्र घोमण (“भाऊ”) यांचे कार्य त्यांच्या नावाने सदैव सुरू राहावे, या उद्देशाने २०२२ मध्ये पुण्यात या न्यासाची स्थापना करण्यात आली.'
              : 'Founded in Pune in 2022, the Pratishthan perpetuates the lifelong social dedication of Karmayogi Shraddhey Shivajirao Ramchandra Ghoman (“Bhau”), transforming his ethos of selfless service into structured community upliftment.'}
          </p>
        </div>

        {/* Tribute & Biography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-14 border-b border-stone-200">
          {/* Portrait Card on Warm Archival Paper */}
          <div className="lg:col-span-4 bg-[#F2EDE4] border border-stone-200 rounded-lg p-6 text-center">
            <div className="w-48 h-56 mx-auto mb-5 bg-[#FAF8F4] border border-stone-200 rounded-md overflow-hidden flex items-center justify-center p-2">
              <ArchivalImage
                src="/assets/gallery/bhau_portrait.jpg"
                alt={lang === 'mr' ? 'श्रद्धेय शिवाजीराव रामचंद्र घोमण (“भाऊ”)' : 'Shraddhey Shivajirao Ramchandra Ghoman ("Bhau")'}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <h3 className="font-editorial text-xl font-semibold text-stone-900">
              {lang === 'mr' ? 'श्रद्धेय शिवाजीराव रामचंद्र घोमण' : 'Shraddhey Shivajirao Ramchandra Ghoman'}
            </h3>
            <p className="text-sm text-[#6B1D24] font-medium mt-1">
              {lang === 'mr' ? '(“भाऊ”) — आमची प्रेरणा' : '(“Bhau”) — Our Guiding Inspiration'}
            </p>
            <p className="font-editorial italic text-sm text-stone-700 mt-4 pt-4 border-t border-stone-300 leading-relaxed">
              {TRUST_INFO.gurudakshinaQuote[lang]}
            </p>
          </div>

          {/* Life Milestones */}
          <div className="lg:col-span-8 space-y-6">
            <div className="prose-stone max-w-2xl">
              <p className="text-base text-stone-700 leading-relaxed first-letter:text-4xl first-letter:font-editorial first-letter:font-semibold first-letter:text-[#6B1D24] first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                {lang === 'mr'
                  ? 'भाऊंचे बालपण वानवडी येथे आजोळी गेले. तेथील तांबोळकर मठातील शाखेतून त्यांच्या समाजकार्याचा पाया रचला गेला. श्रीधर तांबोळकर, श्रीनिवास डोळे, नारायणराव फुले व नाना कचरे या बालपणीच्या मित्रांसोबत संपूर्ण आयुष्य त्यांनी मदतीचा हात देत समाजासाठी काम केले.'
                  : 'Raised in Wanawadi at his maternal grandfather’s home, Bhau’s life of service began early alongside lifelong friends who stood together in community welfare. Balancing family duties with unwavering public service, he mentored generations in civic discipline, labor solidarity, and devotional service.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {BHAU_MILESTONES.map((item) => (
                <div key={item.title.en} className="bg-white border border-stone-200 rounded-lg p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B1D24] mb-2 tabular-nums">
                    {item.stat[lang]}
                  </p>
                  <h4 className="font-editorial text-lg font-semibold text-stone-900 mb-2">
                    {item.title[lang]}
                  </h4>
                  <p className="text-sm text-stone-600 leading-relaxed">{item.desc[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Institutional Legal & Governance Transparency Ledger */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <h3 className="font-editorial text-2xl font-semibold text-stone-900 mb-2">
              {lang === 'mr' ? 'संस्थेची नोंदणी व कायदेशीर माहिती' : 'Legal Registration & Tax-Exempt Transparency'}
            </h3>
            <p className="text-sm text-stone-600 mb-6">
              {lang === 'mr'
                ? 'सर्व देणग्या व उपक्रम वैधानिक विश्वस्त नोंदणी व आयकर अधिनियम ८०G व १२A अंतर्गत पारदर्शकपणे चालवले जातात.'
                : 'Registered under the Bombay Public Charitable Trust Act 1950 and certified for Income Tax exemptions under Sections 80G and 12A.'}
            </p>

            <dl className="divide-y divide-stone-200 border-t border-b border-stone-200 bg-white rounded-lg px-5">
              {LEGAL_RECORDS.map((row) => (
                <div key={row.label.en} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 text-sm">
                  <dt className="sm:col-span-4 font-medium text-stone-600">{row.label[lang]}</dt>
                  <dd className="sm:col-span-8 text-stone-900 font-medium tabular-nums">{row.value[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Partner Organizations & Operating Areas */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F2EDE4] border border-stone-200 rounded-lg p-6">
              <h3 className="font-editorial text-xl font-semibold text-stone-900 mb-2">
                {lang === 'mr' ? 'सहयोगी संस्था' : 'Partner Institutions'}
              </h3>
              <p className="text-sm text-stone-600 mb-4">
                {lang === 'mr'
                  ? 'वैद्यकीय, कौशल्य विकास व पर्यावरणपूरक उपक्रमांसाठी आघाडीच्या संस्थांसोबत सक्रिय सहकार्य.'
                  : 'Collaborative grassroots delivery alongside esteemed medical and civic partners in Pune.'}
              </p>
              <ul className="divide-y divide-stone-300/70 border-t border-stone-300/70">
                {PARTNER_ORGS.map((org, idx) => (
                  <li key={org.en} className="py-3 flex items-center justify-between gap-4 text-sm">
                    <span className="font-medium text-stone-900">{org[lang]}</span>
                    <span className="font-mono text-xs text-stone-500 tabular-nums">0{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-stone-200 rounded-lg p-6">
              <h4 className="font-editorial text-lg font-semibold text-stone-900 mb-2">
                {lang === 'mr' ? 'मुख्य कार्यक्षेत्र व वस्त्या' : 'Active Neighborhoods Served'}
              </h4>
              <p className="text-sm text-stone-600 leading-relaxed">
                {lang === 'mr'
                  ? 'कोंढवा बुद्रुक · अंतुलेनगर (कुष्ठरुग्ण पुनर्वसन वस्ती) · येवलेवाडी · हनुमान नगर · मिनू मेहता नगर · पाटील वस्ती · आंबेडकर नगर, पुणे.'
                  : 'Kondhwa Budruk · Antulenagar (Leprosy Rehabilitation Settlement) · Yewalewadi · Hanuman Nagar · Meenoo Mehta Nagar · Patil Vasti · Ambedkar Nagar, Pune.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
