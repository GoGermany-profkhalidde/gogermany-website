import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil2Topic,
  type HoerenTeil2TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const TEIL2_SEEDS_PART6: HoerenTeil2TopicSeed[] = [
  // =========================================================================
  // 64 Dr. Lenz (Key: 46 F, 47 F, 48 F, 49 R, 50 F, 51 F, 52 F, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 64,
    tocTitle: 'Dr. Lenz',
    subtitleAr: 'الدكتورة لينتس · مشروع المدرسة المستقبلية «Lern-Zukunft» والتعلم الذاتي',
    guestName: 'Frau Dr. Lenz',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Frau Dr. Lenz spricht aus ihrem ruhigen Büro.',
        solution: false,
        question:
          'Frau Dr. Lenz, im Hintergrund höre ich Kinderlachen und lebhaftes Stimmengewirr — Sie rufen uns gerade gar nicht aus einem stillen Büro an, oder?',
        answer:
          'Stimmt genau! Ich stehe hier mitten auf dem belebten Schulhof zwischen den Lerninseln und nicht in einem ruhigen Büro.',
        evidenceQuote:
          'Ich stehe hier mitten auf dem belebten Schulhof zwischen den Lerninseln und nicht in einem ruhigen Büro',
        explanationDe:
          'Falsch: Frau Dr. Lenz spricht vom lebhaften Schulhof aus, nicht aus einem ruhigen Büro.',
        explanationAr:
          'خطأ: تتحدث الدكتورة لينتس من ساحة المدرسة المليئة بالحيوية وليس من مكتب هادئ.',
      },
      {
        number: 47,
        statement:
          'Das Projekt „Lern-Zukunft“ läuft erst seit wenigen Wochen.',
        solution: false,
        question:
          'Steckt Ihr Schulmodell „Lern-Zukunft“ eigentlich noch ganz in den Kinderschuhen und läuft erst seit ein paar Wochen?',
        answer:
          'Nein, wir haben längst eine solide Basis: Das Projekt „Lern-Zukunft“ läuft inzwischen bereits seit über vier Jahren sehr erfolgreich.',
        evidenceQuote:
          'Das Projekt „Lern-Zukunft“ läuft inzwischen bereits seit über vier Jahren',
        explanationDe:
          'Falsch: Das Projekt läuft schon seit über vier Jahren, nicht erst seit wenigen Wochen.',
        explanationAr:
          'خطأ: يعمل مشروع «Lern-Zukunft» منذ أكثر من أربع سنوات وليس منذ أسابيع قليلة.',
      },
      {
        number: 48,
        statement: 'Es gibt für die Schüler keine Anwesenheitspflicht.',
        solution: false,
        question:
          'Bei so viel Freiheit im Lernplan — dürfen die Jugendlichen selbst entscheiden, ob sie überhaupt erscheinen?',
        answer:
          'Nein, so läuft es nicht: Selbstverständlich gilt bei uns eine klare Anwesenheitspflicht, nur innerhalb des Schultags teilen sich die Schüler ihre Lernblöcke flexibel ein.',
        evidenceQuote:
          'Selbstverständlich gilt bei uns eine klare Anwesenheitspflicht',
        explanationDe:
          'Falsch: Es besteht weiterhin eine klare Anwesenheitspflicht.',
        explanationAr:
          'خطأ: يوجد التزام واضح بالحضور، ولكن الطلاب ينظمون حصصهم بمرونة خلال اليوم الدراسي.',
      },
      {
        number: 49,
        statement:
          'Feedbackgespräche ersetzen die klassischen Schulnoten.',
        solution: true,
        question: 'Wie erfahren die Schülerinnen und Schüler ohne Zensuren, wo sie stehen?',
        answer:
          'Bei uns ersetzen ausführliche, regelmäßige Feedbackgespräche zwischen Lehrkraft und Schülern die klassischen Schulnoten von eins bis sechs.',
        evidenceQuote:
          'ersetzen ausführliche, regelmäßige Feedbackgespräche zwischen Lehrkraft und Schülern die klassischen Schulnoten',
        explanationDe:
          'Richtig: Anstelle klassischer Zensuren finden regelmäßige Feedbackgespräche statt.',
        explanationAr:
          'صحيح: تحل جلسات التقييم والملاحظات التفصيلية محل الدرجات المدرسية التقليدية.',
      },
      {
        number: 50,
        statement:
          'Lehrer halten weiterhin überwiegend Frontalunterricht.',
        solution: false,
        question:
          'Stehen die Lehrkräfte bei Ihnen dennoch die meiste Zeit vorn an der Tafel im Frontalunterricht?',
        answer:
          'Nein, der klassische Frontalunterricht ist bei uns die absolute Ausnahme — unsere Lehrkräfte agieren überwiegend als Lerncoaches in kleinen Projektgruppen.',
        evidenceQuote:
          'der klassische Frontalunterricht ist bei uns die absolute Ausnahme',
        explanationDe:
          'Falsch: Lehrkräfte arbeiten überwiegend als Lerncoaches statt im Frontalunterricht.',
        explanationAr:
          'خطأ: التدريس التلقيني التقليدي نادر جداً، إذ يعمل المعلمون كموجهين في مجموعات صغيرة.',
      },
      {
        number: 51,
        statement: 'Alle Eltern befürworteten das Konzept von Anfang an.',
        solution: false,
        question:
          'Waren sämtliche Eltern sofort Feuer und Flamme für diesen mutigen Neustart?',
        answer:
          'Keineswegs! Gerade am Anfang gab es eine ganze Reihe sehr skeptischer Eltern, die Angst hatten, ihre Kinder könnten ohne Noten weniger leisten.',
        evidenceQuote:
          'Gerade am Anfang gab es eine ganze Reihe sehr skeptischer Eltern',
        explanationDe:
          'Falsch: Anfangs waren viele Eltern skeptisch, nicht alle befürworteten das Konzept sofort.',
        explanationAr:
          'خطأ: لم يؤيد جميع الآباء الفكرة منذ البداية، بل كان كثير منهم متشككين في الأول.',
      },
      {
        number: 52,
        statement: 'Die Schule wurde rein aus Staatsmitteln finanziert.',
        solution: false,
        question:
          'Hat das Land den gesamten Aufbau Ihrer Modellschule allein aus Steuergeldern bezahlt?',
        answer:
          'Nein, allein aus Staatsmitteln hätten wir das nie geschafft: Neben staatlichen Zuschüssen haben private Stiftungen und lokale Fördervereine einen großen Teil finanziert.',
        evidenceQuote:
          'Neben staatlichen Zuschüssen haben private Stiftungen und lokale Fördervereine einen großen Teil finanziert',
        explanationDe:
          'Falsch: Die Schule wurde nicht rein staatlich, sondern auch durch Stiftungen und Förderer finanziert.',
        explanationAr:
          'خطأ: لم تُموَّل المدرسة من أموال الدولة فقط، بل ساهمت مؤسسات وجمعيات دعم محلية.',
      },
      {
        number: 53,
        statement: 'Das Interesse am Schulmodell hat zugenommen.',
        solution: true,
        question: 'Wie entwickeln sich aktuell die Anmeldezahlen bei Ihnen?',
        answer:
          'Wir freuen uns riesig: Seit sich die guten Abschlüsse herumgesprochen haben, hat das Interesse an unserem Schulmodell enorm zugenommen und wir haben lange Wartelisten.',
        evidenceQuote:
          'hat das Interesse an unserem Schulmodell enorm zugenommen',
        explanationDe:
          'Richtig: Das Interesse an diesem Schulmodell ist deutlich gestiegen.',
        explanationAr: 'صحيح: ازداد الإقبال والاهتمام بهذا النموذج المدرسي بشكل ملحوظ.',
      },
      {
        number: 54,
        statement: 'Das Konzept verlangt viel Selbstorganisation.',
        solution: true,
        question:
          'Ist diese offene Lernform eigentlich für jeden Jugendlichen sofort leicht?',
        answer:
          'Es braucht Eingewöhnung, denn das Konzept verlangt den Schülerinnen und Schülern von Beginn an ein hohes Maß an Selbstorganisation und Eigenverantwortung ab.',
        evidenceQuote:
          'das Konzept verlangt den Schülerinnen und Schülern von Beginn an ein hohes Maß an Selbstorganisation',
        explanationDe:
          'Richtig: Die Schüler müssen viel Selbstorganisation mitbringen bzw. erlernen.',
        explanationAr:
          'صحيح: يتطلب هذا النظام قدراً كبيراً من التنظيم الذاتي وتحمل المسؤولية.',
      },
      {
        number: 55,
        statement:
          'Frau Dr. Lenz blickt trotz Stress positiv in die Zukunft.',
        solution: true,
        question:
          'Die Leitung so einer Modellschule kostet sicher viel Kraft. Wie fühlen Sie sich mit Blick auf die nächsten Jahre?',
        answer:
          'Es ist zweifellos oft stressig und arbeitsreich, aber wenn ich die motivierten Kinder sehe, blicke ich trotz allem Stress rundum positiv in die Zukunft.',
        evidenceQuote:
          'blicke ich trotz allem Stress rundum positiv in die Zukunft',
        explanationDe:
          'Richtig: Trotz der hohen Belastung schaut sie optimistisch in die Zukunft.',
        explanationAr:
          'صحيح: تنظر الدكتورة لينتس بتفاؤل وإيجابية إلى المستقبل رغم ضغط العمل.',
      },
    ],
  },

  // =========================================================================
  // 65 Frau Seidel (Key: 46 F, 47 R, 48 F, 49 F, 50 F, 51 R, 52 F, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 65,
    tocTitle: 'Frau Seidel',
    subtitleAr: 'السيدة زايدل · أشغال السكك الحديدية وإدارة حركة المسافرين في المحطة',
    guestName: 'Frau Seidel',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Frau Seidel erledigt ihre Arbeit überwiegend am Schreibtisch.',
        solution: false,
        question:
          'Frau Seidel, Sie koordinieren die Fahrgastbetreuung am Hauptbahnhof. Verbringen Sie Ihren Arbeitstag meist im Büro am Schreibtisch?',
        answer:
          'Ganz im Gegenteil! Ich bin fast den ganzen Tag draußen auf den Bahnsteigen unterwegs und spreche direkt mit Reisenden — am Schreibtisch sitze ich kaum.',
        evidenceQuote:
          'Ich bin fast den ganzen Tag draußen auf den Bahnsteigen unterwegs',
        explanationDe:
          'Falsch: Sie arbeitet überwiegend draußen auf den Bahnsteigen, nicht am Schreibtisch.',
        explanationAr:
          'خطأ: تقضي السيدة زايدل معظم يومها على أرصفة المحطة ولا تعمل غالباً خلف المكتب.',
      },
      {
        number: 47,
        statement:
          'Die Bauarbeiten fallen in eine stark frequentierte Zeit.',
        solution: true,
        question:
          'Warum sorgen die aktuellen Gleisbauarbeiten gerade jetzt für so viel Aufregung?',
        answer:
          'Weil die Bauarbeiten ausgerechnet in die stark frequentierte Hauptreisezeit mit vollen Zügen und vielen Urlaubern fallen.',
        evidenceQuote:
          'Weil die Bauarbeiten ausgerechnet in die stark frequentierte Hauptreisezeit mit vollen Zügen und vielen Urlaubern fallen',
        explanationDe:
          'Richtig: Die Bauarbeiten finden in einer Phase mit sehr hohem Fahrgastaufkommen statt.',
        explanationAr:
          'صحيح: تتزامن أعمال الصيانة مع فترة ذروة السفر وكثافة الركاب.',
      },
      {
        number: 48,
        statement:
          'Die aktuellen Probleme betreffen ausschließlich den Regionalverkehr.',
        solution: false,
        question:
          'Sind von den Umleitungen und Verspätungen nur die Regionalbahnen betroffen?',
        answer:
          'Leider nein, nicht nur der Regionalverkehr leidet: Auch zahlreiche ICE- und Fernverkehrszüge müssen umgeleitet werden oder fallen teilweise aus.',
        evidenceQuote:
          'Auch zahlreiche ICE- und Fernverkehrszüge müssen umgeleitet werden oder fallen teilweise aus',
        explanationDe:
          'Falsch: Neben dem Regionalverkehr ist auch der Fernverkehr betroffen.',
        explanationAr:
          'خطأ: لا تقتصر المشكلات على القطارات الإقليمية فقط، بل تشمل أيضاً قطارات المسافات الطويلة ICE.',
      },
      {
        number: 49,
        statement: 'Der Ersatzverkehr erfolgt ausschließlich mit Bussen.',
        solution: false,
        question:
          'Werden alle gestrandeten Fahrgäste auf dem gesperrten Abschnitt ausschließlich per Bus befördert?',
        answer:
          'Nein, neben den regulären Ersatzbussen setzen wir auf Nebenstrecken zusätzlich S-Bahnen und bei späten Anschlüssen sogar Großraumtaxis ein.',
        evidenceQuote:
          'setzen wir auf Nebenstrecken zusätzlich S-Bahnen und bei späten Anschlüssen sogar Großraumtaxis ein',
        explanationDe:
          'Falsch: Neben Bussen kommen auch S-Bahnen und Taxis zum Einsatz.',
        explanationAr:
          'خطأ: لا يعتمد النقل البديل على الحافلات فقط، بل يشمل قطارات S-Bahn وسيارات أجرة أيضاً.',
      },
      {
        number: 50,
        statement:
          'Geschäftsreisende bleiben von den Störungen weitgehend unbeeinträchtigt.',
        solution: false,
        question:
          'Kommen wenigstens Geschäftsreisende auf den Hauptachsen pünktlich ans Ziel?',
        answer:
          'Nein, leider trifft es gerade Geschäftsreisende besonders hart, weil viele wichtige morgendliche Schnellverbindungen zwischen den Metropolen deutlich länger dauern.',
        evidenceQuote:
          'leider trifft es gerade Geschäftsreisende besonders hart',
        explanationDe:
          'Falsch: Auch Geschäftsreisende sind stark von den Störungen betroffen.',
        explanationAr:
          'خطأ: يتأثر مسافرو الأعمال بشدة من الاضطرابات وتأخر الرحلات الصباحية.',
      },
      {
        number: 51,
        statement:
          'Einschränkungen wirken sich nicht auf alle Freizeitangebote gleichermaßen aus.',
        solution: true,
        question: 'Leidet jetzt der gesamte Tagestourismus in der Region?',
        answer:
          'Das ist sehr unterschiedlich: Während Ausflüge an die Küste erschwert sind, bleiben die Naherholungsgebiete im Süden völlig problemlos erreichbar — die Einschränkungen treffen also längst nicht alle Freizeitangebote gleichermaßen.',
        evidenceQuote:
          'die Einschränkungen treffen also längst nicht alle Freizeitangebote gleichermaßen',
        explanationDe:
          'Richtig: Manche Freizeitziele sind gut erreichbar, andere stärker eingeschränkt.',
        explanationAr:
          'صحيح: لا تؤثر القيود المرورية على جميع الأنشطة الترفيهية بالدرجة نفسها.',
      },
      {
        number: 52,
        statement:
          'Man erwartet eine vollständige Rückkehr zum Normalbetrieb.',
        solution: false,
        question:
          'Läuft ab kommendem Montag wieder alles zu hundert Prozent im regulären Fahrplan?',
        answer:
          'Nein, eine vollständige Rückkehr zum Normalbetrieb erwarten wir noch nicht — einzelne Baustellen und Geschwindigkeitsbegrenzungen bleiben bis zum Herbst bestehen.',
        evidenceQuote:
          'eine vollständige Rückkehr zum Normalbetrieb erwarten wir noch nicht',
        explanationDe:
          'Falsch: Ein vollständiger Normalbetrieb wird vorerst noch nicht erwartet.',
        explanationAr:
          'خطأ: لا يُتوقع حالياً العودة الكاملة للتشغيل الاعتيادي بسبب استمرار بعض الأعمال.',
      },
      {
        number: 53,
        statement:
          'Die Situation ist im Vergleich zum letzten Wochenende deutlich entspannter.',
        solution: false,
        question:
          'Hat sich die Lage auf den Bahnsteigen im Vergleich zum vergangenen Wochenende spürbar beruhigt?',
        answer:
          'Eher im Gegenteil: Durch den Ferienstart in zwei weiteren Bundesländern ist es heute noch voller und angespannter als letztes Wochenende.',
        evidenceQuote:
          'ist es heute noch voller und angespannter als letztes Wochenende',
        explanationDe:
          'Falsch: Die Lage ist heute sogar noch angespannter als am letzten Wochenende.',
        explanationAr:
          'خطأ: الوضع اليوم أكثر ازدحاماً وتوتراً مقارنة بنهاية الأسبوع الماضي.',
      },
      {
        number: 54,
        statement:
          'Vergleichbare Situationen traten früher nie während der Ferien auf.',
        solution: false,
        question:
          'Gab es früher eigentlich niemals größere Gleisbaustellen mitten in den Ferien?',
        answer:
          'Doch, natürlich! Große Sanierungen wurden schon früher regelmäßig in die Ferien gelegt, weil dann weniger Berufspendler unterwegs sind.',
        evidenceQuote:
          'Große Sanierungen wurden schon früher regelmäßig in die Ferien gelegt',
        explanationDe:
          'Falsch: Auch früher wurden große Bauarbeiten regelmäßig während der Ferien durchgeführt.',
        explanationAr:
          'خطأ: كانت أعمال الصيانة الكبرى تُنفَّذ في الماضي أيضاً خلال العطلات بشكل متكرر.',
      },
      {
        number: 55,
        statement:
          'Trotz der Belastung ist Frau Seidel mit ihrer Arbeit zufrieden.',
        solution: true,
        question:
          'Verlieren Sie bei so viel Hektik und verärgerten Fahrgästen nicht manchmal die Lust an Ihrem Beruf?',
        answer:
          'Überhaupt nicht! Wenn ich jemandem einen Anschluss rette und ein ehrliches Dankeschön bekomme, weiß ich, warum ich trotz der Belastung sehr zufrieden mit meiner Arbeit bin.',
        evidenceQuote:
          'trotz der Belastung sehr zufrieden mit meiner Arbeit bin',
        explanationDe:
          'Richtig: Frau Seidel mag ihre Arbeit trotz des Stresses sehr.',
        explanationAr:
          'صحيح: تشعر السيدة زايدل بالرضا عن عملها رغم الضغوط اليومية.',
      },
    ],
  },

  // =========================================================================
  // 66 Jonas (Key: 46 R, 47 R, 48 R, 49 R, 50 R, 51 F, 52 R, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 66,
    tocTitle: 'Jonas',
    subtitleAr: 'يوناس · تأسيس شركة ناشئة لإعادة التدوير وتحديات البداية بدون تمويل',
    guestName: 'Jonas',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Zu Studienbeginn hatte Jonas keinerlei Gründungsabsichten.',
        solution: true,
        question:
          'Jonas, du leitest heute ein innovatives Recycling-Start-up. Wolltest du schon zu Beginn deines Studiums Unternehmer werden?',
        answer:
          'Überhaupt nicht! Zu Studienbeginn hatte ich keinerlei Gründungsabsichten und wollte später einfach eine ruhige Ingenieursstelle in einem großen Konzern.',
        evidenceQuote:
          'Zu Studienbeginn hatte ich keinerlei Gründungsabsichten',
        explanationDe:
          'Richtig: Am Anfang des Studiums plante er überhaupt nicht, eine Firma zu gründen.',
        explanationAr:
          'صحيح: لم تكن لدى يوناس أي نية لتأسيس شركة عند بداية دراسته الجامعية.',
      },
      {
        number: 47,
        statement:
          'Der Impuls für das Projekt entstand in einem obligatorischen Seminar.',
        solution: true,
        question: 'Wie kam dir dann überhaupt die zündende Idee?',
        answer:
          'Der entscheidende Impuls entstand ganz unerwartet in einem obligatorischen Pflichtseminar über Kreislaufwirtschaft, das ich eigentlich nur für die Scheine belegt hatte.',
        evidenceQuote:
          'Der entscheidende Impuls entstand ganz unerwartet in einem obligatorischen Pflichtseminar',
        explanationDe:
          'Richtig: Ein Pflichtseminar gab den Anstoß zu seinem Projekt.',
        explanationAr:
          'صحيح: انطلقت الشرارة الأولى للمشروع خلال ندوة دراسية إلزامية في الجامعة.',
      },
      {
        number: 48,
        statement: 'Jonas startete ohne anfängliche finanzielle Hilfe.',
        solution: true,
        question:
          'Standen direkt am ersten Tag Investoren oder Fördergelder bereit?',
        answer:
          'Nein, leider nicht — ich startete komplett ohne anfängliche finanzielle Hilfe und habe meine ersten Prototypen aus eigenen Ersparnissen vom Nebenjob bezahlt.',
        evidenceQuote:
          'ich startete komplett ohne anfängliche finanzielle Hilfe',
        explanationDe:
          'Richtig: Am Anfang erhielt er keinerlei finanzielle Unterstützung von außen.',
        explanationAr:
          'صحيح: بدأ يوناس مشروعه من دون أي مساعدة مالية خارجية في البداية.',
      },
      {
        number: 49,
        statement:
          'Die Maschinennutzung war für Jonas nicht kostenpflichtig.',
        solution: true,
        question:
          'Wie konntest du dir dann die teuren Fräs- und Prüfmaschinen für die Prototypen leisten?',
        answer:
          'Ein Professor erlaubte mir, abends die Laborwerkstatt der Universität zu nutzen — die Maschinennutzung war dort für mich komplett kostenlos.',
        evidenceQuote:
          'die Maschinennutzung war dort für mich komplett kostenlos',
        explanationDe:
          'Richtig: Er durfte die Maschinen an der Uni gratis nutzen.',
        explanationAr:
          'صحيح: كان استخدام الآلات في مختبر الجامعة مجانياً تماماً بالنسبة له.',
      },
      {
        number: 50,
        statement:
          'Die Lieferauflagen der Stadtwerke zwangen Jonas zur Studienpause.',
        solution: true,
        question: 'Warum hast du dein Studium mitten im fünften Semester unterbrochen?',
        answer:
          'Als wir den ersten Großauftrag bekamen, stellten die Stadtwerke sehr strenge Lieferauflagen und Fristen — die zwangen mich dazu, eine offizielle Studienpause einzulegen.',
        evidenceQuote:
          'stellten die Stadtwerke sehr strenge Lieferauflagen und Fristen — die zwangen mich dazu, eine offizielle Studienpause einzulegen',
        explanationDe:
          'Richtig: Wegen der strengen Lieferauflagen der Stadtwerke musste er das Studium pausieren.',
        explanationAr:
          'صحيح: أجبرته شروط التسليم الصارمة من هيئة المرافق البلدية على إيقاف دراسته مؤقتاً.',
      },
      {
        number: 51,
        statement:
          'Beide Elternteile begrüßten seine Studienpause gleichermaßen.',
        solution: false,
        question:
          'Haben deine Mutter und dein Vater diesen mutigen Schritt beide begeistert unterstützt?',
        answer:
          'Nein, da waren sie völlig unterschiedlicher Meinung: Mein Vater fand den Mut toll, aber meine Mutter machte sich riesige Sorgen und war anfangs strikt gegen die Studienpause.',
        evidenceQuote:
          'meine Mutter machte sich riesige Sorgen und war anfangs strikt gegen die Studienpause',
        explanationDe:
          'Falsch: Die Eltern reagierten unterschiedlich; die Mutter war zunächst dagegen.',
        explanationAr:
          'خطأ: لم يرحّب الوالدان بالقرار على حد سواء، إذ عارضت والدته إيقاف الدراسة بشدة في البداية.',
      },
      {
        number: 52,
        statement:
          'Die Anfangshalle bot äußerst schlechte Arbeitsbedingungen.',
        solution: true,
        question: 'Wie sah eure allererste eigene Werkhalle aus?',
        answer:
          'Ehrlich gesagt katastrophal: Keine Heizung, undichtes Dach und kaum Tageslicht — unsere Anfangshalle bot wirklich äußerst schlechte Arbeitsbedingungen.',
        evidenceQuote:
          'unsere Anfangshalle bot wirklich äußerst schlechte Arbeitsbedingungen',
        explanationDe:
          'Richtig: Die Arbeitsbedingungen in der ersten Halle waren sehr schlecht.',
        explanationAr:
          'صحيح: كانت ظروف العمل في القاعة الأولى سيئة للغاية (بلا تدفئة وسقف يسرّب الماء).',
      },
      {
        number: 53,
        statement:
          'Jonas’ aktuelles Einkommen liegt unter den verbreiteten Erwartungen.',
        solution: true,
        question:
          'Viele glauben, Start-up-Gründer werden sofort reich. Wie sieht es bei dir finanziell heute aus?',
        answer:
          'Da muss ich viele enttäuschen: Wir reinvestieren fast jeden Euro in die Firma, sodass mein aktuelles Einkommen deutlich unter dem liegt, was die meisten erwarten.',
        evidenceQuote:
          'mein aktuelles Einkommen deutlich unter dem liegt, was die meisten erwarten',
        explanationDe:
          'Richtig: Er verdient derzeit weniger, als Außenstehende meist annehmen.',
        explanationAr:
          'صحيح: دخله الحالي أقل بكثير من التوقعات الشائعة لدى الناس عن مؤسسي الشركات الناشئة.',
      },
      {
        number: 54,
        statement:
          'Sein Unternehmen recycelt inzwischen auch Textilabfälle.',
        solution: false,
        question:
          'Verarbeitet eure Anlage mittlerweile neben Kunststoffen auch alte Kleidung und Textilabfälle?',
        answer:
          'Nein, daran forschen wir höchstens gedanklich für irgendwann — aktuell bleiben wir rein bei technischen Industriekunststoffen und recyceln noch keine Textilabfälle.',
        evidenceQuote: 'recyceln noch keine Textilabfälle',
        explanationDe:
          'Falsch: Textilabfälle werden bisher noch nicht recycelt.',
        explanationAr:
          'خطأ: لا تعيد شركته تدوير نفايات المنسوجات حالياً، بل تقتصر على البلاستيك الصناعي.',
      },
      {
        number: 55,
        statement:
          'Jonas möchte junge Initiativen durch Schulungen unterstützen.',
        solution: true,
        question:
          'Welche Pläne hast du neben dem Tagesgeschäft für die nächsten Jahre?',
        answer:
          'Mir liegt viel daran, mein Wissen weiterzugeben — ich möchte junge Nachhaltigkeits-Initiativen künftig gezielt durch praxisnahe Schulungen und Workshops unterstützen.',
        evidenceQuote:
          'möchte junge Nachhaltigkeits-Initiativen künftig gezielt durch praxisnahe Schulungen und Workshops unterstützen',
        explanationDe:
          'Richtig: Er plant Schulungen zur Förderung junger Initiativen.',
        explanationAr:
          'صحيح: يرغب يوناس في دعم المبادرات الشبابية عبر تقديم دورات تدريبية عملية.',
      },
    ],
  },

  // =========================================================================
  // 67 Laura (Key: 46 R, 47 R, 48 F, 49 R, 50 F, 51 R, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 67,
    tocTitle: 'Laura',
    subtitleAr: 'لورا · الانتقال من وكالة الإعلانات في المدينة إلى الحياة في المزرعة',
    guestName: 'Laura',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Laura arbeitete früher in einer Werbeagentur.',
        solution: true,
        question:
          'Laura, du betreibst heute einen kleinen Bauernhof auf dem Land. Was war denn dein früherer Job in der Großstadt?',
        answer:
          'Ich habe fast acht Jahre lang als Konzepterin in einer hektischen Werbeagentur mitten in Hamburg gearbeitet.',
        evidenceQuote:
          'in einer hektischen Werbeagentur mitten in Hamburg gearbeitet',
        explanationDe:
          'Richtig: Vor dem Umzug aufs Land arbeitete Laura in einer Werbeagentur.',
        explanationAr: 'صحيح: عملت لورا سابقاً في وكالة إعلانات بالمدينة.',
      },
      {
        number: 47,
        statement: 'Der Gedanke ans Landleben kam ihr während eines Urlaubs.',
        solution: true,
        question: 'Wann ist bei dir der Wunsch entstanden, alles zu ändern?',
        answer:
          'Ganz konkret während eines zweiwöchigen Urlaubs auf einem Biohof im Allgäu: Dort kam mir zum ersten Mal ernsthaft der Gedanke ans eigene Landleben.',
        evidenceQuote:
          'während eines zweiwöchigen Urlaubs auf einem Biohof im Allgäu: Dort kam mir zum ersten Mal ernsthaft der Gedanke ans eigene Landleben',
        explanationDe:
          'Richtig: Die Idee für das Leben auf dem Land entstand in einem Urlaub.',
        explanationAr:
          'صحيح: خطرت لها فكرة العيش في الريف لأول مرة خلال عطلة قضتها في مزرعة.',
      },
      {
        number: 48,
        statement: 'Ihre Eltern fanden ihre Entscheidung sofort gut.',
        solution: false,
        question:
          'Haben deine Eltern gleich applaudiert, als du deine Kündigung verkündet hast?',
        answer:
          'Leider gar nicht: Meine Eltern waren erst einmal schockiert und hielten meinen Ausstieg aus dem sicheren Agenturjob für völlig verrückt.',
        evidenceQuote:
          'Meine Eltern waren erst einmal schockiert und hielten meinen Ausstieg aus dem sicheren Agenturjob für völlig verrückt',
        explanationDe:
          'Falsch: Die Eltern waren anfangs entsetzt und fanden die Entscheidung nicht sofort gut.',
        explanationAr:
          'خطأ: لم يؤيد والداها القرار فوراً، بل أُصيبا بالصدمة في البداية.',
      },
      {
        number: 49,
        statement: 'Ihr Partner unterstützte sie bei der Veränderung.',
        solution: true,
        question: 'Wie stand dein Lebensgefährte zu dem großen Umzug?',
        answer:
          'Er war mein größter Rückhalt: Mein Partner hat mich von Anfang an voll unterstützt und sogar seine Arbeit auf Homeoffice umgestellt, damit wir gemeinsam rausziehen konnten.',
        evidenceQuote:
          'Mein Partner hat mich von Anfang an voll unterstützt',
        explanationDe:
          'Richtig: Ihr Partner stand hinter ihr und unterstützte den Neuanfang.',
        explanationAr:
          'صحيح: دعمها شريكها منذ البداية في قرار الانتقال والتغيير.',
      },
      {
        number: 50,
        statement: 'Laura hat sich vor dem Umzug nicht vorbereitet.',
        solution: false,
        question:
          'Bist du völlig blauäugig und ohne jede Vorbereitung auf den Hof gezogen?',
        answer:
          'Nein, auf keinen Fall! Ich habe mich fast zwei Jahre lang intensiv vorbereitet, Wochenendkurse in Landwirtschaft besucht und einen genauen Finanzplan erstellt.',
        evidenceQuote:
          'Ich habe mich fast zwei Jahre lang intensiv vorbereitet',
        explanationDe:
          'Falsch: Sie bereitete sich rund zwei Jahre lang gründlich auf das Hofleben vor.',
        explanationAr:
          'خطأ: لم تنتقل دون تحضير، بل استعدت بجدية لمدة عامين عبر دورات وتخطيط مالي.',
      },
      {
        number: 51,
        statement: 'Der Start auf dem Hof war körperlich belastend.',
        solution: true,
        question: 'Wie hast du die ersten Monate nach der Übernahme erlebt?',
        answer:
          'Ich hatte jeden Abend Muskelkater bis in die Fingerspitzen — vom Schreibtisch direkt in den Stall und aufs Feld, das war am Start körperlich extrem belastend.',
        evidenceQuote: 'das war am Start körperlich extrem belastend',
        explanationDe:
          'Richtig: Die körperliche Umstellung am Anfang war sehr anstrengend.',
        explanationAr:
          'صحيح: كانت البداية في المزرعة مرهقة جداً من الناحية الجسدية.',
      },
      {
        number: 52,
        statement: 'Auf ihrem Hof betreibt Laura Tierhaltung.',
        solution: true,
        question: 'Baut ihr auf eurem Hof nur Gemüse an oder habt ihr auch Tiere?',
        answer:
          'Neben dem Gemüsegarten betreiben wir auch artgerechte Tierhaltung mit Hühnern, Schafen und einigen Milchziegen.',
        evidenceQuote:
          'betreiben wir auch artgerechte Tierhaltung mit Hühnern, Schafen und einigen Milchziegen',
        explanationDe:
          'Richtig: Laura hält verschiedene Nutztiere auf ihrem Hof.',
        explanationAr:
          'صحيح: تمارس لورا تربية الحيوانات في مزرعتها مثل الدجاج والأغنام والماعز.',
      },
      {
        number: 53,
        statement:
          'Sie führt einen kleinen Hofladen mit regionalen Lebensmitteln.',
        solution: false,
        question:
          'Können Ausflügler am Wochenende direkt in einem eigenen Hofladen bei dir einkaufen?',
        answer:
          'Einen eigenen Hofladen haben wir bewusst nicht eröffnet — dafür fehlt uns die Zeit; wir liefern unsere Produkte stattdessen direkt an zwei Wochenmärkte und lokale Restaurants.',
        evidenceQuote:
          'Einen eigenen Hofladen haben wir bewusst nicht eröffnet',
        explanationDe:
          'Falsch: Laura führt keinen eigenen Hofladen, sondern beliefert Märkte und Restaurants.',
        explanationAr:
          'خطأ: لا تدير متجراً داخل المزرعة، بل تبيع منتجاتها للأسواق والمطاعم المحلية.',
      },
      {
        number: 54,
        statement:
          'Ihre heutigen Einnahmen übertreffen ihr früheres Gehalt.',
        solution: false,
        question: 'Verdienst du mit dem Hof heute mehr als früher in der Werbung?',
        answer:
          'Bei Weitem nicht! Meine heutigen Einnahmen liegen deutlich unter meinem früheren Agenturgehalt, aber unsere Lebenshaltungskosten sind hier auch viel niedriger.',
        evidenceQuote:
          'Meine heutigen Einnahmen liegen deutlich unter meinem früheren Agenturgehalt',
        explanationDe:
          'Falsch: Sie verdient heute weniger als früher in der Werbeagentur.',
        explanationAr:
          'خطأ: دخلها الحالي أقل بكثير من راتبها السابق في وكالة الإعلانات.',
      },
      {
        number: 55,
        statement: 'Laura möchte auf ihrem Hof Schulungen anbieten.',
        solution: true,
        question: 'Welches neue Herzensprojekt planst du für das nächste Jahr?',
        answer:
          'Ich möchte auf unserem Hof praktische Schulungen und Workshops für Städter anbieten, die lernen wollen, wie man Käse herstellt oder einen Selbstversorgergarten anlegt.',
        evidenceQuote:
          'Ich möchte auf unserem Hof praktische Schulungen und Workshops für Städter anbieten',
        explanationDe:
          'Richtig: Sie plant, künftig Schulungen auf ihrem Hof durchzuführen.',
        explanationAr:
          'صحيح: ترغب لورا في تقديم دورات تدريبية وورش عمل على أرض مزرعتها.',
      },
    ],
  },

  // =========================================================================
  // 68 Martin (Key: 46 F, 47 R, 48 F, 49 F, 50 R, 51 F, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 68,
    tocTitle: 'Martin',
    subtitleAr: 'مارتن · التحول المهني من موظف بنك إلى خباز والتخطيط لتغيير المسار',
    guestName: 'Martin',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Seine erste Ausbildung absolvierte Martin als Bäcker.',
        solution: false,
        question:
          'Martin, heute stehst du morgens um drei in der Backstube. War Bäcker eigentlich schon deine allererste Ausbildung?',
        answer:
          'Nein, ganz im Gegenteil: Meine erste Ausbildung habe ich nach dem Abitur ganz klassisch zum Bankkaufmann gemacht.',
        evidenceQuote:
          'Meine erste Ausbildung habe ich nach dem Abitur ganz klassisch zum Bankkaufmann gemacht',
        explanationDe:
          'Falsch: Seine erste Ausbildung war Bankkaufmann, nicht Bäcker.',
        explanationAr:
          'خطأ: كان تدريبه المهني الأول موظف بنك وليس خبازاً.',
      },
      {
        number: 47,
        statement: 'Er arbeitete mehr als zehn Jahre in einer Bankfiliale.',
        solution: true,
        question: 'Wie lange bist du dann im Bankwesen geblieben?',
        answer:
          'Insgesamt habe ich zwölf Jahre, also deutlich mehr als ein Jahrzehnt, in einer großen Bankfiliale als Kundenberater gearbeitet.',
        evidenceQuote:
          'Insgesamt habe ich zwölf Jahre, also deutlich mehr als ein Jahrzehnt, in einer großen Bankfiliale als Kundenberater gearbeitet',
        explanationDe:
          'Richtig: Martin arbeitete zwölf Jahre (mehr als zehn Jahre) in einer Bankfiliale.',
        explanationAr: 'صحيح: عمل مارتن اثني عشر عاماً أي أكثر من عشر سنوات في فرع بنك.',
      },
      {
        number: 48,
        statement:
          'Die Ursache des Berufswechsels war eine betriebsbedingte Kündigung.',
        solution: false,
        question:
          'Hast du die Bank verlassen, weil deine Filiale geschlossen und dir gekündigt wurde?',
        answer:
          'Nein, mir wurde nicht gekündigt — ich habe völlig aus eigenem Antrieb selbst gekündigt, weil mir das Handwerk fehlte und mich der Büroalltag nicht mehr erfüllte.',
        evidenceQuote:
          'mir wurde nicht gekündigt — ich habe völlig aus eigenem Antrieb selbst gekündigt',
        explanationDe:
          'Falsch: Der Wechsel war seine freiwillige Entscheidung, keine Kündigung durch den Arbeitgeber.',
        explanationAr:
          'خطأ: لم يكن سبب التغيير تسريحاً من العمل، بل استقالة طوعية بقراره الشخصي.',
      },
      {
        number: 49,
        statement:
          'Martins Partnerin reagierte zunächst kritisch auf seine Entscheidung.',
        solution: false,
        question:
          'Hat deine Partnerin anfangs kritisch reagiert, als du den sicheren Job aufgeben wolltest?',
        answer:
          'Überhaupt nicht! Sie sah ja, wie unglücklich ich im Anzug war, und reagierte sofort begeistert und ermutigend auf meine Entscheidung.',
        evidenceQuote:
          'reagierte sofort begeistert und ermutigend auf meine Entscheidung',
        explanationDe:
          'Falsch: Seine Partnerin reagierte sofort begeistert, nicht kritisch.',
        explanationAr:
          'خطأ: لم تكن ردة فعل شريكته ناقدة، بل تحمست وشجعته فوراً على قراره.',
      },
      {
        number: 50,
        statement:
          'Martin fand den Start in der Bäckerei körperlich hart.',
        solution: true,
        question:
          'Wie war für dich der Wechsel vom Schreibtisch an den heißen Backofen?',
        answer:
          'Das frühe Aufstehen mitten in der Nacht, das lange Stehen und das Schleppen schwerer Mehlsäcke — der Start in der Bäckerei war körperlich verdammt hart.',
        evidenceQuote:
          'der Start in der Bäckerei war körperlich verdammt hart',
        explanationDe:
          'Richtig: Die körperliche Umstellung zu Beginn war sehr anstrengend.',
        explanationAr:
          'صحيح: وجد مارتن البداية في المخبز شاقة جداً من الناحية الجسدية.',
      },
      {
        number: 51,
        statement:
          'Er konnte ohne Hygieneschulung in der Bäckerei anfangen.',
        solution: false,
        question:
          'Durftest du als Quereinsteiger gleich am ersten Tag ohne vorherige Hygieneschulung am Teig arbeiten?',
        answer:
          'Nein, im Lebensmittelhandwerk gibt es strenge Gesetze: Bevor ich überhaupt loslegen durfte, musste ich eine verpflichtende Hygieneschulung beim Gesundheitsamt absolvieren.',
        evidenceQuote:
          'musste ich eine verpflichtende Hygieneschulung beim Gesundheitsamt absolvieren',
        explanationDe:
          'Falsch: Eine verpflichtende Hygieneschulung war Voraussetzung vor Arbeitsbeginn.',
        explanationAr:
          'خطأ: لم يستطع البدء دون دورة النظافة الصحية الإلزامية من مكتب الصحة.',
      },
      {
        number: 52,
        statement:
          'Martin schätzt besonders den persönlichen Kontakt zu den Kunden.',
        solution: true,
        question:
          'Was gefällt dir an deinem neuen Alltag heute am allermeisten?',
        answer:
          'Wenn ich morgens auch mal vorn im Laden aushelfe, schätze ich besonders den ehrlichen, persönlichen Kontakt zu den Kunden, die sich über warmes Brot freuen.',
        evidenceQuote:
          'schätze ich besonders den ehrlichen, persönlichen Kontakt zu den Kunden',
        explanationDe:
          'Richtig: Der direkte Kontakt zu den Kunden bedeutet ihm besonders viel.',
        explanationAr: 'صحيح: يقدّر مارتن بشكل خاص التواصل الشخصي المباشر مع الزبائن.',
      },
      {
        number: 53,
        statement: 'Sein Einkommen ist jetzt höher als bei der Bank.',
        solution: false,
        question: 'Verdienst du als Bäcker heute mehr als damals in der Bank?',
        answer:
          'Nein, da mache ich niemandem etwas vor: Mein Einkommen ist spürbar niedriger als damals bei der Bank, aber meine Lebensfreude ist umso größer.',
        evidenceQuote:
          'Mein Einkommen ist spürbar niedriger als damals bei der Bank',
        explanationDe:
          'Falsch: Sein Gehalt als Bäcker ist niedriger als sein früheres Bankgehalt.',
        explanationAr: 'خطأ: دخله الحالي كخباز أقل من راتبه السابق في البنك.',
      },
      {
        number: 54,
        statement:
          'Eine eigene Bäckerei kommt für Martin nicht infrage.',
        solution: false,
        question:
          'Möchtest du immer angestellt bleiben oder reizt dich irgendwann eine eigene Bäckerei?',
        answer:
          'Doch, das ist sogar mein großer Traum! Nach der Meisterprüfung möchte ich unbedingt in ein paar Jahren meine eigene kleine Handwerksbäckerei eröffnen.',
        evidenceQuote:
          'möchte ich unbedingt in ein paar Jahren meine eigene kleine Handwerksbäckerei eröffnen',
        explanationDe:
          'Falsch: Eine eigene Bäckerei ist sogar sein erklärtes Zukunftsziel.',
        explanationAr:
          'خطأ: فكرة امتلاك مخبز خاص واردة جداً بل هي حلمه الكبير بعد شهادة الماستر.',
      },
      {
        number: 55,
        statement:
          'Er empfiehlt eine sorgfältige Planung vor einem Jobwechsel.',
        solution: true,
        question:
          'Welchen Rat gibst du Menschen, die ebenfalls über einen späten Berufswechsel nachdenken?',
        answer:
          'Nicht einfach im Affekt kündigen: Ich empfehle unbedingt eine sorgfältige finanzielle und zeitliche Planung sowie ein kurzes Praktikum vor dem endgültigen Jobwechsel.',
        evidenceQuote:
          'Ich empfehle unbedingt eine sorgfältige finanzielle und zeitliche Planung',
        explanationDe:
          'Richtig: Martin rät ausdrücklich zu einer gründlichen Vorbereitung vor dem Wechsel.',
        explanationAr:
          'صحيح: ينصح مارتن بتخطيط دقيق ومتأنٍ مالياً وزمنياً قبل تغيير المهنة.',
      },
    ],
  },

  // =========================================================================
  // 69 Auslöser (Key: 46 R, 47 R, 48 F, 49 R, 50 F, 51 R, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 69,
    tocTitle: 'Auslöser',
    subtitleAr: 'نقطة التحول (Auslöser) · قصة توماس مع الإقلاع عن التدخين والتحدي النفسي',
    guestName: 'Thomas',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Thomas rauchte zum ersten Mal mit 14.',
        solution: true,
        question:
          'Thomas, du bist seit fünf Jahren rauchfrei. Wie alt warst du eigentlich bei deiner allerersten Zigarette?',
        answer:
          'Viel zu jung: Ich habe damals auf einer Klassenfahrt mit genau vierzehn Jahren zum ersten Mal geraucht, um cool zu wirken.',
        evidenceQuote:
          'mit genau vierzehn Jahren zum ersten Mal geraucht',
        explanationDe:
          'Richtig: Seine erste Zigarette rauchte Thomas im Alter von 14 Jahren.',
        explanationAr: 'صحيح: دخّن توماس سيجارته الأولى في سن الرابعة عشرة.',
      },
      {
        number: 47,
        statement: 'Er rauchte besonders oft in Stresssituationen.',
        solution: true,
        question: 'In welchen Momenten griffst du besonders häufig zur Schachtel?',
        answer:
          'Immer wenn der Druck stieg: Gerade in Stresssituationen im Beruf oder bei Streit habe ich besonders oft eine Zigarette nach der anderen geraucht.',
        evidenceQuote:
          'Gerade in Stresssituationen im Beruf oder bei Streit habe ich besonders oft eine Zigarette nach der anderen geraucht',
        explanationDe:
          'Richtig: Bei Stress rauchte er besonders viel.',
        explanationAr: 'صحيح: كان يدخن بكثرة خاصةً في مواقف التوتر والضغط.',
      },
      {
        number: 48,
        statement:
          'Der Auslöser zum Rauchstopp war ein Krankenhausaufenthalt.',
        solution: false,
        question:
          'Musste erst ein dramatischer Krankenhausaufenthalt passieren, damit du aufhörst?',
        answer:
          'Zum Glück nicht! Der eigentliche Auslöser war kein Krankenhausaufenthalt, sondern die Nachricht, dass meine Frau schwanger war und ich für unser Kind gesund bleiben wollte.',
        evidenceQuote:
          'Der eigentliche Auslöser war kein Krankenhausaufenthalt, sondern die Nachricht, dass meine Frau schwanger war',
        explanationDe:
          'Falsch: Nicht ein Krankenhausaufenthalt, sondern die Schwangerschaft seiner Frau war der Auslöser.',
        explanationAr:
          'خطأ: لم يكن الدافع دخول المستشفى، بل خبر حمل زوجته ورغبته في أن يبقى سليماً لأجل طفله.',
      },
      {
        number: 49,
        statement: 'Er plante seinen Rauchstopp zum Jahresanfang.',
        solution: true,
        question: 'Hast du sofort von einer Minute auf die nächste aufgehört oder ein Datum gewählt?',
        answer:
          'Ich habe mir bewusst ein festes Zieldatum gesetzt und meinen Rauchstopp genau zum Jahresanfang am ersten Januar geplant.',
        evidenceQuote:
          'meinen Rauchstopp genau zum Jahresanfang am ersten Januar geplant',
        explanationDe:
          'Richtig: Er legte den Rauchstopp gezielt auf den Jahresbeginn.',
        explanationAr: 'صحيح: خطط توماس للإقلاع عن التدخين مع بداية العام الجديد.',
      },
      {
        number: 50,
        statement:
          'Am ersten Tag hatte er kaum Verlangen nach Zigaretten.',
        solution: false,
        question:
          'Lief der allererste Tag dank deiner hohen Motivation ganz entspannt ohne großes Verlangen ab?',
        answer:
          'Keineswegs! Schon am ersten Tag war das Verlangen nach einer Zigarette riesig, ich war extrem nervös und wusste kaum, wohin mit meinen Händen.',
        evidenceQuote:
          'Schon am ersten Tag war das Verlangen nach einer Zigarette riesig',
        explanationDe:
          'Falsch: Bereits am ersten Tag spürte er ein sehr starkes Verlangen.',
        explanationAr:
          'خطأ: كانت رغبته في التدخين قوية للغاية منذ اليوم الأول ولم تكن ضعيفة.',
      },
      {
        number: 51,
        statement: 'Kollegen halfen ihm beim Aufhören.',
        solution: true,
        question: 'Wie bist du im Büro an den typischen Raucherpausen vorbeigekommen?',
        answer:
          'Meine Kollegen waren eine riesige Stütze: Sie gingen statt auf den Raucherbalkon einfach mit mir spazieren und halfen mir so enorm beim Durchhalten.',
        evidenceQuote:
          'Meine Kollegen waren eine riesige Stütze: Sie gingen statt auf den Raucherbalkon einfach mit mir spazieren und halfen mir so enorm',
        explanationDe:
          'Richtig: Seine Kollegen unterstützten ihn aktiv beim Rauchstopp.',
        explanationAr:
          'صحيح: ساعده زملاؤه في العمل وساندوه في تجاوز فترات الاستراحة.',
      },
      {
        number: 52,
        statement:
          'Er verzichtete bewusst auf digitale Hilfsmittel beim Aufhören.',
        solution: false,
        question:
          'Hast du alles rein aus Willenskraft geschafft und komplett auf Apps oder digitale Helfer verzichtet?',
        answer:
          'Nein, im Gegenteil: Eine Nichtraucher-App auf dem Smartphone, die mir täglich die gesparten Euros und rauchfreien Tage anzeigte, hat mich total motiviert.',
        evidenceQuote:
          'Eine Nichtraucher-App auf dem Smartphone, die mir täglich die gesparten Euros und rauchfreien Tage anzeigte, hat mich total motiviert',
        explanationDe:
          'Falsch: Er nutzte gezielt eine Smartphone-App als digitales Hilfsmittel.',
        explanationAr:
          'خطأ: لم يستغنِ عن الوسائل الرقمية، بل استخدم تطبيقاً على الهاتف حفّزه يومياً.',
      },
      {
        number: 53,
        statement:
          'Der psychische Entzug war schwieriger als der körperliche.',
        solution: true,
        question:
          'Was fiel dir schwerer: die körperlichen Entzugserscheinungen oder die Gewohnheit im Kopf?',
        answer:
          'Ganz eindeutig der Kopf: Nach ein paar Tagen war das Körperliche vorbei, aber der psychische Entzug — also alte Routinen zu durchbrechen — war viel schwieriger.',
        evidenceQuote:
          'der psychische Entzug — also alte Routinen zu durchbrechen — war viel schwieriger',
        explanationDe:
          'Richtig: Die psychische Umstellung fiel ihm deutlich schwerer als der körperliche Entzug.',
        explanationAr:
          'صحيح: كان الانسحاب النفسي وكسر العادات اليومية أصعب بكثير من الانسحاب الجسدي.',
      },
      {
        number: 54,
        statement:
          'Heute verspürt Thomas regelmäßig starke Rauchlust.',
        solution: false,
        question:
          'Überkommt dich nach fünf Jahren immer noch regelmäßig eine starke Lust auf eine Zigarette?',
        answer:
          'Nein, überhaupt nicht mehr! Der Geruch stört mich inzwischen sogar eher, und starke Rauchlust verspüre ich heute gar nicht mehr.',
        evidenceQuote: 'starke Rauchlust verspüre ich heute gar nicht mehr',
        explanationDe:
          'Falsch: Heute hat Thomas keinerlei starke Rauchlust mehr.',
        explanationAr:
          'خطأ: لم يعد يشعر اليوم بأي رغبة قوية في التدخين بل باتت الرائحة تزعجه.',
      },
      {
        number: 55,
        statement:
          'Für seine Tochter ist Rauchen ein völlig fremder Begriff.',
        solution: true,
        question: 'Weiß deine vierjährige Tochter eigentlich, dass du früher geraucht hast?',
        answer:
          'Nein, sie kennt mich nur als Nichtraucher — da in unserem gesamten Umfeld niemand raucht, ist Rauchen für meine kleine Tochter ein völlig fremder Begriff.',
        evidenceQuote:
          'ist Rauchen für meine kleine Tochter ein völlig fremder Begriff',
        explanationDe:
          'Richtig: Seine Tochter kennt Rauchen überhaupt nicht aus ihrem Alltag.',
        explanationAr:
          'صحيح: يُعد التدخين مفهوماً غريباً تماماً عن ابنته التي لم تره يدخن قط.',
      },
    ],
  },

  // =========================================================================
  // 70 David (Key: 46 F, 47 F, 48 F, 49 R, 50 F, 51 R, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 70,
    tocTitle: 'David',
    subtitleAr: 'دافيد شتاينر · افتتاح مقهى مستقل وتحديات البداية والعمل الحر',
    guestName: 'David Steiner',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'David Steiner arbeitete früher in der Gastronomie.',
        solution: false,
        question:
          'Herr Steiner, Ihr kleines Kiez-Café läuft heute prima. Hatten Sie vor der Eröffnung schon jahrelang in der Gastronomie gearbeitet?',
        answer:
          'Nein, ich bin absoluter Quereinsteiger! Früher habe ich zehn Jahre lang als Grafikdesigner im Büro gearbeitet und nie professionell in der Gastronomie.',
        evidenceQuote:
          'Früher habe ich zehn Jahre lang als Grafikdesigner im Büro gearbeitet und nie professionell in der Gastronomie',
        explanationDe:
          'Falsch: David Steiner war zuvor Grafikdesigner und arbeitete nicht in der Gastronomie.',
        explanationAr:
          'خطأ: لم يعمل دافيد شتاينر سابقاً في مجال المطاعم والمقاهي، بل كان مصمم غرافيك.',
      },
      {
        number: 47,
        statement:
          'Sein Entschluss zur Selbstständigkeit entstand während eines Praktikums.',
        solution: false,
        question:
          'Kam der Entschluss zum eigenen Café damals während eines Praktikums in einer Rösterei?',
        answer:
          'Nein, ein Praktikum habe ich erst später gemacht — der eigentliche Entschluss zur Selbstständigkeit entstand auf einer längeren Auszeit in Portugal, wo ich mich in kleine Eckcafés verliebte.',
        evidenceQuote:
          'der eigentliche Entschluss zur Selbstständigkeit entstand auf einer längeren Auszeit in Portugal',
        explanationDe:
          'Falsch: Die Idee reifte während einer Auszeit in Portugal, nicht in einem Praktikum.',
        explanationAr:
          'خطأ: لم ينشأ قراره بالعمل الحر خلال تدريب عملي، بل خلال فترة استراحة في البرتغال.',
      },
      {
        number: 48,
        statement:
          'Seine Eltern haben ihn bei der Finanzierung des Cafés unterstützt.',
        solution: false,
        question:
          'Haben Ihre Eltern beim Startkapital finanziell ausgeholfen?',
        answer:
          'Nein, ich wollte das unbedingt allein stemmen: Finanziert habe ich das Café ausschließlich über meine eigenen Ersparnisse und einen klassischen Bankkredit, ohne Geld von meinen Eltern.',
        evidenceQuote:
          'ausschließlich über meine eigenen Ersparnisse und einen klassischen Bankkredit, ohne Geld von meinen Eltern',
        explanationDe:
          'Falsch: Er finanzierte das Café aus Ersparnissen und einem Bankkredit ohne finanzielle Hilfe der Eltern.',
        explanationAr:
          'خطأ: لم يساعده والداه في التمويل، بل اعتمد على مدخراته وقرض بنكي.',
      },
      {
        number: 49,
        statement: 'David hat den Standort eher zufällig gefunden.',
        solution: true,
        question:
          'Haben Sie monatelang Makler beauftragt, um dieses charmante Ecklokal zu finden?',
        answer:
          'Gar nicht! Ich habe den Standort eher zufällig entdeckt, als ich an einem Sonntag spazieren ging und im Schaufenster ein handgeschriebenes Zettelchen „Zu vermieten“ sah.',
        evidenceQuote: 'Ich habe den Standort eher zufällig entdeckt',
        explanationDe:
          'Richtig: Er stieß bei einem Spaziergang zufällig auf das Lokal.',
        explanationAr: 'صحيح: عثر دافيد على موقع المقهى بمحض الصدفة أثناء نزهة.',
      },
      {
        number: 50,
        statement:
          'Werbung über soziale Medien war für ihn anfangs nicht relevant.',
        solution: false,
        question:
          'Konnten Sie in der Anfangszeit ganz auf soziale Medien für Ihre Werbung verzichten?',
        answer:
          'Überhaupt nicht! Da ich kein Budget für Plakate hatte, war Werbung über soziale Medien von Anfang an enorm wichtig, um die Nachbarschaft überhaupt auf uns aufmerksam zu machen.',
        evidenceQuote:
          'war Werbung über soziale Medien von Anfang an enorm wichtig',
        explanationDe:
          'Falsch: Soziale Medien waren für ihn gleich zu Beginn sehr wichtig für die Werbung.',
        explanationAr:
          'خطأ: كانت الدعاية عبر وسائل التواصل الاجتماعي مهمة جداً له منذ البداية.',
      },
      {
        number: 51,
        statement:
          'Viele Stammgäste schätzen die persönliche Atmosphäre.',
        solution: true,
        question: 'Was bindet Ihre Gäste so stark an Ihr Café?',
        answer:
          'Wir kennen die Namen und Lieblingsgetränke fast aller Nachbarn — genau diese herzliche, persönliche Atmosphäre schätzen unsere vielen Stammgäste ganz besonders.',
        evidenceQuote:
          'genau diese herzliche, persönliche Atmosphäre schätzen unsere vielen Stammgäste ganz besonders',
        explanationDe:
          'Richtig: Die persönliche Atmosphäre ist ein Hauptgrund für die Treue der Stammgäste.',
        explanationAr:
          'صحيح: يقدّر الكثير من الزبائن الدائمين الأجواء الدافئة والشخصية في المقهى.',
      },
      {
        number: 52,
        statement:
          'Der Umsatz deckte in den ersten Monaten kaum die laufenden Kosten.',
        solution: true,
        question: 'Lief das Geschäft finanziell gleich ab dem ersten Monat im Plus?',
        answer:
          'Leider nein, das war nervenaufreibend: In den ersten Monaten deckte der Umsatz kaum die laufenden Kosten für Miete, Strom und Wareneinkauf.',
        evidenceQuote:
          'In den ersten Monaten deckte der Umsatz kaum die laufenden Kosten',
        explanationDe:
          'Richtig: Anfangs reichten die Einnahmen kaum aus, um die laufenden Kosten zu decken.',
        explanationAr:
          'صحيح: بالكاد غطّت المبيعات التكاليف الجارية خلال الأشهر الأولى.',
      },
      {
        number: 53,
        statement: 'Mittlerweile hat David zwei Vollzeitkräfte.',
        solution: false,
        question:
          'Beschäftigen Sie heute schon zwei festangestellte Vollzeitkräfte?',
        answer:
          'Noch nicht ganz — aktuell unterstützen mich vier flexible studentische Teilzeitkräfte, aber noch keine einzige Vollzeitkraft.',
        evidenceQuote:
          'aktuell unterstützen mich vier flexible studentische Teilzeitkräfte, aber noch keine einzige Vollzeitkraft',
        explanationDe:
          'Falsch: Er beschäftigt studentische Teilzeitkräfte, keine zwei Vollzeitkräfte.',
        explanationAr:
          'خطأ: لا يملك موظفين بدوام كامل بعد، بل يساعده طلاب بنظام الدوام الجزئي.',
      },
      {
        number: 54,
        statement:
          'Längere Pausen während der Saison gönnt er sich regelmäßig.',
        solution: false,
        question:
          'Schaffen Sie es, mitten in der Sommersaison mal zwei Wochen am Stück Urlaub zu machen?',
        answer:
          'Das wäre schön! Während der laufenden Saison kann ich mir keine längeren Pausen gönnen — höchstens mal ein einzelnes verlängertes Wochenende im Winter.',
        evidenceQuote:
          'Während der laufenden Saison kann ich mir keine längeren Pausen gönnen',
        explanationDe:
          'Falsch: Während der Saison macht er keine längeren Pausen.',
        explanationAr:
          'خطأ: لا يستطيع أخذ فترات راحة طويلة منتظمة خلال موسم العمل.',
      },
      {
        number: 55,
        statement:
          'Ein zweiter Standort kommt für ihn in einigen Jahren infrage.',
        solution: true,
        question: 'Träumen Sie langfristig von einer kleinen Filiale in einem anderen Viertel?',
        answer:
          'Jetzt noch nicht, aber wenn das erste Café stabil läuft, kommt ein zweiter kleiner Standort in einigen Jahren durchaus für mich infrage.',
        evidenceQuote:
          'kommt ein zweiter kleiner Standort in einigen Jahren durchaus für mich infrage',
        explanationDe:
          'Richtig: In einigen Jahren kann er sich eine zweite Filiale vorstellen.',
        explanationAr:
          'صحيح: يرى أن افتتاح فرع ثانٍ خيار مطروح بالنسبة له بعد بضع سنوات.',
      },
    ],
  },

  // =========================================================================
  // 71 Leo Berger (Key: 46 R, 47 F, 48 F, 49 R, 50 R, 51 R, 52 R, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 71,
    tocTitle: 'Leo Berger',
    subtitleAr: 'ليو بيرغر · الحياة والعمل داخل شاحنة مجهزة (Vanlife) بين الحرية والتنظيم',
    guestName: 'Leo Berger',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Leo Berger wechselt regelmäßig seinen Standort.',
        solution: true,
        question:
          'Herr Berger, Sie leben seit drei Jahren im ausgebauten Camper-Van. Bleiben Sie meist monatelang auf einem festen Platz?',
        answer:
          'Nein, genau das Reisen macht es ja aus: Ich bleibe selten länger als ein, zwei Wochen an einem Ort und wechsle regelmäßig meinen Standort quer durch Europa.',
        evidenceQuote:
          'wechsle regelmäßig meinen Standort quer durch Europa',
        explanationDe:
          'Richtig: Leo Berger zieht mit seinem Van regelmäßig an neue Orte weiter.',
        explanationAr: 'صحيح: يغيّر ليو بيرغر موقعه بانتظام وهو يتنقل عبر أوروبا.',
      },
      {
        number: 47,
        statement: 'Sein Tagesablauf ist kaum vom Wetter abhängig.',
        solution: false,
        question:
          'Können Sie Ihren Tag im Van eigentlich genauso wetterunabhängig planen wie in einer normalen Wohnung?',
        answer:
          'Überhaupt nicht! Mein gesamter Tagesablauf hängt enorm vom Wetter ab — bei Dauerregen wird es im Van schnell eng und die Solaranlage lädt kaum Strom.',
        evidenceQuote: 'Mein gesamter Tagesablauf hängt enorm vom Wetter ab',
        explanationDe:
          'Falsch: Sein Alltag ist stark vom Wetter abhängig, nicht kaum.',
        explanationAr:
          'خطأ: يعتمد برنامجه اليومي بشكل كبير جداً على حالة الطقس والشمس.',
      },
      {
        number: 48,
        statement: 'Früher arbeitete Leo Berger viel draußen in der Natur.',
        solution: false,
        question:
          'Hatten Sie schon vor dem Vanleben einen Beruf draußen an der frischen Luft?',
        answer:
          'Genau das Gegenteil: Früher saß ich als Softwareentwickler täglich zehn Stunden in einem Großraumbüro und kam kaum hinaus in die Natur.',
        evidenceQuote:
          'Früher saß ich als Softwareentwickler täglich zehn Stunden in einem Großraumbüro',
        explanationDe:
          'Falsch: Früher arbeitete er im Büro, nicht draußen in der Natur.',
        explanationAr:
          'خطأ: عمل سابقاً لساعات طويلة داخل مكتب مغلق وليس في الهواء الطلق والطبيعة.',
      },
      {
        number: 49,
        statement: 'Die Wasser- und Energieversorgung erfordert Planung.',
        solution: true,
        question: 'Was unterschätzen Menschen am häufigsten beim Leben im Wohnmobil?',
        answer:
          'Dass Wasser und Strom nicht einfach unbegrenzt aus der Wand kommen: Die Wasser- und Energieversorgung erfordert jede Woche genaue Planung und Disziplin.',
        evidenceQuote:
          'Die Wasser- und Energieversorgung erfordert jede Woche genaue Planung und Disziplin',
        explanationDe:
          'Richtig: Frischwasser und Strom müssen ständig sorgfältig eingeplant werden.',
        explanationAr: 'صحيح: يتطلب تأمين المياه والكهرباء تخطيطاً دقيقاً ومنتظماً.',
      },
      {
        number: 50,
        statement: 'Dieser Lebensstil polarisiert in sozialen Netzwerken.',
        solution: true,
        question: 'Wie reagieren die Menschen online auf Ihre Reiseberichte?',
        answer:
          'Extrem gespalten! Manche feiern die Freiheit, andere kritisieren Spritverbrauch und Romantisierung — dieser Lebensstil polarisiert in sozialen Netzwerken gewaltig.',
        evidenceQuote:
          'dieser Lebensstil polarisiert in sozialen Netzwerken gewaltig',
        explanationDe:
          'Richtig: Im Netz löst das Vanleben sehr gegensätzliche Reaktionen aus.',
        explanationAr:
          'صحيح: يثير أسلوب الحياة هذا انقساماً واستقطاباً حاداً في شبكات التواصل الاجتماعي.',
      },
      {
        number: 51,
        statement: 'Leo Berger fühlt sich seit dem Vanleben gesünder.',
        solution: true,
        question: 'Hat sich Ihr Wohlbefinden durch das Leben unterwegs verändert?',
        answer:
          'Deutlich zum Positiven: Ich bewege mich viel mehr, schlafe besser und fühle mich seit Beginn des Vanlebens rundum gesünder und ausgeglichener.',
        evidenceQuote:
          'fühle mich seit Beginn des Vanlebens rundum gesünder und ausgeglichener',
        explanationDe:
          'Richtig: Er fühlt sich heute gesünder als vor dem Leben im Van.',
        explanationAr: 'صحيح: يشعر ليو بيرغر بصحة أفضل وتوازن أكبر منذ بدء حياة الفان.',
      },
      {
        number: 52,
        statement: 'Sein Umfeld reagierte teilweise mit Unverständnis.',
        solution: true,
        question: 'Haben Freunde und Verwandte Ihre Entscheidung sofort verstanden?',
        answer:
          'Nicht alle — einige Freunde fanden es toll, aber ein Teil meines Umfelds reagierte mit purem Unverständnis, warum ich eine schöne Wohnung aufgebe.',
        evidenceQuote:
          'ein Teil meines Umfelds reagierte mit purem Unverständnis',
        explanationDe:
          'Richtig: Teile seines Umfelds zeigten Unverständnis für diesen Lebensentwurf.',
        explanationAr: 'صحيح: قوبل قراره بعدم تفهم من جانب بعض المحيطين به.',
      },
      {
        number: 53,
        statement:
          'Der Van dient ihm gleichzeitig als Wohnraum und Arbeitsplatz.',
        solution: true,
        question: 'Mieten Sie sich unterwegs zum Arbeiten immer ein externes Büro?',
        answer:
          'Nein, ich habe einen klappbaren Schreibtisch und mobiles Internet an Bord — der Van dient mir täglich gleichzeitig als gemütlicher Wohnraum und vollwertiger Arbeitsplatz.',
        evidenceQuote:
          'der Van dient mir täglich gleichzeitig als gemütlicher Wohnraum und vollwertiger Arbeitsplatz',
        explanationDe:
          'Richtig: Er wohnt und arbeitet gleichermaßen im Van.',
        explanationAr: 'صحيح: يستخدم الشاحنة في الوقت نفسه كمسكن ومكان عمل متكامل.',
      },
      {
        number: 54,
        statement:
          'Ständiger Ortswechsel stellt für Leo Berger keinerlei Belastung dar.',
        solution: false,
        question:
          'Ist das ständige Weiterfahren für Sie eigentlich pure Entspannung ohne jede Anstrengung?',
        answer:
          'Nein, ehrlich gesagt kann der ständige Ortswechsel nach Monaten durchaus anstrengend und belastend sein, weil man immer wieder neue Schlafplätze und Einkaufsmöglichkeiten suchen muss.',
        evidenceQuote:
          'kann der ständige Ortswechsel nach Monaten durchaus anstrengend und belastend sein',
        explanationDe:
          'Falsch: Das dauernde Wechseln der Orte empfindet er zeitweise durchaus als Belastung.',
        explanationAr:
          'خطأ: يشكّل التنقل الدائم عبئاً وإرهاقاً بالنسبة له أحياناً وليس سهلاً تماماً.',
      },
      {
        number: 55,
        statement:
          'Leo Berger schließt ein festes Leben derzeit nicht aus.',
        solution: false,
        question:
          'Können Sie sich momentan vorstellen, bald wieder in eine normale feste Mietwohnung zurückzuziehen?',
        answer:
          'Derzeit absolut nicht! Ich genieße die Freiheit noch viel zu sehr und schließe ein festes Leben in einer Wohnung im Moment für mich klar aus.',
        evidenceQuote:
          'schließe ein festes Leben in einer Wohnung im Moment für mich klar aus',
        explanationDe:
          'Falsch: Momentan schließt er ein sesshaftes Leben klar aus.',
        explanationAr:
          'خطأ: يستبعد ليو بيرغر تماماً في الوقت الحالي العودة إلى حياة مستقرة في شقة ثابتة.',
      },
    ],
  },

  // =========================================================================
  // 72 Nora (Key: 46 F, 47 F, 48 R, 49 F, 50 R, 51 R, 52 F, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 72,
    tocTitle: 'Nora',
    subtitleAr: 'نورا فايدليش · العيش في منزل صغير (Tiny House) والبساطة الطوعية',
    guestName: 'Nora Weidlich',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Nora Weidlich war früher Architektin.',
        solution: false,
        question:
          'Frau Weidlich, Sie wohnen in einem selbst entworfenen Tiny House auf zwanzig Quadratmetern. Waren Sie von Beruf früher Architektin?',
        answer:
          'Nein, das vermuten viele! Tatsächlich habe ich früher als Grundschullehrerin gearbeitet und mir das Bauwissen erst nebenbei angeeignet.',
        evidenceQuote:
          'Tatsächlich habe ich früher als Grundschullehrerin gearbeitet',
        explanationDe:
          'Falsch: Sie war früher Grundschullehrerin, keine Architektin.',
        explanationAr: 'خطأ: لم تكن نورا مهندسة معمارية، بل كانت معلمة مدرسة ابتدائية.',
      },
      {
        number: 47,
        statement: 'Die Idee entstand erst während des Bauprozesses.',
        solution: false,
        question:
          'Kam die Entscheidung fürs dauerhafte Wohnen im Minihaus erst mitten beim Bauen?',
        answer:
          'Nein, der Wunsch war schon Jahre vorher da — ich habe lange recherchiert und wusste längst vor dem ersten Hammerschlag genau, dass ich dort einziehen möchte.',
        evidenceQuote:
          'der Wunsch war schon Jahre vorher da — ich habe lange recherchiert',
        explanationDe:
          'Falsch: Die Idee reifte Jahre vor Baubeginn, nicht erst während des Bauens.',
        explanationAr:
          'خطأ: نشأت الفكرة قبل سنوات من بدء البناء وليس أثناء عملية البناء.',
      },
      {
        number: 48,
        statement:
          'Das Grundstück stellt ein älteres Ehepaar zur Verfügung.',
        solution: true,
        question:
          'Es ist ja gar nicht so leicht, einen legalen Stellplatz zu finden. Wo steht Ihr Haus?',
        answer:
          'Ich hatte riesiges Glück: Ein sehr nettes älteres Ehepaar stellt mir einen Teil seines großen Obstgartens als Grundstück gegen eine kleine Pacht zur Verfügung.',
        evidenceQuote:
          'Ein sehr nettes älteres Ehepaar stellt mir einen Teil seines großen Obstgartens als Grundstück gegen eine kleine Pacht zur Verfügung',
        explanationDe:
          'Richtig: Ein älteres Ehepaar überlässt ihr den Stellplatz auf seinem Grundstück.',
        explanationAr: 'صحيح: يضع زوجان مسنان قطعة الأرض تحت تصرفها لإقامة المنزل الصغير.',
      },
      {
        number: 49,
        statement: 'Der Bau verlief weitgehend problemlos.',
        solution: false,
        question: 'Ging der Aufbau Ihres Tiny House eigentlich glatt über die Bühne?',
        answer:
          'Schön wär’s gewesen! Lieferengpässe bei Holz, komplizierte Baugenehmigungen und ein Wasserschaden haben uns extrem aufgehalten — problemlos war der Bau ganz sicher nicht.',
        evidenceQuote: 'problemlos war der Bau ganz sicher nicht',
        explanationDe:
          'Falsch: Beim Bau gab es zahlreiche Verzögerungen und Probleme.',
        explanationAr:
          'خطأ: لم يسر البناء بسلاسة، بل واجه تأخيرات في المواد وتصاريح معقدة وأعطالاً.',
      },
      {
        number: 50,
        statement: 'Der Alltag funktioniert auch auf kleinem Raum.',
        solution: true,
        question: 'Stößt man sich auf zwanzig Quadratmetern nicht ständig überall an?',
        answer:
          'Mit klugen Stauraumlösungen überhaupt nicht: Ich merke jeden Tag, wie entspannt und reibungslos der normale Alltag auch auf sehr kleinem Raum funktioniert.',
        evidenceQuote:
          'wie entspannt und reibungslos der normale Alltag auch auf sehr kleinem Raum funktioniert',
        explanationDe:
          'Richtig: Durch gute Organisation klappt der Alltag problemlos auf kleinem Raum.',
        explanationAr: 'صحيح: تسير الحياة اليومية بسلاسة وتنظيم حتى في المساحة الصغيرة.',
      },
      {
        number: 51,
        statement: 'Das Loslassen von Besitz war herausfordernd.',
        solution: true,
        question:
          'Fiel es Ihnen leicht, vor dem Umzug drei Viertel Ihrer Möbel und Bücher auszusortieren?',
        answer:
          'Am Anfang überhaupt nicht — an vielen Dingen hingen Erinnerungen, sodass das Loslassen von altem Besitz für mich emotional wirklich sehr herausfordernd war.',
        evidenceQuote:
          'sodass das Loslassen von altem Besitz für mich emotional wirklich sehr herausfordernd war',
        explanationDe:
          'Richtig: Sich von vielen persönlichen Dingen zu trennen war eine echte Herausforderung.',
        explanationAr: 'صحيح: كان التخلي عن الممتلكات القديمة تحدياً عاطفياً صعباً عليها.',
      },
      {
        number: 52,
        statement:
          'Einschränkungen beim Komfort belasten sie dauerhaft.',
        solution: false,
        question:
          'Vermissen Sie Dinge wie eine Badewanne oder eine große Spülmaschine auf Dauer sehr?',
        answer:
          'Nein, gar nicht! Nach wenigen Wochen hatte ich mich völlig umgestellt — die kleinen Einschränkungen beim Komfort belasten mich überhaupt nicht.',
        evidenceQuote:
          'die kleinen Einschränkungen beim Komfort belasten mich überhaupt nicht',
        explanationDe:
          'Falsch: Die kleineren Komforteinschränkungen machen ihr dauerhaft nichts aus.',
        explanationAr:
          'خطأ: لا تزعجها قيود الرفاهية البسيطة على المدى الطويل بل اعتادت عليها سريعاً.',
      },
      {
        number: 53,
        statement: 'Das Umfeld reagierte anfangs eher kritisch.',
        solution: false,
        question:
          'Haben Familie und Freunde anfangs skeptisch oder kritisch den Kopf geschüttelt?',
        answer:
          'Zu meiner eigenen Überraschung gar nicht: Mein gesamtes Umfeld reagierte von Beginn an total neugierig, offen und begeistert auf mein Tiny-House-Projekt.',
        evidenceQuote:
          'Mein gesamtes Umfeld reagierte von Beginn an total neugierig, offen und begeistert',
        explanationDe:
          'Falsch: Ihr Umfeld reagierte von Anfang an neugierig und positiv, nicht kritisch.',
        explanationAr:
          'خطأ: لم يكن محيطها ناقداً في البداية، بل أبدى فضولاً وحماساً كبيراً.',
      },
      {
        number: 54,
        statement:
          'Größere Wohnungen kommen für sie aktuell nicht infrage.',
        solution: true,
        question: 'Könnten Sie sich vorstellen, bald wieder in eine 80-Quadratmeter-Wohnung zu ziehen?',
        answer:
          'Auf keinen Fall! Ich genieße die geringe Miete und die kurze Putzzeit viel zu sehr — größere Wohnungen kommen für mich aktuell überhaupt nicht infrage.',
        evidenceQuote:
          'größere Wohnungen kommen für mich aktuell überhaupt nicht infrage',
        explanationDe:
          'Richtig: Ein Umzug in eine größere Wohnung ist derzeit keine Option für sie.',
        explanationAr:
          'صحيح: لا تفكر نورا إطلاقاً في الانتقال إلى شقة أكبر في الوقت الراهن.',
      },
      {
        number: 55,
        statement: 'Minimalismus bedeutet für sie mehr Lebensqualität.',
        solution: true,
        question: 'Was ist Ihr persönliches Fazit nach zwei Jahren im Minihaus?',
        answer:
          'Weniger Zeug heißt weniger Sorgen und mehr freie Zeit: Für mich bedeutet gelebter Minimalismus eindeutig ein großes Plus an Lebensqualität.',
        evidenceQuote:
          'Für mich bedeutet gelebter Minimalismus eindeutig ein großes Plus an Lebensqualität',
        explanationDe:
          'Richtig: Sie erlebt den Minimalismus als spürbaren Gewinn an Lebensqualität.',
        explanationAr: 'صحيح: تعني البساطة (Minimalismus) لها جودة حياة أعلى ووقتاً حراً أكبر.',
      },
    ],
  },

  // =========================================================================
  // 73 Tarek (Key: 46 R, 47 F, 48 R, 49 F, 50 F, 51 F, 52 R, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 73,
    tocTitle: 'Tarek',
    subtitleAr: 'طارق هيسه · مشاريع الحدائق الحضرية المشتركة وتحويل المواقف إلى مساحات خضراء',
    guestName: 'Tarek Hesse',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Tarek Hesse begann seine berufliche Laufbahn als Stadtplaner.',
        solution: true,
        question:
          'Herr Hesse, Ihre Gemeinschaftsgärten verwandeln graue Ecken in blühende Oasen. Was haben Sie ursprünglich beruflich gemacht?',
        answer:
          'Ich habe meine berufliche Laufbahn ganz klassisch als angestellter Stadtplaner in einer großen Kommune begonnen, bevor ich mich auf Urban Gardening spezialisierte.',
        evidenceQuote:
          'Ich habe meine berufliche Laufbahn ganz klassisch als angestellter Stadtplaner in einer großen Kommune begonnen',
        explanationDe:
          'Richtig: Tarek Hesse startete seine Karriere als Stadtplaner.',
        explanationAr: 'صحيح: بدأ طارق هيسه مسيرته المهنية كمخطط حضري.',
      },
      {
        number: 47,
        statement:
          'Das erste Gartenprojekt entstand auf einem Firmengelände.',
        solution: false,
        question:
          'Haben Sie Ihren allerersten Gemeinschaftsgarten auf dem Gelände eines großen Unternehmens angelegt?',
        answer:
          'Nein, kein Firmengelände: Unser allererstes Gartenprojekt entstand auf einer jahrelang brachliegenden städtischen Baulücke mitten in einem Wohnviertel.',
        evidenceQuote:
          'Unser allererstes Gartenprojekt entstand auf einer jahrelang brachliegenden städtischen Baulücke',
        explanationDe:
          'Falsch: Der erste Garten entstand auf einer städtischen Baulücke, nicht auf einem Firmengelände.',
        explanationAr:
          'خطأ: لم ينشأ أول مشروع حديقة على أرض شركة، بل على قطعة أرض بلدية مهجورة وسط حي سكني.',
      },
      {
        number: 48,
        statement:
          'Manche Gärten befinden sich auf ehemaligen Parkplätzen.',
        solution: true,
        question: 'Wo finden Sie in dicht bebauten Innenstädten überhaupt noch Platz für Beete?',
        answer:
          'Wir nutzen mobile Hochbeete auf versiegelten Flächen — manche unserer schönsten Gärten befinden sich heute tatsächlich auf ehemaligen Asphalt-Parkplätzen.',
        evidenceQuote:
          'manche unserer schönsten Gärten befinden sich heute tatsächlich auf ehemaligen Asphalt-Parkplätzen',
        explanationDe:
          'Richtig: Einige Gemeinschaftsgärten wurden auf ehemaligen Parkplätzen eingerichtet.',
        explanationAr:
          'صحيح: تقع بعض هذه الحدائق اليوم على مساحات كانت سابقاً مواقف للسيارات.',
      },
      {
        number: 49,
        statement:
          'Das Projekt verfolgt vor allem wirtschaftliche Ziele.',
        solution: false,
        question:
          'Geht es Ihnen dabei in erster Linie darum, mit dem Gemüseverkauf hohe Gewinne zu erzielen?',
        answer:
          'Keineswegs! Wirtschaftliche Gewinne stehen bei uns gar nicht im Fokus — unser Projekt ist gemeinnützig und dient vor allem der Nachbarschaft, der Umweltbildung und dem Stadtklima.',
        evidenceQuote:
          'Wirtschaftliche Gewinne stehen bei uns gar nicht im Fokus — unser Projekt ist gemeinnützig',
        explanationDe:
          'Falsch: Das Projekt ist gemeinnützig und verfolgt keine primär wirtschaftlichen Ziele.',
        explanationAr:
          'خطأ: المشروع خيري وغير ربحي ولا يسعى بالدرجة الأولى لتحقيق أهداف اقتصادية.',
      },
      {
        number: 50,
        statement:
          'Die Teilnahme ist kostenpflichtig, aber stark nachgefragt.',
        solution: false,
        question:
          'Müssen Nachbarn eine monatliche Gebühr zahlen, um bei Ihnen mitzugärtnern?',
        answer:
          'Nein, die Nachfrage ist zwar riesig, aber die Teilnahme ist für alle komplett kostenlos — niemand muss Geld bezahlen, um bei uns mitzumachen.',
        evidenceQuote:
          'die Teilnahme ist für alle komplett kostenlos',
        explanationDe:
          'Falsch: Die Teilnahme ist kostenlos, nicht kostenpflichtig.',
        explanationAr: 'خطأ: المشاركة مجانية تماماً للجميع وليست مدفوعة الأجر.',
      },
      {
        number: 51,
        statement: 'Es gibt feste Regeln, wer was anbauen darf.',
        solution: false,
        question:
          'Schreiben Sie genau per Satzung vor, wer Tomaten und wer Kräuter pflanzen darf?',
        answer:
          'Nein, starre Vorschriften lehnen wir ab — es gibt bei uns keine festen Regeln, wer was anbauen darf; die Gruppe stimmt sich einfach locker beim Treffen ab.',
        evidenceQuote:
          'es gibt bei uns keine festen Regeln, wer was anbauen darf',
        explanationDe:
          'Falsch: Es gibt keine starren Regeln über die Auswahl der Pflanzen.',
        explanationAr:
          'خطأ: لا توجد قواعد صارمة تحدد من يزرع ماذا، بل يتم التنسيق بشكل مرن وودي.',
      },
      {
        number: 52,
        statement:
          'Die Organisation kümmert sich um regelmäßige Ernteaktionen.',
        solution: true,
        question: 'Was passiert, wenn im Sommer plötzlich bergeweise Zucchini und Tomaten reif sind?',
        answer:
          'Dann laden wir das ganze Viertel ein: Unsere Organisation organisiert regelmäßige gemeinsame Ernteaktionen und Kochabende, damit nichts verdirbt.',
        evidenceQuote:
          'Unsere Organisation organisiert regelmäßige gemeinsame Ernteaktionen',
        explanationDe:
          'Richtig: Die Organisation veranstaltet regelmäßig gemeinsame Ernteaktionen.',
        explanationAr: 'صحيح: تنظم المؤسسة حملات حصاد جماعية منتظمة في الحي.',
      },
      {
        number: 53,
        statement: 'Kinder dürfen nur unter Aufsicht mitarbeiten.',
        solution: false,
        question:
          'Dürfen Kinder aus der Nachbarschaft die Beete aus Sicherheitsgründen nur unter strenger Aufsicht der Eltern betreten?',
        answer:
          'Nein, gerade größere Kinder aus dem Viertel kommen nach der Schule gern auch selbstständig zum Gießen vorbei — sie brauchen bei uns nicht ständig eine direkte Aufsicht.',
        evidenceQuote:
          'sie brauchen bei uns nicht ständig eine direkte Aufsicht',
        explanationDe:
          'Falsch: Kinder können auch selbstständig mithelfen, nicht nur unter Aufsicht.',
        explanationAr:
          'خطأ: لا يُشترط وجود إشراف دائم على الأطفال، إذ يمكنهم المشاركة والمساعدة باستقلالية.',
      },
      {
        number: 54,
        statement:
          'Einige Teilnehmer sind wegen der Unordnung wieder ausgestiegen.',
        solution: true,
        question:
          'Gibt es im offenen Gemeinschaftsgarten eigentlich manchmal Konflikte?',
        answer:
          'Ja, das gehört ehrlich dazu: Weil nicht jedes Beet wie mit dem Lineal gezogen aussieht, sind einige sehr ordnungsliebende Teilnehmer wegen der Unordnung leider wieder ausgestiegen.',
        evidenceQuote:
          'sind einige sehr ordnungsliebende Teilnehmer wegen der Unordnung leider wieder ausgestiegen',
        explanationDe:
          'Richtig: Manche Teilnehmer verließen das Projekt, weil es ihnen zu unordentlich war.',
        explanationAr:
          'صحيح: انسحب بعض المشاركين بالفعل لأنهم لم يتقبلوا الفوضى وعدم الترتيب الصارم.',
      },
      {
        number: 55,
        statement:
          'Tarek Hesse kann sich eine internationale Ausweitung vorstellen.',
        solution: true,
        question:
          'Bleibt Ihr Netzwerk auf deutsche Städte beschränkt oder denken Sie schon größer?',
        answer:
          'Wir bekommen bereits Anfragen aus Österreich, Polen und Frankreich — ich kann mir eine internationale Ausweitung unseres Gartennetzwerks sehr gut vorstellen.',
        evidenceQuote:
          'ich kann mir eine internationale Ausweitung unseres Gartennetzwerks sehr gut vorstellen',
        explanationDe:
          'Richtig: Er hält eine internationale Expansion des Projekts für gut vorstellbar.',
        explanationAr:
          'صحيح: يتصور طارق هيسه إمكانية توسيع شبكته ومشاريعه على المستوى الدولي.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART6: B2TelcSpezial2HoerenTopic[] =
  TEIL2_SEEDS_PART6.map(buildHoerenTeil2Topic);
