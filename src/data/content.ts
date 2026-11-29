export type Lang = 'mr' | 'en';

export interface LocalizedText {
  mr: string;
  en: string;
}

export const TRUST_INFO = {
  shortName: {
    mr: 'घोमण प्रतिष्ठान',
    en: 'Ghoman Pratishthan',
  },
  fullName: {
    mr: 'श्रद्धेय शिवाजीराव रामचंद्र घोमण प्रतिष्ठान, पुणे',
    en: 'Shraddhey Shivajirao Ramchandra Ghoman Pratishthan, Pune',
  },
  motto: {
    mr: 'सेवा • संस्कार • स्वावलंबन',
    en: 'Seva • Sanskar • Self-Reliance',
  },
  tagline: {
    mr: 'समाजाच्या सर्वांगीण विकासासाठी अखंड कार्यरत',
    en: 'Committed to the holistic upliftment of underprivileged communities, women, and children',
  },
  dedicationQuote: {
    mr: 'अखंड आयुष्य समाजसेवेसाठी वाहून घेणाऱ्या कर्मयोगी श्रद्धेय भाऊंना आणि समाजातील प्रत्येक वंचित, गरजू बंधू-भगिनींच्या सन्मानपूर्वक स्वावलंबनाच्या स्वप्नाला समर्पित.',
    en: 'Dedicated to Karmayogi Shraddhey Bhau, who devoted his entire life to social service, and to the dream of dignified self-reliance for every underprivileged brother and sister.',
  },
  gurudakshinaQuote: {
    mr: '“भाऊंनी जो सेवेचा वसा घेतला, तो पुढे नेणे हीच खरी गुरुदक्षिणा.”',
    en: '“Carrying forward the vow of selfless service undertaken by Bhau is the truest Gurudakshina.”',
  },
  address: {
    mr: 'सर्व्हे नं. ३७, हिस्सा क्र. २/४/अ/१८, फ्लॅट क्र. ३, पहिला मजला, स्वाती बिल्डिंग, सिल्व्हर स्टार हॉल समोर, कोंढवा बुद्रुक, पुणे — ४११०४८',
    en: 'Survey No. 37, Hissa No. 2/4/A/18, Flat No. 3, 1st Floor, Swati Building, Opp. Silver Star Hall, Kondhwa Budruk, Pune — 411048',
  },
  email: 'ghoman.pratishthan@gmail.com',
  regNo: 'E/9344',
  regDate: '18/01/2024',
  foundedDate: '29/11/2022',
  darpanId: 'MH/2024/0410146',
  darpanDate: '15/02/2024',
  pan: 'ABITS7624M',
  sec80G: 'Form 10AC (30/07/2025)',
  sec12A: 'Form 12A (28/04/2025)',
  upiId: 'ghoman.pratishthan@sbi',
  prospectusUrl: '/assets/aistudio/Ghoman_Pratishthan_Pustika_18pages_507ae028.pdf',
};

export const LEGAL_RECORDS: Array<{ label: LocalizedText; value: LocalizedText }> = [
  {
    label: { mr: 'संस्थेचे नाव', en: 'Registered Name' },
    value: TRUST_INFO.fullName,
  },
  {
    label: { mr: 'संस्थेची स्थापना', en: 'Established' },
    value: { mr: '२९/११/२०२२ (पुणे)', en: '29 Nov 2022 (Pune, Maharashtra)' },
  },
  {
    label: { mr: 'नोंदणी कायदा व क्रमांक', en: 'Trust Act & Reg. No.' },
    value: {
      mr: 'मुंबई पब्लिक चॅरिटेबल ट्रस्ट कायदा १९५० • E/९३४४ (१८/०१/२०२४)',
      en: 'Bombay Public Charitable Trust Act 1950 · Reg. No. E/9344 (18 Jan 2024)',
    },
  },
  {
    label: { mr: 'नीती आयोग दर्पण आयडी', en: 'NITI Aayog NGO Darpan ID' },
    value: { mr: 'MH/२०२४/०४१०१४६ (१५/०२/२०२४)', en: 'MH/2024/0410146 (15 Feb 2024)' },
  },
  {
    label: { mr: 'आयकर सवलत (८०G व १२A)', en: 'Income Tax Exemptions' },
    value: {
      mr: '८०G (फॉर्म १०AC, ३०/०७/२०२५) • १२A (फॉर्म १२A, २८/०४/२०२५)',
      en: '80G (Form 10AC, 30 Jul 2025) · 12A (Form 12A, 28 Apr 2025)',
    },
  },
  {
    label: { mr: 'पॅन क्रमांक (PAN)', en: 'PAN Number' },
    value: { mr: 'ABITS7624M', en: 'ABITS7624M' },
  },
  {
    label: { mr: 'विश्वस्त (ट्रस्टी)', en: 'Board of Trustees' },
    value: {
      mr: 'श्री. अविनाश शिवाजीराव घोमण · श्री. विवेक शिवाजीराव घोमण · श्री. अभिजीत शिवाजीराव घोमण',
      en: 'Shri. Avinash Shivajirao Ghoman · Shri. Vivek Shivajirao Ghoman · Shri. Abhijit Shivajirao Ghoman',
    },
  },
];

export const PARTNER_ORGS: LocalizedText[] = [
  { mr: 'सुराज्य सर्वांगीण विकास प्रकल्प', en: 'Surajya Sarvangin Vikas Prakalp' },
  { mr: 'पूर्णम इकोव्हिजन फाउंडेशन', en: 'Poornam Ecovision Foundation' },
  { mr: 'स्पार्क (SPARK)', en: 'SPARK' },
  { mr: 'बाळासाहेब देवरस पॉलिक्लिनिक', en: 'Balasaheb Deoras Polyclinic' },
  { mr: 'एच. व्ही. देसाई आय हॉस्पिटल', en: 'H. V. Desai Eye Hospital' },
];

export const HERO_METRICS = [
  {
    value: '1,110',
    label: { mr: 'आरोग्य व नेत्रशिबिरांतील लाभार्थी (९ शिबिरे)', en: 'Medical & Eye Camp Beneficiaries (9 Camps)' },
  },
  {
    value: '125',
    label: { mr: 'प्रशिक्षित व प्रमाणित महिला (१००% पूर्णता)', en: 'Women Tailors Certified (100% Completion)' },
  },
  {
    value: '96',
    label: { mr: 'महिला बचत गट सदस्या (८ सक्रिय गट)', en: 'Active SHG Women Members (8 Bachat Gats)' },
  },
  {
    value: '48',
    label: { mr: 'क्रीडांगण बालविकास विद्यार्थी (३० मुली · १८ मुले)', en: 'Kreedangan Youth Enrolled (30 Girls · 18 Boys)' },
  },
];

export const BHAU_MILESTONES = [
  {
    stat: { mr: '६ वर्षे', en: '6 Years' },
    title: { mr: 'महादजी शिंदे नगर कार्यवाह', en: 'Mahadaji Shinde Nagar Karyavah' },
    desc: {
      mr: 'वानवडीतील बालपणापासून संघ कार्यात सक्रिय; हिवाळी शिबिरे व भोजन व्यवस्थापनाची जबाबदारी अत्यंत सक्षमतेने सांभाळली.',
      en: 'Shaped in Wanawadi from childhood; led organizational logistics, winter camps, and community kitchen management with discipline.',
    },
  },
  {
    stat: { mr: 'महाराष्ट्र स्तर', en: 'Statewide' },
    title: { mr: 'कर्मचारी संघटन व ग्राहक पंचायत', en: 'Labor Welfare & Consumer Advocacy' },
    desc: {
      mr: 'भारतीय मजदूर संघाशी संलग्न शासकीय-निमशासकीय कर्मचारी संघटनेचे प्रदेश अध्यक्ष आणि सेवानिवृत्तीनंतर पुणे ग्राहक पंचायतीत भरीव कार्य.',
      en: 'Served as State President of the BMS-affiliated employee union across Maharashtra, and worked alongside Bindumadhav Joshi in Grahak Panchayat, Pune.',
    },
  },
  {
    stat: { mr: 'पंढरपूर वारी', en: 'Pandharpur Wari' },
    title: { mr: 'वारकरी संप्रदाय व भक्तीचा प्रवाह', en: 'Warkari Devotion & Palkhi Seva' },
    desc: {
      mr: 'जगद्गुरू संत तुकाराम महाराज पालखी रथामध्ये वारकऱ्यांच्या दिंडीसोबत पायी पंढरपूर वाऱ्या करून अखंड समाजसेवेचा आदर्श ठेवला.',
      en: 'Walked the annual Pandharpur Wari with Sant Tukaram Maharaj Palkhi Dindi, embodying humility and lifelong community service.',
    },
  },
];

export interface InitiativeItem {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageCaption: LocalizedText;
  metrics: Array<{ value: string; label: LocalizedText }>;
  highlights: LocalizedText[];
}

export const INITIATIVES: InitiativeItem[] = [
  {
    id: 'kreedangan',
    index: '01',
    title: { mr: 'क्रीडांगण', en: 'Kreedangan' },
    subtitle: { mr: 'बालविकास व युवा संस्कार उपक्रम', en: 'Child Development & Youth Value Education' },
    summary: {
      mr: '८ ते १५ वयोगटातील ४८ बालकांच्या (३० मुली, १८ मुले) शारीरिक तंदुरुस्ती, बौद्धिक प्रगती आणि नैतिक मूल्यांच्या संवर्धनासाठी दररोज १.३० तासांचा नियमित उपक्रम.',
      en: 'A daily 90-minute holistic program for 48 children (30 girls, 18 boys aged 8–15) nurturing physical fitness, intellectual clarity, civic sense, and ethical character.',
    },
    image: '/assets/gallery/kreedangan_meditation.jpg',
    imageCaption: {
      mr: 'क्रीडांगणातील दैनंदिन ध्यानधारणा व एकाग्रता सत्र',
      en: 'Daily meditation and mindfulness session at Kreedangan',
    },
    metrics: [
      { value: '48', label: { mr: 'सक्रिय विद्यार्थी', en: 'Active Children' } },
      { value: '30 / 18', label: { mr: 'मुली / मुले', en: 'Girls / Boys' } },
      { value: '90 min', label: { mr: 'दररोज नियमित वर्ग', en: 'Daily Session' } },
    ],
    highlights: [
      {
        mr: 'सृजन — बालसंस्कार वर्ग: शिशु-बाल वयातील मुला-मुलींसाठी कविता, गोष्टी, प्रार्थना व व्यावहारिक ज्ञानाचे धडे.',
        en: 'Srijan — Bal Sanskar Class: Storytelling, poetry, prayer, and foundational life skills for young children.',
      },
      {
        mr: 'अभ्यासिका: पायाभूत साक्षरता तसेच इंग्रजी व गणित विषयांचा न्यूनगंड दूर करण्यासाठी विशेष मार्गदर्शन व अभ्यास वर्ग.',
        en: 'Abhyasika Study Center: Foundational literacy and remedial coaching to remove fear of English and Mathematics.',
      },
      {
        mr: 'स्वच्छता, गावासाठी श्रमदान, वाहतुकीचे नियम व मोठ्यांचा आदर या मूल्यांची प्रत्यक्ष कृतीतून रुजवण.',
        en: 'Practical civic values including neighborhood cleanliness, community Shramdaan, traffic discipline, and empathy.',
      },
    ],
  },
  {
    id: 'sevarth',
    index: '02',
    title: { mr: 'सेवार्थ रुग्णालय', en: 'Sevarth Rugnalaya' },
    subtitle: { mr: 'मोफत सार्वजनिक आरोग्य व नेत्रतपासणी सेवा', en: 'Free Public Healthcare & Vision Care Camps' },
    summary: {
      mr: 'बाळासाहेब देवरस पॉलिक्लिनिक व एच. व्ही. देसाई आय हॉस्पिटलच्या १२ तज्ज्ञांच्या सहकार्याने दर पंधरवड्याला अंतुलेनगर, येवलेवाडी, कोंढवा बु., हनुमान नगर येथे मोफत आरोग्य व नेत्रशिबिरे.',
      en: 'Bi-weekly free multi-specialty health, eye, dental, and dermatology camps in underserved settlements in partnership with Balasaheb Deoras Polyclinic and H.V. Desai Eye Hospital.',
    },
    image: '/assets/gallery/sevarth_camp_checkup.jpg',
    imageCaption: {
      mr: 'सेवार्थ दवाखान्यातील मोफत आरोग्य तपासणी व समुपदेशन शिबिर',
      en: 'Free diagnostic checkup and doctor consultation at Sevarth Clinic',
    },
    metrics: [
      { value: '1,110', label: { mr: 'एकूण लाभार्थी', en: 'Total Beneficiaries' } },
      { value: '9', label: { mr: 'संपन्न शिबिरे', en: 'Camps Conducted' } },
      { value: '12', label: { mr: 'तज्ज्ञ डॉक्टर्स पथक', en: 'Specialist Doctors' } },
    ],
    highlights: [
      {
        mr: 'दृष्टीदोष व अपवर्तन चाचणी (Refraction), मोतीबिंदू (Cataract), काचबिंदू (Glaucoma) व डोळ्यांतील वाढलेल्या दाबाचे प्राथमिक निदान.',
        en: 'Comprehensive vision screening including refraction, Cataract, Glaucoma, and Ocular Hypertension detection.',
      },
      {
        mr: 'बाल नेत्रतपासणी: शालेय मुलांमध्ये आढळणारा ‘आळशी डोळा’ (Amblyopia) आणि लहान वयातील चष्म्याचा नंबर वेळेत ओळखणे.',
        en: 'Pediatric screening to detect childhood Amblyopia (lazy eye) and early refractive errors in school students.',
      },
      {
        mr: 'गरजू रुग्णांसाठी एच. व्ही. देसाई हॉस्पिटलमधून मोफत मोतीबिंदू शस्त्रक्रिया व संदर्भ सेवा.',
        en: 'End-to-end surgical referrals providing 100% free cataract surgeries at H. V. Desai Eye Hospital.',
      },
    ],
  },
  {
    id: 'shivan',
    index: '03',
    title: { mr: 'महिला शिवण प्रशिक्षण वर्ग', en: 'Mahila Shivan Prashikshan' },
    subtitle: { mr: 'व्यावसायिक कौशल्य विकास व प्रमाणपत्र अभ्यासक्रम', en: 'Free Certified Vocational Tailoring Training' },
    summary: {
      mr: 'मिनू मेहता नगर, अंतुलेनगर व पाटील वस्ती येथे ५ बॅचेसद्वारे १२५ गरजू महिला व तरुणींना आधुनिक शिलाई, कटिंग व पॅटर्न ड्राफ्टिंगचे मोफत प्रशिक्षण व प्रमाणपत्र वितरण.',
      en: 'Five intensive vocational batches across Meenoo Mehta Nagar, Antulenagar, and Patil Vasti certifying 125 women with 100% curriculum completion.',
    },
    image: '/assets/gallery/tailoring_convocation_group.jpg',
    imageCaption: {
      mr: '१२ जानेवारी २०२५ रोजी १२५ महिलांना प्रमाणपत्र व शिलाई यंत्र वाटप सोहळा',
      en: 'Convocation ceremony on 12 Jan 2025 certifying 125 women and distributing sewing machines',
    },
    metrics: [
      { value: '125', label: { mr: 'प्रमाणित महिला', en: 'Certified Women' } },
      { value: '5', label: { mr: 'प्रशिक्षण बॅचेस', en: 'Training Batches' } },
      { value: '100%', label: { mr: 'अभ्यासक्रम पूर्णता', en: 'Completion Rate' } },
    ],
    highlights: [
      {
        mr: 'यंत्र हाताळणी व देखभाल: सुरक्षित संचालन, पेडल ताळमेळ, ऑइलिंग/सर्व्हिसिंग व प्राथमिक बिघाड दुरुस्ती.',
        en: 'Machine Handling & Care: Safe operation, pedal coordination, daily servicing, and basic repair.',
      },
      {
        mr: 'मापे घेणे व अचूक कटिंग: कापडाची निवड, कागदी पॅटर्न (Drafting) तयार करणे व काटकसरीने कटिंग.',
        en: 'Precision Drafting & Cutting: Accurate body measurements, paper pattern drafting, and zero-waste cutting.',
      },
      {
        mr: 'विविध कपड्यांची शिलाई व फिनिशिंग: ब्लाउज, पारंपरिक पोशाख, हेमिंग, काज-बटण व बाजारपेठ दर्जाची तपासणी.',
        en: 'Apparel Stitching & QC: Everyday wear, tailored blouses, traditional attire, hemming, and market-grade finishing.',
      },
    ],
  },
  {
    id: 'swadhar',
    index: '04',
    title: { mr: 'स्वाधार महिला रोजगार', en: 'Swadhar Mahila Rojgar' },
    subtitle: { mr: 'सूक्ष्म उद्योजकता, दर निश्चिती व बाजारपेठ जोडणी', en: 'Micro-Enterprise & Market Linkage Platform' },
    summary: {
      mr: 'प्रशिक्षित महिलांना केवळ कौशल्यापुरते मर्यादित न ठेवता स्वतःचा घरगुती बुटीक व्यवसाय उभारण्यासाठी कॉस्टिंग, घाऊक कच्चा माल खरेदी व बाहेरील ऑर्डर्सची जोडणी.',
      en: 'Bridging vocational training to real household income via home boutique setup guidance, costing/pricing workshops, wholesale sourcing, and external order linkages.',
    },
    image: '/assets/gallery/swadhar_bag_making_shg.jpg',
    imageCaption: {
      mr: 'स्वाधार अंतर्गत कापडी पिशव्या निर्मिती व स्वयंरोजगार उपक्रम',
      en: 'Women artisans showcasing hand-stitched cloth bags for market orders under Swadhar',
    },
    metrics: [
      { value: '125', label: { mr: 'उद्योजकतेसाठी सज्ज', en: 'Work-Ready Artisans' } },
      { value: '100%', label: { mr: 'प्रात्यक्षिक आधारित', en: 'Practice-Led' } },
      { value: 'B2B', label: { mr: 'बाजारपेठ व ऑर्डर्स', en: 'Market Linkage' } },
    ],
    highlights: [
      {
        mr: 'स्वतंत्र व्यवसाय मार्गदर्शन: घरगुती बुटीक किंवा टेलरिंग केंद्र सुरू करणे व ग्राहकांकडून थेट ऑर्डर्स मिळवणे.',
        en: 'Independent Enterprise: Step-by-step guidance to launch home boutiques and secure neighborhood tailoring orders.',
      },
      {
        mr: 'दर निश्चिती (Costing & Pricing) व घाऊक बाजारातून वाजवी दरात कच्चा माल मिळवण्याचे तंत्र.',
        en: 'Costing & Pricing Mastery: Fair labor pricing and sourcing raw fabric at wholesale rates.',
      },
      {
        mr: 'शासकीय योजनांची माहिती कार्यशाळा: पोस्टल बचत योजना, सरकारी व्यवसाय कर्ज योजना व कौटुंबिक आर्थिक नियोजन.',
        en: 'Government Scheme Workshops: Awareness on Postal savings, government micro-business loans, and family budgeting.',
      },
    ],
  },
  {
    id: 'bachatgat',
    index: '05',
    title: { mr: 'महिला बचत गट उपक्रम', en: 'Mahila Bachat Gat (SHGs)' },
    subtitle: { mr: 'आर्थिक साक्षरता व सूक्ष्म वित्त सहाय्य', en: 'Financial Literacy & Mutual Micro-Finance' },
    summary: {
      mr: 'अंतुलेनगर, हनुमान नगर व आंबेडकर नगरमध्ये प्रतिष्ठानच्या पुढाकाराने स्थापन झालेले ८ महिला बचत गट (९६ सदस्य); दर महिन्याच्या १० तारखेला नियमित बैठक व सुलभ अंतर्गत कर्जपुरवठा.',
      en: 'Eight active Women Self-Help Groups uniting 96 members across Antulenagar, Hanuman Nagar, and Ambedkar Nagar—meeting every 10th of the month for savings and accessible micro-credit.',
    },
    image: '/assets/gallery/financial_literacy_session.jpg',
    imageCaption: {
      mr: 'महिला बचत गटातील आर्थिक साक्षरता व संवाद सत्र',
      en: 'Financial literacy and leadership dialogue with Bachat Gat members',
    },
    metrics: [
      { value: '8', label: { mr: 'सक्रिय बचत गट', en: 'Active SHGs' } },
      { value: '96', label: { mr: 'महिला सदस्या', en: 'Women Members' } },
      { value: '10th', label: { mr: 'मासिक नियमित बैठक', en: 'Monthly Meeting' } },
    ],
    highlights: [
      {
        mr: 'नियमित मासिक बचत, अंतर्गत गरजू कर्जवाटप आणि परस्पर सहकार्यामुळे महिलांची आर्थिक स्थिती मजबूत होते.',
        en: 'Regular monthly savings and zero-hassle internal micro-loans strengthen household financial resilience.',
      },
      {
        mr: 'कुटुंबातील आर्थिक व महत्त्वाच्या निर्णयांमध्ये महिलांचे स्थान बळकट करणे व सामूहिक संवादातून समस्यांचे निवारण.',
        en: 'Elevating women’s voice in family financial decisions through collective problem-solving.',
      },
      {
        mr: 'आरोग्य-स्वच्छता, नागरी हक्क आणि सांस्कृतिक उत्सवांच्या माध्यमातून परिसरात सामाजिक ऐक्य व सुरक्षितता.',
        en: 'Combining cultural gatherings with civic rights, hygiene, and leadership sessions for neighborhood solidarity.',
      },
    ],
  },
];

export const KREEDANGAN_TIMETABLE = [
  {
    duration: { mr: '३० मिनिटे', en: '30 Mins' },
    activity: { mr: 'मैदानी खेळ व कसरती', en: 'Outdoor Sports & Physical Drills' },
    purpose: {
      mr: 'पारंपरिक मैदानी खेळ, धावणे, सांघिक क्रीडा प्रकार; शारीरिक सामर्थ्य, चपळता व खेळाडू वृत्ती वाढीस लागते.',
      en: 'Traditional Indian ground games, running, and team drills to build stamina, agility, and sportsmanship.',
    },
  },
  {
    duration: { mr: '२० मिनिटे', en: '20 Mins' },
    activity: { mr: 'गटचर्चा व संवाद', en: 'Group Discussion & Dialogue' },
    purpose: {
      mr: 'चालू घडामोडी, नागरिकशास्त्र, पर्यावरण संवर्धन, स्वच्छता व सामाजिक शिष्टाचार यांवर खुली चर्चा; वक्तृत्व कला विकसित होते.',
      en: 'Open dialogues on current affairs, civics, environment, hygiene, and public speaking confidence.',
    },
  },
  {
    duration: { mr: '१५ मिनिटे', en: '15 Mins' },
    activity: { mr: 'ध्यानधारणा व मनःशांती', en: 'Meditation & Mindfulness' },
    purpose: {
      mr: 'श्वसन तंत्र, एकाग्रतेचे व्यायाम; अभ्यासातील एकाग्रता सुधारते आणि मोबाईल/स्क्रीनचा ताण कमी होतो.',
      en: 'Breathing practices and stillness exercises that improve academic focus and reduce screen fatigue.',
    },
  },
  {
    duration: { mr: '१५ मिनिटे', en: '15 Mins' },
    activity: { mr: 'संस्कारक्षम गोष्टींचे वाचन व कथाकथन', en: 'Value-Based Storytelling' },
    purpose: {
      mr: 'ऐतिहासिक प्रसंग, महापुरुषांचे विचार, विज्ञान कथा व बोधकथा; राष्ट्रप्रेम, प्रामाणिकपणा व सहकार्याची रुजवण.',
      en: 'Historical inspiring episodes, biographies, science tales, and parables fostering honesty and teamwork.',
    },
  },
  {
    duration: { mr: '१० मिनिटे', en: '10 Mins' },
    activity: { mr: 'सामुदायिक प्रार्थना व कृतज्ञता', en: 'Community Prayer & Gratitude' },
    purpose: {
      mr: 'देशभक्तीपर आणि संस्कारक्षम प्रार्थनांचे सामूहिक गायन; संघभावना, नम्रता आणि आंतरिक ऊर्जा निर्माण होते.',
      en: 'Collective patriotic and gratitude chanting cultivating humility, unity, and inner strength.',
    },
  },
];

export const HEALTH_CAMPS_TABLE = [
  { date: '16/06/2024', location: { mr: 'अंतुलेनगर (आरोग्य)', en: 'Antulenagar (General Health)' }, men: 54, women: 43, children: 34, total: 131 },
  { date: '29/09/2025', location: { mr: 'अंतुलेनगर (नेत्रतपासणी)', en: 'Antulenagar (Eye Checkup)' }, men: 80, women: 74, children: 42, total: 196 },
  { date: '03/10/2024', location: { mr: 'हनुमान नगर (आरोग्य)', en: 'Hanuman Nagar (General Health)' }, men: 63, women: 47, children: 22, total: 132 },
  { date: '03/11/2025', location: { mr: 'हनुमान नगर (नेत्रतपासणी)', en: 'Hanuman Nagar (Eye Checkup)' }, men: 73, women: 37, children: 32, total: 142 },
  { date: '05/04/2026', location: { mr: 'येवलेवाडी (नेत्रतपासणी)', en: 'Yewalewadi (Eye Checkup)' }, men: 53, women: 43, children: 19, total: 115 },
  { date: '03/05/2026', location: { mr: 'येवलेवाडी (आरोग्य)', en: 'Yewalewadi (General Health)' }, men: 41, women: 39, children: 34, total: 114 },
  { date: '05/04/2026', location: { mr: 'कोंढवा बु. (आरोग्य)', en: 'Kondhwa Bk. (General Health)' }, men: null, women: null, children: 72, total: 72 },
  { date: '19/05/2026', location: { mr: 'कोंढवा बु. (नेत्रतपासणी)', en: 'Kondhwa Bk. (Eye Checkup)' }, men: null, women: null, children: 139, total: 139 },
  { date: '21/05/2026', location: { mr: 'पाटील वस्ती (नेत्रतपासणी)', en: 'Patil Vasti (Eye Checkup)' }, men: null, women: null, children: 69, total: 69 },
];

export const SHIVAN_BATCHES_TABLE = [
  { period: '02/03/2024 – 30/06/2024', location: { mr: 'मिनू मेहता नगर (बेसिक)', en: 'Meenoo Mehta Nagar (Basic)' }, count: 23 },
  { period: '01/06/2024 – 30/09/2024', location: { mr: 'मिनू मेहता नगर (ऍडव्हान्स)', en: 'Meenoo Mehta Nagar (Advanced)' }, count: 28 },
  { period: '01/02/2024 – 30/05/2024', location: { mr: 'अंतुलेनगर (बेसिक)', en: 'Antulenagar (Basic)' }, count: 25 },
  { period: '01/06/2024 – 30/09/2024', location: { mr: 'अंतुलेनगर (ऍडव्हान्स)', en: 'Antulenagar (Advanced)' }, count: 21 },
  { period: '02/09/2024 – 30/12/2024', location: { mr: 'पाटील वस्ती (बेसिक)', en: 'Patil Vasti (Basic)' }, count: 28 },
];

export const BACHAT_GAT_TABLE = [
  { id: 1, name: { mr: 'स्वामिनी महिला बचत गट', en: 'Swamini Mahila Bachat Gat' }, area: { mr: 'अंतुलेनगर', en: 'Antulenagar' }, members: 12 },
  { id: 2, name: { mr: 'स्वावलंबी महिला बचत गट', en: 'Swavalambi Mahila Bachat Gat' }, area: { mr: 'अंतुलेनगर', en: 'Antulenagar' }, members: 12 },
  { id: 3, name: { mr: 'सखी महिला बचत गट', en: 'Sakhi Mahila Bachat Gat' }, area: { mr: 'अंतुलेनगर', en: 'Antulenagar' }, members: 12 },
  { id: 4, name: { mr: 'भूमी महिला बचत गट', en: 'Bhumi Mahila Bachat Gat' }, area: { mr: 'हनुमान नगर', en: 'Hanuman Nagar' }, members: 12 },
  { id: 5, name: { mr: 'संस्कृती महिला बचत गट', en: 'Sanskruti Mahila Bachat Gat' }, area: { mr: 'अंतुलेनगर', en: 'Antulenagar' }, members: 12 },
  { id: 6, name: { mr: 'रमाबाई महिला बचत गट', en: 'Ramabai Mahila Bachat Gat' }, area: { mr: 'आंबेडकर नगर', en: 'Ambedkar Nagar' }, members: 12 },
  { id: 7, name: { mr: 'एकता महिला बचत गट', en: 'Ekta Mahila Bachat Gat' }, area: { mr: 'अंतुलेनगर', en: 'Antulenagar' }, members: 12 },
  { id: 8, name: { mr: 'जिजामाता महिला बचत गट', en: 'Jijamata Mahila Bachat Gat' }, area: { mr: 'हनुमान नगर', en: 'Hanuman Nagar' }, members: 12 },
];

export const IMPACT_STORIES = [
  {
    id: 'sevarth-antulenagar',
    kicker: { mr: 'आरोग्य सेवा • अंतुलेनगर वस्ती', en: 'Public Healthcare · Antulenagar Settlement' },
    title: {
      mr: 'कुष्ठरुग्ण वस्तीत ‘सेवार्थ रुग्णालय’ — उपेक्षित वस्तीला सन्मानपूर्वक आरोग्यसेवा',
      en: 'Bringing Dignified Healthcare to Antulenagar’s Leprosy Rehabilitation Settlement',
    },
    excerpt: {
      mr: '१९७०–७२ दरम्यान वसलेल्या अंतुलेनगर वस्तीत आज तिसरी पिढी नांदत आहे. सामाजिक पूर्वग्रहामुळे या वस्तीत एकही खाजगी क्लिनिक सुरू झाले नव्हते. १५ जून २०२४ रोजी बाळासाहेब देवरस पॉलिक्लिनिक व घोमण प्रतिष्ठानने संयुक्तपणे ‘सेवार्थ दवाखाना’ सुरू करून वस्तीतच मोफत वैद्यकीय उपचार व औषधे उपलब्ध करून दिली.',
      en: 'Established in 1970–72, Antulenagar is now home to the third generation of leprosy-affected families who long faced social stigma and lacked local clinics. On 15 June 2024, Ghoman Pratishthan and Balasaheb Deoras Polyclinic launched Sevarth Davakhana inside the settlement, providing free consultations, medicines, and bi-weekly camps.',
    },
    outcome: {
      mr: 'दै. तरुण भारत (१० जुलै २०२४) मध्ये विशेष लेख प्रसिद्ध; १,११०+ ग्रामस्थांची तपासणी.',
      en: 'Featured in Dainik Tarun Bharat (10 July 2024); over 1,110 residents screened across 9 camps.',
    },
    image: '/assets/gallery/tarun_bharat_press_clipping.jpg',
  },
  {
    id: 'vision-restored',
    kicker: { mr: 'दृष्टी संवर्धन • एच. व्ही. देसाई हॉस्पिटल', en: 'Vision Restoration · H. V. Desai Hospital' },
    title: {
      mr: 'मोफत मोतीबिंदू शस्त्रक्रिया व बाल नेत्रतपासणीतून स्पष्ट दृष्टीचा प्रकाश',
      en: 'Restoring Sight Through Free Cataract Surgeries & Early Pediatric Eye Care',
    },
    excerpt: {
      mr: 'ज्या ज्येष्ठ नागरिकांना आर्थिक अडचणीमुळे मोतीबिंदूची शस्त्रक्रिया शक्य नव्हती, अशा अनेक रुग्णांची वस्तीतच तपासणी करून एच. व्ही. देसाई हॉस्पिटलमध्ये पूर्णपणे मोफत शस्त्रक्रिया यशस्वीरीत्या करण्यात आल्या. तसेच शालेय मुलांमधील ‘आळशी डोळा’ (Amblyopia) वेळेत शोधण्यात आला.',
      en: 'Senior citizens unable to afford eye procedures were screened locally and guided to H. V. Desai Eye Hospital for completely free cataract surgeries, while school children received early detection for Amblyopia and vision correction.',
    },
    outcome: {
      mr: '१२ तज्ज्ञ डॉक्टरांचे पथक; ज्येष्ठ नागरिक व शालेय विद्यार्थ्यांना नवीन दृष्टी.',
      en: '12-specialist medical team delivering free surgical referrals and clear sight to elders and students.',
    },
    image: '/assets/gallery/cataract_surgery_beneficiaries.jpg',
  },
  {
    id: 'women-livelihood',
    kicker: { mr: 'सक्षम स्त्री, सक्षम कुटुंब • स्वाधार रोजगार', en: 'Empowered Women · Swadhar Livelihood' },
    title: {
      mr: 'परावलंबित्वाकडून आर्थिक स्वावलंबनाकडे — १२५ महिला उद्योजिकांचा प्रवास',
      en: 'From Dependence to Enterprise: 125 Women Tailors Claim Economic Independence',
    },
    excerpt: {
      mr: '३ महिन्यांच्या सखोल शिलाई प्रशिक्षणासोबतच गरजू महिलांना नवीन शिलाई यंत्रांचे वितरण आणि ‘स्वाधार’ अंतर्गत कापडी पिशव्या व कपड्यांच्या ऑर्डर्स मिळवून देण्याची व्यवस्था केल्यामुळे अनेक गृहिणी आज घरबसल्या सन्मानपूर्वक उत्पन्न मिळवत आहेत.',
      en: 'Combining 3-month certified tailoring training with sewing machine distribution and direct Swadhar cloth-bag and garment orders has enabled 125 women across three settlements to earn steady household income from home.',
    },
    outcome: {
      mr: '१२५ प्रमाणित महिला (५ बॅचेस) आणि ८ महिला बचत गटांत ९६ सदस्या कार्यरत.',
      en: '125 certified graduates across 5 batches and 96 active women in 8 Bachat Gats.',
    },
    image: '/assets/gallery/sewing_machine_distribution.jpg',
  },
];

export const ANNUAL_AWARDS = [
  { category: { mr: 'शैक्षणिक', en: 'Educational' }, year: '2022–23', recipient: { mr: 'डॉक्टर शेखर शिखरे', en: 'Dr. Shekhar Shikhare' } },
  { category: { mr: 'शैक्षणिक', en: 'Educational' }, year: '2023–24', recipient: { mr: 'डॉक्टर अशोक भोसले (माजी शिक्षणाधिकारी, जिल्हा पुणे)', en: 'Dr. Ashok Bhosale (Former Education Officer, Pune Dist.)' } },
  { category: { mr: 'शैक्षणिक', en: 'Educational' }, year: '2024–25', recipient: { mr: 'श्री. प्रवीण मिरामुनी', en: 'Shri. Pravin Miramuni' } },
  { category: { mr: 'सांस्कृतिक', en: 'Cultural' }, year: '2022–23', recipient: { mr: 'ह.भ.प. माऊली जांभुळकर (वानवडी भजनी मंडळ)', en: 'H.B.P. Mauli Jambhulkar (Wanawadi Bhajani Mandal)' } },
  { category: { mr: 'सांस्कृतिक', en: 'Cultural' }, year: '2023–24', recipient: { mr: 'श्री. गजानन कुचेकर (वाद्य संगीत शिक्षक)', en: 'Shri. Gajanan Kuchekar (Instrumental Music Teacher)' } },
  { category: { mr: 'सांस्कृतिक', en: 'Cultural' }, year: '2024–25', recipient: { mr: 'श्रीमती आशाबाई पवार (स्वामी समर्थ सत्संग)', en: 'Smt. Ashabai Pawar (Swami Samarth Satsang)' } },
  { category: { mr: 'क्रीडा', en: 'Sports' }, year: '2022–23', recipient: { mr: 'श्री. गंगाराम चौधरी (फुटबॉल प्रशिक्षक)', en: 'Shri. Gangaram Chaudhary (Football Coach)' } },
  { category: { mr: 'क्रीडा', en: 'Sports' }, year: '2023–24', recipient: { mr: 'श्री. अनिल सावंत (गडकिल्ले संवर्धन व ट्रेकिंग)', en: 'Shri. Anil Sawant (Fort Conservation & Trekking)' } },
  { category: { mr: 'क्रीडा', en: 'Sports' }, year: '2024–25', recipient: { mr: 'डॉक्टर दीपक सिंह चौहाण (क्रीडा वैद्यकीय अधिकारी)', en: 'Dr. Deepak Singh Chauhan (Sports Medical Officer)' } },
];

export const WOMENS_DAY_HONOREES = [
  { sr: '01', name: { mr: 'सौ. रेखाबाई सुतार', en: 'Smt. Rekhabai Sutar' }, field: { mr: 'स्कूल व्हॅन चालक महिला', en: 'School Van Driver' } },
  { sr: '02', name: { mr: 'सौ. सुजाता रवींद्र जगताप', en: 'Smt. Sujata Ravindra Jagtap' }, field: { mr: 'ट्रॅफिक पोलीस — वाहतूक नियंत्रण', en: 'Traffic Police — Traffic Control' } },
  { sr: '03', name: { mr: 'सौ. स्पृहा काकंबरे', en: 'Smt. Spruha Kakambare' }, field: { mr: 'हॉस्पिटलच्या परिचारिका', en: 'Hospital Staff Nurse' } },
  { sr: '04', name: { mr: 'सौ. पूनम आंबेकर', en: 'Smt. Poonam Ambekar' }, field: { mr: 'लहान मुलांचे संगोपन', en: 'Early Childhood Caregiver' } },
  { sr: '05', name: { mr: 'सौ. नमिता मर्होत्रा', en: 'Smt. Namita Malhotra' }, field: { mr: 'शिवण प्रशिक्षक', en: 'Vocational Tailoring Instructor' } },
];

export type GalleryCategory = 'all' | 'healthcare' | 'women' | 'youth' | 'community';

export interface GalleryItem {
  id: string;
  fig: string;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: LocalizedText;
  caption: LocalizedText;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g01',
    fig: 'Fig. 01',
    src: '/assets/gallery/kreedangan_meditation.jpg',
    category: 'youth',
    title: { mr: 'क्रीडांगण ध्यानधारणा सत्र', en: 'Kreedangan Meditation Session' },
    caption: {
      mr: 'मुलांच्या एकाग्रतेसाठी व मनःशांतीसाठी दररोजचे ध्यान व श्वसन सत्र.',
      en: 'Daily mindfulness and breathing session cultivating focus among 48 youth participants.',
    },
  },
  {
    id: 'g02',
    fig: 'Fig. 02',
    src: '/assets/gallery/tailoring_convocation_group.jpg',
    category: 'women',
    title: { mr: 'महिला शिवण वर्ग दीक्षांत समारंभ', en: 'Tailoring Graduation & Machine Ceremony' },
    caption: {
      mr: '१२ जानेवारी २०२५ रोजी १२५ प्रमाणित महिलांना प्रशस्तीपत्रक व शिलाई यंत्र वितरण.',
      en: '125 women holding official completion certificates alongside newly distributed sewing machines.',
    },
  },
  {
    id: 'g03',
    fig: 'Fig. 03',
    src: '/assets/gallery/sevarth_camp_checkup.jpg',
    category: 'healthcare',
    title: { mr: 'सेवार्थ दवाखाना आरोग्य तपासणी', en: 'Sevarth Davakhana Health Camp' },
    caption: {
      mr: 'बाळासाहेब देवरस पॉलिक्लिनिकच्या सहकार्याने वस्तीतच मोफत रक्त व आरोग्य तपासणी.',
      en: 'Free blood pressure, hemoglobin, and general health screening in collaboration with Balasaheb Deoras Polyclinic.',
    },
  },
  {
    id: 'g04',
    fig: 'Fig. 04',
    src: '/assets/gallery/cataract_surgery_beneficiaries.jpg',
    category: 'healthcare',
    title: { mr: 'मोतीबिंदू शस्त्रक्रिया लाभार्थी', en: 'Free Cataract Surgery Beneficiaries' },
    caption: {
      mr: 'एच. व्ही. देसाई हॉस्पिटलमधून मोफत मोतीबिंदू शस्त्रक्रिया यशस्वीरीत्या पूर्ण झालेले रुग्ण.',
      en: 'Patients recovering after 100% free cataract surgeries facilitated at H. V. Desai Eye Hospital.',
    },
  },
  {
    id: 'g05',
    fig: 'Fig. 05',
    src: '/assets/gallery/sewing_machine_distribution.jpg',
    category: 'women',
    title: { mr: 'शिलाई यंत्र व प्रमाणपत्र वाटप', en: 'Sewing Machine Distribution' },
    caption: {
      mr: '३ महिने प्रशिक्षण पूर्ण केलेल्या गरजू भगिनींना स्वयंरोजगारासाठी शिलाई मशीन प्रदान.',
      en: 'Empowering graduates with brand-new sewing machines to launch home tailoring enterprises.',
    },
  },
  {
    id: 'g06',
    fig: 'Fig. 06',
    src: '/assets/gallery/satsang_antulenagar.jpg',
    category: 'community',
    title: { mr: 'अंतुलेनगर सामुदायिक सत्संग', en: 'Antulenagar Community Satsang' },
    caption: {
      mr: 'दादा वेदक यांच्या मार्गदर्शनाखाली ३५० महिला, पुरुष व बालकांचा एकत्रित आनंददायी सत्संग.',
      en: '350 residents gathering in Antulenagar for an uplifting community Satsang led by Shri. Dada Vedak.',
    },
  },
  {
    id: 'g07',
    fig: 'Fig. 07',
    src: '/assets/gallery/health_camp_awareness_zodge.jpg',
    category: 'healthcare',
    title: { mr: 'शिबिरापूर्वी आरोग्य संवाद', en: 'Pre-Camp Health Awareness by Dr. Zodge' },
    caption: {
      mr: 'आरोग्य तपासणी शिबिरापूर्वी ग्रामस्थांशी संवाद साधताना डॉ. नितीन झोडगे.',
      en: 'Dr. Nitin Zodge guiding community elders and women before the free eye and health checkup.',
    },
  },
  {
    id: 'g08',
    fig: 'Fig. 08',
    src: '/assets/gallery/community_dialogue_dabadgao.jpg',
    category: 'community',
    title: { mr: 'कुष्ठरुग्ण वस्तीत आत्मीय संवाद', en: 'Dialogue with Antulenagar Residents' },
    caption: {
      mr: 'डॉ. प्रवीण दबडगाव व प्रतिष्ठानच्या विश्वस्तांनी वस्तीतील ज्येष्ठ नागरिकांशी साधलेला संवाद.',
      en: 'Dr. Pravin Dabadgao and Foundation trustees engaging directly with senior residents of Antulenagar.',
    },
  },
  {
    id: 'g09',
    fig: 'Fig. 09',
    src: '/assets/gallery/shivan_certificates_antulenagar.jpg',
    category: 'women',
    title: { mr: 'अंतुलेनगर शिलाई बॅच सन्मान', en: 'Antulenagar Tailoring Batch Honors' },
    caption: {
      mr: 'स्वाधार स्वयंरोजगार केंद्रात प्रशिक्षण पूर्ण केलेल्या भगिनींचा प्रमाणपत्र देऊन सत्कार.',
      en: 'Graduates of the Antulenagar Swadhar Tailoring Center proudly displaying their certificates.',
    },
  },
  {
    id: 'g10',
    fig: 'Fig. 10',
    src: '/assets/gallery/swadhar_bag_making_shg.jpg',
    category: 'women',
    title: { mr: 'स्वाधार कापडी पिशव्या उपक्रम', en: 'Swadhar Cloth Bag Enterprise' },
    caption: {
      mr: 'प्रशिक्षित महिलांनी तयार केलेल्या कापडी पिशव्या व बाजारपेठ जोडणी उपक्रम.',
      en: 'Women artisans presenting eco-friendly stitched cloth bags produced for commercial orders.',
    },
  },
  {
    id: 'g11',
    fig: 'Fig. 11',
    src: '/assets/gallery/financial_literacy_session.jpg',
    category: 'women',
    title: { mr: 'शासकीय योजना व बचत गट कार्यशाळा', en: 'Financial Literacy & Govt Scheme Workshop' },
    caption: {
      mr: 'पोस्टल योजना, व्यवसाय कर्ज व कौटुंबिक आर्थिक नियोजनावर मार्गदर्शन सत्र.',
      en: 'Workshop educating women on postal savings, micro-business loans, and household budgeting.',
    },
  },
  {
    id: 'g12',
    fig: 'Fig. 12',
    src: '/assets/gallery/womens_day_felicitation_stage.jpg',
    category: 'community',
    title: { mr: 'जागतिक महिला दिन सन्मान सोहळा', en: 'International Women’s Day Felicitation' },
    caption: {
      mr: 'आमदार श्री. योगेश टिळेकर यांच्या उपस्थितीत विविध सेवा क्षेत्रांतील महिलांचा गौरव.',
      en: 'MLA Shri. Yogesh Tilekar addressing the Women’s Day honors celebrating traffic police, nurses, and drivers.',
    },
  },
  {
    id: 'g13',
    fig: 'Fig. 13',
    src: '/assets/gallery/womens_day_audience.jpg',
    category: 'community',
    title: { mr: 'महिला सन्मान कार्यक्रमातील उपस्थिती', en: 'Community Women in Prayer & Solidarity' },
    caption: {
      mr: 'जागतिक महिला दिनानिमित्त मोठ्या संख्येने उपस्थित राहिलेल्या परिसरातील भगिनी.',
      en: 'Neighborhood women gathered in large numbers for the International Women’s Day celebration.',
    },
  },
  {
    id: 'g14',
    fig: 'Fig. 14',
    src: '/assets/gallery/sevarth_camp_registration.jpg',
    category: 'healthcare',
    title: { mr: 'आरोग्य शिबिर नोंदणी व हिमोग्राम तपासणी', en: 'Camp Registration & Hemogram Screening' },
    caption: {
      mr: 'वंचित घटकांतील महिला व ज्येष्ठांसाठी शिस्तबद्ध नोंदणी व हिमोग्राम-शुगर तपासणी.',
      en: 'Organized patient registration desk for the free hemogram and diabetes screening camp.',
    },
  },
  {
    id: 'g15',
    fig: 'Fig. 15',
    src: '/assets/gallery/shivan_batch_women.jpg',
    category: 'women',
    title: { mr: 'स्वाधार कौशल्य विकास केंद्र बॅच', en: 'Swadhar Skill Center Batch' },
    caption: {
      mr: 'बेसिक व ऍडव्हान्स शिलाई वर्गातील उत्साही तरुणी व गृहिणी.',
      en: 'Young women and homemakers completing hands-on apparel stitching modules.',
    },
  },
  {
    id: 'g16',
    fig: 'Fig. 16',
    src: '/assets/gallery/dignitary_felicitation.jpg',
    category: 'community',
    title: { mr: 'मान्यवर सत्कार व ग्रंथभेट', en: 'Dignitary Felicitation Ceremony' },
    caption: {
      mr: 'सामाजिक कार्यातील मार्गदर्शकांचा चरित्रग्रंथ व श्रीफळ देऊन सन्मान.',
      en: 'Honoring community mentors and civic supporters with books and traditional tokens of gratitude.',
    },
  },
  {
    id: 'g17',
    fig: 'Fig. 17',
    src: '/assets/gallery/tarun_bharat_press_clipping.jpg',
    category: 'community',
    title: { mr: 'दै. तरुण भारत वृत्त — ‘सेवार्थ रुग्णालय’', en: 'Dainik Tarun Bharat Feature (10 July 2024)' },
    caption: {
      mr: '१० जुलै २०२४ रोजी पुणे आवृत्तीत प्रसिद्ध झालेला सेवार्थ दवाखान्याचा विशेष सविस्तर लेख.',
      en: 'Full-page feature in Dainik Tarun Bharat documenting the launch of Sevarth Clinic in Antulenagar.',
    },
  },
];

export const DONATION_CAUSES = [
  {
    id: 'general',
    amount: 2500,
    title: { mr: 'सर्वसाधारण निधी (सेवा व संस्कार)', en: 'General Mission Corpus' },
    desc: {
      mr: 'सर्व ५ उपक्रमांच्या दैनंदिन संचलनास हातभार',
      en: 'Sustains all 5 community initiatives across Pune',
    },
  },
  {
    id: 'kreedangan',
    amount: 1500,
    title: { mr: 'क्रीडांगण बालविकास प्रायोजकत्व', en: 'Sponsor a Child at Kreedangan' },
    desc: {
      mr: '१ विद्यार्थ्याचे वार्षिक क्रीडा, पुस्तके व अभ्यासिका साहित्य',
      en: 'Covers 1 child’s annual books, sports gear & Abhyasika support',
    },
  },
  {
    id: 'sevarth',
    amount: 11000,
    title: { mr: 'सेवार्थ आरोग्य व नेत्रशिबिर निधी', en: 'Co-Sponsor a Health & Eye Camp' },
    desc: {
      mr: '१००+ वंचित ग्रामस्थांची मोफत तपासणी व औषधोपचार',
      en: 'Funds free screening, eye checkups & medicines for 100+ residents',
    },
  },
  {
    id: 'shivan',
    amount: 7500,
    title: { mr: 'महिला शिलाई यंत्र व कौशल्य किट', en: 'Sponsor a Sewing Machine & Kit' },
    desc: {
      mr: '१ प्रशिक्षित महिलेला स्वतःचा घरगुती व्यवसाय सुरू करण्यासाठी मदत',
      en: 'Equips 1 trained woman graduate to launch her home boutique',
    },
  },
];
