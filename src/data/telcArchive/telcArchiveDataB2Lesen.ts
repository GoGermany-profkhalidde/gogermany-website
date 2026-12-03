import type { TelcArchiveTopicCard } from '../../types/telcArchive';

export const TELC_ARCHIVE_B2_LESEN: TelcArchiveTopicCard[] = [
  {
    id: 'b2-l1-sport-gesund',
    level: 'B2',
    part: 'lesen-1',
    titleDe: 'Sport ist gesund',
    titleAr: 'الرياضة صحة',
    subtitleDe: 'Bewegung, Prävention & moderne Trainingskonzepte',
    tags: ['Gesundheit', 'Sport', 'Bewegung', 'الرياضة', 'الصحة'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-1',
          instructionDe:
            'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
          instructionAr:
            'اقرأ أولاً العناوين العشرة (a–j)، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص.',
          headlines: [
            { key: 'a', text: 'Kostenlose Rückenschule für Büroangestellte immer beliebter' },
            { key: 'b', text: 'Warum regelmäßiges Ausdauertraining die Schlafqualität verbessert' },
            { key: 'c', text: 'Leistungssportler fordern höhere Fördergelder vom Staat' },
            { key: 'd', text: 'Betriebssport senkt Krankheitstage und stärkt den Teamgeist' },
            { key: 'e', text: 'Neue Studie warnt vor übertriebenem Krafttraining bei Jugendlichen' },
            { key: 'f', text: 'Senioren entdecken den Mannschaftssport neu' },
            { key: 'g', text: 'Warum Fitnessstudios im Winter weniger Mitglieder anmelden' },
            { key: 'h', text: 'Kurze Bewegungspausen im Alltag reichen für messbare Effekte' },
            { key: 'i', text: 'Ärzte empfehlen spezielle Diäten statt täglicher Bewegung' },
            { key: 'j', text: 'Städte bauen Sportplätze für Profivereine aus' },
          ],
          texts: [
            {
              id: 'b2-sport-v1-1',
              number: 1,
              text: 'Immer mehr mittelständische Unternehmen in Deutschland bieten ihren Beschäftigten direkt nach Feierabend gemeinsame Laufgruppen oder Yogakurse an. Eine aktuelle Auswertung mehrerer Krankenkassen zeigt, dass Betriebe mit festem Sportangebot deutlich weniger kurzfristige Krankmeldungen verzeichnen. Gleichzeitig berichten Personalabteilungen, dass sich Kolleginnen und Kollegen aus verschiedenen Abteilungen beim Training besser kennenlernen und im Arbeitsalltag konstruktiver zusammenarbeiten.',
              correctHeadline: 'd',
              explanationDe:
                'Im Text geht es um Sportangebote von Unternehmen („Betriebssport“), weniger Krankmeldungen und bessere Zusammenarbeit („Teamgeist“) → Überschrift D.',
              explanationAr:
                'يتحدث النص عن الرياضة داخل الشركات (Betriebssport) التي تقلل أيام المرض وتقوي روح الفريق → العنوان الصحيح هو D.',
            },
            {
              id: 'b2-sport-v1-2',
              number: 2,
              text: 'Wer stundenlang vor dem Bildschirm sitzt, leidet häufig unter Verspannungen im Nacken- und Lendenbereich. Viele Gesundheitszentren kooperieren daher mit Arbeitgebern und bieten mittags 30-minütige Wirbelsäulenkurse an, für die die Teilnehmenden keinen Cent bezahlen müssen. Die Wartelisten wachsen von Monat zu Monat, weil bereits nach wenigen Wochen deutliche Linderung spürbar ist.',
              correctHeadline: 'a',
              explanationDe:
                '„Wirbelsäulenkurse“ für Menschen am Bildschirm ohne Gebühr („keinen Cent“) mit wachsenden Wartelisten passt genau zu Überschrift A.',
              explanationAr:
                'دورات العمود الفقري المجانية لموظفي المكاتب وتزايد الإقبال عليها تطابق تماماً العنوان A.',
            },
            {
              id: 'b2-sport-v1-3',
              number: 3,
              text: 'Sportmediziner betonen, dass niemand sofort für einen Marathon trainieren muss, um das Herz-Kreislauf-System zu schützen. Schon dreimal täglich zehn Minuten zügiges Gehen, Treppensteigen statt Aufzugfahren oder eine kleine Radstrecke zum Einkaufen senken nachweislich den Blutdruck. Entscheidend sei nicht die extreme Belastung am Wochenende, sondern die Kontinuität an gewöhnlichen Werktagen.',
              correctHeadline: 'h',
              explanationDe:
                'Kleine Aktivitäten im Alltag (Treppen, zügiges Gehen) bringen bereits nachweisbare Vorteile → Überschrift H.',
              explanationAr:
                'الفترات القصيرة من الحركة اليومية كصعود الدرج والمشي السريع تحقق نتائج ملموسة → العنوان الصحيح هو H.',
            },
            {
              id: 'b2-sport-v1-4',
              number: 4,
              text: 'Lange Zeit galten Fußball, Volleyball oder Handball vor allem als Freizeitbeschäftigung für junge Menschen. Doch in vielen deutschen Sportvereinen entstehen derzeit eigene Gruppen für über Sechzigjährige, in denen mit angepassten Regeln – etwa „Gehfußball“ ohne riskante Zweikämpfe – gespielt wird. Für viele Teilnehmende steht neben der Fitness besonders die soziale Gemeinschaft im Mittelpunkt.',
              correctHeadline: 'f',
              explanationDe:
                'Über Sechzigjährige („Senioren“) spielen wieder Team- und Ballspiele in Vereinen → Überschrift F.',
              explanationAr:
                'كبار السن فوق الستين يقبلون من جديد على الرياضات الجماعية في الأندية بقواعد مناسبة → العنوان الصحيح هو F.',
            },
            {
              id: 'b2-sport-v1-5',
              number: 5,
              text: 'Menschen mit Einschlafproblemen greifen oft zu pflanzlichen Mitteln, dabei liegt eine wirksame Hilfe häufig in moderatem Joggen, Schwimmen oder Radfahren. Schlafforscher der Universität Freiburg konnten beobachten, dass Probanden nach sechs Wochen regelmäßigem Ausdauertraining schneller einschliefen und länger in der erholsamen Tiefschlafphase blieben – vorausgesetzt, das Training endete mindestens zwei Stunden vor dem Zubettgehen.',
              correctHeadline: 'b',
              explanationDe:
                'Die Studie verbindet moderates Ausdauertraining (Joggen, Schwimmen, Radfahren) direkt mit besserem Einschlafen und Tiefschlaf → Überschrift B.',
              explanationAr:
                'تؤكد الدراسة أن تمارين التحمل المنتظمة تحسن جودة النوم وتطيل مرحلة النوم العميق → العنوان الصحيح هو B.',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-1',
          instructionDe:
            'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
          instructionAr:
            'اقرأ أولاً العناوين العشرة (a–j)، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص.',
          headlines: [
            { key: 'a', text: 'Öffentliche Fitnessparks ersetzen für viele das klassische Studio' },
            { key: 'b', text: 'Erwachsene holen versäumte Schwimmkenntnisse in Spezialkursen nach' },
            { key: 'c', text: 'Warum Hallenbäder im Sommer dauerhaft schließen' },
            { key: 'd', text: 'Richtiges Aufwärmen reduziert das Risiko von Sportverletzungen erheblich' },
            { key: 'e', text: 'Barfußschuhe verlangen eine behutsame Eingewöhnung der Muskulatur' },
            { key: 'f', text: 'Professionelle Marathonläufer trainieren ausschließlich auf Laufbändern' },
            { key: 'g', text: 'Yoga hilft Berufstätigen beim Abbau von chronischem Alltagsstress' },
            { key: 'h', text: 'Sportgeräte im Wohnzimmer verursachen immer häufiger Unfälle' },
            { key: 'i', text: 'Krankenkassen streichen alle Zuschüsse für Präventionskurse' },
            { key: 'j', text: 'Kommunen verbieten das Joggen in städtischen Grünanlagen' },
          ],
          texts: [
            {
              id: 'b2-sport-v2-1',
              number: 1,
              text: 'In zahlreichen deutschen Städten stehen mittlerweile wetterfeste Klimmzugstangen, Balancierbalken und Rudergeräte mitten im Stadtpark. Da die Nutzung rund um die Uhr gratis ist und das Training an der frischen Luft zusätzliche Motivation schafft, kündigen immer mehr Freizeitsportler ihre teuren Monatsverträge in geschlossenen Fitnessketten.',
              correctHeadline: 'a',
              explanationDe:
                'Kostenlose Geräte im Stadtpark führen dazu, dass viele ihr klassisches Fitnessstudio kündigen → Überschrift A.',
              explanationAr:
                'الأجهزة الرياضية المجانية في الحدائق العامة تدفع الكثيرين للاستغناء عن النوادي المغلقة → العنوان A.',
            },
            {
              id: 'b2-sport-v2-2',
              number: 2,
              text: 'Orthopäden warnen davor, beim Umstieg auf extrem dünne Sohlen sofort lange Strecken zu laufen. Weil moderne Laufschuhe die Fußmuskeln jahrelang stark entlastet haben, müssen sich Sehnen und Fußgewölbe beim Laufen in Barfußschuhen erst langsam an die neue Belastung anpassen. Wer anfangs nur kurze Spaziergänge macht, vermeidet schmerzhafte Überlastungen.',
              correctHeadline: 'e',
              explanationDe:
                'Der Text erklärt, warum Barfußschuhe eine schrittweise Anpassung von Muskeln und Sehnen erfordern → Überschrift E.',
              explanationAr:
                'يشرح النص ضرورة التعود التدريجي لعضلات القدم عند استخدام أحذية المشي الحافي → العنوان E.',
            },
            {
              id: 'b2-sport-v2-3',
              number: 3,
              text: 'Obwohl sich viele Menschen schämen, es zuzugeben, können schätzungsweise mehrere Millionen Erwachsene in Deutschland nicht sicher schwimmen. Immer mehr kommunale Bäder reagieren darauf mit kleinen Abendgruppen abseits des normalen Badebetriebs. Unter geduldiger Anleitung lernen die Teilnehmenden zunächst Wassergewöhnung und Atemtechnik, bevor sie die ersten Bahnen ziehen.',
              correctHeadline: 'b',
              explanationDe:
                'Es geht um spezielle Abendkurse, in denen Erwachsene erstmals sicher schwimmen lernen → Überschrift B.',
              explanationAr:
                'يتحدث النص عن دورات مسائية خاصة لتعليم السباحة للكبار الذين لم يتقنوها من قبل → العنوان B.',
            },
            {
              id: 'b2-sport-v2-4',
              number: 4,
              text: 'Zwischen Termindruck, langen Pendelzeiten und ständiger digitaler Erreichbarkeit suchen viele Angestellte nach einem Ausgleich, der Körper und Geist gleichermaßen beruhigt. Bewusste Atemübungen und ruhige Dehnsequenzen im Yoga senken nachweislich den Spiegel des Stresshormons Cortisol und fördern die Konzentrationsfähigkeit im Job.',
              correctHeadline: 'g',
              explanationDe:
                'Yoga mit Atem- und Dehnübungen baut beruflichen Stress ab → Überschrift G.',
              explanationAr:
                'تساعد تمارين اليوغا والتنفس الموظفين على خفض هرمون التوتر اليومي → العنوان G.',
            },
            {
              id: 'b2-sport-v2-5',
              number: 5,
              text: 'Gerade nach einer längeren Trainingspause starten viele Hobbysportler sofort mit vollem Tempo. Sportphysiotherapeuten beobachten in ihren Praxen daher besonders häufig Zerrungen und Bänderprobleme. Ein gezieltes zehnminütiges Aufwärmprogramm aktiviert jedoch die Durchblutung, macht Gelenke geschmeidig und beugt einem Großteil dieser Verletzungen zuverlässig vor.',
              correctHeadline: 'd',
              explanationDe:
                'Ein kurzes Aufwärmprogramm schützt vor Zerrungen und Sportverletzungen → Überschrift D.',
              explanationAr:
                'الإحماء الجيد لمدة عشر دقائق يقي بشكل كبير من الإصابات الرياضية → العنوان D.',
            },
          ],
        },
      },
      {
        versionNumber: 3,
        versionLabel: 'Version 3',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-1',
          instructionDe:
            'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
          instructionAr:
            'اقرأ أولاً العناوين العشرة (a–j)، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص.',
          headlines: [
            { key: 'a', text: 'E-Bikes bringen auch untrainierte Pendler regelmäßig in Bewegung' },
            { key: 'b', text: 'Warum Ruhetage für den Trainingserfolg unverzichtbar sind' },
            { key: 'c', text: 'Neue Regeln für internationale Olympiastadien vorgestellt' },
            { key: 'd', text: 'Lauftreffs über Nachbarschafts-Apps motivieren Einsteiger zum Durchhalten' },
            { key: 'e', text: 'Kardiologen raten ab dem 40. Lebensjahr zu einem Sport-Gesundheitscheck' },
            { key: 'f', text: 'Schulen ersetzen den Sportunterricht durch reine Theorieprüfungen' },
            { key: 'g', text: 'Ausgewogene Flüssigkeit und Proteine beschleunigen die Erholung nach dem Sport' },
            { key: 'h', text: 'Fahrradhersteller stellen Produktion von Elektrorädern ein' },
            { key: 'i', text: 'Warum frühmorgendliches Training grundsätzlich schädlich ist' },
            { key: 'j', text: 'Sportvereine dürfen keine Jugendlichen mehr aufnehmen' },
          ],
          texts: [
            {
              id: 'b2-sport-v3-1',
              number: 1,
              text: 'Lange galten Fahrräder mit elektrischem Motor als bequem und unsportlich. Eine Langzeitstudie der Medizinischen Hochschule Hannover widerlegt dieses Vorurteil jedoch deutlich: Menschen, die mit dem Pedelec zur Arbeit fahren, legen längere Strecken zurück und erreichen fast ebenso häufig den empfohlenen Trainingspuls wie klassische Radfahrer – vor allem, weil sie das Auto öfter stehen lassen.',
              correctHeadline: 'a',
              explanationDe:
                'Pedelecs/E-Bikes motivieren Pendler zu häufigeren und längeren Fahrten mit gesundem Puls → Überschrift A.',
              explanationAr:
                'الدراجات الكهربائية (E-Bikes) تشجع الموظفين على الحركة المنتظمة والوصول لنبض تدريبي صحي → العنوان A.',
            },
            {
              id: 'b2-sport-v3-2',
              number: 2,
              text: 'Viele ambitionierte Einsteiger glauben, dass tägliches Training ohne Unterbrechung am schnellsten zu mehr Leistung führt. Tatsächlich passt sich der Körper aber erst in den Phasen zwischen den Einheiten an: Muskelfasern reparieren kleine Risse und werden widerstandsfähiger. Ohne ausreichende Pausen drohen Erschöpfung und Leistungsabfall.',
              correctHeadline: 'b',
              explanationDe:
                'Der Text beschreibt, dass Muskelaufbau und Leistungssteigerung genau an den Ruhetagen stattfinden → Überschrift B.',
              explanationAr:
                'يشرح النص أن أيام الراحة ضرورية لترميم العضلات وتحقيق التقدم الرياضي → العنوان B.',
            },
            {
              id: 'b2-sport-v3-3',
              number: 3,
              text: 'Alleine loszulaufen fällt gerade bei kühlem Wetter oft schwer. Immer mehr Hobbyläufer verabreden sich deshalb über lokale Plattformen zu festen Feierabendrunden im Viertel. Wer weiß, dass am Treffpunkt bereits fünf andere warten, sagt deutlich seltener kurzfristig ab und bleibt über Monate hinweg aktiv.',
              correctHeadline: 'd',
              explanationDe:
                'Verabredungen über lokale Plattformen helfen Einsteigern, regelmäßig dranzubleiben → Überschrift D.',
              explanationAr:
                'مجموعات الجري عبر تطبيقات الحي تحفز المبتدئين على الالتزام والاستمرار → العنوان D.',
            },
            {
              id: 'b2-sport-v3-4',
              number: 4,
              text: 'Wer nach vielen Jahren Pause wieder intensiv mit dem Laufen oder Schwimmen beginnen möchte, sollte vorab Herz und Kreislauf ärztlich prüfen lassen. Ein Belastungs-EKG dauert kaum länger als zwanzig Minuten, deckt jedoch unbemerkte Risiken frühzeitig auf und hilft dabei, die optimale Trainingsintensität festzulegen. Besonders Menschen ab vierzig profitieren von dieser Vorsorge.',
              correctHeadline: 'e',
              explanationDe:
                'Ärztliche Untersuchung (Belastungs-EKG) vor dem Wiedereinstieg ab 40 Jahren → Überschrift E.',
              explanationAr:
                'ينصح أطباء القلب بإجراء فحص طبي رياضي بدءاً من سن الأربعين قبل العودة للتدريب المكثف → العنوان E.',
            },
            {
              id: 'b2-sport-v3-5',
              number: 5,
              text: 'Nach einer schweißtreibenden Einheit verliert der Organismus nicht nur Wasser, sondern auch wichtige Mineralstoffe. Ernährungswissenschaftler empfehlen deshalb, innerhalb einer Stunde ausreichend zu trinken und eine leichte Mahlzeit mit Eiweiß – etwa Quark, Hülsenfrüchte oder Vollkornbrot mit Käse – zu sich zu nehmen, damit die Energiespeicher rasch wieder aufgefüllt werden.',
              correctHeadline: 'g',
              explanationDe:
                'Wasser, Mineralstoffe und Eiweiß nach dem Training unterstützen die schnelle Regeneration → Überschrift G.',
              explanationAr:
                'شرب السوائل وتناول البروتينات بعد التمرين يسرّع تعافي الجسم وتجديد الطاقة → العنوان G.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b2-l1-jugend-forscht',
    level: 'B2',
    part: 'lesen-1',
    titleDe: 'Jugend forscht',
    titleAr: 'بحث الشباب',
    subtitleDe: 'Nachwuchswissenschaft, Schülerprojekte & MINT-Ideen',
    tags: ['Forschung', 'Schule', 'Wissenschaft', 'بحث الشباب', 'العلوم'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-1',
          instructionDe:
            'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
          instructionAr:
            'اقرأ العناوين العشرة (a–j) أولاً، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص.',
          headlines: [
            { key: 'a', text: 'Schülerinnen entwickeln kompostierbare Verpackungsfolie aus Meeresalgen' },
            { key: 'b', text: 'Universitäten schaffen sämtliche Naturwissenschaften im Grundstudium ab' },
            { key: 'c', text: 'Selbstgebaute Sensoren zeigen Lärmspitzen im Schulgebäude an' },
            { key: 'd', text: 'Schulprojekt programmiert App gegen Lebensmittelverschwendung in Kantinen' },
            { key: 'e', text: 'Jugendliche gewinnen Preis mit solarbetriebenem Rucksack für unterwegs' },
            { key: 'f', text: 'Wetterdienste verbieten private Messstationen auf Schuldächern' },
            { key: 'g', text: 'Mini-Wetterstation von Gymnasiasten liefert Daten für lokale Landwirte' },
            { key: 'h', text: 'Wettbewerb „Jugend forscht“ findet ab nächstem Jahr nicht mehr statt' },
            { key: 'i', text: 'Strenge Altersgrenzen schließen Abiturienten von der Teilnahme aus' },
            { key: 'j', text: 'Chemieunterricht wird bundesweit durch Musikprojekte ersetzt' },
          ],
          texts: [
            {
              id: 'b2-jf-v1-1',
              number: 1,
              text: 'Drei Zehntklässlerinnen aus Kiel wollten eine umweltfreundliche Alternative zu herkömmlichen Plastikbeuteln finden. Nach monatelangen Versuchen im Schullabor gelang es ihnen, aus getrockneten Ostseealgen und pflanzlicher Stärke eine reißfeste Folie herzustellen, die sich im Gartenkompost innerhalb weniger Wochen rückstandslos zersetzt.',
              correctHeadline: 'a',
              explanationDe:
                'Aus Meeresalgen entsteht eine kompostierbare Verpackungsfolie statt Plastik → Überschrift A.',
              explanationAr:
                'طورت التلميذات غلافاً قابلاً للتحلل من الطحالب البحرية كبديل للبلاستيك → العنوان A.',
            },
            {
              id: 'b2-jf-v1-2',
              number: 2,
              text: 'Wenn in den Pausen oder während der Gruppenarbeit der Geräuschpegel im Klassenzimmer zu hoch steigt, leidet die Konzentration spürbar. Zwei Schüler aus Augsburg bauten deshalb günstige Mikrofon-Module, die den Schallpegel messen und über eine kleine Ampel optisch signalisieren, wann die Lautstärke gesundheitsschädliche Werte erreicht.',
              correctHeadline: 'c',
              explanationDe:
                'Selbstgebaute Sensoren messen Lärm im Schulgebäude und warnen über eine Ampel → Überschrift C.',
              explanationAr:
                'أجهزة استشعار صنعها الطلاب لقياس ارتفاع الضوضاء داخل المدرسة → العنوان C.',
            },
            {
              id: 'b2-jf-v1-3',
              number: 3,
              text: 'Jeden Nachmittag landeten in der Mensa ihrer Gesamtschule unzählige übrig gebliebene Portionen im Abfall. Ein Informatik-Kurs programmierte daraufhin eine einfache Anwendung, über die Schülerinnen und Schüler ihr Wunschgericht schon morgens verbindlich vorbestellen können. Die Küchenleitung plant nun deutlich präziser und wirft rund vierzig Prozent weniger Essen weg.',
              correctHeadline: 'd',
              explanationDe:
                'Eine von Schülern programmierte App reduziert Essensreste in der Schulkantine → Überschrift D.',
              explanationAr:
                'برمج الطلاب تطبيقاً للطلب المسبق مما قلص هدر الطعام في مطعم المدرسة → العنوان D.',
            },
            {
              id: 'b2-jf-v1-4',
              number: 4,
              text: 'Auf langen Wandertouren oder Klassenfahrten fehlt oft eine Steckdose für Handy oder Taschenlampe. Zwei Nachwuchstüftler aus Freiburg nähten flexible Solarzellen wetterfest auf die Außenseite eines Schulrucksacks und verbanden sie mit einem leichten Akku im Innenfach. Die Jury lobte vor allem die alltagstaugliche Verarbeitung.',
              correctHeadline: 'e',
              explanationDe:
                'Ein Rucksack mit eingenähten Solarzellen lädt unterwegs Geräte auf → Überschrift E.',
              explanationAr:
                'فاز الشباب بجائزة بفضل حقيبة ظهر مزودة بخلايا شمسية لشحن الأجهزة أثناء التنقل → العنوان E.',
            },
            {
              id: 'b2-jf-v1-5',
              number: 5,
              text: 'Auf dem Dach eines ländlichen Gymnasiums in Niedersachsen sammelt eine selbst konstruierte Station rund um die Uhr Werte zu Luftfeuchtigkeit, Windrichtung und Bodentemperatur. Da die Schüler ihre Messreihen kostenlos online stellen, nutzen mittlerweile mehrere Obstbauern aus der Umgebung die präzisen Mikrodaten zur Planung ihrer Bewässerung.',
              correctHeadline: 'g',
              explanationDe:
                'Die schuleigene Wetterstation stellt lokale Messdaten für Landwirte bereit → Überschrift G.',
              explanationAr:
                'محطة الطقس المصغرة التي بناها التلاميذ تزود المزارعين المحليين ببيانات دقيقة → العنوان G.',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-1',
          instructionDe:
            'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
          instructionAr:
            'اقرأ العناوين العشرة (a–j) أولاً، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص.',
          headlines: [
            { key: 'a', text: 'Einfacher Sand-Kohle-Filter reinigt Regenwasser ohne Strom' },
            { key: 'b', text: 'Akustische Sensoren helfen Imkern bei der Überwachung von Bienenvölkern' },
            { key: 'c', text: 'Schüler entwickeln Übersetzungshilfe für Gebärdensprache per Kamera' },
            { key: 'd', text: 'Warum immer weniger Mädchen an Informatik-AGs teilnehmen dürfen' },
            { key: 'e', text: 'Roboter-Werkstätten wecken schon in der Mittelstufe Interesse an Technikberufen' },
            { key: 'f', text: 'Projekt untersucht Rückgewinnung wertvoller Metalle aus alten Akkus' },
            { key: 'g', text: 'Schulen verzichten komplett auf digitale Tafeln und Computer' },
            { key: 'h', text: 'Neue Studie bezweifelt Nutzen von praktischen Experimenten' },
            { key: 'i', text: 'Forschungsinstitute schließen ihre Türen für Jugendliche' },
            { key: 'j', text: 'Imkerverbände lehnen technische Hilfsmittel strikt ab' },
          ],
          texts: [
            {
              id: 'b2-jf-v2-1',
              number: 1,
              text: 'In einer Arbeitsgemeinschaft in Dortmund tüftelten zwei Achtklässler an einem günstigen Wasserfilter für Regionen ohne stabile Stromversorgung. Durch mehrere genau abgestimmte Schichten aus Kies, feinem Quarzsand und Aktivkohle gelang es ihnen, trübes Regenwasser so zuverlässig von Schwebstoffen zu befreien, dass es für die Gartenbewässerung problemlos nutzbar ist.',
              correctHeadline: 'a',
              explanationDe:
                'Ein stromloser Filter aus Sand und Aktivkohle reinigt Regenwasser → Überschrift A.',
              explanationAr:
                'فلتر بسيط من الرمل والفحم النشط ينقي مياه الأمطار دون كهرباء → العنوان A.',
            },
            {
              id: 'b2-jf-v2-2',
              number: 2,
              text: 'Das Summen eines Bienenstocks verrät erfahrenen Imkern viel über die Gesundheit eines Volkes. Ein junges Forscherteam entwickelte ein kleines Mikrofon, das die Frequenzmuster kontinuierlich auswertet und per Nachricht warnt, sobald die Bienen außergewöhnlichen Stress zeigen oder ein Schwarmflug bevorsteht.',
              correctHeadline: 'b',
              explanationDe:
                'Mikrofone werten Geräusche im Bienenstock aus und unterstützen Imker → Überschrift B.',
              explanationAr:
                'حساسات صوتية تراقب طنين خلايا النحل وتساعد مربي النحل على رصد حالتها → العنوان B.',
            },
            {
              id: 'b2-jf-v2-3',
              number: 3,
              text: 'Um die Kommunikation zwischen gehörlosen und hörenden Mitschülern zu erleichtern, trainierten zwei Abiturienten aus Köln ein leichtgewichtiges Bilderkennungsprogramm. Eine normale Webcam erfasst grundlegende Handzeichen und zeigt die passenden deutschen Begriffe in Echtzeit auf dem Bildschirm an.',
              correctHeadline: 'c',
              explanationDe:
                'Ein Kameraprogramm übersetzt Handzeichen der Gebärdensprache live in Text → Überschrift C.',
              explanationAr:
                'طور الطلاب برنامجاً يترجم لغة الإشارة عبر الكاميرا إلى كلمات ألمانية فورية → العنوان C.',
            },
            {
              id: 'b2-jf-v2-4',
              number: 4,
              text: 'Tausende ausgediente Smartphone-Akkus landen jedes Jahr ungenutzt in Schubladen, obwohl sie wertvolle Rohstoffe enthalten. Eine Schülergruppe untersuchte im Chemielabor verschiedene umweltschonende Lösungen, mit denen sich Metalle wie Lithium und Kobalt sicher trennen und wiederverwerten lassen.',
              correctHeadline: 'f',
              explanationDe:
                'Das Chemieprojekt prüft Verfahren zur Rückgewinnung von Metallen aus Altakkus → Überschrift F.',
              explanationAr:
                'يدرس المشروع طرق استخراج المعادن الثمينة من البطاريات القديمة لإعادة تدويرها → العنوان F.',
            },
            {
              id: 'b2-jf-v2-5',
              number: 5,
              text: 'In offenen Schülerlaboren programmieren Jugendliche bereits ab der siebten Klasse kleine Fahrroboter und lösen gemeinsam technische Alltagsprobleme. Begleitbefragungen zeigen, dass sich deutlich mehr Teilnehmende anschließend eine Ausbildung oder ein Studium in den Bereichen Mechatronik, Informatik oder Elektrotechnik vorstellen können.',
              correctHeadline: 'e',
              explanationDe:
                'Roboter-Labore in der Mittelstufe begeistern Jugendliche für technische Ausbildungen und Berufe → Überschrift E.',
              explanationAr:
                'ورش الروبوتات في المرحلة الإعدادية تنمي اهتمام الطلاب بالمهن التقنية → العنوان E.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b2-l2-impfung',
    level: 'B2',
    part: 'lesen-2',
    titleDe: 'Impfung',
    titleAr: 'التلقيح',
    subtitleDe: 'Vorsorge, Impfberatung & Gesundheitsschutz im Alltag',
    tags: ['Impfung', 'Gesundheit', 'Medizin', 'التلقيح', 'الصحة'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 20,
        source: 'builtin',
        payload: {
          kind: 'lesen-2',
          instructionDe:
            'Lesen Sie den folgenden Text und entscheiden Sie bei jeder Aufgabe (6–10), welche Lösung (a, b oder c) richtig ist.',
          instructionAr:
            'اقرأ النص التالي بعناية ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال من 6 إلى 10.',
          articleTitle: 'Schutz für sich und andere: Warum der Impfpass im Erwachsenenalter oft vergessen wird',
          articleSubtitle: 'Gesundheitsämter und Hausarztpraxen werben für regelmäßige Auffrischungen',
          articleParagraphs: [
            'Während Eltern bei Kleinkindern meist akribisch auf jeden vorgesehenen Termin im gelben Impfheft achten, gerät das Thema bei vielen Erwachsenen nach dem Schulabschluss schnell in Vergessenheit. Dabei verliert der Schutz gegen Krankheiten wie Tetanus, Diphtherie oder Keuchhusten nach etwa zehn Jahren an Wirksamkeit und muss regelmäßig aufgefrischt werden.',
            '„Viele Patientinnen und Patienten bringen ihren Impfpass erst wieder mit, wenn sie eine Fernreise planen oder nach einer kleinen Gartenverletzung unsicher sind“, berichtet die Allgemeinmedizinerin Dr. Sabine Körner aus Münster. Ein kurzer Blick ins Heft bei der regulären Gesundheitsuntersuchung reiche jedoch oft aus, um Lücken unkompliziert zu schließen. Wer seinen Papierausweis verloren hat, muss übrigens nicht alles von vorn beginnen: Fehlende Einträge lassen sich häufig über frühere Arztpraxen klären, und im Zweifel ist eine zusätzliche Impfung medizinisch unbedenklich.',
            'Besonders wichtig ist ein aktueller Impfschutz für Menschen, die im Gesundheitswesen, in Kindergärten oder in der Pflege arbeiten. Seit einigen Jahren gilt in Deutschland für Beschäftigte solcher Einrichtungen beispielsweise die Pflicht, einen ausreichenden Schutz gegen Masern nachzuweisen. Ziel dieser Regelung ist es, Säuglinge und schwer kranke Personen zu schützen, die aus medizinischen Gründen selbst nicht geimpft werden können.',
            'Um Unsicherheiten abzubauen, setzen viele Praxen heute verstärkt auf persönliche Aufklärungsgespräche statt auf abstrakte Broschüren. Denn Studien zeigen, dass Menschen, die ihre Fragen zu möglichen Nebenwirkungen offen stellen können, deutlich seltener falschen Gerüchten aus sozialen Netzwerken vertrauen. Auch digitale Erinnerungsfunktionen in den Apps der Krankenkassen helfen dabei, wichtige Auffrischungstermine rechtzeitig wahrzunehmen.',
          ],
          questions: [
            {
              id: 'b2-impf-v1-6',
              number: 6,
              question: 'Was stellt der Text im ersten Abschnitt über den Impfschutz bei Erwachsenen fest?',
              options: {
                a: 'Erwachsene achten deutlich strenger auf Impftermine als Eltern von Kleinkindern.',
                b: 'Einige Impfungen aus der Kindheit müssen im Erwachsenenalter regelmäßig erneuert werden.',
                c: 'Nach dem Schulabschluss sind grundsätzlich keine weiteren Impfungen mehr nötig.',
              },
              correctKey: 'b',
              explanationDe:
                'Im ersten Absatz steht ausdrücklich, dass der Schutz gegen Tetanus, Diphtherie und Keuchhusten nach etwa zehn Jahren aufgefrischt werden muss.',
              explanationAr:
                'توضح الفقرة الأولى أن الحماية ضد بعض الأمراض تضعف بعد نحو عشر سنوات وتحتاج إلى جرعة تنشيطية منتظمة.',
            },
            {
              id: 'b2-impf-v1-7',
              number: 7,
              question: 'Wann denken laut Dr. Sabine Körner viele Erwachsene erst wieder an ihren Impfpass?',
              options: {
                a: 'Erst vor einer weiten Reise oder nach einer kleineren Verletzung.',
                b: 'Sofort, sobald sie eine neue Arbeitsstelle im Büro antreten.',
                c: 'Ausschließlich auf ausdrückliche Einladung des Gesundheitsamtes.',
              },
              correctKey: 'a',
              explanationDe:
                'Dr. Körner nennt im zweiten Absatz konkret Fernreisen und kleine Gartenverletzungen als typische Anlässe.',
              explanationAr:
                'تذكر الطبيبة في الفقرة الثانية أن كثيراً من البالغين لا يتذكرون دفتر التلقيح إلا عند السفر البعيد أو بعد إصابة بسيطة.',
            },
            {
              id: 'b2-impf-v1-8',
              number: 8,
              question: 'Was gilt laut Text, wenn jemand seinen gelben Papier-Impfpass verloren hat?',
              options: {
                a: 'Man darf bis zur Ausstellung eines neuen Dokuments nicht geimpft werden.',
                b: 'Sämtliche Kindheitsimpfungen sind automatisch ungültig und strafbar.',
                c: 'Oft helfen frühere Praxen weiter, und eine erneute Impfung ist im Zweifel ungefährlich.',
              },
              correctKey: 'c',
              explanationDe:
                'Im zweiten Absatz steht, dass frühere Praxen helfen können und eine zusätzliche Impfung im Zweifel medizinisch unbedenklich ist.',
              explanationAr:
                'يمكن استرجاع المعلومات من العيادات السابقة، وعند الشك فإن أخذ لقاح إضافي آمن طبياً.',
            },
            {
              id: 'b2-impf-v1-9',
              number: 9,
              question: 'Warum müssen Beschäftigte in Kliniken und Kitas einen Masernschutz nachweisen?',
              options: {
                a: 'Um empfindliche Personen zu schützen, die selbst nicht geimpft werden dürfen.',
                b: 'Damit die Krankenkassen ihre jährlichen Verwaltungskosten senken können.',
                c: 'Weil Masern ausschließlich bei erwachsenen Pflegekräften auftreten.',
              },
              correctKey: 'a',
              explanationDe:
                'Im dritten Absatz wird erklärt, dass so Säuglinge und schwer kranke Menschen geschützt werden sollen, die selbst nicht geimpft werden können.',
              explanationAr:
                'الهدف هو حماية الرضع والمرضى الذين لا يمكن تلقيحهم لأسباب طبية.',
            },
            {
              id: 'b2-impf-v1-10',
              number: 10,
              question: 'Was hilft laut dem letzten Abschnitt besonders gut gegen Unsicherheit bei Impffragen?',
              options: {
                a: 'Der Verzicht auf jede Information durch Ärztinnen und Ärzte.',
                b: 'Ein persönliches Beratungsgespräch, in dem Fragen offen geklärt werden können.',
                c: 'Das Lesen anonymer Kommentare in sozialen Netzwerken.',
              },
              correctKey: 'b',
              explanationDe:
                'Laut dem letzten Absatz bauen persönliche Aufklärungsgespräche Unsicherheiten ab und schützen vor falschen Gerüchten.',
              explanationAr:
                'المحادثة التوضيحية المباشرة مع الطبيب تساعد على تبديد الشكوك وتقلل التأثر بالشائعات.',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 20,
        source: 'builtin',
        payload: {
          kind: 'lesen-2',
          instructionDe:
            'Lesen Sie den folgenden Text und entscheiden Sie bei jeder Aufgabe (6–10), welche Lösung (a, b oder c) richtig ist.',
          instructionAr:
            'اقرأ النص التالي بعناية ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال من 6 إلى 10.',
          articleTitle: 'Reisemedizin und Betriebsarzt: Wie moderne Impfberatung funktioniert',
          articleSubtitle: 'Frühzeitige Planung spart Kosten und schützt im In- und Ausland',
          articleParagraphs: [
            'Wer beruflich oder privat ins Ausland reist, informiert sich meist zuerst über Flüge, Unterkünfte und Visabestimmungen. Die gesundheitliche Vorbereitung gerät dabei oft an das Ende der Checkliste – manchmal zu spät. Denn manche Reiseimpfungen bestehen aus zwei oder drei Teilgaben, die über mehrere Wochen hinweg verabreicht werden müssen, bevor der volle Schutz aufgebaut ist.',
            'Reisemedizinische Beratungsstellen empfehlen daher, mindestens sechs bis acht Wochen vor Abreise einen Termin zu vereinbaren. Anders als früher übernehmen heute die meisten gesetzlichen Krankenkassen in Deutschland einen Großteil oder sogar die gesamten Kosten für anerkannte Reiseimpfungen. Allerdings müssen Versicherte die Rechnung häufig zunächst selbst vorlegen und anschließend zur Erstattung einreichen.',
            'Auch im beruflichen Umfeld spielt die Vorsorge eine wachsende Rolle. Größere Betriebe – etwa Krankenhäuser, Logistikzentren oder Lebensmittelhersteller – bieten im Herbst kostenfreie Grippeschutzimpfungen direkt am Arbeitsplatz an. Der Betriebsärztliche Dienst klärt dabei individuell auf; die Teilnahme bleibt selbstverständlich freiwillig.',
            'Fachleute weisen zudem darauf hin, dass Impfempfehlungen regelmäßig an neue Entwicklungen angepasst werden. Durch mildere Winter breiten sich beispielsweise Zecken in Deutschland inzwischen auch in Regionen aus, die früher nicht als Risikogebiete galten. Wer viel in der Natur unterwegs ist, sollte deshalb gelegentlich prüfen, ob eine FSME-Impfung sinnvoll geworden ist.',
          ],
          questions: [
            {
              id: 'b2-impf-v2-6',
              number: 6,
              question: 'Warum sollte man sich vor einer Auslandsreise frühzeitig um Impfungen kümmern?',
              options: {
                a: 'Weil manche Impfungen mehrere Dosen über einige Wochen benötigen.',
                b: 'Weil Impfstoffe in Deutschland nur im Winter verfügbar sind.',
                c: 'Weil Fluggesellschaften sechs Monate vor Abflug eine ärztliche Genehmigung verlangen.',
              },
              correctKey: 'a',
              explanationDe:
                'Im ersten Absatz heißt es, dass manche Reiseimpfungen aus zwei bis drei Teilgaben über mehrere Wochen bestehen.',
              explanationAr:
                'لأن بعض لقاحات السفر تتطلب جرعتين أو ثلاث جرعات موزعة على عدة أسابيع ليكتمل مفعولها.',
            },
            {
              id: 'b2-impf-v2-7',
              number: 7,
              question: 'Wie regeln die meisten gesetzlichen Krankenkassen die Kosten für Reiseimpfungen?',
              options: {
                a: 'Sie lehnen jede Kostenbeteiligung grundsätzlich ab.',
                b: 'Sie erstatten häufig einen Großteil oder alles, nachdem die Rechnung eingereicht wurde.',
                c: 'Sie bezahlen Reiseimpfungen nur für Kinder unter zwölf Jahren.',
              },
              correctKey: 'b',
              explanationDe:
                'Laut zweitem Absatz übernehmen die meisten Kassen große Teile oder alle Kosten, oft im Erstattungsverfahren.',
              explanationAr:
                'تغطي معظم شركات التأمين الصحي التكاليف كلياً أو جزئياً بعد تقديم الفاتورة للاسترجاع.',
            },
            {
              id: 'b2-impf-v2-8',
              number: 8,
              question: 'Was gilt für die Grippeschutzimpfung in größeren Unternehmen?',
              options: {
                a: 'Sie ist für alle Beschäftigten gesetzlich verpflichtend.',
                b: 'Sie kostet einen hohen Eigenanteil und findet nur am Wochenende statt.',
                c: 'Sie wird oft kostenlos am Arbeitsplatz angeboten und ist freiwillig.',
              },
              correctKey: 'c',
              explanationDe:
                'Im dritten Absatz steht: kostenfrei direkt am Arbeitsplatz, und die Teilnahme bleibt freiwillig.',
              explanationAr:
                'تُقدَّم مجاناً في مكان العمل والمشاركة فيها اختيارية تماماً.',
            },
            {
              id: 'b2-impf-v2-9',
              number: 9,
              question: 'Warum können sich Impfempfehlungen innerhalb Deutschlands verändern?',
              options: {
                a: 'Weil sich etwa Zecken durch mildere Winter in neue Gebiete ausbreiten.',
                b: 'Weil die Krankenkassen jedes Jahr die Namen der Impfstoffe ändern.',
                c: 'Weil Naturgebiete künftig für Spaziergänger gesperrt werden.',
              },
              correctKey: 'a',
              explanationDe:
                'Im vierten Absatz wird die Ausbreitung von Zecken infolge milderer Winter als Beispiel genannt.',
              explanationAr:
                'بسبب الشتاء الأكثر دفئاً تنتشر حشرات القراد في مناطق جديدة لم تكن مصنفة سابقاً كمناطق خطر.',
            },
            {
              id: 'b2-impf-v2-10',
              number: 10,
              question: 'Welche Hauptaussage verfolgt der gesamte Artikel?',
              options: {
                a: 'Auslandsreisen sind ohne Impfungen grundsätzlich nicht mehr möglich.',
                b: 'Rechtzeitige Beratung und aktuelle Informationen machen Impfvorsorge einfach und wirksam.',
                c: 'Betriebsärzte sollten künftig alle Hausarztpraxen ersetzen.',
              },
              correctKey: 'b',
              explanationDe:
                'Der Artikel zeigt an Reise-, Betriebs- und Naturbeispielen, wie frühzeitige Beratung und Aktualisierung den Impfschutz erleichtern.',
              explanationAr:
                'الفكرة المحورية للمقال هي أن التخطيط المبكر والاستشارة الطبية يسهلان الوقاية بالتلقيح بفعالية.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b2-l2-schlafzug',
    level: 'B2',
    part: 'lesen-2',
    titleDe: 'Schlafzug',
    titleAr: 'قطار النوم',
    subtitleDe: 'Das Comeback der europäischen Nachtzüge & nachhaltiges Reisen',
    tags: ['Schlafzug', 'Reisen', 'Bahn', 'Klima', 'قطار النوم', 'السفر'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 20,
        source: 'builtin',
        payload: {
          kind: 'lesen-2',
          instructionDe:
            'Lesen Sie den folgenden Artikel über das Reisen im Schlafzug und wählen Sie jeweils die richtige Antwort (a, b oder c).',
          instructionAr:
            'اقرأ المقال التالي حول السفر بقطار النوم واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.',
          articleTitle: 'Über Nacht durch Europa: Warum der Schlafzug wieder Hochkonjunktur hat',
          articleSubtitle: 'Komfortable Kabinen, weniger CO₂ – aber noch zu wenige Verbindungen',
          articleParagraphs: [
            'Vor gut zehn Jahren schien die Ära der klassischen Nachtzüge in Europa fast vorbei zu sein. Billigfluggesellschaften lockten mit extrem niedrigen Preisen, und mehrere Bahngesellschaften stellten ihre Schlafwagen wegen hoher Betriebskosten ein. Heute jedoch erleben Verbindungen wie München–Rom, Berlin–Paris oder Hamburg–Wien eine bemerkenswerte Rückkehr.',
            'Einer der wichtigsten Gründe für diesen Wandel ist das gestiegene Umweltbewusstsein vieler Reisender. Auf einer typischen Strecke von rund tausend Kilometern verursacht eine Fahrt im Nachtzug nur einen Bruchteil der Treibhausgase eines Kurzstreckenflugs. Zudem schätzen sowohl Urlaubsreisende als auch Geschäftsleute den praktischen Zeitgewinn: Man steigt abends mitten im Stadtzentrum ein, spart eine Hotelübernachtung und kommt am nächsten Morgen ausgeruht direkt am Zielbahnhof an.',
            'Auch der Komfort hat sich deutlich verbessert. Moderne Zuggenerationen bieten neben klassischen Sechser-Liegewagen nun auch kompakte Einzelkabinen mit eigenem Leselicht, Steckdose und abschließbarer Tür. „Früher schreckte viele Alleinreisende ab, sich ein enges Abteil mit fünf Fremden teilen zu müssen“, erklärt Bahnexpertin Katrin Sommer. Mit den neuen Mini-Kabinen sei die Privatsphäre endlich bezahlbar geworden.',
            'Trotz der hohen Nachfrage stehen die Betreiber weiterhin vor organisatorischen Hürden. Jedes europäische Land verwendet teils unterschiedliche Stromsysteme und Zugsicherungen, weshalb grenzüberschreitende Lokomotiven teuer sind. Außerdem müssen sich die nächtlichen Personenzüge die Schienen oft mit Güterzügen und nächtlichen Baustellen teilen, was gelegentlich zu Verspätungen führt. Dennoch rechnen Verkehrsforscher damit, dass das europäische Nachtzugnetz in den kommenden Jahren weiter wächst.',
          ],
          questions: [
            {
              id: 'b2-schlaf-v1-6',
              number: 6,
              question: 'Warum wurden vor etwa zehn Jahren viele Nachtzüge eingestellt?',
              options: {
                a: 'Wegen günstiger Flugangebote und hoher Betriebskosten für die Bahnen.',
                b: 'Weil die europäischen Staaten Nachtfahrten gesetzlich verboten hatten.',
                c: 'Weil alle Bahnhöfe nachts geschlossen werden mussten.',
              },
              correctKey: 'a',
              explanationDe:
                'Im ersten Absatz werden niedrige Preise von Billigfliegern und hohe Betriebskosten als Ursachen genannt.',
              explanationAr:
                'أُلغيت قطارات النوم سابقاً بسبب أسعار شركات الطيران المنخفضة وارتفاع تكاليف التشغيل.',
            },
            {
              id: 'b2-schlaf-v1-7',
              number: 7,
              question: 'Welchen praktischen Vorteil nennt der Text neben dem Klimaschutz?',
              options: {
                a: 'Man erhält an jedem Bahnhof ein kostenloses Fahrrad.',
                b: 'Man startet im Stadtzentrum, spart ein Hotel und reist im Schlaf.',
                c: 'Die Fahrkarten sind immer günstiger als der Nahverkehr.',
              },
              correctKey: 'b',
              explanationDe:
                'Im zweiten Absatz werden der zentrale Einstieg, die gesparte Hotelübernachtung und die Ankunft am Morgen hervorgehoben.',
              explanationAr:
                'بالإضافة لحماية المناخ، ينطلق المسافر من وسط المدينة ويوفر ليلة فندق ويصل صباحاً مباشرة إلى وجهته.',
            },
            {
              id: 'b2-schlaf-v1-8',
              number: 8,
              question: 'Was macht die neuen Schlafzüge für Alleinreisende attraktiver?',
              options: {
                a: 'Alle Abteile wurden in große offene Speisewagen umgebaut.',
                b: 'Kompakte, abschließbare Einzelkabinen bieten bezahlbare Privatsphäre.',
                c: 'Es dürfen nur noch Gruppen ab vier Personen mitfahren.',
              },
              correctKey: 'b',
              explanationDe:
                'Katrin Sommer betont im dritten Absatz die neuen Mini-Kabinen mit Privatsphäre für Alleinreisende.',
              explanationAr:
                'المقصورات الفردية الصغيرة القابلة للإغلاق وفرت للمسافرين بمفردهم خصوصية بسعر مناسب.',
            },
            {
              id: 'b2-schlaf-v1-9',
              number: 9,
              question: 'Wodurch entstehen bei Nachtzügen heute noch gelegentlich Verspätungen?',
              options: {
                a: 'Weil die Züge auf jedem Bahnhof eine Stunde auf Flugpassagiere warten.',
                b: 'Weil sie die Gleise nachts oft mit Güterverkehr und Bauarbeiten teilen.',
                c: 'Weil die Lokomotiven nachts nur halbe Geschwindigkeit fahren dürfen.',
              },
              correctKey: 'b',
              explanationDe:
                'Im vierten Absatz steht, dass sich Nachtzüge die Schienen mit Güterzügen und Baustellen teilen.',
              explanationAr:
                'تحدث التأخيرات أحياناً لأن قطارات النوم تتقاسم السكك ليلاً مع قطارات الشحن وأشغال الصيانة.',
            },
            {
              id: 'b2-schlaf-v1-10',
              number: 10,
              question: 'Wie schätzen Verkehrsforscher die Zukunft der europäischen Nachtzüge ein?',
              options: {
                a: 'Sie erwarten trotz bestehender Hürden einen weiteren Ausbau des Netzes.',
                b: 'Sie gehen davon aus, dass alle Verbindungen bis nächstes Jahr verschwinden.',
                c: 'Sie raten dazu, nur noch innerhalb einzelner Bundesländer nachts zu fahren.',
              },
              correctKey: 'a',
              explanationDe:
                'Der Schlusssatz sagt klar, dass Verkehrsforscher mit einem weiteren Wachstum des Netzes rechnen.',
              explanationAr:
                'يتوقع خبراء النقل استمرار توسع شبكة قطارات النوم الأوروبية رغم التحديات التقنية.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'b2-l3-tanzkurs',
    level: 'B2',
    part: 'lesen-3',
    titleDe: 'Tanzkurs',
    titleAr: 'دورة الرقص',
    subtitleDe: 'Anzeigen & Situationen rund um Tanzschulen, Kurse & Kultur',
    tags: ['Tanzkurs', 'Freizeit', 'Kurse', 'دورة الرقص', 'أوقات الفراغ'],
    versions: [
      {
        versionNumber: 1,
        versionLabel: 'Version 1',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-3',
          instructionDe:
            'Lesen Sie die zehn Situationen (11–20) und die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Wenn keine Anzeige passt, wählen Sie X.',
          instructionAr:
            'اقرأ المواقف العشرة (11–20) والإعلانات الاثني عشر (a–l)، ثم اختر الإعلان المناسب لكل موقف. إذا لم يناسب أي إعلان اختر X.',
          ads: [
            {
              key: 'a',
              title: 'Tanzschule Harmonie – Hochzeits-Crashkurs am Wochenende',
              text: 'In nur einem Samstag und Sonntag (je 14–17 Uhr) machen wir Brautpaare und Gäste fit für den Eröffnungswalzer und Discofox. Keine Vorkenntnisse nötig. Anmeldung paarweise, 79 € pro Person.',
            },
            {
              key: 'b',
              title: 'Salsa Sol – Solo & Partner-Abende für Singles',
              text: 'Kein fester Tanzpartner? Kein Problem! In unserem offenen Salsa-Grundkurs mittwochs ab 19:30 Uhr wechseln wir regelmäßig die Partner. Ideal für Einsteiger, die neue Leute kennenlernen möchten.',
            },
            {
              key: 'c',
              title: 'Ballettstudio Pirouette – Kindertanz ab 5 Jahren',
              text: 'Spielerische Rhythmus- und Haltungsschule für Kinder zwischen 5 und 10 Jahren. Immer dienstags und donnerstags um 16 Uhr. Kostenlose Probestunde nach telefonischer Voranmeldung.',
            },
            {
              key: 'd',
              title: 'Tango Argentino Club – Fortgeschrittene Technik & Milonga',
              text: 'Für Tänzerinnen und Tänzer mit mindestens zwei Jahren Tango-Erfahrung. Fokus auf Musikalität und freie Improvisation. Freitags 20–22 Uhr im Kulturhaus Süd.',
            },
            {
              key: 'e',
              title: 'Online-Tanzakademie „StepByStep“',
              text: 'Lernen Sie Standard- und Lateintänze flexibel zu Hause mit über 200 HD-Videos und persönlichem Feedback per Video-Upload. Jederzeit pausierbar, 14,90 € im Monat.',
            },
            {
              key: 'f',
              title: 'Senioren-Tanzcafé im Bürgerhaus Nord',
              text: 'Jeden Donnerstagnachmittag (15–18 Uhr) laden wir Menschen ab 60 zu Live-Musik, Kaffee und entspanntem Gesellschaftstanz ein. Kein Kurszwang, Eintritt 6 € inkl. Kaffee.',
            },
            {
              key: 'g',
              title: 'Urban Move Studio – Hip-Hop & Streetdance für Jugendliche',
              text: 'Coole Choreografien für 13- bis 18-Jährige! Training montags und mittwochs 17:30 Uhr. Am Semesterende steht ein gemeinsamer Bühnenauftritt auf dem Stadtfest an.',
            },
            {
              key: 'h',
              title: 'Volkshochschule – Orient- & Folkloretanz (Frauenkurs)',
              text: 'Traditionelle Kreistänze und moderne Elemente für Frauen jeden Alters. Gelenkschonendes Training für Haltung und Lebensfreude. 10 Termine dienstags vormittags, 65 €.',
            },
            {
              key: 'i',
              title: 'Tanzsportverein Schwarz-Gold – Turniertraining Latein',
              text: 'Ambitionierte Paare mit Wettbewerbserfahrung trainieren bei ehemaligen Landesmeistern für nationale Turniere. Vier Trainingseinheiten pro Woche, Probetraining nach Einladung.',
            },
            {
              key: 'j',
              title: 'Lindy Hop & Swing-Workshop im Sommerpark',
              text: 'Open-Air-Schnupperkurs für Anfänger jeden Sonntag im Juli bei gutem Wetter (11–13 Uhr) auf der Wiese am Stadtparksee. Teilnahme kostenlos, bequeme Schuhe mitbringen!',
            },
            {
              key: 'k',
              title: 'Tanzschule Taktgefühl – Barrierefreier Rollstuhltanz',
              text: 'Gemeinsame Kurse für Fußgänger und Rollstuhlfahrer aller Altersgruppen. Walzer, Cha-Cha-Cha und kreative Gruppenchoreografien. Samstags 11 Uhr, ebenerdiger Zugang.',
            },
            {
              key: 'l',
              title: 'Saalvermietung „Spiegelsaal Mitte“',
              text: 'Heller 120-m²-Tanzsaal mit Schwingboden, Musikanlage und großer Spiegelwand stundenweise für private Proben, Workshops oder Choreografie-Trainings zu mieten.',
            },
          ],
          situations: [
            {
              id: 'b2-tanz-v1-11',
              number: 11,
              text: 'Lukas und Miriam heiraten nächsten Monat und möchten an einem einzigen Wochenende schnell die wichtigsten Schritte für den Hochzeitstanz lernen.',
              correctAd: 'a',
              explanationDe:
                'Anzeige A bietet einen kompakten Wochenend-Crashkurs speziell für Brautpaare (Walzer & Discofox).',
              explanationAr:
                'الإعلان A يقدم دورة سريعة في عطلة نهاية الأسبوع خصيصاً للعرسان لتعلم رقصة الزفاف.',
            },
            {
              id: 'b2-tanz-v1-12',
              number: 12,
              text: 'Nadia arbeitet im Schichtdienst und kann nie an festen Wochentagen in eine Tanzschule gehen; sie möchte lieber zeitlich flexibel daheim üben.',
              correctAd: 'e',
              explanationDe:
                'Anzeige E („Online-Tanzakademie“) ermöglicht zeitlich flexibles Lernen zu Hause per Video.',
              explanationAr:
                'الإعلان E يوفر أكاديمية رقص عبر الإنترنت للتدرب في المنزل بمرونة تامة.',
            },
            {
              id: 'b2-tanz-v1-13',
              number: 13,
              text: 'Karim ist neu in der Stadt, hat keine Tanzpartnerin und sucht abends unter der Woche einen lockeren Salsa-Kurs für Anfänger.',
              correctAd: 'b',
              explanationDe:
                'Anzeige B ist ein Salsa-Grundkurs für Singles mittwochs abends mit regelmäßigem Partnerwechsel.',
              explanationAr:
                'الإعلان B مخصص للمبتدئين دون شريك ثابت مساء الأربعاء مع تبديل الشركاء للتعارف.',
            },
            {
              id: 'b2-tanz-v1-14',
              number: 14,
              text: 'Ihre 15-jährige Tochter liebt moderne Musik und möchte in einer Jugendgruppe Hip-Hop mit einem Auftritt vor Publikum trainieren.',
              correctAd: 'g',
              explanationDe:
                'Anzeige G richtet sich an 13- bis 18-Jährige mit Hip-Hop-Choreografien und Bühnenauftritt.',
              explanationAr:
                'الإعلان G موجه لليافعين من 13 إلى 18 سنة لتعلم الهيب هوب مع عرض على المسرح.',
            },
            {
              id: 'b2-tanz-v1-15',
              number: 15,
              text: 'Herr Bergmann (68) möchte keinen strengen Unterricht mehr besuchen, sondern nachmittags bei Kaffee und Live-Musik einfach mit anderen tanzen.',
              correctAd: 'f',
              explanationDe:
                'Anzeige F bietet genau das Senioren-Tanzcafé ab 60 mit Live-Musik und Kaffee ohne Kurszwang.',
              explanationAr:
                'الإعلان F يقدم مقهى رقص لكبار السن بعد الظهر مع موسيقى حية وقهوة دون التزام بدورة رسمية.',
            },
            {
              id: 'b2-tanz-v1-16',
              number: 16,
              text: 'Sie suchen eine kostenlose Möglichkeit, im Sommer am Sonntagvormittag draußen im Park einmal unverbindlich Swing auszuprobieren.',
              correctAd: 'j',
              explanationDe:
                'Anzeige J bietet im Juli sonntags von 11–13 Uhr einen kostenlosen Open-Air-Swing-Schnupperkurs im Park.',
              explanationAr:
                'الإعلان J يقدم حصة تجريبية مجانية في الهواء الطلق صباح الأحد في الحديقة.',
            },
            {
              id: 'b2-tanz-v1-17',
              number: 17,
              text: 'Eine selbstständige Tanzlehrerin sucht einen professionellen Raum mit Spiegeln, den sie für ein eigenes Wochenend-Seminar mieten kann.',
              correctAd: 'l',
              explanationDe:
                'Anzeige L vermietet einen Spiegelsaal mit Schwingboden und Musikanlage stundenweise für eigene Workshops.',
              explanationAr:
                'الإعلان L يتيح استئجار قاعة رقص مجهزة بمرايا وأرضية مناسبة بالساعة.',
            },
            {
              id: 'b2-tanz-v1-18',
              number: 18,
              text: 'Tobias sitzt im Rollstuhl und möchte samstags gemeinsam mit seiner Frau Standard- und Lateintänze erlernen.',
              correctAd: 'k',
              explanationDe:
                'Anzeige K bietet samstags barrierefreien Rollstuhltanz gemeinsam für Rollstuhlfahrer und Fußgänger.',
              explanationAr:
                'الإعلان K يقدم دورات رقص شاملة يوم السبت لمستخدمي الكراسي المتحركة وشركائهم.',
            },
            {
              id: 'b2-tanz-v1-19',
              number: 19,
              text: 'Sven sucht einen günstigen Flamenco-Anfängerkurs mit Live-Gitarrenbegleitung am Samstagabend.',
              correctAd: 'x',
              explanationDe:
                'Keine der Anzeigen a–l bietet einen Flamenco-Kurs mit Live-Gitarre am Samstagabend → Lösung X.',
              explanationAr:
                'لا يوجد أي إعلان يعرض دورة فلامنكو بمرافقة الغيتار مساء السبت، لذا الإجابة X.',
            },
            {
              id: 'b2-tanz-v1-20',
              number: 20,
              text: 'Eine junge Familie sucht einen Stepptanz-Kurs für ihre dreijährige Tochter.',
              correctAd: 'x',
              explanationDe:
                'Anzeige C ist erst ab 5 Jahren und kein Stepptanz; für Dreijährige gibt es kein passendes Angebot → Lösung X.',
              explanationAr:
                'الإعلان C يبدأ من سن 5 سنوات وليس رقصاً نقرياً، ولا يوجد عرض لطفلة بعمر ثلاث سنوات → الإجابة X.',
            },
          ],
        },
      },
      {
        versionNumber: 2,
        versionLabel: 'Version 2',
        estimatedMinutes: 15,
        source: 'builtin',
        payload: {
          kind: 'lesen-3',
          instructionDe:
            'Lesen Sie die zehn Situationen (11–20) und die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Wenn keine Anzeige passt, wählen Sie X.',
          instructionAr:
            'اقرأ المواقف العشرة (11–20) والإعلانات الاثني عشر (a–l)، ثم اختر الإعلان المناسب لكل موقف أو X إذا لم يناسب أي إعلان.',
          ads: [
            {
              key: 'a',
              title: 'Fitness & Dance „Zumba Power“',
              text: 'Schweißtreibendes Tanz-Workout zu lateinamerikanischen Rhythmen. Ohne Partner! Dienstags & donnerstags 18:30 Uhr, 10er-Karte für 85 €.',
            },
            {
              key: 'b',
              title: 'Traditionelle Tanzschule Weber – Schülerball-Kurs',
              text: 'Spezieller Jugendkurs (14–17 Jahre) für Walzer, Foxtrott und moderne Umgangsformen inklusive großem Abschlussball im Festsaal.',
            },
            {
              key: 'c',
              title: 'Kulturzentrum Ost – Irischer Stepptanz für Erwachsene',
              text: 'Anfängerkurs ab 18 Jahren: Schnelle Beinarbeit und mitreißende keltische Musik. Steppschuhe können im ersten Monat geliehen werden. Montags 19 Uhr.',
            },
            {
              key: 'd',
              title: 'Privatunterricht „Meisterklasse“',
              text: 'Individuelle Einzelstunden nach Ihrem Wunschtermin – ob für einen besonderen Auftritt oder gezielte Technikkorrektur. 65 € pro 60 Minuten.',
            },
            {
              key: 'e',
              title: 'Tanzshop „Elegance“ – Schuhe & Kleidung',
              text: 'Große Auswahl an rahmengenähten Tanzschuhen mit Chromledersohle, Trainingsbekleidung und Turnierkleidern. Fachberatung Mo–Sa in der Innenstadt.',
            },
            {
              key: 'f',
              title: 'Familien-Rhythmus am Samstagmorgen',
              text: 'Eltern und Kinder (3–6 Jahre) entdecken gemeinsam Musik, Bewegungsspiele und erste kleine Tänze. Samstags 10 Uhr im Stadtteilzentrum West.',
            },
            {
              key: 'g',
              title: 'Studierenden-Tanzkreis an der Uni',
              text: 'Günstiger Semesterkurs (25 €) für Studierende aller Fachrichtungen. Standard, Latein und Discofox jeden Mittwochabend in der Mensa-Aula.',
            },
            {
              key: 'h',
              title: 'Tanzreise nach Andalusien (7 Tage)',
              text: 'Verbinden Sie Urlaub mit täglich drei Stunden Flamenco-Unterricht in Sevilla! Flug, Boutique-Hotel und Halbpension inklusive. Für leicht Fortgeschrittene.',
            },
            {
              key: 'i',
              title: 'Bühnenprojekt „Modern Dance“ – Offenes Casting',
              text: 'Unser freies Tanztheater sucht ausdrucksstarke Laien mit zeitgenössischer Tanzerfahrung für eine Herbstproduktion. Proben ab August zweimal wöchentlich.',
            },
            {
              key: 'j',
              title: 'Mittagspausen-Stretch & Tanz (30 Min.)',
              text: 'Lockere Bewegungs- und Tanzeinheit von 12:30 bis 13:00 Uhr mitten im Geschäftsviertel. Keine Dusche nötig, lockere Bürokleidung genügt!',
            },
            {
              key: 'k',
              title: 'Ausbildung zum Tanzpädagogen (IHK-nah)',
              text: 'Berufsbegleitende zweijährige Weiterbildung am Wochenende für Menschen, die selbst Tanzkurse in Schulen oder Vereinen leiten möchten.',
            },
            {
              key: 'l',
              title: 'Oldie-Tanzabend im Stadthaus',
              text: 'Jeden ersten Samstag im Monat Musik der 70er, 80er und 90er Jahre. Kein Kurs, einfach tanzen und feiern ab 20 Uhr!',
            },
          ],
          situations: [
            {
              id: 'b2-tanz-v2-11',
              number: 11,
              text: 'Samira möchte sich nach der Arbeit sportlich auspowern, mag lateinamerikanische Musik und möchte ohne Tanzpartner trainieren.',
              correctAd: 'a',
              explanationDe:
                'Anzeige A („Zumba Power“) ist ein schweißtreibendes Tanz-Workout ohne Partner zu lateinamerikanischen Rhythmen.',
              explanationAr:
                'الإعلان A يقدم تمارين زومبا رياضية حماسية على إيقاعات لاتينية ودون الحاجة لشريك.',
            },
            {
              id: 'b2-tanz-v2-12',
              number: 12,
              text: 'Ein Student sucht für das neue Semester einen möglichst preiswerten Standard- und Lateinkurs.',
              correctAd: 'g',
              explanationDe:
                'Anzeige G richtet sich speziell an Studierende für nur 25 € pro Semester.',
              explanationAr:
                'الإعلان G مخصص لطلاب الجامعة برسوم مخفضة جداً (25 يورو للفصل).',
            },
            {
              id: 'b2-tanz-v2-13',
              number: 13,
              text: 'Herr Nowak sucht ein Fachgeschäft, in dem er hochwertige Tanzschuhe mit spezieller Ledersohle anprobieren und kaufen kann.',
              correctAd: 'e',
              explanationDe:
                'Anzeige E („Tanzshop Elegance“) verkauft Tanzschuhe mit Chromledersohle inklusive Fachberatung.',
              explanationAr:
                'الإعلان E هو متجر متخصص لبيع أحذية الرقص ذات النعل الجلدي مع استشارة متخصصة.',
            },
            {
              id: 'b2-tanz-v2-14',
              number: 14,
              text: 'Amina arbeitet in der Innenstadt und möchte in ihrer kurzen Mittagspause etwas Bewegung haben, ohne sich danach umziehen zu müssen.',
              correctAd: 'j',
              explanationDe:
                'Anzeige J bietet 30 Minuten Mittagspausen-Tanz im Geschäftsviertel in normaler Bürokleidung.',
              explanationAr:
                'الإعلان J يقدم حصة حركة ورقص لمدة 30 دقيقة في استراحة الغداء دون الحاجة لتغيير الملابس.',
            },
            {
              id: 'b2-tanz-v2-15',
              number: 15,
              text: 'Ein Ehepaar mit einem vierjährigen Sohn möchte am Samstagvormittag gemeinsam musikalische Bewegungsspiele machen.',
              correctAd: 'f',
              explanationDe:
                'Anzeige F ist ein Eltern-Kind-Kurs für Kinder von 3 bis 6 Jahren am Samstagmorgen.',
              explanationAr:
                'الإعلان F مخصص للآباء والأطفال بين 3 و6 سنوات صباح يوم السبت.',
            },
            {
              id: 'b2-tanz-v2-16',
              number: 16,
              text: 'Daniela tanzt seit Jahren hobbymäßig und möchte nun eine offizielle Qualifikation erwerben, um selbst Kurse zu unterrichten.',
              correctAd: 'k',
              explanationDe:
                'Anzeige K bietet eine berufsbegleitende Weiterbildung zur Tanzpädagogin.',
              explanationAr:
                'الإعلان K يقدم تكويناً مهنياً لمدة سنتين للتأهيل لتدريس دورات الرقص.',
            },
            {
              id: 'b2-tanz-v2-17',
              number: 17,
              text: 'Jonas möchte irischen Stepptanz ausprobieren, besitzt aber noch keine eigenen Steppschuhe.',
              correctAd: 'c',
              explanationDe:
                'Anzeige C bietet irischen Stepptanz für erwachsene Anfänger und verleiht im ersten Monat Schuhe.',
              explanationAr:
                'الإعلان C يقدم دورة رقص نقري أيرلندي للمبتدئين مع إمكانية استعارة الأحذية في الشهر الأول.',
            },
            {
              id: 'b2-tanz-v2-18',
              number: 18,
              text: 'Frau Lindner möchte ihren Jahresurlaub in Spanien mit einem Flamenco-Kurs verbinden.',
              correctAd: 'h',
              explanationDe:
                'Anzeige H kombiniert eine siebentägige Urlaubsreise nach Sevilla mit täglichem Flamenco-Unterricht.',
              explanationAr:
                'الإعلان H يجمع بين عطلة لمدة 7 أيام في إشبيلية بإسبانيا ودروس يومية للفلامنكو.',
            },
            {
              id: 'b2-tanz-v2-19',
              number: 19,
              text: 'Ein 16-jähriger Schüler möchte klassische Gesellschaftstänze lernen und am Ende an einem festlichen Abschlussball teilnehmen.',
              correctAd: 'b',
              explanationDe:
                'Anzeige B richtet sich an 14- bis 17-Jährige mit klassischem Tanzprogramm und Abschlussball.',
              explanationAr:
                'الإعلان B مخصص للشباب بين 14 و17 عاماً مع حفل تخرج راقص في نهاية الدورة.',
            },
            {
              id: 'b2-tanz-v2-20',
              number: 20,
              text: 'Markus sucht ein kostenloses Video-Archiv für historischen Barocktanz im Internet.',
              correctAd: 'x',
              explanationDe:
                'Keine Anzeige bietet ein kostenloses Online-Archiv für Barocktanz an → Lösung X.',
              explanationAr:
                'لا يوجد أي إعلان يوفر أرشيف فيديو مجاني لرقص الباروك التاريخي → الإجابة X.',
            },
          ],
        },
      },
    ],
  },
];
