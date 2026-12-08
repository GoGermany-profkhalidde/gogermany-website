import type { B2TelcSpezialLesen3Set } from '../types/b2TelcSpezial';

const LESEN3_INSTRUCTION_DE =
  'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Wenn keine Anzeige passt, wählen Sie „x“.';
const LESEN3_INSTRUCTION_AR =
  'اقرأ أولاً المواقف العشرة (11–20) ثم الإعلانات الاثني عشر (a–l). أي إعلان يناسب كل موقف؟ يمكن استخدام كل إعلان مرة واحدة فقط، وإذا لم يناسب أي إعلان اختر «x».';

export const B2_TELC_SPEZIAL_TEIL2_LESEN3_SETS: B2TelcSpezialLesen3Set[] = [
  {
    id: 'b2sp-t2-l3-set5',
    part: 'lesen-3',
    setNumber: 5,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 5 · Beruf, Bewerbung & Karriereberatung',
    titleAr: 'المجموعة 5 · العمل وطلبات التوظيف والاستشارات المهنية',
    themeTag: 'Beruf & Bewerbung',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INSTRUCTION_DE,
    instructionAr: LESEN3_INSTRUCTION_AR,
    notices: [
      {
        key: 'a',
        title: 'Bewerbungs-Check am Samstag',
        text: 'Personalberater prüfen Lebenslauf und Anschreiben individuell in 45 Minuten. Samstag 10–15 Uhr im Berufsinformationszentrum, kostenfrei nach Anmeldung.',
      },
      {
        key: 'b',
        title: 'Umschulung Fachinformatik (Vollzeit)',
        text: '24-monatige anerkannte Umschulung mit IHK-Abschluss. Förderung über Bildungsgutschein möglich. Start im September, Präsenzunterricht Mo–Fr.',
      },
      {
        key: 'c',
        title: 'Workshop: Gehaltsverhandlung sicher führen',
        text: 'Abendseminar für Berufstätige mit erster Berufserfahrung. Rollenspiele und Argumentationstraining am Donnerstag, 18–21 Uhr. Beitrag: 39 Euro.',
      },
      {
        key: 'd',
        title: 'Anerkennungsberatung ausländischer Abschlüsse',
        text: 'Kostenlose Erstberatung zu Zeugnissen aus dem Ausland, Übersetzungen und Anpassungsqualifizierungen. Beratung auf Deutsch, Englisch und Arabisch.',
      },
      {
        key: 'e',
        title: 'Porträtstudio Lichtblick – Businessfotos',
        text: 'Authentische Bewerbungsfotos inkl. kurzer Outfitberatung und drei bearbeiteten Dateien am selben Tag. Termine auch abends bis 20 Uhr.',
      },
      {
        key: 'f',
        title: 'Gründerwerkstatt für nebenberufliche Selbstständige',
        text: 'Rechtliche Grundlagen, Steuerfragen und Marketing für alle, die neben dem Hauptjob ein eigenes Kleinunternehmen starten möchten.',
      },
      {
        key: 'g',
        title: 'Berufssprachkurs Pflege B2 (Abendkurs)',
        text: 'Speziell für medizinische Fachkräfte: Übergabegespräche, Dokumentation und Patientendialoge. Dienstag und Donnerstag 18:30–20:45 Uhr.',
      },
      {
        key: 'h',
        title: 'Online-Training: Vorstellungsgespräch per Video',
        text: 'Kameraeinstellung, Blickkontakt und souveräne Antworten auf kritische Fragen. Interaktives Live-Training in Kleingruppen von maximal sechs Personen.',
      },
      {
        key: 'i',
        title: 'Jobmesse Handwerk & Technik',
        text: 'Über 50 regionale Betriebe stellen Ausbildungs- und Fachkraftstellen vor. Keine Voranmeldung nötig, Samstag 9–16 Uhr in der Stadthalle.',
      },
      {
        key: 'j',
        title: 'Bürogemeinschaft „Werkbank“ – Schreibtische mieten',
        text: 'Flexible Arbeitsplätze mit schnellem Glasfaser-Internet und Besprechungsraum für Freiberufler. Tages- und Monatspässe verfügbar.',
      },
      {
        key: 'k',
        title: 'Wiedereinstieg nach der Elternzeit',
        text: 'Kostenfreies Coaching-Programm in Teilzeit: Zeitmanagement, aktuelle Bewerbungstrends und Kinderbetreuung während der Kurstage.',
      },
      {
        key: 'l',
        title: 'Rechtsberatung Arbeitsvertrag & Kündigung',
        text: 'Fachanwältin prüft Arbeitsverträge, Zeugnisse und Überstundenregelungen. Erstgespräch nach Terminvereinbarung.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Sie haben nächste Woche ein Online-Bewerbungsgespräch und möchten Körpersprache sowie schwierige Fragen vor der Kamera üben.',
        solution: 'h',
        explanationDe:
          'Anzeige h bietet ein interaktives Online-Training speziell für Video-Vorstellungsgespräche.',
        explanationAr:
          'الإعلان h يقدم تدريباً تفاعلياً عبر الإنترنت لمقابلات العمل بالفيديو.',
      },
      {
        number: 12,
        situation:
          'Ihr Bruder hat im Ausland Maschinenbau studiert und sucht eine kostenlose Beratung zur Anerkennung seines Diploms.',
        solution: 'd',
        explanationDe:
          'Anzeige d bietet kostenlose Erstberatung zur Anerkennung ausländischer Abschlüsse.',
        explanationAr:
          'الإعلان d يوفر استشارة مجانية لمعادلة الشهادات الأجنبية.',
      },
      {
        number: 13,
        situation:
          'Eine Freundin arbeitet als Krankenschwester und möchte abends gezielt Fachsprache für die Dokumentation trainieren.',
        solution: 'g',
        explanationDe:
          'Anzeige g ist ein Berufssprachkurs Pflege B2 am Abend mit Fokus auf Dokumentation.',
        explanationAr:
          'الإعلان g دورة لغة مهنية مسائية للتمريض تركز على التوثيق وحوارات المرضى.',
      },
      {
        number: 14,
        situation:
          'Sie möchten neben Ihrer festen Stelle ein kleines Übersetzungsbüro eröffnen und suchen Infos zu Steuern und Recht.',
        solution: 'f',
        explanationDe:
          'Anzeige f richtet sich an nebenberuflich Selbstständige mit Infos zu Recht und Steuern.',
        explanationAr:
          'الإعلان f ورشة للمؤسسين الراغبين ببدء عمل حر جانبي مع معلومات ضريبية وقانونية.',
      },
      {
        number: 15,
        situation:
          'Ein Bekannter sucht eine bezahlte Teilzeitstelle als Fahrer für den Nachtschichtdienst.',
        solution: 'x',
        explanationDe:
          'Keine Anzeige bietet eine konkrete Nachtschicht-Stelle als Fahrer an (Lösung x).',
        explanationAr:
          'لا يوجد أي إعلان يعرض وظيفة سائق بنظام الدوام الليلي (الإجابة x).',
      },
      {
        number: 16,
        situation:
          'Nach drei Jahren Familienpause möchte eine Bekannte wieder arbeiten und braucht ein Coaching mit Kinderbetreuung.',
        solution: 'k',
        explanationDe:
          'Anzeige k unterstützt den Wiedereinstieg nach der Elternzeit inklusive Kinderbetreuung.',
        explanationAr:
          'الإعلان k برنامج توجيه للعودة إلى العمل بعد إجازة الوالدين مع رعاية أطفال.',
      },
      {
        number: 17,
        situation:
          'Sie brauchen dringend professionelle Bewerbungsbilder, haben aber erst nach Feierabend Zeit.',
        solution: 'e',
        explanationDe:
          'Anzeige e bietet Businessfotos mit Abendterminen bis 20 Uhr und Lieferung am selben Tag.',
        explanationAr:
          'الإعلان e يقدم صور طلبات توظيف احترافية مع مواعيد مسائية حتى الثامنة.',
      },
      {
        number: 18,
        situation:
          'Ein Kollege möchte im kommenden Jahresgespräch überzeugend über eine Gehaltserhöhung verhandeln.',
        solution: 'c',
        explanationDe:
          'Anzeige c ist ein Abendseminar speziell zum sicheren Führen von Gehaltsverhandlungen.',
        explanationAr:
          'الإعلان c ورشة مسائية مخصصة للتفاوض الواثق حول الراتب.',
      },
      {
        number: 19,
        situation:
          'Sie möchten Ihre fertigen Bewerbungsunterlagen am Wochenende kostenlos von Experten durchsehen lassen.',
        solution: 'a',
        explanationDe:
          'Anzeige a bietet am Samstag einen kostenfreien Bewerbungs-Check für Lebenslauf und Anschreiben.',
        explanationAr:
          'الإعلان a يوفر فحصاً مجانياً للسيرة الذاتية ورسالة التقديم يوم السبت.',
      },
      {
        number: 20,
        situation:
          'Ihr Nachbar hat ein schlechtes Arbeitszeugnis erhalten und möchte es juristisch prüfen lassen.',
        solution: 'l',
        explanationDe:
          'Anzeige l bietet arbeitsrechtliche Prüfung von Verträgen und Zeugnissen durch eine Fachanwältin.',
        explanationAr:
          'الإعلان l يقدم استشارة قانونية متخصصة لفحص عقود وشهادات العمل.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l3-set6',
    part: 'lesen-3',
    setNumber: 6,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 6 · Kultur, Musik & Ehrenamt in der Stadt',
    titleAr: 'المجموعة 6 · الثقافة والموسيقى والعمل التطوعي في المدينة',
    themeTag: 'Kultur & Freizeit',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INSTRUCTION_DE,
    instructionAr: LESEN3_INSTRUCTION_AR,
    notices: [
      {
        key: 'a',
        title: 'Stadtteilchor „Klangbrücke“ sucht Stimmen',
        text: 'Offener Chor für Einsteiger ohne Notenkenntnisse. Pop, Folk und internationale Lieder. Proben jeden Mittwoch 19 Uhr im Kulturhaus.',
      },
      {
        key: 'b',
        title: 'Freiwillige Lesepaten für Grundschulen',
        text: 'Wir suchen geduldige Erwachsene, die einmal wöchentlich vormittags mit Kindern das Vorlesen üben. Einführungskurs inklusive.',
      },
      {
        key: 'c',
        title: 'Abendführung: Architektur der 1920er-Jahre',
        text: 'Zweistündiger Rundgang durch das historische Viertel mit Kunsthistorikerin. Freitag 18 Uhr, Treffpunkt Rathausbrunnen, 12 Euro.',
      },
      {
        key: 'd',
        title: 'Offene Fahrrad-Selbsthilfewerkstatt',
        text: 'Werkzeug, Montageständer und ehrenamtliche Hilfe gegen kleine Spende. Jeden Samstag 11–15 Uhr im Hinterhof der Jugendfabrik.',
      },
      {
        key: 'e',
        title: 'Kammermusik-Abend im Schlossgarten',
        text: 'Streichquartett spielt Werke von Mozart und Schubert unter freiem Himmel. Sonntag 19:30 Uhr, bei Regen im Gartensaal.',
      },
      {
        key: 'f',
        title: 'Sprachcafé Deutsch–Arabisch–Französisch',
        text: 'Lockeres Gespräch bei Tee und Gebäck für alle Sprachniveaus. Jeden Dienstag 17:30 Uhr in der Stadtbibliothek, Eintritt frei.',
      },
      {
        key: 'g',
        title: 'Fotowalk: Nachtaufnahmen in der Altstadt',
        text: 'Praxiskurs für Spiegelreflex- und Systemkameras. Stativ bitte mitbringen! Samstag 20:30–23:00 Uhr, Teilnahme 25 Euro.',
      },
      {
        key: 'h',
        title: 'Kleidertausch-Party im Bürgerzentrum',
        text: 'Bis zu zehn gut erhaltene Kleidungsstücke mitbringen und kostenlos neue Lieblingsteile entdecken. Sonntag 14–17 Uhr.',
      },
      {
        key: 'i',
        title: 'Helfer gesucht für das Sommer-Filmfestival',
        text: 'Einlass, Infostand und Technikbetreuung an drei Tagen im August. Als Dank gibt es freien Eintritt zu allen Filmvorführungen.',
      },
      {
        key: 'j',
        title: 'Töpferkurs an der Drehscheibe (Anfänger)',
        text: 'Vier Abende inklusive Ton, Glasur und Brand. Donnerstags 18–20:30 Uhr im Atelier Nord, max. 8 Plätze.',
      },
      {
        key: 'k',
        title: 'Literaturkreis: Gegenwartsliteratur',
        text: 'Monatlicher Austausch über aktuelle deutschsprachige Romane in einer kleinen Buchhandlung. Nächstes Treffen am ersten Montag im Monat.',
      },
      {
        key: 'l',
        title: 'Senioren-Technikhilfe im Nachbarschaftstreff',
        text: 'Junge Ehrenamtliche erklären Smartphone, Bahn-App und Online-Termine geduldig im Einzelgespräch. Freitags 14–16 Uhr.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Sie singen gern in der Gruppe, können aber keine Noten lesen und suchen eine abendliche Freizeitgruppe.',
        solution: 'a',
        explanationDe:
          'Anzeige a lädt ausdrücklich Einsteiger ohne Notenkenntnisse zur abendlichen Chorprobe ein.',
        explanationAr:
          'الإعلان a يرحب بالمبتدئين دون معرفة بقراءة النوتة الموسيقية في تدريبات الكورال المسائية.',
      },
      {
        number: 12,
        situation:
          'Ein Rentner aus Ihrer Nachbarschaft hat morgens Zeit und möchte Grundschulkindern ehrenamtlich beim Lesen helfen.',
        solution: 'b',
        explanationDe:
          'Anzeige b sucht freiwillige Lesepaten für Grundschulen am Vormittag.',
        explanationAr:
          'الإعلان b يبحث عن متطوعين لمساعدة تلاميذ المدارس الابتدائية في القراءة صباحاً.',
      },
      {
        number: 13,
        situation:
          'Ihre Kollegin möchte ihren Kleiderschrank nachhaltig auffrischen, ohne Geld für neue Mode auszugeben.',
        solution: 'h',
        explanationDe:
          'Anzeige h bietet eine kostenlose Kleidertausch-Party im Bürgerzentrum.',
        explanationAr:
          'الإعلان h يعلن عن فعالية مجانية لتبادل الملابس المستعملة بحالة جيدة.',
      },
      {
        number: 14,
        situation:
          'Sie möchten lernen, wie man abends mit einer professionellen Kamera scharfe Stadtbilder macht.',
        solution: 'g',
        explanationDe:
          'Anzeige g ist ein Praxiskurs für Nachtaufnahmen mit System- oder Spiegelreflexkamera.',
        explanationAr:
          'الإعلان g دورة عملية لتصوير المدينة ليلاً بالكاميرات الاحترافية.',
      },
      {
        number: 15,
        situation:
          'Ein Student möchte im August ehrenamtlich bei einer Kulturveranstaltung mithelfen und dafür Filme gratis ansehen.',
        solution: 'i',
        explanationDe:
          'Anzeige i sucht Festivalhelfer für drei Tage im August mit freiem Eintritt zu allen Filmen.',
        explanationAr:
          'الإعلان i يطلب متطوعين لمهرجان الأفلام الصيفي في أغسطس مقابل دخول مجاني للعروض.',
      },
      {
        number: 16,
        situation:
          'Ihre Großmutter braucht geduldige Hilfe beim Einrichten einer Fahrkarten-App auf ihrem Handy.',
        solution: 'l',
        explanationDe:
          'Anzeige l bietet kostenlose Senioren-Technikhilfe für Smartphone und Bahn-App.',
        explanationAr:
          'الإعلان l يوفر مساعدة تقنية لكبار السن لشرح الهاتف الذكي وتطبيق القطارات.',
      },
      {
        number: 17,
        situation:
          'Sie suchen einen kostenlosen Klavierunterricht für Ihre zehnjährige Tochter.',
        solution: 'x',
        explanationDe:
          'Keine der zwölf Anzeigen bietet Klavierunterricht für Kinder an (Lösung x).',
        explanationAr:
          'لا يوجد أي إعلان يقدم دروس بيانو مجانية للأطفال (الإجابة x).',
      },
      {
        number: 18,
        situation:
          'Am Fahrrad Ihres Freundes ist die Kette abgesprungen; er möchte sie am Wochenende unter Anleitung selbst reparieren.',
        solution: 'd',
        explanationDe:
          'Anzeige d bietet am Samstag eine offene Fahrrad-Selbsthilfewerkstatt mit Werkzeug und Beratung.',
        explanationAr:
          'الإعلان d ورشة مفتوحة لإصلاح الدراجات ذاتياً يوم السبت مع الأدوات والمساعدة.',
      },
      {
        number: 19,
        situation:
          'Sie lesen gern neue deutsche Bücher und möchten einmal im Monat mit anderen darüber diskutieren.',
        solution: 'k',
        explanationDe:
          'Anzeige k ist ein monatlicher Literaturkreis zu aktuellen deutschsprachigen Romanen.',
        explanationAr:
          'الإعلان k نادي قراءة شهري لمناقشة الروايات الألمانية المعاصرة.',
      },
      {
        number: 20,
        situation:
          'Sie möchten in ungezwungener Runde kostenlos Deutsch und Arabisch mit anderen sprechen.',
        solution: 'f',
        explanationDe:
          'Anzeige f lädt zum kostenlosen Sprachcafé Deutsch–Arabisch–Französisch ein.',
        explanationAr:
          'الإعلان f مقهى لغوي مجاني للمحادثة بالألمانية والعربية والفرنسية.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l3-set7',
    part: 'lesen-3',
    setNumber: 7,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 7 · Familie, Kinderbetreuung & Nachbarschaft',
    titleAr: 'المجموعة 7 · الأسرة ورعاية الأطفال والجوار',
    themeTag: 'Familie & Alltag',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INSTRUCTION_DE,
    instructionAr: LESEN3_INSTRUCTION_AR,
    notices: [
      {
        key: 'a',
        title: 'Ferienbetreuung Naturforscher (6–10 Jahre)',
        text: 'Zwei Wochen in den Sommerferien: Waldspiele, Basteln und Mittagessen inklusive. Mo–Fr 8:00–16:00 Uhr.',
      },
      {
        key: 'b',
        title: 'Eltern-Kind-Schwimmen am Wochenende',
        text: 'Wassergewöhnung für Kinder von 1 bis 3 Jahren gemeinsam mit einem Elternteil. Samstags 9:30 Uhr im Hallenbad Süd.',
      },
      {
        key: 'c',
        title: 'Nachhilfe Mathematik & Physik (Klasse 8–12)',
        text: 'Erfahrener Lehramtsstudent kommt nach Hause oder unterrichtet online. Vorbereitung auf Klassenarbeiten und Abitur.',
      },
      {
        key: 'd',
        title: 'Familienberatung zu Medienzeit & Gaming',
        text: 'Kostenfreie Einzel- und Gruppengespräche für Eltern, die klare Regeln für Smartphone und Konsole im Alltag suchen.',
      },
      {
        key: 'e',
        title: 'Tauschregal für Kinderbücher & Brettspiele',
        text: 'Im Familienzentrum Ost: Gelesene Bücher und vollständige Spiele einfach mitnehmen oder gegen eigene tauschen. Mo–Fr 10–18 Uhr.',
      },
      {
        key: 'f',
        title: 'Babysitter-Vermittlung „Vertrauensnetz“',
        text: 'Geprüfte jugendliche und studentische Babysitter mit Erste-Hilfe-Kurs für gelegentliche Abende. Online-Buchung ab 12 Euro/Stunde.',
      },
      {
        key: 'g',
        title: 'Kochkurs: Schnelle Familienküche unter 30 Minuten',
        text: 'Gesunde, günstige Alltagsgerichte gemeinsam kochen und probieren. Mittwoch 18:30 Uhr in der Lehrküche, inkl. Rezeptheft.',
      },
      {
        key: 'h',
        title: 'Mietergarten-Parzellen für Familien frei',
        text: 'Ab April 40 m² eigenes Gemüsebeet am Stadtrand pachten. Gießwasser, Gerätehütte und Beratung für Einsteiger vorhanden.',
      },
      {
        key: 'i',
        title: 'Flohmarkt rund ums Kind',
        text: 'Kinderwagen, Fahrräder, Spielzeug und Saisonkleidung aus zweiter Hand. Sonntag 10–14 Uhr auf dem Schulhof der Lindenschule.',
      },
      {
        key: 'j',
        title: 'Erste-Hilfe-Kurs speziell für Kindernotfälle',
        text: 'Kompaktkurs am Samstag (9–15 Uhr) für Eltern, Großeltern und Tagespflegepersonen: Fieberkrampf, Verschlucken, Wundversorgung.',
      },
      {
        key: 'k',
        title: 'Gemeinsamer Schulweg – Laufbus-Gruppe West',
        text: 'Eltern begleiten Grundschulkinder abwechselnd zu Fuß zur Schule. Feste Treffpunkte um 7:35 Uhr an drei Haltestellen.',
      },
      {
        key: 'l',
        title: 'Werkzeug-Bibliothek im Viertel',
        text: 'Bohrmaschine, Stichsäge oder Tapetenablöser gratis gegen kleinen Pfand für drei Tage ausleihen. Geöffnet Di & Fr 16–19 Uhr.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Berufstätige Eltern suchen für ihren achtjährigen Sohn eine ganztägige Betreuung mit Mittagessen in den Sommerferien.',
        solution: 'a',
        explanationDe:
          'Anzeige a bietet zwei Wochen Ferienbetreuung für 6–10-Jährige von 8 bis 16 Uhr inklusive Mittagessen.',
        explanationAr:
          'الإعلان a يوفر رعاية نهارية خلال العطلة الصيفية للأطفال من 6 إلى 10 سنوات مع وجبة غداء.',
      },
      {
        number: 12,
        situation:
          'Sie möchten mit Ihrem zweijährigen Kind am Samstagmorgen spielerisch schwimmen gehen.',
        solution: 'b',
        explanationDe:
          'Anzeige b richtet sich an Kinder von 1–3 Jahren mit Elternteil am Samstag um 9:30 Uhr.',
        explanationAr:
          'الإعلان b دورة سباحة للأهل والأطفال من عمر سنة إلى ثلاث سنوات صباح السبت.',
      },
      {
        number: 13,
        situation:
          'Ihr zehntklässler Neffe hat Schwierigkeiten in Physik und braucht individuelle Unterstützung vor Klausuren.',
        solution: 'c',
        explanationDe:
          'Anzeige c bietet persönliche Nachhilfe in Mathematik und Physik für die Klassen 8–12.',
        explanationAr:
          'الإعلان c دروس تقوية فردية في الرياضيات والفيزياء للصفوف 8 إلى 12.',
      },
      {
        number: 14,
        situation:
          'Sie planen einen Abend im Theater und suchen eine zuverlässige Betreuung mit Erste-Hilfe-Ausbildung für Ihre Kinder.',
        solution: 'f',
        explanationDe:
          'Anzeige f vermittelt geprüfte Babysitter mit Erste-Hilfe-Kurs für gelegentliche Abende.',
        explanationAr:
          'الإعلان f يوفر جليسات أطفال موثوقات حاصلات على دورة إسعافات أولية للمساء.',
      },
      {
        number: 15,
        situation:
          'Eine Familie möchte im Sommer eigenes Gemüse anbauen, hat aber keinen eigenen Garten.',
        solution: 'h',
        explanationDe:
          'Anzeige h verpachtet ab April 40 m² große Mietergarten-Parzellen mit Geräten und Einsteigerberatung.',
        explanationAr:
          'الإعلان h يتيح استئجار قطعة أرض صغيرة لزراعة الخضروات مع الأدوات والإرشاد.',
      },
      {
        number: 16,
        situation:
          'Sie müssen am Wochenende ein Regal montieren und möchten sich eine Bohrmaschine leihen, statt eine zu kaufen.',
        solution: 'l',
        explanationDe:
          'Anzeige l verleiht Bohrmaschinen und Werkzeuge kostenlos gegen Pfand.',
        explanationAr:
          'الإعلان l مكتبة أدوات تتيح استعارة المثقاب الكهربائي مجاناً مقابل رهن بسيط.',
      },
      {
        number: 17,
        situation:
          'Eltern möchten lernen, wie man bei typischen Unfällen im Kleinkindalter richtig reagiert.',
        solution: 'j',
        explanationDe:
          'Anzeige j ist ein Erste-Hilfe-Kompaktkurs speziell für Kindernotfälle.',
        explanationAr:
          'الإعلان j دورة إسعافات أولية متخصصة لحالات طوارئ الأطفال.',
      },
      {
        number: 18,
        situation:
          'Eine Mutter sucht eine dauerhafte Vollzeit-Tagesmutter für ihr sechs Monate altes Baby.',
        solution: 'x',
        explanationDe:
          'Keine Anzeige bietet eine dauerhafte Vollzeit-Tagespflege für Säuglinge an (Lösung x).',
        explanationAr:
          'لا يوجد إعلان يعرض رعاية دائمة بدوام كامل لرضيع عمره ستة أشهر (الإجابة x).',
      },
      {
        number: 19,
        situation:
          'Sie möchten ein gebrauchtes Kinderfahrrad günstig kaufen.',
        solution: 'i',
        explanationDe:
          'Anzeige i kündigt einen Kinderflohmarkt mit gebrauchten Fahrrädern, Spielzeug und Kleidung an.',
        explanationAr:
          'الإعلان i سوق للسلع المستعملة الخاصة بالأطفال يشمل الدراجات والألعاب والملابس.',
      },
      {
        number: 20,
        situation:
          'In Ihrer Familie gibt es oft Streit über die tägliche Handynutzung der Kinder; Sie wünschen sich professionellen Rat.',
        solution: 'd',
        explanationDe:
          'Anzeige d bietet kostenfreie Familienberatung zu Medienzeit und klaren Smartphone-Regeln.',
        explanationAr:
          'الإعلان d استشارة أسرية مجانية لوضع قواعد واضحة لاستخدام الهاتف والألعاب.',
      },
    ],
  },
  {
    id: 'b2sp-t2-l3-set8',
    part: 'lesen-3',
    setNumber: 8,
    collectionLabel: 'B2 telc Spezial – Teil 2',
    titleDe: 'Set 8 · Sport, Gesundheit & Präventionskurse',
    titleAr: 'المجموعة 8 · الرياضة والصحة ودورات الوقاية',
    themeTag: 'Sport & Gesundheit',
    durationMinutes: 15,
    maxPoints: 25,
    instructionDe: LESEN3_INSTRUCTION_DE,
    instructionAr: LESEN3_INSTRUCTION_AR,
    notices: [
      {
        key: 'a',
        title: 'Rückenschule für Büroangestellte (zertifiziert)',
        text: 'Zehn Einheiten zur Kräftigung von Nacken und Wirbelsäule. Bis zu 80 % Zuschuss durch gesetzliche Krankenkassen. Mittwochs 17:30 Uhr.',
      },
      {
        key: 'b',
        title: 'Lauftreff für Wiedereinsteiger im Stadtpark',
        text: 'Gemeinsames moderates Joggen in drei Tempogruppen ohne Leistungsdruck. Kostenlos, jeden Montag und Donnerstag um 18:15 Uhr.',
      },
      {
        key: 'c',
        title: 'Ernährungsberatung bei Lebensmittelallergien',
        text: 'Individuelle Menüplanung bei Laktose-, Gluten- oder Nussunverträglichkeit durch staatlich geprüfte Ökotrophologin.',
      },
      {
        key: 'd',
        title: 'Schwimmkurs Kraul-Technik für Erwachsene',
        text: 'Für sichere Brustschwimmer, die ihre Ausdauer und Atemtechnik im Kraulen verbessern möchten. Freitags 20 Uhr, 8 Termine.',
      },
      {
        key: 'e',
        title: 'Stressabbau durch Achtsamkeit & Atemübungen',
        text: 'Wochenend-Kompaktkurs (Sa/So 10–15 Uhr) für Berufstätige mit hoher Arbeitsbelastung. Ruhige Atmosphäre im Gesundheitszentrum.',
      },
      {
        key: 'f',
        title: 'Indoor-Boulderhalle „Felswerk“ – Schnupperstunde',
        text: 'Klettern in Absprunghöhe ohne Seil. Leihschuhe und kurze Sicherheitseinweisung im Einsteigerpaket für 18 Euro enthalten.',
      },
      {
        key: 'g',
        title: 'Gesundheitssport für Menschen ab 65',
        text: 'Gleichgewichtstraining, sanfte Beweglichkeit und Sturzprophylaxe in kleiner Gruppe. Dienstags 10:00 Uhr in der Turnhalle Mitte.',
      },
      {
        key: 'h',
        title: 'Rauchfrei in sechs Wochen – Gruppenkurs',
        text: 'Verhaltenstherapeutisch begleitetes Ausstiegsprogramm mit praktischen Strategien gegen Rückfälle. Krankenkassen-Zuschuss möglich.',
      },
      {
        key: 'i',
        title: 'Fahrrad-Ergonomie-Check im Sportgeschäft',
        text: 'Vermessung von Sattelhöhe, Lenkerposition und Pedalstellung gegen Knie- oder Handschmerzen auf längeren Touren. Dauer: 45 Min.',
      },
      {
        key: 'j',
        title: 'Offenes Badminton-Spiel am Sonntagabend',
        text: 'Freies Spiel für Hobbyspieler auf sechs Feldern, Schläger können geliehen werden. Keine Vereinsmitgliedschaft nötig, 7 Euro Eintritt.',
      },
      {
        key: 'k',
        title: 'Schlafseminar: Besser ein- und durchschlafen',
        text: 'Zwei Online-Abende mit Schlafforscherin zu Abendroutinen, Schichtarbeit und wirksamen Entspannungstechniken.',
      },
      {
        key: 'l',
        title: 'Blutspende-Aktion im Rathausfoyer',
        text: 'Dienstag 13–19 Uhr. Bitte Personalausweis mitbringen; im Anschluss kleiner Imbiss und kostenfreier Gesundheitscheck.',
      },
    ],
    situations: [
      {
        number: 11,
        situation:
          'Durch langes Sitzen am Computer haben Sie häufig Nackenbeschwerden und suchen einen von der Krankenkasse geförderten Kurs.',
        solution: 'a',
        explanationDe:
          'Anzeige a bietet eine zertifizierte Rückenschule für Büroangestellte mit Krankenkassenzuschuss.',
        explanationAr:
          'الإعلان a دورة معتمدة لتقوية الظهر والرقبة لموظفي المكاتب بدعم من التأمين الصحي.',
      },
      {
        number: 12,
        situation:
          'Ihr Vater ist 70 Jahre alt und möchte vormittags seine Balance und Beweglichkeit trainieren.',
        solution: 'g',
        explanationDe:
          'Anzeige g richtet sich an Menschen ab 65 mit Gleichgewichtstraining dienstags um 10 Uhr.',
        explanationAr:
          'الإعلان g رياضة صحية لمن هم فوق 65 عاماً لتدريب التوازن والمرونة صباح الثلاثاء.',
      },
      {
        number: 13,
        situation:
          'Ein Kollege arbeitet im Schichtdienst, schläft schlecht und sucht einen Online-Kurs für besseren Schlaf.',
        solution: 'k',
        explanationDe:
          'Anzeige k ist ein Online-Schlafseminar speziell auch zu Themen wie Schichtarbeit und Abendroutinen.',
        explanationAr:
          'الإعلان k ندوة عبر الإنترنت لتحسين النوم والتعامل مع العمل بنظام المناوبات.',
      },
      {
        number: 14,
        situation:
          'Beim Radfahren bekommen Sie nach einer Stunde Knieschmerzen und möchten Ihr Rad fachgerecht einstellen lassen.',
        solution: 'i',
        explanationDe:
          'Anzeige i bietet einen Fahrrad-Ergonomie-Check gegen Knie- oder Handschmerzen.',
        explanationAr:
          'الإعلان i فحص لضبط وضعية الدراجة بشكل مريح لتفادي آلام الركبة واليدين.',
      },
      {
        number: 15,
        situation:
          'Sie können gut Brustschwimmen, möchten aber abends endlich eine saubere Kraultechnik erlernen.',
        solution: 'd',
        explanationDe:
          'Anzeige d ist ein Abendkurs speziell für Kraul-Technik für Erwachsene.',
        explanationAr:
          'الإعلان d دورة سباحة مسائية للبالغين لتعلم تقنية السباحة الحرة.',
      },
      {
        number: 16,
        situation:
          'Nach längerer Pause möchten Sie kostenlos und ohne Zeitdruck wieder regelmäßig mit anderen joggen.',
        solution: 'b',
        explanationDe:
          'Anzeige b bietet einen kostenlosen Lauftreff für Wiedereinsteiger ohne Leistungsdruck.',
        explanationAr:
          'الإعلان b مجموعة جري مجانية للعائدين للرياضة دون ضغط تنافسي.',
      },
      {
        number: 17,
        situation:
          'Eine Bekannte verträgt kein Gluten und sucht professionelle Hilfe für ihren täglichen Speiseplan.',
        solution: 'c',
        explanationDe:
          'Anzeige c bietet Ernährungsberatung bei Allergien und Unverträglichkeiten wie Gluten.',
        explanationAr:
          'الإعلان c استشارة تغذية متخصصة لمن يعانون من حساسية الغلوتين أو غيرها.',
      },
      {
        number: 18,
        situation:
          'Sie möchten eine feste Fußballmannschaft für die Bezirksliga finden.',
        solution: 'x',
        explanationDe:
          'Keine Anzeige bewirbt eine Fußballmannschaft oder Liga-Training (Lösung x).',
        explanationAr:
          'لا يوجد أي إعلان عن فريق كرة قدم للمنافسة في الدوري (الإجابة x).',
      },
      {
        number: 19,
        situation:
          'Am Wochenende möchten Sie ohne eigene Ausrüstung erstmals ausprobieren, wie das Klettern in einer Halle funktioniert.',
        solution: 'f',
        explanationDe:
          'Anzeige f bietet eine Boulder-Schnupperstunde inklusive Leihschuhen und Einweisung.',
        explanationAr:
          'الإعلان f حصة تجريبية للتسلق الداخلي تشمل استعارة الأحذية والإرشاد.',
      },
      {
        number: 20,
        situation:
          'Ein Freund möchte dauerhaft mit dem Rauchen aufhören und sucht Unterstützung in einer Gruppe.',
        solution: 'h',
        explanationDe:
          'Anzeige h ist ein sechswöchiger Gruppenkurs zur Tabakentwöhnung.',
        explanationAr:
          'الإعلان h دورة جماعية لمدة ستة أسابيع للإقلاع عن التدخين.',
      },
    ],
  },
];
