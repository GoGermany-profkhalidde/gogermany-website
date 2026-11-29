import type {
  CareerPresetId,
  CoverLetterInput,
  CvData,
} from '../types/careerStudio';

export interface CareerProfessionPreset {
  id: CareerPresetId;
  shortTitle: string;
  label: string;
  categoryTag: string;
  description: string;
  cv: Omit<CvData, 'photoDataUrl' | 'photoFrame' | 'theme'>;
  coverLetter: Omit<CoverLetterInput, 'showPhotoInHeader'>;
}

export const CAREER_PROFESSION_PRESETS: CareerProfessionPreset[] = [
  {
    id: 'pflege',
    shortTitle: 'Pflegefachfrau / Pflegefachmann',
    label: 'Muster 1: Ausbildung zur Pflegefachfrau / zum Pflegefachmann (Krankenhaus / Seniorenheim)',
    categoryTag: 'Ausbildung · Gesundheit',
    description:
      'Kompletter Lebenslauf & DIN-5008-Anschreiben für Kliniken, Krankenhäuser und Senioreneinrichtungen in Deutschland.',
    cv: {
      goal: 'ausbildung',
      targetTitle: 'Bewerbung um einen Ausbildungsplatz zur Pflegefachfrau / zum Pflegefachmann',
      fullName: 'Amina El Idrissi',
      streetAddress: 'Avenue Hassan II, Nr. 18',
      postalCity: '10000 Rabat, Marokko',
      phone: '+212 6 41 28 93 15',
      email: 'amina.elidrissi@example.com',
      birthDate: '19.03.2002',
      birthPlace: 'Rabat',
      nationality: 'Marokkanisch',
      education: [
        {
          id: 'pflege-edu-1',
          degree: 'Intensivkurs Deutsch B1–B2 (Zertifikat telc Deutsch B2)',
          institution: 'GoGermany Sprachakademie – Prof. Khalid',
          location: 'Online / Rabat',
          period: '08/2024 – 04/2025',
          details: 'Schwerpunkt: Fachsprache Pflege, Patientenkommunikation & Dokumentation',
        },
        {
          id: 'pflege-edu-2',
          degree: 'Allgemeine Hochschulreife (Baccalauréat Sciences de la Vie et de la Terre)',
          institution: 'Lycée Moulay Youssef',
          location: 'Rabat',
          period: '09/2018 – 06/2021',
          details: 'Schwerpunkte: Biologie, Chemie, Gesundheitslehre und Fremdsprachen',
        },
      ],
      experience: [
        {
          id: 'pflege-exp-1',
          role: 'Praktikantin in der Grundpflege & Patientenbetreuung',
          organization: 'Clinique Internationale de Rabat – Station Innere Medizin',
          location: 'Rabat',
          period: '01/2024 – 07/2024',
          details:
            'Unterstützung bei der Körperpflege und Mobilisation, Begleitung zu Untersuchungen, Vitalzeichenkontrolle unter Anleitung sowie Übergaben im Stationsteam',
        },
        {
          id: 'pflege-exp-2',
          role: 'Ehrenamtliche Helferin in der Seniorenbetreuung',
          organization: 'Association Rahma für ältere Menschen',
          location: 'Rabat',
          period: '10/2022 – 12/2023',
          details:
            'Alltagsbegleitung, gemeinsame Gespräche und Spaziergänge, Unterstützung bei Mahlzeiten sowie Förderung der sozialen Teilhabe',
        },
      ],
      languages: [
        { id: 'pflege-lang-1', language: 'Arabisch', level: 'Muttersprache' },
        { id: 'pflege-lang-2', language: 'Deutsch', level: 'B2 (telc Deutsch B2 Zertifikat)' },
        { id: 'pflege-lang-3', language: 'Französisch', level: 'Fließend (C1)' },
        { id: 'pflege-lang-4', language: 'Englisch', level: 'Gute Kenntnisse (B1)' },
      ],
      skills: [
        'Empathie & geduldiger Umgang mit pflegebedürftigen Menschen',
        'Belastbarkeit & Bereitschaft zum Schicht- und Wochenenddienst',
        'Erste-Hilfe-Grundkenntnisse & Hygienebewusstsein',
        'Sorgfältige Pflegedokumentation & MS Office',
        'Teamfähigkeit, Zuverlässigkeit & interkulturelle Kompetenz',
      ],
      signatureCity: 'Rabat',
    },
    coverLetter: {
      applicationType: 'ausbildung',
      applicantName: 'Amina El Idrissi',
      applicantAddress: 'Avenue Hassan II, Nr. 18\n10000 Rabat, Marokko',
      applicantPhone: '+212 6 41 28 93 15',
      applicantEmail: 'amina.elidrissi@example.com',
      targetRole: 'Pflegefachfrau',
      targetOrganization: 'Universitätsklinikum Heidelberg',
      targetOrganizationAddress: 'Im Neuenheimer Feld 672\n69120 Heidelberg',
      contactPerson: 'Frau Becker',
      previousExperience:
        'Siebenmonatiges Pflegepraktikum auf der Station Innere Medizin der Clinique Internationale de Rabat (Unterstützung bei der Grundpflege, Mobilisation und Vitalzeichenkontrolle) sowie über einjährige ehrenamtliche Betreuung in einer Senioreneinrichtung.',
      languageLevel: 'Deutsch B2 (telc / Goethe-Zertifikat)',
      personalMotivation:
        'Der respektvolle Umgang mit Menschen in sensiblen Lebenssituationen erfüllt mich sehr. Die generalistische Pflegeausbildung in Deutschland verbindet fundierte Theorie mit moderner Klinikpraxis und eröffnet mir eine langfristige berufliche Perspektive im Gesundheitswesen.',
      signatureCity: 'Rabat',
    },
  },
  {
    id: 'hotellerie',
    shortTitle: 'Hotellerie & Gastronomie',
    label: 'Muster 2: Ausbildung in Hotellerie & Gastronomie (Hotelfach / Koch / Restaurantfach)',
    categoryTag: 'Ausbildung · Gastgewerbe',
    description:
      'Für Ausbildungsplätze als Hotelfachmann/-frau, Koch/Köchin oder Fachkraft für Gastronomie in deutschen Hotels & Restaurants.',
    cv: {
      goal: 'ausbildung',
      targetTitle: 'Bewerbung um einen Ausbildungsplatz als Hotelfachmann / Fachmann für Restaurants',
      fullName: 'Karim Benjelloun',
      streetAddress: 'Boulevard Zerktouni, Nr. 74',
      postalCity: '40000 Marrakesch, Marokko',
      phone: '+212 6 55 19 42 08',
      email: 'karim.benjelloun@example.com',
      birthDate: '07.11.2001',
      birthPlace: 'Marrakesch',
      nationality: 'Marokkanisch',
      education: [
        {
          id: 'hotel-edu-1',
          degree: 'Intensivkurs Deutsch A1–B1 (telc Deutsch B1 bestanden, B2 laufend)',
          institution: 'GoGermany Sprachakademie – Prof. Khalid',
          location: 'Online / Marrakesch',
          period: '05/2024 – heute',
          details: 'Schwerpunkt: Gästekommunikation, Service-Vokabular & Telefongespräche',
        },
        {
          id: 'hotel-edu-2',
          degree: 'Berufsschuldiplom in Hotel- und Tourismusmanagement (Technicien Hôtellerie)',
          institution: 'Institut Spécialisé de Technologie Appliquée Hôtelière et Touristique',
          location: 'Marrakesch',
          period: '09/2020 – 06/2022',
          details: 'Schwerpunkte: Rezeption, Gästeservice, Küchenorganisation & Hygiene (HACCP)',
        },
        {
          id: 'hotel-edu-3',
          degree: 'Abitur / Baccalauréat Lettres et Langues',
          institution: 'Lycée Ibn Abbad',
          location: 'Marrakesch',
          period: '09/2017 – 06/2020',
          details: 'Fremdsprachenschwerpunkt und Kommunikation',
        },
      ],
      experience: [
        {
          id: 'hotel-exp-1',
          role: 'Service- und Empfangsmitarbeiter (Vollzeit & Saison)',
          organization: 'Riad & Boutique-Hotel Atlas Royal',
          location: 'Marrakesch',
          period: '09/2022 – 04/2024',
          details:
            'Check-in und Check-out internationaler Gäste, Frühstücks- und Abendservice, Reservierungsverwaltung sowie professionelle Gästebetreuung in vier Sprachen',
        },
        {
          id: 'hotel-exp-2',
          role: 'Praktikant in Küche & Restaurantservice',
          organization: 'Hotel Palmeraie Resort',
          location: 'Marrakesch',
          period: '04/2022 – 07/2022',
          details:
            'Vorbereitung von Buffets, Eindecken von Banketten, Einhaltung der Hygienestandards und Unterstützung der Köche im Tagesgeschäft',
        },
      ],
      languages: [
        { id: 'hotel-lang-1', language: 'Arabisch', level: 'Muttersprache' },
        { id: 'hotel-lang-2', language: 'Deutsch', level: 'B1 (telc B1 Zertifikat, B2 in Vorbereitung)' },
        { id: 'hotel-lang-3', language: 'Französisch', level: 'Fließend (C1)' },
        { id: 'hotel-lang-4', language: 'Englisch', level: 'Sehr gut (B2)' },
      ],
      skills: [
        'Herzliche Gastgebermentalität & gepflegtes Auftreten',
        'Erfahrung mit Hotel-Buchungssoftware & Kassensystemen',
        'HACCP-Hygienegrundlagen & strukturierter Serviceablauf',
        'Flexibilität bei Schicht-, Feiertags- und Wochenendarbeit',
        'Mehrsprachige Gästekommunikation & Stressresistenz',
      ],
      signatureCity: 'Marrakesch',
    },
    coverLetter: {
      applicationType: 'ausbildung',
      applicantName: 'Karim Benjelloun',
      applicantAddress: 'Boulevard Zerktouni, Nr. 74\n40000 Marrakesch, Marokko',
      applicantPhone: '+212 6 55 19 42 08',
      applicantEmail: 'karim.benjelloun@example.com',
      targetRole: 'Hotelfachmann',
      targetOrganization: 'Hotel Bayerischer Hof München',
      targetOrganizationAddress: 'Promenadeplatz 2–6\n80333 München',
      contactPerson: 'Herr Schneider',
      previousExperience:
        'Berufliche Grundausbildung im Hotel- und Tourismusmanagement sowie über anderthalb Jahre Praxiserfahrung im Empfang, Frühstücksservice und in der internationalen Gästebetreuung in Marrakesch.',
      languageLevel: 'Deutsch B1 (telc / Goethe-Zertifikat)',
      personalMotivation:
        'Es begeistert mich, Gästen aus aller Welt einen unvergesslichen Aufenthalt zu bereiten. Mit meiner Mehrsprachigkeit, meiner Serviceorientierung und meiner hohen Einsatzbereitschaft möchte ich die deutsche Hotellerie von Grund auf professionell erlernen.',
      signatureCity: 'Marrakesch',
    },
  },
  {
    id: 'technik',
    shortTitle: 'Technik, Handwerk & Industrie',
    label: 'Muster 3: Ausbildung in Technik, Handwerk & Industrie (Mechatroniker / Elektroniker / Kfz)',
    categoryTag: 'Ausbildung · Technik',
    description:
      'Ideal für Mechatroniker, Elektroniker für Betriebstechnik, Kfz-Mechatroniker, Industriemechaniker & SHK-Handwerk.',
    cv: {
      goal: 'ausbildung',
      targetTitle: 'Bewerbung um einen Ausbildungsplatz als Mechatroniker / Elektroniker',
      fullName: 'Mehdi Tazi',
      streetAddress: 'Rue Al Massira, Nr. 29',
      postalCity: '90000 Tanger, Marokko',
      phone: '+212 6 63 80 14 27',
      email: 'mehdi.tazi@example.com',
      birthDate: '22.08.2000',
      birthPlace: 'Tanger',
      nationality: 'Marokkanisch',
      education: [
        {
          id: 'tech-edu-1',
          degree: 'Deutsch-Intensivkurs B1–B2 (Zertifikat telc Deutsch B2)',
          institution: 'GoGermany Sprachakademie – Prof. Khalid',
          location: 'Online / Tanger',
          period: '06/2024 – 03/2025',
          details: 'Schwerpunkt: Technisches Deutsch, Arbeitssicherheit & Werkstattkommunikation',
        },
        {
          id: 'tech-edu-2',
          degree: 'Fachdiplom Elektromechanik & Automatisierungstechnik (Technicien Spécialisé)',
          institution: 'OFPPT – Institut Spécialisé de Technologie Appliquée Tanger',
          location: 'Tanger',
          period: '09/2019 – 07/2021',
          details: 'Schwerpunkte: Schaltpläne, Steuerungstechnik (SPS), Pneumatik & Wartung',
        },
        {
          id: 'tech-edu-3',
          degree: 'Technisches Abitur (Baccalauréat Sciences et Technologies Électriques)',
          institution: 'Lycée Technique Moulay Youssef',
          location: 'Tanger',
          period: '09/2016 – 06/2019',
          details: 'Schwerpunkte: Elektrotechnik, Mathematik und Mechanik',
        },
      ],
      experience: [
        {
          id: 'tech-exp-1',
          role: 'Technischer Mitarbeiter in Wartung & Instandhaltung',
          organization: 'Tanger Automotive Components SARL',
          location: 'Tanger',
          period: '10/2021 – 05/2024',
          details:
            'Fehlersuche an Produktionsanlagen, vorbeugende Wartung von Elektromotoren und Sensoren, Lesen technischer Zeichnungen sowie Dokumentation nach Qualitätsstandards',
        },
        {
          id: 'tech-exp-2',
          role: 'Praktikant in der Kfz- und Werkstattelektrik',
          organization: 'Garage Atlas Service Auto',
          location: 'Tanger',
          period: '03/2021 – 06/2021',
          details:
            'Unterstützung bei Fahrzeugdiagnose, Austausch elektrischer Komponenten und sicherer Umgang mit Mess- und Prüfgeräten',
        },
      ],
      languages: [
        { id: 'tech-lang-1', language: 'Arabisch', level: 'Muttersprache' },
        { id: 'tech-lang-2', language: 'Deutsch', level: 'B2 (telc Deutsch B2)' },
        { id: 'tech-lang-3', language: 'Französisch', level: 'Fließend (C1)' },
        { id: 'tech-lang-4', language: 'Englisch', level: 'Technisches Englisch (B1)' },
      ],
      skills: [
        'Lesen von Schaltplänen, technischen Zeichnungen & Prüfprotokollen',
        'Grundlagen SPS-Steuerung, Pneumatik & Messtechnik (Multimeter)',
        'Handwerkliches Geschick & präzise, sicherheitsbewusste Arbeitsweise',
        'Führerschein Klasse B',
        'MS Office & Grundkenntnisse in AutoCAD',
      ],
      signatureCity: 'Tanger',
    },
    coverLetter: {
      applicationType: 'ausbildung',
      applicantName: 'Mehdi Tazi',
      applicantAddress: 'Rue Al Massira, Nr. 29\n90000 Tanger, Marokko',
      applicantPhone: '+212 6 63 80 14 27',
      applicantEmail: 'mehdi.tazi@example.com',
      targetRole: 'Mechatroniker',
      targetOrganization: 'Robert Bosch GmbH – Werk Feuerbach',
      targetOrganizationAddress: 'Wernerstraße 51\n70469 Stuttgart',
      contactPerson: 'Herr Dipl.-Ing. Hoffmann',
      previousExperience:
        'Abgeschlossene technische Fachausbildung in Elektromechanik sowie mehr als zweieinhalb Jahre praktische Erfahrung in der Anlagenwartung, Fehlersuche an Sensoren und Elektromotoren sowie Kfz-Diagnostik in der Industriezone Tanger.',
      languageLevel: 'Deutsch B2 (telc / Goethe-Zertifikat)',
      personalMotivation:
        'Mich fasziniert das Zusammenspiel aus Mechanik, Elektronik und moderner Automatisierungstechnik. Die duale Ausbildung in Deutschland steht weltweit für höchste technische Qualität – ich möchte mein handwerkliches Verständnis gezielt vertiefen und langfristig als zuverlässiger Facharbeiter tätig sein.',
      signatureCity: 'Tanger',
    },
  },
  {
    id: 'studium',
    shortTitle: 'Studium / Studienkolleg & Werkstudent',
    label: 'Muster 4: Studium / Studienkolleg & Werkstudententätigkeit in Deutschland',
    categoryTag: 'Hochschule · Studium',
    description:
      'Für Bewerbungen an Universitäten, Fachhochschulen, Studienkollegs (T-/M-/W-Kurs) sowie Werkstudentenstellen.',
    cv: {
      goal: 'studium',
      targetTitle: 'Bewerbung um einen Studienplatz (B.Sc. Informatik) / Werkstudententätigkeit',
      fullName: 'Salma Chraibi',
      streetAddress: 'Rue Abou Inane, Nr. 12',
      postalCity: '30000 Fès, Marokko',
      phone: '+212 6 70 33 18 94',
      email: 'salma.chraibi@example.com',
      birthDate: '04.09.2003',
      birthPlace: 'Fès',
      nationality: 'Marokkanisch',
      education: [
        {
          id: 'stud-edu-1',
          degree: 'Vorbereitungskurs Deutsch C1 Hochschule (telc C1 Hochschule / TestDaF)',
          institution: 'GoGermany Sprachakademie – Prof. Khalid',
          location: 'Online / Fès',
          period: '09/2024 – heute',
          details: 'Wissenschaftliches Schreiben, Hörverstehen Vorlesungen & Fachvorträge',
        },
        {
          id: 'stud-edu-2',
          degree: 'Grundstudium Mathematik & Informatik (DEUG – 4 Semester)',
          institution: 'Université Sidi Mohamed Ben Abdellah (FSDM)',
          location: 'Fès',
          period: '09/2021 – 07/2023',
          details: 'Schwerpunkte: Algorithmen, Datenstrukturen, Lineare Algebra & Datenbanken (Note: 15,8/20)',
        },
        {
          id: 'stud-edu-3',
          degree: 'Allgemeine Hochschulreife (Baccalauréat Sciences Mathématiques A)',
          institution: 'Lycée Abdelkrim Raiss',
          location: 'Fès',
          period: '09/2018 – 06/2021',
          details: 'Abschluss mit Auszeichnung („Très Bien“)',
        },
      ],
      experience: [
        {
          id: 'stud-exp-1',
          role: 'Studentische Tutorin für Programmiergrundlagen (Python & Java)',
          organization: 'Informatik-Fachschaft FSDM',
          location: 'Fès',
          period: '10/2022 – 06/2024',
          details:
            'Begleitung von Erstsemestern in Übungsgruppen, Erklärung von Algorithmen und Korrektur kleiner Web- und Softwareprojekte',
        },
        {
          id: 'stud-exp-2',
          role: 'Werkstudentin / Praktikantin Webentwicklung',
          organization: 'Atlas Digital Solutions SARL',
          location: 'Fès',
          period: '07/2023 – 02/2024',
          details:
            'Mitwirkung an TypeScript- und React-Oberflächen, Datenbankabfragen mit SQL sowie agile Zusammenarbeit mit Git',
        },
      ],
      languages: [
        { id: 'stud-lang-1', language: 'Arabisch', level: 'Muttersprache' },
        { id: 'stud-lang-2', language: 'Deutsch', level: 'C1 (telc C1 Hochschule in Vorbereitung, B2 sehr gut)' },
        { id: 'stud-lang-3', language: 'Französisch', level: 'Fließend (C1)' },
        { id: 'stud-lang-4', language: 'Englisch', level: 'Sehr gut (B2+ / Fachliteratur)' },
      ],
      skills: [
        'Programmierung: Python, Java, TypeScript, HTML/CSS & SQL',
        'Analytisches & strukturiertes wissenschaftliches Arbeiten',
        'Git, Linux-Grundlagen & MS Office / LaTeX',
        'Präsentations- und Teamkompetenz aus Tutorien',
        'Hohe Eigenmotivation & interkulturelle Offenheit',
      ],
      signatureCity: 'Fès',
    },
    coverLetter: {
      applicationType: 'studium',
      applicantName: 'Salma Chraibi',
      applicantAddress: 'Rue Abou Inane, Nr. 12\n30000 Fès, Marokko',
      applicantPhone: '+212 6 70 33 18 94',
      applicantEmail: 'salma.chraibi@example.com',
      targetRole: 'Bachelor Informatik (B.Sc.)',
      targetOrganization: 'RWTH Aachen University',
      targetOrganizationAddress: 'Templergraben 55\n52062 Aachen',
      contactPerson: 'Zulassungsausschuss Fakultät für Informatik',
      previousExperience:
        'Vier erfolgreich absolvierte Semester in Mathematik und Informatik (DEUG) an der Universität Fès, Tätigkeit als studentische Tutorin für Python/Java sowie ein achtmonatiges Praktikum in der Webentwicklung mit TypeScript und SQL.',
      languageLevel: 'Deutsch C1 (telc C1 Hochschule / TestDaF)',
      personalMotivation:
        'Deutschland bietet im Bereich Informatik und angewandte Forschung exzellente Studienbedingungen mit enger Verzahnung von Theorie und Praxis. Ich möchte mein mathematisches Fundament an der RWTH Aachen ausbauen und parallel als Werkstudentin Praxiserfahrung sammeln.',
      signatureCity: 'Fès',
    },
  },
  {
    id: 'fachkraft',
    shortTitle: 'Anerkennung & Direkteinstieg Fachkraft',
    label: 'Muster 5: Anerkennung & Direkteinstieg als Fachkraft',
    categoryTag: 'Fachkraft · Anerkennung',
    description:
      'Für qualifizierte Fachkräfte mit Berufsabschluss/Studium im Anerkennungsverfahren (§ 16d / § 18a / § 18b) oder Direkteinstieg.',
    cv: {
      goal: 'anerkennung',
      targetTitle: 'Bewerbung als Fachkraft (Anerkennung & Direkteinstieg in Deutschland)',
      fullName: 'Omar Alaoui',
      streetAddress: 'Boulevard Anfa, Nr. 105',
      postalCity: '20100 Casablanca, Marokko',
      phone: '+212 6 18 92 44 61',
      email: 'omar.alaoui@example.com',
      birthDate: '11.01.1996',
      birthPlace: 'Casablanca',
      nationality: 'Marokkanisch',
      education: [
        {
          id: 'fach-edu-1',
          degree: 'Berufssprachkurs Deutsch B2 (telc Deutsch B2 Zertifikat)',
          institution: 'GoGermany Sprachakademie – Prof. Khalid',
          location: 'Online / Casablanca',
          period: '03/2024 – 01/2025',
          details: 'Schwerpunkt: Berufssprache, Fachgespräche, Qualitätsmanagement & Bewerbung',
        },
        {
          id: 'fach-edu-2',
          degree: 'Staatlich anerkannter Abschluss als Gesundheits- und Krankenpfleger (Infirmier Polyvalent, B.Sc.)',
          institution: 'ISPITS – Institut Supérieur des Professions Infirmières et Techniques de Santé',
          location: 'Casablanca',
          period: '09/2015 – 07/2018',
          details: '3-jähriges Vollzeitstudium (Theorie & Klinikpraxis) – Defizitbescheid / Anerkennung in Vorbereitung',
        },
      ],
      experience: [
        {
          id: 'fach-exp-1',
          role: 'Examinierter Krankenpfleger (Station Chirurgie & Notaufnahme)',
          organization: 'Centre Hospitalier Universitaire Ibn Rochd',
          location: 'Casablanca',
          period: '09/2019 – heute',
          details:
            'Eigenständige Behandlungspflege, Medikamentenmanagement, Wundversorgung, Patientenaufnahme, interdisziplinäre Zusammenarbeit mit Ärzteteams sowie Einarbeitung neuer Kollegen',
        },
        {
          id: 'fach-exp-2',
          role: 'Krankenpfleger in der ambulanten und stationären Versorgung',
          organization: 'Polyclinique du Parc',
          location: 'Casablanca',
          period: '09/2018 – 08/2019',
          details:
            'Prä- und postoperative Patientenbetreuung, Überwachung von Vitalparametern und lückenlose Pflegedokumentation',
        },
      ],
      languages: [
        { id: 'fach-lang-1', language: 'Arabisch', level: 'Muttersprache' },
        { id: 'fach-lang-2', language: 'Deutsch', level: 'B2 (telc Deutsch B2, Fachsprache Pflege)' },
        { id: 'fach-lang-3', language: 'Französisch', level: 'Verhandlungssicher (C1)' },
        { id: 'fach-lang-4', language: 'Englisch', level: 'Gute Kenntnisse (B1)' },
      ],
      skills: [
        'Über 6 Jahre klinische Berufserfahrung in Chirurgie & Notaufnahme',
        'Professionelle Wundversorgung, Medikamenten- & Hygienemanagement',
        'Anerkennungsverfahren (§ 16d AufenthG) aktiv vorbereitet',
        'Digitale Pflegedokumentation & MS Office',
        'Hohe Verantwortungsbereitschaft, Ruhe in Notfällen & Teamführung',
      ],
      signatureCity: 'Casablanca',
    },
    coverLetter: {
      applicationType: 'arbeitsplatz',
      applicantName: 'Omar Alaoui',
      applicantAddress: 'Boulevard Anfa, Nr. 105\n20100 Casablanca, Marokko',
      applicantPhone: '+212 6 18 92 44 61',
      applicantEmail: 'omar.alaoui@example.com',
      targetRole: 'Gesundheits- und Krankenpfleger im Anerkennungsverfahren (m/w/d)',
      targetOrganization: 'Charité – Universitätsmedizin Berlin',
      targetOrganizationAddress: 'Charitéplatz 1\n10117 Berlin',
      contactPerson: 'Frau Dr. Weber (Pflegedirektion)',
      previousExperience:
        'Dreijähriges staatliches Pflegestudium (ISPITS Casablanca) sowie über sechs Jahre vollzeitliche Berufserfahrung als examinierter Krankenpfleger in der Chirurgie, Notaufnahme und postoperativen Versorgung.',
      languageLevel: 'Deutsch B2 (telc / Goethe-Zertifikat)',
      personalMotivation:
        'Ich möchte meine langjährige klinische Fachkompetenz gezielt im deutschen Gesundheitssystem einbringen und die berufliche Anerkennung bzw. Kenntnisprüfung erfolgreich in Ihrem Haus abschließen. Mein telc-B2-Zertifikat sowie alle übersetzten Abschlussunterlagen liegen bereits vollständig vor.',
      signatureCity: 'Casablanca',
    },
  },
];

export function getCareerProfessionPreset(
  presetId: CareerPresetId
): CareerProfessionPreset | undefined {
  return CAREER_PROFESSION_PRESETS.find((p) => p.id === presetId);
}
