import type { TelcB2OfficialExam } from '../types/telcB2Official';

export const TELC_B2_OFFICIAL_EXAMS_PART_1: TelcB2OfficialExam[] = [
  /* ============================================================================
     B2 PRÜFUNG 1: ARBEIT, BERUF & FACHKRÄFTEWANDEL (KOSTENLOS FÜR ALLE SCHÜLER)
     ============================================================================ */
  {
    id: 'telc-b2-official-1',
    examNumber: 1,
    label: 'B2 Prüfung 1',
    themeDe: 'Arbeit, Beruf & Fachkräftewandel',
    themeAr: 'العمل والمهنة وتحديات سوق الشغل في ألمانيا',
    subtitleDe:
      'Offizielles telc Deutsch B2 Modell (S10/S30) · Kostenlos für alle Schüler testbar',
    isFreeForGuests: true,
    leseverstehen: {
      teil1: {
        instructionsDe:
          'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt. Fünf Überschriften bleiben übrig.',
        headings: [
          { key: 'a', text: 'Vier-Tage-Woche steigert Zufriedenheit im Handwerk' },
          { key: 'b', text: 'Neues Gesetz verbietet Homeoffice in Behörden' },
          { key: 'c', text: 'Schnellere Anerkennung ausländischer Berufsabschlüsse geplant' },
          { key: 'd', text: 'Warum immer mehr Rentner ins Ausland auswandern' },
          { key: 'e', text: 'Unternehmen setzen auf betriebliche Kinderbetreuung' },
          { key: 'f', text: 'Künstliche Intelligenz hilft bei der Vorauswahl von Bewerbungen' },
          { key: 'g', text: 'Gehälter in der Gastronomie sinken erstmals seit zehn Jahren' },
          { key: 'h', text: 'Duale Ausbildung gewinnt bei Abiturienten wieder an Beliebtheit' },
          { key: 'i', text: 'Neue Pflicht zum Nachweis eines Hochschulstudiums im Handel' },
          { key: 'j', text: 'Berufspendler verzichten komplett auf den öffentlichen Nahverkehr' },
        ],
        items: [
          {
            number: 1,
            text: 'Immer mehr mittelständische Elektro- und Sanitärbetriebe testen seit einem Jahr die 36-Stunden-Woche an vier Arbeitstagen bei vollem Lohnausgleich. Eine Umfrage der Handwerkskammer zeigt: Die Krankmeldungen gingen um fast ein Viertel zurück, und die Zahl der qualifizierten Bewerbungen hat sich in vielen teilnehmenden Betrieben verdoppelt.',
            correctKey: 'a',
            explanationDe:
              'Text 1 beschreibt, wie Handwerksbetriebe die Vier-Tage-Woche erproben und dadurch weniger Ausfälle und höhere Zufriedenheit erzielen.',
            explanationAr:
              'النص 1 يتحدث عن نجاح تجربة أسبوع العمل من أربعة أيام في الحرف اليدوية.',
          },
          {
            number: 2,
            text: 'Um dem akuten Mangel an Pflegekräften, Ingenieuren und Technikern zu begegnen, wollen Bund und Länder die Prüfverfahren für im Ausland erworbene Qualifikationen deutlich straffen. Künftig sollen zentrale digitale Stellen fehlende Praxiszeiten unbürokratisch durch kurze Anpassungslehrgänge direkt am Arbeitsplatz ausgleichen.',
            correctKey: 'c',
            explanationDe:
              'Im Fokus von Text 2 steht die beschleunigte und digitalisierte Anerkennung ausländischer Berufsabschlüsse.',
            explanationAr:
              'النص 2 يركز على تسريع الاعتراف بالشهادات المهنية الأجنبية.',
          },
          {
            number: 3,
            text: 'Obwohl ein Universitätsstudium lange als sicherster Weg zur Karriere galt, entscheiden sich in diesem Jahr auffällig viele Schulabgänger mit allgemeiner Hochschulreife für eine betriebliche Lehre. Besonders IT-Berufe, Mechatronik und kaufmännische Ausbildungen locken mit frühem Gehalt und klaren Übernahmechancen.',
            correctKey: 'h',
            explanationDe:
              'Text 3 zeigt, dass Abiturienten verstärkt eine duale Ausbildung statt eines Studiums wählen.',
            explanationAr:
              'النص 3 يوضح تزايد إقبال حاملي البكالوريا على التكوين المهني المزدوج.',
          },
          {
            number: 4,
            text: 'Große Konzerne erhalten auf beliebte Stellen oft mehrere Hundert Zuschriften innerhalb weniger Tage. Moderne Softwarelösungen analysieren Lebensläufe inzwischen automatisch auf Sprachkenntnisse und Fachzertifikate, sodass Personalabteilungen schneller einladen können. Fachleute mahnen jedoch an, dass die endgültige Entscheidung weiterhin bei Menschen liegen muss.',
            correctKey: 'f',
            explanationDe:
              'Text 4 behandelt den Einsatz automatisierter KI-Software zur Vorsortierung von Bewerbungsunterlagen.',
            explanationAr:
              'النص 4 يشرح دور الذكاء الاصطناعي في الفرز الأولي لطلبات التوظيف.',
          },
          {
            number: 5,
            text: 'Viele Fachkräfte mit kleinen Kindern würden gerne ihre wöchentliche Arbeitszeit erhöhen, scheitern jedoch an knappen Kita-Plätzen. Deshalb eröffnen immer mehr Kliniken und Industrieunternehmen eigene Betriebskindergärten mit verlängerten Öffnungszeiten direkt auf dem Firmengelände, um erfahrene Mitarbeiter langfristig zu halten.',
            correctKey: 'e',
            explanationDe:
              'Text 5 beschreibt firmeneigene Kindergärten als Mittel zur Fachkräftebindung.',
            explanationAr:
              'النص 5 يتحدث عن إنشاء الشركات لحضانات أطفال خاصة بالموظفين.',
          },
        ],
      },
      teil2: {
        instructionsDe:
          'Lesen Sie die beiden Artikel und lösen Sie die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung (a, b oder c).',
        articles: [
          {
            id: 'art1',
            label: 'Artikel 1 (Aufgaben 6–8)',
            title: 'Rückkehr ins Büro? Wie hybride Teams wirklich funktionieren',
            paragraphs: [
              'Nach Jahren des fast uneingeschränkten Arbeitens von zu Hause fordern zahlreiche Unternehmen ihre Beschäftigten wieder häufiger ins Büro zurück. Die Begründung klingt einleuchtend: Spontane Gespräche in der Kaffeeküche förderten kreative Ideen, und neue Kolleginnen und Kollegen ließen sich vor Ort wesentlich leichter einarbeiten.',
              'Arbeitspsychologen der Universität Mannheim haben über achtzehn Monate hinweg vierzig Unternehmen mit unterschiedlichen Anwesenheitsmodellen begleitet. Ihr Ergebnis überrascht sowohl strikte Homeoffice-Befürworter als auch Verfechter täglicher Präsenzpflicht: Die Produktivität hängt kaum vom Arbeitsort ab, sondern entscheidend davon, ob Teams feste gemeinsame Bürotage vereinbaren.',
              'Wo jeder Mitarbeitende völlig beliebig entscheidet, wann er erscheint, sitzen Beschäftigte im Großraumbüro häufig allein in Videokonferenzen – und verlieren den Sinn der Anfahrt. Klare Teamvereinbarungen, etwa zwei verbindliche Zusammenarbeitstage pro Woche kombiniert mit konzentrierten Heimarbeitstagen, erzielten hingegen die besten Werte bei Motivation und Ergebnissen.',
            ],
          },
          {
            id: 'art2',
            label: 'Artikel 2 (Aufgaben 9–10)',
            title: 'Weiterbildung im Lebenslauf: Warum Quereinsteiger Chancen haben',
            paragraphs: [
              'Noch vor zwanzig Jahren galt ein geradliniger Lebenslauf ohne Branchenwechsel in Deutschland als oberstes Qualitätsmerkmal. Heute verändert der rasche technologische Wandel diese Erwartung grundlegend: Betriebe aus der Energietechnik, der Logistik und dem Gesundheitswesen suchen gezielt nach motivierten Quereinsteigern.',
              'Entscheidend für den Erfolg eines Berufswechsels ist laut Arbeitsmarktexperten jedoch keine zufällige Bewerbung, sondern eine gezielte Teilqualifizierung. Wer etwa durch anerkannte Zertifikatskurse grundlegende Fachbegriffe und digitale Werkzeuge beherrscht, bringt neben theoretischem Wissen wertvolle soziale Kompetenzen aus dem früheren Beruf mit.',
            ],
          },
        ],
        questions: [
          {
            number: 6,
            articleId: 'art1',
            prompt: 'Warum wünschen sich viele Unternehmen laut Artikel 1 wieder mehr Präsenz im Büro?',
            options: [
              { key: 'a', label: 'Weil die Internetverbindungen in privaten Haushalten meist unzureichend sind.' },
              { key: 'b', label: 'Weil der informelle Austausch und die Einarbeitung neuer Kräfte vor Ort leichter fallen.' },
              { key: 'c', label: 'Weil das Gesetz mindestens vier Bürotage pro Woche vorschreibt.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Im ersten Absatz werden spontane Gespräche für kreative Ideen und die leichtere Einarbeitung neuer Kollegen genannt.',
            explanationAr:
              'في الفقرة الأولى يُذكر أن الحوارات العفوية وإدماج الموظفين الجدد يكونان أسهل في المكتب.',
          },
          {
            number: 7,
            articleId: 'art1',
            prompt: 'Was ergab die Langzeitstudie der Universität Mannheim?',
            options: [
              { key: 'a', label: 'Abgestimmte gemeinsame Bürotage im Team sind wichtiger als eine pauschale Präsenzpflicht.' },
              { key: 'b', label: 'Beschäftigte im Homeoffice arbeiten grundsätzlich langsamer als im Büro.' },
              { key: 'c', label: 'Großraumbüros sollten vollständig abgeschafft werden.' },
            ],
            correctKey: 'a',
            explanationDe:
              'Die Studie zeigt, dass feste gemeinsame Teamtage im Büro kombiniert mit Heimarbeitstagen die besten Ergebnisse erzielen.',
            explanationAr:
              'الدراسة أثبتت أن الاتفاق على أيام حضور مشتركة للفريق أهم من الإلزام العام بالحضور.',
          },
          {
            number: 8,
            articleId: 'art1',
            prompt: 'Welches Problem tritt auf, wenn Mitarbeitende ihre Bürotage völlig unkoordiniert wählen?',
            options: [
              { key: 'a', label: 'Es stehen nicht genügend Schreibtische im Gebäude zur Verfügung.' },
              { key: 'b', label: 'Beschäftigte fahren ins Büro, nehmen dort aber trotzdem allein an Online-Meetings teil.' },
              { key: 'c', label: 'Die Gehaltsabrechnung verzögert sich regelmäßig.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Absatz 3 nennt genau dieses Phänomen: Man sitzt allein im Büro in Videokonferenzen.',
            explanationAr:
              'الفقرة 3 توضح أن الموظف يحضر للمكتب لكنه يجلس وحيداً في اجتماعات الفيديو.',
          },
          {
            number: 9,
            articleId: 'art2',
            prompt: 'Wie hat sich die Haltung deutscher Betriebe gegenüber Berufswechslern verändert?',
            options: [
              { key: 'a', label: 'Sie lehnen Bewerber ohne geradlinigen Lebenslauf heute strenger ab als früher.' },
              { key: 'b', label: 'Mehrere Branchen suchen heute bewusst nach Quereinsteigern.' },
              { key: 'c', label: 'Quereinsteiger werden ausschließlich für unbezahlte Praktika berücksichtigt.' },
            ],
            correctKey: 'b',
            explanationDe:
              'Artikel 2 betont, dass Branchen wie Energietechnik, Logistik und Gesundheit gezielt Quereinsteiger suchen.',
            explanationAr:
              'المقال 2 يؤكد أن عدة قطاعات تبحث اليوم بنشاط عن القادمين من مهن أخرى.',
          },
          {
            number: 10,
            articleId: 'art2',
            prompt: 'Was erhöht laut Arbeitsmarktexperten die Chancen beim Quereinstieg besonders?',
            options: [
              { key: 'a', label: 'Ein gezielter Zertifikatskurs kombiniert mit bisherigen sozialen Kompetenzen.' },
              { key: 'b', label: 'Der vollständige Verzicht auf Hinweise zur früheren Berufstätigkeit.' },
              { key: 'c', label: 'Möglichst viele unvorbereitete Massenbewerbungen.' },
            ],
            correctKey: 'a',
            explanationDe:
              'Im zweiten Absatz werden anerkannte Zertifikatskurse und soziale Kompetenzen aus dem früheren Beruf hervorgehoben.',
            explanationAr:
              'الفقرة الثانية تبرز أهمية الدورات التأهيلية المعتمدة مع المهارات الاجتماعية السابقة.',
          },
        ],
      },
      teil3: {
        instructionsDe:
          'Lesen Sie zuerst die zehn Situationen (11–20) und dann die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Für ein bis zwei Situationen gibt es keine passende Anzeige – wählen Sie dann „x (keine Lösung)“.',
        ads: [
          {
            key: 'a',
            title: 'Bewerbungsfoto-Studio Blickpunkt',
            body: 'Professionelle Porträts für Lebenslauf & LinkedIn. Sofort-Auswahl am Monitor, digitale Dateien inklusive. Samstagstermine bis 16 Uhr ohne Aufpreis.',
          },
          {
            key: 'b',
            title: 'Abendkurs „Deutsch für den Pflegeberuf B2“',
            body: 'Zweimal wöchentlich dienstags und donnerstags (18:30–20:45 Uhr). Schwerpunkt: Arztbriefe, Übergabegespräche und Fachsprachenprüfung. Start jeden Monat.',
          },
          {
            key: 'c',
            title: 'Beratungsstelle Berufsanerkennung Süd',
            body: 'Kostenlose Erstberatung zur Gleichwertigkeit ausländischer Diplome und Zeugnisse. Hilfe bei Übersetzungsanträgen und Fördermitteln. Termin per E-Mail.',
          },
          {
            key: 'd',
            title: 'Co-Working Space „Werkstatt 12“',
            body: 'Flexible Tages- und Monatsarbeitsplätze mit Glasfaser-WLAN, schallisolierten Telefonkabinen und Besprechungsräumen. 24/7-Zugang für Freiberufler.',
          },
          {
            key: 'e',
            title: 'Gewerkschafts-Rechtsberatung Arbeitsrecht',
            body: 'Prüfung von Arbeitsverträgen, Kündigungsfristen und Überstundenregelungen für Mitglieder. Persönliche Sprechstunde jeden Mittwoch in der Innenstadt.',
          },
          {
            key: 'f',
            title: 'Jobmesse „Zukunft Technik & Handwerk“',
            body: 'Über 90 regionale Ausbildungsbetriebe stellen sich am 14. Mai in der Messehalle vor. Kostenloser Bewerbungsmappen-Check vor Ort. Eintritt frei.',
          },
          {
            key: 'g',
            title: 'Wochenend-Seminar: Gehaltsverhandlung souverän führen',
            body: 'Praxistraining für Berufserfahrene in kleinen Gruppen (max. 10 Personen). Rollenspiele, Argumentationshilfen und individuelles Feedback. Kursgebühr 140 €.',
          },
          {
            key: 'h',
            title: 'Minijob-Börse für Studierende (Gastronomie & Events)',
            body: 'Flexible Wochenend-Einsätze bei Messen, Konzerten und Empfängen. Stundenlohn 15 €, keine Vorkenntnisse nötig. Kurzbewerbung online.',
          },
          {
            key: 'i',
            title: 'IT-Umschulung zum Fachinformatiker (IHK)',
            body: '24 Monate Vollzeit mit betrieblichem Praktikum. Förderung über Bildungsgutschein der Agentur für Arbeit zu 100 % möglich. Nächster Kursbeginn: September.',
          },
          {
            key: 'j',
            title: 'Kindertagespflege „Sonnenblume“ – Randzeitenbetreuung',
            body: 'Qualifizierte Tagesmütter betreuen Kinder von 1 bis 6 Jahren flexibel ab 6:00 Uhr morgens sowie bis 20:00 Uhr abends – ideal für Schichtdienst-Eltern.',
          },
          {
            key: 'k',
            title: 'Beglaubigte Übersetzungen Arabisch–Deutsch–Französisch',
            body: 'Staatlich geprüfte Übersetzer für Zeugnisse, Geburtsurkunden und Arbeitsnachweise. Express-Bearbeitung innerhalb von 48 Stunden möglich.',
          },
          {
            key: 'l',
            title: 'Praktikumsprogramm „Sommer im Ausland“ (Spanien)',
            body: 'Achtwöchige Hotel- und Tourismuspraktika auf Mallorca für junge Erwachsene mit Spanischkenntnissen ab A2. Unterkunft wird gestellt.',
          },
        ],
        situations: [
          {
            number: 11,
            text: 'Nadia arbeitet im Schichtdienst in einer Klinik und sucht eine Kinderbetreuung, die schon um 6 Uhr morgens beginnt.',
            correctKey: 'j',
            explanationDe: 'Anzeige j bietet Randzeitenbetreuung ab 6:00 Uhr speziell für Schichtdienst-Eltern.',
            explanationAr: 'الإعلان j يوفر رعاية أطفال ابتداءً من الساعة 6 صباحاً للآباء العاملين بنظام الورديات.',
          },
          {
            number: 12,
            text: 'Karim hat in Marokko Elektrotechnik studiert und möchte kostenlos erfahren, wie sein Diplom in Deutschland anerkannt wird.',
            correctKey: 'c',
            explanationDe: 'Anzeige c ist eine kostenlose Erstberatung zur Anerkennung ausländischer Diplome.',
            explanationAr: 'الإعلان c يقدم استشارة أولية مجانية حول معادلة الشهادات الأجنبية.',
          },
          {
            number: 13,
            text: 'Jonas arbeitet selbstständig von zu Hause, braucht aber für zwei Tage pro Woche einen ruhigen Schreibtisch mit Telefonkabine.',
            correctKey: 'd',
            explanationDe: 'Anzeige d bietet flexible Tagesarbeitsplätze und schallisolierte Telefonkabinen im Co-Working Space.',
            explanationAr: 'الإعلان d يوفر مكاتب مرنة وكبائن هاتف معزولة للصوت.',
          },
          {
            number: 14,
            text: 'Frau Al-Mansour möchte sich im kommenden Jahresgespräch besser auf die Verhandlung über ein höheres Gehalt vorbereiten.',
            correctKey: 'g',
            explanationDe: 'Anzeige g ist ein gezieltes Wochenend-Seminar zur Gehaltsverhandlung.',
            explanationAr: 'الإعلان g يقدم دورة تدريبية للتفاوض حول الراتب.',
          },
          {
            number: 15,
            text: 'Lukas sucht eine kostenlose Sprachreise nach Kanada, um sein Wirtschaftsenglisch drei Monate lang zu verbessern.',
            correctKey: 'x',
            explanationDe: 'Keine Anzeige bietet eine kostenlose Sprachreise nach Kanada (Anzeige l ist ein Spanien-Praktikum). Lösung: x.',
            explanationAr: 'لا يوجد أي إعلان لرحلة لغوية مجانية إلى كندا؛ الحل الصحيح هو x.',
          },
          {
            number: 16,
            text: 'Amina arbeitet tagsüber im Pflegeheim und sucht einen abendlichen Fachsprachkurs auf B2-Niveau.',
            correctKey: 'b',
            explanationDe: 'Anzeige b ist ein Abendkurs „Deutsch für den Pflegeberuf B2“ ab 18:30 Uhr.',
            explanationAr: 'الإعلان b يقدم دورة مسائية للغة الألمانية في مجال التمريض مستوى B2.',
          },
          {
            number: 17,
            text: 'Herr Bergmann wurde überraschend gekündigt und möchte seinen Arbeitsvertrag sowie die Kündigungsfrist prüfen lassen.',
            correctKey: 'e',
            explanationDe: 'Anzeige e prüft Arbeitsverträge und Kündigungsfristen im Arbeitsrecht.',
            explanationAr: 'الإعلان e مخصص لفحص عقود العمل ومهل إنهاء العقد.',
          },
          {
            number: 18,
            text: 'Salma braucht für ihre Bewerbung dringend bis übermorgen eine amtlich beglaubigte Übersetzung ihres Abschlusszeugnisses.',
            correctKey: 'k',
            explanationDe: 'Anzeige k bietet beglaubigte Übersetzungen von Zeugnissen im 48-Stunden-Express.',
            explanationAr: 'الإعلان k يوفر ترجمة محلفة للشهادات خلال 48 ساعة.',
          },
          {
            number: 19,
            text: 'Tariq möchte in Vollzeit komplett in die IT-Branche wechseln und dafür einen Bildungsgutschein der Arbeitsagentur nutzen.',
            correctKey: 'i',
            explanationDe: 'Anzeige i ist eine 24-monatige Vollzeit-Umschulung zum Fachinformatiker mit Bildungsgutschein.',
            explanationAr: 'الإعلان i يوفر إعادة تأهيل مهني في المعلوميات بتمويل كامل عبر قسيمة التكوين.',
          },
          {
            number: 20,
            text: 'Elena sucht eine kostenlose Software, mit der sie automatisch Steuererklärungen für ihre Firma erstellen kann.',
            correctKey: 'x',
            explanationDe: 'Keine der zwölf Anzeigen bewirbt eine kostenlose Steuersoftware. Richtige Lösung: x.',
            explanationAr: 'لا يوجد إعلان لبرنامج مجاني للتصريح الضريبي؛ الحل الصحيح هو x.',
          },
        ],
      },
    },
    sprachbausteine: {
      teil1: {
        instructionsDe:
          'Lesen Sie den folgenden Brief und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke (21–30) passt.',
        title: 'Bewerbung um eine Werkstudentenstelle',
        salutation: 'Sehr geehrte Frau Sommer,',
        bodyWithGaps:
          'mit großem Interesse habe ich gestern auf Ihrem Karriereportal gelesen, [21] Sie ab dem kommenden Semester eine motivierte Unterstützung im Bereich Personalentwicklung suchen. Derzeit studiere ich im fünften Fachsemester Wirtschaftspädagogik [22] der Universität Köln und möchte meine theoretischen Kenntnisse gern praktisch anwenden.\n\nWährend eines sechsmonatigen Praktikums in einem mittelständischen Betrieb konnte ich bereits wertvolle Erfahrungen sammeln, [23] ich selbstständig Bewerbungsgespräche vor- und nachbereitete. Besonders viel Freude bereitete mir dabei der direkte Kontakt [24] internationalen Bewerberinnen und Bewerbern. [25] meiner strukturierten Arbeitsweise gelang es mir, den internen Ablauf spürbar zu beschleunigen.\n\nDa mein Stundenplan im nächsten Semester sehr flexibel ist, [26] ich problemlos bis zu zwanzig Stunden pro Woche für Ihr Team tätig sein. [27] ich bisher noch nicht mit Ihrer speziellen Personalsoftware gearbeitet habe, bin ich überzeugt, mich dank meiner guten IT-Kenntnisse rasch einzuarbeiten. Im Anhang sende ich Ihnen meinen vollständigen Lebenslauf sowie das Zeugnis [28] letzten Praktikums.\n\nÜber eine Einladung [29] einem persönlichen Kennenlernen würde ich mich sehr freuen. Für Rückfragen stehe ich Ihnen selbstverständlich jederzeit telefonisch oder per E-Mail [30] Verfügung.',
        closing: 'Mit freundlichen Grüßen\nYoussef El-Idrissi',
        items: [
          {
            number: 21,
            options: [
              { key: 'a', label: 'dass' },
              { key: 'b', label: 'ob' },
              { key: 'c', label: 'weil' },
            ],
            correctKey: 'a',
            explanationDe: 'Nach „habe ich gelesen“ leitet „dass“ den faktischen Inhaltssatz ein.',
            explanationAr: 'بعد الفعل gelesen نستخدم أداة الربط dass لإدخال جملة الخبر.',
          },
          {
            number: 22,
            options: [
              { key: 'a', label: 'in' },
              { key: 'b', label: 'an' },
              { key: 'c', label: 'auf' },
            ],
            correctKey: 'b',
            explanationDe: 'Feststehende Verbindung: „an der Universität studieren“.',
            explanationAr: 'التركيب الصحيح في الألمانية هو an der Universität.',
          },
          {
            number: 23,
            options: [
              { key: 'a', label: 'indem' },
              { key: 'b', label: 'trotzdem' },
              { key: 'c', label: 'damit' },
            ],
            correctKey: 'a',
            explanationDe: '„indem“ beschreibt die Art und Weise (wie die Erfahrung gesammelt wurde).',
            explanationAr: 'الأداة indem تشرح الطريقة التي اكتسب بها الخبرة.',
          },
          {
            number: 24,
            options: [
              { key: 'a', label: 'zu' },
              { key: 'b', label: 'für' },
              { key: 'c', label: 'über' },
            ],
            correctKey: 'a',
            explanationDe: 'Rektion des Nomens: „der Kontakt zu (+ Dativ)“.',
            explanationAr: 'الاسم Kontakt يرتبط بحرف الجر zu مع حالة Dativ.',
          },
          {
            number: 25,
            options: [
              { key: 'a', label: 'Trotz' },
              { key: 'b', label: 'Dank' },
              { key: 'c', label: 'Ohne' },
            ],
            correctKey: 'b',
            explanationDe: '„Dank meiner strukturierten Arbeitsweise“ drückt eine positive Ursache aus (Genitiv).',
            explanationAr: 'بفضل طريقة عملي المنظمة: Dank + Genitiv.',
          },
          {
            number: 26,
            options: [
              { key: 'a', label: 'könnte' },
              { key: 'b', label: 'müsste' },
              { key: 'c', label: 'sollte' },
            ],
            correctKey: 'a',
            explanationDe: 'Höfliche Möglichkeit im Bewerbungsschreiben: „könnte ich tätig sein“.',
            explanationAr: 'للتعبير بأدب عن الإمكانية نستخدم Konjunktiv II: könnte.',
          },
          {
            number: 27,
            options: [
              { key: 'a', label: 'Obwohl' },
              { key: 'b', label: 'Deshalb' },
              { key: 'c', label: 'Seitdem' },
            ],
            correctKey: 'a',
            explanationDe: 'Konzessiver Gegensatz (noch nicht gearbeitet, trotzdem schnelle Einarbeitung) → „Obwohl“.',
            explanationAr: 'للتعبير عن الاستدراك والتناقض نستخدم Obwohl.',
          },
          {
            number: 28,
            options: [
              { key: 'a', label: 'meinem' },
              { key: 'b', label: 'meines' },
              { key: 'c', label: 'meinen' },
            ],
            correctKey: 'b',
            explanationDe: 'Genitiv Neutrum Singular: „das Zeugnis meines letzten Praktikums“.',
            explanationAr: 'حالة المضاف إليه (Genitiv) للمحايد: meines letzten Praktikums.',
          },
          {
            number: 29,
            options: [
              { key: 'a', label: 'zu' },
              { key: 'b', label: 'bei' },
              { key: 'c', label: 'mit' },
            ],
            correctKey: 'a',
            explanationDe: 'Feste Präposition: „die Einladung zu einem Kennenlernen“.',
            explanationAr: 'الاسم Einladung يأخذ دائماً حرف الجر zu.',
          },
          {
            number: 30,
            options: [
              { key: 'a', label: 'in' },
              { key: 'b', label: 'zur' },
              { key: 'c', label: 'auf' },
            ],
            correctKey: 'b',
            explanationDe: 'Feste Wendung: „jemandem zur Verfügung stehen“.',
            explanationAr: 'تعبير ثابت في الرسائل الرسمية: zur Verfügung stehen.',
          },
        ],
      },
      teil2: {
        instructionsDe:
          'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (a–o) in die jeweilige Lücke (31–40) passt. Jedes Wort darf nur einmal verwendet werden. Fünf Wörter bleiben übrig.',
        title: 'Lebenslanges Lernen im digitalen Zeitalter',
        bodyWithGaps:
          'Kaum ein Berufsbild bleibt heute über Jahrzehnte unverändert. Technische Innovationen sorgen [31], dass sich Arbeitsabläufe in Industrie, Pflege und Verwaltung fortlaufend weiterentwickeln. Wer beruflich langfristig erfolgreich bleiben möchte, sollte Weiterbildung deshalb nicht als lästige Pflicht, [32] als wertvolle Investition in die eigene Zukunft betrachten.\n\nViele Arbeitgeber haben diesen Wandel längst erkannt und stellen ihren Beschäftigten ein jährliches Lernbudget zur [33]. Gleichzeitig ermöglichen moderne Online-Plattformen ein zeitlich flexibles Lernen, das sich gut mit Familie und Beruf [34] lässt. Dennoch betonen Bildungsforscher, dass digitale Kurse den persönlichen Austausch in Seminaren nicht vollständig [35] können.\n\nBesonders wirksam ist eine Mischung aus praxisnahen Workshops und digitalen Übungen, bei denen neue Fähigkeiten unmittelbar im Arbeitsalltag [36] werden. Auch für den Staat spielt die berufliche Qualifizierung eine zentrale [37], da qualifizierte Fachkräfte die wirtschaftliche Stabilität sichern. Wer rechtzeitig neue Kompetenzen [38], verbessert nicht nur seine Chancen auf dem Arbeitsmarkt, sondern gewinnt auch spürbar an Selbstvertrauen. Am Ende profitieren [39] Beschäftigte als auch Unternehmen von einer offenen Lernkultur, die Neugier und Weiterentwicklung dauerhaft [40].',
        wordBox: [
          { key: 'a', word: 'dafür' },
          { key: 'b', word: 'sondern' },
          { key: 'c', word: 'Verfügung' },
          { key: 'd', word: 'vereinbaren' },
          { key: 'e', word: 'ersetzen' },
          { key: 'f', word: 'angewendet' },
          { key: 'g', word: 'Rolle' },
          { key: 'h', word: 'erwirbt' },
          { key: 'i', word: 'sowohl' },
          { key: 'j', word: 'fördert' },
          { key: 'k', word: 'obwohl' },
          { key: 'l', word: 'verbietet' },
          { key: 'm', word: 'darauf' },
          { key: 'n', word: 'Vergleich' },
          { key: 'o', word: 'weder' },
        ],
        items: [
          { number: 31, correctKey: 'a', explanationDe: 'Feste Verbindung: „dafür sorgen, dass …“.', explanationAr: 'الفعل sorgen يرتبط بـ dafür قبل dass.' },
          { number: 32, correctKey: 'b', explanationDe: 'Zweiteilige Konjunktion: „nicht …, sondern …“.', explanationAr: 'تعبير النفي والاستدراك: nicht ... sondern.' },
          { number: 33, correctKey: 'c', explanationDe: 'Feste Wendung: „zur Verfügung stellen“.', explanationAr: 'تعبير ثابت: zur Verfügung stellen (يضع رهن الإشارة).' },
          { number: 34, correctKey: 'd', explanationDe: '„sich mit Familie und Beruf vereinbaren lassen“.', explanationAr: 'التوفيق بين الأسرة والعمل: vereinbaren.' },
          { number: 35, correctKey: 'e', explanationDe: '„den persönlichen Austausch nicht vollständig ersetzen“.', explanationAr: 'لا يمكن تعويض التواصل الشخصي بالكامل: ersetzen.' },
          { number: 36, correctKey: 'f', explanationDe: 'Passiv Partizip II: „Fähigkeiten werden angewendet“.', explanationAr: 'تُطبق المهارات عملياً: angewendet werden.' },
          { number: 37, correctKey: 'g', explanationDe: 'Feste Wendung: „eine zentrale Rolle spielen“.', explanationAr: 'يلعب دوراً محورياً: eine zentrale Rolle spielen.' },
          { number: 38, correctKey: 'h', explanationDe: 'Kollokation: „neue Kompetenzen erwerben → erwirbt“.', explanationAr: 'يكتسب مهارات جديدة: Kompetenzen erwerben.' },
          { number: 39, correctKey: 'i', explanationDe: 'Zweiteilige Konjunktion: „sowohl … als auch …“.', explanationAr: 'التركيب المزدوج: sowohl ... als auch.' },
          { number: 40, correctKey: 'j', explanationDe: '„eine Lernkultur, die Weiterentwicklung fördert“.', explanationAr: 'ثقافة تشجع وتدعم التطور: fördert.' },
        ],
      },
    },
    hoerverstehen: {
      teil1: {
        title: 'Teil 1: Nachrichtensendung (Aufgaben 41–45)',
        instructionsDe:
          'Sie hören nun eine Nachrichtensendung. Entscheiden Sie beim Hören, ob die Aussagen 41–45 richtig (+) oder falsch (-) sind.',
        transcript: [
          { speaker: 'Nachrichtensprecherin', text: 'Guten Abend zu den Wirtschaftsnachrichten. Die Zahl der neu abgeschlossenen Ausbildungsverträge ist in diesem Herbst bundesweit um vier Prozent gestiegen. Besonders stark fiel der Zuwachs in den Bereichen erneuerbare Energien und Gesundheitswesen aus.' },
          { speaker: 'Nachrichtensprecherin', text: 'In München beginnt morgen der zweitägige Fachkräftegipfel. Vertreter aus Politik und Industrie beraten über einfachere Visaverfahren für qualifizierte Bewerber aus Drittstaaten. Eine sofortige Abschaffung der Sprachnachweise wurde bereits vorab ausgeschlossen.' },
          { speaker: 'Nachrichtensprecherin', text: 'Die Deutsche Bahn meldet für das kommende Wochenende umfangreiche Bauarbeiten auf der Schnellstrecke zwischen Frankfurt und Köln. Fernzüge werden umgeleitet und benötigen rund dreißig Minuten länger.' },
          { speaker: 'Nachrichtensprecherin', text: 'Ein aktueller Bericht des Statistischen Bundesamts zeigt: Fast jede dritte Erwerbstätige in Deutschland nutzt inzwischen mindestens einen Tag pro Woche das Homeoffice. Im europäischen Vergleich liegt Deutschland damit im oberen Mittelfeld.' },
          { speaker: 'Nachrichtensprecherin', text: 'Zum Schluss das Wetter: Morgen bleibt es im Norden regnerisch bei elf Grad, während im Süden nach Auflösung von Frühnebel freundliche achtzehn Grad erreicht werden.' },
        ],
        statements: [
          { number: 41, statement: 'In diesem Herbst wurden deutschlandweit mehr neue Ausbildungsverträge abgeschlossen als zuvor.', correctKey: '+', explanationDe: 'Die Meldung nennt ausdrücklich einen Anstieg um vier Prozent.', explanationAr: 'تذكر النشرة ارتفاع عقود التكوين المهني بنسبة 4%.' },
          { number: 42, statement: 'Beim Fachkräftegipfel in München sollen alle Sprachnachweise für ausländische Bewerber abgeschafft werden.', correctKey: '-', explanationDe: 'Eine Abschaffung der Sprachnachweise wurde ausdrücklich ausgeschlossen.', explanationAr: 'تم استبعاد إلغاء شهادات اللغة بشكل صريح.' },
          { number: 43, statement: 'Wegen Bauarbeiten fahren die Fernzüge zwischen Frankfurt und Köln am Wochenende etwa eine halbe Stunde länger.', correctKey: '+', explanationDe: 'Die Züge werden umgeleitet und benötigen rund dreißig Minuten länger.', explanationAr: 'تستغرق القطارات حوالي 30 دقيقة إضافية بسبب الأشغال.' },
          { number: 44, statement: 'Weniger als zehn Prozent der Beschäftigten in Deutschland arbeiten regelmäßig im Homeoffice.', correctKey: '-', explanationDe: 'Es ist fast jeder Dritte (über 30 %), nicht weniger als zehn Prozent.', explanationAr: 'حوالي ثلث الموظفين يعملون من المنزل، وليس أقل من 10%.' },
          { number: 45, statement: 'Im Süden Deutschlands wird es morgen wärmer und freundlicher als im Norden.', correctKey: '+', explanationDe: 'Norden: 11 Grad und Regen; Süden: freundliche 18 Grad.', explanationAr: 'الجنوب أكثر دفئاً وصفاءً (18 درجة) من الشمال (11 درجة ومطر).' },
        ],
      },
      teil2: {
        title: 'Teil 2: Rundfunk-Interview (Aufgaben 46–55)',
        instructionsDe:
          'Sie hören ein Radio-Interview mit einer Karriereberaterin zum Thema „Erfolgreich bewerben in Deutschland“. Entscheiden Sie, ob die Aussagen 46–55 richtig (+) oder falsch (-) sind.',
        transcript: [
          { speaker: 'Moderator', text: 'Herzlich willkommen im Studio, Frau Dr. Lindner! Sie beraten seit zwölf Jahren internationale Fachkräfte bei der Jobsuche in Deutschland. Was ist der häufigste Fehler im Anschreiben?' },
          { speaker: 'Dr. Lindner', text: 'Vielen Dank für die Einladung! Der häufigste Fehler ist ein allgemeiner Standardtext, der unverändert an zwanzig Firmen verschickt wird. Personaler merken sofort, ob man sich wirklich über das Unternehmen informiert hat.' },
          { speaker: 'Moderator', text: 'Wie lang sollte ein gutes Anschreiben sein?' },
          { speaker: 'Dr. Lindner', text: 'Auf keinen Fall länger als eine DIN-A4-Seite. Kurz, präzise und mit klaren Beispielen aus der bisherigen Praxis – das überzeugt am meisten.' },
          { speaker: 'Moderator', text: 'Muss heute eigentlich noch ein Bewerbungsfoto auf den Lebenslauf?' },
          { speaker: 'Dr. Lindner', text: 'Rechtlich ist ein Foto nicht vorgeschrieben, aber in vielen mittelständischen Betrieben wird ein professionelles Porträt nach wie vor positiv wahrgenommen. Wichtig ist nur: bitte kein privates Urlaubsfoto verwenden.' },
          { speaker: 'Moderator', text: 'Und wie laufen Vorstellungsgespräche heute meistens ab?' },
          { speaker: 'Dr. Lindner', text: 'Das erste Kennenlernen findet in über siebzig Prozent der Fälle per Video statt. Deshalb rate ich immer dazu, vorher Kamera, Licht und Mikrofon zu testen und drei eigene Fragen an das Unternehmen vorzubereiten.' },
          { speaker: 'Moderator', text: 'Dürfen Bewerber schon im ersten Gespräch nach dem Gehalt fragen?' },
          { speaker: 'Dr. Lindner', text: 'Oft spricht die Personalabteilung das Thema Gehaltsvorstellung selbst an. Wenn man gut recherchiert hat und eine realistische Spanne nennt, wirkt das keineswegs unhöflich, sondern professionell.' },
          { speaker: 'Moderator', text: 'Wie wichtig ist perfektes Deutsch ohne Akzent?' },
          { speaker: 'Dr. Lindner', text: 'Ein leichter Akzent stört heute fast niemanden. Entscheidend ist vielmehr, dass man Fachgespräche zuverlässig versteht, sicher nachfragen kann und im Team klar kommuniziert.' },
        ],
        statements: [
          { number: 46, statement: 'Frau Dr. Lindner arbeitet seit mehr als zehn Jahren in der Karriereberatung.', correctKey: '+', explanationDe: 'Sie berät seit zwölf Jahren internationale Fachkräfte.', explanationAr: 'تعمل في الاستشارة المهنية منذ 12 عاماً.' },
          { number: 47, statement: 'Standardisierte Anschreiben ohne Bezug zur Firma kommen bei Personalern gut an.', correctKey: '-', explanationDe: 'Genau das nennt sie als den häufigsten Fehler.', explanationAr: 'تعتبر الرسائل النمطية غير المخصصة أكبر خطأ.' },
          { number: 48, statement: 'Ein überzeugendes Anschreiben sollte maximal eine Seite umfassen.', correctKey: '+', explanationDe: '„Auf keinen Fall länger als eine DIN-A4-Seite.“', explanationAr: 'يجب ألا تتجاوز الرسالة صفحة واحدة.' },
          { number: 49, statement: 'In Deutschland ist ein Foto auf dem Lebenslauf gesetzlich verpflichtend.', correctKey: '-', explanationDe: 'Rechtlich ist ein Foto ausdrücklich nicht vorgeschrieben.', explanationAr: 'الصورة ليست إلزامية قانونياً.' },
          { number: 50, statement: 'Private Urlaubsfotos sind im Lebenslauf ungeeignet.', correctKey: '+', explanationDe: 'Sie rät ausdrücklich davon ab, private Urlaubsfotos zu verwenden.', explanationAr: 'تنصح بوضوح بعدم استخدام صور العطلات الخاصة.' },
          { number: 51, statement: 'Die Mehrheit der ersten Vorstellungsgespräche findet heute online per Video statt.', correctKey: '+', explanationDe: 'In über 70 Prozent der Fälle erfolgt das erste Gespräch per Video.', explanationAr: 'أكثر من 70% من المقابلات الأولى تتم عبر الفيديو.' },
          { number: 52, statement: 'Bewerber sollten im Gespräch am besten keine eigenen Fragen stellen.', correctKey: '-', explanationDe: 'Sie empfiehlt ausdrücklich, drei eigene Fragen vorzubereiten.', explanationAr: 'توصي بتحضير ثلاثة أسئلة خاصة بالشركة.' },
          { number: 53, statement: 'Eine realistisch recherchierte Gehaltsspanne wirkt professionell.', correctKey: '+', explanationDe: 'Eine gut recherchierte Spanne wirkt nicht unhöflich, sondern professionell.', explanationAr: 'تقديم نطاق راتب مدروس يظهر الاحترافية.' },
          { number: 54, statement: 'Ohne akzentfreies Deutsch hat man laut Dr. Lindner kaum Chancen im Beruf.', correctKey: '-', explanationDe: 'Ein leichter Akzent stört fast niemanden; entscheidend ist sichere Kommunikation.', explanationAr: 'اللكنة الخفيفة لا تزعج أحداً، المهم هو التواصل الواضح.' },
          { number: 55, statement: 'Sicher nachfragen zu können gehört zur wichtigen Kommunikation im Team.', correctKey: '+', explanationDe: 'Sie betont ausdrücklich Verstehen, sicheres Nachfragen und klare Kommunikation.', explanationAr: 'القدرة على الاستفسار بثقة جزء أساسي من التواصل المهني.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Fünf kurze Durchsagen / Ansagen (Aufgaben 56–60)',
        instructionsDe:
          'Sie hören fünf kurze Ansagen aus dem Arbeits- und Berufsalltag. Entscheiden Sie jeweils, ob die Aussage richtig (+) oder falsch (-) ist.',
        transcript: [
          { speaker: 'Ansage 56 (Anrufbeantworter)', text: 'Guten Tag, hier spricht die Personalabteilung der Firma NordTech. Ihr Vorstellungsgespräch am Donnerstag muss leider von 10 Uhr auf 14 Uhr verschoben werden. Der Raum bleibt derselbe: Konferenzraum B im zweiten Stock.' },
          { speaker: 'Ansage 57 (Messe-Durchsage)', text: 'Achtung, liebe Besucherinnen und Besucher der Jobmesse: Der kostenlose Workshop zum Thema Lebenslauf-Check beginnt in zehn Minuten in Halle 3, nicht wie angekündigt in Halle 1.' },
          { speaker: 'Ansage 58 (Betriebs-Durchsage)', text: 'Liebe Kolleginnen und Kollegen, heute zwischen 12 und 13 Uhr wird die Kantine wegen einer technischen Wartung geschlossen. Kostenlose Lunchpakete liegen am Haupteingang bereit.' },
          { speaker: 'Ansage 59 (Sprachschule)', text: 'Hallo Frau Amrani, hier ist das Prüfungsbüro der Volkshochschule. Ihre telc-B2-Prüfungsbescheinigung ist eingetroffen und kann werktags bis 17 Uhr gegen Vorlage Ihres Ausweises abgeholt werden.' },
          { speaker: 'Ansage 60 (Zugdurchsage)', text: 'Sehr geehrte Fahrgäste, unser ICE nach Hamburg erreicht den Hauptbahnhof heute pünktlich um 8:15 Uhr. Bitte beachten Sie, dass der Ausstieg in Fahrtrichtung links erfolgt.' },
        ],
        statements: [
          { number: 56, statement: 'Das Vorstellungsgespräch am Donnerstag findet jetzt am Nachmittag statt.', correctKey: '+', explanationDe: 'Es wurde von 10 Uhr auf 14 Uhr verschoben.', explanationAr: 'تم تأجيل المقابلة إلى الساعة الثانية بعد الظهر.' },
          { number: 57, statement: 'Der Workshop zum Lebenslauf-Check findet wie geplant in Halle 1 statt.', correctKey: '-', explanationDe: 'Er wurde in Halle 3 verlegt.', explanationAr: 'تم نقل الورشة إلى القاعة 3 وليس القاعة 1.' },
          { number: 58, statement: 'Mitarbeitende erhalten heute am Haupteingang kostenlose Lunchpakete.', correctKey: '+', explanationDe: 'Wegen der Wartung der Kantine liegen kostenlose Lunchpakete am Haupteingang bereit.', explanationAr: 'تتوفر وجبات مجانية عند المدخل الرئيسي.' },
          { number: 59, statement: 'Das Zertifikat wird der Teilnehmerin automatisch per Post zugeschickt.', correctKey: '-', explanationDe: 'Es muss persönlich gegen Vorlage des Ausweises abgeholt werden.', explanationAr: 'يجب استلام الشهادة شخصياً بإظهار بطاقة الهوية.' },
          { number: 60, statement: 'Der Zug kommt mit großer Verspätung in Hamburg an.', correctKey: '-', explanationDe: 'Der ICE erreicht den Hauptbahnhof pünktlich um 8:15 Uhr.', explanationAr: 'القطار سيصل في وقته المحدد تماماً.' },
        ],
      },
    },
    schreiben: {
      instructionsDe:
        'Wählen Sie EINE der beiden Aufgaben (Aufgabe A: Bitte um Informationen ODER Aufgabe B: Beschwerde). Schreiben Sie einen formellen Brief / eine formelle E-Mail mit mindestens 150 Wörtern. Bearbeiten Sie mindestens 3 der 4 Leitpunkte (oder 2 Leitpunkte + 1 eigenen sinnvollen Aspekt).',
      optionA: {
        id: 'A',
        kindLabel: 'Aufgabe A: Bitte um Informationen',
        adSource: 'Beruf & Karriere Magazin · Anzeige',
        adHeadline: 'Intensivkurs „Berufssprache Deutsch B2/C1“ mit Karriere-Coaching',
        adBody:
          'Bereiten Sie sich in 8 Wochen gezielt auf Ihren Berufseinstieg in Deutschland vor! Kleine Lerngruppen (max. 10 Personen), Bewerbungstraining und individuelle Sprachberatung in Frankfurt am Main oder online.',
        adBullets: [
          'Starttermine: monatlich (Vormittags- oder Abendkurs)',
          'Förderung durch Arbeitgeber oder Arbeitsagentur möglich',
          'Offizielles Abschlusszertifikat & Bewerbungsmappen-Check',
        ],
        instructionsDe:
          'Sie interessieren sich für diesen Kurs, um Ihre Chancen auf dem deutschen Arbeitsmarkt zu verbessern. Schreiben Sie an das Institut und bitten Sie um genauere Informationen.',
        leitpunkte: [
          'Stellen Sie sich kurz vor und erklären Sie Ihr berufliches Ziel in Deutschland.',
          'Fragen Sie nach den genauen Kosten und den Möglichkeiten einer finanziellen Förderung.',
          'Erkundigen Sie sich nach den Unterschieden zwischen dem Präsenz- und dem Online-Kurs.',
          'Bitten Sie um das genaue Kursprogramm sowie den nächsten freien Starttermin.',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige im Magazin „Beruf & Karriere“ über den achtwöchigen Intensivkurs „Berufssprache Deutsch B2/C1“ gelesen. Da ich vor Kurzem nach Deutschland gezogen bin und in meinem gelernten Beruf als Pflegefachkraft arbeiten möchte, suche ich derzeit nach einer praxisnahen sprachlichen Weiterbildung.\n\nMein aktuelles Sprachniveau liegt bereits bei B1/B2, jedoch möchte ich meine schriftliche und mündliche Sicherheit im beruflichen Alltag gezielt ausbauen. Deshalb wäre ich Ihnen sehr dankbar, wenn Sie mir genauere Informationen zu den gesamten Kursgebühren zukommen lassen könnten. Zudem würde ich gerne erfahren, welche Unterlagen für eine mögliche Förderung durch die Agentur für Arbeit erforderlich sind.\n\nDarüber hinaus interessiert mich, ob sich die Inhalte und das Bewerbungstraining im Online-Abendkurs vom Präsenzkurs in Frankfurt unterscheiden. Abschließend möchte ich Sie höflich bitten, mir das detaillierte Kursprogramm sowie den nächsten freien Starttermin im kommenden Monat per E-Mail zuzusenden.\n\nFür Ihre Mühe und eine baldige Rückmeldung bedanke ich mich bereits im Voraus.\n\nMit freundlichen Grüßen\nSalma Benali',
        modelNotesDe:
          '177 Wörter · Formelles Register (Siezen), klare Gliederung in 4 Absätze, alle 4 Leitpunkte präzise und kohärent bearbeitet, sichere B2-Konnektoren (Da, jedoch, Deshalb, Zudem, Darüber hinaus).',
      },
      optionB: {
        id: 'B',
        kindLabel: 'Aufgabe B: Beschwerde',
        adSource: 'Kundenanzeige · Karriere-Akademie Rhein',
        adHeadline: 'Premium-Wochenendseminar: Erfolgreich im Vorstellungsgespräch (290 €)',
        adBody:
          'Wir garantieren Ihnen zwei Tage intensives Einzeltraining in Kleingruppen (max. 6 Teilnehmer), individuelles Video-Feedback, geprüfte Bewerbungsunterlagen und warme Mittagsverpflegung im Tagungshotel.',
        adBullets: [
          'Maximal 6 Teilnehmende pro Trainer',
          'Persönliche Analyse Ihres Lebenslaufs inklusive',
          'Vollständige Seminarunterlagen und Zertifikat',
        ],
        instructionsDe:
          'Sie haben an diesem teuren Wochenendseminar teilgenommen, aber fast nichts entsprach der Anzeige (22 Personen im Raum, kein Einzel-Feedback, verspäteter Beginn). Schreiben Sie eine formelle Beschwerde an die Akademieleitung.',
        leitpunkte: [
          'Beschreiben Sie, warum Sie das Seminar gebucht haben und was Sie erwartet haben.',
          'Schildern Sie konkret, welche Mängel während des Wochenendes aufgetreten sind.',
          'Erklären Sie, welche Folgen diese schlechte Organisation für Ihre aktuelle Bewerbungsphase hatte.',
          'Fordern Sie eine angemessene Teilrückerstattung oder eine kostenlose Nachbesserung mit Frist.',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nam vergangenen Wochenende habe ich an Ihrem Premium-Seminar „Erfolgreich im Vorstellungsgespräch“ teilgenommen und dafür eine Kursgebühr von 290 Euro bezahlt. Ich hatte mich bewusst für Ihre Akademie entschieden, weil Sie in Ihrer Anzeige Kleingruppen von maximal sechs Personen sowie ein individuelles Video-Feedback garantiert haben.\n\nLeider entsprach die tatsächliche Durchführung in keiner Weise Ihren Versprechungen. Statt sechs saßen am Samstagmorgen zweiundzwanzig Teilnehmende in einem viel zu kleinen Raum. Da außerdem der Dozent eine Stunde zu spät erschien, blieb weder Zeit für das angekündigte Einzeltraining noch für die persönliche Prüfung meines Lebenslaufs. Selbst die zugesagten gedruckten Seminarunterlagen waren nicht vollständig vorhanden.\n\nFür mich ist dies besonders ärgerlich, weil ich bereits in der kommenden Woche zwei wichtige Vorstellungsgespräche habe und dringend auf das versprochene Einzel-Feedback angewiesen war.\n\nAus diesem Grund erwarte ich von Ihnen eine faire Lösung. Bitte erstatten Sie mir innerhalb von vierzehn Tagen mindestens die Hälfte der bezahlten Gebühr zurück oder bieten Sie mir zeitnah ein kostenloses Einzelcoaching an.\n\nMit freundlichen Grüßen\nKarim Haddad',
        modelNotesDe:
          '181 Wörter · Sachlich-bestimmter Beschwerdeton ohne Polemik, alle 4 Leitpunkte abgedeckt, klare Forderung mit konkreter 14-Tage-Frist.',
      },
    },
    sprechen: {
      warmup: {
        instructionsDe:
          'Stellen Sie sich Ihrem Gesprächspartner kurz vor (ca. 2 Minuten, nicht separat bewertet): Herkunft, Beruf/Studium, warum Sie Deutsch lernen.',
        questions: [
          'Wie heißen Sie und woher kommen Sie?',
          'Welche Ausbildung oder Berufserfahrung bringen Sie mit?',
          'Was möchten Sie nach der B2-Prüfung beruflich erreichen?',
        ],
        sampleExchange: [
          { speaker: 'Kandidat A', text: 'Hallo! Ich heiße Nadia, komme aus Rabat und bin gelernte Krankenpflegerin. Ich bereite mich auf die telc-B2-Prüfung vor, um bald in einer deutschen Klinik zu arbeiten.' },
          { speaker: 'Kandidat B', text: 'Sehr angenehm, Nadia! Ich bin Tariq aus Casablanca und habe Informatik studiert. Nach dem B2-Zertifikat möchte ich mich als Softwareentwickler in Süddeutschland bewerben.' },
        ],
      },
      teil1: {
        instructionsDe:
          'Präsentation (ca. 1,5 Min. pro Person + Rückfragen): Wählen Sie EINES der 7 Themen und berichten Sie strukturiert über Ihre persönlichen Erfahrungen.',
        topics: [
          {
            index: 1,
            title: 'Ein Beruf oder Praktikum, das Sie besonders geprägt hat',
            guidingQuestions: ['Wo haben Sie gearbeitet?', 'Was waren Ihre wichtigsten Aufgaben?', 'Was haben Sie für Ihre Zukunft gelernt?'],
            sampleAnswerDe: 'Ich möchte heute über mein dreimonatiges Praktikum in einer großen Klinik berichten. Besonders beeindruckt hat mich dort der respektvolle Umgang im Team. Obwohl die Schichten manchmal anstrengend waren, habe ich gelernt, unter Zeitdruck ruhig und sorgfältig zu arbeiten.',
          },
          {
            index: 2,
            title: 'Eine wichtige Entscheidung in Ihrem Leben',
            guidingQuestions: ['Worum ging es bei dieser Entscheidung?', 'Welche Vor- und Nachteile haben Sie abgewogen?', 'Wie bewerten Sie Ihre Entscheidung heute?'],
            sampleAnswerDe: 'Eine sehr prägende Entscheidung für mich war der Entschluss, intensiv Deutsch zu lernen und meine berufliche Zukunft in Deutschland zu planen. Anfangs hatte ich Respekt vor der neuen Sprache, aber heute bin ich stolz auf meinen Fortschritt.',
          },
          {
            index: 3,
            title: 'Ein Buch oder ein Artikel, der Sie beeindruckt hat',
            guidingQuestions: ['Worum geht es in dem Text?', 'Warum fanden Sie das Thema interessant?', 'Wem würden Sie es empfehlen?'],
            sampleAnswerDe: 'Vor Kurzem habe ich einen Artikel über moderne Arbeitszeitmodelle gelesen. Der Autor vergleicht klassische Vollzeitstellen mit der Vier-Tage-Woche und zeigt anhand realer Beispiele, dass ausgeruhte Mitarbeitende oft produktiver sind.',
          },
          {
            index: 4,
            title: 'Ein Film, der Ihnen lange in Erinnerung geblieben ist',
            guidingQuestions: ['Welche Geschichte erzählt der Film?', 'Welche Szene war besonders stark?', 'Warum lohnt sich der Film?'],
            sampleAnswerDe: 'Mich hat ein Dokumentarfilm über junge Handwerkerinnen auf der Walz sehr fasziniert. Sie reisen drei Jahre lang durch verschiedene Länder, um ihr Handwerk zu perfektionieren und neue Kulturen kennenzulernen.',
          },
          {
            index: 5,
            title: 'Eine Reise, bei der Sie viel Neues gelernt haben',
            guidingQuestions: ['Wohin sind Sie gereist?', 'Was war anders als zu Hause?', 'Welche Erfahrung nehmen Sie mit?'],
            sampleAnswerDe: 'Während einer Studienreise nach München habe ich zum ersten Mal erlebt, wie gut der öffentliche Nahverkehr und das duale Ausbildungssystem organisiert sind. Besonders gefallen hat mir die Pünktlichkeit bei unseren Betriebsbesichtigungen.',
          },
          {
            index: 6,
            title: 'Eine Veranstaltung oder Messe, die Sie besucht haben',
            guidingQuestions: ['Um welche Veranstaltung handelte es sich?', 'Mit wem waren Sie dort?', 'Was war das Highlight?'],
            sampleAnswerDe: 'Im vergangenen Frühling habe ich eine internationale Berufsmesse besucht. Dort konnte ich direkt mit Ausbildern sprechen, meine Unterlagen prüfen lassen und wertvolle Kontakte für meine Bewerbung knüpfen.',
          },
          {
            index: 7,
            title: 'Eine Person, die Sie beruflich oder persönlich inspiriert hat',
            guidingQuestions: ['Wer ist diese Person?', 'Welche Eigenschaften schätzen Sie an ihr?', 'Was haben Sie von ihr übernommen?'],
            sampleAnswerDe: 'Mein ehemaliger Ausbilder hat mich enorm geprägt, weil er Fehler nie bestraft, sondern immer als Lernchance erklärt hat. Diese geduldige Haltung möchte ich später selbst an jüngere Kolleginnen weitergeben.',
          },
        ],
      },
      teil2: {
        instructionsDe:
          'Diskussion (ca. 5 Min.): Fassen Sie zunächst die Kernaussage des Textes kurz zusammen und diskutieren Sie dann gemeinsam das Für und Wider.',
        articleTitle: 'Sollte die Vier-Tage-Woche gesetzlich für alle Betriebe eingeführt werden?',
        articleBody:
          'Immer mehr Arbeitnehmer wünschen sich mehr Zeit für Familie, Weiterbildung und Erholung. Erste Pilotprojekte in Europa zeigen, dass kürzere Arbeitswochen die Gesundheit stärken und die Motivation erhöhen. Kritiker aus dem Gesundheitswesen, dem Handel und dem Handwerk warnen jedoch davor, dass eine allgemeine Pflicht den bestehenden Fachkräftemangel verschärfen und kleinere Unternehmen wirtschaftlich überfordern würde.',
        proArguments: [
          'Weniger Stress, geringere Krankheitsquoten und bessere Vereinbarkeit von Familie und Beruf.',
          'Höhere Attraktivität für junge Fachkräfte und fokussierteres Arbeiten an vier Tagen.',
          'Ein zusätzlicher freier Tag schafft Raum für Weiterbildung, Ehrenamt und nachhaltige Erholung.',
        ],
        contraArguments: [
          'In Kliniken, Pflegeheimen und im Einzelhandel müssen lange Öffnungs- und Schichtzeiten abgedeckt bleiben.',
          'Kleine Betriebe können volle Löhne bei geringerer Arbeitszeit oft nicht ohne Preiserhöhungen finanzieren.',
          'Verdichtete Arbeit in weniger Tagen kann bei manchen Teams sogar zu höherem Zeitdruck führen.',
        ],
        redemittel: [
          { de: 'In dem Artikel geht es um die Frage, ob eine gesetzliche Vier-Tage-Woche sinnvoll ist.', ar: 'يدور المقال حول مسألة ما إذا كان أسبوع العمل من أربعة أيام مفيداً قانونياً.' },
          { de: 'Einerseits verbessert mehr Freizeit die Gesundheit, andererseits fehlen in vielen Branchen Fachkräfte.', ar: 'من ناحية يحسن وقت الفراغ الصحة، ومن ناحية أخرى تعاني عدة قطاعات من نقص اليد العاملة.' },
          { de: 'Da stimme ich dir teilweise zu, allerdings sollte jedes Unternehmen flexibel entscheiden dürfen.', ar: 'أوافقك جزئياً في ذلك، ولكن ينبغي أن تقرر كل شركة بمرونة.' },
          { de: 'Meiner Erfahrung nach kommt es vor allem auf die jeweilige Branche und gute Organisation an.', ar: 'حسب تجربتي، الأمر يعتمد أساساً على القطاع المعني وحسن التنظيم.' },
        ],
      },
      teil3: {
        instructionsDe:
          'Gemeinsam etwas planen (ca. 5 Min.): Entwickeln Sie gemeinsam einen konkreten Plan, gehen Sie auf Vorschläge Ihres Partners ein und treffen Sie verbindliche Absprachen.',
        taskTitle: 'Bewerbungs- und Karrieretag an Ihrer Sprachschule organisieren',
        taskScenario:
          'Ihre Sprachschule möchte am Ende des Monats einen halbtägigen „Karriere- und Bewerbungstag“ für alle B2-Teilnehmenden veranstalten. Planen Sie gemeinsam das Programm und die Aufgabenverteilung.',
        planningPoints: [
          'Termin, Uhrzeit und Raumaufteilung festlegen',
          'Welche Programmpunkte anbieten (z. B. Lebenslauf-Check, Probe-Interview, Gastvortrag)?',
          'Wen als externe Gäste einladen (Arbeitgeber, ehemalige Absolventen)?',
          'Werbung, Anmeldung und kleine Verpflegung organisieren',
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: 'Wann passt unser Karrieretag am besten? Ich schlage Samstagvormittag von 10 bis 14 Uhr vor, damit auch Berufstätige teilnehmen können.' },
          { speaker: 'Kandidat B', text: 'Das ist ein sehr guter Vorschlag! Als Programm könnten wir zuerst einen kurzen Vortrag über Bewerbungsunterlagen machen und danach in zwei Räumen Probe-Interviews üben.' },
          { speaker: 'Kandidat A', text: 'Hervorragend! Ich kann zwei ehemalige Absolventen anfragen, die bereits eine Ausbildung in Deutschland begonnen haben. Kannst du die Plakate und die Anmeldeliste übernehmen?' },
          { speaker: 'Kandidat B', text: 'Sehr gerne! Und für die Pause organisiere ich Kaffee, Wasser und Gebäck. Dann haben wir einen richtig runden Plan!' },
        ],
      },
    },
  },

  /* ============================================================================
     B2 PRÜFUNG 2: GESUNDHEIT, MEDIZIN & MODERNE LEBENSWEISE
     ============================================================================ */
  {
    id: 'telc-b2-official-2',
    examNumber: 2,
    label: 'B2 Prüfung 2',
    themeDe: 'Gesundheit, Medizin & moderne Lebensweise',
    themeAr: 'الصحة والطب ونمط الحياة العصري',
    subtitleDe:
      'Offizielles telc Deutsch B2 Modell (S10/S30) · Alle 5 Subtests mit 300-Punkte-Bewertung',
    isFreeForGuests: false,
    leseverstehen: {
      teil1: {
        instructionsDe:
          'Ordnen Sie die zehn Überschriften (a–j) den fünf Texten (1–5) zu. Fünf Überschriften bleiben übrig.',
        headings: [
          { key: 'a', text: 'Elektronische Patientenakte soll Doppeluntersuchungen verhindern' },
          { key: 'b', text: 'Apotheken schaffen den Nachtdienst vollständig ab' },
          { key: 'c', text: 'Schlafmangel beeinträchtigt Gedächtnis und Immunsystem' },
          { key: 'd', text: 'Neue Impfpflicht für alle Urlauber in Europa' },
          { key: 'e', text: 'Bewegungspausen im Büro beugen Rückenschmerzen wirksam vor' },
          { key: 'f', text: 'Landärzte erhalten finanzielle Unterstützung für Praxisgründung' },
          { key: 'g', text: 'Zuckersteuer führt zu Schließung aller Bäckereien' },
          { key: 'h', text: 'Krankenkassen fördern zertifizierte Stresspräventionskurse' },
          { key: 'i', text: 'Krankenhäuser verbieten pflanzliche Ernährung für Patienten' },
          { key: 'j', text: 'Warum Fitnessstudios nur noch ältere Mitglieder aufnehmen' },
        ],
        items: [
          {
            number: 1,
            text: 'Wer den Hausarzt wechselt oder einen Facharzt aufsucht, muss Befunde und Röntgenbilder bislang oft mühsam auf Papier zusammentragen. Mit der bundesweiten elektronischen Patientenakte sollen Medikationspläne und Laborwerte künftig sicher gespeichert sein, sodass unnötige Mehrfachuntersuchungen entfallen.',
            correctKey: 'a',
            explanationDe: 'Text 1 erklärt den Nutzen der elektronischen Patientenakte gegen Doppeluntersuchungen.',
            explanationAr: 'النص 1 يشرح دور الملف الطبي الإلكتروني في منع تكرار الفحوصات.',
          },
          {
            number: 2,
            text: 'Wer dauerhaft weniger als sechs Stunden pro Nacht schläft, riskiert weit mehr als bloße Müdigkeit am Schreibtisch. Neurologen weisen nach, dass im Tiefschlaf Erinnerungen gefestigt und wichtige Abwehrzellen gebildet werden – chronischer Schlafmangel erhöht daher die Anfälligkeit für Infekte deutlich.',
            correctKey: 'c',
            explanationDe: 'Text 2 beschreibt die Folgen von Schlafmangel für Gedächtnis und Abwehrkräfte.',
            explanationAr: 'النص 2 يوضح تأثير قلة النوم على الذاكرة والمناعة.',
          },
          {
            number: 3,
            text: 'In vielen ländlichen Gemeinden gehen Hausärzte in den Ruhestand, ohne sofort eine Nachfolge zu finden. Mehrere Bundesländer zahlen jungen Medizinern deshalb inzwischen Zuschüsse von bis zu sechzigtausend Euro, wenn sie sich verpflichten, mindestens fünf Jahre auf dem Land zu praktizieren.',
            correctKey: 'f',
            explanationDe: 'Text 3 berichtet über finanzielle Förderungen für neue Landarztpraxen.',
            explanationAr: 'النص 3 يتناول الدعم المالي للأطباء لفتح عيادات في المناطق الريفية.',
          },
          {
            number: 4,
            text: 'Langes Sitzen am Bildschirm gehört zu den Hauptursachen für Nacken- und Rückenbeschwerden. Physiotherapeuten empfehlen nicht zwingend teure Spezialmöbel, sondern kurze aktive Unterbrechungen alle fünfundvierzig Minuten: Aufstehen, Strecken und ein kurzer Gang durch den Flur entlasten die Wirbelsäule spürbar.',
            correctKey: 'e',
            explanationDe: 'Text 4 hebt kurze Bewegungspausen im Büro gegen Rückenschmerzen hervor.',
            explanationAr: 'النص 4 يؤكد فائدة فترات الحركة القصيرة في المكتب للوقاية من آلام الظهر.',
          },
          {
            number: 5,
            text: 'Dauerhafter Leistungsdruck führt immer häufiger zu Erschöpfungssymptomen. Gesetzliche Krankenkassen übernehmen daher in der Regel bis zu achtzig Prozent der Gebühren für anerkannte Entspannungs- und Achtsamkeitskurse, sofern die Versicherten regelmäßig teilnehmen.',
            correctKey: 'h',
            explanationDe: 'Text 5 behandelt die Kostenübernahme von Krankenkassen für Präventionskurse gegen Stress.',
            explanationAr: 'النص 5 يتحدث عن تمويل صناديق التأمين الصحي لدورات الوقاية من التوتر.',
          },
        ],
      },
      teil2: {
        instructionsDe:
          'Lesen Sie die beiden Artikel und lösen Sie die Aufgaben 6 bis 10 (a, b oder c).',
        articles: [
          {
            id: 'art1',
            label: 'Artikel 1 (Aufgaben 6–8)',
            title: 'Videosprechstunde: Wie digital darf die Medizin werden?',
            paragraphs: [
              'Noch vor wenigen Jahren war ein Arztbesuch ohne persönliches Erscheinen im Wartezimmer kaum vorstellbar. Heute bieten rund vierzig Prozent der deutschen Hausarztpraxen digitale Videosprechstunden an. Gerade für Menschen mit eingeschränkter Mobilität oder in dünn besiedelten Regionen bedeutet das eine enorme Erleichterung.',
              'Besonders gut eignet sich das digitale Gespräch für Verlaufskontrollen, die Besprechung von Laborwerten oder psychotherapeutische Folgetermine. Gleichzeitig sinkt das Risiko, sich in überfüllten Wartezimmern mit Grippeviren anzustecken.',
              'Medizinverbände mahnen dennoch zur Besonnenheit: Das Abhören von Herz und Lunge, das Abtasten schmerzender Gelenke sowie die nonverbale Wahrnehmung feiner Symptome lassen sich über eine Webcam nicht ersetzen. Die Zukunft der Versorgung liegt daher in einer klugen Kombination aus digitalem Komfort und persönlicher Untersuchung.',
            ],
          },
          {
            id: 'art2',
            label: 'Artikel 2 (Aufgaben 9–10)',
            title: 'Gesund essen im Berufsalltag: Warum einfache Regeln siegen',
            paragraphs: [
              'Strenge Diäten mit komplizierten Verbotslisten scheitern in der Praxis fast immer nach wenigen Wochen. Ernährungswissenschaftler raten Berufstätigen deshalb zu alltagstauglichen Gewohnheiten statt extremer Regeln: Wer mittags eine ausgewogene Mahlzeit mit Gemüse, Vollkorn und Eiweiß wählt, verhindert das typische Leistungstief am Nachmittag.',
              'Ebenso entscheidend ist ausreichendes Trinken. Bereits ein leichter Flüssigkeitsmangel führt zu Kopfschmerzen und Konzentrationsproblemen, weshalb eine gefüllte Wasserflasche direkt am Arbeitsplatz oft wirksamer ist als der dritte Kaffee.',
            ],
          },
        ],
        questions: [
          {
            number: 6,
            articleId: 'art1',
            prompt: 'Für welche medizinischen Anlässe eignet sich die Videosprechstunde laut Artikel 1 besonders?',
            options: [
              { key: 'a', label: 'Für chirurgische Notfälle und akute Knochenbrüche.' },
              { key: 'b', label: 'Für Befundbesprechungen und regelmäßige Verlaufskontrollen.' },
              { key: 'c', label: 'Für das Abhören von Herz und Lunge.' },
            ],
            correctKey: 'b',
            explanationDe: 'Absatz 2 nennt ausdrücklich Verlaufskontrollen und die Besprechung von Laborwerten.',
            explanationAr: 'الفقرة 2 تحدد مناقشة التحاليل والمتابعة الدورية.',
          },
          {
            number: 7,
            articleId: 'art1',
            prompt: 'Welcher hygienische Vorteil der digitalen Sprechstunde wird im Text erwähnt?',
            options: [
              { key: 'a', label: 'Man vermeidet Ansteckungen in vollen Wartezimmern.' },
              { key: 'b', label: 'Praxen benötigen keine Desinfektionsmittel mehr.' },
              { key: 'c', label: 'Patienten brauchen keine Krankenversicherung mehr.' },
            ],
            correctKey: 'a',
            explanationDe: 'Das Risiko, sich im Wartezimmer mit Viren anzustecken, sinkt.',
            explanationAr: 'ينخفض خطر العدوى في قاعات الانتظار المزدحمة.',
          },
          {
            number: 8,
            articleId: 'art1',
            prompt: 'Welche Schlussfolgerung ziehen die Medizinverbände in Artikel 1?',
            options: [
              { key: 'a', label: 'Videosprechstunden sollten wieder abgeschafft werden.' },
              { key: 'b', label: 'Digitale Termine und persönliche Untersuchungen sollten sinnvoll kombiniert werden.' },
              { key: 'c', label: 'Alle Hausarztpraxen sollten rein digital arbeiten.' },
            ],
            correctKey: 'b',
            explanationDe: 'Der Schlussabsatz plädiert für eine kluge Kombination aus digitalem Komfort und persönlicher Untersuchung.',
            explanationAr: 'يدعو المقال إلى الجمع الذكي بين المواعيد الرقمية والفحص الشخصي.',
          },
          {
            number: 9,
            articleId: 'art2',
            prompt: 'Warum scheitern strenge Diäten laut Artikel 2 häufig?',
            options: [
              { key: 'a', label: 'Weil komplizierte Verbotslisten im Alltag kaum dauerhaft durchzuhalten sind.' },
              { key: 'b', label: 'Weil Gemüse in deutschen Supermärkten selten erhältlich ist.' },
              { key: 'c', label: 'Weil Berufstätige keine Mittagspause machen dürfen.' },
            ],
            correctKey: 'a',
            explanationDe: 'Strenge Diäten mit komplizierten Verbotslisten scheitern meist nach wenigen Wochen.',
            explanationAr: 'الحميات القاسية بقوائم المنع المعقدة غالباً ما تفشل بسرعة.',
          },
          {
            number: 10,
            articleId: 'art2',
            prompt: 'Was empfehlen Fachleute gegen Konzentrationsprobleme am Arbeitsplatz?',
            options: [
              { key: 'a', label: 'Mindestens drei starke Kaffees pro Nachmittag.' },
              { key: 'b', label: 'Regelmäßiges Wassertrinken direkt am Arbeitsplatz.' },
              { key: 'c', label: 'Den kompletten Verzicht auf das Mittagessen.' },
            ],
            correctKey: 'b',
            explanationDe: 'Ausreichendes Trinken (Wasserflasche am Arbeitsplatz) beugt Kopfschmerzen und Konzentrationsverlust vor.',
            explanationAr: 'شرب الماء بانتظام أنفع للتركيز من الإكثار من القهوة.',
          },
        ],
      },
      teil3: {
        instructionsDe:
          'Ordnen Sie die zehn Situationen (11–20) den zwölf Anzeigen (a–l) zu. Für ein bis zwei Situationen gibt es keine passende Anzeige – wählen Sie dann „x (keine Lösung)“.',
        ads: [
          { key: 'a', title: 'Rücken-Fit-Kurs im Gesundheitszentrum West', body: 'Krankenkassenzertifizierter Präventionskurs (10 Termine à 60 Min.), donnerstags ab 19 Uhr. Erstattung bis 80 % möglich.' },
          { key: 'b', title: 'Zahnarztpraxis Dr. Kaya – Angstpatienten-Sprechstunde', body: 'Behutsame Behandlung mit ausführlicher Beratung, Abendtermine bis 20 Uhr. Wir sprechen Deutsch, Arabisch und Türkisch.' },
          { key: 'c', title: 'Apotheke am Markt – Botendienst & Impfberatung', body: 'Kostenlose Lieferung von Rezeptmedikamenten am selben Tag im Stadtgebiet. Reiseimpfberatung ohne Voranmeldung.' },
          { key: 'd', title: 'Ernährungsberatung Balance (Einzeltermine)', body: 'Individuelle Pläne bei Lebensmittelallergien, Laktoseintoleranz und Diabetes. Auch als Online-Videoberatung buchbar.' },
          { key: 'e', title: 'Lauftreff Stadtpark (kostenlos)', body: 'Jeden Sonntag um 9:30 Uhr am Nordeingang. Drei Tempogruppen von Einsteigern bis Fortgeschrittenen – keine Anmeldung nötig.' },
          { key: 'f', title: 'Schlafambulanz Universitätsklinikum', body: 'Medizinische Diagnostik bei chronischer Schlaflosigkeit und Schlafapnoe. Terminvergabe mit hausärztlicher Überweisung.' },
          { key: 'g', title: 'Erste-Hilfe-Kompaktkurs (9 Unterrichtseinheiten)', body: 'Anerkannt für Führerschein, Betriebshelfer und Ausbildungsbeginn. Jeden Samstag 9–17 Uhr, Teilnahmebescheinigung sofort.' },
          { key: 'h', title: 'Kochkurs „Schnelle Vollwertküche für Berufstätige“', body: 'Lernen Sie an einem Freitagabend fünf gesunde Gerichte, die in unter 20 Minuten fertig sind. Zutaten inklusive (38 €).' },
          { key: 'i', title: 'Augenoptik Klarsicht – Arbeitsplatzbrillen', body: 'Kostenloser Sehtest für Bildschirmarbeit. Spezielle Entspiegelung gegen müde Augen. Zweitbrille zum halben Preis.' },
          { key: 'j', title: 'Blutspendedienst Deutsches Rotes Kreuz', body: 'Jeden Dienstag 14–19 Uhr im Bürgerhaus. Kostenloser Gesundheitscheck und kleiner Imbiss nach der Spende. Bitte Ausweis mitbringen.' },
          { key: 'k', title: 'Physiotherapie-Praxis Mobilis (Hausbesuche)', body: 'Krankengymnastik nach Operationen auch direkt bei Ihnen zu Hause für Patienten mit eingeschränkter Gehfähigkeit.' },
          { key: 'l', title: 'Wellness-Wochenende im Schwarzwald', body: 'Zwei Übernachtungen im 4-Sterne-Thermalhotel inklusive Sauna, Massage und Halbpension ab 349 € pro Person.' },
        ],
        situations: [
          { number: 11, text: 'Omar hat nach langer Bildschirmarbeit abends oft tränende Augen und möchte kostenlos seine Sehstärke prüfen lassen.', correctKey: 'i', explanationDe: 'Anzeige i bietet einen kostenlosen Sehtest speziell für Bildschirmarbeit.', explanationAr: 'الإعلان i يوفر فحص نظر مجاني للعمل أمام الشاشة.' },
          { number: 12, text: 'Frau Weber wurde am Knie operiert, kann noch nicht gut laufen und braucht Physiotherapie in ihrer Wohnung.', correctKey: 'k', explanationDe: 'Anzeige k bietet Physiotherapie als Hausbesuch nach Operationen.', explanationAr: 'الإعلان k يقدم العلاج الطبيعي في المنزل بعد العمليات.' },
          { number: 13, text: 'Lina braucht für ihre neue Ausbildung dringend an einem Samstag einen offiziellen Erste-Hilfe-Nachweis.', correctKey: 'g', explanationDe: 'Anzeige g bietet anerkannte Erste-Hilfe-Kurse samstags mit sofortiger Bescheinigung.', explanationAr: 'الإعلان g يقدم دورة إسعافات أولية يوم السبت مع شهادة فورية.' },
          { number: 14, text: 'Herr Mansouri leidet seit Monaten an starken Schlafstörungen und hat bereits eine Überweisung vom Hausarzt.', correctKey: 'f', explanationDe: 'Anzeige f (Schlafambulanz) diagnostiziert chronische Schlaflosigkeit mit Überweisung.', explanationAr: 'الإعلان f متخصص في تشخيص اضطرابات النوم بتحويل من الطبيب.' },
          { number: 15, text: 'Mona sucht eine kostenlose Tierarztpraxis für ihren verletzten Hund am Sonntagabend.', correctKey: 'x', explanationDe: 'Keine Anzeige betrifft eine Tierarztpraxis. Lösung: x.', explanationAr: 'لا يوجد إعلان لعيادة بيطرية؛ الحل هو x.' },
          { number: 16, text: 'Samir hat große Angst vor Zahnarztterminen und arbeitet bis 18 Uhr – er sucht eine verständnisvolle Abendsprechstunde.', correctKey: 'b', explanationDe: 'Anzeige b ist eine Zahnarztpraxis für Angstpatienten mit Abendterminen bis 20 Uhr.', explanationAr: 'الإعلان b عيادة أسنان لمرضى الخوف مع مواعيد مسائية.' },
          { number: 17, text: 'Hannah möchte sonntags kostenlos gemeinsam mit anderen Anfängern im Park joggen gehen.', correctKey: 'e', explanationDe: 'Anzeige e ist ein kostenloser Lauftreff sonntags im Stadtpark inkl. Einsteigergruppe.', explanationAr: 'الإعلان e مجموعة جري مجانية يوم الأحد في الحديقة.' },
          { number: 18, text: 'Yassin verträgt keine Laktose und sucht eine professionelle Ernährungsberatung, die er online wahrnehmen kann.', correctKey: 'd', explanationDe: 'Anzeige d berät bei Laktoseintoleranz und bietet Online-Videoberatung an.', explanationAr: 'الإعلان d يوفر استشارة غذائية عبر الفيديو لحساسية اللاكتوز.' },
          { number: 19, text: 'Frau Keller hat Rückenschmerzen und möchte abends einen Kurs besuchen, den ihre Krankenkasse mitbezahlt.', correctKey: 'a', explanationDe: 'Anzeige a ist ein krankenkassenzertifizierter Rückenkurs donnerstags ab 19 Uhr.', explanationAr: 'الإعلان a دورة مسائية لآلام الظهر يدعمها التأمين الصحي.' },
          { number: 20, text: 'Mehdi möchte ein medizinisches Fernstudium zum Chirurgen ohne Abitur beginnen.', correctKey: 'x', explanationDe: 'Keine Anzeige bietet ein Medizinstudium an. Lösung: x.', explanationAr: 'لا يوجد أي إعلان لدراسة الطب عن بُعد؛ الحل هو x.' },
        ],
      },
    },
    sprachbausteine: {
      teil1: {
        instructionsDe:
          'Lesen Sie den folgenden Brief und wählen Sie das passende Wort (a, b oder c) für die Lücken 21 bis 30.',
        title: 'Antrag auf Kostenübernahme eines Präventionskurses',
        salutation: 'Sehr geehrte Damen und Herren,',
        bodyWithGaps:
          'als langjähriges Mitglied Ihrer Krankenkasse möchte ich mich heute [21] einer Frage zur Gesundheitsvorsorge an Sie wenden. Da ich in meinem Beruf als Programmierer täglich viele Stunden am Schreibtisch sitze, leide ich [22] einiger Zeit unter unangenehmen Nackenverspannungen.\n\nMein Hausarzt hat mir deshalb dringend empfohlen, regelmäßig gezielte Übungen zur Stärkung der Rückenmuskulatur [23] machen. Bei der Suche nach einem geeigneten Angebot bin ich [24] den zertifizierten Kurs „Gesunder Rücken im Alltag“ im Gesundheitszentrum West gestoßen, [25] bereits am 12. Mai beginnt.\n\nLaut Auskunft des Kursleiters ist dieses Programm offiziell anerkannt, [26] eine anteilige Kostenübernahme durch die Krankenkasse möglich sei. Die gesamte Gebühr beträgt 140 Euro für zehn Termine. Bevor ich mich verbindlich anmelde, [27] ich gerne wissen, [28] Prozentsatz der Kosten Sie nach erfolgreichem Abschluss erstatten.\n\nAußerdem wäre ich Ihnen dankbar [29] einen kurzen Hinweis, welche Bescheinigung ich am Ende des Kurses bei Ihnen einreichen muss. Vielen Dank im Voraus für Ihre Unterstützung und [30] schnelle Antwort.',
        closing: 'Mit freundlichen Grüßen\nNabil Chergui',
        items: [
          { number: 21, options: [{ key: 'a', label: 'mit' }, { key: 'b', label: 'über' }, { key: 'c', label: 'gegen' }], correctKey: 'a', explanationDe: '„sich mit einer Frage an jemanden wenden“.', explanationAr: 'التوجه بسؤال إلى جهة ما: sich mit einer Frage wenden.' },
          { number: 22, options: [{ key: 'a', label: 'vor' }, { key: 'b', label: 'seit' }, { key: 'c', label: 'bis' }], correctKey: 'b', explanationDe: 'Dauer bis in die Gegenwart: „seit einiger Zeit“.', explanationAr: 'منذ فترة: seit einiger Zeit.' },
          { number: 23, options: [{ key: 'a', label: 'zu' }, { key: 'b', label: 'um' }, { key: 'c', label: 'für' }], correctKey: 'a', explanationDe: 'Infinitivsatz nach „empfohlen“: „Übungen zu machen“.', explanationAr: 'بعد الفعل empfehlen نستخدم صيغة المصدر مع zu.' },
          { number: 24, options: [{ key: 'a', label: 'an' }, { key: 'b', label: 'auf' }, { key: 'c', label: 'in' }], correctKey: 'b', explanationDe: 'Feste Verbverbindung: „auf etwas (Akk.) stoßen“.', explanationAr: 'الفعل stoßen يأخذ حرف الجر auf.' },
          { number: 25, options: [{ key: 'a', label: 'der' }, { key: 'b', label: 'den' }, { key: 'c', label: 'dem' }], correctKey: 'a', explanationDe: 'Relativpronomen Nominativ Maskulinum („der Kurs“): „der bereits am 12. Mai beginnt“.', explanationAr: 'ضمير الوصل للمذكر المرفوع: der.' },
          { number: 26, options: [{ key: 'a', label: 'sodass' }, { key: 'b', label: 'obwohl' }, { key: 'c', label: 'während' }], correctKey: 'a', explanationDe: 'Konsekutive Folge: „sodass eine Kostenübernahme möglich sei“.', explanationAr: 'للدلالة على النتيجة نستخدم sodass.' },
          { number: 27, options: [{ key: 'a', label: 'würde' }, { key: 'b', label: 'hätte' }, { key: 'c', label: 'wäre' }], correctKey: 'a', explanationDe: 'Höfliche Anfrage: „würde ich gerne wissen“.', explanationAr: 'أود أن أعرف بأدب: würde ich gerne wissen.' },
          { number: 28, options: [{ key: 'a', label: 'welcher' }, { key: 'b', label: 'welchen' }, { key: 'c', label: 'welchem' }], correctKey: 'b', explanationDe: 'Akkusativ Maskulinum nach „erstatten“: „welchen Prozentsatz“.', explanationAr: 'مفعول به مذكر (Akkusativ): welchen Prozentsatz.' },
          { number: 29, options: [{ key: 'a', label: 'für' }, { key: 'b', label: 'über' }, { key: 'c', label: 'mit' }], correctKey: 'a', explanationDe: '„jemandem für etwas dankbar sein“.', explanationAr: 'ممتن لشيء ما: dankbar für.' },
          { number: 30, options: [{ key: 'a', label: 'eine' }, { key: 'b', label: 'einen' }, { key: 'c', label: 'einem' }], correctKey: 'a', explanationDe: 'Akkusativ Femininum („die Antwort“): „für eine schnelle Antwort“.', explanationAr: 'مفعول به مؤنث: eine schnelle Antwort.' },
        ],
      },
      teil2: {
        instructionsDe:
          'Setzen Sie das passende Wort aus dem Wortkasten (a–o) in die Lücken 31 bis 40 ein. Fünf Wörter bleiben übrig.',
        title: 'Warum Lachen tatsächlich gesund hält',
        bodyWithGaps:
          'Dass gute Laune den Alltag angenehmer macht, weiß jeder aus eigener Erfahrung. Wissenschaftler der sogenannten Gelotologie haben jedoch nachgewiesen, dass herzhaftes Lachen auch messbare körperliche [31] besitzt. Beim Lachen werden mehr als hundert Muskeln im Gesicht und im Oberkörper gleichzeitig [32], während sich die Atmung kurzzeitig vertieft.\n\nDadurch gelangt mehr Sauerstoff in das Blut, und der Körper baut schädliche Stresshormone schneller [33]. Gleichzeitig schüttet das Gehirn Glückshormone aus, die das Schmerzempfinden [34] und die Stimmung nachhaltig heben. In einigen Kinderkliniken besuchen deshalb ausgebildete Klinikclowns regelmäßig die Stationen, um den jungen Patienten die Angst vor Untersuchungen zu [35].\n\nStudien deuten zudem darauf [36], dass regelmäßiges Lachen in Gemeinschaft die Abwehrkräfte stärkt und soziale Bindungen vertieft. Natürlich kann Humor eine notwendige medizinische Behandlung nicht [37], aber er leistet einen wichtigen [38] zur seelischen Stabilität. Experten raten daher, im hektischen Alltag bewusst Momente der Entspannung zu [39] und das Leben gelegentlich mit etwas mehr Leichtigkeit zu [40].',
        wordBox: [
          { key: 'a', word: 'Wirkungen' },
          { key: 'b', word: 'aktiviert' },
          { key: 'c', word: 'ab' },
          { key: 'd', word: 'lindern' },
          { key: 'e', word: 'nehmen' },
          { key: 'f', word: 'hin' },
          { key: 'g', word: 'ersetzen' },
          { key: 'h', word: 'Beitrag' },
          { key: 'i', word: 'schaffen' },
          { key: 'j', word: 'betrachten' },
          { key: 'k', word: 'auf' },
          { key: 'l', word: 'verbieten' },
          { key: 'm', word: 'Ursachen' },
          { key: 'n', word: 'verlieren' },
          { key: 'o', word: 'weg' },
        ],
        items: [
          { number: 31, correctKey: 'a', explanationDe: '„messbare körperliche Wirkungen besitzen“.', explanationAr: 'تأثيرات جسدية قابلة للقياس: Wirkungen.' },
          { number: 32, correctKey: 'b', explanationDe: '„Muskeln werden gleichzeitig aktiviert“.', explanationAr: 'يتم تنشيط العضلات: aktiviert.' },
          { number: 33, correctKey: 'c', explanationDe: 'Trennbares Verb: „Stresshormone abbauen → baut … ab“.', explanationAr: 'الفعل المنفصل abbauen (يخفض/يتخلص من).' },
          { number: 34, correctKey: 'd', explanationDe: 'Kollokation: „das Schmerzempfinden lindern“.', explanationAr: 'يخفف الشعور بالألم: lindern.' },
          { number: 35, correctKey: 'e', explanationDe: 'Feste Wendung: „jemandem die Angst nehmen“.', explanationAr: 'يزيل الخوف عن شخص ما: die Angst nehmen.' },
          { number: 36, correctKey: 'f', explanationDe: 'Trennbares Verb: „auf etwas hindeuten → deuten darauf hin“.', explanationAr: 'تشير الدراسات إلى: darauf hindeuten.' },
          { number: 37, correctKey: 'g', explanationDe: '„eine medizinische Behandlung nicht ersetzen“.', explanationAr: 'لا يمكنه تعويض العلاج الطبي: ersetzen.' },
          { number: 38, correctKey: 'h', explanationDe: 'Feste Wendung: „einen wichtigen Beitrag leisten“.', explanationAr: 'يقدم مساهمة مهمة: einen Beitrag leisten.' },
          { number: 39, correctKey: 'i', explanationDe: '„Momente der Entspannung schaffen“.', explanationAr: 'خلق لحظات للاسترخاء: Momente schaffen.' },
          { number: 40, correctKey: 'j', explanationDe: '„das Leben mit Leichtigkeit betrachten“.', explanationAr: 'النظر إلى الحياة بخفة وإيجابية: betrachten.' },
        ],
      },
    },
    hoerverstehen: {
      teil1: {
        title: 'Teil 1: Gesundheitsnachrichten (Aufgaben 41–45)',
        instructionsDe: 'Hören Sie die Meldungen und entscheiden Sie: richtig (+) oder falsch (-).',
        transcript: [
          { speaker: 'Sprecher', text: 'Guten Tag zu den Meldungen aus Gesundheit und Forschung. Laut einer aktuellen Auswertung gehen in Deutschland immer mehr Menschen regelmäßig zur kostenlosen Krebsvorsorge. Dennoch bleibt die Beteiligung bei Männern unter fünfzig Jahren weiterhin unterdurchschnittlich.' },
          { speaker: 'Sprecher', text: 'Das Bundesgesundheitsministerium informiert über die bundesweite Einführung des elektronischen Rezepts. Patientinnen und Patienten können ihre verschriebenen Medikamente jetzt direkt mit der Gesundheitskarte in jeder Apotheke abholen.' },
          { speaker: 'Sprecher', text: 'In mehreren deutschen Großstädten werden in diesem Sommer zusätzliche öffentliche Trinkwasserbrunnen aufgestellt, um Bürger bei Hitzeperioden kostenlos mit frischem Wasser zu versorgen.' },
          { speaker: 'Sprecher', text: 'Eine neue Studie aus Hamburg warnt vor stark gesüßten Energy-Drinks bei Jugendlichen. Ein generelles Verkaufsverbot ab sofort wurde vom Parlament jedoch abgelehnt.' },
          { speaker: 'Sprecher', text: 'Die Universitätsklinik Freiburg eröffnet heute ein modernes Trainingszentrum für Pflegekräfte aus dem Ausland, in dem medizinische Praxis und Fachsprache gemeinsam geübt werden.' },
        ],
        statements: [
          { number: 41, statement: 'Männer unter fünfzig nehmen die Vorsorgeuntersuchungen besonders häufig wahr.', correctKey: '-', explanationDe: 'Ihre Beteiligung bleibt weiterhin unterdurchschnittlich.', explanationAr: 'مشاركة الرجال دون الخمسين ما زالت دون المتوسط.' },
          { number: 42, statement: 'Das elektronische Rezept kann direkt mit der Gesundheitskarte in der Apotheke eingelöst werden.', correctKey: '+', explanationDe: 'Die Meldung bestätigt das Einlösen per Gesundheitskarte.', explanationAr: 'يمكن صرف الوصفة الإلكترونية مباشرة ببطاقة التأمين الصحي.' },
          { number: 43, statement: 'Die neuen öffentlichen Trinkwasserbrunnen in den Großstädten sind kostenlos nutzbar.', correctKey: '+', explanationDe: 'Sie versorgen Bürger bei Hitze kostenlos mit frischem Wasser.', explanationAr: 'نوافير مياه الشرب الجديدة مجانية للجميع.' },
          { number: 44, statement: 'Energy-Drinks dürfen ab sofort gesetzlich nicht mehr an Jugendliche verkauft werden.', correctKey: '-', explanationDe: 'Ein generelles Verkaufsverbot wurde vom Parlament abgelehnt.', explanationAr: 'رفض البرلمان فرض حظر فوري على بيعها.' },
          { number: 45, statement: 'Das neue Zentrum in Freiburg verbindet medizinische Praxis mit Fachsprachentraining.', correctKey: '+', explanationDe: 'Beide Bereiche werden dort gemeinsam geübt.', explanationAr: 'المركز الجديد يجمع بين الممارسة الطبية وتدريب اللغة المهنية.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Rundfunk-Interview zum Thema Stressbewältigung (Aufgaben 46–55)',
        instructionsDe: 'Hören Sie das Gespräch mit dem Sportmediziner Dr. Tobias Kramer (46–55: richtig + oder falsch -).',
        transcript: [
          { speaker: 'Moderatorin', text: 'Herr Dr. Kramer, viele Berufstätige klagen am Abend über totale Erschöpfung und haben keine Energie mehr für Sport. Was raten Sie?' },
          { speaker: 'Dr. Kramer', text: 'Genau das ist ein bekanntes Paradoxon! Wer geistig erschöpft ist, denkt oft, er bräuchte nur das Sofa. Dabei baut schon ein zügiger zwanzigminütiger Spaziergang an der frischen Luft Stresshormone deutlich schneller ab als stundenlanges Fernsehen.' },
          { speaker: 'Moderatorin', text: 'Muss man also gar keinen Marathon trainieren, um gesund zu bleiben?' },
          { speaker: 'Dr. Kramer', text: 'Auf keinen Fall! Entscheidend ist Regelmäßigkeit, nicht Höchstleistung. Drei Einheiten pro Woche mit moderatem Puls sind für Herz und Kreislauf weitaus gesünder als ein extremer Kraftakt einmal im Monat.' },
          { speaker: 'Moderatorin', text: 'Hilft Sport denn auch bei Einschlafproblemen?' },
          { speaker: 'Dr. Kramer', text: 'Ja, sehr deutlich – allerdings sollte man sehr intensives Training nicht unmittelbar vor dem Zubettgehen absolvieren, weil der Kreislauf dann noch zu stark aktiviert ist. Spätestens zwei Stunden vor dem Schlafen aufzuhören ist ideal.' },
          { speaker: 'Moderatorin', text: 'Wie überwindet man den inneren Schweinehund bei Regen oder Kälte?' },
          { speaker: 'Dr. Kramer', text: 'Feste Verabredungen mit Freunden oder einer kleinen Laufgruppe wirken Wunder. Wenn jemand auf einen wartet, sagt man viel seltener ab.' },
          { speaker: 'Moderatorin', text: 'Sollten ältere Einsteiger vor Trainingsbeginn zum Arzt gehen?' },
          { speaker: 'Dr. Kramer', text: 'Ab etwa vierzig Jahren oder nach einer längeren Pause empfehle ich unbedingt einen kurzen Sport-Check beim Hausarzt, den viele Kassen sogar bezuschussen.' },
        ],
        statements: [
          { number: 46, statement: 'Ein kurzer Spaziergang baut Stress wirksamer ab als passives Fernsehen.', correctKey: '+', explanationDe: 'Schon 20 Minuten zügiges Gehen bauen Stresshormone deutlich schneller ab.', explanationAr: 'المشي السريع لـ 20 دقيقة يخفف التوتر أسرع من مشاهدة التلفاز.' },
          { number: 47, statement: 'Laut Dr. Kramer lohnt sich Sport gesundheitlich erst ab sehr hoher Leistungsintensität.', correctKey: '-', explanationDe: 'Regelmäßigkeit bei moderatem Puls ist entscheidend, nicht Höchstleistung.', explanationAr: 'الانتظام بنبض معتدل أهم بكثير من المجهود الشاق.' },
          { number: 48, statement: 'Ein extrem anstrengendes Training einmal pro Monat reicht für ein starkes Herz aus.', correctKey: '-', explanationDe: 'Er nennt drei moderate Einheiten pro Woche als deutlich gesünder.', explanationAr: 'ثلاث حصص أسبوعية معتدلة أفضل من مجهود قاسٍ مرة شهرياً.' },
          { number: 49, statement: 'Regelmäßige Bewegung kann die Schlafqualität verbessern.', correctKey: '+', explanationDe: 'Dr. Kramer bestätigt dies eindeutig.', explanationAr: 'الحركة المنتظمة تساعد بوضوح على تحسين النوم.' },
          { number: 50, statement: 'Intensiver Sport direkt vor dem Schlafengehen fördert das sofortige Einschlafen.', correctKey: '-', explanationDe: 'Der Kreislauf ist dann noch zu aktiv; besser mindestens zwei Stunden vorher aufhören.', explanationAr: 'الرياضة القوية مباشرة قبل النوم تنشط الدورة الدموية وتؤخر النوم.' },
          { number: 51, statement: 'Verabredungen mit Trainingspartnern erhöhen die Motivation bei schlechtem Wetter.', correctKey: '+', explanationDe: 'Wenn jemand wartet, sagt man wesentlich seltener ab.', explanationAr: 'المواعدة مع أصدقاء للتمرين ترفع الالتزام حتى في الطقس السيئ.' },
          { number: 52, statement: 'Sportgruppen sind laut dem Experten nur für junge Menschen sinnvoll.', correctKey: '-', explanationDe: 'Das wird nirgends behauptet.', explanationAr: 'لم يقل الخبير ذلك إطلاقاً.' },
          { number: 53, statement: 'Ab vierzig Jahren empfiehlt Dr. Kramer vor dem Wiedereinstieg einen ärztlichen Check.', correctKey: '+', explanationDe: 'Er empfiehlt ab ca. 40 Jahren oder nach längerer Pause einen Sport-Check.', explanationAr: 'ينصح بفحص طبي قبل العودة للرياضة ابتداءً من سن الأربعين.' },
          { number: 54, statement: 'Krankenkassen beteiligen sich niemals an den Kosten eines Sport-Checks.', correctKey: '-', explanationDe: 'Viele Kassen bezuschussen diesen Check sogar.', explanationAr: 'العديد من صناديق التأمين تساهم في تكلفة الفحص.' },
          { number: 55, statement: 'Geistige Erschöpfung bedeutet nicht automatisch, dass der Körper gar keine Bewegung verträgt.', correctKey: '+', explanationDe: 'Genau das erklärt er zu Beginn als bekanntes Paradoxon.', explanationAr: 'الإرهاق الذهني لا يعني أن الجسم لا يستفيد من الحركة الخفيفة.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Fünf kurze Ansagen (Aufgaben 56–60)',
        instructionsDe: 'Hören Sie fünf Durchsagen und entscheiden Sie: richtig (+) oder falsch (-).',
        transcript: [
          { speaker: 'Ansage 56 (Praxis-AB)', text: 'Praxis Dr. Hoffmann. Unsere Praxis bleibt am Freitag wegen einer Fortbildung geschlossen. In dringenden Fällen wenden Sie sich bitte an unsere Vertretung, Praxis Dr. Seidel in der Gartenstraße 14.' },
          { speaker: 'Ansage 57 (Klinikum)', text: 'Wichtiger Hinweis für Besucher der Station 4: Bitte desinfizieren Sie vor dem Betreten der Zimmer Ihre Hände am Spender im Flur. Blumensträuße mit Blumenerde sind auf dieser Station nicht erlaubt.' },
          { speaker: 'Ansage 58 (Schwimmbad)', text: 'Liebe Badegäste, der Aqua-Fitness-Kurs beginnt heute fünfzehn Minuten später um 18:15 Uhr im großen Sportbecken. Die Umkleiden bleiben wie gewohnt bis 21 Uhr geöffnet.' },
          { speaker: 'Ansage 59 (Apotheke)', text: 'Guten Tag Frau Yilmaz, hier spricht die Linden-Apotheke. Ihr bestelltes Medikament ist leider erst morgen ab 11 Uhr lieferbar, nicht schon heute Nachmittag.' },
          { speaker: 'Ansage 60 (Gesundheitstag)', text: 'Liebe Gäste des Gesundheitstags, ab 14 Uhr können Sie im Erdgeschoss kostenlos Ihren Blutdruck messen lassen und individuelle Tipps unserer Ernährungsberater erhalten.' },
        ],
        statements: [
          { number: 56, statement: 'Am Freitag übernimmt eine andere Arztpraxis die Vertretung für Dr. Hoffmann.', correctKey: '+', explanationDe: 'Praxis Dr. Seidel in der Gartenstraße 14 übernimmt die Vertretung.', explanationAr: 'عيادة د. زايدل تتولى النيابة يوم الجمعة.' },
          { number: 57, statement: 'Besucher dürfen auf Station 4 beliebige Topfpflanzen mitbringen.', correctKey: '-', explanationDe: 'Blumen mit Blumenerde sind auf dieser Station nicht erlaubt.', explanationAr: 'النباتات ذات التربة غير مسموح بها في هذا القسم.' },
          { number: 58, statement: 'Der Aqua-Fitness-Kurs fällt heute komplett aus.', correctKey: '-', explanationDe: 'Er beginnt lediglich 15 Minuten später um 18:15 Uhr.', explanationAr: 'الحصة لم تُلغَ بل تبدأ متأخرة بـ 15 دقيقة فقط.' },
          { number: 59, statement: 'Frau Yilmaz kann ihr Medikament erst am nächsten Tag abholen.', correctKey: '+', explanationDe: 'Es ist erst morgen ab 11 Uhr lieferbar.', explanationAr: 'الدواء لن يكون جاهزاً إلا في اليوم التالي ابتداءً من الساعة 11.' },
          { number: 60, statement: 'Beim Gesundheitstag kostet die Blutdruckmessung fünf Euro.', correctKey: '-', explanationDe: 'Die Messung und Beratung sind kostenlos.', explanationAr: 'قياس ضغط الدم والاستشارة مجانيان.' },
        ],
      },
    },
    schreiben: {
      instructionsDe:
        'Wählen Sie Aufgabe A (Bitte um Informationen) ODER Aufgabe B (Beschwerde) und schreiben Sie mindestens 150 Wörter.',
      optionA: {
        id: 'A',
        kindLabel: 'Aufgabe A: Bitte um Informationen',
        adSource: 'Gesundheitsportal VitalPlus · Anzeige',
        adHeadline: 'Gesundheits- & Erholungswoche am Bodensee (Präventionsprogramm)',
        adBody:
          'Tanken Sie neue Kraft! Sieben Tage mit Rückenschule, geführten Wanderungen, gesunder Vollwertküche und individuellem Stress-Coaching – zertifiziert nach § 20 SGB V.',
        adBullets: [
          'Zuschuss durch gesetzliche Krankenkassen möglich',
          'Einzel- oder Doppelzimmer direkt am See',
          'Termine von Mai bis Oktober',
        ],
        instructionsDe:
          'Sie arbeiten viel am Computer und möchten im Herbst an dieser Gesundheitswoche teilnehmen. Schreiben Sie an den Veranstalter und fragen Sie nach wichtigen Details.',
        leitpunkte: [
          'Erklären Sie kurz, warum Sie sich für das Programm interessieren.',
          'Fragen Sie nach den genauen Gesamtkosten und dem Ablauf für den Krankenkassenzuschuss.',
          'Erkundigen Sie sich nach speziellen Verpflegungsmöglichkeiten (z. B. vegetarisch oder allergiefrei).',
          'Fragen Sie nach freien Terminen im September oder Oktober und den Stornierungsbedingungen.',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige über die siebentägige Gesundheits- und Erholungswoche am Bodensee gelesen. Da ich seit mehreren Jahren ganztägig am Computer arbeite und in letzter Zeit häufig unter Rücken- und Nackenverspannungen leide, klingt Ihr Programm aus Rückenschule, Wanderungen und Stress-Coaching genau passend für mich.\n\nBevor ich mich verbindlich anmelde, möchte ich mich gerne nach einigen organisatorischen Details erkundigen. Könnten Sie mir bitte mitteilen, wie hoch die Gesamtkosten für ein Einzelzimmer inklusive Halbpension sind? Da das Programm nach § 20 SGB V zertifiziert ist, interessiert mich außerdem, welche Bescheinigung ich nach Abschluss erhalte, um den Zuschuss bei meiner Krankenkasse zu beantragen.\n\nDarüber hinaus möchte ich fragen, ob Ihre Küche auch rein vegetarische und laktosefreie Mahlzeiten anbietet. Schließlich wäre ich Ihnen sehr dankbar für eine Übersicht der noch freien Termine im September und Oktober sowie für Informationen zu Ihren Stornierungsbedingungen im Krankheitsfall.\n\nVielen Dank im Voraus für Ihre freundliche Rückmeldung.\n\nMit freundlichen Grüßen\nLaila El-Mansouri',
        modelNotesDe: '172 Wörter · Klar gegliedert, höflicher B2-Stil, alle 4 Leitpunkte vollständig beantwortet.',
      },
      optionB: {
        id: 'B',
        kindLabel: 'Aufgabe B: Beschwerde',
        adSource: 'Fitness-Club ActiveLife · Werbeflyer',
        adHeadline: 'Premium-Mitgliedschaft: Sauna, moderne Geräte & persönliche Trainerbetreuung',
        adBody:
          'Trainieren Sie täglich von 6 bis 23 Uhr! Im Monatspreis von 69 € sind ein persönlicher Trainingsplan, modernste Cardiogeräte und unser großzügiger Saunabereich enthalten.',
        adBullets: [
          'Garantierter Einführungstermin in der ersten Woche',
          'Sauna täglich ab 10 Uhr geöffnet',
          'Jederzeit saubere Duschen und kostenlose Parkplätze',
        ],
        instructionsDe:
          'Sie sind seit zwei Monaten Mitglied, aber die Sauna ist dauerhaft defekt, mehrere Laufbänder sind außer Betrieb und Sie haben bis heute keinen Trainingsplan erhalten. Schreiben Sie eine formelle Beschwerde an die Clubleitung.',
        leitpunkte: [
          'Nennen Sie den Grund Ihrer Mitgliedschaft und was im Vertrag zugesichert wurde.',
          'Beschreiben Sie konkret die aktuellen Mängel im Studio.',
          'Berichten Sie, wie das Personal vor Ort auf Ihre bisherigen Hinweise reagiert hat.',
          'Fordern Sie eine Beitragsminderung oder ein Sonderkündigungsrecht mit klarer Frist.',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nvor zwei Monaten habe ich in Ihrem Studio eine Premium-Mitgliedschaft für 69 Euro monatlich abgeschlossen, da mir der großzügige Saunabereich sowie eine persönliche Trainerbetreuung besonders wichtig waren. Leider muss ich mich heute schriftlich bei Ihnen beschweren, weil wesentliche vertraglich zugesicherte Leistungen seit Wochen nicht erbracht werden.\n\nZunächst ist der gesamte Saunabereich bereits seit sechs Wochen wegen eines technischen Defekts gesperrt, ohne dass ein konkreter Reparaturtermin genannt wird. Zudem sind mehr als die Hälfte der Laufbänder dauerhaft außer Betrieb, sodass abends lange Wartezeiten entstehen. Darüber hinaus warte ich trotz zweimaliger Terminvereinbarung bis heute vergeblich auf meinen versprochenen individuellen Trainingsplan.\n\nObwohl ich die Mitarbeiter an der Rezeption bereits mehrfach freundlich auf diese Missstände hingewiesen habe, erhielt ich lediglich ausweichende Antworten und keine verbindliche Lösung.\n\nIch fordere Sie daher auf, die genannten Mängel innerhalb von vierzehn Tagen zu beheben und meinen Monatsbeitrag für den bisherigen Ausfall angemessen zu reduzieren. Sollte keine Besserung eintreten, sehe ich mich gezwungen, von meinem Sonderkündigungsrecht Gebrauch zu machen.\n\nMit freundlichen Grüßen\nTarek Bouzid',
        modelNotesDe: '185 Wörter · Präzise Beschwerde mit allen 4 Leitpunkten, sachlichem Ton und klarer 14-Tage-Frist.',
      },
    },
    sprechen: {
      warmup: {
        instructionsDe: 'Kurzes Kennenlernen vor Prüfungsbeginn (ca. 2 Minuten).',
        questions: ['Was machen Sie in Ihrer Freizeit, um sich vom Alltag zu erholen?', 'Achten Sie im Alltag auf gesunde Ernährung?'],
        sampleExchange: [
          { speaker: 'Kandidat A', text: 'Nach dem Deutschkurs gehe ich gerne dreißig Minuten im Park spazieren – das hilft mir enorm, den Kopf frei zu bekommen.' },
          { speaker: 'Kandidat B', text: 'Das mache ich ähnlich! Außerdem koche ich abends am liebsten selbst frisches Gemüse.' },
        ],
      },
      teil1: {
        instructionsDe: 'Wählen Sie 1 von 7 Erfahrungsthemen und sprechen Sie ca. 1,5 Minuten frei.',
        topics: [
          { index: 1, title: 'Eine Sportart oder Bewegungsform, die Ihnen gut tut', guidingQuestions: ['Wie oft betreiben Sie diese Sportart?', 'Warum gefällt sie Ihnen?', 'Welche Wirkung spüren Sie?'], sampleAnswerDe: 'Seit einem Jahr schwimme ich zweimal pro Woche morgens vor der Arbeit. Es schont die Gelenke, stärkt den Rücken und gibt mir den ganzen Tag über Energie.' },
          { index: 2, title: 'Eine Veränderung Ihrer Essgewohnheiten', guidingQuestions: ['Was haben Sie früher anders gemacht?', 'Warum haben Sie etwas geändert?', 'Wie schwer war die Umstellung?'], sampleAnswerDe: 'Früher habe ich oft mittags Fast Food gegessen. Seit ich mir abends kurz einen Salat oder Vollkornbrote vorbereite, fühle ich mich nachmittags viel konzentrierter.' },
          { index: 3, title: 'Ein besonderes Erlebnis bei einem Arzt- oder Krankenhausbesuch', guidingQuestions: ['Wann war das?', 'Was ist Ihnen besonders in Erinnerung geblieben?', 'Was war das Ergebnis?'], sampleAnswerDe: 'Bei einem Klinikbesuch war ich beeindruckt, wie ruhig und verständlich die Pflegekraft mir jeden Schritt der Untersuchung erklärt hat – das hat mir sofort alle Nervosität genommen.' },
          { index: 4, title: 'Wie Sie mit Prüfungsstress umgehen', guidingQuestions: ['Wann fühlen Sie sich gestresst?', 'Welche Strategie hilft Ihnen am besten?', 'Was raten Sie anderen?'], sampleAnswerDe: 'Vor wichtigen Prüfungen mache ich mir einen realistischen Tagesplan mit festen Pausen. Wenn ich abends rechtzeitig schlafe, kann ich am nächsten Tag deutlich klarer denken.' },
          { index: 5, title: 'Ein Artikel oder eine Sendung über Gesundheit', guidingQuestions: ['Worum ging es?', 'Welche Information war neu für Sie?', 'Haben Sie danach etwas geändert?'], sampleAnswerDe: 'Neulich habe ich eine Reportage über die Bedeutung von ausreichendem Wassertrinken gesehen. Seitdem steht bei mir beim Lernen immer eine Karaffe Wasser auf dem Tisch.' },
          { index: 6, title: 'Ein erholsamer Urlaub oder Ausflug in die Natur', guidingQuestions: ['Wohin ging der Ausflug?', 'Was haben Sie dort unternommen?', 'Warum war es so erholsam?'], sampleAnswerDe: 'Ein Wochenende in den Bergen ganz ohne ständigen Blick aufs Handy hat mir gezeigt, wie schnell man in der Natur neue Energie schöpft.' },
          { index: 7, title: 'Eine Tradition aus Ihrem Heimatland rund um Gesundheit & Wohlbefinden', guidingQuestions: ['Welche Tradition ist das?', 'Wann wird sie gepflegt?', 'Warum ist sie heute noch beliebt?'], sampleAnswerDe: 'In Marokko gehört der Besuch im traditionellen Hammam zur festen Körperpflege und Entspannung. Man reinigt nicht nur die Haut, sondern trifft sich auch in ruhiger Atmosphäre.' },
        ],
      },
      teil2: {
        instructionsDe: 'Diskutieren Sie den Text gemeinsam mit Ihrem Partner (ca. 5 Minuten).',
        articleTitle: 'Sollen Krankenkassen gesundes Verhalten mit Geldprämien belohnen?',
        articleBody:
          'Immer mehr Versicherungen bieten Bonusprogramme an: Wer regelmäßig ins Fitnessstudio geht, Nichtraucher ist und Vorsorgetermine wahrnimmt, erhält jährliche Geldprämien. Befürworter sehen darin einen wirksamen Anreiz zur Prävention. Kritiker befürchten hingegen, dass chronisch kranke Menschen benachteiligt werden und das Solidarprinzip im Gesundheitswesen leidet.',
        proArguments: [
          'Finanzielle Anreize motivieren viele Menschen, Vorsorgetermine wirklich wahrzunehmen.',
          'Weniger vermeidbare Zivilisationskrankheiten senken langfristig die Kosten für alle.',
          'Freiwillige Bonusprogramme belohnen Eigenverantwortung, ohne Behandlungen zu streichen.',
        ],
        contraArguments: [
          'Gesundheit hängt nicht nur vom eigenen Verhalten ab, sondern auch von Genen und Lebensumständen.',
          'Das Sammeln von Gesundheitsdaten durch Apps birgt erhebliche Datenschutzrisiken.',
          'Menschen mit geringerem Einkommen oder Schichtarbeit können Sportprogramme oft schlechter wahrnehmen.',
        ],
        redemittel: [
          { de: 'Im Mittelpunkt des Textes steht die Frage, ob Bonusprogramme im Gesundheitswesen fair sind.', ar: 'يركز النص على مدى عدالة برامج المكافآت في التأمين الصحي.' },
          { de: 'Meiner Ansicht nach sind Anreize für Vorsorge sinnvoll, solange niemand bestraft wird.', ar: 'في رأيي الحوافز للوقاية مفيدة طالما لا يُعاقب أحد.' },
          { de: 'Ich sehe das etwas kritischer, denn nicht jeder hat die gleichen Voraussetzungen.', ar: 'أرى ذلك بشكل أكثر نقدية، لأنه ليس للجميع نفس الظروف.' },
          { de: 'Ein wichtiger Punkt dabei ist der strenge Schutz sensibler Gesundheitsdaten.', ar: 'نقطة مهمة هنا هي الحماية الصارمة للبيانات الصحية الحساسة.' },
        ],
      },
      teil3: {
        instructionsDe: 'Planen Sie gemeinsam das folgende Projekt (ca. 5 Minuten).',
        taskTitle: 'Gesundheitstag für Kursteilnehmende organisieren',
        taskScenario:
          'Nach einer anstrengenden Lernphase möchten Sie mit Ihrer Kursgruppe einen gemeinsamen „Gesundheits- und Bewegungstag“ am Wochenende gestalten.',
        planningPoints: [
          'Ort auswählen (Park, See oder Sporthalle bei Regen)',
          'Bewegungsprogramm für verschiedene Fitnesslevel planen',
          'Gesundes gemeinsames Picknick aufteilen',
          'Startzeit, Treffpunkt und Einladung klären',
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: 'Wie wäre es, wenn wir unseren Gesundheitstag am Sonntag um 10 Uhr im Stadtpark starten? Zuerst könnten wir gemeinsam eine lockere Runde spazieren gehen oder leichtes Stretching machen.' },
          { speaker: 'Kandidat B', text: 'Gute Idee, da kann wirklich jeder mitmachen! Falls es regnet, könnten wir als Alternative die Sporthalle der Volkshochschule anfragen. Und für das Picknick bringe ich frisches Obst und Vollkornbrötchen mit.' },
          { speaker: 'Kandidat A', text: 'Super, ich kümmere mich um Wasser, Minztee und die Nachricht in unserer Kursgruppe!' },
        ],
      },
    },
  },

  /* ============================================================================
     B2 PRÜFUNG 3: UMWELT, KLIMA & NACHHALTIGES REISEN
     ============================================================================ */
  {
    id: 'telc-b2-official-3',
    examNumber: 3,
    label: 'B2 Prüfung 3',
    themeDe: 'Umwelt, Klima & nachhaltiges Reisen',
    themeAr: 'البيئة والمناخ والسفر المستدام',
    subtitleDe:
      'Offizielles telc Deutsch B2 Modell (S10/S30) · Alle 5 Subtests mit 300-Punkte-Bewertung',
    isFreeForGuests: false,
    leseverstehen: {
      teil1: {
        instructionsDe:
          'Ordnen Sie die zehn Überschriften (a–j) den fünf Texten (1–5) zu. Fünf Überschriften bleiben übrig.',
        headings: [
          { key: 'a', text: 'Nachtzüge erleben auf europäischen Strecken ein Comeback' },
          { key: 'b', text: 'Solaranlagen auf privaten Balkonen boomen weiter' },
          { key: 'c', text: 'Deutschland schließt alle Nationalparks für Wanderer' },
          { key: 'd', text: 'Städte entsiegeln Plätze zum Schutz vor Sommerhitze' },
          { key: 'e', text: 'Kreuzfahrtschiffe dürfen nur noch im Winter fahren' },
          { key: 'f', text: 'Mehrwegverpackungen setzen sich in der Gastronomie langsam durch' },
          { key: 'g', text: 'Fahrradschnellwege verkürzen den Arbeitsweg für Pendler' },
          { key: 'h', text: 'Trinkwasser wird in Nordeuropa ab sofort rationiert' },
          { key: 'i', text: 'Fluggesellschaften bieten kostenlose Inlandsflüge an' },
          { key: 'j', text: 'Plastikflaschen ohne Pfand werden wieder eingeführt' },
        ],
        items: [
          {
            number: 1,
            text: 'Wer abends in München oder Berlin in den Schlafwagen steigt und morgens ausgeruht in Wien, Zürich oder Paris erwacht, spart Zeit und CO₂. Mehrere europäische Bahngesellschaften investieren deshalb Milliarden in moderne Nachtzug-Verbindungen, die für viele Urlauber eine echte Alternative zum Kurzstreckenflug darstellen.',
            correctKey: 'a',
            explanationDe: 'Text 1 schildert die wachsende Beliebtheit moderner europäischer Nachtzüge.',
            explanationAr: 'النص 1 يوضح عودة القطارات الليلية بقوة في أوروبا.',
          },
          {
            number: 2,
            text: 'Auch Mieterinnen und Mieter ohne eigenes Hausdach können inzwischen eigenen Sonnenstrom erzeugen. Kompakte Steckersolargeräte lassen sich unkompliziert am Balkongeländer anbringen und decken einen merklichen Teil des Grundbedarfs für Kühlschrank und Router ab.',
            correctKey: 'b',
            explanationDe: 'Text 2 beschreibt die wachsende Nutzung von Balkonkraftwerken (Solaranlagen am Balkon).',
            explanationAr: 'النص 2 يتحدث عن انتشار الألواح الشمسية الصغيرة في الشرفات.',
          },
          {
            number: 3,
            text: 'Asphaltierte Innenstädte heizen sich im Hochsommer gefährlich stark auf und können Starkregen kaum aufnehmen. Immer mehr Kommunen entfernen daher graue Betonflächen, pflanzen schattenspendende Bäume und legen begrünte Versickerungsmulden an, um das Stadtklima spürbar abzukühlen.',
            correctKey: 'd',
            explanationDe: 'Text 3 handelt von der Entsiegelung städtischer Plätze gegen Hitze.',
            explanationAr: 'النص 3 يشرح إزالة الإسفلت وتشجير الساحات لمواجهة حرارة الصيف.',
          },
          {
            number: 4,
            text: 'Um den wachsenden Berg aus Einwegbechern und Styroporschalen zu verkleinern, müssen größere Restaurants und Cafés Speisen zum Mitnehmen auch in wiederverwendbaren Pfandbehältern anbieten. Zwar greifen noch nicht alle Gäste sofort zu, doch digitale Pfand-Apps steigern die Rückgabequote Monat für Monat.',
            correctKey: 'f',
            explanationDe: 'Text 4 beschreibt den allmählichen Erfolg von Mehrwegbehältern in der Gastronomie.',
            explanationAr: 'النص 4 يتحدث عن انتشار العبوات القابلة لإعادة الاستخدام في المطاعم.',
          },
          {
            number: 5,
            text: 'Breite, kreuzungsfreie Radtrassen verbinden inzwischen zahlreiche Vororte direkt mit den großen Innenstädten. Dank moderner E-Bikes legen viele Pendler Strecken von fünfzehn Kilometern problemlos ohne Stau zurück und sparen dabei sowohl Kraftstoff als auch Parkgebühren.',
            correctKey: 'g',
            explanationDe: 'Text 5 behandelt Fahrradschnellwege für Berufspendler.',
            explanationAr: 'النص 5 يبرز دور المسارات السريعة للدراجات في تقليص وقت التنقل للعمل.',
          },
        ],
      },
      teil2: {
        instructionsDe: 'Lesen Sie beide Artikel und wählen Sie die richtige Lösung (a, b oder c) für Aufgaben 6–10.',
        articles: [
          {
            id: 'art1',
            label: 'Artikel 1 (Aufgaben 6–8)',
            title: 'Übertourismus in Europa: Wie Reiseziele gegensteuern',
            paragraphs: [
              'Historische Altstädte wie Venedig, Dubrovnik oder Barcelona ächzen in den Sommermonaten unter Millionen von Tagesgästen. Während Geschäfte und Hotels von den Einnahmen profitieren, klagen Einheimische über überfüllte Gassen, steigende Mieten und schwindende Lebensqualität.',
              'Um das Gleichgewicht wiederherzustellen, testen viele Städte neue Steuerungsmodelle: Begrenzte Besucherkontingente für berühmte Sehenswürdigkeiten, höhere Gebühren für kurze Tagesbesuche ohne Übernachtung sowie gezielte Werbung für weniger bekannte Nachbarregionen sollen die Besucherströme besser verteilen.',
              'Reiseforscher betonen, dass auch Urlauber selbst einen großen Unterschied machen können. Wer außerhalb der Hauptsaison reist, länger an einem Ort bleibt und lokale Familienbetriebe statt anonymer Ketten unterstützt, erlebt die Region authentischer und entlastet Umwelt und Bevölkerung zugleich.',
            ],
          },
          {
            id: 'art2',
            label: 'Artikel 2 (Aufgaben 9–10)',
            title: 'Richtig heizen und lüften: Kleine Schritte mit großer Sparwirkung',
            paragraphs: [
              'Rund siebzig Prozent des gesamten Energieverbrauchs in deutschen Privathaushalten entfallen auf Heizung und Warmwasser. Schon eine Absenkung der Raumtemperatur um ein einziges Grad reduziert die jährlichen Heizkosten im Durchschnitt um etwa sechs Prozent, ohne dass der Wohnkomfort spürbar leidet.',
              'Ein häufiger Irrtum im Winter ist das dauerhaft gekippte Fenster: Dabei kühlen die Wände rund um den Rahmen stark aus, was nicht nur wertvolle Energie verschwendet, sondern auch Schimmelbildung begünstigt. Fachleute empfehlen stattdessen kurzes Stoßlüften mit weit geöffneten Fenstern für fünf Minuten.',
            ],
          },
        ],
        questions: [
          {
            number: 6,
            articleId: 'art1',
            prompt: 'Worunter leiden die Bewohner beliebter europäischer Altstädte laut Artikel 1 besonders?',
            options: [
              { key: 'a', label: 'Unter ausbleibenden Touristen im Sommer.' },
              { key: 'b', label: 'Unter Menschenmassen, höheren Mieten und sinkender Lebensqualität.' },
              { key: 'c', label: 'Unter dem Verbot von Hotels in historischen Zentren.' },
            ],
            correctKey: 'b',
            explanationDe: 'Absatz 1 nennt überfüllte Gassen, steigende Mieten und schwindende Lebensqualität.',
            explanationAr: 'الفقرة 1 تذكر الازدحام وارتفاع الإيجارات وتراجع جودة الحياة.',
          },
          {
            number: 7,
            articleId: 'art1',
            prompt: 'Welche Maßnahme nutzen Städte laut Artikel 1, um den Besucherandrang zu lenken?',
            options: [
              { key: 'a', label: 'Gebühren für Tagesgäste und die Bewerbung ruhigerer Nachbarregionen.' },
              { key: 'b', label: 'Die dauerhafte Schließung aller Museen im Juli und August.' },
              { key: 'c', label: 'Ein generelles Reiseverbot für ausländische Gäste.' },
            ],
            correctKey: 'a',
            explanationDe: 'Absatz 2 führt Kontingente, Gebühren für Tagesbesucher und Werbung für Nachbarregionen an.',
            explanationAr: 'الفقرة 2 تذكر رسوم الزوار ليوم واحد والترويج للمناطق المجاورة.',
          },
          {
            number: 8,
            articleId: 'art1',
            prompt: 'Wie können Reisende selbst zu einem verträglicheren Tourismus beitragen?',
            options: [
              { key: 'a', label: 'Indem sie möglichst viele Städte an einem einzigen Wochenende besuchen.' },
              { key: 'b', label: 'Indem sie in der Nebensaison reisen, länger bleiben und lokale Betriebe unterstützen.' },
              { key: 'c', label: 'Indem sie ausschließlich große internationale Hotelketten buchen.' },
            ],
            correctKey: 'b',
            explanationDe: 'Absatz 3 empfiehlt Reisen außerhalb der Hauptsaison, längere Aufenthalte und lokale Familienbetriebe.',
            explanationAr: 'الفقرة 3 توصي بالسفر خارج الذروة والبقاء لفترة أطول ودعم المشاريع المحلية.',
          },
          {
            number: 9,
            articleId: 'art2',
            prompt: 'Welchen Effekt hat es, die Raumtemperatur im Winter um ein Grad zu senken?',
            options: [
              { key: 'a', label: 'Die Heizkosten sinken im Schnitt um rund sechs Prozent.' },
              { key: 'b', label: 'Die Wasserrechnung halbiert sich.' },
              { key: 'c', label: 'Die Heizung schaltet sich automatisch komplett ab.' },
            ],
            correctKey: 'a',
            explanationDe: 'Artikel 2 nennt durchschnittlich etwa sechs Prozent Ersparnis pro Grad.',
            explanationAr: 'خفض الحرارة بدرجة واحدة يوفر حوالي 6% من تكلفة التدفئة.',
          },
          {
            number: 10,
            articleId: 'art2',
            prompt: 'Warum raten Experten im Winter von dauerhaft gekippten Fenstern ab?',
            options: [
              { key: 'a', label: 'Weil die Wände auskühlen, Energie verloren geht und Schimmel entstehen kann.' },
              { key: 'b', label: 'Weil sonst kein frischer Sauerstoff in das Zimmer gelangt.' },
              { key: 'c', label: 'Weil gekippte Fenster gesetzlich verboten sind.' },
            ],
            correctKey: 'a',
            explanationDe: 'Dauerhaftes Kippen kühlt Wände aus, verschwendet Energie und fördert Schimmel; besser ist kurzes Stoßlüften.',
            explanationAr: 'إبقاء النافذة مائلة يبرد الجدران ويهدر الطاقة ويشجع ظهور العفن.',
          },
        ],
      },
      teil3: {
        instructionsDe: 'Ordnen Sie die Situationen (11–20) den Anzeigen (a–l) zu. Bei 1–2 Aufgaben passt keine Anzeige → „x (keine Lösung)“.',
        ads: [
          { key: 'a', title: 'Energieberatung Verbraucherzentrale', body: 'Unabhängige Prüfung Ihrer Heizkostenabrechnung und Tipps für Balkon-Solaranlagen. Basisberatung dank Bundesförderung nur 30 €.' },
          { key: 'b', title: 'Fahrradverleih & E-Bike-Touren Rhein-Mosel', body: 'Tages- und Wochenverleih moderner Trekking- und E-Bikes inkl. Helm, Schloss und Gepäcktransport zum nächsten Hotel.' },
          { key: 'c', title: 'Carsharing „StadtMobil“', body: 'Über 200 Elektro- und Hybridfahrzeuge an festen Stationen. Abrechnung nach Stunden und Kilometern – ideal für gelegentliche Ausflüge.' },
          { key: 'd', title: 'Repair-Café Nordstadt', body: 'Jeden ersten Samstag im Monat (14–17 Uhr) helfen Ehrenamtliche kostenlos bei der Reparatur von Kleingeräten, Textilien und Fahrrädern.' },
          { key: 'e', title: 'Nachtzug-Reisebüro „GleisWelt“', body: 'Persönliche Buchung europäischer Schlaf- und Liegewagen nach Wien, Mailand, Paris und Amsterdam inkl. Sitzplatz- und Fahrradreservierung.' },
          { key: 'f', title: 'Öko-Bauernhof „Wiesenglück“ – Familienurlaub', body: 'Ferienwohnungen auf dem Bio-Hof im Allgäu. Kinder dürfen beim Füttern helfen; Anreise per Bahn möglich, Abholung vom Bahnhof kostenlos.' },
          { key: 'g', title: 'Mitfahr-Plattform „GemeinsamFahren“', body: 'Teilen Sie freie Plätze im Auto auf Langstrecken innerhalb Deutschlands und sparen Sie Spritkosten. Verifizierte Nutzerprofile.' },
          { key: 'h', title: 'Naturschutzbund: Freiwillige Helfer gesucht', body: 'Wochenend-Aktionen zur Baumpflanzung und Bachreinigung rund um die Region. Verpflegung und Werkzeug werden gestellt.' },
          { key: 'i', title: 'Second-Hand-Kaufhaus „WiederWert“', body: 'Gut erhaltene Möbel, Kleidung und Haushaltswaren zu fairen Preisen. Kostenlose Abholung gebrauchter Möbel nach Terminabsprache.' },
          { key: 'j', title: 'Deutschland-Ticket Infopunkt (ÖPNV)', body: 'Alle Informationen zum bundesweiten Nahverkehrs-Abo für Busse, Straßenbahnen und Regionalzüge. Sofortige Einrichtung auf dem Smartphone.' },
          { key: 'k', title: 'Solar-Fachbetrieb SonnenKraft GmbH', body: 'Planung und Montage kompletter Photovoltaik-Dachanlagen inkl. Batteriespeicher für Einfamilienhäuser. Kostenloses Vor-Ort-Angebot.' },
          { key: 'l', title: 'Kanu- und Zeltwochenende an der Lahn', body: 'Geführte zweitägige Paddeltour für Gruppen ab 4 Personen inklusive Zeltplatzgebühr und Schwimmwesten.' },
        ],
        situations: [
          { number: 11, text: 'Familie Amrani besitzt kein Auto und sucht einen Bio-Bauernhof-Urlaub, bei dem man vom Bahnhof abgeholt wird.', correctKey: 'f', explanationDe: 'Anzeige f bietet Bio-Hof-Ferienwohnungen mit kostenloser Bahnhofs-Abholung.', explanationAr: 'الإعلان f يوفر عطلة عائلية في مزرعة عضوية مع توصيل مجاني من المحطة.' },
          { number: 12, text: 'Herr Krause möchte sein kaputtes Radio nicht wegwerfen, sondern am Samstag kostenlos mit Hilfe reparieren.', correctKey: 'd', explanationDe: 'Anzeige d (Repair-Café) bietet kostenlose Hilfe bei der Reparatur von Kleingeräten.', explanationAr: 'الإعلان d (مقهى الإصلاح) يساعد مجاناً في إصلاح الأجهزة الصغيرة.' },
          { number: 13, text: 'Sofia hat kein eigenes Auto, braucht aber am Wochenende für fünf Stunden ein Elektroauto für einen Möbeltransport.', correctKey: 'c', explanationDe: 'Anzeige c (Carsharing) vermietet Elektrofahrzeuge stundenweise.', explanationAr: 'الإعلان c يتيح استئجار سيارة كهربائية بالساعة.' },
          { number: 14, text: 'Jamil möchte im Sommer mit dem Nachtzug samt Fahrrad von Deutschland nach Mailand reisen.', correctKey: 'e', explanationDe: 'Anzeige e bucht Nachtzüge nach Mailand inkl. Fahrradreservierung.', explanationAr: 'الإعلان e يحجز القطارات الليلية إلى ميلانو مع حجز للدراجة.' },
          { number: 15, text: 'Frau Lindemann sucht eine kostenlose Kreuzfahrt durch die Karibik für zwei Wochen.', correctKey: 'x', explanationDe: 'Keine Anzeige bietet eine Karibik-Kreuzfahrt. Lösung: x.', explanationAr: 'لا يوجد إعلان لرحلة بحرية في الكاريبي؛ الحل هو x.' },
          { number: 16, text: 'Bilal hat ein Einfamilienhaus gekauft und möchte ein kostenloses Angebot für eine große Photovoltaikanlage auf dem Dach.', correctKey: 'k', explanationDe: 'Anzeige k plant Dach-Photovoltaikanlagen für Einfamilienhäuser mit kostenlosem Vor-Ort-Angebot.', explanationAr: 'الإعلان k يقدم عرضاً مجانياً لتركيب الطاقة الشمسية على سطح المنزل.' },
          { number: 17, text: 'Nora möchte sich am Wochenende ehrenamtlich beim Bäumepflanzen für den regionalen Naturschutz engagieren.', correctKey: 'h', explanationDe: 'Anzeige h sucht freiwillige Helfer für Baumpflanzaktionen am Wochenende.', explanationAr: 'الإعلان h يبحث عن متطوعين لغرس الأشجار في عطلة نهاية الأسبوع.' },
          { number: 18, text: 'Paul zieht um und möchte sein gut erhaltenes altes Sofa kostenlos abholen lassen, damit es weiterverwendet wird.', correctKey: 'i', explanationDe: 'Anzeige i (Second-Hand-Kaufhaus) holt gebrauchte Möbel kostenlos ab.', explanationAr: 'الإعلان i يجمع الأثاث المستعمل الجيد مجاناً.' },
          { number: 19, text: 'Frau Demir findet ihre Heizkostenabrechnung zu hoch und sucht eine günstige, unabhängige Energieberatung.', correctKey: 'a', explanationDe: 'Anzeige a bietet unabhängige Prüfung der Heizkostenabrechnung für 30 €.', explanationAr: 'الإعلان a يقدم استشارة طاقية مستقلة لفحص فاتورة التدفئة.' },
          { number: 20, text: 'Jonas sucht ein Flugticket erster Klasse nach Tokio mit kostenlosem Chauffeurservice.', correctKey: 'x', explanationDe: 'Keine der Anzeigen bietet Flugtickets nach Tokio an. Lösung: x.', explanationAr: 'لا يوجد إعلان لتذاكر طيران إلى طوكيو؛ الحل هو x.' },
        ],
      },
    },
    sprachbausteine: {
      teil1: {
        instructionsDe: 'Wählen Sie für jede Lücke (21–30) die korrekte Lösung (a, b oder c).',
        title: 'Anfrage zu einer geführten E-Bike-Reise',
        salutation: 'Sehr geehrtes Team von Rhein-Mosel-Touren,',
        bodyWithGaps:
          'meine Freunde und ich planen für den kommenden August einen einwöchigen Aktivurlaub, [21] wir bewusst auf das Auto verzichten möchten. Auf Ihrer Internetseite sind wir auf die fünftägige E-Bike-Tour entlang der Mosel aufmerksam geworden, [22] uns sofort sehr angesprochen hat.\n\nDa zwei Personen unserer Gruppe bisher nur wenig Erfahrung [23] Elektrofahrrädern haben, würden wir gerne wissen, [24] die täglichen Etappen von rund fünfzig Kilometern auch für geübte Einsteiger gut zu schaffen sind. Außerdem interessiert uns, ob der Gepäcktransport zwischen den einzelnen Hotels bereits im genannten Gesamtpreis [25] ist.\n\nWir planen, mit der Regionalbahn [26] Koblenz anzureisen. Deshalb wäre es äußerst hilfreich zu erfahren, wie weit Ihre Verleihstation [27] Hauptbahnhof entfernt liegt. [28] es während der Tour stark regnen sollte: Besteht die Möglichkeit, einzelne Abschnitte unkompliziert mit dem Zug zurückzulegen?\n\nBitte teilen Sie uns zudem mit, bis [29] wir verbindlich buchen müssen, damit noch vier Fahrräder in passenden Rahmengrößen reserviert werden können. Wir freuen uns [30] Ihre baldige Antwort.',
        closing: 'Mit freundlichen Grüßen\nRami Al-Khatib',
        items: [
          { number: 21, options: [{ key: 'a', label: 'bei dem' }, { key: 'b', label: 'auf den' }, { key: 'c', label: 'mit der' }], correctKey: 'a', explanationDe: 'Relativsatz zu „Aktivurlaub“ (Maskulinum): „bei dem wir verzichten“.', explanationAr: 'ضمير الوصل مع حرف الجر bei للمذكر: bei dem.' },
          { number: 22, options: [{ key: 'a', label: 'der' }, { key: 'b', label: 'die' }, { key: 'c', label: 'das' }], correctKey: 'b', explanationDe: 'Bezieht sich auf „die E-Bike-Tour“ (Femininum Nominativ): „die uns angesprochen hat“.', explanationAr: 'يعود على الكلمة المؤنثة die Tour: die.' },
          { number: 23, options: [{ key: 'a', label: 'mit' }, { key: 'b', label: 'über' }, { key: 'c', label: 'an' }], correctKey: 'a', explanationDe: '„Erfahrung mit etwas haben“.', explanationAr: 'خبرة في استخدام شيء: Erfahrung mit.' },
          { number: 24, options: [{ key: 'a', label: 'dass' }, { key: 'b', label: 'ob' }, { key: 'c', label: 'weil' }], correctKey: 'b', explanationDe: 'Indirekte Ja/Nein-Frage nach „wissen“ → „ob“.', explanationAr: 'السؤال غير المباشر يتطلب الأداة ob.' },
          { number: 25, options: [{ key: 'a', label: 'enthalten' }, { key: 'b', label: 'erhalten' }, { key: 'c', label: 'behalten' }], correctKey: 'a', explanationDe: '„im Gesamtpreis enthalten sein“ (= inbegriffen).', explanationAr: 'مشمول في السعر: im Preis enthalten.' },
          { number: 26, options: [{ key: 'a', label: 'nach' }, { key: 'b', label: 'zu' }, { key: 'c', label: 'bei' }], correctKey: 'a', explanationDe: 'Richtung zu einer Stadt ohne Artikel: „nach Koblenz“.', explanationAr: 'إلى مدينة بدون أداة تعريف: nach Koblenz.' },
          { number: 27, options: [{ key: 'a', label: 'aus dem' }, { key: 'b', label: 'vom' }, { key: 'c', label: 'zum' }], correctKey: 'b', explanationDe: '„von (+ Dativ) entfernt liegen → vom Hauptbahnhof“.', explanationAr: 'يبعد عن المحطة: vom Hauptbahnhof entfernt.' },
          { number: 28, options: [{ key: 'a', label: 'Falls' }, { key: 'b', label: 'Trotzdem' }, { key: 'c', label: 'Deshalb' }], correctKey: 'a', explanationDe: 'Konditionalsatz für einen möglichen Fall: „Falls es regnen sollte“.', explanationAr: 'أداة الشرط في حال حدوث أمر: Falls.' },
          { number: 29, options: [{ key: 'a', label: 'wann' }, { key: 'b', label: 'wo' }, { key: 'c', label: 'wie' }], correctKey: 'a', explanationDe: 'Zeitpunkt: „bis wann wir buchen müssen“.', explanationAr: 'حتى متى: bis wann.' },
          { number: 30, options: [{ key: 'a', label: 'über' }, { key: 'b', label: 'auf' }, { key: 'c', label: 'für' }], correctKey: 'b', explanationDe: 'Zukünftige Freude: „sich auf etwas freuen“.', explanationAr: 'الفرح بانتظار شيء مستقبلي: sich freuen auf.' },
        ],
      },
      teil2: {
        instructionsDe: 'Wählen Sie das passende Wort aus dem Wortkasten (a–o) für jede Lücke (31–40). Fünf Wörter bleiben übrig.',
        title: 'Stadtwälder als grüne Klimaanlagen',
        bodyWithGaps:
          'Wenn die Temperaturen in den Sommermonaten über dreißig Grad klettern, verwandeln sich dicht bebaute Stadtviertel schnell in unangenehme Wärmeinseln. Parks und städtische Bäume [31] in solchen Phasen weit mehr als nur einen hübschen Anblick: Durch die Verdunstung von Wasser über ihre Blätter kühlen sie die umliegende Luft um mehrere Grad [32].\n\nGleichzeitig filtern große Baumkronen Feinstaub aus der Luft und [33] einen wichtigen Lebensraum für Vögel und Insekten. Allerdings leiden viele Stadtbäume selbst unter anhaltender Trockenheit und verengtem Wurzelraum unter dem Asphalt. Deshalb testen mehrere Großstädte inzwischen neue Baumarten aus Südeuropa, die besser an längere Dürreperioden [34] sind.\n\nAuch Bürgerinnen und Bürger können einen konkreten Beitrag [35], etwa durch Gießpatenschaften für junge Straßenbäume vor der eigenen Haustür. Stadtplaner betonen, dass jeder neu gepflanzte Baum eine Investition darstellt, deren voller Nutzen sich erst über Jahrzehnte [36]. Wer heute vorausschauend handelt, [37] die Lebensqualität ganzer Generationen. Denn grüne Innenstädte fördern nicht nur die körperliche Gesundheit, sondern [38] auch zu mehr Ruhe und Erholung im hektischen Alltag bei. Umweltverbände fordern daher, den Baumschutz bei Bauprojekten künftig noch strenger zu [39] und verlorene Grünflächen konsequent zu [40].',
        wordBox: [
          { key: 'a', word: 'bieten' },
          { key: 'b', word: 'ab' },
          { key: 'c', word: 'bilden' },
          { key: 'd', word: 'angepasst' },
          { key: 'e', word: 'leisten' },
          { key: 'f', word: 'entfaltet' },
          { key: 'g', word: 'sichert' },
          { key: 'h', word: 'tragen' },
          { key: 'i', word: 'berücksichtigen' },
          { key: 'j', word: 'ersetzen' },
          { key: 'k', word: 'an' },
          { key: 'l', word: 'zerstört' },
          { key: 'm', word: 'vermeiden' },
          { key: 'n', word: 'vergessen' },
          { key: 'o', word: 'weg' },
        ],
        items: [
          { number: 31, correctKey: 'a', explanationDe: '„mehr als nur einen hübschen Anblick bieten“.', explanationAr: 'تقدم أكثر من مجرد منظر جميل: bieten.' },
          { number: 32, correctKey: 'b', explanationDe: 'Trennbares Verb: „abkühlen → kühlen … ab“.', explanationAr: 'الفعل المنفصل abkühlen (يبرد).' },
          { number: 33, correctKey: 'c', explanationDe: '„einen wichtigen Lebensraum bilden“.', explanationAr: 'تشكل موطناً مهماً: bilden.' },
          { number: 34, correctKey: 'd', explanationDe: '„an Dürreperioden angepasst sein“.', explanationAr: 'متكيفة مع فترات الجفاف: angepasst.' },
          { number: 35, correctKey: 'e', explanationDe: '„einen Beitrag leisten“.', explanationAr: 'يقدم مساهمة: leisten.' },
          { number: 36, correctKey: 'f', explanationDe: '„deren voller Nutzen sich entfaltet“.', explanationAr: 'تتجلى فائدتها الكاملة: entfaltet.' },
          { number: 37, correctKey: 'g', explanationDe: '„die Lebensqualität sichern → sichert“.', explanationAr: 'يضمن جودة الحياة: sichert.' },
          { number: 38, correctKey: 'h', explanationDe: 'Trennbares Verb: „zu etwas beitragen → tragen … bei“.', explanationAr: 'تساهم في الهدوء والاسترخاء: beitragen.' },
          { number: 39, correctKey: 'i', explanationDe: '„den Baumschutz strenger berücksichtigen“.', explanationAr: 'مراعاة حماية الأشجار: berücksichtigen.' },
          { number: 40, correctKey: 'j', explanationDe: '„verlorene Grünflächen ersetzen“.', explanationAr: 'تعويض المساحات الخضراء المفقودة: ersetzen.' },
        ],
      },
    },
    hoerverstehen: {
      teil1: {
        title: 'Teil 1: Umwelt- & Verkehrsnachrichten (Aufgaben 41–45)',
        instructionsDe: 'Entscheiden Sie beim Hören: richtig (+) oder falsch (-).',
        transcript: [
          { speaker: 'Sprecherin', text: 'Die Nachrichten. Der Anteil erneuerbarer Energien an der deutschen Stromerzeugung lag im vergangenen Halbjahr erstmals bei knapp sechzig Prozent. Besonders Windkraft und Photovoltaik legten deutlich zu.' },
          { speaker: 'Sprecherin', text: 'Immer mehr Pendler nutzen das Deutschland-Ticket. Verkehrsverbünde fordern nun zusätzliche Mittel, um Regionalzüge auf besonders vollen Strecken häufiger fahren zu lassen.' },
          { speaker: 'Sprecherin', text: 'Die Stadt Köln weitet ihr Verleihsystem für Lastenräder aus. In zehn weiteren Stadtteilen können Bewohner künftig kostenlos elektrische Lastenräder für einen Tag ausleihen.' },
          { speaker: 'Sprecherin', text: 'Umweltverbände warnen vor anhaltender Trockenheit in den Wäldern Brandenburgs. Grillen und offenes Feuer bleiben in Waldnähe bis auf Weiteres streng untersagt.' },
          { speaker: 'Sprecherin', text: 'Der Verkauf von gebrauchten Smartphones mit Garantie ist laut einer Marktstudie im letzten Jahr um fast ein Drittel gewachsen.' },
        ],
        statements: [
          { number: 41, statement: 'Erneuerbare Energien deckten im letzten Halbjahr fast sechzig Prozent des Stroms.', correctKey: '+', explanationDe: 'Der Anteil lag erstmals bei knapp sechzig Prozent.', explanationAr: 'بلغت حصة الطاقات المتجددة قرابة 60%.' },
          { number: 42, statement: 'Die Regionalzüge auf Pendlerstrecken fahren bereits leer, sodass Linien gestrichen werden.', correctKey: '-', explanationDe: 'Die Strecken sind besonders voll, weshalb häufigere Fahrten gefordert werden.', explanationAr: 'القطارات مزدحمة وتتم المطالبة بزيادة رحلاتها.' },
          { number: 43, statement: 'In Köln können Bürger künftig in zusätzlichen Vierteln kostenlos E-Lastenräder leihen.', correctKey: '+', explanationDe: 'In zehn weiteren Stadtteilen ist die Tagesausleihe kostenlos.', explanationAr: 'يمكن استعارة دراجات الشحن الكهربائية مجاناً ليوم واحد.' },
          { number: 44, statement: 'In den Wäldern Brandenburgs ist Grillen derzeit wieder erlaubt.', correctKey: '-', explanationDe: 'Grillen und offenes Feuer bleiben streng untersagt.', explanationAr: 'الشواء وإشعال النار ممنوعان بشدة بسبب الجفاف.' },
          { number: 45, statement: 'Gebrauchte Smartphones mit Garantie werden immer seltener gekauft.', correctKey: '-', explanationDe: 'Der Verkauf ist um fast ein Drittel gewachsen.', explanationAr: 'ارتفعت مبيعات الهواتف المستعملة بضمان بنحو الثلث.' },
        ],
      },
      teil2: {
        title: 'Teil 2: Rundfunk-Interview über nachhaltiges Reisen (Aufgaben 46–55)',
        instructionsDe: 'Hören Sie das Interview mit der Reisejournalistin Katja Blum (46–55: richtig + oder falsch -).',
        transcript: [
          { speaker: 'Moderator', text: 'Frau Blum, Sie reisen seit Jahren fast ausschließlich mit Zug, Bus und Fahrrad durch Europa. Ist das nicht viel zu teuer und kompliziert?' },
          { speaker: 'Katja Blum', text: 'Wenn man spontan einen Tag vor Abreise bucht, können Zugtickets tatsächlich teuer sein. Wer aber frühzeitig plant und Sparpreise nutzt, reist oft günstiger als mit dem Flugzeug – und spart sich die langen Kontrollen am Flughafen.' },
          { speaker: 'Moderator', text: 'Welches Ziel hat Sie per Zug besonders überrascht?' },
          { speaker: 'Katja Blum', text: 'Ganz klar Slowenien! Von München aus fährt man direkt durch die Alpen bis nach Ljubljana. Die Landschaft am Fenster ist schon Teil des Urlaubs.' },
          { speaker: 'Moderator', text: 'Muss man beim nachhaltigen Reisen auf jeden Komfort verzichten?' },
          { speaker: 'Katja Blum', text: 'Überhaupt nicht! Nachhaltig bedeutet nicht Verzicht, sondern bewusstes Genießen: kleinere Hotels mit regionaler Küche, weniger Hektik und mehr echte Begegnungen mit Einheimischen.' },
          { speaker: 'Moderator', text: 'Wie packen Sie für eine zweiwöchige Zugreise?' },
          { speaker: 'Katja Blum', text: 'Mein wichtigster Tipp: ein leichter Rucksack statt riesigem Koffer. Beim Umsteigen ist man viel entspannter, und eine wiederbefüllbare Trinkflasche spart unterwegs dutzende Plastikflaschen.' },
          { speaker: 'Moderator', text: 'Fliegen Sie selbst gar nicht mehr?' },
          { speaker: 'Katja Blum', text: 'Für Strecken unter tausend Kilometern nehme ich konsequent die Bahn. Wenn ich einmal alle paar Jahre meine Schwester in Kanada besuche, bleibe ich dafür mindestens vier Wochen, damit sich die weite Reise wirklich lohnt.' },
        ],
        statements: [
          { number: 46, statement: 'Spontane Zugbuchungen kurz vor Abfahrt sind laut Katja Blum oft teuer.', correctKey: '+', explanationDe: 'Sie sagt ausdrücklich, dass spontane Buchungen einen Tag vorher teuer sein können.', explanationAr: 'الحجز المفاجئ قبل السفر بيوم قد يكون مكلفاً.' },
          { number: 47, statement: 'Frühbucher können mit dem Zug oft günstiger reisen als mit dem Flugzeug.', correctKey: '+', explanationDe: 'Mit frühzeitigen Sparpreisen reist man oft günstiger als per Flug.', explanationAr: 'الحجز المبكر بأسعار التوفير غالباً أرخص من الطيران.' },
          { number: 48, statement: 'Von München nach Ljubljana gibt es keine direkte Zugverbindung.', correctKey: '-', explanationDe: 'Man fährt direkt durch die Alpen bis nach Ljubljana.', explanationAr: 'توجد رحلة قطار مباشرة من ميونخ إلى ليوبليانا.' },
          { number: 49, statement: 'Nachhaltiges Reisen bedeutet für Katja Blum den Verzicht auf gutes Essen.', correctKey: '-', explanationDe: 'Sie betont bewusstes Genießen und regionale Küche statt Verzicht.', explanationAr: 'تؤكد أن السفر المستدام يعني الاستمتاع بالمطبخ المحلي وليس الحرمان.' },
          { number: 50, statement: 'Sie empfiehlt für Zugreisen eher leichtes Gepäck wie einen Rucksack.', correctKey: '+', explanationDe: 'Ein leichter Rucksack macht das Umsteigen entspannter.', explanationAr: 'تنصح بحقيبة ظهر خفيفة لتسهيل تبديل القطارات.' },
          { number: 51, statement: 'Eine eigene Trinkflasche hilft unterwegs, Plastikmüll zu vermeiden.', correctKey: '+', explanationDe: 'Eine wiederbefüllbare Flasche spart dutzende Plastikflaschen.', explanationAr: 'قنينة الماء القابلة لإعادة التعبئة توفر عشرات القنينات البلاستيكية.' },
          { number: 52, statement: 'Bei Entfernungen unter tausend Kilometern wählt Katja Blum immer die Bahn.', correctKey: '+', explanationDe: 'Sie sagt ausdrücklich: „Für Strecken unter tausend Kilometern nehme ich konsequent die Bahn.“', explanationAr: 'تختار القطار دائماً للمسافات الأقل من ألف كيلومتر.' },
          { number: 53, statement: 'Ihre Schwester lebt in Frankreich.', correctKey: '-', explanationDe: 'Ihre Schwester lebt in Kanada.', explanationAr: 'أختها تعيش في كندا وليس فرنسا.' },
          { number: 54, statement: 'Wenn sie nach Kanada fliegt, bleibt sie dort nur für ein kurzes Wochenende.', correctKey: '-', explanationDe: 'Sie bleibt mindestens vier Wochen.', explanationAr: 'تبقى أربعة أسابيع على الأقل.' },
          { number: 55, statement: 'Laut Katja Blum beginnt das Urlaubserlebnis im Zug schon während der Fahrt.', correctKey: '+', explanationDe: '„Die Landschaft am Fenster ist schon Teil des Urlaubs.“', explanationAr: 'المناظر الطبيعية من نافذة القطار جزء من متعة العطلة.' },
        ],
      },
      teil3: {
        title: 'Teil 3: Fünf kurze Durchsagen (Aufgaben 56–60)',
        instructionsDe: 'Entscheiden Sie jeweils: richtig (+) oder falsch (-).',
        transcript: [
          { speaker: 'Ansage 56 (Bahnhof)', text: 'Achtung an Gleis 7: Der Regional-Express nach Freiburg hat wegen einer technischen Störung voraussichtlich zwanzig Minuten Verspätung. Der Fahrradwagen befindet sich heute am Zugende.' },
          { speaker: 'Ansage 57 (Fähre)', text: 'Liebe Fahrgäste auf dem Bodensee, wegen starken Windes fällt die letzte Rückfahrt um 19:30 Uhr aus. Bitte nutzen Sie die reguläre Fähre um 18:15 Uhr.' },
          { speaker: 'Ansage 58 (Hotel)', text: 'Guten Tag, hier spricht die Rezeption des Naturhotels Tannenhof. Ihr reserviertes E-Bike steht ab morgen früh 8:30 Uhr voll geladen in der Garage für Sie bereit.' },
          { speaker: 'Ansage 59 (Wertstoffhof)', text: 'Hinweis der Stadtreinigung: Alte Batterien, defekte Handys und Energiesparlampen dürfen nicht in den Hausmüll, sondern werden an unserem Wertstoffhof täglich bis 18 Uhr kostenlos angenommen.' },
          { speaker: 'Ansage 60 (Nationalpark)', text: 'Willkommen am Besucherzentrum! Die geführte Naturwanderung startet in fünf Minuten vor dem Eingang. Bitte bleiben Sie während der gesamten Tour auf den markierten Wegen.' },
        ],
        statements: [
          { number: 56, statement: 'Der Regional-Express nach Freiburg fährt heute pünktlich ab.', correctKey: '-', explanationDe: 'Er hat voraussichtlich zwanzig Minuten Verspätung.', explanationAr: 'القطار متأخر حوالي 20 دقيقة.' },
          { number: 57, statement: 'Die letzte Fähre um 19:30 Uhr wird wegen des Wetters gestrichen.', correctKey: '+', explanationDe: 'Wegen starken Windes fällt die 19:30-Uhr-Fähre aus.', explanationAr: 'ألغيت آخر عبارة بسبب الرياح القوية.' },
          { number: 58, statement: 'Das E-Bike muss vom Gast erst selbst aufgeladen werden.', correctKey: '-', explanationDe: 'Es steht bereits voll geladen bereit.', explanationAr: 'الدراجة الكهربائية مشحونة بالكامل وجاهزة.' },
          { number: 59, statement: 'Defekte Handys können am Wertstoffhof kostenlos abgegeben werden.', correctKey: '+', explanationDe: 'Sie werden dort täglich bis 18 Uhr kostenlos angenommen.', explanationAr: 'يتم استقبال الهواتف المعطلة مجاناً في مركز إعادة التدوير.' },
          { number: 60, statement: 'Die Teilnehmer der Wanderung sollen die markierten Wege nicht verlassen.', correctKey: '+', explanationDe: 'Sie werden ausdrücklich gebeten, auf den markierten Wegen zu bleiben.', explanationAr: 'يُطلب من المشاركين الالتزام بالمسارات المحددة.' },
        ],
      },
    },
    schreiben: {
      instructionsDe: 'Wählen Sie Aufgabe A (Bitte um Informationen) ODER Aufgabe B (Beschwerde) — mindestens 150 Wörter.',
      optionA: {
        id: 'A',
        kindLabel: 'Aufgabe A: Bitte um Informationen',
        adSource: 'Reise & Natur · Anzeige',
        adHeadline: 'Nachhaltiger Wanderurlaub in den Alpen – autofrei & regional',
        adBody:
          'Erleben Sie eine Woche unberührte Bergwelt! Drei geführte Tagestouren, Bio-Frühstück aus der Region, kostenloser Bahnhofstransfer und Gästekarte für alle örtlichen Busse.',
        adBullets: [
          'Geeignet für Einsteiger und geübte Wanderer',
          'Flexible Anreise mit der Bahn',
          'Kinderermäßigung bis 14 Jahre',
        ],
        instructionsDe:
          'Sie planen einen Sommerurlaub mit Ihrer Familie ohne Auto und interessieren sich für dieses Angebot. Schreiben Sie an den Veranstalter.',
        leitpunkte: [
          'Beschreiben Sie kurz, mit wem und wann Sie reisen möchten.',
          'Fragen Sie nach dem Schwierigkeitsgrad der geführten Wanderungen.',
          'Erkundigen Sie sich nach dem genauen Ablauf des Bahnhofstransfers und den Kosten inkl. Kinderermäßigung.',
          'Fragen Sie, ob Wanderausrüstung (z. B. Stöcke oder Rucksäcke) vor Ort ausgeliehen werden kann.',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige über den autofreien Wanderurlaub in den Alpen gelesen. Da meine Frau, unser zehnjähriger Sohn und ich im kommenden Juli eine umweltfreundliche Urlaubswoche in den Bergen verbringen möchten, passt Ihr Angebot hervorragend zu unseren Vorstellungen.\n\nBevor wir eine feste Buchung vornehmen, hätte ich jedoch noch einige Fragen. Da unser Sohn bisher nur kürzere Ausflüge gewöhnt ist, würde ich gerne wissen, wie lang und anspruchsvoll die drei geführten Tagestouren sind und ob es eine leichtere Gruppe für Familien gibt. Außerdem bitte ich Sie um ein konkretes Preisangebot für zwei Erwachsene und ein zehnjähriges Kind inklusive Bio-Frühstück.\n\nWeil wir bequem mit dem Zug anreisen möchten, interessiert uns zudem, wie früh wir unsere genaue Ankunftszeit für den kostenlosen Bahnhofstransfer mitteilen sollten. Abschließend möchte ich fragen, ob Wanderstöcke und Regenjacken gegen eine kleine Gebühr direkt im Hotel ausgeliehen werden können.\n\nFür Ihre freundliche Auskunft danke ich Ihnen bereits im Voraus.\n\nMit freundlichen Grüßen\nHassan Ouarzazi',
        modelNotesDe: '175 Wörter · Alle 4 Leitpunkte klar beantwortet, authentischer B2-Stil.',
      },
      optionB: {
        id: 'B',
        kindLabel: 'Aufgabe B: Beschwerde',
        adSource: 'Öko-Reisen Express · Reiseprospekt',
        adHeadline: 'Komfort-Busreise „Grüner Schwarzwald“ (5 Tage · 540 €)',
        adBody:
          'Reisen Sie entspannt im modernen Klimabus mit WLAN, ruhigem Öko-Hotel am Waldrand, täglichem Bio-Buffet und deutschsprachiger Naturführung.',
        adBullets: [
          'Modernes Hotel mit frisch renovierten Zimmern',
          'Täglich geführte Naturausflüge inklusive',
          'Kostenloses WLAN und Klimaanlage im Reisebus',
        ],
        instructionsDe:
          'Ihre fünftägige Busreise war eine große Enttäuschung: Die Klimaanlage im Bus war defekt, das Hotel lag an einer lauten Bundesstraße statt am Waldrand und zwei Ausflüge fielen ersatzlos aus. Beschweren Sie sich formell beim Reiseveranstalter.',
        leitpunkte: [
          'Erklären Sie, warum Sie gerade diese Reise gebucht haben.',
          'Schildern Sie die konkreten Mängel während der Fahrt und im Hotel.',
          'Beschreiben Sie, wie die Reiseleitung auf Ihre Kritik vor Ort reagiert hat.',
          'Fordern Sie eine angemessene Rückerstattung mit konkreter Frist.',
        ],
        modelSolution:
          'Sehr geehrte Damen und Herren,\n\nvom 10. bis 15. Juni habe ich an Ihrer fünftägigen Busreise „Grüner Schwarzwald“ teilgenommen und dafür 540 Euro bezahlt. Ich hatte mich bewusst für Ihr Unternehmen entschieden, weil Sie in Ihrem Prospekt ein ruhiges Öko-Hotel am Waldrand, einen modernen Klimabus sowie tägliche Naturführungen garantiert haben.\n\nBedauerlicherweise entsprach die Reise in mehreren wichtigen Punkten nicht der Beschreibung. Bereits auf der Hinfahrt fiel bei dreißig Grad Außentemperatur die Klimaanlage im Bus komplett aus, und das angekündigte WLAN funktionierte an keinem einzigen Tag. Noch enttäuschender war die Unterkunft: Das Hotel lag unmittelbar an einer stark befahrenen Bundesstraße, sodass nachts an erholsamen Schlaf kaum zu denken war. Zudem wurden zwei der versprochenen Naturausflüge ohne Ersatz gestrichen.\n\nAls mehrere Mitreisende und ich unsere Reiseleiterin freundlich auf diese Mängel ansprachen, bedauerte sie die Situation zwar, konnte jedoch keinerlei Abhilfe schaffen.\n\nAufgrund der erheblichen Reisemängel fordere ich Sie höflich auf, mir innerhalb von vierzehn Tagen dreißig Prozent des Reisepreises zurückzuerstatten.\n\nMit freundlichen Grüßen\nMeryem Tazi',
        modelNotesDe: '176 Wörter · Konkrete, sachliche Mängelliste, alle 4 Leitpunkte abgedeckt, klare Erstattungsforderung.',
      },
    },
    sprechen: {
      warmup: {
        instructionsDe: 'Kurzes Kennenlernen (ca. 2 Minuten).',
        questions: ['Reisen Sie lieber mit dem Zug oder dem Auto?', 'Welche Rolle spielt Umweltschutz in Ihrem Alltag?'],
        sampleExchange: [
          { speaker: 'Kandidat A', text: 'Auf längeren Strecken fahre ich sehr gerne mit dem Zug, weil ich dabei lesen und entspannen kann.' },
          { speaker: 'Kandidat B', text: 'Das geht mir genauso – außerdem schont die Bahn das Klima deutlich mehr als das Auto.' },
        ],
      },
      teil1: {
        instructionsDe: 'Wählen Sie 1 von 7 Themen (ca. 1,5 Min. Präsentation + kurze Nachfragen).',
        topics: [
          { index: 1, title: 'Eine unvergessliche Reise in die Natur', guidingQuestions: ['Wo waren Sie?', 'Was hat Sie besonders beeindruckt?', 'Würden Sie wieder dorthin fahren?'], sampleAnswerDe: 'Letzten Sommer war ich im Schwarzwald wandern. Die ruhigen Wälder, klare Bäche und gut beschilderten Wege haben mich begeistert.' },
          { index: 2, title: 'Wie Sie im Alltag Energie oder Müll sparen', guidingQuestions: ['Welche Gewohnheiten haben Sie?', 'Was war anfangs schwierig?', 'Welchen Effekt sehen Sie?'], sampleAnswerDe: 'Ich trenne meinen Müll konsequent, nutze Stoffbeutel beim Einkaufen und lüfte im Winter nur kurz per Stoßlüften. Das spart Geld und schont Ressourcen.' },
          { index: 3, title: 'Ein besonderes Verkehrsmittel, das Sie genutzt haben', guidingQuestions: ['Wann und wo sind Sie damit gefahren?', 'Welche Vor- und Nachteile gab es?', 'Empfehlen Sie es weiter?'], sampleAnswerDe: 'Auf einer Reise durch die Schweiz bin ich erstmals mit einem Panoramazug gefahren. Die Aussicht auf die Gletscher war atemberaubend und viel entspannter als jede Autofahrt.' },
          { index: 4, title: 'Ein Dokumentarfilm über Natur oder Klima', guidingQuestions: ['Worum ging es?', 'Was hat Sie nachdenklich gemacht?', 'Was haben Sie gelernt?'], sampleAnswerDe: 'Eine Dokumentation über Plastik in den Weltmeeren hat mir eindrücklich gezeigt, wie wichtig Mehrwegsysteme und bewusstes Einkaufen sind.' },
          { index: 5, title: 'Ein Ort in Ihrer Heimat, den Touristen besuchen sollten', guidingQuestions: ['Welcher Ort ist das?', 'Was macht ihn besonders?', 'Wann ist die beste Reisezeit?'], sampleAnswerDe: 'Ich empfehle das Atlasgebirge im Frühling: angenehme Temperaturen, gastfreundliche Dörfer und beeindruckende Wanderwege abseits großer Menschenmassen.' },
          { index: 6, title: 'Eine Umweltaktion, an der Sie teilgenommen haben', guidingQuestions: ['Was wurde organisiert?', 'Wer hat mitgemacht?', 'Wie war das Ergebnis?'], sampleAnswerDe: 'In meiner Nachbarschaft haben wir an einem Samstagmorgen gemeinsam den Park aufgeräumt. Innerhalb von drei Stunden haben wir zwanzig Säcke Müll gesammelt.' },
          { index: 7, title: 'Ihr Traumurlaub in der Zukunft', guidingQuestions: ['Wohin möchten Sie reisen?', 'Wie möchten Sie dorthin kommen?', 'Was möchten Sie erleben?'], sampleAnswerDe: 'Ich möchte gerne mit dem Nachtzug nach Norditalien fahren, zwei Wochen lokale Küche genießen und kleine historische Städte erkunden.' },
        ],
      },
      teil2: {
        instructionsDe: 'Diskussion (ca. 5 Min.) zum kontroversen B2-Lesetext.',
        articleTitle: 'Sollten Kurzstreckenflüge innerhalb Europas verboten werden?',
        articleBody:
          'Flugzeuge verursachen auf kurzen Strecken pro Passagier ein Vielfaches der CO₂-Emissionen eines Zuges. Klimaschützer fordern deshalb ein Verbot aller Flüge, deren Ziel in weniger als sechs Stunden per Bahn erreichbar ist. Kritiker wenden ein, dass das europäische Bahnnetz noch zu unzuverlässig sei und Geschäftsreisende sowie Regionen ohne gute Schienenanbindung benachteiligt würden.',
        proArguments: [
          'Kurzstreckenflüge sind extrem klimaschädlich und auf vielen Hauptstrecken leicht durch schnelle Züge ersetzbar.',
          'Ein klares Signal würde Investitionen in bessere internationale Bahnverbindungen beschleunigen.',
          'Reisende verlieren durch Sicherheitskontrollen und Anfahrt zum Flughafen bei kurzen Strecken kaum Zeit mit der Bahn.',
        ],
        contraArguments: [
          'Zuerst müssen Züge pünktlicher, günstiger und grenzüberschreitend einfacher buchbar werden.',
          'Manche Inseln oder Randregionen sind ohne Flugverbindung kaum in angemessener Zeit erreichbar.',
          'Umsteiger zu internationalen Langstreckenflügen benötigen verlässliche Zubringer.',
        ],
        redemittel: [
          { de: 'Zwar sind Kurzstreckenflüge schlecht für das Klima, jedoch muss die Bahn erst eine verlässliche Alternative bieten.', ar: 'صحيح أن الرحلات الجوية القصيرة مضرة بالمناخ، لكن يجب أن يصبح القطار بديلاً موثوقاً أولاً.' },
          { de: 'Meiner Meinung nach wären günstigere Zugtickets wirksamer als strenge Verbote.', ar: 'في رأيي تذاكر القطار الأرخص أنجع من الحظر الصارم.' },
          { de: 'Darüber hinaus sollte das europäische Nachtzugnetz deutlich ausgebaut werden.', ar: 'علاوة على ذلك، ينبغي توسيع شبكة القطارات الليلية الأوروبية بشكل واضح.' },
          { de: 'Wie siehst du das – würdest du für vier Stunden Bahnfahrt aufs Flugzeug verzichten?', ar: 'كيف ترى ذلك – هل تتخلى عن الطائرة مقابل أربع ساعات بالقطار؟' },
        ],
      },
      teil3: {
        instructionsDe: 'Gemeinsam planen (ca. 5 Min.).',
        taskTitle: 'Nachhaltigen Tagesausflug mit Ihrer Sprachgruppe planen',
        taskScenario:
          'Ihre Kursgruppe möchte am Samstag einen klimafreundlichen Tagesausflug in die Umgebung unternehmen. Planen Sie gemeinsam Anreise, Programm und Verpflegung.',
        planningPoints: [
          'Ziel und Anreise mit Regionalbahn oder Fahrrad festlegen',
          'Aktivitäten vor Ort (Wanderung, Stadtführung, Bootstour)',
          'Müllfreies Picknick oder regionales Restaurant organisieren',
          'Budget pro Person und Wetter-Alternative klären',
        ],
        sampleDialogue: [
          { speaker: 'Kandidat A', text: 'Ich schlage vor, wir fahren am Samstag um 9 Uhr mit der Regionalbahn an den See. Mit dem Deutschland-Ticket entstehen für die meisten keine Zusatzkosten!' },
          { speaker: 'Kandidat B', text: 'Tolle Idee! Vor Ort könnten wir zuerst eine zweistündige Rundwanderung machen und danach in wiederverwendbaren Boxen gemeinsam picknicken.' },
          { speaker: 'Kandidat A', text: 'Perfekt! Und falls es regnet, besuchen wir stattdessen das Naturkundemuseum direkt in der Altstadt. Ich schicke heute Abend die Details an alle.' },
        ],
      },
    },
  },
];
