import type { TelcB2MuendlichT23Topic } from '../types/telcB2MuendlichT23';
import { TELC_B2_MUENDLICH_T2_INSTRUCTION_DE } from '../utils/telcB2MuendlichT23Logic';

export const TELC_B2_MUENDLICH_T23_PART5: TelcB2MuendlichT23Topic[] = [
  {
    id: 'b2-muendlich-t23-45',
    number: 45,
    numberLabel: '45',
    title: 'Kinder unterschätzen die Gefahren von Handy und Internet',
    titleAr: 'الأطفال يقللون من شأن مخاطر الهاتف والإنترنت',
    categoryDe: 'Bildung & Medien',
    categoryAr: 'التعليم والإعلام',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Eine europaweite Befragung im Auftrag der Europäischen Kommission unter Kindern zwischen neun und vierzehn Jahren aus allen EU-Staaten sowie Norwegen und Island zeigt ein klares Bild: Junge Menschen bewegen sich äußerst selbstbewusst in der digitalen Welt, unterschätzen jedoch häufig die damit verbundenen Risiken. Schon fast 75 Prozent der Neun- bis Zehnjährigen und rund 90 Prozent der Zwölf- bis Vierzehnjährigen besitzen ein eigenes Mobiltelefon.',
        'Dabei bergen Smartphone und Internet ernsthafte Gefahren. Über mobile Geräte sind gewaltverherrlichende oder jugendgefährdende Inhalte oft nur wenige Klicks entfernt. Immer häufiger berichten Kinder zudem von Cybermobbing, Beleidigungen, Drohungen oder Erpressungen per Telefon und Chat. Auch unbedacht aufgenommene Fotos können sich rasend schnell im Netz verbreiten und Betroffene dauerhaft belasten.',
        'Besonders nachdenklich stimmt ein weiteres Ergebnis der Studie: Obwohl vielen Kindern grundsätzlich bewusst ist, dass Gefahren existieren, wenden sie sich bei unangenehmen Erlebnissen häufig erst sehr spät an Erwachsene. Statt Eltern oder Lehrkräfte einzubeziehen, versuchen sie Probleme lieber allein oder mit gleichaltrigen Freunden zu klären – und ziehen Erwachsene oft erst dann hinzu, wenn die Lage bereits eskaliert ist.',
      ],
    },
    teil3: {
      titleDe: 'Geburtstagsgeschenk und Feier für einen Kursteilnehmer planen',
      titleAr: 'تخطيط هدية وحفلة عيد ميلاد لزميل في دورة اللغة',
      promptDe:
        'Ein Teilnehmer aus Ihrem Sprachkurs feiert am Wochenende Geburtstag. Überlegen Sie gemeinsam, welches gemeinsame Geschenk der Kurs überreichen könnte, wie die Feier ablaufen soll und wie Sie Einladungen, Essen, Musik und Kosten organisieren.',
    },
    help: {
      proArguments: [
        {
          de: 'Frühe Medienerziehung in Familie und Schule schützt Kinder wirksam vor Cybermobbing, Datenmissbrauch und ungeeigneten Inhalten.',
          ar: 'التربية الإعلامية المبكرة في الأسرة والمدرسة تحمي الأطفال من التنمر الإلكتروني وإساءة استخدام البيانات والمحتوى غير المناسب.',
        },
        {
          de: 'Kinderschutz-Einstellungen, klare Bildschirmzeiten und altersgerechte Apps helfen, Risiken im Alltag deutlich zu senken.',
          ar: 'إعدادات الرقابة الأبوية وتحديد أوقات الشاشة والتطبيقات المناسبة للعمر تقلل المخاطر اليومية بشكل ملموس.',
        },
        {
          de: 'Ein offenes, vertrauensvolles Gesprächsklima sorgt dafür, dass Kinder Probleme sofort melden, statt aus Angst vor Strafe zu schweigen.',
          ar: 'مناخ الحوار المفتوح والمليء بالثقة يجعل الأطفال يبلغون عن أي مشكلة فوراً بدلاً من الصمت خوفاً من العقاب.',
        },
      ],
      contraArguments: [
        {
          de: 'Komplette Handy- oder Internetverbote sind weltfremd, weil Kinder digitale Kompetenzen für Schule, Kontakte und Zukunft brauchen.',
          ar: 'المنع الكامل للهاتف والإنترنت غير واقعي لأن الأطفال يحتاجون إلى المهارات الرقمية للدراسة والتواصل والمستقبل.',
        },
        {
          de: 'Ständige Überwachung ohne Vertrauen führt dazu, dass Jugendliche Kontrollen umgehen und sich erst recht verschließen.',
          ar: 'المراقبة المفرطة دون ثقة تدفع المراهقين للتحايل وإخفاء ما يفعلونه.',
        },
        {
          de: 'Ein eigenes Handy bietet auch Vorteile wie Erreichbarkeit auf dem Schulweg und schnelle Hilfe im Notfall.',
          ar: 'امتلاك الهاتف له أيضاً فوائد مثل الاطمئنان في طريق المدرسة وطلب المساعدة بسرعة عند الطوارئ.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Meinung nach liegt die größte Gefahr nicht in der Technik selbst, sondern darin, Kinder damit allein zu lassen.',
          ar: 'برأيي لا يكمن الخطر الأكبر في التكنولوجيا نفسها، بل في ترك الأطفال يواجهونها بمفردهم.',
        },
        {
          de: 'Eltern sollten Kinder beim ersten Smartphone aktiv begleiten und gemeinsam klare Regeln für Fotos, Chats und Datenschutz vereinbaren.',
          ar: 'يجب على الأهل مرافقة أطفالهم عند اقتناء أول هاتف والاتفاق معهم على قواعد واضحة للصور والدردشة والخصوصية.',
        },
        {
          de: 'Wichtig ist vor allem die Botschaft: Egal was im Internet passiert – ihr könnt immer ohne Angst zu uns kommen.',
          ar: 'الأهم هو إيصال رسالة واضحة للطفل: مهما حدث على الإنترنت يمكنك دائماً اللجوء إلينا دون خوف.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir sammeln pro Kursteilnehmer einen kleinen Betrag (z. B. 5 Euro) und kaufen ein passendes Geschenk wie ein Buch, einen Gutschein oder ein schönes Fotoalbum mit Glückwünschen.',
          ar: 'نجمع مبلغاً رمزياً من كل طالب (مثل 5 يورو) ونشتري هدية مناسبة ككتاب أو قسيمة شراء أو ألبوم صور مع بطاقات تهنئة.',
        },
        {
          de: 'Wir feiern am Samstagabend in einem gemütlichen Park, Gemeinschaftsraum oder Restaurant und organisieren ein internationales Buffet, zu dem jeder etwas beisteuert.',
          ar: 'نحتفل مساء السبت في حديقة جميلة أو قاعة مشتركة أو مطعم مع بوفيه عالمي يساهم فيه الجميع بأطباق متنوعة.',
        },
        {
          de: 'Wir bereiten eine kleine Überraschung vor – zum Beispiel eine Geburtstagstorte, eine gemischte Musik-Playlist und ein kurzes Quiz über das Geburtstagskind.',
          ar: 'نجهز مفاجأة لطيفة مثل قالب حلوى وقائمة أغانٍ متنوعة ومسابقـة قصيرة مرحة عن صاحب العيد.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-46',
    number: 46,
    numberLabel: '46',
    title: 'Haustausch',
    titleAr: 'تبادل المنازل في العطلات',
    categoryDe: 'Alltag & Umwelt',
    categoryAr: 'الحياة اليومية والبيئة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Urlaub ohne Hotelkosten, ohne volles Buffet und ohne Gedränge am Pool: Beim sogenannten Haustausch überlassen sich zwei Familien gegenseitig ihre Wohnungen oder Häuser für die Ferien. Wer diese Reiseform wählt, spart nicht nur viel Geld, sondern genießt volle Privatsphäre und erlebt das Urlaubsland wie ein Einheimischer. Besonders reizvoll ist der Tausch über große Entfernungen oder Landesgrenzen hinweg, weil man den Alltag hinter sich lässt und tief in eine andere Lebensweise eintaucht.',
        'Die wichtigste Grundlage für einen gelungenen Haustausch ist jedoch gegenseitiges Vertrauen – und genau darin liegt für viele Menschen das größte Risiko. Niemand weiß im Voraus mit letzter Sicherheit, ob Sauberkeit, Ausstattung und Umgebung wirklich den eigenen Vorstellungen entsprechen. Fachleute raten deshalb, frühzeitig aktuelle Fotos auszutauschen, ausführlich zu telefonieren oder per Video zu sprechen und klare Hausregeln zu vereinbaren.',
        'Hinzu kommen ernsthafte rechtliche Unsicherheiten. Da meist keine verbindlichen Mietverträge abgeschlossen werden und Online-Plattformen lediglich als Vermittler auftreten, bleibt die Haftungsfrage im Schadensfall oft offen. Geht etwas zu Bruch oder verschwindet ein Gegenstand, kann es schwierig sein, Ansprüche durchzusetzen. Gründliche Vorbereitung, Referenzen und die Prüfung der eigenen Versicherung sind daher unerlässlich.',
      ],
    },
    teil3: {
      titleDe: 'Unterstützung bei der Lehrveranstaltung „Deutsch als Fremdsprache“',
      titleAr: 'المساعدة في تنظيم فعالية «الألمانية كلغة أجنبية» مع المعلمة',
      promptDe:
        'Ihre Lehrerin hat Sie zu einer Lehrveranstaltung mit dem Titel „Deutsch als Fremdsprache“ eingeladen, und Sie möchten sie dabei tatkräftig unterstützen. Überlegen Sie gemeinsam, wie Sie zum Gelingen beitragen können – etwa durch Erfahrungsberichte, Gruppenübungen, Materialien oder Organisation.',
    },
    help: {
      proArguments: [
        {
          de: 'Haustausch spart enorme Unterkunftskosten und macht längere Familienurlaube selbst in teuren Städten bezahlbar.',
          ar: 'يوفر تبادل المنازل تكاليف الإقامة الباهظة ويجعل العطلات العائلية الطويلة ممكنة حتى في المدن الغالية.',
        },
        {
          de: 'Man lebt authentisch mitten in einem Wohnviertel, lernt echte Nachbarschaften kennen und hat viel mehr Platz als in einem Hotelzimmer.',
          ar: 'تعيش تجربة أصيلة داخل حي سكني حقيقي وتتعرف إلى الثقافة المحلية بمساحة أوسع بكثير من غرفة الفندق.',
        },
        {
          de: 'Gleichzeitig ist die eigene Wohnung während des Urlaubs bewohnt, Pflanzen werden gegossen und Briefkästen geleert.',
          ar: 'في الوقت نفسه لا يبقى منزلك فارغاً أثناء السفر، بل يُعتنى بالنباتات والبريد.',
        },
      ],
      contraArguments: [
        {
          de: 'Fremde Menschen in den eigenen privaten Räumen wohnen zu lassen, erfordert viel Überwindung und birgt Risiken für Wertsachen.',
          ar: 'السماح لغرباء بالإقامة في مساحتك الخاصة يتطلب ثقة كبيرة ويحمل مخاطر على الممتلكات الثمينة.',
        },
        {
          de: 'Unklare Haftungs- und Versicherungsfragen können bei Beschädigungen oder kurzfristigen Absagen zu großen Problemen führen.',
          ar: 'غموض المسؤولية القانونية والتأمين قد يسبب مشكلات كبيرة في حال التلف أو الإلغاء المفاجئ.',
        },
        {
          de: 'Unterschiedliche Vorstellungen von Sauberkeit und Ordnung können am Urlaubsort schnell für Enttäuschung sorgen.',
          ar: 'اختلاف معايير النظافة والترتيب قد يسبب خيبة أمل فور الوصول إلى وجهة العطلة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde die Idee des Haustauschs spannend, würde sie aber nur über seriöse Plattformen mit Bewertungen und nach intensivem Videokontakt nutzen.',
          ar: 'أجد فكرة تبادل المنازل مشوقة، لكنني لن أجربها إلا عبر منصات موثوقة ذات تقييمات وبعد تواصل مرئي مفصل.',
        },
        {
          de: 'Vorab sollte man unbedingt eine schriftliche Vereinbarung treffen und mit der eigenen Haftpflicht- und Hausratversicherung sprechen.',
          ar: 'يجب قبل التبادل توقيع اتفاق مكتوب والتأكد من تغطية التأمين المنزلي وتأمين المسؤولية.',
        },
        {
          de: 'Für sehr sicherheitsbewusste Reisende bleiben Ferienwohnungen oder klassische Hotels dennoch die entspanntere Wahl.',
          ar: 'بالنسبة لمن يفضلون الأمان الكامل تبقى شقق العطلات والفنادق التقليدية خياراً أكثر راحة.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir übernehmen einen kurzen Praxisbeitrag aus Lernenden-Perspektive: Welche Methoden haben uns beim Deutschlernen wirklich geholfen?',
          ar: 'نقدم فقرة عملية من منظور المتعلمين حول أنجح الأساليب التي ساعدتنا فعلاً في تعلم اللغة الألمانية.',
        },
        {
          de: 'Wir helfen vor Ort beim Aufbau der Technik, beim Empfang der Gäste sowie beim Verteilen von Arbeitsblättern und Namensschildern.',
          ar: 'نساعد في تجهيز القاعة والتقنيات واستقبال الضيوف وتوزيع أوراق العمل وبطاقات الأسماء.',
        },
        {
          de: 'Wir moderieren eine kleine Gesprächsrunde oder ein Sprachspiel mit neuen Lernenden, um Hemmungen beim Sprechen abzubauen.',
          ar: 'ندير حلقة نقاش قصيرة أو لعبة لغوية مع المتعلمين الجدد لكسر حاجز الخجل عند التحدث.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-47',
    number: 47,
    numberLabel: '47',
    title: 'Sparkonto für Kinder',
    titleAr: 'حساب التوفير للأطفال',
    categoryDe: 'Arbeit & Wirtschaft',
    categoryAr: 'العمل والاقتصاد',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Früher war der Weg klar: Geldgeschenke von Eltern, Großeltern oder Paten wanderten ins Sparschwein und einmal jährlich aufs klassische Sparbuch. In Zeiten niedriger Zinsen wirft diese traditionelle Methode jedoch kaum noch Erträge ab. Verbrauchermagazine wie „Finanztest“ vergleichen deshalb regelmäßig die Angebote zahlreicher Banken und Sparkassen, um Eltern zeitgemäße Wege für den Vermögensaufbau ihrer Kinder aufzuzeigen.',
        'Für kleinere Geldgeschenke eignen sich spezielle Kinder-Spar- oder Guthabenkonten, die oft bessere Zinssätze bieten als Standardkonten, allerdings meist auf bestimmte Höchstbeträge – etwa 2.500 Euro – begrenzt sind. Bei größeren Einmalbeträgen ab 1.000 oder 5.000 Euro empfehlen Verbraucherschützer dagegen häufig Festgeldkonten mit fester Laufzeit und garantierter Verzinsung.',
        'Wer monatlich über viele Jahre hinweg sparen möchte und leichte Kursschwankungen akzeptiert, erzielt laut Fachleuten mit einem ETF-Sparplan langfristig deutlich höhere Renditechancen. Breit gestreute weltweite Aktienindizes wie der MSCI World verteilen das Risiko auf Hunderte Unternehmen weltweit und gelten über lange Anlagezeiträume als attraktive Alternative zum klassischen Sparbuch.',
      ],
    },
    teil3: {
      titleDe: 'Bücherspenden-Veranstaltung für die lokale Bibliothek organisieren',
      titleAr: 'تنظيم فعالية لجمع التبرعات بالكتب للمكتبة المحلية في الحي',
      promptDe:
        'Sie möchten in Ihrer Straße eine Veranstaltung organisieren, bei der Bücherspenden für die lokale Bibliothek gesammelt werden. Entwickeln Sie gemeinsam kreative Ideen für diese Nachbarschaftsaktion und teilen Sie alle organisatorischen Aufgaben sinnvoll untereinander auf.',
    },
    help: {
      proArguments: [
        {
          de: 'Ein eigenes Kinderkonto schafft finanzielle Rücklagen für Führerschein, Studium, Ausbildung oder die erste eigene Wohnung.',
          ar: 'حساب التوفير للطفل يوفر رصيداً مالياً مفيداً لاحقاً لرخصة القيادة أو الدراسة الجامعية أو السكن الأول.',
        },
        {
          de: 'Kinder lernen früh einen bewussten, verantwortungsvollen Umgang mit Geld, Sparen und langfristigen Zielen.',
          ar: 'يتعلم الأطفال منذ الصغر التعامل الواعي والمسؤول مع المال والادخار والتخطيط بعيد المدى.',
        },
        {
          de: 'Durch einen langen Anlagehorizont von 15 bis 18 Jahren lassen sich Zinseszins-Effekte oder breit gestreute Sparpläne optimal nutzen.',
          ar: 'بفضل الأفق الزمني الطويل (15 إلى 18 سنة) يمكن الاستفادة بشكل ممتاز من العوائد التراكمية وخطط الادخار المتنوعة.',
        },
      ],
      contraArguments: [
        {
          de: 'Klassische Sparbücher bringen nach Abzug der Inflation oft kaum realen Wertzuwachs.',
          ar: 'دفاتر التوفير التقليدية قد تفقد جزءاً من قيمتها الحقيقية مع التضخم وضعف الفوائد.',
        },
        {
          de: 'Aktien- oder ETF-Sparpläne unterliegen Kursschwankungen und verunsichern Eltern mit wenig Finanzwissen.',
          ar: 'خطط الصناديق الاستثمارية تخضع لتقلبات السوق وقد تثير قلق الآباء الذين لا يملكون خبرة مالية كافية.',
        },
        {
          de: 'Ab dem 18. Geburtstag gehört ein auf das Kind laufendes Konto rechtlich allein dem jungen Erwachsenen – auch wenn er es unüberlegt ausgeben könnte.',
          ar: 'عند بلوغ سن الثامنة عشرة يصبح الحساب المسجل باسم الطفل ملكاً قانونياً له بالكامل، مما قد يثير قلق الأهل من إنفاقه بتسرع.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde es äußerst sinnvoll, schon früh regelmäßig kleine Beträge für Kinder zurückzulegen – selbst 25 Euro im Monat summieren sich enorm.',
          ar: 'أرى من المفيد جداً ادخار مبالغ صغيرة بانتظام منذ سن مبكرة، فحتى 25 يورو شهرياً تتراكم بشكل ملحوظ.',
        },
        {
          de: 'Eine Mischung aus sicherem Sparkonto für kurzfristige Wünsche und einem breit gestreuten Langfrist-Sparplan erscheint mir am ausgewogensten.',
          ar: 'الجمع بين حساب توفير آمن للاحتياجات القريبة وخطة ادخار طويلة الأجل ومتنوعة هو الحل الأكثر توازناً.',
        },
        {
          de: 'Ebenso wichtig wie das Geld selbst ist es, Jugendlichen Finanzbildung mitzugeben, damit sie klug damit umgehen.',
          ar: 'لا يقل تعليم الشباب الثقافة المالية أهمية عن المال المدّخر نفسه كي يحسنوا إدارته.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Zuerst fragen wir bei der Bibliothek nach, welche Genres und Altersgruppen besonders gebraucht werden (z. B. Kinderbücher, Romane, Deutsch-Lernbücher).',
          ar: 'نسأل إدارة المكتبة أولاً عن أنواع الكتب الأكثر طلباً مثل كتب الأطفال والروايات وكتب تعلم الألمانية.',
        },
        {
          de: 'Wir verteilen freundliche Flyer in Briefkästen der Straße und organisieren einen kleinen Büchertag am Samstag mit Kaffee, Leseecke und Vorlesen für Kinder.',
          ar: 'نوزع منشورات ودية في صناديق البريد بالحي وننظم يوماً للكتاب يوم السبت مع قهوة وركن قراءة للأطفال.',
        },
        {
          de: 'Wir teilen die Aufgaben klar auf: Eine Person koordiniert Werbung und Transportkisten, die andere prüft den Zustand der Bücher und übergibt sie an die Bibliothek.',
          ar: 'نوزع المهام بوضوح: شخص يتولى الإعلان وصناديق النقل، وآخر يفرز الكتب السليمة ويسلمها للمكتبة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-48',
    number: 48,
    numberLabel: '48',
    title: 'Stadtwohnung oder Haus im Grünen?',
    titleAr: 'شقة في المدينة أم منزل في الريف؟',
    categoryDe: 'Alltag & Umwelt',
    categoryAr: 'الحياة اليومية والبيئة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Junge Berufstätige und kinderlose Paare schätzen meist das Leben in der Stadt: Arbeitsplatz, Universitäten, Kultur, Restaurants und Freizeitangebote liegen direkt vor der Haustür. Sobald jedoch Kinder geplant sind, erwacht bei vielen Stadtbewohnern der Wunsch nach einem eigenen Haus mit Garten im Grünen – fern von Lärm, Hektik und Abgasen.',
        'Stadtplaner und Umweltfachleute warnen allerdings vor den Schattenseiten dieses Traums. Neue Einfamilienhaussiedlungen am Ortsrand beschleunigen die Zersiedelung der Landschaft, weil Wald- und Ackerflächen versiegelt werden, statt freie Grundstücke in gewachsenen Ortskernen zu nutzen. Da solche Randgebiete selten gut an Bus und Bahn angebunden sind, benötigen Familien häufig ein zweites Auto für Beruf, Einkäufe und Schule – was Verkehr und Umweltbelastung erhöht. Auch Kinder sind dann oft auf das „Elterntaxi“ angewiesen, um Freunde, Sportvereine oder die Musikschule zu erreichen.',
        'Andererseits ist die Sehnsucht nach mehr Wohnraum, Ruhe und eigenem Garten im Sommer gut nachvollziehbar, denn ein Haus lässt sich viel freier gestalten als eine kleine Mietwohnung. Die Debatte zeigt den Zielkonflikt zwischen persönlichem Wohntraum und dem Schutz von Natur, Klima und Kulturlandschaften.',
      ],
    },
    teil3: {
      titleDe: 'Kursraum gemeinsam freundlicher gestalten',
      titleAr: 'تجميل قاعة الدورة التدريبية وجعلها أكثر ودية',
      promptDe:
        'Ihre Kursleiterin möchte den Kursraum freundlicher und einladender gestalten und bittet Sie um Unterstützung. Entwickeln Sie gemeinsam konkrete Verbesserungsvorschläge und berücksichtigen Sie dabei auch das Budget sowie die Frage, wer bei der Umsetzung helfen kann.',
    },
    help: {
      proArguments: [
        {
          de: 'Eine Stadtwohnung bietet kurze Wege zu Arbeit, Schulen, Ärzten und Kultur und ermöglicht ein umweltfreundliches Leben ohne eigenes Auto.',
          ar: 'توفر الشقة في المدينة مسافات قصيرة للعمل والمدارس والأطباء والثقافة، وتسمح بحياة صديقة للبيئة دون سيارة.',
        },
        {
          de: 'Ein Haus im Grünen punktet mit Ruhe, sauberer Luft, eigenem Garten, mehr Platz für Kinder und individueller Gestaltungsfreiheit.',
          ar: 'يتميز المنزل في الريف بالهدوء والهواء النقي والحديقة الخاصة والمساحة الأوسع للأطفال وحرية التصميم.',
        },
        {
          de: 'Mit Homeoffice und guter Bahnanbindung lassen sich heute in gut erschlossenen Kleinstädten die Vorteile beider Welten verbinden.',
          ar: 'مع العمل عن بُعد وشبكة القطارات الجيدة يمكن الجمع بين مزايا العالمين في المدن الصغيرة المتصلة جيداً.',
        },
      ],
      contraArguments: [
        {
          de: 'In Großstädten sind Mieten und Kaufpreise für Familien oft kaum bezahlbar, und es fehlt häufig an Grünflächen und Ruhe.',
          ar: 'في المدن الكبرى تكون الإيجارات وأسعار الشراء مرتفعة جداً للأسر مع قلة المساحات الخضراء والهدوء.',
        },
        {
          de: 'Auf dem Land führen lange Pendelstrecken, hohe Benzinkosten und fehlende Busverbindungen zu Stress und höherer Umweltbelastung.',
          ar: 'في الريف تؤدي المسافات الطويلة للعمل وتكاليف الوقود وقلة المواصلات العامة إلى الإجهاد وزيادة التلوث.',
        },
        {
          de: 'Ein eigenes Haus erfordert dauerhaft viel Zeit und Geld für Instandhaltung, Gartenarbeit und Heizkosten.',
          ar: 'امتلاك منزل مستقل يتطلب باستمرار وقتاً ومالاً للصيانة والعناية بالحديقة وتكاليف التدفئة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Meinung nach hängt die beste Wohnform stark von der jeweiligen Lebensphase ab.',
          ar: 'برأيي يعتمد خيار السكن الأفضل بدرجة كبيرة على المرحلة العمرية وظروف الحياة.',
        },
        {
          de: 'Am attraktivsten finde ich einen grünen Stadtteil oder eine Kleinstadt mit direkter S-Bahn-Verbindung – so vereint man Natur und Mobilität.',
          ar: 'أكثر ما يجذبني هو حي هادئ وأخضر داخل المدينة أو بلدة صغيرة مرتبطة بالقطار السريع، للجمع بين الطبيعة وسهولة التنقل.',
        },
        {
          de: 'Beim Bauen auf dem Land sollte man konsequent leere Grundstücke im Ortskern nutzen, statt neue Naturflächen zu zerstören.',
          ar: 'عند البناء في الريف يجب استغلال الأراضي المتاحة داخل التجمعات القائمة بدلاً من تدمير مساحات طبيعية جديدة.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Mit kleinem Budget bewirken wir viel: pflegeleichte Zimmerpflanzen, eine Pinnwand für Lerntipps und Fotos, freundliche Plakate sowie eine kleine Kaffee- und Tee-Ecke.',
          ar: 'بميزانية بسيطة نحدث فرقاً كبيراً: نباتات سهلة العناية، لوحة حائط لنصائح التعلم والصور، ملصقات مبهجة، وركن صغير للشاي والقهوة.',
        },
        {
          de: 'Wir ordnen die Tische in einer offenen U-Form an, damit Diskussionen leichter fallen, und bitten die Schule um einen kleinen Zuschuss für Farbe oder Regale.',
          ar: 'نرتب الطاولات على شكل حرف U لتسهيل النقاش، ونطلب من إدارة المعهد مساهمة بسيطة للرفوف أو الطلاء.',
        },
        {
          de: 'Am Samstagnachmittag treffen sich freiwillige Kursteilnehmer für zwei Stunden zum gemeinsamen Umgestalten – danach gibt es Pizza für alle Helfer.',
          ar: 'نجتمع مع المتطوعين من الطلاب عصر السبت لساعتين لتنفيذ الترتيبات، ونختتم العمل بوجبة بيتزا جماعية.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-49',
    number: 49,
    numberLabel: '49',
    title: 'Tattoo - Schmuck für die Ewigkeit',
    titleAr: 'الوشم – زينة للأبد',
    categoryDe: 'Gesellschaft',
    categoryAr: 'المجتمع',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Eine wertvolle Kette oder Uhr kann leicht verloren gehen – eine Tätowierung hingegen bleibt dauerhaft auf der Haut. Längst sind Tattoos keine Randerscheinung mehr, sondern mitten in der Gesellschaft angekommen: Prominente aus Sport, Musik und Politik zeigen sie selbstverständlich, und allein in Deutschland arbeiten mehrere tausend registrierte Studios bei weiter steigender Nachfrage.',
        'Gerade weil Tätowierungen für die Ewigkeit gedacht sind, sollte die Entscheidung niemals spontan getroffen werden. Zwei Fragen verdienen besondere Aufmerksamkeit: Erstens die Wahl der Körperstelle – denn deutlich sichtbare Motive an Händen, Hals oder Gesicht können in manchen konservativen Berufen mit Kundenkontakt noch immer zu Vorurteilen führen. Zweitens die Wahl des Motivs: Wer etwa den Namen des aktuellen Partners tätowieren lässt, steht nach einer möglichen Trennung vor einem schmerzhaften Erinnerungsproblem.',
        'Zwar erlaubt die moderne Medizin inzwischen das Entfernen ungeliebter Tattoos per Laserbehandlung. Trotz technischer Fortschritte bleibt eine Entfernung jedoch ausgesprochen langwierig, sehr teuer, schmerzhaft und hinterlässt manchmal Narben. Am Ende bleibt zudem eine ganz persönliche Frage: Was empfindet jeder Einzelne dauerhaft als schön?',
      ],
    },
    teil3: {
      titleDe: 'Dreitägige Fahrradtour mit dem Sprachkurs planen',
      titleAr: 'تخطيط رحلة بالدراجات لمدة ثلاثة أيام مع دورة اللغة',
      promptDe:
        'Sie möchten mit mehreren Teilnehmerinnen und Teilnehmern aus Ihrem Sprachkurs eine dreitägige Fahrradtour durch eine reizvolle Landschaft in Deutschland oder Ihrem Heimatland unternehmen. Einigen Sie sich rasch auf ein Ziel und planen Sie Tagesetappen, Besichtigungen, Übernachtungen und das optimale Gepäck.',
    },
    help: {
      proArguments: [
        {
          de: 'Ein gut überlegtes Tattoo ist eine individuelle Kunstform und kann wichtige Lebensereignisse oder Werte persönlich ausdrücken.',
          ar: 'الوشم المدروس بعناية يُعد شكلاً من أشكال التعبير الفني الشخصي عن محطات أو قيم مهمة في الحياة.',
        },
        {
          de: 'Die gesellschaftliche Akzeptanz ist stark gewachsen, sodass Menschen heute freier über ihr äußeres Erscheinungsbild entscheiden können.',
          ar: 'ازداد التقبل المجتمعي بشكل كبير، مما يمنح الأفراد حرية أوسع في اختيار مظهرهم الخارجي.',
        },
        {
          de: 'Seriöse, hygienisch geprüfte Studios arbeiten heute nach hohen Qualitäts- und Sicherheitsstandards.',
          ar: 'تعمل الاستوديوهات المرخصة والملتزمة بالنظافة اليوم وفق معايير عالية من الجودة والسلامة.',
        },
      ],
      contraArguments: [
        {
          de: 'Geschmack und Lebensumstände verändern sich – ein mit 18 gewähltes Motiv gefällt einem zwanzig Jahre später oft nicht mehr.',
          ar: 'تتغير الأذواق وظروف الحياة؛ فالشكل الذي يعجب الشخص في الثامنة عشرة قد يندم عليه بعد عشرين عاماً.',
        },
        {
          de: 'Gesundheitliche Risiken wie Allergien, Infektionen oder bedenkliche Farbstoffe sowie kostspielige, schmerzhafte Laserentfernungen sind nicht zu unterschätzen.',
          ar: 'لا يُستهان بالمخاطر الصحية كالحساسية والعدوى، بالإضافة إلى كلفة وألم الإزالة بالليزر.',
        },
        {
          de: 'In manchen Branchen und Kulturen bestehen bei stark sichtbaren Tätowierungen weiterhin berufliche oder soziale Vorbehalte.',
          ar: 'في بعض المهن والثقافات ما تزال هناك تحفظات مهنية أو اجتماعية تجاه الوشم الظاهر بشدة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich respektiere die persönliche Entscheidung jedes Erwachsenen, würde aber jedem raten, mindestens ein Jahr über Motiv und Stelle nachzudenken.',
          ar: 'أحترم حرية قرار كل شخص بالغ، لكنني أنصح بالتفكير لمدة عام على الأقل في الشكل والمكان قبل التنفيذ.',
        },
        {
          de: 'Besonders Namen von Partnern oder sehr auffällige Stellen wie Gesicht und Hände halte ich für extrem riskant.',
          ar: 'أرى أن وشم أسماء الشركاء أو الأماكن الظاهرة جداً كالوجه واليدين أمر محفوف بالمخاطر.',
        },
        {
          de: 'Im Berufsleben sollte stets die fachliche Leistung zählen und nicht, ob jemand ein Tattoo trägt.',
          ar: 'في بيئة العمل يجب أن يكون المعيار دائماً هو الكفاءة المهنية وليس المظهر الخارجي.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir wählen einen flachen, gut ausgebauten Flussradweg wie den Elbe- oder Moselradweg mit gemütlichen Tagesetappen von rund 40 bis 50 Kilometern.',
          ar: 'نختار مسار دراجات سهلاً ومجهزاً على ضفاف نهر الإلبه أو الموزل بمسافات يومية مريحة بين 40 و50 كيلومتراً.',
        },
        {
          de: 'Entlang der Strecke planen wir Pausen in historischen Altstädten, Burgen oder Weingütern und reservieren fahrradfreundliche Jugendherbergen oder Pensionen.',
          ar: 'نخطط لاستراحات في بلدات تاريخية أو قلاع على الطريق ونحجز بيوت شباب أو نُزلاً مناسبة لراكبي الدراجات.',
        },
        {
          de: 'Für leichtes Gepäck packen wir nur das Nötigste in Satteltaschen: Regenjacke, Helm, Trinkflasche, Flickzeug, Erste-Hilfe-Set und bequeme Wechselkleidung.',
          ar: 'للحفاظ على خفة الأمتعة نأخذ الضروريات فقط في حقائب الدراجة: سترة مطر، خوذة، ماء، عدة إصلاح، إسعافات أولية وملابس خفيفة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-50',
    number: 50,
    numberLabel: '50',
    title: 'Alkoholmissbrauch',
    titleAr: 'إساءة استهلاك الكحول لدى الشباب',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Unbegrenzt Alkohol zu einem niedrigen Festpreis trinken – gegen sogenannte Flatrate-Partys fordern Innenpolitiker in Deutschland seit Jahren entschiedene Verbote. Nach dem tragischen Tod eines 16-jährigen Schülers in Berlin flammte die bundesweite Debatte um strengere Regeln im Jugendschutz- und Gaststättenrecht neu auf. Einzelne Bundesländer wie Bremen kündigten an, solche Lockangebote rasch über landesrechtliche Vorgaben zu unterbinden.',
        'Schon heute schreibt das deutsche Gesetz klare Grenzen vor: Bier, Wein und Sekt dürfen erst ab 16 Jahren abgegeben werden, hochprozentige Spirituosen erst ab 18 Jahren. Zudem ist es Gastwirten ausdrücklich untersagt, offensichtlich Betrunkenen weiteren Alkohol auszuschenken. Viele Politiker bemängeln jedoch, dass diese bestehenden Vorschriften in der Praxis zu selten kontrolliert und zu milde geahndet werden.',
        'Zahlen von Gesundheits- und Präventionsstellen unterstreichen die Dringlichkeit des Problems: Laut Bundeszentrale für gesundheitliche Aufklärung hat bundesweit bereits mehr als ein Drittel der Zwölf- bis Siebzehnjährigen mindestens einmal einen Alkoholrausch erlebt. Besonders alarmierend stiegen zeitweise die Klinikeinweisungen wegen schwerer Alkoholvergiftung – sowohl bei 15- bis 19-Jährigen als auch bei Kindern zwischen zehn und vierzehn Jahren.',
      ],
    },
    teil3: {
      titleDe: 'Spendenkonzept für Straßenkinder konkret planen',
      titleAr: 'تطوير خطة تفصيلية لجمع التبرعات لأطفال الشوارع',
      promptDe:
        'Um wirksam Geld für Straßenkinder zu sammeln, möchten Sie gemeinsam überzeugende Aktionsideen erarbeiten und alle Einzelheiten klären. Besprechen Sie Ihre Vorschläge und einigen Sie sich verbindlich darauf, wer welche Aufgabe wann übernimmt.',
    },
    help: {
      proArguments: [
        {
          de: 'Ein striktes Verbot von Flatrate-Partys und Billig-Lockangeboten verhindert gefährliches Komasaufen bei Jugendlichen.',
          ar: 'حظر حفلات الشرب غير المحدود والعروض الرخيصة يحد من حالات التسمم الكحولي الخطيرة لدى المراهقين.',
        },
        {
          de: 'Strengere Ausweiskontrollen, empfindliche Bußgelder bei Verstößen und höhere Alkoholsteuern wirken nachweislich abschreckend.',
          ar: 'تشديد فحص الهوية والغرامات الصارمة ورفع الضرائب على الكحول أثبتت فاعليتها في الردع.',
        },
        {
          de: 'Frühe Suchtprävention an Schulen, Sportvereine und ehrliche Gespräche im Elternhaus stärken Jugendliche gegen Gruppendruck.',
          ar: 'التوعية المبكرة في المدارس والأنشطة الرياضية والحوار الأسري الصادق تحصّن الشباب ضد ضغط الأقران.',
        },
      ],
      contraArguments: [
        {
          de: 'Reine Verbote verlagern das Trinken teilweise von kontrollierten Lokalen in unbeaufsichtigte Parks oder Privaträume.',
          ar: 'المنع وحده قد ينقل تعاطي الكحول من الأماكن الخاضعة للرقابة إلى الحدائق أو الجلسات الخاصة بلا إشراف.',
        },
        {
          de: 'Solange Alkohol in Werbung, Sport und Alltag als selbstverständlicher Spaßfaktor inszeniert wird, greifen einzelne Gesetze zu kurz.',
          ar: 'ما دام الكحول يُروَّج في الإعلانات والحياة اليومية كرمز للمتعة، فلن تكفي القوانين المنفردة وحدها.',
        },
        {
          de: 'Manche fordern statt neuer Gesetze vor allem eine konsequente Durchsetzung der bestehenden Jugendschutzregeln.',
          ar: 'يرى البعض أن الأهم من سن قوانين جديدة هو التطبيق الجاد والصالح لقوانين حماية الشباب القائمة فعلاً.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Überzeugung nach gehören Flatrate-Partys und Alkoholwerbung, die junge Menschen anspricht, konsequent verboten.',
          ar: 'بحسب قناعتي يجب حظر حفلات الشرب المفتوح وإعلانات الكحول الموجهة للشباب بشكل صارم.',
        },
        {
          de: 'Entscheidend ist die Vorbildfunktion der Erwachsenen sowie eine enge Zusammenarbeit von Eltern, Schulen und Behörden.',
          ar: 'الأهم هو قدوة الكبار والتعاون الوثيق بين الأسرة والمدرسة والجهات المختصة.',
        },
        {
          de: 'Jugendliche brauchen attraktive alkoholfreie Treffpunkte und vertrauenswürdige Ansprechpartner bei Problemen.',
          ar: 'يحتاج الشباب إلى أماكن تجمع جذابة خالية من الكحول وإلى أشخاص موثوقين يلجؤون إليهم عند المشكلات.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir kombinieren zwei Aktionen: einen Sponsorenlauf am Wochenende (für jeden gelaufenen Kilometer spenden Unterstützer) und einen kleinen Kunst- und Buchbasar.',
          ar: 'نجمع بين مبادرتين: سباق جري برعاية متبرعين في عطلة نهاية الأسبوع وبازار صغير للكتب والأعمال اليدوية.',
        },
        {
          de: 'Wir arbeiten mit einem anerkannten gemeinnützigen Verein zusammen, damit alle Spender volle Transparenz und Spendenquittungen erhalten.',
          ar: 'نتعاون مع جمعية خيرية معتمدة لضمان الشفافية الكاملة وتوفير إيصالات رسمية للمتبرعين.',
        },
        {
          de: 'Wir legen klare Zuständigkeiten fest: Woche 1 Genehmigung & Partner, Woche 2–3 Plakate & Online-Aufruf, Woche 4 Durchführung und öffentliche Ergebnisbekanntgabe.',
          ar: 'نحدد المسؤوليات بدقة: الأسبوع الأول للتصاريح والشركاء، الثاني والثالث للإعلان، والرابع للتنفيذ وإعلان المبلغ المحصّل.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-51',
    number: 51,
    numberLabel: '51',
    title: 'Antibiotika',
    titleAr: 'المضادات الحيوية ومقاومة البكتيريا',
    categoryDe: 'Gesundheit',
    categoryAr: 'الصحة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Antibiotika gehören zu den wichtigsten Entdeckungen der modernen Medizin, weil sie gefährliche bakterielle Infektionen wie Lungenentzündungen oder schwere Halsentzündungen zuverlässig heilen können. Doch in den letzten Jahren beobachten Ärztinnen, Ärzte und Forschende eine besorgniserregende Entwicklung: Immer mehr Bakterienstämme werden gegen gängige Wirkstoffe resistent, sodass bewährte Medikamente ihre Wirksamkeit verlieren.',
        'Die Ursachen für diese Resistenzbildung sind vielfältig. Einerseits wurden Antibiotika jahrelang zu häufig verschrieben – oft sogar bei harmlosen viralen Erkältungen mit Husten und Schnupfen, gegen die sie überhaupt nicht helfen. Andererseits gelangen über den massenhaften Einsatz in der industriellen Tierhaltung resistente Keime in Umwelt und Nahrungskette. Hinzu kommt fehlerhaftes Verhalten von Patienten, die ihre Tabletten vorzeitig absetzen, sobald die Beschwerden nachlassen, wodurch widerstandsfähige Bakterien überleben und sich vermehren.',
        'Was ist also der richtige Weg? Bei leichten Beschwerden können nach ärztlicher Rücksprache zunächst pflanzliche Hausmittel wie Salbei bei Halsentzündungen, Thymian bei Husten oder Teebaumöl helfen. Gleichzeitig warnen Mediziner vor pauschaler Ablehnung: Bei schweren bakteriellen Infektionen retten Antibiotika nach wie vor Leben. Entscheidend sind gezielte Diagnostik, bessere Aufklärung in der Arztpraxis und eine streng vorschriftsmäßige Einnahme.',
      ],
    },
    teil3: {
      titleDe: 'Infotag „Neue Medien: Internet, Handys und mehr“ planen',
      titleAr: 'تخطيط يوم تعريفي حول «الإعلام الجديد: الإنترنت والهواتف الذكية»',
      promptDe:
        'An einem Bildungsinstitut in Ihrer Stadt soll ein Infotag zum Thema „Neue Medien: Internet, Handys/Smartphones und mehr“ stattfinden, und Sie helfen bei der Organisation. Planen Sie gemeinsam Vorträge, Workshops, Informationsmaterial, Poster und passende Werbemaßnahmen.',
    },
    help: {
      proArguments: [
        {
          de: 'Bei schweren bakteriellen Erkrankungen wie Blutvergiftung oder Lungenentzündung sind Antibiotika unverzichtbare Lebensretter.',
          ar: 'في العدوى البكتيرية الخطيرة كالتهاب الرئة أو تسمم الدم تُعد المضادات الحيوية منقذة للحياة ولا غنى عنها.',
        },
        {
          de: 'Schnelltests in Arztpraxen helfen heute dabei, bakterielle von viralen Infekten zu unterscheiden und unnötige Rezepte zu vermeiden.',
          ar: 'تساعد الفحوصات السريعة في العيادات اليوم على التمييز بين العدوى البكتيرية والفيروسية وتجنب الوصفات غير الضرورية.',
        },
        {
          de: 'Strenge Regeln in der Landwirtschaft und eine gewissenhafte Einnahme nach ärztlichem Plan bremsen die Ausbreitung von Resistenzen wirksam ab.',
          ar: 'الضوابط الصارمة في تربية الحيوانات والالتزام الكامل بجرعة الطبيب يبطئان انتشار البكتيريا المقاومة.',
        },
      ],
      contraArguments: [
        {
          de: 'Leichtfertige Verschreibungen bei normalen Erkältungen schaden der Darmflora und fördern weltweit gefährliche multiresistente Keime.',
          ar: 'الوصف المتسرع عند نزلات البرد العادية يضر ببكتيريا الأمعاء ويسرّع ظهور جراثيم مقاومة خطيرة عالمياً.',
        },
        {
          de: 'Der massenhafte Antibiotika-Einsatz in der Massentierhaltung gefährdet die Wirksamkeit wichtiger Notfallmedikamente für Menschen.',
          ar: 'الاستخدام المكثف للمضادات الحيوية في المزارع الصناعية يهدد فاعلية الأدوية المنقذة لحياة البشر.',
        },
        {
          de: 'Uninformierte Selbstmedikation oder das vorzeitige Absetzen von Tabletten verschärft das Resistenzproblem erheblich.',
          ar: 'التداوي الذاتي غير الواعي أو إيقاف الدواء قبل إتمام المدة يفاقم مشكلة المقاومة البكتيرية بشدة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Meiner Ansicht nach gilt bei Antibiotika der Grundsatz: so selten wie möglich, aber so konsequent wie nötig.',
          ar: 'برأيي القاعدة الذهبية للمضادات الحيوية هي: أقل استخدام ممكن، ولكن بالتزام كامل عند الضرورة.',
        },
        {
          de: 'Patienten sollten niemals Druck auf ihren Arzt ausüben, bei einer einfachen Erkältung sofort ein Antibiotikum zu verschreiben.',
          ar: 'لا ينبغي للمرضى الضغط على الطبيب لوصف مضاد حيوي عند نزلة برد عادية.',
        },
        {
          de: 'Wenn ein Antibiotikum unvermeidbar ist, muss es exakt nach ärztlicher Anweisung bis zum Schluss eingenommen werden.',
          ar: 'عندما يكون المضاد الحيوي ضرورياً يجب تناوله بدقة وفق تعليمات الطبيب حتى نهاية المدة المحددة.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir gestalten ein praxisnahes Programm für verschiedene Zielgruppen: Kurzvorträge zu Datenschutz, Fake News, KI-Tools und sicherer Smartphone-Nutzung für Kinder und Senioren.',
          ar: 'نعد برنامجاً عملياً لمختلف الفئات: محاضرات قصيرة حول حماية البيانات والأخبار الزائفة والذكاء الاصطناعي والاستخدام الآمن للهاتف للأطفال وكبار السن.',
        },
        {
          de: 'Wir richten interaktive Beratungsstationen ein, an denen Besucher direkt Fragen zu Privatsphäre-Einstellungen oder nützlichen Lern-Apps stellen können.',
          ar: 'نجهز منصات استشارية تفاعلية يمكن للزوار فيها طرح أسئلة عملية حول إعدادات الخصوصية والتطبيقات التعليمية المفيدة.',
        },
        {
          de: 'Wir bewerben den Infotag über Poster in Bibliotheken, Schulen und Cafés, über lokale Zeitungen und die Website des Bildungsinstituts und verteilen kompakte Checklisten zum Mitnehmen.',
          ar: 'نعلن عن اليوم التعريفي عبر ملصقات في المكتبات والمدارس والمقاهي والصحف المحلية وموقع المعهد مع توزيع كتيبات إرشادية مختصرة.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-52',
    number: 52,
    numberLabel: '52',
    title: 'Englisch als weltweite Unternehmenssprache',
    titleAr: 'الإنجليزية كلغة عالمية للشركات',
    categoryDe: 'Arbeit & Wirtschaft',
    categoryAr: 'العمل والاقتصاد',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'In international tätigen Konzernen ist Englisch längst zur selbstverständlichen Arbeitssprache geworden – selbst an Standorten in nicht englischsprachigen Ländern. Internet und globale Vernetzung haben diese Entwicklung weiter beschleunigt. Befürworter betonen den praktischen Nutzen: Eine einheitliche Sprache erleichtert weltweite Kontakte, beschleunigt Zusammenarbeit in internationalen Teams und spart erhebliche Kosten für Übersetzungen und Dolmetscher.',
        'Kritiker wenden jedoch ein, dass Sprache weit mehr transportiert als bloße Sachinformationen. Wer gezwungen ist, komplexe Themen in einer unvollkommen beherrschten Fremdsprache zu diskutieren, verliert oft sprachliche Nuancen, Überzeugungskraft und emotionale Tiefe. Gerade fachlich starke Mitarbeiterinnen und Mitarbeiter fühlen sich in Meetings mitunter verunsichert oder benachteiligt, wenn ihr englischer Wortschatz hinter dem ihrer Muttersprache zurückbleibt.',
        'Zudem warnen Kommunikationsforscher vor einer trügerischen Illusion: Dieselben englischen Wörter können je nach kulturellem Hintergrund unterschiedlich verstanden werden, und starke Akzente erschweren mitunter echte Verständigung. Geht sprachliche Vielfalt im Unternehmen völlig verloren, drohen wertvolle Denkweisen und kreative Ideen unterzugehen. Viele Experten plädieren daher dafür, Englisch gezielt als Brücke zu nutzen, zugleich aber Mehrsprachigkeit und kulturelle Vielfalt bewusst zu pflegen.',
      ],
    },
    teil3: {
      titleDe: 'Gemeinsame Buchvorstellung in der Klasse planen',
      titleAr: 'تخطيط عرض تقديمي مشترك لكتاب في الصف',
      promptDe:
        'Sie sollen gemeinsam ein Buch in Ihrer Klasse vorstellen. Überlegen Sie, welches Buch Sie auswählen, wie Sie den Vortrag aufbauen (kapitelweise oder als Gesamtüberblick), wer welche Schwerpunkte (Inhalt, Interpretation, Hintergrund) übernimmt, ob Sie kurze Passagen vorlesen und welche Infos auf den Handzettel gehören.',
    },
    help: {
      proArguments: [
        {
          de: 'Eine gemeinsame Konzernsprache vereinfacht internationale Projekte, Dokumentation und interne Mobilität zwischen Standorten erheblich.',
          ar: 'لغة الشركة الموحدة تسهل المشاريع الدولية والتوثيق والتنقل الوظيفي بين الفروع حول العالم.',
        },
        {
          de: 'Unternehmen sparen viel Zeit und Geld für Übersetzungen und können weltweit schneller Talente rekrutieren.',
          ar: 'توفر الشركات وقتاً ومالاً كبيرين في الترجمة وتستطيع استقطاب الكفاءات عالمياً بسهولة أكبر.',
        },
        {
          de: 'Englisch bietet für die meisten Beschäftigten aus verschiedenen Ländern den kleinsten gemeinsamen Nenner.',
          ar: 'تمثل الإنجليزية القاسم المشترك الأسهل للتفاهم بين موظفين من جنسيات متعددة.',
        },
      ],
      contraArguments: [
        {
          de: 'Mitarbeiter mit schwächeren Englischkenntnissen geraten trotz hoher Fachkompetenz leicht ins Hintertreffen und beteiligen sich seltener.',
          ar: 'الموظفون الأقل إتقاناً للإنجليزية قد يشعرون بتراجع فرصهم رغم كفاءتهم المهنية العالية وتقل مشاركتهم في النقاشات.',
        },
        {
          de: 'Feine kulturelle Zwischentöne, Humor und präzise Argumente gehen in einer Fremdsprache leicht verloren und führen zu Missverständnissen.',
          ar: 'الفروق الثقافية الدقيقة والتفاصيل اللغوية قد تضيع في اللغة الأجنبية مما يسبب سوء فهم.',
        },
        {
          de: 'Lokale Märkte, Kunden und regionale Sprachen dürfen nicht vernachlässigt werden.',
          ar: 'لا ينبغي إهمال الأسواق المحلية والعملاء واللغات الوطنية لصالح لغة واحدة فقط.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich halte Englisch als internationale Arbeitssprache für praktisch unverzichtbar, solange Firmen ihre Mitarbeiter mit Sprachkursen unterstützen.',
          ar: 'أرى أن الإنجليزية لغة عمل دولية لا غنى عنها، شرط أن تدعم الشركات موظفيها بدورات تدريبية مناسبة.',
        },
        {
          de: 'In lokalen Teams ohne internationale Beteiligung sollte man jedoch natürlich weiter die jeweilige Landessprache sprechen dürfen.',
          ar: 'أما في الفرق المحلية التي لا تضم أطرافاً دولية فيجب السماح بالتواصل باللغة المحلية بشكل طبيعي.',
        },
        {
          de: 'Wichtig ist eine fehlertolerante Kultur, in der gute Ideen mehr zählen als ein perfekter Akzent.',
          ar: 'الأهم هو ثقافة عمل متسامحة مع الأخطاء اللغوية تُقدّر الأفكار الجيدة أكثر من اللهجة المثالية.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir wählen ein bekanntes, spannendes deutschsprachiges Buch (z. B. „Tschick“ oder „Der Vorleser“) und strukturieren den Vortrag als klaren Gesamtüberblick statt einer langen Kapitel-für-Kapitel-Nacherzählung.',
          ar: 'نختار كتاباً ألمانياً مشوقاً ومعروفاً وننظم العرض كنظرة شاملة منظمة بدلاً من سرد مطوّل لكل فصل على حدة.',
        },
        {
          de: 'Wir teilen die Rollen fair: Eine Person stellt Autor, Hintergrund und Handlung vor, die andere übernimmt Hauptfiguren, Interpretation und unsere persönliche Bewertung.',
          ar: 'نوزع الأدوار بعدالة: شخص يعرض المؤلف والخلفية وملخص الأحداث، والآخر يتناول الشخصيات الرئيسية والتحليل والتقييم الشخصي.',
        },
        {
          de: 'Wir lesen eine besonders ausdrucksstarke Passage von höchstens zwei Minuten vor und verteilen einen übersichtlichen einseitigen Handzettel mit Eckdaten, Zitat und Diskussionsfrage.',
          ar: 'نقرأ فقرة معبرة قصيرة لا تتجاوز دقيقتين، ونوزع ورقة ملخصة من صفحة واحدة تضم أبرز البيانات واقتباساً وسؤالاً للنقاش.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-53',
    number: 53,
    numberLabel: '53',
    title: 'Glücklich ohne Geld und Karriere',
    titleAr: 'سعيد بدون مال ومسيرة مهنية – التدريب العملي',
    categoryDe: 'Arbeit & Wirtschaft',
    categoryAr: 'العمل والاقتصاد',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Kaum Gehalt, keine feste Stelle in Aussicht – und dennoch überwiegend zufrieden: Zu diesem überraschenden Ergebnis kam eine große Befragung unter Praktikantinnen und Praktikanten in Deutschland. Fast zwei Drittel der Teilnehmenden zeigten sich mit ihren praktischen Einblicken in die Berufswelt zufrieden, obwohl sie für ihre Arbeit nur eine geringe Vergütung oder gar keine Bezahlung erhielten.',
        'Allerdings zeigen sich gewaltige Unterschiede zwischen den Branchen. Besonders positiv bewerteten Praktikanten ihre Zeit in Bereichen wie Konsumgüterindustrie, Versicherungen, Telekommunikation sowie Internet und Multimedia, wo rund 84 Prozent zufrieden waren. In der Gastronomie oder Metallverarbeitung äußerten sich dagegen mehr als die Hälfte der Befragten unzufrieden. Zudem fiel auf, dass Hochschulabsolventen häufiger zufrieden waren als andere Gruppen – vermutlich weil das Studium viel Theorie vermittelt und sie nun endlich echte Berufspraxis sammeln können.',
        'Einige Arbeitsmarktexperten relativieren daher das Schlagwort der „Generation Praktikum“ und meinen, endlose unbezahlte Praktikumsketten träfen vor allem auf einzelne Branchen zu. Gleichzeitig bleibt die politische Debatte aktuell, wie faire Verträge, klare Lernziele und eine angemessene Vergütung für Praktikanten gesetzlich zuverlässig gesichert werden können.',
      ],
    },
    teil3: {
      titleDe: 'Studienreise einer Schülergruppe zu Bildungssystemen planen',
      titleAr: 'تخطيط رحلة دراسية لمجموعة طلاب للتعرف إلى أنظمة التعليم في بلدك',
      promptDe:
        'Eine Schülergruppe unternimmt eine Studienreise in Ihr Heimatland, um die Bildungssysteme verschiedener Regionen kennenzulernen. Einigen Sie sich schnell auf ein Land und planen Sie ein informatives, lehrreiches Programm mit Besuchen in Schulen, Universitäten, Bibliotheken, Vorträgen und kulturellem Austausch.',
    },
    help: {
      proArguments: [
        {
          de: 'Gute Praktika bieten wertvolle Berufsorientierung, echte Praxiserfahrung und wichtige Kontakte für den späteren Berufseinstieg.',
          ar: 'يوفر التدريب العملي الجيد توجيهاً مهنياً قيماً وخبرة واقعية وعلاقات مفيدة للانطلاق في سوق العمل.',
        },
        {
          de: 'Besonders für Studierende schließen Praktika die Lücke zwischen theoretischem Wissen an der Universität und dem Arbeitsalltag.',
          ar: 'بالنسبة لطلاب الجامعات خصوصاً، يسد التدريب العملي الفجوة بين المعرفة النظرية والعمل الميداني.',
        },
        {
          de: 'Zufriedenheit im Beruf hängt nicht allein vom Geld ab, sondern auch von Wertschätzung, Lernfortschritt und gutem Teamklima.',
          ar: 'الرضا المهني لا يعتمد على المال وحده، بل أيضاً على التقدير والتعلم الفعلي وبيئة العمل الإيجابية.',
        },
      ],
      contraArguments: [
        {
          de: 'Unbezahlte Vollzeitpraktika benachteiligen junge Menschen aus Familien ohne finanzielle Rücklagen erheblich.',
          ar: 'التدريب غير المدفوع بدوام كامل يظلم الشباب من الأسر التي لا تملك إمكانات مالية لدعمهم.',
        },
        {
          de: 'Manche Betriebe nutzen Praktikanten als billige Arbeitskräfte für Routineaufgaben statt ihnen echte Ausbildung zu bieten.',
          ar: 'تستغل بعض الشركات المتدربين كعمالة رخيصة في مهام روتينية بدلاً من تقديم تدريب حقيقي.',
        },
        {
          de: 'Langfristige Perspektiven und eine faire Bezahlung sind notwendig, damit Motivation nicht in Frustration umschlägt.',
          ar: 'الآفاق المستقبلية الواضحة والأجر العادل ضروريان حتى لا يتحول الحماس إلى إحباط.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich finde Praktika sehr wertvoll, aber sobald ein Praktikum länger als einige Wochen dauert oder produktive Arbeit umfasst, muss es fair bezahlt werden.',
          ar: 'أرى أن التدريب العملي مفيد جداً، لكنه يجب أن يكون مدفوعاً بعدالة متى تجاوز بضعة أسابيع أو تضمن عملاً إنتاجياً حقيقياً.',
        },
        {
          de: 'Entscheidend für ein gutes Praktikum sind ein fester Ansprechpartner, klare Lernziele und echtes Feedback.',
          ar: 'العوامل الحاسمة لنجاح التدريب هي وجود مشرف مخصص وأهداف تعلم واضحة وتقييم بنّاء.',
        },
        {
          de: 'Geld allein macht zwar nicht glücklich, aber finanzielle Sicherheit ist eine wichtige Grundlage für chancengleiche Berufseinstiege.',
          ar: 'المال وحده لا يصنع السعادة، لكن الأمان المالي أساس مهم لتكافؤ الفرص عند بدء المسار المهني.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir planen eine einwöchige Studienreise in zwei unterschiedliche Regionen (Großstadt und ländliche Region), um Kontraste im Bildungssystem hautnah zu zeigen.',
          ar: 'نخطط لرحلة دراسية لمدة أسبوع تشمل منطقتين مختلفتين (مدينة كبرى ومنطقة ريفية) لإظهار التنوع في النظام التعليمي عن قرب.',
        },
        {
          de: 'Das Fachprogramm umfasst Hospitationen in einer öffentlichen und einer beruflichen Schule, eine Universitätsführung, einen Bibliotheksbesuch sowie ein Gespräch mit Bildungsfachleuten.',
          ar: 'يشمل البرنامج العلمي حضور حصص في مدرسة حكومية ومهنية، وجولة جامعية، وزيارة مكتبة كبرى، ولقاءً مع مختصين في التعليم.',
        },
        {
          de: 'Für direkten Austausch organisieren wir gemeinsame Diskussionsrunden mit einheimischen Schülern, eine Stadtführung und ein Abschlussforum zum Vergleichen der Eindrücke.',
          ar: 'لتعزيز التبادل المباشر ننظم جلسات حوار مع طلاب محليين وجولة في المدينة ولقاءً ختامياً لمقارنة الأنظمة والانطباعات.',
        },
      ],
    },
  },
  {
    id: 'b2-muendlich-t23-54',
    number: 54,
    numberLabel: '54',
    title: 'Wo sollen wir einkaufen?',
    titleAr: 'أين ينبغي أن نتسوق؟',
    categoryDe: 'Alltag & Umwelt',
    categoryAr: 'الحياة اليومية والبيئة',
    isFreeForGuests: false,
    teil2: {
      instructionDe: TELC_B2_MUENDLICH_T2_INSTRUCTION_DE,
      articleParagraphs: [
        'Die achtjährige Jana aus Frankfurt liebt gemeinsame Familientage in der Innenstadt. Besonders ein Bummel über die berühmte Einkaufsstraße Zeil begeistert sie: Dort gibt es Eis, Schaufenster und vor allem keinen Autoverkehr, sodass Kinder unbeschwert spazieren können. Autofreie Fußgängerzonen gehören in Deutschland seit den frühen 1950er-Jahren zum Stadtbild. Obwohl Geschäftsleute anfangs skeptisch reagierten und Umsatzeinbußen befürchteten, entwickelten sich Fußgängerzonen mit Cafés, Restaurants und Kaufhäusern zu lebendigen Oasen, die in Groß-, Mittel- und Kleinstädten für Lebensqualität und umweltbewusstes Stadtgefühl stehen.',
        'Wer beim Einkaufen jedoch nicht auf das eigene Auto verzichten möchte, steuert häufig große Einkaufszentren am Stadtrand oder nahe der Autobahn an. Diese modernen Konsumpaläste locken mit bequemer Erreichbarkeit, großzügigen Parkplätzen sowie zahlreichen Fachgeschäften, Dienstleistern und Gastronomie unter einem einzigen, wettergeschützten Dach.',
        'Stadtplaner wie der Frankfurter Experte Walter Niemeyer beobachten diesen Trend allerdings mit wachsender Sorge. Verlagert sich der Einkauf immer stärker in Einkaufszentren außerhalb des Zentrums, müssen traditionsreiche Geschäfte in der Innenstadt schließen, Arbeitsplätze gehen verloren und historische Ortskerne veröden. Deshalb warnen viele Fachleute davor, Innenstädte als lebendige Orte der Begegnung, des Verweilens und des anspruchsvollen Einkaufens aufzugeben.',
      ],
    },
    teil3: {
      titleDe: 'Betriebsausflug mit Kolleginnen und Kollegen organisieren',
      titleAr: 'تنظيم رحلة عمل جماعية مع الزملاء في الشركة',
      promptDe:
        'Organisieren Sie einen Betriebsausflug mit Ihren Kolleginnen und Kollegen aus der Firma. Sammeln Sie gemeinsam passende Ausflugsideen und klären Sie alle wichtigen Details wie Ziele, Kosten, Transportmöglichkeiten und Verpflegung.',
    },
    help: {
      proArguments: [
        {
          de: 'Autofreie Fußgängerzonen bieten Atmosphäre, historische Architektur, Straßencafés und mehr Sicherheit für Familien mit Kindern.',
          ar: 'تمنح مناطق المشاة الخالية من السيارات أجواءً جميلة وعمارة تاريخية ومقاهي مفتوحة وأماناً أكبر للعائلات والأطفال.',
        },
        {
          de: 'Wer in der Innenstadt einkauft, unterstützt lokale Händler, erhält Arbeitsplätze und bewahrt lebendige Stadtzentren vor dem Veröden.',
          ar: 'التسوق في وسط المدينة يدعم التجار المحليين ويحافظ على فرص العمل ويمنع هجران مراكز المدن.',
        },
        {
          de: 'Innenstädte sind in der Regel gut mit Bus, Straßenbahn und Fahrrad erreichbar und fördern nachhaltige Mobilität.',
          ar: 'مراكز المدن يسهل الوصول إليها عادة بالحافلات والقطار والدراجة، مما يشجع التنقل الصديق للبيئة.',
        },
      ],
      contraArguments: [
        {
          de: 'Große Einkaufszentren am Stadtrand bieten kostenlose Parkplätze, kurze Wege unter einem Dach und Schutz bei Regen oder Kälte.',
          ar: 'توفر المراكز التجارية الكبرى على أطراف المدينة مواقف سيارات مجانية ومسافات قصيرة تحت سقف واحد وحماية من المطر والبرد.',
        },
        {
          de: 'Für Familien mit Großeinkäufen oder Menschen vom Land ist die Anfahrt in enge, teure Innenstadt-Parkhäuser oft umständlich.',
          ar: 'بالنسبة للعائلات ذات المشتريات الكبيرة أو القادمين من الريف قد يكون الدخول بالسيارة لمواقف وسط المدينة المكلفة أمراً شاقاً.',
        },
        {
          de: 'Hohe Ladenmieten in Fußgängerzonen führen dazu, dass vor allem große Ketten überleben und die Vielfalt kleiner Läden sinkt.',
          ar: 'ارتفاع الإيجارات في مناطق المشاة يؤدي أحياناً إلى بقاء السلاسل الكبرى فقط وتراجع تنوع المتاجر الصغيرة.',
        },
      ],
      opinionPhrases: [
        {
          de: 'Ich persönlich kaufe am liebsten in einer lebendigen Fußgängerzone ein, weil man dort Einkaufen wunderbar mit einem Kaffee verbinden kann.',
          ar: 'أنا شخصياً أفضل التسوق في منطقة مشاة نابضة بالحياة لأنه يمكن الجمع بين التسوق وشرب القهوة بأجواء مريحة.',
        },
        {
          de: 'Einkaufszentren sind bei schlechtem Wetter oder Zeitdruck zwar praktisch, ersetzen aber niemals den Charme einer gewachsenen Altstadt.',
          ar: 'المراكز التجارية عملية عند سوء الطقس أو ضيق الوقت، لكنها لا تعوّض أبداً سحر وسط المدينة التاريخي.',
        },
        {
          de: 'Städte sollten den öffentlichen Nahverkehr vergünstigen und lokale Geschäfte fördern, damit Innenstädte attraktiv bleiben.',
          ar: 'ينبغي للمدن تخفيض أسعار المواصلات العامة ودعم المتاجر المحلية لتبقى مراكز المدن جاذبة.',
        },
      ],
      solutionIdeas: [
        {
          de: 'Wir machen eine kurze Umfrage im Team und wählen ein abwechslungsreiches Ziel im Umland – zum Beispiel eine Bootsfahrt auf dem Fluss mit anschließender Altstadtführung oder eine leichte Wanderung.',
          ar: 'نجري استطلاعاً سريعاً بين الزملاء ونختار وجهة متنوعة قريبة مثل رحلة قارب نهرية مع جولة في مدينة تاريخية أو نزهة مشي خفيفة.',
        },
        {
          de: 'Für die Anreise mieten wir gemeinsam einen Reisebus oder nutzen ein Gruppenticket der Bahn, damit alle entspannt ankommen und das Firmenbudget eingehalten wird.',
          ar: 'للتنقل نستأجر حافلة جماعية أو نستخدم تذكرة قطار جماعية ليصل الجميع براحة وبما يتناسب مع ميزانية الشركة.',
        },
        {
          de: 'Bei der Verpflegung reservieren wir ein Restaurant mit vegetarischen, veganen und allergikerfreundlichen Optionen und planen genügend freie Zeit für Gespräche zwischen den Abteilungen ein.',
          ar: 'نحجز مطعماً يقدم خيارات متنوعة تناسب جميع الأذواق (بما فيها الخيارات النباتية والخاصة بالحساسية) ونترك وقتاً كافياً للتعارف بين الأقسام.',
        },
      ],
    },
  },
];

