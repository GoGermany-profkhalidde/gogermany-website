import type { B2TelcSpezialLesen3Set } from '../types/b2TelcSpezial';

const COLLECTION = 'B2 telc Spezial – Teil 1';
const INSTR_DE =
  'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Info-Texte (a–l). Welcher Text passt zu welcher Situation? Für manche Situationen gibt es keinen passenden Text – markieren Sie dann „x“.';
const INSTR_AR =
  'اقرأ أولاً الحالات العشر (11–20) ثم الإعلانات الاثني عشر (a–l). اختر الإعلان المناسب لكل حالة، وإذا لم يوجد نص مناسب اختر "x".';

export const B2_TELC_SPEZIAL_LESEN3_SETS: B2TelcSpezialLesen3Set[] = [
  {
    id: 'b2-spezial-t1-l3-set-1',
    part: 'lesen-3',
    setNumber: 1,
    collectionLabel: COLLECTION,
    titleDe: 'Set 1 · Weiterbildung, Kurse & Beruf',
    titleAr: 'المجموعة 1 · التكوين المستمر، الدورات والعمل',
    themeTag: 'Weiterbildung & Alltag',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    notices: [
      {
        key: 'a',
        title: 'Abendkurs Buchhaltung für Einsteiger',
        text: 'Volkshochschule Nord: Dienstags und donnerstags von 18:30 bis 20:45 Uhr lernen Sie Grundlagen der doppelten Buchführung und Rechnungsprüfung. Keine Vorkenntnisse nötig. Abschluss mit VHS-Zertifikat.',
      },
      {
        key: 'b',
        title: 'Intensiv-Workshop: Sicher präsentieren im Beruf',
        text: 'Samstag & Sonntag, jeweils 9:00–16:00 Uhr. Trainieren Sie freie Rede, Körpersprache und den Umgang mit kritischen Rückfragen vor kleinem Publikum. Maximal 8 Teilnehmende.',
      },
      {
        key: 'c',
        title: 'Pflege-Fachsprache B2/C1 (Online-Abendgruppe)',
        text: 'Speziell für internationale Pflegekräfte: Übergabegespräche, Pflegedokumentation und Kommunikation mit Angehörigen. Live per Video, dreimal wöchentlich ab 19:00 Uhr.',
      },
      {
        key: 'd',
        title: 'Ausbildungsmesse Handwerk & Industrie',
        text: 'Am kommenden Samstag öffnen 45 regionale Betriebe in der Stadthalle ihre Stände. Bringen Sie Ihren Lebenslauf mit – Personalchefs führen vor Ort erste Kurzgespräche. Eintritt frei.',
      },
      {
        key: 'e',
        title: 'Ferien-Schwimmkurs für Grundschulkinder',
        text: 'In den Osterferien täglich 10:00–11:30 Uhr im Hallenbad Süd. Für Kinder von 6 bis 10 Jahren, die sicher das Seepferdchen-Abzeichen ablegen möchten.',
      },
      {
        key: 'f',
        title: 'Kostenlose Bewerbungsberatung für Berufsrückkehrer',
        text: 'Sie möchten nach der Elternzeit wieder einsteigen? Unsere Beraterinnen prüfen Ihre Unterlagen, helfen bei der Aktualisierung des Lebenslaufs und geben Tipps zu Teilzeitmodellen. Termin nach Vereinbarung.',
      },
      {
        key: 'g',
        title: 'Wochenendseminar: Grundlagen der Fotografie',
        text: 'Entdecken Sie Blende, Belichtungszeit und Bildkomposition mit Ihrer eigenen Spiegelreflex- oder Systemkamera. Gemeinsamer Fotospaziergang am Sonntagnachmittag inklusive.',
      },
      {
        key: 'h',
        title: 'Erste-Hilfe-Kurs für Führerschein & Betrieb',
        text: 'Anerkannter 9-Stunden-Lehrgang an einem einzigen Samstag. Inklusive offizieller Teilnahmebescheinigung für Fahrerlaubnisbehörden und betriebliche Ersthelfer.',
      },
      {
        key: 'i',
        title: 'Tandem-Sprachtreff im Kulturcafé',
        text: 'Jeden Mittwoch ab 18:00 Uhr treffen sich Deutschlernende und Muttersprachler zum lockeren Austausch bei Kaffee und Tee. Ohne Anmeldung, kostenlos.',
      },
      {
        key: 'j',
        title: 'Excel-Aufbaukurs für Fortgeschrittene',
        text: 'Pivot-Tabellen, komplexe Formeln und automatisierte Diagramme. Voraussetzung: sicherer Umgang mit Grundfunktionen. Vollzeit: Montag bis Mittwoch, 9:00–15:30 Uhr.',
      },
      {
        key: 'k',
        title: 'Lernpaten für Jugendliche gesucht',
        text: 'Der Verein „Zukunft Bildung“ sucht ehrenamtliche Helferinnen und Helfer, die zweimal pro Woche nachmittags Schülerinnen und Schüler bei Hausaufgaben in Mathe und Deutsch unterstützen.',
      },
      {
        key: 'l',
        title: 'Existenzgründung leicht gemacht – Infoabend',
        text: 'Die Handwerkskammer informiert am 14. Mai um 18:00 Uhr über Businessplan, Förderkredite und Versicherungen für Menschen, die ein eigenes kleines Unternehmen eröffnen wollen.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Eine Krankenschwester aus dem Ausland sucht einen Abendkurs per Internet, um medizinische Berichte und Gespräche mit Patientenfamilien zu üben.',
        solution: 'c',
        explanationDe: 'Anzeige c bietet einen Online-Abendkurs für Pflege-Fachsprache inklusive Dokumentation und Angehörigengesprächen.',
        explanationAr: 'الإعلان c يقدم دورة مسائية أونلاين للغة التمريض والتوثيق والتواصل مع ذوي المرضى.',
      },
      {
        number: 12,
        situation:
          'Ihr Bruder möchte am Wochenende lernen, wie er im Büro selbstbewusster Vorträge hält und auf Fragen reagiert.',
        solution: 'b',
        explanationDe: 'Anzeige b ist ein Wochenend-Workshop zu freier Rede, Präsentation und kritischen Rückfragen.',
        explanationAr: 'الإعلان b عبارة عن ورشة نهاية أسبوع لتطوير مهارات العرض والتحدث بثقة أمام الجمهور.',
      },
      {
        number: 13,
        situation:
          'Eine Mutter war drei Jahre in Elternzeit und braucht kostenlose Hilfe beim Überarbeiten ihres Lebenslaufs.',
        solution: 'f',
        explanationDe: 'Anzeige f richtet sich kostenlos an Berufsrückkehrer nach der Elternzeit mit Lebenslauf-Check.',
        explanationAr: 'الإعلان f يقدم استشارة مجانية للعودة للعمل بعد إجازة الأبوة والأمومة ومراجعة السيرة الذاتية.',
      },
      {
        number: 14,
        situation:
          'Sie möchten ein eigenes Café eröffnen und suchen eine kostenlose Beratung zu Mietverträgen für Gastronomiebetriebe in der Innenstadt.',
        solution: 'x',
        explanationDe: 'Anzeige l behandelt Businessplan und Förderkredite allgemein, aber keine kostenlose Beratung speziell zu Gastronomie-Mietverträgen.',
        explanationAr: 'لا يوجد إعلان يقدم استشارة مجانية مخصصة لعقود إيجار المقاهي في وسط المدينة (x).',
      },
      {
        number: 15,
        situation:
          'Ein Bekannter will bald den Autoführerschein machen und benötigt an einem Samstag den offiziellen Nachweis über einen Erste-Hilfe-Lehrgang.',
        solution: 'h',
        explanationDe: 'Anzeige h bietet den anerkannten 9-Stunden-Erste-Hilfe-Kurs an einem Samstag mit Bescheinigung.',
        explanationAr: 'الإعلان h يقدم دورة إسعافات أولية معترف بها يوم السبت مع شهادة رسمية لرخصة القيادة.',
      },
      {
        number: 16,
        situation:
          'Ihre Kollegin arbeitet tagsüber und möchte abends ohne Vorkenntnisse die Grundlagen der Buchführung erlernen.',
        solution: 'a',
        explanationDe: 'Anzeige a bietet einen VHS-Abendkurs in Buchhaltung speziell für Einsteiger ohne Vorkenntnisse.',
        explanationAr: 'الإعلان a يقدم دورة مسائية في أساسيات المحاسبة للمبتدئين دون خبرة مسبقة.',
      },
      {
        number: 17,
        situation:
          'Ein Schulabsolvent sucht einen Ausbildungsplatz und möchte am Wochenende direkt mit Unternehmen aus der Region sprechen.',
        solution: 'd',
        explanationDe: 'Anzeige d bewirbt die Ausbildungsmesse am Samstag mit direkten Kurzgesprächen bei 45 Betrieben.',
        explanationAr: 'الإعلان d يعلن عن معرض للتكوين المهني يوم السبت مع مقابلات مباشرة مع 45 شركة.',
      },
      {
        number: 18,
        situation:
          'Ein Rentner hat nachmittags Zeit und möchte Jugendlichen kostenlos bei den Schulaufgaben helfen.',
        solution: 'k',
        explanationDe: 'Anzeige k sucht ehrenamtliche Lernpaten für die nachmittägliche Hausaufgabenhilfe.',
        explanationAr: 'الإعلان k يبحث عن متطوعين لمساعدة التلاميذ في واجباتهم المدرسية بعد الظهر.',
      },
      {
        number: 19,
        situation:
          'Sie beherrschen Excel im Grundbereich bereits gut und suchen einen dreitägigen Vollzeitkurs für Pivot-Tabellen.',
        solution: 'j',
        explanationDe: 'Anzeige j ist ein dreitägiger Vollzeit-Aufbaukurs (Mo–Mi) für Pivot-Tabellen und komplexe Formeln.',
        explanationAr: 'الإعلان j يقدم دورة متقدمة لمدة ثلاثة أيام بدوام كامل لجداول Pivot وصيغ إكسل.',
      },
      {
        number: 20,
        situation:
          'Ihre Freundin sucht einen zertifizierten Spanisch-Einzelunterricht für Geschäftsreisen am frühen Morgen.',
        solution: 'x',
        explanationDe: 'Keine der Anzeigen bietet zertifizierten Spanisch-Einzelunterricht am frühen Morgen an.',
        explanationAr: 'لا يوجد إعلان يقدم دروساً فردية معتمدة للغة الإسبانية في الصباح الباكر (x).',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l3-set-2',
    part: 'lesen-3',
    setNumber: 2,
    collectionLabel: COLLECTION,
    titleDe: 'Set 2 · Freizeit, Reisen & Kultur',
    titleAr: 'المجموعة 2 · أوقات الفراغ، السفر والثقافة',
    themeTag: 'Reisen & Freizeit',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    notices: [
      {
        key: 'a',
        title: 'Geführte Radtour entlang der Elbe',
        text: 'Drei Tage Aktivurlaub von Dresden nach Meißen und zurück. Leihräder, Gepäcktransport von Hotel zu Hotel und deutschsprachige Reiseleitung im Preis enthalten.',
      },
      {
        key: 'b',
        title: 'Familien-Campingplatz am Bodensee',
        text: 'Direkt am Ufer mit eigenem Sandstrand, Spielplatz und Kinderanimation im Juli und August. Hunde sind auf einem separaten Platzbereich herzlich willkommen.',
      },
      {
        key: 'c',
        title: 'Nachtwächterführung durch die historische Altstadt',
        text: 'Jeden Freitag und Samstag um 21:00 Uhr ab Marktplatz. Spannende Geschichten aus dem Mittelalter im Schein der Laterne. Dauer: 90 Minuten, keine Anmeldung nötig.',
      },
      {
        key: 'd',
        title: 'Kochabend: Mediterrane Küche ohne Fleisch',
        text: 'Am 22. Juni von 18:00 bis 21:30 Uhr in der Genusswerkstatt. Gemeinsam bereiten wir fünf vegetarische Gerichte mit frischen Kräutern zu. Zutaten und Rezeptheft inklusive.',
      },
      {
        key: 'e',
        title: 'Reparatur-Café im Stadtteilzentrum',
        text: 'Defekter Toaster, kaputte Kaffeemaschine oder wackeliger Stuhl? Jeden ersten Samstag im Monat helfen ehrenamtliche Techniker kostenlos beim gemeinsamen Reparieren.',
      },
      {
        key: 'f',
        title: 'Senioren-Wandergruppe „Gemütlich unterwegs“',
        text: 'Alle zwei Wochen donnerstags leichte Rundwanderungen von 6 bis 8 Kilometern ohne steile Anstiege, anschließend gemeinsame Einkehr in einem Gasthof.',
      },
      {
        key: 'g',
        title: 'Museumspass für Studierende & Auszubildende',
        text: 'Für nur 24 Euro ein ganzes Jahr freier Eintritt in zwölf städtische Museen und Sonderausstellungen. Gültiger Schüler-, Azubi- oder Studierendenausweis erforderlich.',
      },
      {
        key: 'h',
        title: 'Kletterhalle „Gipfelsturm“ – Schnupperkurs',
        text: 'Zweistündige Einführung ins sichere Klettern für Erwachsene ohne Vorerfahrung. Kletterschuhe und Sicherungsgurt werden kostenlos gestellt.',
      },
      {
        key: 'i',
        title: 'Bücherflohmarkt der Stadtbibliothek',
        text: 'Über 5.000 gut erhaltene Romane, Kinderbücher und Reiseführer für jeweils 1 bis 3 Euro. Sonntag von 11:00 bis 16:00 Uhr im Innenhof.',
      },
      {
        key: 'j',
        title: 'Ferienwohnung in den Allgäuer Alpen',
        text: 'Ruhige 3-Zimmer-Wohnung mit Bergblick, voll ausgestatteter Küche und Süd-Balkon. Ideal für Erholungssuchende. Nichtraucherwohnung, keine Haustiere erlaubt.',
      },
      {
        key: 'k',
        title: 'Sommerkonzert im Schlosspark (Open Air)',
        text: 'Das Jugendsinfonieorchester spielt bekannte Filmmusik unter freiem Himmel. Picknickdecken dürfen mitgebracht werden. Beginn 19:30 Uhr, Tickets an der Abendkasse.',
      },
      {
        key: 'l',
        title: 'Carsharing-Angebot für Wochenendausflüge',
        text: 'Günstige 48-Stunden-Pauschale für Kleinwagen und Kombis inklusive 300 Freikilometern. Einfache Buchung per App, Abholung an 18 Stationen im Stadtgebiet.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Ein Ehepaar möchte mit seinen zwei Kindern und dem Familienhund im August am Wasser campen.',
        solution: 'b',
        explanationDe: 'Anzeige b bietet einen Familien-Campingplatz am Bodensee mit Strand, Kinderanimation im August und Bereich für Hunde.',
        explanationAr: 'الإعلان b يوفر مخيماً عائلياً على بحيرة بودنسي مع شاطئ وأنشطة للأطفال ومكان مخصص للكلاب.',
      },
      {
        number: 12,
        situation:
          'Ihr Nachbar besitzt ein kaputtes Küchengerät und möchte es kostenlos gemeinsam mit Helfern instand setzen.',
        solution: 'e',
        explanationDe: 'Anzeige e ist das kostenlose Reparatur-Café für defekte Haushaltsgeräte.',
        explanationAr: 'الإعلان e هو مقهى الإصلاح المجاني لإصلاح الأجهزة المنزلية المعطلة مع متطوعين.',
      },
      {
        number: 13,
        situation:
          'Eine Auszubildende liebt Kunst und Geschichte und sucht eine günstige Jahreskarte für mehrere Museen.',
        solution: 'g',
        explanationDe: 'Anzeige g bietet den günstigen Jahres-Museumspass speziell auch für Auszubildende.',
        explanationAr: 'الإعلان g يقدم بطاقة سنوية مخفضة لـ 12 متحفاً تشمل المتدربين والطلاب.',
      },
      {
        number: 14,
        situation:
          'Ihre Großeltern möchten regelmäßig in einer Gruppe kurze, flache Spaziergänge in der Natur unternehmen.',
        solution: 'f',
        explanationDe: 'Anzeige f organisiert leichte 6–8-km-Wanderungen ohne steile Anstiege für Senioren.',
        explanationAr: 'الإعلان f ينظم جولات مشي خفيفة ومنبسطة لكبار السن كل أسبوعين.',
      },
      {
        number: 15,
        situation:
          'Sie möchten mit Freunden eine dreitägige Fahrradreise machen, bei der Ihre Koffer automatisch zur nächsten Unterkunft gebracht werden.',
        solution: 'a',
        explanationDe: 'Anzeige a beinhaltet eine dreitägige Elbe-Radtour inklusive Gepäcktransport von Hotel zu Hotel.',
        explanationAr: 'الإعلان a يقدم رحلة دراجات لثلاثة أيام تشمل نقل الحقائب بين الفنادق.',
      },
      {
        number: 16,
        situation:
          'Ein Bekannter sucht einen professionellen Geigenunterricht für Kinder ab sechs Jahren.',
        solution: 'x',
        explanationDe: 'Es gibt ein Open-Air-Orchesterkonzert (k), aber keinen Geigenunterricht für Kinder.',
        explanationAr: 'لا يوجد إعلان يقدم دروس كمان للأطفال (x).',
      },
      {
        number: 17,
        situation:
          'Eine Freundin isst kein Fleisch und möchte an einem Abend neue Gerichte aus dem Mittelmeerraum kochen lernen.',
        solution: 'd',
        explanationDe: 'Anzeige d bietet einen vegetarischen mediterranen Kochabend an.',
        explanationAr: 'الإعلان d يعلن عن أمسية طبخ نباتية لأطباق البحر المتوسط.',
      },
      {
        number: 18,
        situation:
          'Sie möchten zum ersten Mal Klettern ausprobieren, haben aber noch keine eigene Ausrüstung.',
        solution: 'h',
        explanationDe: 'Anzeige h ist ein Schnupperkurs für Anfänger, bei dem Schuhe und Gurt kostenlos verliehen werden.',
        explanationAr: 'الإعلان h يقدم دورة تجريبية للتسلق للمبتدئين مع توفير المعدات مجاناً.',
      },
      {
        number: 19,
        situation:
          'Sie besitzen kein eigenes Auto, möchten aber am Wochenende einen Kombi für einen Ausflug mieten.',
        solution: 'l',
        explanationDe: 'Anzeige l bietet eine Wochenend-Pauschale für Kleinwagen und Kombis per Carsharing.',
        explanationAr: 'الإعلان l يوفر استئجار سيارة لعطلة نهاية الأسبوع عبر خدمة مشاركة السيارات.',
      },
      {
        number: 20,
        situation:
          'Ein Tourist sucht eine kostenlose Stadtführung auf Arabisch am Montagvormittag.',
        solution: 'x',
        explanationDe: 'Anzeige c findet nur freitags und samstags abends statt und erwähnt keine Führung auf Arabisch.',
        explanationAr: 'لا يوجد إعلان لجولة سياحية مجانية باللغة العربية صباح الاثنين (x).',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l3-set-3',
    part: 'lesen-3',
    setNumber: 3,
    collectionLabel: COLLECTION,
    titleDe: 'Set 3 · Wohnen, Gesundheit & Service',
    titleAr: 'المجموعة 3 · السكن، الصحة والخدمات اليومية',
    themeTag: 'Alltag & Beratung',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    notices: [
      {
        key: 'a',
        title: 'Mieterberatung der Verbraucherzentrale',
        text: 'Fragen zur Nebenkostenabrechnung, Mieterhöhung oder Kündigung? Unsere Juristen prüfen Ihre Unterlagen donnerstags von 14:00 bis 18:00 Uhr gegen eine kleine Pauschale von 15 Euro.',
      },
      {
        key: 'b',
        title: 'Rückenschule für Büroangestellte',
        text: '10 Termine mittwochs 17:30 Uhr. Gezielte Kräftigungs- und Dehnübungen gegen Verspannungen. Von gesetzlichen Krankenkassen bis zu 80 % bezuschusst.',
      },
      {
        key: 'c',
        title: 'Umzugshelfer mit Transporter – Fair & Schnell',
        text: 'Studentisches Team unterstützt bei Wohnungsumzügen im gesamten Stadtgebiet. Inklusive Möbelabbau, Transportdecken und kurzfristigen Wochenendterminen.',
      },
      {
        key: 'd',
        title: 'Offener Kleidertausch im Bürgerhaus',
        text: 'Bringen Sie bis zu acht saubere Kleidungsstücke mit und nehmen Sie neue Lieblingsstücke kostenlos mit nach Hause. Samstag, 13:00–17:00 Uhr.',
      },
      {
        key: 'e',
        title: 'Schlafberatung in der Apotheke am Markt',
        text: 'Leiden Sie unter Einschlafproblemen? Wir beraten Sie kostenfrei zu pflanzlichen Mitteln, Abendroutinen und gesunder Schlafhygiene.',
      },
      {
        key: 'f',
        title: 'Energie-Check für Privathaushalte',
        text: 'Unabhängige Energieberater besuchen Sie zu Hause, messen den Stromverbrauch alter Geräte und zeigen konkrete Einsparmöglichkeiten bei Heizung und Strom.',
      },
      {
        key: 'g',
        title: 'Kinderbetreuung im Notfall („Leihomas & Leihopas“)',
        text: 'Wenn Kita oder Schule unerwartet ausfallen, vermittelt unser Familienbüro geprüfte, erfahrene Betreuungspersonen stundenweise direkt zu Ihnen nach Hause.',
      },
      {
        key: 'h',
        title: 'Zahnarztpraxis Dr. Weber – Abendsprechstunde',
        text: 'Speziell für Berufstätige bieten wir dienstags und donnerstags Termine bis 20:00 Uhr an. Moderne Prophylaxe und einfühlsame Behandlung für Angstpatienten.',
      },
      {
        key: 'i',
        title: 'Fahrrad-Selbsthilfewerkstatt auf dem Campus',
        text: 'Platter Reifen oder schleifende Bremsen? Spezialwerkzeug steht bereit, und freiwillige Mechaniker zeigen Ihnen, wie Sie Ihr Rad selbst reparieren. Nur Materialkosten.',
      },
      {
        key: 'j',
        title: 'Günstige Gebraucht-Möbel im Sozialkaufhaus',
        text: 'Gut erhaltene Tische, Regale, Sofas und Haushaltswaren für jedes Budget. Auf Wunsch liefern wir größere Möbelstücke gegen Aufpreis bis in die Wohnung.',
      },
      {
        key: 'k',
        title: 'Ernährungsberatung bei Lebensmittelallergien',
        text: 'Individuelle Einzelgespräche zu Laktose-, Gluten- und Nussunverträglichkeiten mit praktischen Einkaufslisten und Rezeptvorschlägen.',
      },
      {
        key: 'l',
        title: 'Nachbarschaftshilfe: Einkaufsservice für Senioren',
        text: 'Freiwillige Helfer erledigen zweimal wöchentlich den Supermarkteinkauf und Apothekengänge für ältere oder mobilitätseingeschränkte Bewohner im Viertel.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Ihre Vermieterin hat eine ungewöhnlich hohe Nebenkostenabrechnung geschickt, die Sie rechtlich prüfen lassen möchten.',
        solution: 'a',
        explanationDe: 'Anzeige a bietet juristische Mieterberatung genau zu Nebenkostenabrechnungen und Mieterhöhungen.',
        explanationAr: 'الإعلان a يقدم استشارة قانونية للمستأجرين لفحص فواتير المصاريف الجانبية.',
      },
      {
        number: 12,
        situation:
          'Sie sitzen den ganzen Tag am Computer und suchen einen Kurs gegen Rückenschmerzen, den die Krankenkasse mitbezahlt.',
        solution: 'b',
        explanationDe: 'Anzeige b ist eine von Krankenkassen bezuschusste Rückenschule für Büroangestellte.',
        explanationAr: 'الإعلان b يقدم دورة لتقوية الظهر لموظفي المكاتب مدعومة من شركات التأمين الصحي.',
      },
      {
        number: 13,
        situation:
          'Eine berufstätige Mutter braucht kurzfristig eine verlässliche Person, weil der Kindergarten wegen Streiks geschlossen ist.',
        solution: 'g',
        explanationDe: 'Anzeige g vermittelt geprüfte Notfall-Kinderbetreuung bei unerwartetem Kita-Ausfall.',
        explanationAr: 'الإعلان g يوفر رعاية طارئة للأطفال في المنزل عند إغلاق الروضة فجأة.',
      },
      {
        number: 14,
        situation:
          'Ein Kollege arbeitet bis 18:30 Uhr und sucht eine Zahnarztpraxis mit Terminen am späten Abend.',
        solution: 'h',
        explanationDe: 'Anzeige h bietet dienstags und donnerstags Zahnarzttermine bis 20:00 Uhr.',
        explanationAr: 'الإعلان h يعلن عن عيادة أسنان توفر مواعيد مسائية حتى الساعة الثامنة.',
      },
      {
        number: 15,
        situation:
          'Sie möchten Ihre Strom- und Heizkosten senken und suchen einen Fachmann, der Ihre Wohnung überprüft.',
        solution: 'f',
        explanationDe: 'Anzeige f bietet einen unabhängigen Energie-Check direkt im Privathaushalt.',
        explanationAr: 'الإعلان f يقدم فحصاً منزلياً لاستهلاك الكهرباء والتدفئة وتقديم حلول للتوفير.',
      },
      {
        number: 16,
        situation:
          'Eine Studentin sucht für ihren Umzug am Samstag ein Team mit Fahrzeug, das auch Schränke abbauen kann.',
        solution: 'c',
        explanationDe: 'Anzeige c bietet studentische Umzugshelfer mit Transporter, Möbelabbau und Wochenendterminen.',
        explanationAr: 'الإعلان c يوفر فريق نقل أثاث مع شاحنة وفك الخزائن ومواعيد في عطلة نهاية الأسبوع.',
      },
      {
        number: 17,
        situation:
          'Ihr Sohn verträgt keine Milchprodukte und Sie suchen professionelle Tipps für passende Rezepte.',
        solution: 'k',
        explanationDe: 'Anzeige k umfasst individuelle Ernährungsberatung bei Laktoseunverträglichkeit inklusive Rezepten.',
        explanationAr: 'الإعلان k يقدم استشارة غذائية لحساسية اللاكتوز والغلوتين مع وصفات عملية.',
      },
      {
        number: 18,
        situation:
          'Sie suchen einen professionellen Hundetrainer, der Ihren jungen Hund dreimal pro Woche betreut.',
        solution: 'x',
        explanationDe: 'Keine der zwölf Anzeigen befasst sich mit Hundetraining oder Tierbetreuung.',
        explanationAr: 'لا يوجد أي إعلان يتعلق بتدريب الكلاب أو رعاية الحيوانات (x).',
      },
      {
        number: 19,
        situation:
          'Ihre Bremse am Fahrrad klemmt und Sie möchten unter Anleitung lernen, sie selbst zu reparieren.',
        solution: 'i',
        explanationDe: 'Anzeige i ist die Fahrrad-Selbsthilfewerkstatt mit Werkzeug und Anleitung durch Mechaniker.',
        explanationAr: 'الإعلان i هو ورشة إصلاح الدراجات الذاتية بإشراف فنيين متطوعين.',
      },
      {
        number: 20,
        situation:
          'Sie suchen eine kostenlose Wohnungsvermittlung für eine 4-Zimmer-Wohnung im Zentrum.',
        solution: 'x',
        explanationDe: 'Es gibt Mieterberatung und Gebrauchtmöbel, aber keine Wohnungsvermittlung.',
        explanationAr: 'لا يوجد إعلان لوساطة مجانية لإيجاد شقق للإيجار (x).',
      },
    ],
  },
  {
    id: 'b2-spezial-t1-l3-set-4',
    part: 'lesen-3',
    setNumber: 4,
    collectionLabel: COLLECTION,
    titleDe: 'Set 4 · Digitales, Studium & Ehrenamt',
    titleAr: 'المجموعة 4 · الرقمنة، الدراسة والعمل التطوعي',
    themeTag: 'Studium & Technik',
    durationMinutes: 20,
    maxPoints: 25,
    instructionDe: INSTR_DE,
    instructionAr: INSTR_AR,
    notices: [
      {
        key: 'a',
        title: 'Smartphone-Sprechstunde für Einsteiger 60+',
        text: 'Jeden Dienstagnachmittag in der Stadtbücherei: Jugendliche erklären geduldig Videotelefonie, sichere Passwörter und Fahrplan-Apps. Kostenlos, eigenes Gerät mitbringen.',
      },
      {
        key: 'b',
        title: 'Schreibwerkstatt für Abschlussarbeiten',
        text: 'Wissenschaftliches Zitieren, klare Gliederung und Literaturrecherche für Bachelor- und Masterstudierende. Blockseminar am Freitag und Samstag.',
      },
      {
        key: 'c',
        title: 'Stipendien-Infoabend für internationale Studierende',
        text: 'Welche Stiftungen fördern gute Leistungen und soziales Engagement? Mitarbeitende des Akademischen Auslandsamts beantworten Fragen zu Fristen und Bewerbungsunterlagen.',
      },
      {
        key: 'd',
        title: 'Datenrettung & Laptop-Reinigung im Express-Service',
        text: 'Rechner überhitzt oder wichtige Dokumente versehentlich gelöscht? Unsere Werkstatt prüft Festplatten und tauscht Lüfter meist innerhalb von 24 Stunden.',
      },
      {
        key: 'e',
        title: 'Ehrenamtliche Vorlesepaten für Kindergärten',
        text: 'Einmal pro Woche eine Stunde spannende Geschichten vorlesen und Sprachfreude wecken! Kurze kostenfreie Einführung durch den Leseverein inklusive.',
      },
      {
        key: 'f',
        title: 'Online-Datenschutz sicher im Griff',
        text: 'Zweistündiges Webinar am Donnerstagabend: Wie schütze ich meine Konten vor Betrugsmails, nutze Zwei-Faktor-Schutz und verwalte Datenschutzeinstellungen?',
      },
      {
        key: 'g',
        title: 'Jobbörse für Werkstudenten im Bereich IT & Design',
        text: 'Flexible 15- bis 20-Stunden-Stellen bei Start-ups und Agenturen – ideal neben dem Studium. Aktuelle Ausschreibungen täglich neu auf dem Hochschulportal.',
      },
      {
        key: 'h',
        title: 'Auslandspraktikum in Europa – Erasmus-Förderung',
        text: 'Studierende aller Fachrichtungen können für zwei bis sechs Monate ein gefördertes Praktikum im EU-Ausland absolvieren. Beratung jeden Montag von 10:00 bis 13:00 Uhr.',
      },
      {
        key: 'i',
        title: 'Tauschregal für Fachbücher im Hörsaalgebäude',
        text: 'Nicht mehr benötigte Lehrbücher aus Jura, Medizin oder Wirtschaft einfach abgeben und andere Bände kostenfrei mitnehmen.',
      },
      {
        key: 'j',
        title: 'Programmierclub für Kinder von 10 bis 14 Jahren',
        text: 'Spielerisch eigene kleine Roboter steuern und erste Spiele mit Scratch entwickeln. Samstags 10:00–12:30 Uhr im Jugendzentrum.',
      },
      {
        key: 'k',
        title: 'Psychologische Beratung bei Prüfungsangst',
        text: 'Vertrauliche Einzelgespräche und Entspannungstechniken für Studierende vor mündlichen oder schriftlichen Prüfungen. Kostenfrei beim Studierendenwerk.',
      },
      {
        key: 'l',
        title: 'Gemeinschaftsgarten sucht neue Mitgärtner',
        text: 'Auf dem ehemaligen Bahngelände bauen wir gemeinsam Gemüse und Kräuter an. Keine Vorerfahrung nötig, Gartengeräte sind vorhanden.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Ihr Großvater hat ein neues Handy bekommen und möchte in Ruhe lernen, wie man Videoanrufe macht und Busverbindungen sucht.',
        solution: 'a',
        explanationDe: 'Anzeige a bietet kostenlose Smartphone-Hilfe für Einsteiger 60+ zu Videotelefonie und Fahrplan-Apps.',
        explanationAr: 'الإعلان a يقدم مساعدة مجانية لكبار السن لتعلم مكالمات الفيديو وتطبيقات المواصلات.',
      },
      {
        number: 12,
        situation:
          'Eine Studentin wird vor jeder mündlichen Prüfung extrem nervös und sucht kostenlose, vertrauliche Hilfe.',
        solution: 'k',
        explanationDe: 'Anzeige k ist die kostenfreie psychologische Beratung bei Prüfungsangst beim Studierendenwerk.',
        explanationAr: 'الإعلان k يوفر استشارة نفسية مجانية وسرية للطلاب ضد قلق الامتحانات.',
      },
      {
        number: 13,
        situation:
          'Ihr Laptop schaltet sich ständig wegen Hitze ab und Sie brauchen sehr schnell eine Reparatur.',
        solution: 'd',
        explanationDe: 'Anzeige d bietet Laptop-Reinigung und Lüftertausch meist innerhalb von 24 Stunden.',
        explanationAr: 'الإعلان d يوفر خدمة سريعة لتنظيف الحاسوب وإصلاح مشكلة ارتفاع الحرارة خلال 24 ساعة.',
      },
      {
        number: 14,
        situation:
          'Ein Informatikstudent sucht einen bezahlten Nebenjob mit etwa 18 Stunden pro Woche, der gut zum Stundenplan passt.',
        solution: 'g',
        explanationDe: 'Anzeige g vermittelt flexible Werkstudentenstellen (15–20 Std.) im Bereich IT & Design.',
        explanationAr: 'الإعلان g يعرض وظائف مرنة للطلاب (15–20 ساعة) في مجال تكنولوجيا المعلومات والتصميم.',
      },
      {
        number: 15,
        situation:
          'Sie schreiben bald Ihre Bachelorarbeit und möchten am Wochenende richtiges Zitieren und Strukturieren üben.',
        solution: 'b',
        explanationDe: 'Anzeige b ist ein Wochenend-Blockseminar zum wissenschaftlichen Zitieren und Gliedern von Abschlussarbeiten.',
        explanationAr: 'الإعلان b ورشة نهاية أسبوع لتعلم التوثيق العلمي وتنظيم أبحاث التخرج.',
      },
      {
        number: 16,
        situation:
          'Ihre zwölfjährige Tochter möchte samstags spielerisch programmieren und kleine Roboter steuern.',
        solution: 'j',
        explanationDe: 'Anzeige j ist der samstägliche Programmierclub für Kinder zwischen 10 und 14 Jahren.',
        explanationAr: 'الإعلان j نادي برمجة أسبوعي يوم السبت للأطفال من 10 إلى 14 عاماً.',
      },
      {
        number: 17,
        situation:
          'Ein Student möchte ein dreimonatiges Praktikum in Spanien machen und sich über finanzielle EU-Förderung informieren.',
        solution: 'h',
        explanationDe: 'Anzeige h informiert über Erasmus-Förderung für 2- bis 6-monatige Auslandspraktika in Europa.',
        explanationAr: 'الإعلان h يقدم معلومات عن منحة إيراسموس للتدريب العملي في أوروبا من شهرين إلى ستة أشهر.',
      },
      {
        number: 18,
        situation:
          'Sie möchten sich am Donnerstagabend online informieren, wie Sie Betrugsmails erkennen und Konten besser schützen.',
        solution: 'f',
        explanationDe: 'Anzeige f ist das Online-Webinar am Donnerstagabend zu Datenschutz und Schutz vor Betrugsmails.',
        explanationAr: 'الإعلان f ندوة إلكترونية مساء الخميس حول حماية الحسابات وتجنب رسائل الاحتيال.',
      },
      {
        number: 19,
        situation:
          'Eine Studentin sucht einen günstigen Klaviertransport für ihren Umzug in eine andere Stadt.',
        solution: 'x',
        explanationDe: 'Keine der zwölf Anzeigen betrifft Umzüge oder Instrumententransporte.',
        explanationAr: 'لا يوجد أي إعلان عن نقل الآلات الموسيقية أو الأثاث (x).',
      },
      {
        number: 20,
        situation:
          'Sie möchten ein gebrauchtes Tablet verkaufen und suchen dafür einen gewerblichen Ankäufer mit sofortiger Barauszahlung.',
        solution: 'x',
        explanationDe: 'Keine Anzeige bietet den gewerblichen Ankauf gebrauchter Tablets an.',
        explanationAr: 'لا يوجد إعلان لشراء الأجهزة اللوحية المستعملة نقداً (x).',
      },
    ],
  },
];
