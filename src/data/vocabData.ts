import type { PrepLevel, VocabEntry, VocabTopicId, VocabTopicMeta } from '../types/exam';

export const VOCAB_TOPICS: VocabTopicMeta[] = [
  {
    id: 'arbeit-beruf',
    title: { de: 'Arbeit und Beruf', ar: 'العمل والمهنة' },
    subtitle: { de: 'Bewerbung, Arbeitsalltag, Vertrag & Karriere', ar: 'التقديم للعمل، العقد واليومي المهني' },
  },
  {
    id: 'ausbildung',
    title: { de: 'Ausbildung', ar: 'التكوين المهني (Ausbildung)' },
    subtitle: { de: 'Duale Ausbildung, Berufsschule & Praxis in Deutschland', ar: 'التكوين المزدوج والمدرسة المهنية في ألمانيا' },
  },
  {
    id: 'studium',
    title: { de: 'Studium', ar: 'الدراسة الجامعية' },
    subtitle: { de: 'Universität, Vorlesung, Prüfung & Stipendium', ar: 'الجامعة، المحاضرات والامتحانات' },
  },
  {
    id: 'gesundheit',
    title: { de: 'Gesundheit', ar: 'الصحة' },
    subtitle: { de: 'Arztbesuch, Krankenkasse, Prävention & Wohlbefinden', ar: 'زيارة الطبيب، التأمين الصحي والوقاية' },
  },
  {
    id: 'umwelt',
    title: { de: 'Umwelt', ar: 'البيئة' },
    subtitle: { de: 'Klimaschutz, Nachhaltigkeit & Energie', ar: 'حماية المناخ والاستدامة والطاقة' },
  },
  {
    id: 'technologie',
    title: { de: 'Technologie', ar: 'التكنولوجيا' },
    subtitle: { de: 'Fortschritt, Innovation, Geräte & Automatisierung', ar: 'التطور التقني والابتكار والأتمتة' },
  },
  {
    id: 'digitalisierung',
    title: { de: 'Digitalisierung', ar: 'الرقمنة' },
    subtitle: { de: 'Homeoffice, Datenschutz, KI & digitale Verwaltung', ar: 'العمل عن بُعد، حماية البيانات والذكاء الاصطناعي' },
  },
  {
    id: 'gesellschaft',
    title: { de: 'Gesellschaft', ar: 'المجتمع' },
    subtitle: { de: 'Zusammenleben, Integration, Ehrenamt & Vielfalt', ar: 'التعايش، الاندماج والتطوع' },
  },
  {
    id: 'familie',
    title: { de: 'Familie', ar: 'الأسرة' },
    subtitle: { de: 'Erziehung, Generationen & Vereinbarkeit', ar: 'التربية، الأجيال والتوازن بين الأسرة والعمل' },
  },
  {
    id: 'bildung',
    title: { de: 'Bildung', ar: 'التعليم' },
    subtitle: { de: 'Schule, Weiterbildung, Chancengleichheit & Zertifikate', ar: 'المدرسة، التكوين المستمر وتكافؤ الفرص' },
  },
  {
    id: 'medien',
    title: { de: 'Medien', ar: 'الإعلام' },
    subtitle: { de: 'Nachrichten, Soziale Netzwerke & Medienkompetenz', ar: 'الأخبار، الشبكات الاجتماعية والوعي الإعلامي' },
  },
  {
    id: 'ernaehrung',
    title: { de: 'Ernährung', ar: 'التغذية' },
    subtitle: { de: 'Gesunde Kost, Lebensmittel & Konsumgewohnheiten', ar: 'الأكل الصحي، المواد الغذائية وعادات الاستهلاك' },
  },
  {
    id: 'reisen',
    title: { de: 'Reisen', ar: 'السفر' },
    subtitle: { de: 'Urlaub, Buchung, Tourismus & Unterkunft', ar: 'العطلة، الحجز والسياحة' },
  },
  {
    id: 'verkehr',
    title: { de: 'Verkehr', ar: 'النقل والمواصلات' },
    subtitle: { de: 'ÖPNV, Pendeln, Mobilität & Verkehrssicherheit', ar: 'النقل العمومي، التنقل اليومي والسلامة الطرقية' },
  },
  {
    id: 'wohnen',
    title: { de: 'Wohnen', ar: 'السكن' },
    subtitle: { de: 'Mietvertrag, Nebenkosten, WG & Nachbarschaft', ar: 'عقد الكراء، المصاريف الإضافية والجيرة' },
  },
  {
    id: 'freizeit',
    title: { de: 'Freizeit', ar: 'أوقات الفراغ' },
    subtitle: { de: 'Hobbys, Sportverein, Kultur & Erholung', ar: 'الهوايات، النوادي الرياضية والثقافة' },
  },
  {
    id: 'politik-gesellschaft',
    title: { de: 'Politik und Gesellschaft', ar: 'السياسة والمجتمع' },
    subtitle: { de: 'Demokratie, Wahlen, Gesetzgebung & Mitbestimmung', ar: 'الديمقراطية، الانتخابات والمشاركة المدنية' },
  },
  {
    id: 'kommunikation',
    title: { de: 'Kommunikation', ar: 'التواصل' },
    subtitle: { de: 'Gesprächsführung, Feedback, Konfliktlösung & Höflichkeit', ar: 'إدارة الحوار، الملاحظات وحل الخلافات' },
  },
];

function v(
  level: PrepLevel,
  topicId: VocabTopicId,
  idx: number,
  word: string,
  article: 'der' | 'die' | 'das' | undefined,
  plural: string | undefined,
  arabic: string,
  germanExplanation: string,
  example: string,
  synonyms: string[],
  collocations: string[]
): VocabEntry {
  return {
    id: `voc-${level.toLowerCase()}-${topicId}-${idx}`,
    level,
    topicId,
    word,
    article,
    plural,
    arabic,
    germanExplanation,
    example,
    synonyms,
    collocations,
  };
}

export const VOCAB_ENTRIES: VocabEntry[] = [
  // 1. Arbeit und Beruf
  v('B1', 'arbeit-beruf', 1, 'Bewerbung', 'die', 'die Bewerbungen', 'طلب التوظيف / الترشح', 'Schriftliches Angebot einer Person, eine bestimmte Stelle zu übernehmen.', 'Ich habe gestern meine Bewerbung an eine Firma in München geschickt.', ['Bewerbungsschreiben'], ['eine Bewerbung schreiben', 'eine Bewerbung einreichen']),
  v('B1', 'arbeit-beruf', 2, 'Arbeitsvertrag', 'der', 'die Arbeitsverträge', 'عقد العمل', 'Schriftliche Vereinbarung zwischen Arbeitgeber und Arbeitnehmer.', 'Vor dem ersten Arbeitstag unterschreibt man den Arbeitsvertrag.', ['Anstellungsvertrag'], ['einen Arbeitsvertrag unterschreiben', 'befristeter Arbeitsvertrag']),
  v('B1', 'arbeit-beruf', 3, 'Überstunde', 'die', 'die Überstunden', 'ساعة عمل إضافية', 'Arbeitszeit, die über die vereinbarte reguläre Arbeitszeit hinausgeht.', 'In dieser Woche musste ich vier Überstunden machen.', ['Mehrarbeit'], ['Überstunden machen', 'Überstunden abbauen']),
  v('B2', 'arbeit-beruf', 1, 'Berufserfahrung', 'die', 'die Berufserfahrungen', 'الخبرة المهنية', 'Praktische Kenntnisse, die man durch frühere Tätigkeiten erworben hat.', 'Für diese Position sind mindestens zwei Jahre Berufserfahrung erwünscht.', ['Praxiserfahrung'], ['Berufserfahrung sammeln', 'einschlägige Berufserfahrung']),
  v('B2', 'arbeit-beruf', 2, 'Aufstiegschance', 'die', 'die Aufstiegschancen', 'فرصة الترقية المهنية', 'Möglichkeit, im Unternehmen eine höhere Position zu erreichen.', 'Das Unternehmen bietet gute Weiterbildungen und klare Aufstiegschancen.', ['Karriereperspektive'], ['gute Aufstiegschancen haben', 'Aufstiegschancen nutzen']),
  v('B2', 'arbeit-beruf', 3, 'kündigen', undefined, undefined, 'يفسخ عقد العمل / يستقيل', 'Ein Arbeits- oder Vertragsverhältnis offiziell beenden.', 'Er hat seine Stelle fristgerecht gekündigt, um eine Ausbildung zu beginnen.', ['beenden', 'auflösen'], ['fristgerecht kündigen', 'den Vertrag kündigen']),

  // 2. Ausbildung
  v('B1', 'ausbildung', 1, 'Ausbildungsplatz', 'der', 'die Ausbildungsplätze', 'مقعد تكوين مهني', 'Freie Stelle in einem Betrieb, um einen anerkannten Beruf zu erlernen.', 'Viele junge Menschen aus Marokko suchen einen Ausbildungsplatz in der Pflege.', ['Lehrstelle'], ['einen Ausbildungsplatz finden', 'sich um einen Ausbildungsplatz bewerben']),
  v('B1', 'ausbildung', 2, 'Berufsschule', 'die', 'die Berufsschulen', 'المدرسة المهنية', 'Schule, die Auszubildende neben der praktischen Arbeit im Betrieb besuchen.', 'Während der dualen Ausbildung gehe ich zweimal pro Woche in die Berufsschule.', ['Fachschule'], ['die Berufsschule besuchen', 'Unterricht in der Berufsschule']),
  v('B1', 'ausbildung', 3, 'Vergütung', 'die', 'die Vergütungen', 'التعويض / الأجر الشهري للتكوين', 'Regelmäßige Bezahlung während der Ausbildung.', 'Die monatliche Vergütung steigt mit jedem Ausbildungsjahr.', ['Gehalt', 'Bezahlung'], ['eine angemessene Vergütung erhalten', 'Ausbildungsvergütung']),
  v('B2', 'ausbildung', 1, 'Anerkennung', 'die', 'die Anerkennungen', 'الاعتراف بالشهادة / المعادلة', 'Offizielle Bestätigung, dass ein ausländischer Abschluss gleichwertig ist.', 'Für das Visum ist oft die Anerkennung des Schulabschlusses erforderlich.', ['Gleichwertigkeit', 'Bestätigung'], ['die Anerkennung beantragen', 'offizielle Anerkennung']),
  v('B2', 'ausbildung', 2, 'Fachkräftemangel', 'der', '— (Singular)', 'نقص اليد العاملة المؤهلة', 'Zustand, in dem es zu wenige qualifizierte Arbeitskräfte für offene Stellen gibt.', 'Wegen des Fachkräftemangels stellen viele Betriebe internationale Azubis ein.', ['Personalmangel'], ['dem Fachkräftemangel entgegenwirken', 'akuter Fachkräftemangel']),
  v('B2', 'ausbildung', 3, 'Vorstellungsgespräch', 'das', 'die Vorstellungsgespräche', 'مقابلة العمل', 'Persönliches oder digitales Gespräch zur Auswahl eines Bewerbers.', 'Bereite dich gezielt auf häufige Fragen im Vorstellungsgespräch vor.', ['Bewerbungsgespräch'], ['ein Vorstellungsgespräch führen', 'zum Vorstellungsgespräch eingeladen werden']),

  // 3. Studium
  v('B1', 'studium', 1, 'Vorlesung', 'die', 'die Vorlesungen', 'محاضرة جامعية', 'Lehrveranstaltung an einer Hochschule, in der ein Professor ein Thema vorträgt.', 'Die Vorlesung in Informatik beginnt jeden Dienstag um 10 Uhr.', ['Vortrag'], ['eine Vorlesung besuchen', 'in der Vorlesung mitschreiben']),
  v('B1', 'studium', 2, 'Stipendium', 'das', 'die Stipendien', 'منحة دراسية', 'Finanzielle Unterstützung für Studierende mit guten Leistungen.', 'Dank eines Stipendiums kann sie ihr Masterstudium in Berlin finanzieren.', ['Förderung'], ['ein Stipendium beantragen', 'ein Stipendium erhalten']),
  v('B2', 'studium', 1, 'Immatrikulation', 'die', 'die Immatrikulationen', 'التسجيل الجامعي الرسمي', 'Offizielle Einschreibung als Studentin oder Student an einer Hochschule.', 'Für die Immatrikulation benötigt man ein anerkanntes Sprachzertifikat.', ['Einschreibung'], ['die Immatrikulation abschließen', 'Frist zur Immatrikulation']),
  v('B2', 'studium', 2, 'Regelstudienzeit', 'die', 'die Regelstudienzeiten', 'المدة القانونية للدراسة', 'Vorgesehene Anzahl an Semestern bis zum regulären Studienabschluss.', 'Ein Bachelorstudium dauert in der Regelstudienzeit sechs Semester.', ['vorgesehene Studiendauer'], ['in der Regelstudienzeit studieren', 'die Regelstudienzeit überschreiten']),

  // 4. Gesundheit
  v('B1', 'gesundheit', 1, 'Krankenkasse', 'die', 'die Krankenkassen', 'صندوق التأمين الصحي', 'Versicherung, die Kosten für Arztbesuche und Medikamente übernimmt.', 'In Deutschland muss jeder bei einer Krankenkasse versichert sein.', ['Krankenversicherung'], ['bei der Krankenkasse versichert sein', 'die Krankenkasse wechseln']),
  v('B1', 'gesundheit', 2, 'Vorsorge', 'die', 'die Vorsorgen', 'الوقاية / الفحص الوقائي', 'Maßnahmen, um Krankheiten frühzeitig zu verhindern oder zu erkennen.', 'Regelmäßige Bewegung und Vorsorge sind wichtig für ein gesundes Leben.', ['Prävention'], ['Vorsorge treffen', 'zur Vorsorgeuntersuchung gehen']),
  v('B2', 'gesundheit', 1, 'Ausgewogenheit', 'die', '— (Singular)', 'التوازن', 'Gutes Gleichgewicht zwischen verschiedenen Faktoren wie Arbeit und Erholung.', 'Psychische Gesundheit hängt stark von der Ausgewogenheit im Alltag ab.', ['Gleichgewicht', 'Balance'], ['auf Ausgewogenheit achten', 'innere Ausgewogenheit']),
  v('B2', 'gesundheit', 2, 'vorbeugen', undefined, undefined, 'يقي من / يتفادى مسبقاً', 'Durch frühzeitiges Handeln verhindern, dass ein Problem oder eine Krankheit entsteht.', 'Durch ausreichend Schlaf lässt sich Stress effektiv vorbeugen.', ['verhindern', 'vermeiden'], ['einer Krankheit vorbeugen', 'Burnout vorbeugen']),

  // 5. Umwelt
  v('B1', 'umwelt', 1, 'Umweltschutz', 'der', '— (Singular)', 'حماية البيئة', 'Alle Maßnahmen zum Schutz von Natur, Wasser, Luft und Klima.', 'Mülltrennung ist ein einfacher Beitrag zum Umweltschutz im Alltag.', ['Naturschutz'], ['einen Beitrag zum Umweltschutz leisten', 'aktiver Umweltschutz']),
  v('B1', 'umwelt', 2, 'erneuerbare Energie', 'die', 'die erneuerbaren Energien', 'الطاقة المتجددة', 'Energie aus Quellen wie Sonne, Wind oder Wasser, die nicht verbraucht werden.', 'Deutschland investiert stark in erneuerbare Energien wie Wind- und Solarkraft.', ['Ökoenergie'], ['auf erneuerbare Energien umsteigen', 'erneuerbare Energien ausbauen']),
  v('B2', 'umwelt', 1, 'Nachhaltigkeit', 'die', '— (Singular)', 'الاستدامة', 'Verantwortungsvoller Umgang mit Ressourcen für heutige und künftige Generationen.', 'Nachhaltigkeit spielt beim Einkaufen und Reisen eine immer größere Rolle.', ['Zukunftsfähigkeit'], ['auf Nachhaltigkeit achten', 'Nachhaltigkeit fördern']),
  v('B2', 'umwelt', 2, 'Treibhausgas', 'das', 'die Treibhausgase', 'غازات الدفيئة', 'Gase wie CO2, die zur Erwärmung der Erdatmosphäre beitragen.', 'Der öffentliche Nahverkehr hilft dabei, Treibhausgase deutlich zu reduzieren.', ['Emissionen'], ['Treibhausgase reduzieren', 'Ausstoß von Treibhausgasen']),

  // 6. Technologie
  v('B1', 'technologie', 1, 'Fortschritt', 'der', 'die Fortschritte', 'التقدم / التطور', 'Positive Weiterentwicklung in Technik, Wissenschaft oder Gesellschaft.', 'Der technische Fortschritt erleichtert viele Aufgaben im Beruf.', ['Weiterentwicklung'], ['große Fortschritte machen', 'technischer Fortschritt']),
  v('B1', 'technologie', 2, 'Erfindung', 'die', 'die Erfindungen', 'الاختراع', 'Neu entwickeltes technisches Gerät oder Verfahren.', 'Das Smartphone gehört zu den einflussreichsten Erfindungen unserer Zeit.', ['Neuerung'], ['eine Erfindung patentieren', 'bahnbrechende Erfindung']),
  v('B2', 'technologie', 1, 'Automatisierung', 'die', 'die Automatisierungen', 'الأتمتة / التشغيل الآلي', 'Übernahme von Arbeitsprozessen durch Maschinen oder Software.', 'Durch die Automatisierung verändern sich viele Berufsbilder in der Industrie.', ['Mechanisierung'], ['die Automatisierung vorantreiben', 'Folgen der Automatisierung']),
  v('B2', 'technologie', 2, 'innovativ', undefined, undefined, 'مبتكر / إبداعي', 'Neu, fortschrittlich und auf kreativen Ideen beruhend.', 'Start-ups entwickeln oft innovative Lösungen für Alltagsprobleme.', ['neuartig', 'zukunftsweisend'], ['innovative Technologien', 'innovativ denken']),

  // 7. Digitalisierung
  v('B1', 'digitalisierung', 1, 'Datenschutz', 'der', '— (Singular)', 'حماية البيانات الشخصية', 'Schutz persönlicher Daten vor Missbrauch im Internet und in Unternehmen.', 'Beim Umgang mit Online-Formularen ist der Datenschutz besonders wichtig.', ['Privatsphäre'], ['den Datenschutz beachten', 'strenger Datenschutz']),
  v('B1', 'digitalisierung', 2, 'Homeoffice', 'das', 'die Homeoffices', 'العمل من المنزل', 'Arbeiten von zu Hause aus mithilfe von Computer und Internet.', 'Seit der Digitalisierung bieten viele Firmen zwei Tage Homeoffice pro Woche an.', ['Telearbeit'], ['im Homeoffice arbeiten', 'Homeoffice ermöglichen']),
  v('B2', 'digitalisierung', 1, 'künstliche Intelligenz', 'die', '— (Singular)', 'الذكاء الاصطناعي', 'Software-Systeme, die Muster erkennen, Sprache verarbeiten und Aufgaben lösen.', 'Künstliche Intelligenz unterstützt Lernende heute beim Korrigieren von Texten.', ['KI'], ['künstliche Intelligenz einsetzen', 'Chancen und Risiken der KI']),
  v('B2', 'digitalisierung', 2, 'vernetzt', undefined, undefined, 'مترابط رقمياً / متصل', 'Über digitale Netzwerke miteinander verbunden.', 'In einer global vernetzten Arbeitswelt sind Sprachkenntnisse unverzichtbar.', ['verbunden', 'digitalisiert'], ['weltweit vernetzt sein', 'vernetzte Systeme']),

  // 8. Gesellschaft
  v('B1', 'gesellschaft', 1, 'Ehrenamt', 'das', 'die Ehrenämter', 'العمل التطوعي', 'Freiwillige, unbezahlte Tätigkeit für das Gemeinwohl.', 'Viele Menschen engagieren sich im Ehrenamt, zum Beispiel im Sportverein.', ['Freiwilligenarbeit'], ['ein Ehrenamt übernehmen', 'ehrenamtlich tätig sein']),
  v('B1', 'gesellschaft', 2, 'Zusammenleben', 'das', '— (Singular)', 'التعايش المشترك', 'Gemeinsames Leben von Menschen unterschiedlicher Herkunft in einer Gesellschaft.', 'Respekt und Offenheit fördern ein friedliches Zusammenleben.', ['Miteinander'], ['ein harmonisches Zusammenleben', 'das Zusammenleben stärken']),
  v('B2', 'gesellschaft', 1, 'Chancengleichheit', 'die', '— (Singular)', 'تكافؤ الفرص', 'Gleiche Möglichkeiten für alle Menschen unabhängig von Herkunft oder Geschlecht.', 'Kostenlose Bildungsangebote tragen maßgeblich zur Chancengleichheit bei.', ['Gleichberechtigung'], ['Chancengleichheit gewährleisten', 'für Chancengleichheit sorgen']),
  v('B2', 'gesellschaft', 2, 'demografischer Wandel', 'der', '— (Singular)', 'التحول الديموغرافي', 'Veränderung der Altersstruktur einer Bevölkerung, etwa durch höhere Lebenserwartung.', 'Der demografische Wandel verstärkt den Bedarf an jungen Fachkräften.', ['Bevölkerungsentwicklung'], ['Folgen des demografischen Wandels', 'auf den demografischen Wandel reagieren']),

  // 9. Familie
  v('B1', 'familie', 1, 'Erziehung', 'die', '— (Singular)', 'التربية', 'Begleitung und Förderung von Kindern durch Eltern oder Erzieher.', 'In der Erziehung sind klare Regeln ebenso wichtig wie Vertrauen.', ['Kindererziehung'], ['eine liebevolle Erziehung', 'Verantwortung für die Erziehung tragen']),
  v('B1', 'familie', 2, 'Generation', 'die', 'die Generationen', 'الجيل', 'Altersgruppe von Menschen, die etwa zur selben Zeit geboren wurden.', 'Zwischen den Generationen gibt es oft unterschiedliche Vorstellungen von Arbeit.', ['Altersgruppe'], ['junge Generation', 'der Austausch zwischen Generationen']),
  v('B2', 'familie', 1, 'Vereinbarkeit', 'die', '— (Singular)', 'التوفيق / الملاءمة (بين العمل والأسرة)', 'Möglichkeit, Beruf und Familienleben gut miteinander zu verbinden.', 'Flexible Arbeitszeiten verbessern die Vereinbarkeit von Beruf und Familie.', ['Verbindbarkeit'], ['Vereinbarkeit von Beruf und Familie', 'die Vereinbarkeit fördern']),
  v('B2', 'familie', 2, 'Elternzeit', 'die', 'die Elternzeiten', 'إجازة الأبوة / الأمومة', 'Gesetzlich geschützte berufliche Auszeit zur Betreuung eines Kindes.', 'Immer mehr Väter nehmen nach der Geburt ihres Kindes mehrere Monate Elternzeit.', ['Erziehungsurlaub'], ['Elternzeit nehmen', 'in Elternzeit gehen']),

  // 10. Bildung
  v('B1', 'bildung', 1, 'Weiterbildung', 'die', 'die Weiterbildungen', 'التكوين المستمر', 'Kurse oder Seminare nach der Schule oder Ausbildung zur beruflichen Entwicklung.', 'Eine sprachliche Weiterbildung verbessert die Chancen auf dem Arbeitsmarkt.', ['Fortbildung'], ['eine Weiterbildung absolvieren', 'berufliche Weiterbildung']),
  v('B1', 'bildung', 2, 'Abschluss', 'der', 'die Abschlüsse', 'الشهادة / التخرج', 'Erfolgreiches Ende einer Schule, Ausbildung oder eines Studiums.', 'Nach drei Jahren Ausbildung erhält man einen anerkannten Abschluss.', ['Zertifikat', 'Zeugnis'], ['einen Abschluss machen', 'einen Abschluss anerkennen lassen']),
  v('B2', 'bildung', 1, 'lebenslanges Lernen', 'das', '— (Singular)', 'التعلم مدى الحياة', 'Kontinuierliches Weiterlernen in allen Lebensphasen.', 'In einer schnellen Berufswelt wird lebenslanges Lernen zur Selbstverständlichkeit.', ['stetige Weiterentwicklung'], ['Bereitschaft zu lebenslangem Lernen', 'lebenslanges Lernen fördern']),
  v('B2', 'bildung', 2, 'Qualifikation', 'die', 'die Qualifikationen', 'المؤهل / الكفاءة المهنية', 'Nachgewiesene fachliche und persönliche Fähigkeiten für eine Tätigkeit.', 'Neben guten Deutschkenntnissen zählen auch soziale Qualifikationen.', ['Befähigung', 'Kompetenz'], ['eine Qualifikation erwerben', 'zusätzliche Qualifikationen']),

  // 11. Medien
  v('B1', 'medien', 1, 'Nachricht', 'die', 'die Nachrichten', 'الخبر / النشرة الإخبارية', 'Aktuelle Information über Ereignisse in Politik, Wirtschaft oder Alltag.', 'Ich höre jeden Morgen deutsche Nachrichten, um mein Hörverstehen zu trainieren.', ['Meldung', 'Bericht'], ['Nachrichten verfolgen', 'aktuelle Nachrichten']),
  v('B1', 'medien', 2, 'soziales Netzwerk', 'das', 'die sozialen Netzwerke', 'شبكة التواصل الاجتماعي', 'Online-Plattform, auf der Menschen Inhalte teilen und kommunizieren.', 'Soziale Netzwerke verbinden Familien über große Entfernungen hinweg.', ['Social Media'], ['in sozialen Netzwerken aktiv sein', 'soziale Netzwerke kritisch nutzen']),
  v('B2', 'medien', 1, 'Medienkompetenz', 'die', '— (Singular)', 'الوعي والكفاءة الإعلامية', 'Fähigkeit, Medieninhalte kritisch zu prüfen und verantwortungsvoll zu nutzen.', 'Medienkompetenz hilft dabei, seriöse Quellen von Falschmeldungen zu unterscheiden.', ['Medienverständnis'], ['Medienkompetenz stärken', 'über Medienkompetenz verfügen']),
  v('B2', 'medien', 2, 'Quelle', 'die', 'die Quellen', 'المصدر', 'Ursprung einer Information, Aussage oder Statistik.', 'Vor dem Teilen eines Artikels sollte man immer die Quelle überprüfen.', ['Beleg', 'Ursprung'], ['eine zuverlässige Quelle', 'Quellen angeben']),

  // 12. Ernährung
  v('B1', 'ernaehrung', 1, 'Lebensmittel', 'das', 'die Lebensmittel', 'المادة الغذائية', 'Produkte, die Menschen essen oder trinken.', 'Auf dem Wochenmarkt kaufe ich gerne frische und regionale Lebensmittel.', ['Nahrungsmittel'], ['Lebensmittel einkaufen', 'Lebensmittel verschwenden']),
  v('B1', 'ernaehrung', 2, 'ausgewogen', undefined, undefined, 'متوازن (غذائياً)', 'Mit allen wichtigen Nährstoffen im richtigen Verhältnis.', 'Eine ausgewogene Ernährung gibt Energie für den ganzen Lerntag.', ['gesund', 'vielseitig'], ['sich ausgewogen ernähren', 'ausgewogene Mahlzeit']),
  v('B2', 'ernaehrung', 1, 'Lebensmittelverschwendung', 'die', '— (Singular)', 'تبذير الطعام', 'Wegwerfen von eigentlich noch genießbaren Nahrungsmitteln.', 'Durch bessere Einkaufsplanung lässt sich Lebensmittelverschwendung deutlich verringern.', ['Wegwerfen von Essen'], ['Lebensmittelverschwendung vermeiden', 'gegen Lebensmittelverschwendung vorgehen']),
  v('B2', 'ernaehrung', 2, 'Inhaltsstoff', 'der', 'die Inhaltsstoffe', 'المكوّن الغذائي', 'Bestandteil, der in einem verarbeiteten Lebensmittel enthalten ist.', 'Immer mehr Verbraucher achten auf die Inhaltsstoffe auf der Verpackung.', ['Zutat', 'Bestandteil'], ['natürliche Inhaltsstoffe', 'Inhaltsstoffe prüfen']),

  // 13. Reisen
  v('B1', 'reisen', 1, 'Unterkunft', 'die', 'die Unterkünfte', 'الإقامة / مكان السكن المؤقت', 'Ort, an dem man während einer Reise übernachtet (Hotel, Hostel, Ferienwohnung).', 'Wir haben unsere Unterkunft in Hamburg schon drei Monate im Voraus gebucht.', ['Quartier', 'Übernachtungsmöglichkeit'], ['eine Unterkunft buchen', 'preiswerte Unterkunft']),
  v('B1', 'reisen', 2, 'Sehenswürdigkeit', 'die', 'die Sehenswürdigkeiten', 'معلم سياحي', 'Bekanntes Bauwerk oder interessanter Ort für Besucher einer Stadt.', 'Das Brandenburger Tor ist eine berühmte Sehenswürdigkeit in Berlin.', ['Attraktion'], ['Sehenswürdigkeiten besichtigen', 'beliebte Sehenswürdigkeit']),
  v('B2', 'reisen', 1, 'Massentourismus', 'der', '— (Singular)', 'السياحة الجماعية الكثيفة', 'Sehr hohe Zahl an Touristen an einem Ort, oft mit Belastungen für Umwelt und Bewohner.', 'Viele historische Städte suchen nach Lösungen gegen den Massentourismus.', ['Übertourismus'], ['Folgen des Massentourismus', 'den Massentourismus begrenzen']),
  v('B2', 'reisen', 2, 'Stornierung', 'die', 'die Stornierungen', 'إلغاء الحجز', 'Offizielle Rücknahme einer Buchung oder Reservierung.', 'Bitte beachten Sie die Bedingungen für eine kostenlose Stornierung.', ['Absage', 'Rücktritt'], ['eine Stornierung vornehmen', 'kostenfreie Stornierung']),

  // 14. Verkehr
  v('B1', 'verkehr', 1, 'Nahverkehr', 'der', '— (Singular)', 'النقل العمومي المحلي', 'Öffentliche Busse, Straßenbahnen und S-Bahnen in einer Stadt oder Region.', 'Mit dem Deutschlandticket kann man den öffentlichen Nahverkehr deutschlandweit nutzen.', ['ÖPNV'], ['öffentlicher Nahverkehr', 'den Nahverkehr ausbauen']),
  v('B1', 'verkehr', 2, 'pendeln', undefined, undefined, 'يتنقل يومياً بين السكن والعمل', 'Regelmäßig zwischen Wohnort und Arbeits- oder Studienort hin- und herfahren.', 'Er pendelt jeden Tag 30 Minuten mit dem Zug von Bonn nach Köln.', ['hin- und herfahren'], ['zur Arbeit pendeln', 'täglich pendeln']),
  v('B2', 'verkehr', 1, 'Verkehrswende', 'die', '— (Singular)', 'التحول نحو النقل المستدام', 'Übergang von Autos mit Verbrennungsmotor hin zu klimafreundlicher Mobilität.', 'Sichere Fahrradwege und pünktliche Züge sind zentral für die Verkehrswende.', ['Mobilitätswende'], ['die Verkehrswende gestalten', 'Maßnahmen zur Verkehrswende']),
  v('B2', 'verkehr', 2, 'Verkehrsanbindung', 'die', 'die Verkehrsanbindungen', 'الربط بالمواصلات', 'Erreichbarkeit eines Ortes über Straßen, Busse und Bahnlinien.', 'Bei der Wohnungssuche ist eine gute Verkehrsanbindung besonders wichtig.', ['Erreichbarkeit'], ['eine günstige Verkehrsanbindung haben', 'hervorragende Verkehrsanbindung']),

  // 15. Wohnen
  v('B1', 'wohnen', 1, 'Nebenkosten', 'die', 'die Nebenkosten (Plural)', 'المصاريف الإضافية للسكن', 'Zusätzliche Wohnkosten neben der Kaltmiete (z. B. Wasser, Heizung, Müll).', 'Die Kaltmiete beträgt 520 Euro, dazu kommen 140 Euro Nebenkosten.', ['Betriebskosten'], ['hohe Nebenkosten', 'Nebenkosten abrechnen']),
  v('B1', 'wohnen', 2, 'Kaution', 'die', 'die Kautionen', 'الضمان المالي للكراء', 'Sicherheitsbetrag, den Mieter zu Beginn des Mietvertrags hinterlegen.', 'Beim Auszug erhält man die Kaution zurück, wenn die Wohnung in Ordnung ist.', ['Sicherheitsleistung'], ['eine Kaution hinterlegen', 'die Kaution zurückzahlen']),
  v('B2', 'wohnen', 1, 'Wohnungsmangel', 'der', '— (Singular)', 'أزمة / نقص السكن', 'Situation, in der es in Städten zu wenige bezahlbare Wohnungen gibt.', 'Der Wohnungsmangel in Großstädten erschwert Studierenden die Zimmersuche.', ['Wohnungsknappheit'], ['gegen den Wohnungsmangel vorgehen', 'akuter Wohnungsmangel']),
  v('B2', 'wohnen', 2, 'Mietpreisbremse', 'die', 'die Mietpreisbremsen', 'قانون ضبط أسعار الكراء', 'Gesetzliche Regelung, die starke Mieterhöhungen bei Neuvermietungen begrenzt.', 'In der Diskussion fordern viele eine konsequente Umsetzung der Mietpreisbremse.', ['Mietbegrenzung'], ['die Mietpreisbremse einführen', 'Wirkung der Mietpreisbremse']),

  // 16. Freizeit
  v('B1', 'freizeit', 1, 'Ausgleich', 'der', 'die Ausgleiche', 'التوازن / الترويح عن النفس', 'Aktivität, die Stress aus Beruf oder Studium ausgleicht.', 'Joggen im Park ist für mich der beste Ausgleich nach dem Deutschkurs.', ['Entspannung', 'Balance'], ['einen Ausgleich finden', 'sportlicher Ausgleich']),
  v('B1', 'freizeit', 2, 'Verein', 'der', 'die Vereine', 'الجمعية / النادي', 'Zusammenschluss von Menschen mit gemeinsamen Interessen wie Sport oder Musik.', 'In einem Sportverein lernt man in Deutschland schnell neue Leute kennen.', ['Club', 'Verband'], ['einem Verein beitreten', 'im Verein trainieren']),
  v('B2', 'freizeit', 1, 'Erholungswert', 'der', 'die Erholungswerte', 'قيمة الاستجمام والراحة', 'Grad, in dem eine Freizeitaktivität Körper und Geist regeneriert.', 'Ein Spaziergang in der Natur hat oft einen höheren Erholungswert als Bildschirmzeit.', ['Entspannungseffekt'], ['einen hohen Erholungswert bieten', 'den Erholungswert steigern']),
  v('B2', 'freizeit', 2, 'Freizeitgestaltung', 'die', 'die Freizeitgestaltungen', 'تنظيم أوقات الفراغ', 'Art und Weise, wie jemand seine freie Zeit plant und verbringt.', 'Eine bewusste Freizeitgestaltung beugt Erschöpfung vor.', ['Freizeitplanung'], ['aktive Freizeitgestaltung', 'Möglichkeiten zur Freizeitgestaltung']),

  // 17. Politik und Gesellschaft
  v('B1', 'politik-gesellschaft', 1, 'Wahl', 'die', 'die Wahlen', 'الانتخاب / الانتخابات', 'Demokratische Abstimmung, bei der Bürger politische Vertreter bestimmen.', 'Vor einer Wahl informieren sich viele Bürger über die Parteiprogramme.', ['Abstimmung'], ['an einer Wahl teilnehmen', 'zur Wahl gehen']),
  v('B1', 'politik-gesellschaft', 2, 'Gesetz', 'das', 'die Gesetze', 'القانون', 'Verbindliche staatliche Regel, die für alle Bürger gilt.', 'Das neue Gesetz erleichtert Fachkräften die Einreise nach Deutschland.', ['Vorschrift', 'Regelung'], ['ein Gesetz verabschieden', 'sich an Gesetze halten']),
  v('B2', 'politik-gesellschaft', 1, 'Mitbestimmung', 'die', '— (Singular)', 'المشاركة في اتخاذ القرار', 'Recht von Bürgern oder Mitarbeitenden, bei Entscheidungen mitzuwirken.', 'Demokratische Mitbestimmung beginnt oft schon auf kommunaler Ebene.', ['Partizipation', 'Beteiligung'], ['politische Mitbestimmung', 'Mitbestimmung ermöglichen']),
  v('B2', 'politik-gesellschaft', 2, 'Kompromiss', 'der', 'die Kompromisse', 'الحل التوافقي / التسوية', 'Einigung, bei der beide Seiten auf einen Teil ihrer Forderungen verzichten.', 'In einer Diskussion über strittige Themen ist ein fairer Kompromiss oft die beste Lösung.', ['Einigung', 'Übereinkunft'], ['einen Kompromiss schließen', 'kompromissbereit sein']),

  // 18. Kommunikation
  v('B1', 'kommunikation', 1, 'Missverständnis', 'das', 'die Missverständnisse', 'سوء الفهم', 'Falsche Auffassung einer Aussage oder Absicht im Gespräch.', 'Durch offenes Nachfragen lassen sich Missverständnisse schnell klären.', ['Fehlinterpretation'], ['ein Missverständnis klären', 'Missverständnisse vermeiden']),
  v('B1', 'kommunikation', 2, 'Rückmeldung', 'die', 'die Rückmeldungen', 'الرد / الملاحظة الراجعة', 'Antwort oder Bewertung zu einer Anfrage, Leistung oder Idee.', 'Vielen Dank für Ihre schnelle Rückmeldung auf meine E-Mail.', ['Feedback', 'Antwort'], ['eine Rückmeldung geben', 'auf Rückmeldung warten']),
  v('B2', 'kommunikation', 1, 'Argumentation', 'die', 'die Argumentationen', 'الحجاج / تقديم الحجج', 'Logischer Aufbau von Gründen, Beispielen und Belegen für eine Position.', 'Eine überzeugende Argumentation berücksichtigt auch mögliche Gegenargumente.', ['Beweisführung'], ['eine schlüssige Argumentation', 'die Argumentation stützen']),
  v('B2', 'kommunikation', 2, 'konstruktiv', undefined, undefined, 'بنّاء / إيجابي', 'Auf eine Lösung gerichtet, sachlich und hilfreich.', 'Konstruktive Kritik hilft Lernenden, ihre Schwächen gezielt zu verbessern.', ['sachlich', 'lösungsorientiert'], ['konstruktive Kritik üben', 'ein konstruktives Gespräch führen']),
];

export function getVocabByLevelAndTopic(
  level: PrepLevel,
  topicId?: VocabTopicId | 'alle'
): VocabEntry[] {
  return VOCAB_ENTRIES.filter(
    (entry) =>
      entry.level === level &&
      (!topicId || topicId === 'alle' || entry.topicId === topicId)
  );
}
