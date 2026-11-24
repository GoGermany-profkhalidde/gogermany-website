import type {
  AusbildungBranch,
  AusbildungOccupation,
} from '../../types/deutschlandCenter';

export const GERMAN_BUNDESLAENDER: string[] = [
  'Baden-Württemberg',
  'Bayern',
  'Berlin',
  'Brandenburg',
  'Bremen',
  'Hamburg',
  'Hessen',
  'Mecklenburg-Vorpommern',
  'Niedersachsen',
  'Nordrhein-Westfalen',
  'Rheinland-Pfalz',
  'Saarland',
  'Sachsen',
  'Sachsen-Anhalt',
  'Schleswig-Holstein',
  'Thüringen',
];

export const AUSBILDUNG_BRANCHES: AusbildungBranch[] = [
  'Pflege & Gesundheit',
  'IT & Technik',
  'Handwerk',
  'Industrie',
  'Gastronomie & Hotellerie',
  'Handel & Verwaltung',
  'Logistik',
  'Bauwesen',
  'Soziale Berufe',
];

export const OFFICIAL_AUSBILDUNG_PORTALS: {
  title: string;
  descriptionDe: string;
  descriptionAr: string;
  url: string;
}[] = [
  {
    title: 'Bundesagentur für Arbeit – Ausbildungssuche',
    descriptionDe: 'Offizielle bundesweite Ausbildungsplatzsuche nach Beruf, Stadt, Bundesland und Startdatum.',
    descriptionAr: 'البحث الرسمي الشامل عن مقاعد التكوين المهني في ألمانيا حسب المهنة والمدينة والولاية وتاريخ البداية.',
    url: 'https://www.arbeitsagentur.de/jobsuche/suche?angebotsart=4',
  },
  {
    title: 'Make it in Germany – Ausbildung in Deutschland',
    descriptionDe: 'Offizielles Portal der Bundesregierung für internationale Bewerberinnen und Bewerber.',
    descriptionAr: 'البوابة الرسمية للحكومة الألمانية للراغبين في التكوين المهني من خارج ألمانيا.',
    url: 'https://www.make-it-in-germany.com/de/studium-ausbildung/ausbildung-in-deutschland',
  },
  {
    title: 'IHK Lehrstellenbörse',
    descriptionDe: 'Freie duale Ausbildungsplätze in Industrie, Handel, IT, Logistik und Gastronomie.',
    descriptionAr: 'مقاعد التكوين المزدوج المتاحة عبر غرف الصناعة والتجارة (IHK).',
    url: 'https://www.ihk-lehrstellenboerse.de/',
  },
  {
    title: 'Handwerkskammer – Lehrstellenradar',
    descriptionDe: 'Offizielle Suche für anerkannte Handwerksberufe wie Elektronik, SHK, KFZ und Bauwesen.',
    descriptionAr: 'البحث الرسمي عن مقاعد التكوين في المهن الحرفية عبر غرف الحرفيين (HWK).',
    url: 'https://www.lehrstellen-radar.de/',
  },
  {
    title: 'BERUFENET (Bundesagentur für Arbeit)',
    descriptionDe: 'Verlässliche offizielle Berufsbeschreibungen, Zugangsvoraussetzungen und Vergütungsinformationen.',
    descriptionAr: 'قاعدة بيانات رسمية شاملة لوصف المهن ومتطلبات القبول والتعويضات في ألمانيا.',
    url: 'https://web.arbeitsagentur.de/berufenet/',
  },
];

export const AUSBILDUNG_OCCUPATIONS: AusbildungOccupation[] = [
  {
    id: 'pflegefachfrau-pflegefachmann',
    title: 'Pflegefachfrau / Pflegefachmann (Generalistische Pflege)',
    titleAr: 'ممرض / ممرضة مؤهلة (التمريض العام)',
    branch: 'Pflege & Gesundheit',
    trainingType: 'Dual / Schulisch',
    duration: '3 Jahre (Vollzeit)',
    descriptionDe:
      'Die generalistische Pflegeausbildung qualifiziert für die professionelle Pflege und Betreuung von Menschen aller Altersgruppen in Krankenhäusern, Pflegeheimen und ambulanten Pflegediensten.',
    descriptionAr:
      'تكوين مهني شامل لمدة 3 سنوات يؤهلك للعمل في المستشفيات ودور الرعاية والخدمات الصحية المنزلية مع جميع الفئات العمرية.',
    requirementsDe:
      'Gesundheitliche Eignung (ärztliches Attest), erweitertes Führungszeugnis, hohe Empathie, Schichtdienstbereitschaft und strukturierte Dokumentation.',
    schoolDegree: 'Mittlerer Schulabschluss (Realschulabschluss / Baccalauréat oder gleichwertig anerkannt)',
    germanLevel: 'Mindestens B2 (einzelne Einrichtungen starten mit B1 + begleitendem B2-Kurs)',
    salaryInfoDe:
      'Richtwert (tarifabhängig, z. B. TVAöD Pflege): ca. 1.340 € (1. Jahr) bis 1.500 € (3. Jahr) brutto/Monat. Aktuelle Tarifangaben beim jeweiligen Träger prüfen.',
    tasksDe: [
      'Planung, Durchführung und Dokumentation pflegerischer Maßnahmen',
      'Durchführung ärztlich verordneter Behandlungen (Medikamente, Verbände, Vitalzeichen)',
      'Beratung von Patientinnen, Patienten und Angehörigen',
      'Interdisziplinäre Zusammenarbeit mit Ärztinnen, Ärzten und Therapieteams',
    ],
    prospectsDe:
      'Sehr hohe Nachfrage bundesweit; Weiterbildung zu Fachpflege (Intensiv/OP), Praxisanleitung, Pflegedienstleitung oder Pflegestudium.',
    applicationPeriod: 'Ganzjährig (empfohlen 6–12 Monate vor Beginn, inkl. Visumszeitraum)',
    startMonths: ['April', 'August', 'September', 'Oktober'],
    topCities: ['Berlin', 'München', 'Hamburg', 'Köln', 'Frankfurt am Main', 'Stuttgart'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Pflegefachmann/-frau', url: 'https://web.arbeitsagentur.de/berufenet/beruf/132609' },
      { label: 'Make it in Germany: Pflegeberufe', url: 'https://www.make-it-in-germany.com/de/arbeiten-in-deutschland/gefragte-berufe/pflegekraefte' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'medizinische-fachangestellte',
    title: 'Medizinische/r Fachangestellte/r (MFA)',
    titleAr: 'مساعد / مساعدة طبية في العيادات (MFA)',
    branch: 'Pflege & Gesundheit',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'MFA sind die zentrale Schnittstelle zwischen Ärztinnen, Ärzten und Patientinnen in Arztpraxen, MVZ und Kliniken – sie verbinden Patientenbetreuung, Diagnostik-Assistenz und Praxisorganisation.',
    descriptionAr:
      'مهنة تجمع بين استقبال المرضى والمساعدة في الفحوصات الطبية وإدارة وتنظيم العيادات الطبية والمراكز الصحية.',
    requirementsDe:
      'Sorgfältige Arbeitsweise, Kommunikationsstärke, Diskretion, Impfschutz nach Infektionsschutzgesetz und gute PC-Kenntnisse.',
    schoolDegree: 'Realschulabschluss empfohlen (rechtlich kein bestimmter Abschluss vorgeschrieben)',
    germanLevel: 'Mindestens B2 für präzise Patientenkommunikation und medizinische Dokumentation',
    salaryInfoDe:
      'Richtwert (tarifabhängig nach MFA-Tarifvertrag): ca. 965 € (1. Jahr) bis 1.130 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Patientenempfang, Terminvergabe und digitale Patientenakte pflegen',
      'Assistenz bei Untersuchungen, Blutabnahmen, EKG und Impfungen',
      'Abrechnung medizinischer Leistungen und Materialverwaltung',
    ],
    prospectsDe:
      'Gute Beschäftigungschancen in Praxen und Kliniken; Aufstieg zu Praxismanagement oder Fachwirt/in im Gesundheitswesen.',
    applicationPeriod: 'Herbst bis Frühjahr für Start im August/September',
    startMonths: ['August', 'September'],
    topCities: ['Düsseldorf', 'München', 'Hamburg', 'Hannover', 'Nürnberg'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: MFA', url: 'https://web.arbeitsagentur.de/berufenet/beruf/7789' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'fachinformatiker-anwendungsentwicklung',
    title: 'Fachinformatiker/in für Anwendungsentwicklung',
    titleAr: 'متخصص في تطوير التطبيقات والبرمجيات (IT)',
    branch: 'IT & Technik',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Entwicklung, Testen und Pflege von Softwareanwendungen, Webplattformen, Datenbanken und Schnittstellen in IT-Unternehmen, Konzernen und Behörden.',
    descriptionAr:
      'تكوين مزدوج في البرمجة وتصميم التطبيقات وقواعد البيانات واختبار الأنظمة البرمجية داخل شركات التكنولوجيا والمؤسسات.',
    requirementsDe:
      'Analytisches Denken, Interesse an Programmierung, gute Mathematik- und Englischkenntnisse sowie Teamfähigkeit.',
    schoolDegree: 'Abitur, Fachhochschulreife oder guter mittlerer Schulabschluss (z. B. Baccalauréat)',
    germanLevel: 'Mindestens B1–B2 (viele IT-Betriebe erwarten B2 für die Berufsschule)',
    salaryInfoDe:
      'Richtwert (branchen- und tarifabhängig): ca. 1.050 € (1. Jahr) bis 1.350 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Konzeption und Programmierung von Softwarelösungen (z. B. Java, TypeScript, Python, SQL)',
      'Softwaretests, Fehleranalyse und Qualitätssicherung',
      'Kundenanforderungen analysieren und technische Dokumentationen erstellen',
    ],
    prospectsDe:
      'Exzellente Karrierechancen und überdurchschnittliche Einstiegsgehälter; Weiterbildung zu IT-Projektleiter/in oder Informatikstudium.',
    applicationPeriod: '6–12 Monate vor Ausbildungsbeginn',
    startMonths: ['August', 'September'],
    topCities: ['Berlin', 'München', 'Hamburg', 'Frankfurt am Main', 'Köln', 'Stuttgart'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Fachinformatiker AE', url: 'https://web.arbeitsagentur.de/berufenet/beruf/134338' },
      { label: 'IHK Lehrstellenbörse', url: 'https://www.ihk-lehrstellenboerse.de/' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'fachinformatiker-systemintegration',
    title: 'Fachinformatiker/in für Systemintegration',
    titleAr: 'متخصص في دمج الأنظمة والشبكات المعلوماتية',
    branch: 'IT & Technik',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Planung, Installation, Absicherung und Betrieb von IT-Netzwerken, Cloud-Infrastrukturen, Servern und Arbeitsplatzsystemen.',
    descriptionAr:
      'إعداد وتشغيل وصيانة الشبكات والخوادم والبنية التحتية السحابية وأمن المعلومات داخل الشركات.',
    requirementsDe:
      'Technisches Verständnis, strukturiertes Problemlösen, Serviceorientierung und Bereitschaft zur kontinuierlichen Weiterbildung.',
    schoolDegree: 'Mittlerer Schulabschluss oder Abitur / Baccalauréat',
    germanLevel: 'Mindestens B1–B2',
    salaryInfoDe:
      'Richtwert (tarif- und betriebsabhängig): ca. 1.050 € (1. Jahr) bis 1.320 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Aufbau und Administration von Servern, Firewalls und Netzwerken',
      'IT-Sicherheit, Backup-Strategien und Störungsbehebung (Support)',
      'Cloud-Dienste konfigurieren und Benutzer schulen',
    ],
    prospectsDe:
      'Stark gesuchter IT-Beruf in allen Branchen; Spezialisierung auf Cybersecurity, Cloud oder Netzwerkarchitektur.',
    applicationPeriod: 'Oktober bis Mai für Start im Spätsommer',
    startMonths: ['August', 'September'],
    topCities: ['Frankfurt am Main', 'München', 'Düsseldorf', 'Stuttgart', 'Berlin'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Fachinformatiker SI', url: 'https://web.arbeitsagentur.de/berufenet/beruf/134339' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'elektroniker-energie-gebaeudetechnik',
    title: 'Elektroniker/in für Energie- und Gebäudetechnik',
    titleAr: 'تقني كهرباء الطاقة وتقنيات المباني',
    branch: 'Handwerk',
    trainingType: 'Dual',
    duration: '3,5 Jahre',
    descriptionDe:
      'Planung, Installation und Wartung elektrischer Anlagen in Gebäuden – von Photovoltaik und Wallboxen bis zu Smart-Home-Steuerungen.',
    descriptionAr:
      'تركيب وصيانة الأنظمة الكهربائية الحديثة في المباني، الطاقة الشمسية، شواحن السيارات الكهربائية والأنظمة الذكية.',
    requirementsDe:
      'Handwerkliches Geschick, mathematisch-physikalisches Verständnis, Farbsehtüchtigkeit und Sicherheitsbewusstsein.',
    schoolDegree: 'Hauptschulabschluss oder mittlerer Schulabschluss',
    germanLevel: 'Mindestens B1 (für technische Normen & Berufsschule empfohlen B1+/B2)',
    salaryInfoDe:
      'Richtwert (tarifabhängig im Elektrohandwerk): ca. 850 €–1.000 € (1. Jahr) bis 1.150 €–1.300 € (4. Jahr) brutto/Monat.',
    tasksDe: [
      'Verlegen von Leitungen, Installation von Verteilern, Schaltern und Schutzsystemen',
      'Inbetriebnahme von Photovoltaikanlagen, Wärmepumpen-Steuerungen und Gebäudetechnik',
      'Fehlerdiagnose, Sicherheitsprüfungen nach VDE und Kundenberatung',
    ],
    prospectsDe:
      'Sehr hohe Nachfrage durch Energiewende; Meisterbrief, Techniker-Fortbildung oder eigener Handwerksbetrieb.',
    applicationPeriod: 'Ganzjährig, idealerweise 6–9 Monate vor Beginn',
    startMonths: ['August', 'September'],
    topCities: ['Stuttgart', 'München', 'Köln', 'Hamburg', 'Leipzig'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Elektroniker EGT', url: 'https://web.arbeitsagentur.de/berufenet/beruf/15654' },
      { label: 'HWK Lehrstellenradar', url: 'https://www.lehrstellen-radar.de/' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'anlagenmechaniker-shk',
    title: 'Anlagenmechaniker/in für Sanitär-, Heizungs- und Klimatechnik (SHK)',
    titleAr: 'تقني أنظمة التدفئة والتكييف والترصيص الصحي (SHK)',
    branch: 'Handwerk',
    trainingType: 'Dual',
    duration: '3,5 Jahre',
    descriptionDe:
      'Installation und Wartung moderner Heizungs-, Wärmepumpen-, Lüftungs-, Solarthermie- und Sanitärsysteme.',
    descriptionAr:
      'تركيب وصيانة أنظمة التدفئة الحديثة، المضخات الحرارية، التكييف والترصيص الصحي في المنازل والمباني.',
    requirementsDe:
      'Handwerkliches Geschick, körperliche Belastbarkeit, Zuverlässigkeit und Freude an moderner Klimatechnik.',
    schoolDegree: 'Hauptschulabschluss oder Realschulabschluss',
    germanLevel: 'Mindestens B1',
    salaryInfoDe:
      'Richtwert (tarifabhängig SHK-Handwerk): ca. 850 €–980 € (1. Jahr) bis 1.150 €–1.280 € (4. Jahr) brutto/Monat.',
    tasksDe: [
      'Montage von Wärmepumpen, Heizungsanlagen, Rohrleitungen und Sanitäranlagen',
      'Wartung, Dichtheitsprüfung und energieeffiziente Einstellung von Anlagen',
      'Beratung von Kundinnen und Kunden vor Ort',
    ],
    prospectsDe:
      'Schlüsselberuf der Wärmewende mit hervorragender Beschäftigungssicherheit und Meisterperspektive.',
    applicationPeriod: 'Ganzjährig (vor allem Herbst bis Frühjahr)',
    startMonths: ['August', 'September'],
    topCities: ['München', 'Nürnberg', 'Dortmund', 'Bremen', 'Dresden'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Anlagenmechaniker SHK', url: 'https://web.arbeitsagentur.de/berufenet/beruf/14906' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'kfz-mechatroniker',
    title: 'Kraftfahrzeugmechatroniker/in (PKW, Nutzfahrzeuge & E-Mobilität)',
    titleAr: 'ميكاترونيك السيارات والمركبات الكهربائية',
    branch: 'Handwerk',
    trainingType: 'Dual',
    duration: '3,5 Jahre',
    descriptionDe:
      'Diagnose, Wartung und Reparatur mechanischer, elektronischer und hochvolttechnischer Systeme moderner Fahrzeuge.',
    descriptionAr:
      'تشخيص وإصلاح وصيانة الأنظمة الميكانيكية والإلكترونية والهجينة والكهربائية في السيارات الحديثة.',
    requirementsDe:
      'Technisches Interesse, sorgfältige Fehleranalyse, Grundverständnis für Elektronik und Mechanik.',
    schoolDegree: 'Mittlerer Schulabschluss oder guter Hauptschulabschluss',
    germanLevel: 'Mindestens B1',
    salaryInfoDe:
      'Richtwert (tarifabhängig KFZ-Gewerbe): ca. 850 €–1.050 € (1. Jahr) bis 1.100 €–1.300 € (4. Jahr) brutto/Monat.',
    tasksDe: [
      'Computergestützte Fahrzeugdiagnose und Fehlersuche',
      'Inspektion, Bremsen-, Motor- und Fahrwerksservice',
      'Wartung von Hochvolt- und Fahrerassistenzsystemen',
    ],
    prospectsDe:
      'Stabile Perspektiven in Autohäusern, Werkstätten und bei Automobilherstellern; Weiterbildung zu Servicetechniker/in oder KFZ-Meister/in.',
    applicationPeriod: 'Herbst bis Frühjahr',
    startMonths: ['August', 'September'],
    topCities: ['Stuttgart', 'München', 'Wolfsburg', 'Köln', 'Ingolstadt'],
    bundeslaender: ['Baden-Württemberg', 'Bayern', 'Niedersachsen', 'Nordrhein-Westfalen', 'Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: KFZ-Mechatroniker', url: 'https://web.arbeitsagentur.de/berufenet/beruf/15666' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'mechatroniker-industrie',
    title: 'Mechatroniker/in (Industrie & Automatisierung)',
    titleAr: 'تقني الميكاترونيك الصناعي والأتمتة',
    branch: 'Industrie',
    trainingType: 'Dual',
    duration: '3,5 Jahre',
    descriptionDe:
      'Kombination aus Mechanik, Elektronik und Informatik für den Aufbau, die Programmierung und Instandhaltung industrieller Produktionsanlagen und Roboter.',
    descriptionAr:
      'تكوين صناعي يجمع بين الميكانيك والكهرباء والمعلوميات لتركيب وبرمجة وصيانة الآلات الصناعية والروبوتات.',
    requirementsDe:
      'Technisches Verständnis, Genauigkeit, Teamarbeit und gute Grundlagen in Mathematik und Physik.',
    schoolDegree: 'Mittlerer Schulabschluss oder Abitur / Baccalauréat',
    germanLevel: 'Mindestens B1–B2',
    salaryInfoDe:
      'Richtwert (tarifabhängig Metall- und Elektroindustrie): ca. 1.050 €–1.200 € (1. Jahr) bis 1.250 €–1.420 € (4. Jahr) brutto/Monat.',
    tasksDe: [
      'Montage mechanischer und elektrischer Baugruppen nach technischen Zeichnungen',
      'SPS-Programmierung, Sensorik und Inbetriebnahme von Produktionslinien',
      'Störungssuche, vorbeugende Wartung und Qualitätskontrolle',
    ],
    prospectsDe:
      'Sehr gute Übernahmechancen in der Industrie; Weiterbildung zu Industriemeister/in, Staatlich geprüfte/r Techniker/in oder Ingenieurstudium.',
    applicationPeriod: '9–12 Monate vor Ausbildungsstart (Großbetriebe starten früh)',
    startMonths: ['August', 'September'],
    topCities: ['Stuttgart', 'München', 'Nürnberg', 'Hannover', 'Düsseldorf'],
    bundeslaender: ['Baden-Württemberg', 'Bayern', 'Nordrhein-Westfalen', 'Niedersachsen', 'Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Mechatroniker', url: 'https://web.arbeitsagentur.de/berufenet/beruf/3496' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'industriemechaniker',
    title: 'Industriemechaniker/in',
    titleAr: 'ميكانيكي صناعي لصيانة وإنتاج الآلات',
    branch: 'Industrie',
    trainingType: 'Dual',
    duration: '3,5 Jahre',
    descriptionDe:
      'Herstellung, Einrichtung, Umbau und Wartung von Maschinen, Werkzeugen und Produktionsanlagen im Maschinenbau und der Fertigungsindustrie.',
    descriptionAr:
      'تصنيع وتجميع وضبط وصيانة الآلات وخطوط الإنتاج الصناعية في المصانع وشركات الهندسة الميكانيكية.',
    requirementsDe:
      'Präzises Arbeiten, räumliches Vorstellungsvermögen, handwerklich-technisches Geschick.',
    schoolDegree: 'Mittlerer Schulabschluss oder guter Hauptschulabschluss',
    germanLevel: 'Mindestens B1',
    salaryInfoDe:
      'Richtwert (Metall-/Elektrotarif): ca. 1.050 € (1. Jahr) bis 1.350 € (4. Jahr) brutto/Monat.',
    tasksDe: [
      'Fertigung von Bauteilen durch Drehen, Fräsen und CNC-Technik',
      'Montage und Ausrichtung komplexer Baugruppen',
      'Regelmäßige Inspektion, Fehleranalyse und Instandsetzung',
    ],
    prospectsDe:
      'Hohe Nachfrage im deutschen Maschinen- und Anlagenbau mit attraktiven Tarifverträgen.',
    applicationPeriod: 'Herbst bis Frühjahr',
    startMonths: ['August', 'September'],
    topCities: ['Stuttgart', 'Augsburg', 'Essen', 'Bielefeld', 'Chemnitz'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Industriemechaniker', url: 'https://web.arbeitsagentur.de/berufenet/beruf/29085' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'hotelfachmann-hotelfachfrau',
    title: 'Fachfrau / Fachmann für Restaurants, Hotellerie & Hotelmanagement (Hotelfach)',
    titleAr: 'متخصص في الفندقة وإدارة الفنادق (Hotelfach)',
    branch: 'Gastronomie & Hotellerie',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Abwechslungsreiche Ausbildung in allen Hotelbereichen: Rezeption, Gästebetreuung, Reservierung, Veranstaltungsorganisation, Service und Housekeeping.',
    descriptionAr:
      'تكوين شامل في جميع أقسام الفندق: الاستقبال، الحجوزات، خدمة الزبائن، تنظيم الفعاليات وإدارة الغرف.',
    requirementsDe:
      'Gastfreundschaft, gepflegtes Auftreten, Fremdsprachenkenntnisse von Vorteil, Bereitschaft zu Wochenend- und Schichtarbeit.',
    schoolDegree: 'Hauptschul- oder Realschulabschluss (je nach Hotelbetrieb)',
    germanLevel: 'Mindestens B1 (für Rezeption und Gästekontakt sehr hilfreich: B1+/B2)',
    salaryInfoDe:
      'Richtwert (tarifabhängig DEHOGA nach Bundesland): ca. 950 €–1.050 € (1. Jahr) bis 1.150 €–1.280 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Check-in, Check-out, Gästebetreuung und Reservierungsmanagement',
      'Planung von Tagungen, Banketten und Veranstaltungen',
      'Zusammenarbeit mit Küche, Service und Marketing',
    ],
    prospectsDe:
      'Sehr gute Chancen in ganz Deutschland (viele Hotels bieten Mitarbeiterunterkünfte an); Aufstieg bis zur Hotelleitung.',
    applicationPeriod: 'Ganzjährig (Start oft auch im Februar/März möglich)',
    startMonths: ['Februar', 'März', 'August', 'September'],
    topCities: ['München', 'Berlin', 'Hamburg', 'Frankfurt am Main', 'Freiburg'],
    bundeslaender: ['Bayern', 'Baden-Württemberg', 'Berlin', 'Hamburg', 'Schleswig-Holstein', 'Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Hotelfachmann/-frau', url: 'https://web.arbeitsagentur.de/berufenet/beruf/136675' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'koch-koechin',
    title: 'Koch / Köchin',
    titleAr: 'طباخ / طباخة محترفة في المطاعم والفنادق',
    branch: 'Gastronomie & Hotellerie',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Professionelle Zubereitung vielfältiger Gerichte, Menüplanung, Lebensmittelhygiene, Einkauf und Küchenorganisation in Hotels, Restaurants und Gemeinschaftsverpflegung.',
    descriptionAr:
      'تكوين مهني في فنون الطبخ، تخطيط القوائم، معايير النظافة الغذائية وإدارة المطبخ في الفنادق والمطاعم.',
    requirementsDe:
      'Kreativität, Belastbarkeit, Teamgeist, Hygienebewusstsein und Gesundheitsbelehrung nach Infektionsschutzgesetz.',
    schoolDegree: 'Rechtlich kein bestimmter Schulabschluss vorgeschrieben (Haupt-/Realschulabschluss üblich)',
    germanLevel: 'Mindestens B1',
    salaryInfoDe:
      'Richtwert (tarifabhängig DEHOGA): ca. 950 €–1.050 € (1. Jahr) bis 1.150 €–1.250 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Zubereitung von Vorspeisen, Hauptgerichten, Beilagen und Desserts',
      'Wareneinkauf, Lagerkontrolle und Einhaltung von HACCP-Hygienestandards',
      'Kalkulation von Speisekarten und Anleitung im Küchenteam',
    ],
    prospectsDe:
      'Hoher Bedarf deutschlandweit und international; Weiterbildung zu Küchenmeister/in oder Gastronomiebetriebswirt/in.',
    applicationPeriod: 'Ganzjährig',
    startMonths: ['Februar', 'August', 'September'],
    topCities: ['München', 'Hamburg', 'Köln', 'Stuttgart', 'Berlin'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Koch/Köchin', url: 'https://web.arbeitsagentur.de/berufenet/beruf/10142' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'kaufmann-bueromanagement',
    title: 'Kauffrau / Kaufmann für Büromanagement',
    titleAr: 'التدبير الإداري والمكتبي في الشركات',
    branch: 'Handel & Verwaltung',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Organisation kaufmännischer und verwaltender Abläufe: Buchhaltung, Personalwesen, Kundenkommunikation, Einkauf und Projektassistenz.',
    descriptionAr:
      'تنظيم العمليات الإدارية والتجارية والمحاسبة والموارد البشرية والتواصل المهني داخل الشركات والمؤسسات.',
    requirementsDe:
      'Organisationsgeschick, sehr gute schriftliche Ausdrucksfähigkeit auf Deutsch, sicherer Umgang mit Office-Programmen.',
    schoolDegree: 'Mittlerer Schulabschluss oder Abitur / Baccalauréat',
    germanLevel: 'Mindestens B2 für kaufmännische Korrespondenz und Berufsschule',
    salaryInfoDe:
      'Richtwert (branchenabhängig): ca. 950 €–1.150 € (1. Jahr) bis 1.150 €–1.350 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Bearbeitung von Rechnungen, Angeboten und kaufmännischem Schriftverkehr',
      'Terminplanung, Protokollführung und Kundenbetreuung',
      'Mitwirkung in Personal-, Einkaufs- oder Marketingprozessen',
    ],
    prospectsDe:
      'Einer der vielseitigsten Ausbildungsberufe in nahezu jeder Branche; Aufstieg zu Fachwirt/in oder Betriebswirt/in.',
    applicationPeriod: '6–12 Monate vor Beginn',
    startMonths: ['August', 'September'],
    topCities: ['Frankfurt am Main', 'Berlin', 'Hamburg', 'München', 'Düsseldorf'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Büromanagement', url: 'https://web.arbeitsagentur.de/berufenet/beruf/124565' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'kaufmann-einzelhandel',
    title: 'Kauffrau / Kaufmann im Einzelhandel',
    titleAr: 'التجارة وتسيير البيع بالتقسيط',
    branch: 'Handel & Verwaltung',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Kundenberatung, Warenpräsentation, Bestellwesen, Kassenabrechnung und kaufmännische Steuerung im modernen stationären und digitalen Handel.',
    descriptionAr:
      'استقبال وتوجيه الزبائن، تدبير المخزون، عرض المنتجات، المحاسبة والتسيير التجاري في المتاجر الكبرى.',
    requirementsDe:
      'Freude am Umgang mit Menschen, Kommunikationsstärke, kaufmännisches Interesse und Teamfähigkeit.',
    schoolDegree: 'Hauptschul- oder Realschulabschluss',
    germanLevel: 'Mindestens B1–B2',
    salaryInfoDe:
      'Richtwert (Einzelhandelstarif nach Bundesland): ca. 1.000 €–1.100 € (1. Jahr) bis 1.200 €–1.350 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Beratung von Kundinnen und Kunden sowie Verkaufsgespräche führen',
      'Warenannahme, Bestandsprüfung und Preisgestaltung',
      'Auswertung von Verkaufszahlen und Unterstützung bei der Filialleitung',
    ],
    prospectsDe:
      'Sehr viele freie Ausbildungsplätze bundesweit; schnelle Entwicklung zu Abteilungs- oder Filialleitung möglich.',
    applicationPeriod: 'Ganzjährig',
    startMonths: ['August', 'September'],
    topCities: ['Köln', 'Berlin', 'Hamburg', 'München', 'Hannover'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Einzelhandel', url: 'https://web.arbeitsagentur.de/berufenet/beruf/6693' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'fachkraft-lagerlogistik',
    title: 'Fachkraft für Lagerlogistik',
    titleAr: 'متخصص في اللوجستيك وتدبير المستودعات',
    branch: 'Logistik',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Steuerung des gesamten Warenflusses in Logistikzentren, Industrie und Handel: Warenannahme, Qualitätsprüfung, EDV-gestützte Lagerung und Versandplanung.',
    descriptionAr:
      'إدارة سلسلة الإمداد وحركة البضائع: الاستلام، مراقبة الجودة، التخزين الرقمي، وتنظيم الشحن والنقل.',
    requirementsDe:
      'Organisationsfähigkeit, Sorgfalt, räumliches Denken, körperliche Fitness und Interesse an digitalen Lagersystemen.',
    schoolDegree: 'Hauptschul- oder Realschulabschluss',
    germanLevel: 'Mindestens B1',
    salaryInfoDe:
      'Richtwert (branchenabhängig): ca. 950 €–1.100 € (1. Jahr) bis 1.150 €–1.300 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Annahme, Prüfung und digitale Buchung von Gütern',
      'Kommissionierung, Verpackung und Erstellung von Frachtpapieren',
      'Bedienung von Flurförderzeugen (Gabelstapler) und Optimierung von Lagerprozessen',
    ],
    prospectsDe:
      'Deutschland ist Europas führender Logistikstandort; sehr gute Übernahmechancen und Aufstieg zu Logistikmeister/in.',
    applicationPeriod: 'Herbst bis Sommer',
    startMonths: ['August', 'September'],
    topCities: ['Hamburg', 'Duisburg', 'Frankfurt am Main', 'Leipzig', 'Bremen'],
    bundeslaender: ['Hamburg', 'Nordrhein-Westfalen', 'Hessen', 'Sachsen', 'Bremen', 'Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Fachkraft Lagerlogistik', url: 'https://web.arbeitsagentur.de/berufenet/beruf/29214' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'berufskraftfahrer',
    title: 'Berufskraftfahrer/in (Güter- und Personenverkehr)',
    titleAr: 'سائق مهني معتمد لنقل البضائع أو الركاب',
    branch: 'Logistik',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Sicherer Transport von Gütern oder Fahrgästen inklusive Tourenplanung, Fahrzeugtechnik, Ladungssicherung und Erwerb der erforderlichen Fahrerlaubnisklassen im Rahmen der Ausbildung.',
    descriptionAr:
      'تكوين مهني للنقل الطرقي الآمن للبضائع أو المسافرين، مع تخطيط المسارات وصيانة المركبات وتأمين الحمولة.',
    requirementsDe:
      'Zuverlässigkeit, Verantwortungsbewusstsein, gesundheitliche Fahreignung (Führerschein Klasse B oft von Vorteil).',
    schoolDegree: 'Hauptschulabschluss oder gleichwertig',
    germanLevel: 'Mindestens B1',
    salaryInfoDe:
      'Richtwert (tarif- und betriebsabhängig): ca. 900 €–1.050 € (1. Jahr) bis 1.100 €–1.280 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Führen von LKW oder Bussen unter Einhaltung der Lenk- und Ruhezeiten',
      'Ladungssicherung, Frachtpapiere und technische Fahrzeugkontrolle',
      'Kunden- bzw. Fahrgastbetreuung',
    ],
    prospectsDe:
      'Sehr starker Fachkräftemangel im Transport- und ÖPNV-Sektor mit sofortigen Beschäftigungsmöglichkeiten.',
    applicationPeriod: 'Ganzjährig',
    startMonths: ['August', 'September'],
    topCities: ['Hamburg', 'Dortmund', 'München', 'Frankfurt am Main', 'Berlin'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Berufskraftfahrer', url: 'https://web.arbeitsagentur.de/berufenet/beruf/6409' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'maurer-hochbau',
    title: 'Maurer/in & Hochbaufacharbeiter/in',
    titleAr: 'تقني البناء والهندسة المعمارية الميدانية',
    branch: 'Bauwesen',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Errichtung von Rohbauten, Beton- und Mauerwerksarbeiten, Wärme- und Schallschutz sowie Sanierung von Gebäuden auf Baustellen.',
    descriptionAr:
      'تشييد المباني، قراءة المخططات الهندسية، أعمال الخرسانة والعزل الحراري وترميم المنشآت.',
    requirementsDe:
      'Körperliche Belastbarkeit, Teamarbeit, räumliches Vorstellungsvermögen und Freude an Arbeit im Freien.',
    schoolDegree: 'Hauptschulabschluss oder gleichwertig',
    germanLevel: 'Mindestens B1',
    salaryInfoDe:
      'Richtwert (tarifabhängig Baugewerbe – traditionell hohe Ausbildungsvergütung): ca. 935 €–1.080 € (1. Jahr) bis 1.495 €–1.650 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Lesen von Bauplänen und Einmessen von Bauwerken',
      'Herstellung von Mauerwerk, Beton- und Stahlbetonbauteilen',
      'Einbau von Dämmstoffen, Abdichtungen und Arbeitssicherheit auf der Baustelle',
    ],
    prospectsDe:
      'Hohe Ausbildungsvergütung und starke Nachfrage; Aufstieg zu Vorarbeiter/in, Polier/in, Maurermeister/in oder Bauingenieurstudium.',
    applicationPeriod: 'Herbst bis Sommer',
    startMonths: ['August', 'September'],
    topCities: ['München', 'Berlin', 'Köln', 'Stuttgart', 'Frankfurt am Main'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Maurer/in', url: 'https://web.arbeitsagentur.de/berufenet/beruf/3626' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'bauzeichner',
    title: 'Bauzeichner/in (Architektur, Ingenieur- oder Tiefbau)',
    titleAr: 'رسام معماري وتقني مخططات البناء (CAD)',
    branch: 'Bauwesen',
    trainingType: 'Dual',
    duration: '3 Jahre',
    descriptionDe:
      'Erstellung maßstabsgerechter 2D/3D-CAD- und BIM-Pläne für Gebäude, Brücken, Straßen und Infrastrukturprojekte in Architektur- und Ingenieurbüros.',
    descriptionAr:
      'إنجاز المخططات المعمارية والهندسية الرقمية باستخدام برامج CAD و BIM داخل مكاتب الهندسة والمعمار.',
    requirementsDe:
      'Präzision, räumliches Vorstellungsvermögen, gute Mathematik- und Computerkenntnisse.',
    schoolDegree: 'Mittlerer Schulabschluss oder Abitur / Baccalauréat',
    germanLevel: 'Mindestens B2',
    salaryInfoDe:
      'Richtwert (betriebs- und tarifabhängig): ca. 900 €–1.050 € (1. Jahr) bis 1.150 €–1.300 € (3. Jahr) brutto/Monat.',
    tasksDe: [
      'Erstellung von Grundrissen, Schnitten, Ansichten und Detailzeichnungen mit CAD/BIM',
      'Berechnung von Flächen, Massen und Baustoffbedarf',
      'Zusammenarbeit mit Architektinnen, Bauingenieuren und Bauleitungen',
    ],
    prospectsDe:
      'Gute Karriereperspektiven in Planungsbüros und Bauunternehmen; ideale Basis für ein Architektur- oder Bauingenieurstudium.',
    applicationPeriod: 'Herbst bis Frühjahr',
    startMonths: ['August', 'September'],
    topCities: ['München', 'Hamburg', 'Stuttgart', 'Berlin', 'Frankfurt am Main'],
    bundeslaender: ['Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Bauzeichner/in', url: 'https://web.arbeitsagentur.de/berufenet/beruf/3490' },
    ],
    lastVerified: '2026-04-01',
  },
  {
    id: 'erzieher-erzieherin',
    title: 'Staatlich anerkannte/r Erzieher/in (Praxisintegrierte Ausbildung – PiA)',
    titleAr: 'مربي / مربية أطفال وشباب معتمد (التكوين المدمج PiA)',
    branch: 'Soziale Berufe',
    trainingType: 'Dual / Schulisch',
    duration: '3 Jahre (PiA vergütet; klassisch schulisch je nach Bundesland)',
    descriptionDe:
      'Pädagogische Bildung, Betreuung und Förderung von Kindern und Jugendlichen in Kitas, Grundschulhorten und Einrichtungen der Jugendhilfe.',
    descriptionAr:
      'التربية ومرافقة وتطوير قدرات الأطفال واليافعين في رياض الأطفال والمؤسسات التربوية والاجتماعية.',
    requirementsDe:
      'Freude an pädagogischer Arbeit, Geduld, Verantwortungsbewusstsein, erweitertes Führungszeugnis und anerkannte Vorqualifikation je nach Bundesland.',
    schoolDegree: 'Mittlerer Schulabschluss + je nach Bundesland sozialpädagogische Vorbildung oder Abitur/Baccalauréat',
    germanLevel: 'Mindestens B2 (häufig C1 empfohlen wegen Sprachförderung für Kinder)',
    salaryInfoDe:
      'Richtwert bei praxisintegrierter Ausbildung (PiA, TVAöD): ca. 1.340 € (1. Jahr) bis 1.500 € (3. Jahr) brutto/Monat. Klassische schulische Ausbildung meist unvergütet (BAföG-Optionen prüfen).',
    tasksDe: [
      'Planung kreativer, sprachlicher und motorischer Bildungsangebote',
      'Beobachtung und Dokumentation der kindlichen Entwicklung',
      'Vertrauensvolle Elternarbeit und Teamgespräche',
    ],
    prospectsDe:
      'Extrem hoher bundesweiter Bedarf in Kitas und Jugendhilfe; Weiterbildung zu Kitaleitung, Heilpädagogik oder Kindheitspädagogik-Studium.',
    applicationPeriod: 'Herbst bis Frühjahr (je nach Fachschule und Bundesland)',
    startMonths: ['August', 'September'],
    topCities: ['Berlin', 'Hamburg', 'München', 'Stuttgart', 'Köln'],
    bundeslaender: ['Baden-Württemberg', 'Nordrhein-Westfalen', 'Berlin', 'Hamburg', 'Bayern', 'Bundesweit'],
    officialSources: [
      { label: 'BERUFENET: Erzieher/in', url: 'https://web.arbeitsagentur.de/berufenet/beruf/9157' },
      { label: 'Make it in Germany: Gefragte Berufe', url: 'https://www.make-it-in-germany.com/de/arbeiten-in-deutschland/gefragte-berufe' },
    ],
    lastVerified: '2026-04-01',
  },
];
