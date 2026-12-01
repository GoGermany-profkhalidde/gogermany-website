export type HubDisplayMode = 'de' | 'ar' | 'both';

export type KarriereHubTabId =
  | 'berufe'
  | 'studium'
  | 'marokko'
  | 'portale'
  | 'adressen'
  | 'tools';

export interface BilingualText {
  de: string;
  ar: string;
}

export type BerufSectorId =
  | 'alle'
  | 'pflege'
  | 'it-technik'
  | 'handwerk'
  | 'gastro-logistik'
  | 'kaufmaennisch';

export interface BerufCardItem {
  id: string;
  sector: Exclude<BerufSectorId, 'alle'>;
  sectorLabel: BilingualText;
  title: BilingualText;
  duration: BilingualText;
  languageLevel: BilingualText;
  salaryYear1: string;
  salaryYear2: string;
  salaryYear3: string;
  requirements: BilingualText;
  summary: BilingualText;
  applyLinks: { label: BilingualText; url: string }[];
}

export interface StudyRoadmapStep {
  step: number;
  title: BilingualText;
  description: BilingualText;
  keyTerm?: BilingualText;
}

export interface StudyChecklistItem {
  id: string;
  label: BilingualText;
  hint: BilingualText;
}

export interface BilateralProgram {
  id: string;
  name: BilingualText;
  organization: string;
  targetGroup: BilingualText;
  description: BilingualText;
  url: string;
}

export type DirectEmployerSectorId =
  | 'alle'
  | 'pflege-kliniken'
  | 'hotel-gastro'
  | 'handwerk-technik'
  | 'logistik-bahn';

export interface DirectEmployerItem {
  id: string;
  name: string;
  sector: Exclude<DirectEmployerSectorId, 'alle'>;
  sectorLabel: BilingualText;
  perk: BilingualText;
  description: BilingualText;
  url: string;
}

export interface MoroccoTipItem {
  id: string;
  number: number;
  title: BilingualText;
  body: BilingualText;
  link?: { label: BilingualText; url: string };
}

export type PortalCategoryId =
  | 'alle'
  | 'regierung'
  | 'ausbildung-jobs'
  | 'spezial'
  | 'studium'
  | 'visum';

export interface VerifiedPortalItem {
  id: string;
  name: string;
  category: Exclude<PortalCategoryId, 'alle'>;
  categoryLabel: BilingualText;
  sectorBadge: BilingualText;
  description: BilingualText;
  url: string;
}

export interface OfficialAddressItem {
  id: string;
  name: BilingualText;
  country: 'Marokko' | 'Deutschland';
  city: string;
  address: string;
  role: BilingualText;
  website?: string;
}

export type InterviewSectorId =
  | 'alle'
  | 'pflege'
  | 'hotel'
  | 'handwerk'
  | 'it-buero';

export interface InterviewQuestionItem {
  id: string;
  number: number;
  sectors: Exclude<InterviewSectorId, 'alle'>[];
  sectorLabel: BilingualText;
  questionDe: string;
  questionAr: string;
  psychologyDe: string;
  psychologyAr: string;
  modelAnswerDe: string;
  proTipDe: string;
  proTipAr: string;
  arabicExplanation: string;
  vocabHelp: { de: string; ar: string }[];
  keywords: string[];
}

export const HUB_GLOSSARY_TERMS: { de: string; ar: string }[] = [
  { de: 'Anerkennung', ar: 'الاعتراف بالشهادات' },
  { de: 'Sperrkonto', ar: 'الحساب البنكي المغلق' },
  { de: 'Ausbildungsvertrag', ar: 'عقد التكوين المهني' },
  { de: 'Visum', ar: 'التأشيرة' },
];

export const BERUF_SECTORS: { id: BerufSectorId; label: BilingualText }[] = [
  { id: 'alle', label: { de: 'Alle Branchen', ar: 'جميع المجالات' } },
  { id: 'pflege', label: { de: 'Pflege & Gesundheit', ar: 'التمريض والصحة' } },
  { id: 'it-technik', label: { de: 'IT & Technik', ar: 'تكنولوجيا المعلومات والتقنية' } },
  { id: 'handwerk', label: { de: 'Handwerk & Bau', ar: 'الحرف اليدوية والبناء' } },
  {
    id: 'gastro-logistik',
    label: { de: 'Gastronomie, Hotel & Logistik', ar: 'الفندقة والمطاعم واللوجستيك' },
  },
  { id: 'kaufmaennisch', label: { de: 'Kaufmännische Berufe', ar: 'المهن التجارية والإدارية' } },
];

export const BERUF_CARDS: BerufCardItem[] = [
  {
    id: 'pflegefachmann',
    sector: 'pflege',
    sectorLabel: { de: 'Pflege & Gesundheit', ar: 'التمريض والصحة' },
    title: {
      de: 'Pflegefachmann / Pflegefachfrau',
      ar: 'ممرض / ممرضة متعددة التخصصات',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B2 empfohlen (teilweise B1+)', ar: 'مستوى B2 مطلوب غالباً (أو B1+)' },
    salaryYear1: '1.340 €',
    salaryYear2: '1.402 €',
    salaryYear3: '1.503 €',
    requirements: {
      de: 'Abitur / Baccalauréat oder 10-jähriger Schulabschluss, Zeugnisanerkennung, Lebenslauf, Anschreiben, B1/B2-Zertifikat.',
      ar: 'شهادة البكالوريا أو ما يعادل 10 سنوات دراسة، معادلة الشهادة، سيرة ذاتية، رسالة تحفيز وشهادة لغة B1/B2.',
    },
    summary: {
      de: 'Top-Mangelberuf in Kliniken, Pflegeheimen und ambulanten Diensten mit sehr hohen Übernahmechancen und oft Personalzimmer.',
      ar: 'من أكثر المهن طلباً في المستشفيات ودور الرعاية بألمانيا مع فرص توظيف ممتازة وغالباً سكن للمتدربين.',
    },
    applyLinks: [
      {
        label: { de: 'Bundesagentur Stellen', ar: 'عروض وكالة العمل' },
        url: 'https://www.arbeitsagentur.de/jobsuche/suche?was=Pflegefachmann%20Ausbildung',
      },
      {
        label: { de: 'Pflegeausbildung.net', ar: 'بوابة التمريض الرسمية' },
        url: 'https://www.pflegeausbildung.net/',
      },
    ],
  },
  {
    id: 'ota-ata',
    sector: 'pflege',
    sectorLabel: { de: 'Pflege & Gesundheit', ar: 'التمريض والصحة' },
    title: {
      de: 'OTA / ATA (Operations- & Anästhesietechnische Assistenz)',
      ar: 'مساعد/ة تقني في غرف العمليات والتخدير (OTA / ATA)',
    },
    duration: { de: '3 Jahre', ar: '3 سنوات' },
    languageLevel: { de: 'B2 Deutsch', ar: 'الألمانية مستوى B2' },
    salaryYear1: '1.218 €',
    salaryYear2: '1.268 €',
    salaryYear3: '1.314 €',
    requirements: {
      de: 'Mittlerer Schulabschluss / Baccalauréat, gesundheitliche Eignung, Praktikumsnachweis hilfreich, B2-Zertifikat.',
      ar: 'شهادة البكالوريا، لياقة صحية، يُستحسن تدريب أولي، وشهادة لغة B2.',
    },
    summary: {
      de: 'Assistenz bei Operationen und Narkosen in modernen deutschen Krankenhäusern mit tariflicher Bezahlung.',
      ar: 'العمل بجانب الأطباء في غرف العمليات والتخدير داخل المستشفيات الألمانية بأجر نقابي محترم.',
    },
    applyLinks: [
      {
        label: { de: 'Helios & Kliniken', ar: 'وظائف المستشفيات' },
        url: 'https://www.helios-gesundheit.de/karriere/',
      },
      {
        label: { de: 'Medi-Karriere', ar: 'بوابة Medi-Karriere' },
        url: 'https://www.medi-karriere.de/',
      },
    ],
  },
  {
    id: 'physiotherapie',
    sector: 'pflege',
    sectorLabel: { de: 'Pflege & Gesundheit', ar: 'التمريض والصحة' },
    title: {
      de: 'Physiotherapeut / Physiotherapeutin',
      ar: 'أخصائي / أخصائية العلاج الطبيعي والترويض الطبي',
    },
    duration: { de: '3 Jahre (Schulisch / Klinik)', ar: '3 سنوات (مدرسي وتطبيقي بالمستشفى)' },
    languageLevel: { de: 'B2 Deutsch', ar: 'الألمانية مستوى B2' },
    salaryYear1: '1.165 €',
    salaryYear2: '1.225 €',
    salaryYear3: '1.320 €',
    requirements: {
      de: 'Baccalauréat / mittlerer Abschluss, Anerkennung, ärztliches Attest, gute Anatomie- und Sprachkenntnisse.',
      ar: 'البكالوريا مع المعادلة، شهادة طبية، ومستوى جيد في اللغة الألمانية.',
    },
    summary: {
      de: 'Rehabilitation, Bewegungstherapie und Prävention in Kliniken, Reha-Zentren und Praxen.',
      ar: 'إعادة التأهيل والعلاج الحركي والوقاية في المستشفيات ومراكز التأهيل والعيادات.',
    },
    applyLinks: [
      {
        label: { de: 'AzubiWelt Stellen', ar: 'البحث في AzubiWelt' },
        url: 'https://www.arbeitsagentur.de/bildung/ausbildung/azubiWelt',
      },
      {
        label: { de: 'Make it in Germany', ar: 'Make it in Germany' },
        url: 'https://www.make-it-in-germany.com/de/arbeiten-in-deutschland/jobboerse',
      },
    ],
  },
  {
    id: 'fachinformatiker-ae',
    sector: 'it-technik',
    sectorLabel: { de: 'IT & Technik', ar: 'تكنولوجيا المعلومات والتقنية' },
    title: {
      de: 'Fachinformatiker/in – Anwendungsentwicklung',
      ar: 'تقني متخصص في تطوير البرمجيات والتطبيقات',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B2 Deutsch + Grundkenntnisse Englisch', ar: 'ألمانية B2 + أساسيات الإنجليزية' },
    salaryYear1: '1.150 €',
    salaryYear2: '1.240 €',
    salaryYear3: '1.350 €',
    requirements: {
      de: 'Baccalauréat (gerne Mathematik/Informatik), erste Programmierprojekte (GitHub), Lebenslauf & Anschreiben.',
      ar: 'البكالوريا (يُفضل شعب علمية أو معلوماتية)، مشاريع برمجية أولية، سيرة ذاتية ورسالة تحفيز.',
    },
    summary: {
      de: 'Software, Web-Apps und Unternehmenssysteme planen, programmieren und testen – mit hervorragendem Einstiegsgehalt.',
      ar: 'تخطيط وبرمجة واختبار البرامج وتطبيقات الويب وأنظمة الشركات بآفاق مهنية ورواتب عالية جداً.',
    },
    applyLinks: [
      {
        label: { de: 'IHK Lehrstellenbörse', ar: 'بوابة IHK للتكوين' },
        url: 'https://www.ihk-lehrstellenboerse.de/',
      },
      {
        label: { de: 'Ausbildung.de IT', ar: 'عروض Ausbildung.de' },
        url: 'https://www.ausbildung.de/',
      },
    ],
  },
  {
    id: 'fachinformatiker-si',
    sector: 'it-technik',
    sectorLabel: { de: 'IT & Technik', ar: 'تكنولوجيا المعلومات والتقنية' },
    title: {
      de: 'Fachinformatiker/in – Systemintegration',
      ar: 'تقني متخصص في الشبكات والأنظمة المعلوماتية',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B1–B2 Deutsch', ar: 'الألمانية B1–B2' },
    salaryYear1: '1.140 €',
    salaryYear2: '1.230 €',
    salaryYear3: '1.340 €',
    requirements: {
      de: 'Baccalauréat, technisches Verständnis für Netzwerke, Server und Cloud, Anerkennung & Bewerbungsmappe.',
      ar: 'البكالوريا، اهتمام بالشبكات والخوادم والسحابة، معادلة الشهادة وملف التقديم.',
    },
    summary: {
      de: 'Aufbau, Wartung und Absicherung moderner IT-Infrastrukturen, Netzwerke und Cloud-Systeme.',
      ar: 'بناء وصيانة وتأمين البنية التحتية المعلوماتية والشبكات والأنظمة السحابية في الشركات.',
    },
    applyLinks: [
      {
        label: { de: 'Arbeitsagentur IT', ar: 'عروض وكالة العمل' },
        url: 'https://www.arbeitsagentur.de/jobsuche/',
      },
      {
        label: { de: 'AUBI-plus', ar: 'بوابة AUBI-plus' },
        url: 'https://www.aubi-plus.de/',
      },
    ],
  },
  {
    id: 'mechatroniker',
    sector: 'it-technik',
    sectorLabel: { de: 'IT & Technik', ar: 'تكنولوجيا المعلومات والتقنية' },
    title: {
      de: 'Mechatroniker / Mechatronikerin',
      ar: 'تقني الميكاترونيك (ميكانيك وإلكترونيك ومعلوميات)',
    },
    duration: { de: '3,5 Jahre (Dual)', ar: '3 سنوات ونصف (تكوين مزدوج)' },
    languageLevel: { de: 'B1–B2 Deutsch', ar: 'الألمانية B1–B2' },
    salaryYear1: '1.160 €',
    salaryYear2: '1.235 €',
    salaryYear3: '1.330 €',
    requirements: {
      de: 'Baccalauréat (Technik/Physik von Vorteil), handwerkliches Geschick, anerkanntes Zeugnis, B1/B2-Nachweis.',
      ar: 'بكالوريا علمية أو تقنية، مهارات تقنية، معادلة الشهادة وشهادة B1/B2.',
    },
    summary: {
      de: 'Kombination aus Mechanik, Elektronik und Steuerungstechnik für Industrieanlagen, Robotik und Bahn.',
      ar: 'تخصص يجمع بين الميكانيك والإلكترونيك وأنظمة التحكم في المصانع والروبوتات والقطارات.',
    },
    applyLinks: [
      {
        label: { de: 'Deutsche Bahn Karriere', ar: 'بوابة Deutsche Bahn' },
        url: 'https://karriere.deutschebahn.com/karriere-de/Suche',
      },
      {
        label: { de: 'IHK Lehrstellenbörse', ar: 'بوابة IHK' },
        url: 'https://www.ihk-lehrstellenboerse.de/',
      },
    ],
  },
  {
    id: 'elektroniker',
    sector: 'it-technik',
    sectorLabel: { de: 'IT & Technik', ar: 'تكنولوجيا المعلومات والتقنية' },
    title: {
      de: 'Elektroniker / Elektronikerin (Energie- & Gebäudetechnik / Betriebstechnik)',
      ar: 'تقني الكهرباء والطاقة وتقنيات المباني والصناعة',
    },
    duration: { de: '3,5 Jahre (Dual)', ar: '3 سنوات ونصف (تكوين مزدوج)' },
    languageLevel: { de: 'B1–B2 Deutsch', ar: 'الألمانية B1–B2' },
    salaryYear1: '1.120 €',
    salaryYear2: '1.210 €',
    salaryYear3: '1.320 €',
    requirements: {
      de: 'Schulabschluss / Baccalauréat, Interesse an Elektrotechnik & Photovoltaik, B1/B2-Zertifikat.',
      ar: 'شهادة مدرسية أو بكالوريا، اهتمام بالكهرباء والطاقة الشمسية وشهادة لغة B1/B2.',
    },
    summary: {
      de: 'Schlüsselberuf der deutschen Energiewende: Smart-Home, Solaranlagen, Industriesteuerungen und Stromnetze.',
      ar: 'مهنة أساسية في التحول الطاقي بألمانيا: الطاقة الشمسية والمباني الذكية والأنظمة الكهربائية.',
    },
    applyLinks: [
      {
        label: { de: 'HWK Lehrstellenradar', ar: 'رادار الحرف HWK' },
        url: 'https://www.lehrstellen-radar.de/',
      },
      {
        label: { de: 'Make it in Germany', ar: 'Make it in Germany' },
        url: 'https://www.make-it-in-germany.com/de/arbeiten-in-deutschland/jobboerse',
      },
    ],
  },
  {
    id: 'shk-mechaniker',
    sector: 'handwerk',
    sectorLabel: { de: 'Handwerk & Bau', ar: 'الحرف اليدوية والبناء' },
    title: {
      de: 'Anlagenmechaniker/in für Sanitär-, Heizungs- & Klimatechnik (SHK)',
      ar: 'تقني أنظمة التدفئة والتكييف والترصيص الصحي (SHK)',
    },
    duration: { de: '3,5 Jahre (Dual)', ar: '3 سنوات ونصف (تكوين مزدوج)' },
    languageLevel: { de: 'B1 Deutsch', ar: 'الألمانية مستوى B1' },
    salaryYear1: '1.080 €',
    salaryYear2: '1.160 €',
    salaryYear3: '1.280 €',
    requirements: {
      de: 'Schulabschluss / Baccalauréat, körperliche Fitness, handwerkliche Motivation, B1-Zertifikat.',
      ar: 'شهادة مدرسية أو بكالوريا، لياقة بدنية، حب العمل التطبيقي وشهادة B1.',
    },
    summary: {
      de: 'Installation moderner Wärmepumpen, Solarthermie und moderner Bad- & Klimasysteme – extrem gefragt.',
      ar: 'تركيب المضخات الحرارية والطاقة الشمسية وأنظمة التدفئة والتكييف الحديثة — مطلوب بقوة.',
    },
    applyLinks: [
      {
        label: { de: 'HWK Lehrstellenradar', ar: 'رادار الحرف HWK' },
        url: 'https://www.lehrstellen-radar.de/',
      },
      {
        label: { de: 'Handwerk.de', ar: 'بوابة Handwerk.de' },
        url: 'https://www.handwerk.de/',
      },
    ],
  },
  {
    id: 'kfz-mechatroniker',
    sector: 'handwerk',
    sectorLabel: { de: 'Handwerk & Bau', ar: 'الحرف اليدوية والبناء' },
    title: {
      de: 'Kfz-Mechatroniker / Kfz-Mechatronikerin',
      ar: 'تقني ميكاترونيك السيارات والمركبات الكهربائية',
    },
    duration: { de: '3,5 Jahre (Dual)', ar: '3 سنوات ونصف (تكوين مزدوج)' },
    languageLevel: { de: 'B1–B2 Deutsch', ar: 'الألمانية B1–B2' },
    salaryYear1: '1.090 €',
    salaryYear2: '1.170 €',
    salaryYear3: '1.275 €',
    requirements: {
      de: 'Schulabschluss / Baccalauréat, Begeisterung für Fahrzeuge & Elektronik, B1/B2-Zertifikat.',
      ar: 'شهادة مدرسية أو بكالوريا، شغف بعالم السيارات والإلكترونيك وشهادة B1/B2.',
    },
    summary: {
      de: 'Wartung, Diagnose und Hochvolt-Technik für Verbrenner- und Elektrofahrzeuge in Autohäusern und Werkstätten.',
      ar: 'صيانة وتشخيص الأعطال وتقنيات السيارات الكهربائية والهجينة في الوكالات والورشات.',
    },
    applyLinks: [
      {
        label: { de: 'HWK Lehrstellenradar', ar: 'رادار الحرف HWK' },
        url: 'https://www.lehrstellen-radar.de/',
      },
      {
        label: { de: 'AZUBIYO', ar: 'بوابة AZUBIYO' },
        url: 'https://www.azubiyo.de/',
      },
    ],
  },
  {
    id: 'tischler',
    sector: 'handwerk',
    sectorLabel: { de: 'Handwerk & Bau', ar: 'الحرف اليدوية والبناء' },
    title: {
      de: 'Tischler / Tischlerin (Schreiner/in)',
      ar: 'النجارة العصرية وصناعة الأثاث والهياكل الخشبية',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B1 Deutsch', ar: 'الألمانية مستوى B1' },
    salaryYear1: '1.050 €',
    salaryYear2: '1.140 €',
    salaryYear3: '1.250 €',
    requirements: {
      de: 'Schulabschluss / Baccalauréat, räumliches Vorstellungsvermögen, Sorgfalt, B1-Zertifikat.',
      ar: 'شهادة مدرسية أو بكالوريا، دقة في العمل ومهارة يدوية وشهادة B1.',
    },
    summary: {
      de: 'Möbelbau, Innenausbau, Fenster, Türen und CNC-Holzbearbeitung mit guten Meister-Perspektiven.',
      ar: 'تصميم وصناعة الأثاث والأبواب والنوافذ والتشطيب الداخلي بتقنيات CNC الحديثة.',
    },
    applyLinks: [
      {
        label: { de: 'Handwerk.de', ar: 'بوابة Handwerk.de' },
        url: 'https://www.handwerk.de/',
      },
      {
        label: { de: 'HWK Lehrstellenradar', ar: 'رادار الحرف HWK' },
        url: 'https://www.lehrstellen-radar.de/',
      },
    ],
  },
  {
    id: 'hotelfachmann',
    sector: 'gastro-logistik',
    sectorLabel: { de: 'Gastronomie, Hotel & Logistik', ar: 'الفندقة والمطاعم واللوجستيك' },
    title: {
      de: 'Hotelfachmann / Hotelfachfrau',
      ar: 'تقني الفندقة والاستقبال وإدارة الفنادق',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B1–B2 Deutsch (weitere Sprachen ein Plus)', ar: 'ألمانية B1–B2 (اللغات الإضافية ميزة قوية)' },
    salaryYear1: '1.100 €',
    salaryYear2: '1.200 €',
    salaryYear3: '1.300 €',
    requirements: {
      de: 'Schulabschluss / Baccalauréat, Gastfreundschaft, gepflegtes Auftreten, Bereitschaft zu Schichtdienst.',
      ar: 'شهادة مدرسية أو بكالوريا، حسن الاستقبال والتواصل، والاستعداد للعمل بنظام المناوبات.',
    },
    summary: {
      de: 'Rezeption, Gästebetreuung, Events und Hotelmanagement – viele Hotels bieten günstige Personalzimmer direkt vor Ort.',
      ar: 'الاستقبال وتنظيم الفعاليات وإدارة أقسام الفندق — العديد من الفنادق توفر غرفة سكن للمتدربين.',
    },
    applyLinks: [
      {
        label: { de: 'HOGAPAGE', ar: 'بوابة HOGAPAGE' },
        url: 'https://www.hogapage.de/',
      },
      {
        label: { de: 'Hotelcareer', ar: 'بوابة Hotelcareer' },
        url: 'https://www.hotelcareer.de/',
      },
    ],
  },
  {
    id: 'koch',
    sector: 'gastro-logistik',
    sectorLabel: { de: 'Gastronomie, Hotel & Logistik', ar: 'الفندقة والمطاعم واللوجستيك' },
    title: {
      de: 'Koch / Köchin',
      ar: 'طباخ / طباخة وفنون الطبخ الاحترافي',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B1 Deutsch', ar: 'الألمانية مستوى B1' },
    salaryYear1: '1.100 €',
    salaryYear2: '1.200 €',
    salaryYear3: '1.300 €',
    requirements: {
      de: 'Schulabschluss / Baccalauréat, Kreativität, Teamgeist, Hygienebewusstsein und B1-Zertifikat.',
      ar: 'شهادة مدرسية أو بكالوريا، روح الفريق، الالتزام بالنظافة وشهادة B1.',
    },
    summary: {
      de: 'Hohe Nachfrage in Hotels, Restaurants und Freizeitparks – häufig inkl. Personalunterkunft und Verpflegung.',
      ar: 'طلب مرتفع في الفنادق والمطاعم والمنتجعات — وغالباً يشمل السكن والوجبات.',
    },
    applyLinks: [
      {
        label: { de: 'Maritim Hotels', ar: 'فنادق Maritim' },
        url: 'https://www.maritim.de/de/karriere',
      },
      {
        label: { de: 'Europa-Park Jobs', ar: 'وظائف Europa-Park' },
        url: 'https://jobs.europapark.de/',
      },
    ],
  },
  {
    id: 'berufskraftfahrer',
    sector: 'gastro-logistik',
    sectorLabel: { de: 'Gastronomie, Hotel & Logistik', ar: 'الفندقة والمطاعم واللوجستيك' },
    title: {
      de: 'Berufskraftfahrer / Berufskraftfahrerin',
      ar: 'سائق مهني معتمد في النقل واللوجستيك',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B1 Deutsch', ar: 'الألمانية مستوى B1' },
    salaryYear1: '1.110 €',
    salaryYear2: '1.190 €',
    salaryYear3: '1.310 €',
    requirements: {
      de: 'Schulabschluss, Führerschein Klasse B hilfreich (Lkw-Führerschein C/CE wird in der Ausbildung erworben), B1-Zertifikat.',
      ar: 'شهادة مدرسية، رخصة سياقة الصنف B مفيدة (يتم الحصول على رخصة الشاحنات C/CE أثناء التكوين)، وشهادة B1.',
    },
    summary: {
      de: 'Güter- oder Personenverkehr, Routenplanung und Fahrzeugtechnik bei Logistikkonzernen wie DHL und Verkehrsbetrieben.',
      ar: 'نقل البضائع أو المسافرين وتخطيط المسارات في شركات اللوجستيك الكبرى مثل DHL وشركات النقل.',
    },
    applyLinks: [
      {
        label: { de: 'DHL Careers', ar: 'وظائف DHL' },
        url: 'https://careers.dhl.com/eu/de',
      },
      {
        label: { de: 'Arbeitsagentur Logistik', ar: 'عروض وكالة العمل' },
        url: 'https://www.arbeitsagentur.de/jobsuche/',
      },
    ],
  },
  {
    id: 'buero-kaufmann',
    sector: 'kaufmaennisch',
    sectorLabel: { de: 'Kaufmännische Berufe', ar: 'المهن التجارية والإدارية' },
    title: {
      de: 'Kaufmann / Kauffrau für Büromanagement',
      ar: 'التسيير الإداري والمكتبي في الشركات',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B2 Deutsch', ar: 'الألمانية مستوى B2' },
    salaryYear1: '1.120 €',
    salaryYear2: '1.195 €',
    salaryYear3: '1.290 €',
    requirements: {
      de: 'Baccalauréat, sehr gute Deutschkenntnisse (B2), Organisationstalent, MS-Office-Grundlagen.',
      ar: 'البكالوريا، مستوى قوي في اللغة الألمانية B2، مهارات التنظيم واستعمال برامج المكتب.',
    },
    summary: {
      de: 'Vielseitige kaufmännische Ausbildung in Verwaltung, Buchhaltung, Personalwesen und Kundenkommunikation.',
      ar: 'تكوين إداري شامل في التسيير والمحاسبة والموارد البشرية والتواصل مع الزبناء.',
    },
    applyLinks: [
      {
        label: { de: 'IHK Lehrstellenbörse', ar: 'بوابة IHK' },
        url: 'https://www.ihk-lehrstellenboerse.de/',
      },
      {
        label: { de: 'Wir sind Bund', ar: 'وظائف الدولة الألمانية' },
        url: 'https://www.wir-sind-bund.de/',
      },
    ],
  },
  {
    id: 'industriekaufmann',
    sector: 'kaufmaennisch',
    sectorLabel: { de: 'Kaufmännische Berufe', ar: 'المهن التجارية والإدارية' },
    title: {
      de: 'Industriekaufmann / Industriekauffrau',
      ar: 'التسيير التجاري والصناعي في المؤسسات الكبرى',
    },
    duration: { de: '3 Jahre (Dual)', ar: '3 سنوات (تكوين مزدوج)' },
    languageLevel: { de: 'B2 Deutsch', ar: 'الألمانية مستوى B2' },
    salaryYear1: '1.160 €',
    salaryYear2: '1.250 €',
    salaryYear3: '1.360 €',
    requirements: {
      de: 'Baccalauréat (Wirtschaft/Mathematik von Vorteil), B2-Zertifikat, Interesse an Einkauf, Vertrieb & Finanzen.',
      ar: 'البكالوريا (يُفضل شعب الاقتصاد أو العلوم)، شهادة B2، واهتمام بالمبيعات والمشتريات والمالية.',
    },
    summary: {
      de: 'Einkauf, Produktion, Marketing, Rechnungswesen und Export in deutschen Industrieunternehmen.',
      ar: 'المشتريات، التسويق، المحاسبة والتصدير داخل الشركات الصناعية الألمانية بأجور تنافسية.',
    },
    applyLinks: [
      {
        label: { de: 'AUBI-plus', ar: 'بوابة AUBI-plus' },
        url: 'https://www.aubi-plus.de/',
      },
      {
        label: { de: 'StepStone', ar: 'بوابة StepStone' },
        url: 'https://www.stepstone.de/',
      },
    ],
  },
];

export const STUDY_ROADMAP_STEPS: StudyRoadmapStep[] = [
  {
    step: 1,
    title: {
      de: '1. Hochschulzugangsberechtigung (HZB) über anabin prüfen',
      ar: '1. التحقق من أهلية القبول الجامعي (HZB) عبر قاعدة بيانات anabin',
    },
    description: {
      de: 'Mit dem marokkanischen Baccalauréat allein führt der Weg in der Regel über das 1-jährige Studienkolleg (Abschluss: Feststellungsprüfung). Wer nach dem Baccalauréat bereits 1 bis 2 erfolgreiche Studienjahre an einer anerkannten Universität in Marokko nachweist (je nach Fachrichtung laut anabin), kann sich oft direkt für ein Fachstudium bewerben.',
      ar: 'بشهادة البكالوريا المغربية وحدها يكون المسار عادة عبر السنة التحضيرية (Studienkolleg) التي تنتهي بامتحان Feststellungsprüfung. أما من أنهى سنة أو سنتين جامعيتين بنجاح في جامعة معترف بها بالمغرب (حسب التخصص في قاعدة anabin)، فيمكنه غالباً التقديم مباشرة للجامعة.',
    },
    keyTerm: {
      de: 'anabin · HZB & Studienkolleg',
      ar: 'قاعدة anabin · القبول المباشر أو السنة التحضيرية',
    },
  },
  {
    step: 2,
    title: {
      de: '2. Sprachnachweis erwerben (B2 für Studienkolleg · C1 für Direktstudium)',
      ar: '2. الحصول على شهادة اللغة الألمانية (B2 للسنة التحضيرية · C1 للدراسة المباشرة)',
    },
    description: {
      de: 'Für das Studienkolleg wird meist B2 (z. B. Goethe B2 oder telc B2) benötigt. Für das direkte Studium auf Deutsch akzeptieren Hochschulen TestDaF (4×4), DSH-2, telc Deutsch C1 Hochschule oder das Goethe-Zertifikat C2/C1 (je nach Uni).',
      ar: 'للسنة التحضيرية (Studienkolleg) يُطلب غالباً مستوى B2. أما للدراسة المباشرة باللغة الألمانية فتعتمد الجامعات شهادات: TestDaF أو DSH-2 أو telc C1 Hochschule أو Goethe C1/C2 حسب كل جامعة.',
    },
    keyTerm: {
      de: 'TestDaF · DSH · telc C1 Hochschule · Goethe C1',
      ar: 'الشهادات اللغوية المعترف بها جامعياً',
    },
  },
  {
    step: 3,
    title: {
      de: '3. Finanzierungsnachweis sichern (Sperrkonto oder Verpflichtungserklärung)',
      ar: '3. تأمين إثبات التمويل (الحساب البنكي المغلق Sperrkonto أو الكفالة الرسمية)',
    },
    description: {
      de: 'Für das Studentenvisum verlangt die Deutsche Botschaft einen Nachweis über gesicherten Lebensunterhalt: entweder ein deutsches Sperrkonto (aktuell 11.904 € pro Jahr / 992 € pro Monat) oder eine offizielle Verpflichtungserklärung einer in Deutschland lebenden Person.',
      ar: 'تشترط السفارة الألمانية لتأشيرة الدراسة إثبات تغطية مصاريف المعيشة: إما عبر حساب بنكي مغلق في ألمانيا (Sperrkonto بقيمة 11.904 يورو سنوياً / 992 يورو شهرياً) أو عبر تعهد مالي رسمي (Verpflichtungserklärung) من شخص مقيم في ألمانيا.',
    },
    keyTerm: {
      de: 'Sperrkonto / Verpflichtungserklärung',
      ar: 'الحساب البنكي المغلق / التعهد المالي الرسمي',
    },
  },
  {
    step: 4,
    title: {
      de: '4. Hochschultyp wählen & über uni-assist oder direkt bewerben',
      ar: '4. اختيار نوع الجامعة والتقديم عبر uni-assist أو مباشرة للجامعة',
    },
    description: {
      de: 'Bewerbungsfristen beachten: Wintersemester meist bis 15. Juli, Sommersemester bis 15. Januar. Viele Hochschulen nutzen uni-assist für die Vorprüfung internationaler Zeugnisse.',
      ar: 'احترم مواعيد التقديم: الفصل الشتوي غالباً حتى 15 يوليو، والفصل الصيفي حتى 15 يناير. تستخدم معظم الجامعات منصة uni-assist لفحص الشهادات الدولية.',
    },
    keyTerm: {
      de: 'uni-assist · Zulassungsbescheid',
      ar: 'منصة uni-assist · رسالة القبول الجامعي',
    },
  },
];

export const UNIVERSITY_TYPES: {
  id: string;
  name: BilingualText;
  focus: BilingualText;
  bestFor: BilingualText;
}[] = [
  {
    id: 'uni',
    name: { de: 'Universitäten', ar: 'الجامعات الكلاسيكية (Universitäten)' },
    focus: {
      de: 'Starker Fokus auf Forschung, Theorie, Medizin, Jura, Natur- und Geisteswissenschaften; Promotion möglich.',
      ar: 'تركيز قوي على البحث العلمي والنظرية والطب والقانون والعلوم الطبيعية والإنسانية مع إمكانية الدكتوراه.',
    },
    bestFor: {
      de: 'Ideal für akademische Laufbahn, Medizin, Pharmazie oder Forschung.',
      ar: 'مثالية للمسار الأكاديمي والطب والصيدلة والبحث العلمي.',
    },
  },
  {
    id: 'tu',
    name: { de: 'Technische Universitäten (TU)', ar: 'الجامعات التقنية (TU)' },
    focus: {
      de: 'Weltweit führend in Ingenieurwissenschaften, Informatik, Maschinenbau, Elektrotechnik und Architektur.',
      ar: 'رائدة عالمياً في الهندسة والمعلوميات والميكانيك والكهرباء والهندسة المعمارية.',
    },
    bestFor: {
      de: 'Ideal für Ingenieur-, IT- und MINT-Studiengänge auf Spitzenniveau.',
      ar: 'مثالية لتخصصات الهندسة وتكنولوجيا المعلومات والعلوم الدقيقة.',
    },
  },
  {
    id: 'haw',
    name: {
      de: 'Hochschulen für angewandte Wissenschaften (HAW / FH)',
      ar: 'جامعات العلوم التطبيقية (HAW / FH)',
    },
    focus: {
      de: 'Sehr praxisorientiert mit Pflichtpraktika, kleineren Seminargruppen und engem Kontakt zu Unternehmen.',
      ar: 'تركيز كبير على التطبيق العملي والتداريب الإلزامية داخل الشركات ومجموعات دراسية أصغر.',
    },
    bestFor: {
      de: 'Ideal für schnellen Berufseinstieg in Wirtschaft, Technik, Pflege oder Informatik.',
      ar: 'مثالية للاندماج السريع في سوق العمل في الاقتصاد والتقنية والتمريض والمعلوميات.',
    },
  },
  {
    id: 'dual',
    name: { de: 'Duales Studium', ar: 'الدراسة الجامعية المزدوجة (Duales Studium)' },
    focus: {
      de: 'Verbindet Bachelor-Studium und praktische Arbeit im Unternehmen – inklusive monatlichem Gehalt (ca. 1.000–1.400 €).',
      ar: 'تجمع بين شهادة البكالوريوس والعمل التطبيقي في شركة ألمانية مع راتب شهري (حوالي 1.000–1.400 يورو).',
    },
    bestFor: {
      de: 'Ideal bei direkter HZB, sehr gutem Deutsch (C1) und Wunsch nach Einkommen ab dem 1. Semester.',
      ar: 'مثالية لمن يملك قبولاً مباشراً ومستوى C1 ويرغب في راتب شهري منذ الفصل الأول.',
    },
  },
];

export const STUDY_CHECKLIST_ITEMS: StudyChecklistItem[] = [
  {
    id: 'study-bac',
    label: {
      de: 'Schulzeugnisse & Baccalauréat (Original + beglaubigte Kopie)',
      ar: 'كشوف النقاط وشهادة البكالوريا (الأصل + نسخة مصادق عليها)',
    },
    hint: {
      de: 'Inkl. Relevé de Notes (alle Noten der Oberstufe) und ggf. Studiennachweise aus dem Heimatland.',
      ar: 'مع كشف النقاط الكامل للسنوات الثانوية وأي شهادات جامعية سابقة إن وجدت.',
    },
  },
  {
    id: 'study-translation',
    label: {
      de: 'Beglaubigte Übersetzung ins Deutsche (vereidigter Übersetzer)',
      ar: 'ترجمة محلفة ومصادق عليها إلى اللغة الألمانية',
    },
    hint: {
      de: 'Nur von gerichtlich vereidigten Übersetzern anerkannt; Apostille/Beglaubigung beachten.',
      ar: 'تُقبل فقط من مترجم محلف معتمد مع مراعاة المصادقة الرسمية (الأبوستيل).',
    },
  },
  {
    id: 'study-uniassist',
    label: {
      de: 'uni-assist Konto & Vorprüfungsdokumentation (VPD) beantragt',
      ar: 'إنشاء حساب على uni-assist وطلب وثيقة الفحص المسبق (VPD)',
    },
    hint: {
      de: 'Bearbeitungszeit 4–6 Wochen einplanen – rechtzeitig vor Fristende (15. Juli / 15. Januar) einreichen.',
      ar: 'يستغرق الفحص من 4 إلى 6 أسابيع، لذا يجب التقديم مبكراً قبل آخر أجل.',
    },
  },
  {
    id: 'study-language',
    label: {
      de: 'Anerkanntes Sprachzertifikat (B2 für Studienkolleg / C1 für Studium)',
      ar: 'شهادة لغة معترف بها (B2 للسنة التحضيرية أو C1 للدراسة المباشرة)',
    },
    hint: {
      de: 'TestDaF, DSH, telc C1 Hochschule oder Goethe-Zertifikat.',
      ar: 'شهادات TestDaF أو DSH أو telc C1 Hochschule أو معهد غوته.',
    },
  },
  {
    id: 'study-motivation',
    label: {
      de: 'Motivationsschreiben (individuell auf Studiengang & Uni angepasst)',
      ar: 'رسالة الدوافع (Motivationsschreiben) مخصصة للتخصص والجامعة',
    },
    hint: {
      de: 'Klar begründen: Warum dieses Fach, warum diese Hochschule und was ist dein Karriereziel?',
      ar: 'اشرح بوضوح لماذا اخترت هذا التخصص وهذه الجامعة وما هي أهدافك المهنية.',
    },
  },
  {
    id: 'study-cv',
    label: {
      de: 'Tabellarischer Lebenslauf (lückenlos, deutsches Format)',
      ar: 'سيرة ذاتية منظمة وفق النموذج الألماني (Lebenslauf)',
    },
    hint: {
      de: 'Antichronologisch (aktuellstes zuerst), maximal 1–2 Seiten, sauber formatiert als PDF.',
      ar: 'مرتبة من الأحدث إلى الأقدم في صفحتين كحد أقصى بصيغة PDF واضحة.',
    },
  },
  {
    id: 'study-sperrkonto',
    label: {
      de: 'Finanzierungsnachweis (Sperrkonto oder Verpflichtungserklärung)',
      ar: 'إثبات التمويل (الحساب البنكي المغلق Sperrkonto أو التعهد المالي)',
    },
    hint: {
      de: 'Spätestens für den Visum-Termin bei der Deutschen Botschaft in Rabat erforderlich.',
      ar: 'وثيقة أساسية عند موعد التأشيرة في السفارة الألمانية بالرباط.',
    },
  },
];

export const BILATERAL_MOROCCO_PROGRAMS: BilateralProgram[] = [
  {
    id: 'as4g',
    name: {
      de: 'AHK Marokko – African Skills 4 Germany (AS4G)',
      ar: 'غرفة التجارة الألمانية بالمغرب – برنامج African Skills 4 Germany (AS4G)',
    },
    organization: 'AHK Marokko (Casablanca)',
    targetGroup: {
      de: 'Junge Fachkräfte & Ausbildungsinteressierte aus Marokko',
      ar: 'الشباب والراغبين في التكوين المهني والعمل من المغرب',
    },
    description: {
      de: 'Offizielles deutsch-marokkanisches Programm der Deutschen Auslandshandelskammer für faire, transparente und komplett kostenlose Ausbildung & Vermittlung nach Deutschland.',
      ar: 'برنامج رسمي مغربي-ألماني تشرف عليه غرفة التجارة الألمانية بالمغرب لتوجيه وإدماج المتدربين والكفاءات في ألمانيا بشفافية ومجانية تامة.',
    },
    url: 'https://marokko.ahk.de/de/migration/african-skills-4-germany-as4g',
  },
  {
    id: 'zav',
    name: {
      de: 'ZAV – Zentrale Auslands- und Fachvermittlung',
      ar: 'الوكالة المركزية للتوظيف الدولي (ZAV – وكالة العمل الاتحادية)',
    },
    organization: 'Bundesagentur für Arbeit',
    targetGroup: {
      de: 'Internationale Bewerber für Ausbildung & Fachkräftestellen',
      ar: 'المترشحون الدوليون للتكوين المهني وفرص عمل الكفاءات',
    },
    description: {
      de: 'Staatliche Fachstelle der Bundesagentur für Arbeit: kostenlose Beratung, Vermittlung seriöser Arbeitgeber und Infos zu Einreise & Anerkennung.',
      ar: 'مؤسسة حكومية ألمانية تابعة لوكالة العمل الاتحادية تقدم استشارات مجانية وربطاً مباشراً مع أرباب عمل موثوقين في ألمانيا.',
    },
    url: 'https://www.arbeitsagentur.de/vor-ort/zav/startseite',
  },
  {
    id: 'thamm-plus',
    name: {
      de: 'THAMM Plus (GIZ & Bundesagentur für Arbeit)',
      ar: 'برنامج THAMM Plus (الوكالة الألمانية للتعاون الدولي GIZ ووكالة العمل)',
    },
    organization: 'GIZ · Bundesagentur für Arbeit · ANAPEC',
    targetGroup: {
      de: 'Bewerber aus Marokko & Nordafrika (Technik, Handwerk, Gastronomie)',
      ar: 'المترشحون من المغرب وشمال إفريقيا (التقنية، الحرف، الفندقة)',
    },
    description: {
      de: 'Staatlich gefördertes Mobilitätsprogramm für reguläre Ausbildung und Beschäftigung in Deutschland – inkl. Sprach- und Integrationsbegleitung.',
      ar: 'برنامج حكومي مدعوم للهجرة المهنية المنظمة والتكوين المهني في ألمانيا مع مواكبة لغوية وإدارية كاملة ومجانية.',
    },
    url: 'https://www.make-it-in-germany.com/de/',
  },
  {
    id: 'anapec',
    name: {
      de: 'ANAPEC International (Marokko)',
      ar: 'الوكالة الوطنية لإنعاش التشغيل والكفاءات – القسم الدولي (ANAPEC)',
    },
    organization: 'ANAPEC Marokko',
    targetGroup: {
      de: 'Marokkanische Staatsbürger mit Berufs- oder Studienabschluss',
      ar: 'المواطنون المغاربة الباحثون عن فرص التكوين والعمل بالخارج',
    },
    description: {
      de: 'Offizielle marokkanische Arbeitsagentur für bilaterale Abkommen und geprüfte internationale Ausbildungs- und Arbeitsangebote in Deutschland.',
      ar: 'الوكالة الرسمية المغربية للتشغيل التي تشرف على الاتفاقيات الثنائية وعروض التكوين والعمل الموثوقة مع ألمانيا.',
    },
    url: 'https://www.anapec.org/',
  },
];

export const DIRECT_EMPLOYER_SECTORS: {
  id: DirectEmployerSectorId;
  label: BilingualText;
}[] = [
  { id: 'alle', label: { de: 'Alle', ar: 'الكل' } },
  { id: 'pflege-kliniken', label: { de: 'Pflege & Kliniken', ar: 'التمريض والمستشفيات' } },
  { id: 'hotel-gastro', label: { de: 'Hotel & Gastro', ar: 'الفندقة والمطاعم' } },
  { id: 'handwerk-technik', label: { de: 'Handwerk & Technik', ar: 'الحرف والتقنية' } },
  { id: 'logistik-bahn', label: { de: 'Logistik & Bahn', ar: 'اللوجستيك والقطارات' } },
];

export const DIRECT_EMPLOYERS: DirectEmployerItem[] = [
  // Pflege & Kliniken
  {
    id: 'caritas',
    name: 'Caritas Stellenbörse',
    sector: 'pflege-kliniken',
    sectorLabel: { de: 'Pflege & Kliniken', ar: 'التمريض والمستشفيات' },
    perk: { de: 'Großer sozialer Träger · Tariflohn', ar: 'مؤسسة اجتماعية كبرى · أجر نقابي' },
    description: {
      de: 'Tausende direkte Ausbildungs- und Fachkräftestellen in Pflege, Krankenhäusern und sozialen Einrichtungen deutschlandweit.',
      ar: 'آلاف فرص التكوين المهني والعمل المباشر في التمريض والمستشفيات والمؤسسات الاجتماعية في كل ألمانيا.',
    },
    url: 'https://www.caritas.de/jobs',
  },
  {
    id: 'diakonie',
    name: 'Diakonie Stellenbörse',
    sector: 'pflege-kliniken',
    sectorLabel: { de: 'Pflege & Kliniken', ar: 'التمريض والمستشفيات' },
    perk: { de: 'Tarifgehalt · Internationale Teams', ar: 'راتب نقابي · فرق عمل دولية' },
    description: {
      de: 'Direkte Bewerbung bei Diakonie-Kliniken, Seniorenzentren und Pflegeschulen ohne Vermittlungsgebühren.',
      ar: 'تقديم مباشر لدى مستشفيات ومراكز رعاية Diakonie ومدارس التمريض دون أي رسوم وساطة.',
    },
    url: 'https://www.diakonie.de/jobs',
  },
  {
    id: 'helios',
    name: 'Helios Kliniken',
    sector: 'pflege-kliniken',
    sectorLabel: { de: 'Pflege & Kliniken', ar: 'التمريض والمستشفيات' },
    perk: { de: 'Eigene Bildungszentren · Top-Kliniken', ar: 'مراكز تكوين خاصة · مستشفيات حديثة' },
    description: {
      de: 'Einer der größten Klinikbetreiber Deutschlands mit Ausbildungsplätzen für Pflegefachleute, OTA, ATA und Physiotherapie.',
      ar: 'واحدة من أكبر شبكات المستشفيات في ألمانيا توفر مقاعد تكوين في التمريض وOTA وATA والعلاج الطبيعي.',
    },
    url: 'https://www.helios-gesundheit.de/karriere/',
  },
  {
    id: 'sana',
    name: 'Sana Kliniken',
    sector: 'pflege-kliniken',
    sectorLabel: { de: 'Pflege & Kliniken', ar: 'التمريض والمستشفيات' },
    perk: { de: 'Internationale Bewerber willkommen', ar: 'يرحبون بالمترشحين الدوليين' },
    description: {
      de: 'Direkte Karriere-Plattform für Pflegeausbildung, Anerkennungsprogramme und Klinikberufe in über 50 Krankenhäusern.',
      ar: 'بوابة توظيف وتكوين مباشرة في أكثر من 50 مستشفى مع برامج مواكبة واعتراف بالشهادات.',
    },
    url: 'https://www.sana.de/karriere',
  },
  {
    id: 'asklepios',
    name: 'Asklepios Kliniken',
    sector: 'pflege-kliniken',
    sectorLabel: { de: 'Pflege & Kliniken', ar: 'التمريض والمستشفيات' },
    perk: { de: 'Eigene Pflegeschulen · Übernahmegarantie', ar: 'مدارس تمريض خاصة · فرص تثبيت عالية' },
    description: {
      de: 'Ausbildung in Pflege, Operationstechnik und Therapie direkt beim Klinikverbund mit strukturierter Einarbeitung.',
      ar: 'تكوين مهني في التمريض وتقنيات العمليات مباشرة لدى مجموعة Asklepios مع تأطير منظم.',
    },
    url: 'https://www.asklepios.com/konzern/karriere/',
  },
  {
    id: 'korian',
    name: 'Korian Deutschland',
    sector: 'pflege-kliniken',
    sectorLabel: { de: 'Pflege & Kliniken', ar: 'التمريض والمستشفيات' },
    perk: { de: 'Unterstützung bei Wohnung & Visum', ar: 'دعم في السكن وإجراءات التأشيرة' },
    description: {
      de: 'Bundesweiter Anbieter für Pflege & Betreuung mit speziellen Onboarding-Programmen für internationale Azubis.',
      ar: 'مجموعة رعاية صحية كبرى في ألمانيا توفر برامج إدماج خاصة بالمتدربين الدوليين.',
    },
    url: 'https://www.korian.de/karriere/',
  },
  // Hotel & Gastro
  {
    id: 'maritim',
    name: 'Maritim Hotels',
    sector: 'hotel-gastro',
    sectorLabel: { de: 'Hotel & Gastro', ar: 'الفندقة والمطاعم' },
    perk: { de: 'Oft inkl. Personalzimmer & Verpflegung', ar: 'غالباً يشمل سكن الموظفين والوجبات' },
    description: {
      de: 'Renommierte deutsche Hotelkette mit Ausbildungsplätzen in Hotelfach, Küche und Restaurantfach in vielen Großstädten.',
      ar: 'سلسلة فنادق ألمانية مرموقة توفر فرص تكوين في الفندقة والطبخ وخدمة المطاعم في كبرى المدن.',
    },
    url: 'https://www.maritim.de/de/karriere',
  },
  {
    id: 'dorint',
    name: 'Dorint Hotels',
    sector: 'hotel-gastro',
    sectorLabel: { de: 'Hotel & Gastro', ar: 'الفندقة والمطاعم' },
    perk: { de: 'Oft Personalunterkunft · Karrierechancen', ar: 'غالباً سكن للمتدربين · آفاق ترقٍ' },
    description: {
      de: 'Direkte Bewerbung für Hotelfachleute, Köche und Veranstaltungskaufleute an über 60 Standorten.',
      ar: 'تقديم مباشر لتخصصات الفندقة والطبخ وتنظيم الفعاليات في أكثر من 60 فندقاً بألمانيا.',
    },
    url: 'https://karriere.dorint.com/',
  },
  {
    id: 'europapark',
    name: 'Europa-Park (Hotels & Resort)',
    sector: 'hotel-gastro',
    sectorLabel: { de: 'Hotel & Gastro', ar: 'الفندقة والمطاعم' },
    perk: { de: 'Eigene Mitarbeiter-Wohnungen', ar: 'سكن خاص بالعاملين والمتدربين' },
    description: {
      de: 'Deutschlands größter Freizeitpark mit 6 Erlebnishotels – stellt internationale Azubis in Gastronomie, Hotel & Technik ein.',
      ar: 'أكبر منتجع ترفيهي وفندقي في ألمانيا يوفر تكويناً مهنياً في الفندقة والطبخ والتقنية مع سكن للموظفين.',
    },
    url: 'https://jobs.europapark.de/',
  },
  {
    id: 'hogapage',
    name: 'HOGAPAGE',
    sector: 'hotel-gastro',
    sectorLabel: { de: 'Hotel & Gastro', ar: 'الفندقة والمطاعم' },
    perk: { de: 'Filter nach „Personalzimmer“ möglich', ar: 'إمكانية البحث عن عروض تشمل السكن' },
    description: {
      de: 'Spezialisierte Fachjob- und Ausbildungsbörse direkt für Hotels, Restaurants und Catering-Betriebe in Deutschland.',
      ar: 'منصة متخصصة في عروض التكوين والعمل المباشر داخل الفنادق والمطاعم الألمانية.',
    },
    url: 'https://www.hogapage.de/',
  },
  // Handwerk & Technik
  {
    id: 'hwk-radar',
    name: 'HWK Lehrstellenradar',
    sector: 'handwerk-technik',
    sectorLabel: { de: 'Handwerk & Technik', ar: 'الحرف والتقنية' },
    perk: { de: 'Offizielle Handwerkskammern', ar: 'غرف الحرف اليدوية الرسمية' },
    description: {
      de: 'Offizielle Datenbank der deutschen Handwerkskammern für SHK, Elektro, Kfz, Tischlerei, Bau und über 130 Handwerksberufe.',
      ar: 'البوابة الرسمية لغرف الحرف الألمانية للبحث عن مقاعد التكوين في الكهرباء والترصيص والميكانيك والنجارة.',
    },
    url: 'https://www.lehrstellen-radar.de/',
  },
  {
    id: 'ihk-boerse',
    name: 'IHK Lehrstellenbörse',
    sector: 'handwerk-technik',
    sectorLabel: { de: 'Handwerk & Technik', ar: 'الحرف والتقنية' },
    perk: { de: 'Offizielle Industrie- & Handelskammern', ar: 'غرف الصناعة والتجارة الرسمية' },
    description: {
      de: 'Zentrale offizielle Börse der IHK für IT, Industrie, Mechatronik, Logistik, Hotel und kaufmännische Ausbildungen.',
      ar: 'البوابة الرسمية لغرف الصناعة والتجارة الألمانية للتكوين في المعلوميات والصناعة واللوجستيك والإدارة.',
    },
    url: 'https://www.ihk-lehrstellenboerse.de/',
  },
  {
    id: 'handwerk-de',
    name: 'Handwerk.de',
    sector: 'handwerk-technik',
    sectorLabel: { de: 'Handwerk & Technik', ar: 'الحرف والتقنية' },
    perk: { de: 'Berufsporträts & freie Lehrstellen', ar: 'تعريف شامل بالمهن ومقاعد التكوين' },
    description: {
      de: 'Übersicht aller Handwerksberufe mit Ausbildungsvergütung, Anforderungen und direkter Betriebssuche.',
      ar: 'دليل شامل للمهن الحرفية في ألمانيا مع تفاصيل الرواتب والشروط والبحث المباشر عن الشركات.',
    },
    url: 'https://www.handwerk.de/',
  },
  // Logistik & Bahn
  {
    id: 'deutsche-bahn',
    name: 'Deutsche Bahn Karriere',
    sector: 'logistik-bahn',
    sectorLabel: { de: 'Logistik & Bahn', ar: 'اللوجستيك والقطارات' },
    perk: { de: 'Unbefristete Übernahmegarantie · Top-Tarif', ar: 'تثبيت وظيفي بعد التخرج · أجر ممتاز' },
    description: {
      de: 'Über 50 Ausbildungsberufe in Mechatronik, Elektronik, Lokführung, IT und Logistik direkt bei der Deutschen Bahn.',
      ar: 'أكثر من 50 تخصصاً في التكوين المهني (الميكاترونيك، الكهرباء، قيادة القطارات، اللوجستيك والمعلوميات) مباشرة لدى Deutsche Bahn.',
    },
    url: 'https://karriere.deutschebahn.com/karriere-de/Suche',
  },
  {
    id: 'dhl-careers',
    name: 'DHL Group Careers',
    sector: 'logistik-bahn',
    sectorLabel: { de: 'Logistik & Bahn', ar: 'اللوجستيك والقطارات' },
    perk: { de: 'Weltmarktführer · Strukturierte Ausbildung', ar: 'شركة عالمية · تكوين مهني منظم' },
    description: {
      de: 'Direkte Ausbildungsplätze für Fachkraft für Lagerlogistik, Berufskraftfahrer, Mechatronik und IT in ganz Deutschland.',
      ar: 'فرص تكوين مباشرة في اللوجستيك والمستودعات والسياقة المهنية والميكاترونيك لدى مجموعة DHL في ألمانيا.',
    },
    url: 'https://careers.dhl.com/eu/de',
  },
];

export const MOROCCO_GOLDEN_TIPS: MoroccoTipItem[] = [
  {
    id: 'tip-1-cert',
    number: 1,
    title: {
      de: '1. Anerkanntes Sprachzertifikat (telc / Goethe / ÖSD B1–B2)',
      ar: '1. شهادة لغة معترف بها رسمياً (telc / Goethe / ÖSD بمستوى B1–B2)',
    },
    body: {
      de: 'Für das Ausbildungsvisum und fast alle Arbeitgeber brauchst du ein offizielles Zertifikat (Goethe-Institut, telc oder ÖSD). Für Handwerk, Gastronomie und Logistik reicht oft B1; für Pflege, IT und kaufmännische Berufe erhöht B2 deine Chancen massiv.',
      ar: 'للحصول على تأشيرة التكوين المهني وإقناع أرباب العمل، تحتاج إلى شهادة لغة رسمية من معهد غوته أو telc أو ÖSD. يكفي مستوى B1 غالباً للحرف والفندقة واللوجستيك، بينما يرفع مستوى B2 فرصك بقوة في التمريض والمعلوميات والإدارة.',
    },
  },
  {
    id: 'tip-2-zab',
    number: 2,
    title: {
      de: '2. Zeugnis-Anerkennung & Vergleichbarkeit (ZAB)',
      ar: '2. معادلة الشهادات المدرسية والجامعية عبر ZAB',
    },
    body: {
      de: 'Lasse dein marokkanisches Baccalauréat oder deinen Berufs-/Hochschulabschluss rechtzeitig übersetzen und bei Bedarf über die ZAB (Zentralstelle für ausländisches Bildungswesen) bzw. die zuständige Zeugnisanerkennungsstelle prüfen.',
      ar: 'احرص على ترجمة شهادة البكالوريا أو الدبلوم ترجمة محلفة مبكراً والتحقق من معادلتها عبر المكتب المركزي الألماني للشهادات الأجنبية (ZAB) أو جهة الاعتراف المختصة.',
    },
    link: {
      label: { de: 'Offizielle ZAB-Website öffnen', ar: 'فتح الموقع الرسمي لـ ZAB' },
      url: 'https://zab.kmk.org/',
    },
  },
  {
    id: 'tip-3-room',
    number: 3,
    title: {
      de: '3. Im Anschreiben gezielt nach „Personalzimmer“ fragen',
      ar: '3. اسأل بوضوح في رسالة التقديم عن سكن المتدربين (Personalzimmer)',
    },
    body: {
      de: 'Wohnungssuche aus Marokko ist schwierig. Besonders Krankenhäuser, Pflegeheime und Hotels verfügen über günstige Personalzimmer oder Wohnheime. Frage höflich im Anschreiben oder im Interview: „Unterstützen Sie internationale Auszubildende bei der Unterkunft oder bieten Sie ein Personalzimmer an?“',
      ar: 'البحث عن سكن من المغرب صعب في البداية. العديد من المستشفيات ودور الرعاية والفنادق تمتلك غرف سكن للمتدربين (Personalzimmer) بأسعار مناسبة. لا تتردد في السؤال بلباقة في رسالة التقديم أو المقابلة.',
    },
  },
  {
    id: 'tip-4-interview',
    number: 4,
    title: {
      de: '4. Video-Interview professionell auf Deutsch vorbereiten',
      ar: '4. التحضير الاحترافي لمقابلة الفيديو باللغة الألمانية',
    },
    body: {
      de: 'Deutsche Arbeitgeber testen im 15–30-minütigen Video-Gespräch (Zoom/Teams) vor allem deine echte Sprechfähigkeit, Motivation und Zuverlässigkeit. Nutze unseren interaktiven Video-Interview-Trainer in Tab 6, um die 15 wichtigsten Fragen flüssig und sicher zu trainieren.',
      ar: 'يركز أرباب العمل الألمان في مقابلة الفيديو (15 إلى 30 دقيقة عبر Zoom أو Teams) على قدرتك الفعلية على التواصل باللغة الألمانية وجديتك وحماسك للمهنة. استعمل مدرب المقابلات في التبويب 6 للتدرب على أهم 15 سؤالاً.',
    },
  },
  {
    id: 'tip-5-fraud',
    number: 5,
    title: {
      de: '5. Schutz vor Betrug – Niemals für einen Ausbildungsvertrag zahlen!',
      ar: '5. احمِ نفسك من النصب — لا تدفع أي مبلغ مقابل عقد تكوين مهني!',
    },
    body: {
      de: 'Ein Ausbildungsvertrag in Deutschland ist IMMER kostenlos. Seriöse Arbeitgeber, AHK, ZAV, THAMM Plus und ANAPEC verlangen niemals Vermittlungsgebühren. Breche sofort den Kontakt ab, wenn jemand Geld für „garantierte Verträge“ oder „schnelle Visa-Termine“ fordert.',
      ar: 'عقد التكوين المهني في ألمانيا مجاني دائماً 100%. أرباب العمل الموثوقون وبرامج AHK وZAV وTHAMM Plus وANAPEC لا يطلبون أبداً مالاً مقابل عقد. أوقف التواصل فوراً مع أي وسيط يطلب نقوداً مقابل «عقد مضمون» أو «موعد فيزا سريع».',
    },
  },
];

export const PORTAL_CATEGORIES: { id: PortalCategoryId; label: BilingualText }[] = [
  { id: 'alle', label: { de: 'Alle Kategorien', ar: 'جميع الفئات' } },
  { id: 'regierung', label: { de: 'Regierung & Info', ar: 'بوابات حكومية ورسمية' } },
  { id: 'ausbildung-jobs', label: { de: 'Ausbildung & Jobs', ar: 'التكوين المهني والوظائف' } },
  { id: 'spezial', label: { de: 'Pflege & Hotel', ar: 'بوابات التمريض والفندقة' } },
  { id: 'studium', label: { de: 'Studium & Stipendien', ar: 'الدراسة والمنح' } },
  { id: 'visum', label: { de: 'Visum & Botschaft', ar: 'التأشيرة والسفارة' } },
];

export const VERIFIED_PORTALS: VerifiedPortalItem[] = [
  // Kategorie 1: Offizielle Regierungs- & Infoportale
  {
    id: 'make-it-home',
    name: 'Make it in Germany',
    category: 'regierung',
    categoryLabel: { de: 'Regierungs- & Infoportal', ar: 'بوابة حكومية رسمية' },
    sectorBadge: { de: 'Bundesregierung', ar: 'الحكومة الألمانية' },
    description: {
      de: 'Das offizielle Portal der Bundesregierung für Fachkräfte, Auszubildende und Studierende aus dem Ausland.',
      ar: 'البوابة الرسمية للحكومة الألمانية للتكوين المهني والعمل والدراسة للأجانب.',
    },
    url: 'https://www.make-it-in-germany.com/de/',
  },
  {
    id: 'make-it-jobs',
    name: 'Make it in Germany – Jobbörse',
    category: 'regierung',
    categoryLabel: { de: 'Regierungs- & Infoportal', ar: 'بوابة حكومية رسمية' },
    sectorBadge: { de: 'Offizielle Jobbörse', ar: 'عروض عمل دولية' },
    description: {
      de: 'Geprüfte Stellenangebote deutscher Unternehmen, die gezielt internationale Bewerber suchen.',
      ar: 'عروض عمل وتكوين موثوقة من شركات ألمانية تبحث تحديداً عن مترشحين دوليين.',
    },
    url: 'https://www.make-it-in-germany.com/de/arbeiten-in-deutschland/jobboerse',
  },
  {
    id: 'arbeitsagentur',
    name: 'Bundesagentur für Arbeit',
    category: 'regierung',
    categoryLabel: { de: 'Regierungs- & Infoportal', ar: 'بوابة حكومية رسمية' },
    sectorBadge: { de: 'Staatliche Arbeitsagentur', ar: 'وكالة العمل الاتحادية' },
    description: {
      de: 'Zentrale staatliche Behörde für Arbeitsmarkt, Berufsberatung, Ausbildung und Arbeitsmarktzulassung.',
      ar: 'المؤسسة الحكومية المركزية لسوق العمل والتوجيه المهني والتكوين في ألمانيا.',
    },
    url: 'https://www.arbeitsagentur.de/',
  },
  {
    id: 'arbeitsagentur-jobsuche',
    name: 'Bundesagentur – Jobsuche',
    category: 'regierung',
    categoryLabel: { de: 'Regierungs- & Infoportal', ar: 'بوابة حكومية رسمية' },
    sectorBadge: { de: 'Größte Stellenbörse', ar: 'أكبر محرك بحث للوظائف' },
    description: {
      de: 'Deutschlands größte offizielle Suchmaschine für Ausbildungsplätze, Jobs und Praktika nach Beruf und Ort.',
      ar: 'أكبر محرك بحث رسمي لمقاعد التكوين المهني والوظائف في جميع المدن الألمانية.',
    },
    url: 'https://www.arbeitsagentur.de/jobsuche/',
  },
  {
    id: 'azubiwelt',
    name: 'AzubiWelt (Bundesagentur)',
    category: 'regierung',
    categoryLabel: { de: 'Regierungs- & Infoportal', ar: 'بوابة حكومية رسمية' },
    sectorBadge: { de: 'Ausbildung', ar: 'التكوين المهني' },
    description: {
      de: 'Offizielle Ausbildungs-Plattform und App der Bundesagentur für Arbeit mit direkter Suche nach Lehrstellen.',
      ar: 'المنصة الرسمية لوكالة العمل الألمانية لاكتشاف المهن والبحث عن مقاعد التكوين المهني.',
    },
    url: 'https://www.arbeitsagentur.de/bildung/ausbildung/azubiWelt',
  },
  {
    id: 'berufenet',
    name: 'BERUFENET',
    category: 'regierung',
    categoryLabel: { de: 'Regierungs- & Infoportal', ar: 'بوابة حكومية رسمية' },
    sectorBadge: { de: 'Berufslexikon', ar: 'موسوعة المهن' },
    description: {
      de: 'Ausführliche offizielle Steckbriefe zu allen 320+ anerkannten Ausbildungsberufen inkl. Gehalt und Inhalten.',
      ar: 'بطاقات رسمية مفصلة لأكثر من 320 مهنة معترف بها في ألمانيا مع الرواتب والمهام.',
    },
    url: 'https://web.arbeitsagentur.de/berufenet/',
  },
  {
    id: 'anerkennung-de',
    name: 'Anerkennung in Deutschland',
    category: 'regierung',
    categoryLabel: { de: 'Regierungs- & Infoportal', ar: 'بوابة حكومية رسمية' },
    sectorBadge: { de: 'Anerkennung / الاعتراف', ar: 'الاعتراف بالشهادات' },
    description: {
      de: 'Offizieller Anerkennungs-Finder: Prüfe in 2 Minuten, welche deutsche Stelle für deinen Abschluss zuständig ist.',
      ar: 'البوابة الرسمية للتحقق من إجراءات الاعتراف بالشهادات الأجنبية وتحديد الجهة المختصة.',
    },
    url: 'https://www.anerkennung-in-deutschland.de/',
  },
  {
    id: 'wir-sind-bund',
    name: 'Wir sind Bund',
    category: 'regierung',
    categoryLabel: { de: 'Regierungs- & Infoportal', ar: 'بوابة حكومية رسمية' },
    sectorBadge: { de: 'Öffentlicher Dienst', ar: 'القطاع العام الألماني' },
    description: {
      de: 'Ausbildungs- und Duales-Studium-Angebote bei deutschen Bundesbehörden und öffentlichen Institutionen.',
      ar: 'فرص التكوين المهني والدراسة المزدوجة في المؤسسات والإدارات الاتحادية الألمانية.',
    },
    url: 'https://www.wir-sind-bund.de/',
  },

  // Kategorie 2: Große Ausbildungs- & Jobbörsen
  {
    id: 'aubi-plus',
    name: 'AUBI-plus',
    category: 'ausbildung-jobs',
    categoryLabel: { de: 'Ausbildungs- & Jobbörse', ar: 'بوابة التكوين والوظائف' },
    sectorBadge: { de: 'Ausbildung & Duales Studium', ar: 'تكوين ودراسة مزدوجة' },
    description: {
      de: 'Sehr übersichtliche Börse für Ausbildungsplätze und duale Studiengänge mit detaillierten Firmenprofilen.',
      ar: 'بوابة واضحة جداً للبحث عن مقاعد التكوين المهني والدراسة المزدوجة مع معلومات الشركات.',
    },
    url: 'https://www.aubi-plus.de/',
  },
  {
    id: 'azubiyo',
    name: 'AZUBIYO',
    category: 'ausbildung-jobs',
    categoryLabel: { de: 'Ausbildungs- & Jobbörse', ar: 'بوابة التكوين والوظائف' },
    sectorBadge: { de: 'Matching & Ausbildung', ar: 'توجيه وتكوين' },
    description: {
      de: 'Finde passende Ausbildungsplätze inkl. kostenlosem Berufswahltest und direkten Bewerbungslinks.',
      ar: 'منصة للبحث عن مقاعد التكوين المهني مع اختبار مجاني لاختيار المهنة المناسبة.',
    },
    url: 'https://www.azubiyo.de/',
  },
  {
    id: 'ausbildung-de',
    name: 'Ausbildung.de',
    category: 'ausbildung-jobs',
    categoryLabel: { de: 'Ausbildungs- & Jobbörse', ar: 'بوابة التكوين والوظائف' },
    sectorBadge: { de: 'Top Ausbildungsportal', ar: 'أشهر بوابة تكوين' },
    description: {
      de: 'Großes Portal mit aktuellen Ausbildungsstellen, Gehaltsvergleichen und Bewerbungstipps für alle Branchen.',
      ar: 'بوابة كبرى لعروض التكوين المهني مع مقارنة الرواتب ونصائح التقديم لجميع القطاعات.',
    },
    url: 'https://www.ausbildung.de/',
  },
  {
    id: 'planet-beruf',
    name: 'planet-beruf.de',
    category: 'ausbildung-jobs',
    categoryLabel: { de: 'Ausbildungs- & Jobbörse', ar: 'بوابة التكوين والوظائف' },
    sectorBadge: { de: 'Berufsorientierung', ar: 'التوجيه المهني' },
    description: {
      de: 'Portal der Bundesagentur für Arbeit speziell für Bewerbungstraining, Berufswahl und Einstieg in die Ausbildung.',
      ar: 'منصة تابعة لوكالة العمل الألمانية للتدرب على التقديم واختيار التخصص المهني المناسب.',
    },
    url: 'https://planet-beruf.de/',
  },
  {
    id: 'stepstone',
    name: 'StepStone Deutschland',
    category: 'ausbildung-jobs',
    categoryLabel: { de: 'Ausbildungs- & Jobbörse', ar: 'بوابة التكوين والوظائف' },
    sectorBadge: { de: 'Fachkräfte & Jobs', ar: 'وظائف الكفاءات' },
    description: {
      de: 'Führende Jobbörse für Fachkräfte, Hochschulabsolventen, IT, Ingenieurwesen und kaufmännische Berufe.',
      ar: 'منصة رائدة لفرص العمل للخريجين والكفاءات في المعلوميات والهندسة والإدارة.',
    },
    url: 'https://www.stepstone.de/',
  },
  {
    id: 'indeed-de',
    name: 'Indeed Deutschland',
    category: 'ausbildung-jobs',
    categoryLabel: { de: 'Ausbildungs- & Jobbörse', ar: 'بوابة التكوين والوظائف' },
    sectorBadge: { de: 'Job-Suchmaschine', ar: 'محرك بحث للوظائف' },
    description: {
      de: 'Bündelt aktuelle Stellenanzeigen und Ausbildungsangebote aus tausenden deutschen Firmen-Websites.',
      ar: 'يجمع أحدث إعلانات العمل والتكوين المهني من آلاف مواقع الشركات الألمانية.',
    },
    url: 'https://de.indeed.com/',
  },

  // Kategorie 3: Branchen-Spezialbörsen (Pflege & Hotel)
  {
    id: 'pflegeausbildung-net',
    name: 'Pflegeausbildung.net',
    category: 'spezial',
    categoryLabel: { de: 'Branchen-Spezialbörse', ar: 'بوابة قطاعية متخصصة' },
    sectorBadge: { de: 'Pflege · Bundesportal', ar: 'التمريض · بوابة رسمية' },
    description: {
      de: 'Offizielle Informationsplattform des Bundes zur generalistischen Pflegeausbildung, Finanzierung und Pflegeschulen.',
      ar: 'البوابة الرسمية للتعريف بتكوين التمريض العام في ألمانيا والمدارس والتمويل.',
    },
    url: 'https://www.pflegeausbildung.net/',
  },
  {
    id: 'medi-karriere',
    name: 'Medi-Karriere',
    category: 'spezial',
    categoryLabel: { de: 'Branchen-Spezialbörse', ar: 'بوابة قطاعية متخصصة' },
    sectorBadge: { de: 'Medizin & Gesundheit', ar: 'الطب والصحة' },
    description: {
      de: 'Fachportal für Pflegefachkräfte, OTA/ATA, MFA, Physiotherapie und medizinische Ausbildungsberufe.',
      ar: 'بوابة متخصصة في مهن التمريض والعلاج الطبيعي وتقنيات العمليات والمهن الصحية.',
    },
    url: 'https://www.medi-karriere.de/',
  },
  {
    id: 'hotelcareer',
    name: 'Hotelcareer',
    category: 'spezial',
    categoryLabel: { de: 'Branchen-Spezialbörse', ar: 'بوابة قطاعية متخصصة' },
    sectorBadge: { de: 'Hotel & Gastronomie', ar: 'الفندقة والمطاعم' },
    description: {
      de: 'Spezialisierte Job- und Ausbildungsbörse für Top-Hotels, Resorts und Gastronomie in ganz Deutschland.',
      ar: 'بوابة متخصصة لفرص التكوين والعمل في الفنادق والمنتجعات والمطاعم بألمانيا.',
    },
    url: 'https://www.hotelcareer.de/',
  },

  // Kategorie 4: Studium & Stipendien
  {
    id: 'daad',
    name: 'DAAD – Deutscher Akademischer Austauschdienst',
    category: 'studium',
    categoryLabel: { de: 'Studium & Stipendien', ar: 'الدراسة والمنح' },
    sectorBadge: { de: 'Stipendien & Studium', ar: 'المنح والدراسة' },
    description: {
      de: 'Offizielle Stipendiendatenbank, Studiengangs-Suche und Zulassungsregeln für internationale Studierende.',
      ar: 'الجهة الرسمية الأولى للمنح الدراسية والبحث عن الجامعات وشروط القبول في ألمانيا.',
    },
    url: 'https://www.daad.de/de/',
  },
  {
    id: 'hochschulkompass',
    name: 'Hochschulkompass',
    category: 'studium',
    categoryLabel: { de: 'Studium & Stipendien', ar: 'الدراسة والمنح' },
    sectorBadge: { de: 'Alle 21.000+ Studiengänge', ar: 'دليل جميع التخصصات الجامعية' },
    description: {
      de: 'Vollständiges Verzeichnis aller staatlichen und anerkannten Studiengänge in Deutschland (Bachelor, Master, Dual).',
      ar: 'الدليل الرسمي الكامل لجميع التخصصات الجامعية المعتمدة في ألمانيا (بكالوريوس، ماستر، مزدوج).',
    },
    url: 'https://www.hochschulkompass.de/',
  },
  {
    id: 'uni-assist',
    name: 'uni-assist e.V.',
    category: 'studium',
    categoryLabel: { de: 'Studium & Stipendien', ar: 'الدراسة والمنح' },
    sectorBadge: { de: 'Bewerbungsportal', ar: 'بوابة التقديم الجامعي' },
    description: {
      de: 'Zentrale Prüf- und Bewerbungsstelle für internationale Studienbewerber bei über 170 deutschen Hochschulen.',
      ar: 'المنصة المركزية لفحص الشهادات والتقديم لأكثر من 170 جامعة ألمانية.',
    },
    url: 'https://www.uni-assist.de/',
  },
  {
    id: 'study-in-germany',
    name: 'Study in Germany',
    category: 'studium',
    categoryLabel: { de: 'Studium & Stipendien', ar: 'الدراسة والمنح' },
    sectorBadge: { de: 'Studien-Ratgeber', ar: 'دليل الدراسة الرسمي' },
    description: {
      de: 'Offizieller Leitfaden zu Studienplanung, Finanzierung, Sperrkonto, Wohnheimen und Studentenleben.',
      ar: 'الدليل الرسمي الشامل لتخطيط الدراسة والتمويل والحساب المغلق والسكن الجامعي.',
    },
    url: 'https://www.study-in-germany.de/de/',
  },
  {
    id: 'anabin',
    name: 'anabin Datenbank (KMK)',
    category: 'studium',
    categoryLabel: { de: 'Studium & Stipendien', ar: 'الدراسة والمنح' },
    sectorBadge: { de: 'Zeugnisbewertung', ar: 'تقييم الشهادات' },
    description: {
      de: 'Offizielle Datenbank der Kultusministerkonferenz zur Bewertung ausländischer Schul- und Hochschulabschlüsse.',
      ar: 'قاعدة البيانات الرسمية للتحقق من الاعتراف بالبكالوريا والجامعات والشهادات الأجنبية في ألمانيا.',
    },
    url: 'https://anabin.kmk.org/',
  },

  // Kategorie 5: Visum & Botschaft (Fokus Marokko)
  {
    id: 'visum-navigator',
    name: 'Auswärtiges Amt – Visum-Navigator',
    category: 'visum',
    categoryLabel: { de: 'Visum & Botschaft', ar: 'التأشيرة والسفارة' },
    sectorBadge: { de: 'Auswärtiges Amt', ar: 'وزارة الخارجية الألمانية' },
    description: {
      de: 'Offizielles Online-Portal des Auswärtigen Amts zur Prüfung des richtigen Visums und digitaler Antragstellung.',
      ar: 'البوابة الرقمية الرسمية لوزارة الخارجية الألمانية لمعرفة نوع التأشيرة المناسب وتجهيز الطلب.',
    },
    url: 'https://digital.diplo.de/',
  },
  {
    id: 'botschaft-rabat',
    name: 'Deutsche Botschaft Rabat',
    category: 'visum',
    categoryLabel: { de: 'Visum & Botschaft', ar: 'التأشيرة والسفارة' },
    sectorBadge: { de: 'Fokus Marokko', ar: 'خاص بالمغرب' },
    description: {
      de: 'Aktuelle Merkblätter für Ausbildungs-, Studien-, Arbeits- und Chancenkarten-Visa direkt für Antragsteller in Marokko.',
      ar: 'اللوائح والوثائق الرسمية المحدّثة لتأشيرات التكوين والدراسة والعمل للمتقدمين من المغرب.',
    },
    url: 'https://rabat.diplo.de/',
  },
  {
    id: 'tlscontact-ma',
    name: 'TLScontact Marokko',
    category: 'visum',
    categoryLabel: { de: 'Visum & Botschaft', ar: 'التأشيرة والسفارة' },
    sectorBadge: { de: 'Terminvergabe Marokko', ar: 'حجز المواعيد بالمغرب' },
    description: {
      de: 'Offizieller externer Dienstleister für die Terminbuchung und Einreichung von Visumsanträgen in Marokko.',
      ar: 'الوسيط الرسمي المعتمد لحجز مواعيد وإيداع ملفات التأشيرة الألمانية في المغرب.',
    },
    url: 'https://visas-de.tlscontact.com/',
  },
];

export const OFFICIAL_ADDRESSES: OfficialAddressItem[] = [
  {
    id: 'embassy-rabat',
    name: {
      de: 'Deutsche Botschaft in Rabat',
      ar: 'السفارة الألمانية بالرباط',
    },
    country: 'Marokko',
    city: 'Rabat',
    address: '7, Zankat Madnine, B.P. 235, 10000 Rabat, Marokko',
    role: {
      de: 'Zuständig für nationale Visa (Ausbildung, Studium, Arbeit, Familiennachzug), Legalisationen und konsularische Dienste in Marokko.',
      ar: 'الجهة الرسمية المختصة بتأشيرات التكوين المهني والدراسة والعمل والتجمع العائلي والمصادقات القنصلية بالمغرب.',
    },
    website: 'https://rabat.diplo.de/',
  },
  {
    id: 'goethe-rabat',
    name: {
      de: 'Goethe-Institut Marokko (Rabat)',
      ar: 'معهد غوته بالمغرب (الرباط)',
    },
    country: 'Marokko',
    city: 'Rabat',
    address: '7, Rue Sanaa, 10000 Rabat, Marokko',
    role: {
      de: 'Offizielle Deutschkurse und weltweit anerkannte Goethe-Zertifikat-Prüfungen (A1 bis C2) sowie Vorintegration.',
      ar: 'دورات اللغة الألمانية الرسمية وامتحانات معهد غوته المعترف بها دولياً (A1 إلى C2) وبرامج التحضير قبل السفر.',
    },
    website: 'https://www.goethe.de/ins/ma/de/index.html',
  },
  {
    id: 'goethe-casablanca',
    name: {
      de: 'Goethe-Institut Marokko (Casablanca)',
      ar: 'معهد غوته بالمغرب (الدار البيضاء)',
    },
    country: 'Marokko',
    city: 'Casablanca',
    address: '11, Place du 16 Novembre, 20000 Casablanca, Marokko',
    role: {
      de: 'Zentrale Prüfungs- und Sprachkursstelle des Goethe-Instituts in Casablanca für A1–C2-Zertifikate und Kulturprogramme.',
      ar: 'مركز معهد غوته بالدار البيضاء لدورات اللغة الألمانية وامتحانات الشهادات الرسمية A1–C2.',
    },
    website: 'https://www.goethe.de/ins/ma/de/index.html',
  },
  {
    id: 'ahk-casablanca',
    name: {
      de: 'AHK Marokko (Deutsche Auslandshandelskammer)',
      ar: 'غرفة التجارة والصناعة الألمانية بالمغرب (AHK)',
    },
    country: 'Marokko',
    city: 'Casablanca',
    address:
      'Lot. El Manar, Villa 18, Rue Ahmed Ben Taher El Menjra, Quartier El Hank, 20160 Casablanca, Marokko',
    role: {
      de: 'Bilaterale Wirtschaftskammer & Anlaufstelle für das Programm African Skills 4 Germany (AS4G) sowie Fachkräfte- und Ausbildungsprojekte.',
      ar: 'الغرفة الاقتصادية الألمانية-المغربية والمقر الرسمي لبرنامج African Skills 4 Germany ومشاريع التكوين المهني.',
    },
    website: 'https://marokko.ahk.de/',
  },
  {
    id: 'ba-nuernberg',
    name: {
      de: 'Bundesagentur für Arbeit (Zentrale)',
      ar: 'وكالة العمل الاتحادية الألمانية (المقر المركزي)',
    },
    country: 'Deutschland',
    city: 'Nürnberg',
    address: 'Regensburger Straße 104, 90478 Nürnberg, Deutschland',
    role: {
      de: 'Zentrale Arbeitsmarktbehörde Deutschlands: Vorabzustimmungen, Arbeitsmarktzulassung, Berufsberatung und Stellenportal.',
      ar: 'الهيئة المركزية لسوق العمل في ألمانيا المسؤولة عن الموافقات المسبقة وتصاريح سوق العمل والتوجيه المهني.',
    },
    website: 'https://www.arbeitsagentur.de/',
  },
  {
    id: 'zav-bonn',
    name: {
      de: 'Zentrale Auslands- und Fachvermittlung (ZAV)',
      ar: 'الوكالة المركزية للتوظيف الدولي (ZAV)',
    },
    country: 'Deutschland',
    city: 'Bonn',
    address: 'Villemombler Straße 76, 53123 Bonn, Deutschland',
    role: {
      de: 'Spezialisierte Fachstelle für internationale Bewerber: kostenlose Vermittlung in Ausbildung & Arbeit und Beratung zur Einreise.',
      ar: 'المؤسسة المتخصصة في استقطاب ومواكبة المترشحين الدوليين للتكوين المهني والعمل مجاناً في ألمانيا.',
    },
    website: 'https://www.arbeitsagentur.de/vor-ort/zav/startseite',
  },
  {
    id: 'uni-assist-berlin',
    name: {
      de: 'uni-assist e.V.',
      ar: 'مؤسسة uni-assist لتقييم طلبات الدراسة',
    },
    country: 'Deutschland',
    city: 'Berlin',
    address: 'Geneststraße 5, 10829 Berlin, Deutschland',
    role: {
      de: 'Zentrale Vorprüfungsstelle für internationale Studienbewerbungen und Ausstellung von Vorprüfungsdokumentationen (VPD).',
      ar: 'الهيئة المركزية لفحص الشهادات الأجنبية وإرسال ملفات التقديم للجامعات الألمانية.',
    },
    website: 'https://www.uni-assist.de/',
  },
  {
    id: 'daad-bonn',
    name: {
      de: 'DAAD Zentrale (Deutscher Akademischer Austauschdienst)',
      ar: 'المقر المركزي للهيئة الألمانية للتبادل الأكاديمي (DAAD)',
    },
    country: 'Deutschland',
    city: 'Bonn',
    address: 'Kennedyallee 50, 53175 Bonn, Deutschland',
    role: {
      de: 'Weltweit größte Förderorganisation für den internationalen Austausch von Studierenden und Wissenschaftlern inkl. Stipendien.',
      ar: 'أكبر مؤسسة ألمانية للمنح الدراسية وتوجيه الطلبة الدوليين نحو الجامعات الألمانية.',
    },
    website: 'https://www.daad.de/de/',
  },
  {
    id: 'zab-bonn',
    name: {
      de: 'ZAB – Zentralstelle für ausländisches Bildungswesen',
      ar: 'المكتب المركزي لتقييم الشهادات الأجنبية (ZAB)',
    },
    country: 'Deutschland',
    city: 'Bonn',
    address: 'Graurheindorfer Straße 157, 53117 Bonn, Deutschland',
    role: {
      de: 'Ausstellung der offiziellen Zeugnisbewertung für ausländische Hochschulabschlüsse und Betreiber der anabin-Datenbank.',
      ar: 'الجهة الرسمية المكلفة بإصدار شهادة تقييم الدبلومات الأجنبية وتسيير قاعدة بيانات anabin.',
    },
    website: 'https://zab.kmk.org/',
  },
];

export const APPLICATION_CHECKLIST_ITEMS: StudyChecklistItem[] = [
  {
    id: 'app-passport',
    label: { de: 'Gültiger Reisepass (mind. 12 Monate gültig)', ar: 'جواز سفر ساري المفعول (لمدة لا تقل عن 12 شهراً)' },
    hint: { de: 'Klare Farbkopie der Datenseite als PDF bereithalten.', ar: 'احتفظ بنسخة PDF ملونة وواضحة لصفحة البيانات.' },
  },
  {
    id: 'app-diplomas',
    label: { de: 'Schulzeugnisse / Baccalauréat (beglaubigt & übersetzt)', ar: 'الشهادات المدرسية والبكالوريا (مصادق عليها ومترجمة)' },
    hint: { de: 'Immer als zusammenhängende, sauber benannte PDF-Datei speichern.', ar: 'احفظها في ملف PDF واحد منظم وباسم واضح.' },
  },
  {
    id: 'app-lang',
    label: { de: 'Offizielles B1- oder B2-Deutschzertifikat (Goethe / telc / ÖSD)', ar: 'شهادة لغة ألمانية رسمية B1 أو B2 (غوته / telc / ÖSD)' },
    hint: { de: 'Wichtigstes Qualitätsmerkmal für Arbeitgeber und Visumsstelle.', ar: 'أهم وثيقة لإقناع رب العمل والسفارة الألمانية.' },
  },
  {
    id: 'app-cv',
    label: { de: 'Tabellarischer Lebenslauf nach deutschem Standard', ar: 'سيرة ذاتية احترافية وفق المعيار الألماني (Lebenslauf)' },
    hint: { de: 'Lückenlos, maximal 2 Seiten, seriöses Bewerbungsfoto optional.', ar: 'مرتبة بدون فجوات زمنية في صفحتين كحد أقصى.' },
  },
  {
    id: 'app-cover',
    label: { de: 'Individuelles Anschreiben / Motivationsschreiben', ar: 'رسالة تقديم وتحفيز مخصصة لكل شركة (Anschreiben)' },
    hint: { de: 'Auf den konkreten Betrieb beziehen und bei Bedarf nach Personalzimmer fragen.', ar: 'خصّص الرسالة لكل مؤسسة واسأل عند الحاجة عن السكن.' },
  },
  {
    id: 'app-recognition',
    label: { de: 'Zeugnis-Anerkennung / ZAB-Prüfung (falls erforderlich)', ar: 'معادلة الشهادات / تقييم ZAB (عند الحاجة)' },
    hint: { de: 'Besonders wichtig für Pflege, reglementierte Berufe und Studium.', ar: 'ضرورية خاصة في التمريض والمهن المقننة والدراسة.' },
  },
  {
    id: 'app-visa',
    label: { de: 'Visum-Termin & vollständige Botschafts-Unterlagen (Rabat)', ar: 'موعد التأشيرة وتجهيز ملف السفارة الألمانية بالرباط' },
    hint: { de: 'Ausbildungsvertrag / Zulassung, Krankenversicherung & Nachweise vollständig prüfen.', ar: 'تأكد من اكتمال عقد التكوين أو القبول الجامعي والتأمين الصحي.' },
  },
];

export const INTERVIEW_SECTORS: { id: InterviewSectorId; label: BilingualText }[] = [
  { id: 'alle', label: { de: 'Alle Branchen', ar: 'جميع المجالات' } },
  { id: 'pflege', label: { de: 'Pflege & Gesundheit', ar: 'التمريض والصحة' } },
  { id: 'hotel', label: { de: 'Hotel & Gastronomie', ar: 'الفندقة والمطاعم' } },
  { id: 'handwerk', label: { de: 'Handwerk & Technik', ar: 'الحرف والتقنية' } },
  { id: 'it-buero', label: { de: 'IT & Büro', ar: 'المعلوميات والمكتب' } },
];

export const INTERVIEW_QUESTIONS: InterviewQuestionItem[] = [
  {
    id: 'iq-01',
    number: 1,
    sectors: ['pflege', 'hotel', 'handwerk', 'it-buero'],
    sectorLabel: { de: 'Alle Branchen · Klassiker', ar: 'جميع المجالات · سؤال أساسي' },
    questionDe: 'Erzählen Sie bitte etwas über sich!',
    questionAr: 'حدّثنا من فضلك قليلاً عن نفسك!',
    psychologyDe:
      'Der Arbeitgeber prüft deinen ersten Eindruck, deine Sprachflüssigkeit auf Deutsch und ob du dich strukturiert (Gegenwart → Erfahrung → Ziel) vorstellen kannst.',
    psychologyAr:
      'يختبر رب العمل الانطباع الأول، وطلاقتك في الألمانية، وقدرتك على تقديم نفسك بشكل منظم (الاسم والدراسة ← التجربة ← الهدف).',
    modelAnswerDe:
      'Vielen Dank für die Einladung! Mein Name ist Youssef, ich bin 21 Jahre alt und komme aus Marokko. Ich habe mein Baccalauréat abgeschlossen und lerne seit über einem Jahr intensiv Deutsch – aktuell habe ich das B1/B2-Zertifikat. Durch Praktika habe ich gemerkt, wie gern ich praktisch und im Team arbeite. Deshalb möchte ich jetzt meine Ausbildung bei Ihnen in Deutschland starten.',
    proTipDe: 'Bleibe bei 60–90 Sekunden und erzähle nicht deinen gesamten Lebenslauf ab der Grundschule.',
    proTipAr: 'التزم بمدة 60 إلى 90 ثانية ولا تسرد تفاصيل طفولتك؛ ركز على ما يهم المهنة.',
    arabicExplanation:
      'هذا السؤال هو بوابة المقابلة. قسّم إجابتك إلى 3 أجزاء قصيرة: 1) من أنت وما مستواك اللغوي والدراسي، 2) تجربة عملية أو صفة قوية لديك، 3) لماذا تتقدم لهذا التكوين بالضبط.',
    vocabHelp: [
      { de: 'die Einladung', ar: 'الدعوة' },
      { de: 'intensiv lernen', ar: 'التعلم بشكل مكثف' },
      { de: 'im Team arbeiten', ar: 'العمل ضمن فريق' },
      { de: 'die Ausbildung starten', ar: 'بدء التكوين المهني' },
    ],
    keywords: ['Name', 'Marokko', 'Deutsch', 'B1', 'B2', 'Ausbildung', 'Team', 'Praktikum'],
  },
  {
    id: 'iq-02',
    number: 2,
    sectors: ['pflege', 'hotel', 'handwerk', 'it-buero'],
    sectorLabel: { de: 'Alle Branchen · Motivation', ar: 'جميع المجالات · الدافع المهني' },
    questionDe: 'Warum möchten Sie genau diese Ausbildung machen?',
    questionAr: 'لماذا تريد بالضبط اختيار هذا التخصص في التكوين المهني؟',
    psychologyDe:
      'Der Betrieb will sicherstellen, dass du den Beruf wirklich kennst und die 3 Jahre motiviert durchhältst (Abbruchrisiko minimieren).',
    psychologyAr:
      'يريد رب العمل التأكد من أنك تعرف طبيعة المهنة فعلاً ولن تنسحب أثناء سنوات التكوين الثلاث.',
    modelAnswerDe:
      'Dieser Beruf verbindet genau das, was mir am meisten Spaß macht: praktische Arbeit, Verantwortung und direkten Kontakt mit Menschen beziehungsweise moderner Technik. Ich habe mich genau über die Aufgaben und die Berufsschule informiert und sehe darin eine langfristige Zukunftsperspektive.',
    proTipDe: 'Nenne mindestens 2 konkrete Aufgaben aus der Stellenanzeige.',
    proTipAr: 'اذكر مهمتين محددتين من إعلان الوظيفة لتُظهر أنك بحثت جيداً.',
    arabicExplanation:
      'تجنب الإجابات العامة مثل «لأنني أبحث عن عمل فقط». اربط شغفك بمهام المهنة الفعلية واذكر أنك اطّلعت على برنامج التكوين المزدوج (العمل + المدرسة المهنية).',
    vocabHelp: [
      { de: 'Verantwortung übernehmen', ar: 'تحمّل المسؤولية' },
      { de: 'die Berufsschule', ar: 'المدرسة المهنية' },
      { de: 'langfristige Perspektive', ar: 'آفاق مستقبلية بعيدة المدى' },
    ],
    keywords: ['praktisch', 'Verantwortung', 'Aufgaben', 'Berufsschule', 'Zukunft', 'Spaß'],
  },
  {
    id: 'iq-03',
    number: 3,
    sectors: ['pflege', 'hotel', 'handwerk', 'it-buero'],
    sectorLabel: { de: 'Alle Branchen · Deutschland', ar: 'جميع المجالات · ألمانيا' },
    questionDe: 'Warum möchten Sie nach Deutschland kommen und bei uns arbeiten?',
    questionAr: 'لماذا ترغب في المجيء إلى ألمانيا والعمل في مؤسستنا تحديداً؟',
    psychologyDe:
      'Es wird getestet, ob du dich mit dem dualen System und der konkreten Firma beschäftigt hast.',
    psychologyAr:
      'يختبر ما إذا كنت تفهم قيمة النظام المزدوج الألماني وقرأت عن الشركة التي تجري معها المقابلة.',
    modelAnswerDe:
      'Deutschland hat weltweit eines der besten dualen Ausbildungssysteme, weil Theorie und Praxis perfekt verbunden werden. Auf Ihrer Website habe ich gesehen, dass Sie großen Wert auf gute Einarbeitung und Teamarbeit legen – das hat mich sofort überzeugt.',
    proTipDe: 'Erwähne 1 konkretes Detail von der Website des Arbeitgebers (z. B. Standort, Teamgröße oder Auszeichnung).',
    proTipAr: 'اذكر معلومة حقيقية واحدة من موقع الشركة (المدينة، عدد الفروع، قيم الشركة).',
    arabicExplanation:
      'أظهر احترامك لجودة التكوين المهني المزدوج في ألمانيا، ثم امدح جانباً حقيقياً في الشركة نفسها حتى يشعر المحاور أنك مهتم بهم فعلاً.',
    vocabHelp: [
      { de: 'das duale System', ar: 'النظام التكويني المزدوج' },
      { de: 'die Einarbeitung', ar: 'التأطير والإدماج في العمل' },
      { de: 'überzeugen', ar: 'يُقنع' },
    ],
    keywords: ['duale', 'Theorie', 'Praxis', 'Website', 'Einarbeitung', 'Teamarbeit'],
  },
  {
    id: 'iq-04',
    number: 4,
    sectors: ['pflege', 'hotel', 'handwerk', 'it-buero'],
    sectorLabel: { de: 'Alle Branchen · Persönlichkeit', ar: 'جميع المجالات · الشخصية' },
    questionDe: 'Was sind Ihre größten Stärken und was ist eine Schwäche von Ihnen?',
    questionAr: 'ما هي أبرز نقاط قوتك وما هي نقطة ضعف لديك؟',
    psychologyDe:
      'Der Arbeitgeber sucht Ehrlichkeit und Selbstreflexion – keine übertriebene Perfektion.',
    psychologyAr:
      'يبحث رب العمل عن الصدق والوعي بالذات وليس عن شخص يدّعي الكمال.',
    modelAnswerDe:
      'Zu meinen Stärken zählen Pünktlichkeit, Zuverlässigkeit und Hilfsbereitschaft – im Team können sich andere immer auf mich verlassen. Eine Schwäche ist, dass ich bei neuen Aufgaben manchmal noch etwas nervös bin oder Fachwörter nachschlagen muss. Deshalb bereite ich mich immer gut vor und lerne jeden Tag neue Berufsvokabeln.',
    proTipDe: 'Wähle eine echte, aber ungefährliche Schwäche und zeige sofort, wie du daran arbeitest.',
    proTipAr: 'اختر نقطة ضعف حقيقية وغير مؤذية للعمل، واذكر فوراً كيف تعمل على تطويرها.',
    arabicExplanation:
      'في نقاط القوة يقدّر الألمان جداً: الانضباط في الوقت (Pünktlichkeit)، الموثوقية (Zuverlässigkeit)، والعمل الجماعي. وفي نقطة الضعف اربطها دائماً بخطة تحسين عملية.',
    vocabHelp: [
      { de: 'die Pünktlichkeit', ar: 'الالتزام بالوقت' },
      { de: 'die Zuverlässigkeit', ar: 'الموثوقية والجدية' },
      { de: 'daran arbeiten', ar: 'العمل على تحسين ذلك' },
    ],
    keywords: ['Pünktlichkeit', 'Zuverlässigkeit', 'Team', 'Schwäche', 'vorbereiten', 'lernen'],
  },
  {
    id: 'iq-05',
    number: 5,
    sectors: ['pflege', 'hotel'],
    sectorLabel: { de: 'Pflege & Hotel · Arbeitszeiten', ar: 'التمريض والفندقة · أوقات العمل' },
    questionDe: 'In diesem Beruf arbeiten wir im Schichtdienst und auch am Wochenende. Ist das für Sie in Ordnung?',
    questionAr: 'في هذه المهنة نعمل بنظام المناوبات وأحياناً في عطلة نهاية الأسبوع. هل يناسبك ذلك؟',
    psychologyDe:
      'Kliniken und Hotels brauchen verlässliche Planung. Zögerliche Antworten führen oft zur Absage.',
    psychologyAr:
      'المستشفيات والفنادق تعتمد على التزام كامل بجداول المناوبات، والتردد في الإجابة قد يؤدي للرفض.',
    modelAnswerDe:
      'Ja, das ist für mich vollkommen in Ordnung. Ich weiß, dass Patienten beziehungsweise Gäste rund um die Uhr betreut werden müssen. Ich bin flexibel, plane meine Freizeit gut und schätze es sogar, unter der Woche manchmal freie Tage als Ausgleich zu haben.',
    proTipDe: 'Antworte klar und positiv mit „Ja, das ist mir bewusst“ statt „Vielleicht“.',
    proTipAr: 'أجب بوضوح وإيجابية تامة ولا تستخدم عبارات مترددة.',
    arabicExplanation:
      'أكّد أنك تعرف جيداً طبيعة العمل بالمناوبات (صباحي، مسائي، ليلي) وأنك مرن ومنظم، مع الإشارة إلى أن أيام الراحة التعويضية خلال الأسبوع مناسبة لك.',
    vocabHelp: [
      { de: 'der Schichtdienst', ar: 'العمل بنظام المناوبات' },
      { de: 'rund um die Uhr', ar: 'على مدار الساعة' },
      { de: 'der Ausgleich', ar: 'التعويض (أيام راحة بديلة)' },
    ],
    keywords: ['Ordnung', 'flexibel', 'Schichtdienst', 'Wochenende', 'bewusst', 'Ausgleich'],
  },
  {
    id: 'iq-06',
    number: 6,
    sectors: ['pflege', 'hotel', 'handwerk', 'it-buero'],
    sectorLabel: { de: 'Alle Branchen · Unterkunft', ar: 'جميع المجالات · السكن' },
    questionDe: 'Haben Sie sich schon Gedanken über eine Wohnung in Deutschland gemacht?',
    questionAr: 'هل فكرت بالفعل في موضوع السكن في ألمانيا؟',
    psychologyDe:
      'Der Betrieb prüft, ob dein Umzug realistisch geplant ist – und öffnet dir die Tür, nach einem Personalzimmer zu fragen.',
    psychologyAr:
      'يتحقق رب العمل من جدية تخطيطك للانتقال، وهذه فرصتك المثالية للسؤال بلباقة عن سكن المتدربين.',
    modelAnswerDe:
      'Ja, ich habe mich bereits über WG-Zimmer und Wohnheime in Ihrer Stadt informiert. Da die Wohnungssuche aus dem Ausland am Anfang schwierig ist, wollte ich Sie gern fragen: Bieten Sie für internationale Auszubildende ein Personalzimmer an oder können Sie bei der Suche unterstützen?',
    proTipDe: 'Zeige Eigeninitiative UND stelle die Personalzimmer-Frage höflich.',
    proTipAr: 'أظهر أنك بحثت بنفسك أولاً، ثم اطلب بلباقة المساعدة أو غرفة السكن (Personalzimmer).',
    arabicExplanation:
      'هذا السؤال مفتاح مهم جداً للمتقدمين من المغرب. بيّن أنك بحثت عن السكن المشترك (WG) ومساكن الطلبة، ثم اسأل بهدوء هل توفر المؤسسة غرفة للمتدربين في البداية.',
    vocabHelp: [
      { de: 'das Personalzimmer', ar: 'غرفة سكن للموظفين/المتدربين' },
      { de: 'das WG-Zimmer', ar: 'غرفة في سكن مشترك' },
      { de: 'unterstützen', ar: 'يدعم / يساعد' },
    ],
    keywords: ['WG', 'Wohnheim', 'informiert', 'Personalzimmer', 'unterstützen', 'Ausland'],
  },
  {
    id: 'iq-07',
    number: 7,
    sectors: ['pflege', 'hotel', 'handwerk', 'it-buero'],
    sectorLabel: { de: 'Alle Branchen · Visum & Papiere', ar: 'جميع المجالات · التأشيرة والوثائق' },
    questionDe: 'Wie ist der aktuelle Stand Ihrer Unterlagen und Ihres Visums?',
    questionAr: 'ما هي الوضعية الحالية لوثائقك وإجراءات التأشيرة؟',
    psychologyDe:
      'Arbeitgeber wollen wissen, ob du pünktlich zum Ausbildungsbeginn (z. B. 1. August oder 1. September) einreisen kannst.',
    psychologyAr:
      'يريد رب العمل التأكد من أنك تستطيع السفر في الوقت المحدد لبداية التكوين دون تأخير إداري.',
    modelAnswerDe:
      'Mein Reisepass ist gültig, meine Schulzeugnisse sind bereits übersetzt und beglaubigt, und mein offizielles Deutschzertifikat liegt vor. Sobald ich den unterschriebenen Ausbildungsvertrag von Ihnen erhalte, kann ich sofort den Visumsantrag bei der Deutschen Botschaft in Rabat einreichen.',
    proTipDe: 'Sei 100 % ehrlich zu deinem genauen Status und nenne realistische Zeiträume.',
    proTipAr: 'كن صادقاً 100% بخصوص جاهزية وثائقك وحدد مواعيد واقعية.',
    arabicExplanation:
      'رتّب جوابك كقائمة جاهزية: جواز السفر، الشهادات المترجمة، شهادة اللغة، وأنك تنتظر فقط عقد التكوين (Ausbildungsvertrag) لإيداع ملف التأشيرة فوراً.',
    vocabHelp: [
      { de: 'beglaubigt und übersetzt', ar: 'مصادق عليها ومترجمة' },
      { de: 'der Ausbildungsvertrag', ar: 'عقد التكوين المهني' },
      { de: 'den Visumsantrag einreichen', ar: 'إيداع طلب التأشيرة' },
    ],
    keywords: ['Reisepass', 'übersetzt', 'Zertifikat', 'Ausbildungsvertrag', 'Visum', 'Botschaft'],
  },
  {
    id: 'iq-08',
    number: 8,
    sectors: ['pflege', 'hotel', 'handwerk', 'it-buero'],
    sectorLabel: { de: 'Alle Branchen · Abschluss', ar: 'جميع المجالات · ختام المقابلة' },
    questionDe: 'Haben Sie noch Fragen an uns?',
    questionAr: 'هل لديك أي أسئلة تود طرحها علينا؟',
    psychologyDe:
      '„Nein, keine Fragen“ wirkt desinteressiert! Gute Rückfragen beweisen echtes Interesse und Professionalität.',
    psychologyAr:
      'قول «لا، ليست لدي أسئلة» يعطي انطباعاً بعدم الاهتمام؛ الأسئلة الذكية تُظهر احترافيتك.',
    modelAnswerDe:
      'Ja, sehr gern! Erstens: Wie sieht die Einarbeitung in den ersten Wochen für neue Auszubildende aus? Und zweitens: Wie viele Auszubildende starten insgesamt in diesem Jahr in Ihrem Team, und wie sind die weiteren Schritte nach diesem Gespräch?',
    proTipDe: 'Bereite immer 2–3 Fragen vor und schreibe sie dir auf einen Zettel neben dem Bildschirm.',
    proTipAr: 'جهّز دائماً سؤالين أو ثلاثة مكتوبة في ورقة صغيرة بجانب الشاشة.',
    arabicExplanation:
      'احذر أن تسأل عن العطلة أو الراتب كأول سؤال! اسأل عن: برنامج التأطير في الأسابيع الأولى، حجم الفريق، والخطوة القادمة بعد المقابلة.',
    vocabHelp: [
      { de: 'die Rückfragen', ar: 'الأسئلة المضادة لرب العمل' },
      { de: 'die ersten Wochen', ar: 'الأسابيع الأولى' },
      { de: 'die weiteren Schritte', ar: 'الخطوات القادمة' },
    ],
    keywords: ['Einarbeitung', 'Wochen', 'Team', 'Auszubildende', 'Schritte', 'Gespräch'],
  },
  {
    id: 'iq-09',
    number: 9,
    sectors: ['pflege'],
    sectorLabel: { de: 'Pflege & Gesundheit', ar: 'التمريض والصحة' },
    questionDe: 'Wie gehen Sie mit schwierigen oder emotionalen Situationen mit Patienten um?',
    questionAr: 'كيف تتعامل مع المواقف الصعبة أو العاطفية مع المرضى؟',
    psychologyDe:
      'Pflegeeinrichtungen testen Empathie, Geduld, professionelle Ruhe und Teamkommunikation.',
    psychologyAr:
      'تختبر المستشفيات التعاطف والصبر والهدوء المهني واللجوء للفريق عند الحاجة.',
    modelAnswerDe:
      'In schwierigen Situationen bleibe ich ruhig, höre dem Patienten respektvoll zu und versuche, seine Ängste zu verstehen. Wenn ich mir unsicher bin oder die Situation sehr belastend ist, spreche ich sofort mit meinen erfahrenen Kolleginnen und Kollegen im Team.',
    proTipDe: 'Betone Empathie (Mitgefühl), Geduld und dass du im Team Hilfe holst.',
    proTipAr: 'أبرز الصبر والاحترام والتعاطف، وأكد أنك تستشير الفريق في المواقف الحساسة.',
    arabicExplanation:
      'في التمريض الألماني يُعتبر الهدوء والاستماع باحترام وطلب دعم الممرضين ذوي الخبرة علامة قوة ومهنية عالية.',
    vocabHelp: [
      { de: 'ruhig bleiben', ar: 'الحفاظ على الهدوء' },
      { de: 'respektvoll zuhören', ar: 'الاستماع باحترام' },
      { de: 'das Mitgefühl / Empathie', ar: 'التعاطف الإنساني' },
    ],
    keywords: ['ruhig', 'respektvoll', 'zuhören', 'Patient', 'Kollegen', 'Team'],
  },
  {
    id: 'iq-10',
    number: 10,
    sectors: ['pflege'],
    sectorLabel: { de: 'Pflege & Gesundheit', ar: 'التمريض والصحة' },
    questionDe: 'Was wissen Sie über die Aufgaben einer Pflegefachkraft in Deutschland?',
    questionAr: 'ماذا تعرف عن مهام الممرض/ة المتعددة التخصصات في ألمانيا؟',
    psychologyDe:
      'Prüft, ob du weißt, dass Pflege in Deutschland sowohl Grundpflege (Körperpflege, Essen) als auch Behandlungspflege und Dokumentation umfasst.',
    psychologyAr:
      'يتحقق من معرفتك بأن التمريض في ألمانيا يشمل الرعاية الأساسية (النظافة والتغذية) إلى جانب الرعاية الطبية والتوثيق.',
    modelAnswerDe:
      'Ich weiß, dass die Pflege sehr vielseitig ist: Sie umfasst die Grundpflege wie Hilfe bei der Körperpflege und Mobilisation, die medizinische Behandlungspflege wie Blutdruckmessen oder Verbandswechsel sowie die sorgfältige Pflegedokumentation und Gespräche mit Angehörigen.',
    proTipDe: 'Erwähne bewusst auch die Grundpflege – das zeigt Realismus.',
    proTipAr: 'اذكر بوضوح الرعاية الأساسية (Grundpflege) إلى جانب المهام الطبية لأن ذلك يُظهر وعيك بالواقع.',
    arabicExplanation:
      'الكثير من المترشحين يظنون أن التمريض يقتصر على الحقن فقط. ذكر «Grundpflege» و«Behandlungspflege» و«Dokumentation» يمنحك تقييماً ممتازاً.',
    vocabHelp: [
      { de: 'die Grundpflege', ar: 'الرعاية الأساسية للمريض' },
      { de: 'die Behandlungspflege', ar: 'الرعاية الطبية العلاجية' },
      { de: 'die Pflegedokumentation', ar: 'توثيق ملفات المرضى' },
    ],
    keywords: ['Grundpflege', 'Behandlungspflege', 'Dokumentation', 'Mobilisation', 'Angehörige'],
  },
  {
    id: 'iq-11',
    number: 11,
    sectors: ['hotel'],
    sectorLabel: { de: 'Hotel & Gastronomie', ar: 'الفندقة والمطاعم' },
    questionDe: 'Ein Gast ist unzufrieden und beschwert sich laut. Wie reagieren Sie?',
    questionAr: 'أحد النزلاء غير راضٍ ويشتكي بصوت مرتفع. كيف تتصرف؟',
    psychologyDe:
      'Hotels suchen Service-Mentalität, Freundlichkeit unter Stress und Lösungsorientierung.',
    psychologyAr:
      'تبحث الفنادق عن حسن التعامل والابتسامة تحت الضغط والقدرة على إيجاد حلول سريعة.',
    modelAnswerDe:
      'Ich bleibe freundlich, lächle ruhig und lasse den Gast zuerst ausreden, ohne ihn zu unterbrechen. Dann entschuldige ich mich höflich für die Unannehmlichkeiten und suche sofort nach einer schnellen Lösung – oder hole bei Bedarf die Schichtleitung dazu.',
    proTipDe: 'Das Zauberwort im Hotel ist „Lösungsorientiert und freundlich bleiben“.',
    proTipAr: 'المفتاح في الفندقة: الهدوء + الاعتذار اللبق + اقتراح حل سريع.',
    arabicExplanation:
      'لا تدافع عن نفسك بحدّة أمام النزيل؛ استمع له أولاً، اعتذر بلباقة عن الإزعاج، واعرض حلاً عملياً أو استعن بمسؤول القسم.',
    vocabHelp: [
      { de: 'ausreden lassen', ar: 'ترك الشخص يكمل كلامه' },
      { de: 'die Unannehmlichkeiten', ar: 'الإزعاج / المضايقات' },
      { de: 'eine Lösung suchen', ar: 'البحث عن حل' },
    ],
    keywords: ['freundlich', 'ausreden', 'entschuldigen', 'Lösung', 'Gast', 'Schichtleitung'],
  },
  {
    id: 'iq-12',
    number: 12,
    sectors: ['handwerk'],
    sectorLabel: { de: 'Handwerk & Technik', ar: 'الحرف والتقنية' },
    questionDe: 'Haben Sie schon praktische oder handwerkliche Erfahrungen gesammelt?',
    questionAr: 'هل سبق لك اكتساب تجارب عملية أو يدوية في المجال التقني/الحرفي؟',
    psychologyDe:
      'Handwerksbetriebe achten weniger auf perfekte Theorie als auf Motivation, handwerkliches Geschick und Anpacken.',
    psychologyAr:
      'تهتم الورشات والشركات الحرفية بالحماس والعمل اليدوي والاستعداد للتعلم العملي.',
    modelAnswerDe:
      'Ja, ich repariere und baue schon seit meiner Schulzeit gern praktische Dinge zu Hause und habe ein Praktikum in einer Werkstatt absolviert. Ich arbeite gern mit Werkzeugen, bin körperlich fit und lerne neue technische Abläufe sehr schnell.',
    proTipDe: 'Auch private Projekte, Reparaturen oder ein kurzes Praktikum zählen im Handwerk viel!',
    proTipAr: 'حتى التجارب العملية البسيطة أو التداريب القصيرة أو الإصلاحات المنزلية لها قيمة كبيرة في الحرف.',
    arabicExplanation:
      'تحدث بحماس عن حبك للعمل اليدوي واستخدام الأدوات والتقنيات، واذكر أي تدريب أو إصلاحات قمت بها بنفسك.',
    vocabHelp: [
      { de: 'das Werkzeug', ar: 'الأدوات / العُدّة' },
      { de: 'die Werkstatt', ar: 'الورشة' },
      { de: 'körperlich fit', ar: 'لائق بدنياً' },
    ],
    keywords: ['praktisch', 'Werkstatt', 'Werkzeug', 'Praktikum', 'fit', 'technisch'],
  },
  {
    id: 'iq-13',
    number: 13,
    sectors: ['handwerk'],
    sectorLabel: { de: 'Handwerk & Technik', ar: 'الحرف والتقنية' },
    questionDe: 'Wie wichtig sind Arbeitssicherheit und Genauigkeit für Sie?',
    questionAr: 'ما مدى أهمية السلامة المهنية والدقة في العمل بالنسبة لك؟',
    psychologyDe:
      'Auf Baustellen, an Maschinen und bei Elektrotechnik steht Sicherheit in Deutschland an erster Stelle.',
    psychologyAr:
      'في ألمانيا تأتي السلامة المهنية واحترام قواعد الوقاية في المقام الأول داخل الورشات والمصانع.',
    modelAnswerDe:
      'Arbeitssicherheit hat für mich oberste Priorität. Ich halte mich genau an Sicherheitsvorschriften, trage die Schutzkleidung und frage lieber einmal mehr nach, bevor ich einen Fehler mache – denn Genauigkeit schützt mich, meine Kollegen und die Kunden.',
    proTipDe: 'Erwähne „Schutzkleidung“ und „lieber nachfragen statt raten“ – Meister lieben diesen Satz.',
    proTipAr: 'اذكر الالتزام بملابس الوقاية والسؤال عند الشك بدل التخمين؛ فالمشرفون الألمان يقدرون ذلك كثيراً.',
    arabicExplanation:
      'تُعد عبارة «أسأل مرة إضافية بدل ارتكاب خطأ يضر بالسلامة» من أقوى الجمل التي تطمئن المشرفين الألمان في المهن التقنية.',
    vocabHelp: [
      { de: 'die Arbeitssicherheit', ar: 'السلامة المهنية' },
      { de: 'die Schutzkleidung', ar: 'ملابس الوقاية' },
      { de: 'nachfragen', ar: 'الاستفسار للتأكد' },
    ],
    keywords: ['Priorität', 'Sicherheitsvorschriften', 'Schutzkleidung', 'nachfragen', 'Genauigkeit'],
  },
  {
    id: 'iq-14',
    number: 14,
    sectors: ['it-buero'],
    sectorLabel: { de: 'IT & Büro', ar: 'المعلوميات والمكتب' },
    questionDe: 'Wie lösen Sie ein Problem, wenn Sie bei einer Aufgabe am Computer nicht weiterkommen?',
    questionAr: 'كيف تحل مشكلة عندما تواجه صعوبة في مهمة على الحاسوب؟',
    psychologyDe:
      'IT- und Büroteams suchen selbstständige Problemlöser, die strukturiert recherchieren und rechtzeitig kommunizieren.',
    psychologyAr:
      'تبحث شركات المعلوميات والإدارة عن شخص منظم يبحث عن الحل بنفسه ويتواصل مع الفريق في الوقت المناسب.',
    modelAnswerDe:
      'Zuerst analysiere ich die Fehlermeldung genau und recherchiere strukturiert in der Dokumentation oder internen Anleitungen. Wenn ich nach einer sinnvollen Zeit keine Lösung finde, notiere ich meine bisherigen Schritte und frage gezielt im Team nach, um schnell weiterzukommen.',
    proTipDe: 'Zeige die Balance: Erst selbst probieren, aber nicht stundenlang allein feststecken.',
    proTipAr: 'أظهر التوازن: ابحث وحاول بنفسك أولاً، ثم اسأل الفريق بطريقة منظمة دون إضاعة ساعات طويلة.',
    arabicExplanation:
      'أفضل منهجية في المعلوميات والإدارة هي: تحليل الخطأ ← البحث في التوثيق ← تلخيص ما جربته ← طرح سؤال دقيق على المشرف.',
    vocabHelp: [
      { de: 'die Fehlermeldung', ar: 'رسالة الخطأ' },
      { de: 'strukturiert recherchieren', ar: 'البحث بشكل منظم' },
      { de: 'gezielt nachfragen', ar: 'طرح سؤال محدد ودقيق' },
    ],
    keywords: ['analysieren', 'Dokumentation', 'recherchieren', 'Schritte', 'Team', 'Lösung'],
  },
  {
    id: 'iq-15',
    number: 15,
    sectors: ['it-buero', 'hotel', 'pflege', 'handwerk'],
    sectorLabel: { de: 'Alle Branchen · Sprachpraxis', ar: 'جميع المجالات · اللغة والتواصل' },
    questionDe: 'Wie verbessern Sie aktuell Ihr Deutsch, besonders für den Berufsalltag?',
    questionAr: 'كيف تطوّر لغتك الألمانية حالياً، خصوصاً للعمل اليومي؟',
    psychologyDe:
      'Zeigt deine Lernbereitschaft und dass du auch nach dem Zertifikat aktiv an deiner Berufssprache arbeitest.',
    psychologyAr:
      'يُثبت رغبتك المستمرة في التطور وأنك لا تتوقف عن تعلم الألمانية بعد الحصول على الشهادة.',
    modelAnswerDe:
      'Ich übe jeden Tag aktiv: Ich höre deutsche Podcasts, wiederhole gezielt Fachbegriffe für meinen Beruf, schreibe kurze Texte und trainiere regelmäßig das freie Sprechen. Im Betrieb möchte ich von Anfang an so viel wie möglich auf Deutsch kommunizieren.',
    proTipDe: 'Nenne 2–3 konkrete tägliche Gewohnheiten (Hören, Fachwortschatz, Sprechen).',
    proTipAr: 'اذكر عادتين أو ثلاثاً يومية (الاستماع، مصطلحات المهنة، ممارسة التحدث).',
    arabicExplanation:
      'يحب أرباب العمل المتدرب الذي يطوّر لغته يومياً بالمصطلحات المهنية (Fachbegriffe) ويمارس التحدث باستمرار.',
    vocabHelp: [
      { de: 'die Fachbegriffe', ar: 'المصطلحات المهنية' },
      { de: 'freies Sprechen', ar: 'التحدث الحر والطليق' },
      { de: 'kommunizieren', ar: 'يتواصل' },
    ],
    keywords: ['jeden Tag', 'Fachbegriffe', 'Sprechen', 'Podcasts', 'kommunizieren', 'übe'],
  },
];

export const VIDEO_INTERVIEW_CHECKLIST: StudyChecklistItem[] = [
  {
    id: 'vi-camera',
    label: {
      de: 'Kamera auf Augenhöhe & gutes Licht von vorn',
      ar: 'الكاميرا على مستوى العين وإضاءة جيدة من الأمام',
    },
    hint: {
      de: 'Laptop ggf. auf Bücher stellen; kein grelles Fenster im Rücken.',
      ar: 'ارفع الحاسوب قليلاً إن لزم الأمر وتجنب الجلوس وظهرك للنافذة.',
    },
  },
  {
    id: 'vi-background',
    label: {
      de: 'Ruhiger, aufgeräumter Hintergrund & keine Störungen',
      ar: 'خلفية هادئة ومرتبة دون ضجيج أو مقاطعات',
    },
    hint: {
      de: 'Familie/Mitbewohner vorher informieren und Handy auf lautlos stellen.',
      ar: 'أخبر من معك بالمنزل مسبقاً وضع الهاتف على الوضع الصامت.',
    },
  },
  {
    id: 'vi-waitingroom',
    label: {
      de: '10 Minuten vor Termin im Video-Warteraum bereit sein',
      ar: 'التواجد قبل الموعد بـ 10 دقائق في غرفة الانتظار الرقمية',
    },
    hint: {
      de: 'Zoom/Teams-Link, Mikrofon und Internetverbindung 30 Min. vorher testen.',
      ar: 'اختبر رابط Zoom/Teams والميكروفون والإنترنت قبل نصف ساعة.',
    },
  },
  {
    id: 'vi-docs',
    label: {
      de: 'Lebenslauf, Stellenanzeige, Notizblock & Stift griffbereit',
      ar: 'السيرة الذاتية، إعلان الوظيفة، دفتر ملاحظات وقلم بجانبك',
    },
    hint: {
      de: 'Deine 2–3 Rückfragen an den Arbeitgeber übersichtlich notieren.',
      ar: 'اكتب أسئلتك الموجهة لرب العمل بخط واضح أمامك.',
    },
  },
  {
    id: 'vi-outfit',
    label: {
      de: 'Gepflegte Kleidung (Business Casual: Hemd / Bluse)',
      ar: 'لباس أنيق ومرتب (Business Casual: قميص أنيق)',
    },
    hint: {
      de: 'Auch von Kopf bis Fuß ordentlich anziehen – das gibt sicheres Auftreten.',
      ar: 'المظهر المرتب يمنحك ثقة أكبر وانطباعاً مهنياً فورياً.',
    },
  },
];
