export type DialogSpeakingLevel = 'A1' | 'A2' | 'B1' | 'B2';

export interface DialogRedemittelItem {
  de: string;
  ar: string;
}

export interface DialogSpeakingTurn {
  id: string;
  stepTitleDe: string;
  stepTitleAr: string;
  partnerRoleDe: string;
  partnerRoleAr: string;
  partnerPromptDe: string;
  partnerPromptAr: string;
  redemittel: [DialogRedemittelItem, DialogRedemittelItem, DialogRedemittelItem];
  modelAnswerDe: string;
  modelAnswerAr: string;
}

export interface DialogSpeakingScenario {
  id: string;
  level: DialogSpeakingLevel;
  examTag?: string;
  titleDe: string;
  titleAr: string;
  situationDe: string;
  situationAr: string;
  turns: DialogSpeakingTurn[];
}

export const DIALOG_SPEAKING_LEVELS: readonly {
  level: DialogSpeakingLevel;
  subtitleDe: string;
  subtitleAr: string;
}[] = [
  { level: 'A1', subtitleDe: 'Alltag & Grundlagen', subtitleAr: 'الحياة اليومية والأساسيات' },
  { level: 'A2', subtitleDe: 'Gespräche & Planung', subtitleAr: 'المحادثات والتخطيط' },
  { level: 'B1', subtitleDe: 'telc & Goethe B1', subtitleAr: 'امتحان B1 (تيلك وغوته)' },
  { level: 'B2', subtitleDe: 'telc & Goethe B2', subtitleAr: 'امتحان B2 (تيلك وغوته)' },
] as const;

export const DIALOG_SPEAKING_SCENARIOS: readonly DialogSpeakingScenario[] = [
  // =========================================================================
  // NIVEAU A1 (4 SZENARIEN)
  // =========================================================================
  {
    id: 'a1-vorstellen-buchstabieren',
    level: 'A1',
    examTag: 'telc / Goethe A1 · Teil 1',
    titleDe: 'Sich vorstellen & buchstabieren',
    titleAr: 'التعريف بالنفس وتهجئة الاسم',
    situationDe:
      'In der A1-Prüfung stellst du dich kurz vor, buchstabierst deinen Nachnamen und nennst deine Telefonnummer.',
    situationAr:
      'في امتحان A1 تُعرّف بنفسك بإيجاز، وتتهجّى اسم عائلتك وتذكر رقم هاتفك.',
    turns: [
      {
        id: 'a1-vor-1',
        stepTitleDe: 'Begrüßung & Name',
        stepTitleAr: 'التحية والاسم',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Guten Tag! Wie heißen Sie und wie buchstabiert man Ihren Nachnamen, bitte?',
        partnerPromptAr: 'نهارك سعيد! ما اسمك وكيف يُتهجّى اسم عائلتك من فضلك؟',
        redemittel: [
          { de: 'Guten Tag! Ich heiße … / Mein Name ist …', ar: 'نهارك سعيد! اسمي …' },
          { de: 'Mein Nachname ist …', ar: 'اسم عائلتي هو …' },
          { de: 'Man buchstabiert ihn: A – L – A – M – I.', ar: 'يُتهجّى هكذا: A – L – A – M – I.' },
        ],
        modelAnswerDe:
          'Guten Tag! Ich heiße Sara Alami. Mein Nachname ist Alami. Man buchstabiert ihn: A – L – A – M – I.',
        modelAnswerAr:
          'نهارك سعيد! اسمي سارة علمي. اسم عائلتي علمي. يُتهجّى: A – L – A – M – I.',
      },
      {
        id: 'a1-vor-2',
        stepTitleDe: 'Herkunft & Wohnort',
        stepTitleAr: 'البلد ومكان السكن',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Woher kommen Sie und wo wohnen Sie jetzt?',
        partnerPromptAr: 'من أين أنت وأين تسكن الآن؟',
        redemittel: [
          { de: 'Ich komme aus … (Marokko / Syrien / Ägypten).', ar: 'أنا من … (المغرب / سوريا / مصر).' },
          { de: 'Jetzt wohne ich in …', ar: 'الآن أسكن في …' },
          { de: 'Ich lebe dort seit … Monaten / Jahren.', ar: 'أعيش هناك منذ … أشهر / سنوات.' },
        ],
        modelAnswerDe:
          'Ich komme aus Marokko, aus Rabat. Jetzt wohne ich in Köln und lebe hier seit sechs Monaten.',
        modelAnswerAr:
          'أنا من المغرب، من الرباط. الآن أسكن في كولونيا وأعيش هنا منذ ستة أشهر.',
      },
      {
        id: 'a1-vor-3',
        stepTitleDe: 'Sprachen & Alter',
        stepTitleAr: 'اللغات والعمر',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Wie alt sind Sie und welche Sprachen sprechen Sie?',
        partnerPromptAr: 'كم عمرك وما اللغات التي تتحدثها؟',
        redemittel: [
          { de: 'Ich bin … Jahre alt.', ar: 'عمري … سنة.' },
          { de: 'Meine Muttersprache ist Arabisch.', ar: 'لغتي الأم هي العربية.' },
          { de: 'Ich spreche auch ein bisschen Deutsch und Französisch.', ar: 'أتحدث أيضاً قليلاً من الألمانية والفرنسية.' },
        ],
        modelAnswerDe:
          'Ich bin fünfundzwanzig Jahre alt. Meine Muttersprache ist Arabisch. Ich spreche auch Französisch und lerne gerade Deutsch.',
        modelAnswerAr:
          'عمري خمس وعشرون سنة. لغتي الأم هي العربية. أتحدث أيضاً الفرنسية وأتعلم الألمانية حالياً.',
      },
      {
        id: 'a1-vor-4',
        stepTitleDe: 'Beruf & Hobbys',
        stepTitleAr: 'المهنة والهوايات',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Was machen Sie beruflich und was sind Ihre Hobbys?',
        partnerPromptAr: 'ماذا تعمل وما هي هواياتك؟',
        redemittel: [
          { de: 'Ich bin … von Beruf / Ich mache eine Ausbildung.', ar: 'مهنتي … / أقوم بتكوين مهني.' },
          { de: 'In meiner Freizeit lese / koche / spiele ich gern …', ar: 'في وقت فراغي أحب القراءة / الطبخ / اللعب …' },
          { de: 'Am Wochenende treffe ich oft meine Freunde.', ar: 'في عطلة نهاية الأسبوع ألتقي غالباً بأصدقائي.' },
        ],
        modelAnswerDe:
          'Ich bin Krankenpflegerin von Beruf. In meiner Freizeit koche ich sehr gern, höre Musik und gehe im Park spazieren.',
        modelAnswerAr:
          'مهنتي ممرضة. في وقت فراغي أحب الطبخ كثيراً، أستمع إلى الموسيقى وأتمشى في الحديقة.',
      },
      {
        id: 'a1-vor-5',
        stepTitleDe: 'Telefonnummer nennen',
        stepTitleAr: 'ذكر رقم الهاتف',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Vielen Dank! Können Sie mir zum Schluss noch Ihre Telefonnummer sagen?',
        partnerPromptAr: 'شكراً جزيلاً! هل يمكنك في الختام أن تعطيني رقم هاتفك؟',
        redemittel: [
          { de: 'Ja, sehr gern! Meine Telefonnummer ist …', ar: 'نعم، بكل سرور! رقم هاتفي هو …' },
          { de: 'Null – eins – sieben – sechs …', ar: 'صفر – واحد – سبعة – ستة …' },
          { de: 'Soll ich die Nummer noch einmal langsam wiederholen?', ar: 'هل أعيد الرقم مرة أخرى ببطء؟' },
        ],
        modelAnswerDe:
          'Ja, sehr gern! Meine Telefonnummer ist null – eins – sieben – sechs, vier – zwei – neun – null, eins – fünf – acht. Vielen Dank!',
        modelAnswerAr:
          'نعم، بكل سرور! رقم هاتفي هو 0176 4290 158. شكراً جزيلاً!',
      },
    ],
  },
  {
    id: 'a1-einkaufen',
    level: 'A1',
    examTag: 'Alltag & A1 · Teil 2/3',
    titleDe: 'Einkaufen im Supermarkt & auf dem Markt',
    titleAr: 'التسوق في السوبرماركت والسوق',
    situationDe:
      'Du kaufst frisches Obst, Brot und Käse ein, fragst nach Preisen und bezahlst an der Kasse.',
    situationAr:
      'تشتري فواكه طازجة وخبزاً وجبناً، وتسأل عن الأسعار وتدفع عند الصندوق.',
    turns: [
      {
        id: 'a1-ein-1',
        stepTitleDe: 'Wunsch äußern',
        stepTitleAr: 'طلب ما تريد شراءه',
        partnerRoleDe: 'Verkäufer',
        partnerRoleAr: 'البائع',
        partnerPromptDe: 'Guten Morgen! Was darf es heute sein? Wie kann ich Ihnen helfen?',
        partnerPromptAr: 'صباح الخير! ماذا تود اليوم؟ كيف يمكنني مساعدتك؟',
        redemittel: [
          { de: 'Guten Morgen! Ich hätte gern …', ar: 'صباح الخير! أود الحصول على …' },
          { de: 'Ich brauche ein Kilo Äpfel und ein Brot.', ar: 'أحتاج كيلوغراماً من التفاح ورغيف خبز.' },
          { de: 'Haben Sie heute frische Tomaten?', ar: 'هل لديكم اليوم طماطم طازجة؟' },
        ],
        modelAnswerDe:
          'Guten Morgen! Ich hätte gern ein Kilo Äpfel, fünf Bananen und ein frisches Vollkornbrot, bitte.',
        modelAnswerAr:
          'صباح الخير! أود الحصول على كيلوغرام من التفاح، خمس موزات ورغيف خبز كامل طازج من فضلك.',
      },
      {
        id: 'a1-ein-2',
        stepTitleDe: 'Nach dem Preis fragen',
        stepTitleAr: 'السؤال عن السعر',
        partnerRoleDe: 'Verkäufer',
        partnerRoleAr: 'البائع',
        partnerPromptDe: 'Sehr gern! Wir haben heute auch frische Erdbeeren und Käse im Angebot.',
        partnerPromptAr: 'بكل سرور! لدينا اليوم أيضاً فراولة طازجة وجبن في عرض خاص.',
        redemittel: [
          { de: 'Was kostet eine Schale Erdbeeren?', ar: 'كم سعر علبة الفراولة؟' },
          { de: 'Wie viel kosten 200 Gramm Käse?', ar: 'كم سعر 200 غرام من الجبن؟' },
          { de: 'Ist das heute im Sonderangebot?', ar: 'هل هذا في العرض الخاص اليوم؟' },
        ],
        modelAnswerDe:
          'Oh, das klingt gut! Was kostet eine Schale Erdbeeren und wie viel kosten zweihundert Gramm Käse?',
        modelAnswerAr:
          'أوه، هذا يبدو رائعاً! كم سعر علبة الفراولة وكم سعر مئتي غرام من الجبن؟',
      },
      {
        id: 'a1-ein-3',
        stepTitleDe: 'Weitere Wünsche & Tüte',
        stepTitleAr: 'طلبات إضافية وكيس للتسوق',
        partnerRoleDe: 'Verkäufer',
        partnerRoleAr: 'البائع',
        partnerPromptDe: 'Die Erdbeeren kosten 2,50 Euro. Möchten Sie sonst noch etwas? Brauchen Sie eine Tüte?',
        partnerPromptAr: 'الفراولة بسعر 2.50 يورو. هل تريد شيئاً آخر؟ هل تحتاج إلى كيس؟',
        redemittel: [
          { de: 'Ja, ich nehme noch eine Schale Erdbeeren.', ar: 'نعم، سآخذ أيضاً علبة فراولة.' },
          { de: 'Nein danke, das ist alles.', ar: 'لا شكراً، هذا كل شيء.' },
          { de: 'Nein danke, ich habe meine eigene Tasche dabei.', ar: 'لا شكراً، معي حقيبتي الخاصة.' },
        ],
        modelAnswerDe:
          'Ich nehme gern eine Schale Erdbeeren dazu. Sonst nichts, danke – das ist alles. Eine Tüte brauche ich nicht, ich habe meine eigene Tasche.',
        modelAnswerAr:
          'سآخذ علبة فراولة أيضاً. لا شيء آخر شكراً، هذا كل شيء. لا أحتاج كيساً، معي حقيبتي الخاصة.',
      },
      {
        id: 'a1-ein-4',
        stepTitleDe: 'Bezahlen & Verabschieden',
        stepTitleAr: 'الدفع والوداع',
        partnerRoleDe: 'Verkäufer',
        partnerRoleAr: 'البائع',
        partnerPromptDe: 'Das macht zusammen 11,40 Euro. Möchten Sie bar oder mit Karte zahlen?',
        partnerPromptAr: 'المجموع 11.40 يورو. هل تفضل الدفع نقداً أم بالبطاقة؟',
        redemittel: [
          { de: 'Ich möchte gern mit Karte zahlen.', ar: 'أود الدفع بالبطاقة من فضلك.' },
          { de: 'Ich zahle bar. Hier sind fünfzehn Euro.', ar: 'سأدفع نقداً. تفضل خمسة عشر يورو.' },
          { de: 'Kann ich bitte den Kassenbon haben? Auf Wiedersehen!', ar: 'هل يمكنني الحصول على الإيصال؟ إلى اللقاء!' },
        ],
        modelAnswerDe:
          'Ich möchte gern mit Karte zahlen, bitte. Kann ich den Kassenbon haben? Vielen Dank und einen schönen Tag noch!',
        modelAnswerAr:
          'أود الدفع بالبطاقة من فضلك. هل يمكنني أخذ الإيصال؟ شكراً جزيلاً وأتمنى لك يوماً سعيداً!',
      },
    ],
  },
  {
    id: 'a1-weg-fragen',
    level: 'A1',
    examTag: 'Alltag & A1 · Orientierung',
    titleDe: 'Nach dem Weg fragen',
    titleAr: 'السؤال عن الطريق والاتجاهات',
    situationDe:
      'Du bist neu in der Stadt und suchst den Hauptbahnhof sowie eine Apotheke in der Nähe.',
    situationAr:
      'أنت جديد في المدينة وتبحث عن محطة القطار الرئيسية وعن صيدلية قريبة.',
    turns: [
      {
        id: 'a1-weg-1',
        stepTitleDe: 'Höflich ansprechen',
        stepTitleAr: 'البدء بأدب والسؤال عن المكان',
        partnerRoleDe: 'Passant',
        partnerRoleAr: 'أحد المارة',
        partnerPromptDe: 'Ja, bitte? Kann ich Ihnen weiterhelfen?',
        partnerPromptAr: 'نعم، تفضل؟ هل يمكنني مساعدتك؟',
        redemittel: [
          { de: 'Entschuldigung, darf ich Sie kurz etwas fragen?', ar: 'عذراً، هل يمكنني سؤالك شيئاً سريعاً؟' },
          { de: 'Wie komme ich zum Hauptbahnhof?', ar: 'كيف أصل إلى محطة القطار الرئيسية؟' },
          { de: 'Ich bin neu hier und suche die Bahnhofstraße.', ar: 'أنا جديد هنا وأبحث عن شارع المحطة.' },
        ],
        modelAnswerDe:
          'Entschuldigung, darf ich Sie kurz etwas fragen? Ich bin neu in der Stadt. Wie komme ich bitte zum Hauptbahnhof?',
        modelAnswerAr:
          'عذراً، هل يمكنني سؤالك شيئاً؟ أنا جديد في المدينة. كيف أصل من فضلك إلى محطة القطار الرئيسية؟',
      },
      {
        id: 'a1-weg-2',
        stepTitleDe: 'Nach Entfernung fragen',
        stepTitleAr: 'السؤال عن المسافة والوقت',
        partnerRoleDe: 'Passant',
        partnerRoleAr: 'أحد المارة',
        partnerPromptDe: 'Gehen Sie hier geradeaus und an der zweiten Ampel links. Dann sehen Sie schon das große Schild.',
        partnerPromptAr: 'امشِ هنا للأمام مباشرة وعند الإشارة الثانية اتجه يساراً. عندها سترى اللوحة الكبيرة.',
        redemittel: [
          { de: 'Ist es weit zu Fuß?', ar: 'هل المسافة بعيدة مشياً على الأقدام؟' },
          { de: 'Wie viele Minuten dauert der Weg?', ar: 'كم دقيقة يستغرق الطريق؟' },
          { de: 'Muss ich an der zweiten Ampel links abbiegen?', ar: 'هل يجب أن أنعطف يساراً عند الإشارة الثانية؟' },
        ],
        modelAnswerDe:
          'Verstanden, an der zweiten Ampel links. Ist es weit von hier zu Fuß oder soll ich lieber den Bus nehmen?',
        modelAnswerAr:
          'فهمت، يساراً عند الإشارة الثانية. هل المكان بعيد مشياً أم من الأفضل أن أستقل الحافلة؟',
      },
      {
        id: 'a1-weg-3',
        stepTitleDe: 'Nach der Apotheke fragen',
        stepTitleAr: 'السؤال عن الصيدلية',
        partnerRoleDe: 'Passant',
        partnerRoleAr: 'أحد المارة',
        partnerPromptDe: 'Zu Fuß sind es nur etwa acht Minuten. Brauchen Sie noch etwas anderes?',
        partnerPromptAr: 'مشياً تستغرق حوالي ثماني دقائق فقط. هل تحتاج شيئاً آخر؟',
        redemittel: [
          { de: 'Gibt es hier in der Nähe auch eine Apotheke?', ar: 'هل توجد صيدلية قريبة هنا أيضاً؟' },
          { de: 'Ist die Apotheke jetzt noch geöffnet?', ar: 'هل الصيدلية مفتوحة الآن؟' },
          { de: 'Liegt sie direkt auf dem Weg zum Bahnhof?', ar: 'هل تقع مباشرة على الطريق إلى المحطة؟' },
        ],
        modelAnswerDe:
          'Super, acht Minuten sind perfekt! Eine Frage noch: Gibt es auf dem Weg zum Bahnhof auch eine Apotheke?',
        modelAnswerAr:
          'رائع، ثماني دقائق مثالية! سؤال آخر من فضلك: هل توجد صيدلية في الطريق إلى المحطة؟',
      },
      {
        id: 'a1-weg-4',
        stepTitleDe: 'Bedanken & verabschieden',
        stepTitleAr: 'الشكر والوداع',
        partnerRoleDe: 'Passant',
        partnerRoleAr: 'أحد المارة',
        partnerPromptDe: 'Ja, direkt neben der Bäckerei an der Ecke ist eine große Apotheke.',
        partnerPromptAr: 'نعم، بجانب المخبز مباشرة على الزاوية توجد صيدلية كبيرة.',
        redemittel: [
          { de: 'Vielen Dank für Ihre freundliche Hilfe!', ar: 'شكراً جزيلاً على مساعدتك اللطيفة!' },
          { de: 'Das ist sehr nett von Ihnen.', ar: 'هذا لطف كبير منك.' },
          { de: 'Ich wünsche Ihnen noch einen schönen Tag!', ar: 'أتمنى لك يوماً سعيداً!' },
        ],
        modelAnswerDe:
          'Vielen herzlichen Dank für Ihre Hilfe! Das ist sehr nett von Ihnen. Ich wünsche Ihnen noch einen schönen Tag!',
        modelAnswerAr:
          'شكراً جزيلاً على مساعدتك! هذا لطف كبير منك. أتمنى لك يوماً سعيداً!',
      },
    ],
  },
  {
    id: 'a1-arzttermin',
    level: 'A1',
    examTag: 'Alltag & A1 · Gesundheit',
    titleDe: 'Arzttermin vereinbaren',
    titleAr: 'حجز موعد عند الطبيب',
    situationDe:
      'Du hast starke Halsschmerzen und Fieber und rufst in der Hausarztpraxis an, um schnell einen Termin zu bekommen.',
    situationAr:
      'تعاني من ألم شديد في الحلق وحمى وتتصل بعيادة طبيب الأسرة لحجز موعد سريع.',
    turns: [
      {
        id: 'a1-arzt-1',
        stepTitleDe: 'Anliegen nennen',
        stepTitleAr: 'ذكر سبب الاتصال',
        partnerRoleDe: 'Arzthelferin',
        partnerRoleAr: 'المساعدة الطبية',
        partnerPromptDe: 'Praxis Dr. Weber, guten Tag! Was kann ich für Sie tun?',
        partnerPromptAr: 'عيادة الدكتورة فيبر، نهارك سعيد! كيف يمكنني مساعدتك؟',
        redemittel: [
          { de: 'Guten Tag! Mein Name ist …', ar: 'نهارك سعيد! اسمي …' },
          { de: 'Ich möchte bitte einen Termin vereinbaren.', ar: 'أود حجز موعد من فضلك.' },
          { de: 'Es ist dringend – mir geht es heute nicht gut.', ar: 'الأمر عاجل – لا أشعر أنني بخير اليوم.' },
        ],
        modelAnswerDe:
          'Guten Tag, mein Name ist Karim Mansour. Ich möchte bitte einen Termin bei Frau Doktor Weber vereinbaren.',
        modelAnswerAr:
          'نهارك سعيد، اسمي كريم منصور. أود حجز موعد عند الدكتورة فيبر من فضلك.',
      },
      {
        id: 'a1-arzt-2',
        stepTitleDe: 'Beschwerden beschreiben',
        stepTitleAr: 'وصف الأعراض الصحية',
        partnerRoleDe: 'Arzthelferin',
        partnerRoleAr: 'المساعدة الطبية',
        partnerPromptDe: 'Welche Beschwerden haben Sie denn, Herr Mansour?',
        partnerPromptAr: 'ما هي الأعراض التي تشعر بها يا سيد منصور؟',
        redemittel: [
          { de: 'Seit gestern habe ich starke Halsschmerzen und Husten.', ar: 'منذ الأمس أعاني من ألم شديد في الحلق وسعال.' },
          { de: 'Ich habe auch leichtes Fieber.', ar: 'لدي أيضاً حمى خفيفة.' },
          { de: 'Ich brauche bitte eine Krankschreibung für die Arbeit.', ar: 'أحتاج من فضلك إلى شهادة مرضية للعمل.' },
        ],
        modelAnswerDe:
          'Seit gestern Abend habe ich starke Halsschmerzen, Husten und leichtes Fieber. Außerdem brauche ich eine Krankschreibung für meine Arbeit.',
        modelAnswerAr:
          'منذ مساء الأمس لدي ألم شديد في الحلق وسعال وحمى خفيفة. كما أحتاج إلى إجازة مرضية لعملي.',
      },
      {
        id: 'a1-arzt-3',
        stepTitleDe: 'Termin abstimmen',
        stepTitleAr: 'الاتفاق على وقت الموعد',
        partnerRoleDe: 'Arzthelferin',
        partnerRoleAr: 'المساعدة الطبية',
        partnerPromptDe: 'Können Sie heute Nachmittag um 15:30 Uhr vorbeikommen?',
        partnerPromptAr: 'هل يمكنك الحضور اليوم بعد الظهر الساعة 15:30؟',
        redemittel: [
          { de: 'Ja, um 15:30 Uhr passt es mir sehr gut.', ar: 'نعم، الساعة 15:30 تناسبني جداً.' },
          { de: 'Muss ich meine Versichertenkarte mitbringen?', ar: 'هل يجب أن أحضر بطاقة التأمين الصحي؟' },
          { de: 'Soll ich zehn Minuten früher da sein?', ar: 'هل أحضر قبل الموعد بعشر دقائق؟' },
        ],
        modelAnswerDe:
          'Ja, heute um fünfzehn Uhr dreißig passt es perfekt! Muss ich neben meiner Versichertenkarte noch etwas mitbringen?',
        modelAnswerAr:
          'نعم، اليوم الساعة الثالثة والنصف تناسبني تماماً! هل يجب أن أحضر شيئاً آخر غير بطاقة التأمين الصحي؟',
      },
      {
        id: 'a1-arzt-4',
        stepTitleDe: 'Bestätigung & Dank',
        stepTitleAr: 'التأكيد والشكر',
        partnerRoleDe: 'Arzthelferin',
        partnerRoleAr: 'المساعدة الطبية',
        partnerPromptDe: 'Ihre Versichertenkarte und Ihr Ausweis reichen aus. Bis heute um 15:30 Uhr und gute Besserung!',
        partnerPromptAr: 'بطاقة التأمين والهوية تكفيان. أراك اليوم الساعة 15:30 وأتمنى لك الشفاء العاجل!',
        redemittel: [
          { de: 'Alles klar, ich bringe beides mit.', ar: 'حسناً، سأحضر كليهما معي.' },
          { de: 'Vielen Dank für den schnellen Termin!', ar: 'شكراً جزيلاً على الموعد السريع!' },
          { de: 'Bis später und auf Wiederhören!', ar: 'إلى اللقاء لاحقاً!' },
        ],
        modelAnswerDe:
          'Alles klar, ich bringe die Versichertenkarte und meinen Ausweis mit. Vielen Dank für den schnellen Termin und bis heute Nachmittag!',
        modelAnswerAr:
          'مفهوم، سأحضر بطاقة التأمين وهويتي معي. شكراً جزيلاً على الموعد السريع وإلى اللقاء بعد الظهر!',
      },
    ],
  },

  // =========================================================================
  // NIVEAU A2 (3 SZENARIEN)
  // =========================================================================
  {
    id: 'a2-familie-beruf',
    level: 'A2',
    examTag: 'telc / Goethe A2 · Teil 1',
    titleDe: 'Über Familie & Beruf sprechen',
    titleAr: 'التحدث عن العائلة والمهنة',
    situationDe:
      'Im A2-Gespräch erzählst du ausführlich über deine Familie, deinen Arbeitsalltag und deine beruflichen Pläne.',
    situationAr:
      'في محادثة A2 تتحدث بشكل أوسع عن عائلتك، يومك العملي، وخططك المهنية.',
    turns: [
      {
        id: 'a2-fam-1',
        stepTitleDe: 'Familie vorstellen',
        stepTitleAr: 'التعريف بالعائلة',
        partnerRoleDe: 'Gesprächspartnerin',
        partnerRoleAr: 'محاوِرة',
        partnerPromptDe: 'Erzähl mal ein bisschen über deine Familie! Hast du Geschwister und wo leben sie?',
        partnerPromptAr: 'حدّثني قليلاً عن عائلتك! هل لديك إخوة وأين يعيشون؟',
        redemittel: [
          { de: 'Ich habe eine große / kleine Familie.', ar: 'لدي عائلة كبيرة / صغيرة.' },
          { de: 'Ich habe zwei Brüder und eine Schwester.', ar: 'لدي أخوان وأخت واحدة.' },
          { de: 'Meine Eltern wohnen noch in …, aber wir telefonieren jeden Tag.', ar: 'والداي ما زالا يعيشان في … لكننا نتحدث هاتفياً كل يوم.' },
        ],
        modelAnswerDe:
          'Ich habe eine große Familie mit zwei Brüdern und einer Schwester. Meine Eltern wohnen noch in Marokko, aber wir telefonieren fast jeden Abend per Videoanruf.',
        modelAnswerAr:
          'لدي عائلة كبيرة تضم أخوين وأختاً. والداي ما زالا في المغرب، لكننا نتصل تقريباً كل مساء بمكالمة فيديو.',
      },
      {
        id: 'a2-fam-2',
        stepTitleDe: 'Aktueller Beruf & Aufgaben',
        stepTitleAr: 'المهنة الحالية والمهام',
        partnerRoleDe: 'Gesprächspartnerin',
        partnerRoleAr: 'محاوِرة',
        partnerPromptDe: 'Und was arbeitest du im Moment? Wie sieht ein normaler Arbeitstag bei dir aus?',
        partnerPromptAr: 'وماذا تعمل حالياً؟ كيف يبدو يوم عمل عادي لديك؟',
        redemittel: [
          { de: 'Zurzeit arbeite ich als … / mache ich einen Deutschkurs.', ar: 'حالياً أعمل كـ … / أحضر دورة لغة ألمانية.' },
          { de: 'Mein Arbeitstag beginnt um … Uhr und endet um … Uhr.', ar: 'يبدأ يوم عملي الساعة … وينتهي الساعة …' },
          { de: 'Zu meinen Aufgaben gehört es, …', ar: 'من مهامي أن …' },
        ],
        modelAnswerDe:
          'Zurzeit besuche ich vormittags einen Deutschkurs und arbeite nachmittags in Teilzeit in einem Café. Mein Tag beginnt um acht Uhr, und ich bediene die Gäste und helfe an der Kasse.',
        modelAnswerAr:
          'حالياً أحضر دورة ألمانية صباحاً وأعمل بعد الظهر بدوام جزئي في مقهى. يبدأ يومي الساعة الثامنة، أخدم الزبائن وأساعد في المحاسبة.',
      },
      {
        id: 'a2-fam-3',
        stepTitleDe: 'Was gefällt am Beruf?',
        stepTitleAr: 'ما يعجبك في العمل',
        partnerRoleDe: 'Gesprächspartnerin',
        partnerRoleAr: 'محاوِرة',
        partnerPromptDe: 'Was gefällt dir an deiner Arbeit besonders gut und was ist manchmal schwierig?',
        partnerPromptAr: 'ما الذي يعجبك بشكل خاص في عملك وما الذي يكون صعباً أحياناً؟',
        redemittel: [
          { de: 'Mir gefällt besonders der Kontakt mit Menschen.', ar: 'يعجبني خصوصاً التواصل مع الناس.' },
          { de: 'Meine Kolleginnen und Kollegen sind sehr hilfsbereit.', ar: 'زملائي وزميلاتي متعاونون جداً.' },
          { de: 'Manchmal ist es stressig, wenn viele Kunden gleichzeitig kommen.', ar: 'أحياناً يكون الأمر مرهقاً عندما يأتي زبائن كثيرون في وقت واحد.' },
        ],
        modelAnswerDe:
          'Mir gefällt besonders der tägliche Kontakt mit den Gästen, weil ich dabei viel Deutsch spreche. Manchmal ist es am Wochenende etwas stressig, aber mein Team ist sehr freundlich.',
        modelAnswerAr:
          'يعجبني بشكل خاص التواصل اليومي مع الزبائن لأنني أتحدث فيه الألمانية كثيراً. أحياناً يكون الأمر مرهقاً في عطلة نهاية الأسبوع لكن فريقي لطيف جداً.',
      },
      {
        id: 'a2-fam-4',
        stepTitleDe: 'Berufliche Zukunft',
        stepTitleAr: 'المستقبل المهني',
        partnerRoleDe: 'Gesprächspartnerin',
        partnerRoleAr: 'محاوِرة',
        partnerPromptDe: 'Welche beruflichen Pläne hast du für die nächsten zwei Jahre in Deutschland?',
        partnerPromptAr: 'ما هي خططك المهنية للعامين القادمين في ألمانيا؟',
        redemittel: [
          { de: 'Zuerst möchte ich die B1- und B2-Prüfung bestehen.', ar: 'أولاً أريد النجاح في امتحان B1 و B2.' },
          { de: 'Danach möchte ich eine Ausbildung als … beginnen.', ar: 'بعد ذلك أريد بدء تكوين مهني في مجال …' },
          { de: 'Mein Ziel ist es, langfristig hier zu arbeiten.', ar: 'هدفي هو العمل هنا على المدى الطويل.' },
        ],
        modelAnswerDe:
          'Zuerst möchte ich die B1- und danach die B2-Prüfung bestehen. Nächstes Jahr möchte ich eine Ausbildung als Pflegefachkraft in Deutschland beginnen.',
        modelAnswerAr:
          'أولاً أريد اجتياز امتحان B1 ثم B2. وفي العام القادم أريد بدء تكوين مهني في التمريض في ألمانيا.',
      },
    ],
  },
  {
    id: 'a2-gemeinsam-planen',
    level: 'A2',
    examTag: 'telc / Goethe A2 · Teil 3',
    titleDe: 'Gemeinsam etwas planen (Ausflug / Feier)',
    titleAr: 'التخطيط المشترك لنشاط أو رحلة',
    situationDe:
      'Du planst mit einem Freund aus dem Deutschkurs einen gemeinsamen Ausflug am Wochenende.',
    situationAr:
      'تخطط مع صديق من دورة اللغة الألمانية لرحلة مشتركة في عطلة نهاية الأسبوع.',
    turns: [
      {
        id: 'a2-plan-1',
        stepTitleDe: 'Idee vorschlagen',
        stepTitleAr: 'اقتراح فكرة الرحلة',
        partnerRoleDe: 'Kurspartner',
        partnerRoleAr: 'زميل الدورة',
        partnerPromptDe: 'Hallo! Das Wetter soll am Wochenende super werden. Wollen wir zusammen etwas unternehmen?',
        partnerPromptAr: 'مرحباً! الطقس سيكون رائعاً في عطلة نهاية الأسبوع. هل نقوم بنشاط مشترك؟',
        redemittel: [
          { de: 'Ja, tolle Idee! Wie wäre es mit einem Ausflug an den See?', ar: 'نعم، فكرة رائعة! ما رأيك برحلة إلى البحيرة؟' },
          { de: 'Wir könnten zusammen nach … fahren.', ar: 'يمكننا الذهاب معاً إلى …' },
          { de: 'Hast du Lust auf ein Picknick im Park?', ar: 'هل لديك رغبة في نزهة في الحديقة؟' },
        ],
        modelAnswerDe:
          'Ja, das ist eine super Idee! Wie wäre es mit einem Ausflug an den See? Wir könnten dort spazieren gehen und ein kleines Picknick machen.',
        modelAnswerAr:
          'نعم، هذه فكرة ممتازة! ما رأيك برحلة إلى البحيرة؟ يمكننا التنزه هناك والقيام بنزهة طعام صغيرة.',
      },
      {
        id: 'a2-plan-2',
        stepTitleDe: 'Termin & Uhrzeit abstimmen',
        stepTitleAr: 'تحديد اليوم والوقت',
        partnerRoleDe: 'Kurspartner',
        partnerRoleAr: 'زميل الدورة',
        partnerPromptDe: 'Ein Picknick am See klingt super! Passt dir der Samstag um 10 Uhr oder lieber der Sonntag?',
        partnerPromptAr: 'نزهة عند البحيرة تبدو رائعة! هل يناسبك السبت الساعة العاشرة أم تفضل الأحد؟',
        redemittel: [
          { de: 'Am Samstag vormittag habe ich leider keine Zeit, weil …', ar: 'صباح السبت ليس لدي وقت للأسف لأن …' },
          { de: 'Am Sonntag um 10 Uhr passt es mir perfekt.', ar: 'الأحد الساعة العاشرة يناسبني تماماً.' },
          { de: 'Wollen wir uns um 10 Uhr am Hauptbahnhof treffen?', ar: 'هل نلتقي الساعة العاشرة في المحطة الرئيسية؟' },
        ],
        modelAnswerDe:
          'Am Samstag muss ich leider einkaufen und aufräumen. Aber am Sonntag um zehn Uhr passt es mir perfekt! Wollen wir uns direkt am Hauptbahnhof treffen?',
        modelAnswerAr:
          'يوم السبت يجب أن أتسوق وأرتب المنزل للأسف. لكن يوم الأحد الساعة العاشرة يناسبني تماماً! هل نلتقي مباشرة في المحطة الرئيسية؟',
      },
      {
        id: 'a2-plan-3',
        stepTitleDe: 'Essen & Aufgaben verteilen',
        stepTitleAr: 'توزيع الطعام والمهام',
        partnerRoleDe: 'Kurspartner',
        partnerRoleAr: 'زميل الدورة',
        partnerPromptDe: 'Abgemacht! Und was sollen wir zum Essen und Trinken mitbringen?',
        partnerPromptAr: 'اتفقنا! وماذا يجب أن نحضر معنا للطعام والشراب؟',
        redemittel: [
          { de: 'Ich kann frisches Brot, Käse und Obst mitbringen.', ar: 'يمكنني إحضار خبز طازج وجبن وفواكه.' },
          { de: 'Kannst du vielleicht Wasser und Saft kaufen?', ar: 'هل يمكنك شراء الماء والعصير ربما؟' },
          { de: 'Ich bringe auch eine Decke zum Sitzen mit.', ar: 'سأحضر أيضاً بطانية للجلوس.' },
        ],
        modelAnswerDe:
          'Ich bringe frische Brötchen, Käse, Oliven und eine große Decke mit. Kannst du bitte Getränke und etwas Obst besorgen?',
        modelAnswerAr:
          'سأحضر خبزاً طازجاً وجبناً وزيتوناً وبطانية كبيرة. هل يمكنك إحضار المشروبات وبعض الفاكهة من فضلك؟',
      },
      {
        id: 'a2-plan-4',
        stepTitleDe: 'Abschluss bestätigen',
        stepTitleAr: 'تأكيد الخطة النهائية',
        partnerRoleDe: 'Kurspartner',
        partnerRoleAr: 'زميل الدورة',
        partnerPromptDe: 'Klar, das mache ich gern! Sollen wir noch Nadia aus unserem Kurs einladen?',
        partnerPromptAr: 'بالتأكيد، سأفعل ذلك بسرور! هل ندعو نادية من دورتنا أيضاً؟',
        redemittel: [
          { de: 'Ja unbedingt! Je mehr wir sind, desto lustiger wird es.', ar: 'نعم بالتأكيد! كلما كنا أكثر كان الأمر أمتع.' },
          { de: 'Ich schreibe ihr heute Abend eine Nachricht.', ar: 'سأكتب لها رسالة هذا المساء.' },
          { de: 'Super, dann bis Sonntag um 10 Uhr am Bahnhof!', ar: 'رائع، إذاً إلى اللقاء يوم الأحد الساعة 10 في المحطة!' },
        ],
        modelAnswerDe:
          'Ja, unbedingt! Ich schreibe Nadia heute Abend direkt eine Nachricht. Dann bleibt es bei Sonntag um zehn Uhr am Hauptbahnhof. Ich freue mich schon!',
        modelAnswerAr:
          'نعم بالتأكيد! سأرسل لنادية رسالة هذا المساء. إذاً موعدنا الأحد الساعة العاشرة في المحطة الرئيسية. أنا متحمس جداً!',
      },
    ],
  },
  {
    id: 'a2-wohnung-freizeit',
    level: 'A2',
    examTag: 'Goethe / telc A2 · Alltag',
    titleDe: 'Wohnung & Freizeit',
    titleAr: 'السكن وأوقات الفراغ',
    situationDe:
      'Du beschreibst deine Wohnung, sagst was dir in deinem Viertel gefällt und erzählst, wie du deine Freizeit verbringst.',
    situationAr:
      'تصف شقتك وتذكر ما يعجبك في الحي وتتحدث عن كيفية قضاء وقت فراغك.',
    turns: [
      {
        id: 'a2-wohn-1',
        stepTitleDe: 'Wohnung beschreiben',
        stepTitleAr: 'وصف الشقة',
        partnerRoleDe: 'Prüfer',
        partnerRoleAr: 'الممتحن',
        partnerPromptDe: 'Wie wohnen Sie zurzeit? Können Sie Ihre Wohnung oder Ihr Zimmer kurz beschreiben?',
        partnerPromptAr: 'كيف تسكن حالياً؟ هل يمكنك وصف شقتك أو غرفتك بإيجاز؟',
        redemittel: [
          { de: 'Ich wohne in einer Zweizimmerwohnung im … Stock.', ar: 'أسكن في شقة من غرفتين في الطابق …' },
          { de: 'Die Wohnung hat eine Küche, ein Bad und einen kleinen Balkon.', ar: 'الشقة فيها مطبخ وحمام وشرفة صغيرة.' },
          { de: 'Mein Lieblingszimmer ist das Wohnzimmer, weil es sehr hell ist.', ar: 'غرفتي المفضلة هي غرفة المعيشة لأنها مضيئة جداً.' },
        ],
        modelAnswerDe:
          'Ich wohne in einer hellen Zweizimmerwohnung im dritten Stock. Sie hat eine kleine Küche, ein Bad und einen Balkon. Am liebsten sitze ich im Wohnzimmer.',
        modelAnswerAr:
          'أسكن في شقة مضيئة من غرفتين في الطابق الثالث. فيها مطبخ صغير وحمام وشرفة. وأحب الجلوس كثيراً في غرفة المعيشة.',
      },
      {
        id: 'a2-wohn-2',
        stepTitleDe: 'Lage & Nachbarschaft',
        stepTitleAr: 'الموقع والجيران',
        partnerRoleDe: 'Prüfer',
        partnerRoleAr: 'الممتحن',
        partnerPromptDe: 'Gefällt Ihnen die Lage Ihrer Wohnung? Was gibt es in Ihrer Nähe?',
        partnerPromptAr: 'هل يعجبك موقع شقتك؟ ماذا يوجد بالقرب منك؟',
        redemittel: [
          { de: 'Die Lage ist sehr praktisch, denn die U-Bahn ist ganz nah.', ar: 'الموقع عملي جداً لأن المترو قريب جداً.' },
          { de: 'In der Nähe gibt es einen Supermarkt, eine Bäckerei und einen Park.', ar: 'بالقرب يوجد سوبرماركت ومخبز وحديقة.' },
          { de: 'Nur die Straße ist morgens manchmal ein bisschen laut.', ar: 'الشارع فقط يكون صاخباً قليلاً في الصباح أحياناً.' },
        ],
        modelAnswerDe:
          'Ja, die Lage gefällt mir sehr gut! Direkt um die Ecke gibt es einen Supermarkt, eine Bäckerei und die Bushaltestelle. Nur abends findet man schwer einen Parkplatz.',
        modelAnswerAr:
          'نعم، الموقع يعجبني جداً! مباشرة على الزاوية يوجد سوبرماركت ومخبز ومحطة الحافلات. فقط في المساء يصعب إيجاد موقف للسيارة.',
      },
      {
        id: 'a2-wohn-3',
        stepTitleDe: 'Freizeit & Sport',
        stepTitleAr: 'وقت الفراغ والرياضة',
        partnerRoleDe: 'Prüfer',
        partnerRoleAr: 'الممتحن',
        partnerPromptDe: 'Und was machen Sie am liebsten nach der Arbeit oder am Wochenende in Ihrer Freizeit?',
        partnerPromptAr: 'وماذا تحب أن تفعل بعد العمل أو في عطلة نهاية الأسبوع في وقت فراغك؟',
        redemittel: [
          { de: 'Nach dem Kurs mache ich gern Sport oder gehe joggen.', ar: 'بعد الدورة أحب ممارسة الرياضة أو الجري.' },
          { de: 'Am Wochenende koche ich oft zusammen mit Freunden.', ar: 'في عطلة نهاية الأسبوع أطبخ غالباً مع الأصدقاء.' },
          { de: 'Wenn es regnet, schaue ich deutsche Filme mit Untertiteln.', ar: 'عندما تمطر أشاهد أفلاماً ألمانية مع الترجمة.' },
        ],
        modelAnswerDe:
          'Nach dem Deutschkurs gehe ich dreimal pro Woche im Park joggen. Am Wochenende koche ich gern mit Freunden oder schaue deutsche Serien, um mein Hörverstehen zu verbessern.',
        modelAnswerAr:
          'بعد دورة الألمانية أذهب للجري في الحديقة ثلاث مرات أسبوعياً. وفي عطلة نهاية الأسبوع أحب الطبخ مع الأصدقاء أو مشاهدة مسلسلات ألمانية لتحسين فهم السمع.',
      },
      {
        id: 'a2-wohn-4',
        stepTitleDe: 'Traumwohnung',
        stepTitleAr: 'شقة الأحلام',
        partnerRoleDe: 'Prüfer',
        partnerRoleAr: 'الممتحن',
        partnerPromptDe: 'Wie sieht eigentlich Ihre Traumwohnung aus – lieber in der Stadt oder auf dem Land?',
        partnerPromptAr: 'كيف تبدو شقة أحلامك في الحقيقة – هل تفضل المدينة أم الريف؟',
        redemittel: [
          { de: 'Ich möchte lieber in der Stadt wohnen, weil alles nah ist.', ar: 'أفضل السكن في المدينة لأن كل شيء قريب.' },
          { de: 'Auf dem Land ist es ruhiger und grüner.', ar: 'في الريف الجو أهدأ وأكثر خضرة.' },
          { de: 'Meine Traumwohnung hätte einen großen Balkon und eine moderne Küche.', ar: 'شقة أحلامي سيكون فيها شرفة كبيرة ومطبخ حديث.' },
        ],
        modelAnswerDe:
          'Ich wohne am liebsten am Stadtrand: Dort ist es ruhig und grün, aber ich bin in fünfzehn Minuten im Zentrum. Meine Traumwohnung hätte einen großen Balkon und eine helle Küche.',
        modelAnswerAr:
          'أفضل السكن في أطراف المدينة: هناك هدوء وخضرة، وأصل خلال خمس عشرة دقيقة إلى المركز. شقة أحلامي فيها شرفة كبيرة ومطبخ مضيء.',
      },
    ],
  },

  // =========================================================================
  // NIVEAU B1 (TELC & GOETHE — 3 SZENARIEN)
  // =========================================================================
  {
    id: 'b1-projekt-reise-planen',
    level: 'B1',
    examTag: 'telc & Goethe B1 · Teil 3 (Gemeinsam planen)',
    titleDe: 'Gemeinsam ein Projekt / eine Reise planen',
    titleAr: 'التخطيط المشترك لمشروع أو رحلة (B1)',
    situationDe:
      'Euer Deutschkurs ist bald zu Ende. Ihr plant gemeinsam eine zweitägige Kursreise nach München oder ein kleines Abschlussprojekt.',
    situationAr:
      'دورة اللغة الألمانية على وشك الانتهاء. تخططان معاً لرحلة لمدة يومين إلى ميونخ أو لمشروع ختامي صغير.',
    turns: [
      {
        id: 'b1-plan-1',
        stepTitleDe: 'Vorschlag einbringen',
        stepTitleAr: 'تقديم اقتراح واضح',
        partnerRoleDe: 'Prüfungspartner',
        partnerRoleAr: 'شريك الامتحان',
        partnerPromptDe: 'Unser B1-Kurs endet nächsten Monat! Hast du schon eine Idee, wie wir das zusammen feiern oder wohin wir fahren könnten?',
        partnerPromptAr: 'دورة B1 تنتهي الشهر القادم! هل لديك فكرة كيف نحتفل معاً أو إلى أين يمكننا السفر؟',
        redemittel: [
          { de: 'Ich schlage vor, dass wir eine zweitägige Reise nach … planen.', ar: 'أقترح أن نخطط لرحلة لمدة يومين إلى …' },
          { de: 'Was hältst du davon, wenn wir …?', ar: 'ما رأيك لو قمنا بـ …؟' },
          { de: 'Das wäre eine tolle Gelegenheit, noch mehr Deutsch zu sprechen.', ar: 'ستكون هذه فرصة رائعة للتحدث بالألمانية أكثر.' },
        ],
        modelAnswerDe:
          'Ich schlage vor, dass wir am letzten Wochenende eine gemeinsame Fahrt nach München organisieren. Was hältst du davon? Dort können wir das Zentrum besichtigen und zusammen essen gehen.',
        modelAnswerAr:
          'أقترح أن ننظم في آخر عطلة نهاية أسبوع رحلة مشتركة إلى ميونخ. ما رأيك بذلك؟ يمكننا زيارة المركز وتناول الطعام معاً.',
      },
      {
        id: 'b1-plan-2',
        stepTitleDe: 'Transport & Budget klären',
        stepTitleAr: 'الاتفاق على المواصلات والميزانية',
        partnerRoleDe: 'Prüfungspartner',
        partnerRoleAr: 'شريك الامتحان',
        partnerPromptDe: 'München finde ich super! Aber wie kommen wir am günstigsten hin? Viele im Kurs müssen auf ihr Budget achten.',
        partnerPromptAr: 'ميونخ فكرة رائعة! لكن كيف نصل بأرخص تكلفة؟ كثيرون في الدورة ينتبهون للميزانية.',
        redemittel: [
          { de: 'Am günstigsten wäre es, wenn wir mit dem Gruppenticket fahren.', ar: 'الأرخص سيكون إذا سافرنا بتذكرة جماعية.' },
          { de: 'Mit dem Deutschlandticket zahlen die meisten gar nichts extra.', ar: 'مع تذكرة ألمانيا لا يدفع الأغلب شيئاً إضافياً.' },
          { de: 'Für die Übernachtung könnten wir eine Jugendherberge buchen.', ar: 'للمبيت يمكننا حجز نُزُل شباب.' },
        ],
        modelAnswerDe:
          'Da hast du vollkommen recht! Viele haben schon das Deutschlandticket, deshalb können wir günstig mit dem Regionalzug fahren. Für eine Nacht könnten wir eine günstige Jugendherberge buchen.',
        modelAnswerAr:
          'معك حق تماماً! كثيرون لديهم تذكرة ألمانيا بالفعل، لذا يمكننا السفر بالقطار الإقليمي بتكلفة منخفضة، وحجز نُزُل شباب اقتصادي لليلة واحدة.',
      },
      {
        id: 'b1-plan-3',
        stepTitleDe: 'Programm abstimmen',
        stepTitleAr: 'تنظيم برنامج الرحلة',
        partnerRoleDe: 'Prüfungspartner',
        partnerRoleAr: 'شريك الامتحان',
        partnerPromptDe: 'Perfekt! Was sollten wir vor Ort unternehmen, damit alle Spaß haben – Kultur oder lieber Freizeit?',
        partnerPromptAr: 'ممتاز! ماذا ينبغي أن نفعل هناك حتى يستمتع الجميع – ثقافة أم وقت حر؟',
        redemittel: [
          { de: 'Wir könnten eine Mischung aus Kultur und Freizeit planen.', ar: 'يمكننا التخطيط لمزيج من الثقافة والوقت الحر.' },
          { de: 'Am Samstagvormittag machen wir eine Stadtführung, und nachmittags …', ar: 'صباح السبت نقوم بجولة في المدينة، وبعد الظهر …' },
          { de: 'Abends wäre ein gemeinsames Abendessen schön.', ar: 'في المساء سيكون العشاء المشترك جميلاً.' },
        ],
        modelAnswerDe:
          'Am besten kombinieren wir beides: Am Samstagvormittag machen wir eine kurze Stadtführung, am Nachmittag hat jeder zwei Stunden Freizeit, und abends reservieren wir einen großen Tisch für die ganze Gruppe.',
        modelAnswerAr:
          'الأفضل أن نجمع بين الاثنين: صباح السبت جولة قصيرة في المدينة، بعد الظهر ساعتان وقت حر، وفي المساء نحجز طاولة كبيرة للمجموعة كلها.',
      },
      {
        id: 'b1-plan-4',
        stepTitleDe: 'Aufgaben verteilen & abschließen',
        stepTitleAr: 'توزيع المهام والاتفاق النهائي',
        partnerRoleDe: 'Prüfungspartner',
        partnerRoleAr: 'شريك الامتحان',
        partnerPromptDe: 'Das klingt sehr durchdacht! Wer kümmert sich um die Buchung und wer informiert die anderen Teilnehmer?',
        partnerPromptAr: 'هذا يبدو مدروساً جداً! من سيتولى الحجز ومن سيُبلغ باقي المشاركين؟',
        redemittel: [
          { de: 'Ich kann mich gern um die Zugverbindungen und das Restaurant kümmern.', ar: 'يمكنني بكل سرور الاهتمام بمواعيد القطارات والمطعم.' },
          { de: 'Könntest du bitte die Preise für die Jugendherberge vergleichen?', ar: 'هل يمكنك مقارنة أسعار نُزُل الشباب من فضلك؟' },
          { de: 'Morgen im Kurs stellen wir unseren Plan gemeinsam vor.', ar: 'غداً في الدورة نعرض خطتنا معاً.' },
        ],
        modelAnswerDe:
          'Ich kümmere mich gern um die Zugverbindungen und die Tischreservierung im Restaurant. Wenn du die Jugendherberge anfragst, stellen wir morgen früh im Kurs alles gemeinsam vor. Einverstanden?',
        modelAnswerAr:
          'سأهتم بمواعيد القطارات وحجز الطاولة في المطعم. وإذا تواصلت أنت مع نُزُل الشباب، نعرض الخطة معاً غداً صباحاً في الدورة. هل نتفق على ذلك؟',
      },
    ],
  },
  {
    id: 'b1-pro-contra-diskussion',
    level: 'B1',
    examTag: 'telc & Goethe B1 · Teil 2 (Diskussion)',
    titleDe: 'Pro-Contra-Diskussion: Online lernen oder im Kursraum?',
    titleAr: 'نقاش مؤيد ومعارض: التعلم عبر الإنترنت أم في القاعة؟ (B1)',
    situationDe:
      'In der B1-Prüfung diskutierst du Vor- und Nachteile eines aktuellen Themas, nennst deine Erfahrung und ziehst ein klares Fazit.',
    situationAr:
      'في امتحان B1 تناقش إيجابيات وسلبيات موضوع معاصر، وتذكر تجربتك الشخصية وتخلص إلى نتيجة واضحة.',
    turns: [
      {
        id: 'b1-pro-1',
        stepTitleDe: 'Standpunkt einleiten',
        stepTitleAr: 'تقديم الرأي الشخصي',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Immer mehr Menschen lernen heute Deutsch online statt in einer Sprachschule. Wie stehen Sie persönlich zu diesem Thema?',
        partnerPromptAr: 'يتعلم عدد متزايد من الناس الألمانية اليوم عبر الإنترنت بدلاً من مدرسة اللغة. ما رأيك الشخصي في هذا الموضوع؟',
        redemittel: [
          { de: 'Meiner Meinung nach hat Online-Lernen viele Vorteile, aber auch Nachteile.', ar: 'برأيي التعلم عبر الإنترنت له مزايا كثيرة ولكن له عيوب أيضاً.' },
          { de: 'Ich finde dieses Thema sehr aktuell und wichtig.', ar: 'أجد هذا الموضوع معاصراً ومهماً جداً.' },
          { de: 'Aus eigener Erfahrung kann ich sagen, dass …', ar: 'من تجربتي الخاصة أستطيع القول إن …' },
        ],
        modelAnswerDe:
          'Meiner Meinung nach ist das ein sehr wichtiges Thema. Aus eigener Erfahrung kann ich sagen, dass Online-Kurse heute eine riesige Chance sind, besonders wenn man flexibel lernen muss.',
        modelAnswerAr:
          'برأيي هذا موضوع مهم جداً. من تجربتي الشخصية أقول إن الدورات عبر الإنترنت فرصة كبيرة اليوم، خصوصاً لمن يحتاج إلى مرونة في التعلم.',
      },
      {
        id: 'b1-pro-2',
        stepTitleDe: 'Vorteile begründen (Pro)',
        stepTitleAr: 'ذكر المزايا مع التعليل',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Welche konkreten Vorteile sehen Sie beim Online-Lernen?',
        partnerPromptAr: 'ما هي المزايا المحددة التي تراها في التعلم عبر الإنترنت؟',
        redemittel: [
          { de: 'Ein großer Vorteil ist, dass man Zeit und Fahrtkosten spart.', ar: 'ميزة كبيرة هي توفير الوقت وتكاليف التنقل.' },
          { de: 'Außerdem kann man Übungen und Videos jederzeit wiederholen.', ar: 'بالإضافة إلى ذلك يمكن إعادة التمارين والفيديوهات في أي وقت.' },
          { de: 'Man kann auch neben der Arbeit oder Familie weiterlernen.', ar: 'يمكن أيضاً متابعة التعلم بجانب العمل أو العائلة.' },
        ],
        modelAnswerDe:
          'Ein großer Vorteil ist, dass man viel Zeit und Fahrtkosten spart. Außerdem kann man schwierige Grammatik-Videos abends noch einmal in Ruhe wiederholen und in seinem eigenen Tempo lernen.',
        modelAnswerAr:
          'الميزة الكبيرة هي توفير الكثير من الوقت وتكاليف المواصلات. كما يمكن إعادة فيديوهات القواعد الصعبة مساءً بهدوء والتعلم بالسرعة المناسبة.',
      },
      {
        id: 'b1-pro-3',
        stepTitleDe: 'Nachteile abwägen (Contra)',
        stepTitleAr: 'مناقشة السلبيات',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Gibt es aber nicht auch deutliche Nachteile, wenn man nur vor dem Bildschirm lernt?',
        partnerPromptAr: 'ألا توجد أيضاً سلبيات واضحة عندما يتعلم الشخص أمام الشاشة فقط؟',
        redemittel: [
          { de: 'Auf der anderen Seite fehlt manchmal der direkte persönliche Kontakt.', ar: 'من ناحية أخرى يفتقد المتعلم أحياناً التواصل الشخصي المباشر.' },
          { de: 'Ein Nachteil ist außerdem, dass man viel Selbstdisziplin braucht.', ar: 'من العيوب أيضاً أن المرء يحتاج إلى انضباط ذاتي كبير.' },
          { de: 'Bei schlechtem Internet kann der Unterricht gestört werden.', ar: 'عند ضعف الإنترنت قد يتعطل الدرس.' },
        ],
        modelAnswerDe:
          'Ja, auf der anderen Seite fehlt manchmal der persönliche Kontakt mit den Mitschülern in den Pausen. Außerdem braucht man zu Hause viel Disziplin, damit man sich nicht vom Handy ablenken lässt.',
        modelAnswerAr:
          'نعم، من جهة أخرى ينقص أحياناً التواصل المباشر مع الزملاء في الاستراحات. كما يحتاج الشخص في المنزل إلى انضباط كبير حتى لا يشتته الهاتف.',
      },
      {
        id: 'b1-pro-4',
        stepTitleDe: 'Fazit ziehen',
        stepTitleAr: 'الخلاصة النهائية',
        partnerRoleDe: 'Prüferin',
        partnerRoleAr: 'الممتحِنة',
        partnerPromptDe: 'Wenn Sie sich entscheiden müssten: Was wäre für Sie die beste Lösung?',
        partnerPromptAr: 'إذا كان عليك الاختيار: ما هو الحل الأفضل بالنسبة لك؟',
        redemittel: [
          { de: 'Zusammenfassend denke ich, dass eine Kombination am besten ist.', ar: 'باختصار أعتقد أن الجمع بين الطريقتين هو الأفضل.' },
          { de: 'Am wichtigsten ist, dass man regelmäßig aktiv spricht.', ar: 'الأهم هو أن يتحدث المرء بانتظام وبشكل فعّال.' },
          { de: 'Deshalb empfehle ich Online-Lernen mit festen Sprechterminen.', ar: 'لذلك أنصح بالتعلم عبر الإنترنت مع مواعيد ثابتة للمحادثة.' },
        ],
        modelAnswerDe:
          'Zusammenfassend glaube ich, dass eine Kombination aus beiden Formen ideal ist: strukturierte Online-Übungen für jeden Tag und regelmäßige Live-Gespräche mit einem Lehrer und anderen Lernenden.',
        modelAnswerAr:
          'خلاصة القول، أرى أن المزج بين الشكلين هو المثالي: تمارين منظمة عبر الإنترنت يومياً ومحادثات مباشرة منتظمة مع أستاذ ومتعلمين آخرين.',
      },
    ],
  },
  {
    id: 'b1-vorstellungsgespraech-ausbildung',
    level: 'B1',
    examTag: 'Beruf & Ausbildung in Deutschland (B1)',
    titleDe: 'Vorstellungsgespräch für die Ausbildung in Deutschland',
    titleAr: 'مقابلة عمل للتكوين المهني في ألمانيا (B1)',
    situationDe:
      'Du hast ein Vorstellungsgespräch für einen Ausbildungsplatz in Deutschland (z. B. Pflege, Technik oder Gastronomie).',
    situationAr:
      'لديك مقابلة عمل للحصول على مقعد تكوين مهني في ألمانيا (مثل التمريض أو التقنية أو الفندقة).',
    turns: [
      {
        id: 'b1-bew-1',
        stepTitleDe: 'Persönliche Vorstellung',
        stepTitleAr: 'التعريف الشخصي والمسار',
        partnerRoleDe: 'Personalleiter',
        partnerRoleAr: 'مدير الموارد البشرية',
        partnerPromptDe: 'Guten Tag und herzlich willkommen! Erzählen Sie uns bitte kurz etwas über sich und Ihren bisherigen Weg.',
        partnerPromptAr: 'نهارك سعيد وأهلاً وسهلاً بك! حدّثنا من فضلك بإيجاز عن نفسك وعن مسارك حتى الآن.',
        redemittel: [
          { de: 'Vielen Dank für die Einladung! Ich heiße … und komme aus …', ar: 'شكراً جزيلاً على الدعوة! اسمي … وأنا من …' },
          { de: 'In meinem Heimatland habe ich bereits … abgeschlossen / gearbeitet.', ar: 'في بلدي أنهيت بالفعل … / عملت في …' },
          { de: 'Seit … Monaten lerne ich intensiv Deutsch.', ar: 'منذ … أشهر أتعلم الألمانية بشكل مكثف.' },
        ],
        modelAnswerDe:
          'Vielen Dank für die freundliche Einladung! Ich heiße Youssef Benali, bin zweiundzwanzig Jahre alt und komme aus Marokko. Nach meinem Abitur habe ich ein Praktikum im Krankenhaus gemacht und lerne seit einem Jahr intensiv Deutsch.',
        modelAnswerAr:
          'شكراً جزيلاً على الدعوة اللطيفة! اسمي يوسف بنعلي، عمري 22 سنة ومن المغرب. بعد البكالوريا قمت بتدريب في مستشفى وأتعلم الألمانية بشكل مكثف منذ سنة.',
      },
      {
        id: 'b1-bew-2',
        stepTitleDe: 'Motivation für die Ausbildung',
        stepTitleAr: 'الدافع وراء اختيار هذا التكوين المهني',
        partnerRoleDe: 'Personalleiter',
        partnerRoleAr: 'مدير الموارد البشرية',
        partnerPromptDe: 'Warum interessieren Sie sich gerade für diese Ausbildung in Deutschland?',
        partnerPromptAr: 'لماذا تهتم تحديداً بهذا التكوين المهني في ألمانيا؟',
        redemittel: [
          { de: 'Dieser Beruf gefällt mir, weil ich gern praktisch und mit Menschen arbeite.', ar: 'تعجبني هذه المهنة لأنني أحب العمل التطبيقي ومع الناس.' },
          { de: 'Das duale Ausbildungssystem in Deutschland bietet Theorie und Praxis.', ar: 'نظام التكوين المزدوج في ألمانيا يجمع بين النظرية والتطبيق.' },
          { de: 'Ich möchte eine solide Qualifikation und eine langfristige Perspektive.', ar: 'أريد مؤهلاً قوياً وآفاقاً مهنية طويلة المدى.' },
        ],
        modelAnswerDe:
          'Mir gefällt besonders das duale Ausbildungssystem in Deutschland, weil man Theorie in der Berufsschule direkt mit der Praxis im Betrieb verbindet. Außerdem helfe ich sehr gern anderen Menschen und möchte mich beruflich langfristig entwickeln.',
        modelAnswerAr:
          'يعجبني بشكل خاص نظام التكوين المزدوج في ألمانيا لأنه يربط النظرية في المدرسة المهنية بالتطبيق العملي مباشرة. كما أحب مساعدة الآخرين وأريد التطور مهنياً على المدى الطويل.',
      },
      {
        id: 'b1-bew-3',
        stepTitleDe: 'Stärken & Teamarbeit',
        stepTitleAr: 'نقاط القوة والعمل الجماعي',
        partnerRoleDe: 'Personalleiter',
        partnerRoleAr: 'مدير الموارد البشرية',
        partnerPromptDe: 'Was sind Ihre größten Stärken und wie arbeiten Sie im Team?',
        partnerPromptAr: 'ما هي أبرز نقاط قوتك وكيف تعمل ضمن فريق؟',
        redemittel: [
          { de: 'Zu meinen Stärken gehören Zuverlässigkeit, Pünktlichkeit und Geduld.', ar: 'من نقاط قوتي الموثوقية والالتزام بالوقت والصبر.' },
          { de: 'Ich arbeite sehr gern im Team und unterstütze meine Kollegen.', ar: 'أحب العمل ضمن فريق وأدعم زملائي.' },
          { de: 'Ich lerne schnell neue Aufgaben und bin offen für Feedback.', ar: 'أتعلم المهام الجديدة بسرعة ومنفتح على الملاحظات.' },
        ],
        modelAnswerDe:
          'Zu meinen größten Stärken gehören Zuverlässigkeit, Pünktlichkeit und Freundlichkeit. Im Team höre ich aufmerksam zu, stelle Fragen, wenn etwas unklar ist, und helfe meinen Kolleginnen und Kollegen sofort, wenn viel zu tun ist.',
        modelAnswerAr:
          'من أبرز نقاط قوتي الموثوقية والالتزام بالموعد واللطف. في الفريق أستمع باهتمام، أطرح الأسئلة إذا كان شيء غير واضح، وأساعد زملائي فوراً عند ضغط العمل.',
      },
      {
        id: 'b1-bew-4',
        stepTitleDe: 'Eigene Rückfrage stellen',
        stepTitleAr: 'طرح سؤال ذكي على صاحب العمل',
        partnerRoleDe: 'Personalleiter',
        partnerRoleAr: 'مدير الموارد البشرية',
        partnerPromptDe: 'Das klingt sehr überzeugend! Haben Sie noch Fragen an uns oder zur Ausbildung?',
        partnerPromptAr: 'هذا يبدو مقنعاً جداً! هل لديك أي أسئلة لنا أو حول التكوين المهني؟',
        redemittel: [
          { de: 'Ja, gern: Wie läuft die Einarbeitung in den ersten Wochen ab?', ar: 'نعم بكل سرور: كيف تسير فترة التعريف بالعمل في الأسابيع الأولى؟' },
          { de: 'Gibt es Unterstützung bei der Wohnungssuche für Auszubildende?', ar: 'هل يوجد دعم في البحث عن سكن للمتدربين؟' },
          { de: 'Wann kann ich ungefähr mit einer Rückmeldung rechnen?', ar: 'متى يمكنني تقريباً توقع الرد؟' },
        ],
        modelAnswerDe:
          'Ja, sehr gern: Wie läuft die Einarbeitung in den ersten Wochen ab, und gibt es eine feste Ansprechperson für neue Auszubildende? Vielen Dank für das angenehme Gespräch!',
        modelAnswerAr:
          'نعم بكل سرور: كيف تسير فترة الاندماج في الأسابيع الأولى، وهل يوجد شخص مسؤول مخصص للمتدربين الجدد؟ شكراً جزيلاً على المقابلة اللطيفة!',
      },
    ],
  },

  // =========================================================================
  // NIVEAU B2 (TELC & GOETHE — 3 SZENARIEN)
  // =========================================================================
  {
    id: 'b2-projekt-problemloesung',
    level: 'B2',
    examTag: 'telc B2 Teil 3 · Problemlösung & Planung',
    titleDe: 'Gemeinsam ein Projekt organisieren & Kompromisse finden',
    titleAr: 'تنظيم مشروع مشترك وإيجاد حلول وسط (telc B2)',
    situationDe:
      'Ihr organisiert einen „Internationalen Kultur- & Sprachabend“ für eure Schule. Ihr müsst Programm, Budget und Aufgaben diplomatisch aushandeln.',
    situationAr:
      'تنظمان «أمسية ثقافية ولغوية دولية» لمعهدكما، وعليكما التفاوض بأسلوب دبلوماسي حول البرنامج والميزانية وتوزيع المهام.',
    turns: [
      {
        id: 'b2-proj-1',
        stepTitleDe: 'Konzept vorschlagen',
        stepTitleAr: 'طرح تصور واضح للمشروع',
        partnerRoleDe: 'Prüfungspartnerin',
        partnerRoleAr: 'شريكة الامتحان',
        partnerPromptDe: 'Wir sollen für nächsten Monat einen internationalen Sprachabend für rund 80 Gäste organisieren. Wie sollten wir die Veranstaltung deiner Meinung nach aufbauen?',
        partnerPromptAr: 'علينا تنظيم أمسية لغوية دولية الشهر القادم لنحو 80 ضيفاً. كيف ينبغي برأيك هيكلة هذه الفعالية؟',
        redemittel: [
          { de: 'Ich würde vorschlagen, den Abend in zwei Teile zu gliedern.', ar: 'أقترح تقسيم الأمسية إلى جزأين.' },
          { de: 'Sinnvoll wäre es, zuerst … und anschließend …', ar: 'سيكون من المنطقي أولاً … وبعد ذلك …' },
          { de: 'Wie stehst du zu dem Vorschlag, … einzubeziehen?', ar: 'ما موقفك من اقتراح إشراك …؟' },
        ],
        modelAnswerDe:
          'Ich würde vorschlagen, den Abend in zwei klare Teile zu gliedern: Zuerst ein kurzes Bühnenprogramm mit Musik und Präsentationen aus verschiedenen Ländern und anschließend ein offenes Buffet, bei dem die Gäste ins Gespräch kommen können.',
        modelAnswerAr:
          'أقترح تقسيم الأمسية إلى جزأين واضحين: أولاً برنامج مسرحي قصير يتضمن موسيقى وعروضاً من دول مختلفة، ثم بوفيه مفتوح يتيح للضيوف التعارف والتحدث.',
      },
      {
        id: 'b2-proj-2',
        stepTitleDe: 'Auf Einwand diplomatisch reagieren',
        stepTitleAr: 'الرد الدبلوماسي على اعتراض وتقديم بديل',
        partnerRoleDe: 'Prüfungspartnerin',
        partnerRoleAr: 'شريكة الامتحان',
        partnerPromptDe: 'Das Buffet gefällt mir gut, aber ein professionelles Catering sprengt unser Budget von 400 Euro. Hast du eine realistische Alternative?',
        partnerPromptAr: 'فكرة البوفيه تعجبني لكن التموين الاحترافي يتجاوز ميزانيتنا البالغة 400 يورو. هل لديك بديل واقعي؟',
        redemittel: [
          { de: 'Da sprichst du einen wichtigen Punkt an.', ar: 'أنتِ تشيرين هنا إلى نقطة مهمة جداً.' },
          { de: 'Als kostengünstige Alternative könnten wir …', ar: 'كبديل اقتصادي يمكننا …' },
          { de: 'So bleiben wir deutlich unter dem Budget und stärken die Gemeinschaft.', ar: 'بهذا نبقى ضمن الميزانية ونعزز روح الجماعة.' },
        ],
        modelAnswerDe:
          'Da sprichst du einen ganz wichtigen Punkt an. Als Alternative könnten wir ein Mitbring-Buffet organisieren: Jeder Kurs bereitet eine kleine Spezialität vor, und von den vierhundert Euro kaufen wir nur Getränke, Geschirr und Dekoration.',
        modelAnswerAr:
          'تطرحين نقطة مهمة جداً. كبديل عملي يمكننا تنظيم بوفيه تشاركي حيث يحضر كل صف طبقاً بسيطاً، ومن الـ 400 يورو نشتري فقط المشروبات والأطباق والزينة.',
      },
      {
        id: 'b2-proj-3',
        stepTitleDe: 'Kompromiss bei Werbung & Zeitplan',
        stepTitleAr: 'الوصول إلى حل وسط للجدول الزمني والترويج',
        partnerRoleDe: 'Prüfungspartnerin',
        partnerRoleAr: 'شريكة الامتحان',
        partnerPromptDe: 'Super Idee! Ich befürchte nur, dass wir in drei Wochen nicht genug Gäste erreichen, wenn wir nur Plakate aufhängen.',
        partnerPromptAr: 'فكرة رائعة! لكنني أخشى ألا نصل لعدد كافٍ من الضيوف خلال ثلاثة أسابيع إذا اكتفينا بالملصقات الورقية.',
        redemittel: [
          { de: 'Ich verstehe deine Sorge gut – lass uns das kombinieren.', ar: 'أتفهم قلقك جيداً – دعينا نجمع بين الوسيلتين.' },
          { de: 'Zusätzlich zu den Plakaten könnten wir digitale Einladungen teilen.', ar: 'بالإضافة إلى الملصقات يمكننا مشاركة دعوات رقمية.' },
          { de: 'Wenn wir eine Anmeldeliste erstellen, können wir besser kalkulieren.', ar: 'إذا أنشأنا قائمة تسجيل يمكننا التخطيط بشكل أدق.' },
        ],
        modelAnswerDe:
          'Ich verstehe deine Sorge sehr gut. Lass uns beides kombinieren: Wir gestalten ein ansprechendes digitales Plakat für die WhatsApp-Gruppen und Social Media, hängen es in der Schule aus und erstellen eine kurze Anmeldeliste.',
        modelAnswerAr:
          'أتفهم قلقك تماماً. لنجمع بين الاثنين: نصمم ملصقاً رقمياً جذاباً لمجموعات واتساب ووسائل التواصل، ونعلّقه في المدرسة مع قائمة تسجيل قصيرة.',
      },
      {
        id: 'b2-proj-4',
        stepTitleDe: 'Verbindliche Zusammenfassung',
        stepTitleAr: 'تلخيص الاتفاق النهائي بشكل ملزم',
        partnerRoleDe: 'Prüfungspartnerin',
        partnerRoleAr: 'شريكة الامتحان',
        partnerPromptDe: 'Perfekt, damit bin ich absolut einverstanden! Fassen wir kurz zusammen, wer bis Freitag was erledigt?',
        partnerPromptAr: 'ممتاز، أوافق على ذلك تماماً! هل نلخص سريعاً من سينجز ماذا حتى يوم الجمعة؟',
        redemittel: [
          { de: 'Also halten wir fest: Du übernimmst … und ich kümmere mich um …', ar: 'إذاً نثبت الاتفاق: أنتِ تتولين … وأنا أهتم بـ …' },
          { de: 'Bis Freitag tauschen wir die ersten Ergebnisse aus.', ar: 'بحلول الجمعة نتبادل النتائج الأولى.' },
          { de: 'Falls Probleme auftreten, stimmen wir uns kurzfristig ab.', ar: 'إذا ظهرت أي عقبات ننسّق فوراً.' },
        ],
        modelAnswerDe:
          'Also halten wir fest: Ich entwerfe bis Mittwoch die digitale Einladung und kläre die Getränke-Bestellung, und du koordinierst die Kursbeiträge für das Buffet und die Technik. Am Freitag treffen wir uns kurz zur Endkontrolle!',
        modelAnswerAr:
          'إذاً نثبت الاتفاق: سأصمم الدعوة الرقمية وأنسق طلب المشروبات بحلول الأربعاء، وأنتِ تنسقين مساهمات الصفوف للبوفيه والتقنيات. ويوم الجمعة نلتقي سريعاً للمراجعة النهائية!',
      },
    ],
  },
  {
    id: 'b2-pro-contra-homeoffice',
    level: 'B2',
    examTag: 'telc & Goethe B2 · Teil 2 (Diskussion)',
    titleDe: 'Pro-Contra-Diskussion: Homeoffice & flexible Arbeitsmodelle',
    titleAr: 'نقاش مؤيد ومعارض: العمل عن بُعد ونماذج العمل المرنة (B2)',
    situationDe:
      'In der B2-Prüfung vertrittst du einen differenzierten Standpunkt zum Thema Homeoffice, gehst auf Gegenargumente ein und begründest dein Fazit.',
    situationAr:
      'في امتحان B2 تدافع عن موقف متوازن حول العمل عن بُعد، وترد على الحجج المضادة وتعلل خلاصتك.',
    turns: [
      {
        id: 'b2-ho-1',
        stepTitleDe: 'Differenzierte These formulieren',
        stepTitleAr: 'صياغة موقف متوازن',
        partnerRoleDe: 'Prüfer',
        partnerRoleAr: 'الممتحن',
        partnerPromptDe: 'Viele Unternehmen verlangen derzeit, dass Mitarbeitende wieder öfter ins Büro zurückkehren. Wie bewerten Sie diese Entwicklung?',
        partnerPromptAr: 'تطالب شركات كثيرة حالياً بعودة الموظفين إلى المكتب بشكل أكبر. كيف تقيّم هذا التوجه؟',
        redemittel: [
          { de: 'Diese Frage lässt sich meines Erachtens nicht pauschal beantworten.', ar: 'برأيي لا يمكن الإجابة عن هذا السؤال بشكل عام ومطلق.' },
          { de: 'Einerseits bietet Homeoffice enorme Flexibilität, andererseits …', ar: 'من جهة يوفر العمل من المنزل مرونة هائلة، ومن جهة أخرى …' },
          { de: 'Entscheidend hängt dies von der jeweiligen Branche und Aufgabe ab.', ar: 'يعتمد ذلك بشكل حاسم على القطاع وطبيعة المهام.' },
        ],
        modelAnswerDe:
          'Diese Frage lässt sich meines Erachtens nicht pauschal mit Ja oder Nein beantworten. Einerseits ermöglicht Homeoffice eine bessere Vereinbarkeit von Familie und Beruf, andererseits ist in vielen Teams der persönliche Austausch im Büro unverzichtbar.',
        modelAnswerAr:
          'برأيي لا يمكن الإجابة عن هذا السؤال بنعم أو لا بشكل مطلق. فمن جهة يسهّل العمل من المنزل التوفيق بين العائلة والعمل، ومن جهة أخرى لا غنى عن التواصل الشخصي في المكتب داخل كثير من الفرق.',
      },
      {
        id: 'b2-ho-2',
        stepTitleDe: 'Pro-Argumente vertiefen',
        stepTitleAr: 'تعميق الحجج المؤيدة',
        partnerRoleDe: 'Prüfer',
        partnerRoleAr: 'الممتحن',
        partnerPromptDe: 'Worin sehen Sie die stärksten Argumente zugunsten des mobilen Arbeitens?',
        partnerPromptAr: 'أين ترى أقوى الحجج لصالح العمل المرن عن بُعد؟',
        redemittel: [
          { de: 'Einer der größten Pluspunkte ist der Wegfall langer Pendelzeiten.', ar: 'من أكبر المزايا التخلص من أوقات التنقل الطويلة.' },
          { de: 'Darüber hinaus schont weniger Berufsverkehr die Umwelt.', ar: 'علاوة على ذلك فإن تقليل حركة التنقل يحمي البيئة.' },
          { de: 'Studien zeigen zudem, dass konzentrierte Aufgaben zu Hause oft effizienter gelingen.', ar: 'كما تُظهر الدراسات أن المهام التي تتطلب تركيزاً تنجز بكفاءة أعلى في المنزل.' },
        ],
        modelAnswerDe:
          'Einer der größten Pluspunkte ist eindeutig der Wegfall langer Arbeitswege, wodurch Arbeitnehmer täglich ein bis zwei Stunden gewinnen. Darüber hinaus entlastet weniger Berufsverkehr die Umwelt, und viele Menschen können bei ruhiger Atmosphäre konzentrierter arbeiten.',
        modelAnswerAr:
          'إحدى أكبر المزايا هي التخلص من مشوار العمل الطويل، مما يوفر للموظف ساعة إلى ساعتين يومياً. كما أن تقليل الازدحام يحمي البيئة، ويستطيع كثيرون التركيز بشكل أفضل في جو هادئ.',
      },
      {
        id: 'b2-ho-3',
        stepTitleDe: 'Gegenposition kritisch beleuchten',
        stepTitleAr: 'تحليل المخاطر والحجج المعارضة',
        partnerRoleDe: 'Prüfer',
        partnerRoleAr: 'الممتحن',
        partnerPromptDe: 'Kritiker warnen jedoch vor sozialer Isolation und sinkendem Teamgeist. Teilen Sie diese Bedenken?',
        partnerPromptAr: 'يحذّر المنتقدون من العزلة الاجتماعية وتراجع روح الفريق. هل تشاركهم هذه المخاوف؟',
        redemittel: [
          { de: 'Diese Bedenken halte ich durchaus für berechtigt.', ar: 'أعتبر هذه المخاوف مبررة تماماً.' },
          { de: 'Gerade für neue Mitarbeitende ist die Einarbeitung aus der Ferne schwierig.', ar: 'خصوصاً للموظفين الجدد تكون فترة التأهيل عن بُعد صعبة.' },
          { de: 'Außerdem verschwimmen schnell die Grenzen zwischen Arbeit und Freizeit.', ar: 'كما تتلاشى سريعاً الحدود بين العمل ووقت الفراغ.' },
        ],
        modelAnswerDe:
          'Diese Bedenken halte ich durchaus für berechtigt. Gerade für Berufseinsteiger oder Auszubildende ist es schwierig, sich rein digital ins Team einzufinden. Außerdem besteht die Gefahr, dass die Grenze zwischen Beruf und Privatleben verschwimmt.',
        modelAnswerAr:
          'أرى أن هذه المخاوف في محلها تماماً. فبالنسبة للمبتدئين أو المتدربين يصعب الاندماج في الفريق رقمياً فقط، كما يوجد خطر تداخل العمل مع الحياة الخاصة.',
      },
      {
        id: 'b2-ho-4',
        stepTitleDe: 'Abgewogenes Fazit',
        stepTitleAr: 'خلاصة متوازنة ومقنعة',
        partnerRoleDe: 'Prüfer',
        partnerRoleAr: 'الممتحن',
        partnerPromptDe: 'Wie sieht also aus Ihrer Sicht das zukunftsfähigste Arbeitsmodell aus?',
        partnerPromptAr: 'كيف يبدو إذاً نموذج العمل الأكثر ملاءمة للمستقبل من وجهة نظرك؟',
        redemittel: [
          { de: 'Abschließend plädiere ich klar für ein hybrides Modell.', ar: 'في الختام أؤيد بوضوح النموذج الهجين.' },
          { de: 'Zwei bis drei Tage im Büro sichern den persönlichen Zusammenhalt.', ar: 'يومان إلى ثلاثة في المكتب تضمن الترابط الشخصي.' },
          { de: 'Gleichzeitig profitieren Betriebe von höherer Zufriedenheit ihrer Fachkräfte.', ar: 'وفي الوقت نفسه تستفيد الشركات من رضا أعلى لدى الكفاءات.' },
        ],
        modelAnswerDe:
          'Abschließend plädiere ich klar für ein hybrides Arbeitsmodell: Zwei bis drei feste Bürotage pro Woche sichern den Teamgeist und die Einarbeitung, während die übrigen Tage Flexibilität und konzentriertes Arbeiten ermöglichen.',
        modelAnswerAr:
          'ختاماً، أؤيد بوضوح نموذج العمل الهجين: يومان إلى ثلاثة أيام ثابتة في المكتب تضمن روح الفريق والتدريب، بينما تمنح بقية الأيام مرونة وتركيزاً عالياً.',
      },
    ],
  },
  {
    id: 'b2-vorstellungsgespraech-profi',
    level: 'B2',
    examTag: 'Beruf & Ausbildung in Deutschland (B2)',
    titleDe: 'Vorstellungsgespräch: Kompetenzen, Stress & Perspektive',
    titleAr: 'مقابلة عمل متقدمة للتكوين المهني أو العمل في ألمانيا (B2)',
    situationDe:
      'Im anspruchsvollen B2-Vorstellungsgespräch überzeugst du mit souveränen Antworten zu Kompetenzen, Konfliktlösung und langfristiger Perspektive.',
    situationAr:
      'في مقابلة العمل المتقدمة بمستوى B2 تُقنع اللجنة بإجابات واثقة حول الكفاءات، التعامل مع الضغط، والرؤية المستقبلية.',
    turns: [
      {
        id: 'b2-bew-1',
        stepTitleDe: 'Souveräne Selbstpräsentation',
        stepTitleAr: 'تقديم ذاتي احترافي ومقنع',
        partnerRoleDe: 'Personalleiterin',
        partnerRoleAr: 'مديرة الموارد البشرية',
        partnerPromptDe: 'Schön, dass Sie heute da sind! Warum sollten wir uns gerade für Sie als Auszubildende oder Fachkraft entscheiden?',
        partnerPromptAr: 'يسعدنا حضورك اليوم! لماذا ينبغي أن نختارك أنت تحديداً لهذا التكوين المهني أو الوظيفة؟',
        redemittel: [
          { de: 'Ich bringe sowohl fachliche Begeisterung als auch hohe Lernbereitschaft mit.', ar: 'أحمل معي شغفاً مهنياً واستعداداً عالياً للتعلم.' },
          { de: 'Durch meine bisherigen Erfahrungen weiß ich genau, worauf es ankommt.', ar: 'من خلال تجاربي السابقة أعرف تماماً ما هو مهم في هذا المجال.' },
          { de: 'Ich identifiziere mich stark mit den Werten Ihres Unternehmens.', ar: 'أتوافق بقوة مع قيم مؤسستكم.' },
        ],
        modelAnswerDe:
          'Ich bringe eine hohe Einsatzbereitschaft, interkulturelle Kompetenz und echte Begeisterung für diesen Beruf mit. Da ich bereits gezielt Deutsch bis B2 gelernt habe, kann ich mich von Beginn an aktiv und zuverlässig in Ihr Team einbringen.',
        modelAnswerAr:
          'أمتلك استعداداً عالياً للعطاء وكفاءة تواصل بين الثقافات وشغفاً حقيقياً بهذه المهنة. ولأنني تعلمت الألمانية بشكل منهجي حتى مستوى B2، أستطيع الاندماج بفاعلية وموثوقية في فريقكم منذ البداية.',
      },
      {
        id: 'b2-bew-2',
        stepTitleDe: 'Umgang mit Stress & Konflikten',
        stepTitleAr: 'التعامل مع ضغط العمل والخلافات',
        partnerRoleDe: 'Personalleiterin',
        partnerRoleAr: 'مديرة الموارد البشرية',
        partnerPromptDe: 'In unserem Arbeitsalltag geht es manchmal hektisch zu. Wie bleiben Sie unter Zeitdruck ruhig und lösen Konflikte im Team?',
        partnerPromptAr: 'في يومنا العملي يكون الجو متسارعاً أحياناً. كيف تحافظ على هدوئك تحت ضغط الوقت وتحل الخلافات داخل الفريق؟',
        redemittel: [
          { de: 'Unter Zeitdruck setze ich zunächst klare Prioritäten.', ar: 'تحت ضغط الوقت أحدد أولاً أولويات واضحة.' },
          { de: 'Bei Meinungsverschiedenheiten suche ich das offene, sachliche Gespräch.', ar: 'عند اختلاف الآراء أبادر إلى حوار صريح وموضوعي.' },
          { de: 'Mir ist wichtig, gemeinsam eine Lösung zu finden, statt Schuldige zu suchen.', ar: 'المهم عندي إيجاد حل مشترك بدلاً من إلقاء اللوم.' },
        ],
        modelAnswerDe:
          'Unter Zeitdruck bleibe ich strukturiert und setze klare Prioritäten, damit keine wichtigen Details verloren gehen. Wenn im Team einmal unterschiedliche Meinungen auftreten, suche ich ruhig das direkte, sachliche Gespräch, um gemeinsam eine konstruktive Lösung zu finden.',
        modelAnswerAr:
          'تحت ضغط الوقت أحافظ على التنظيم وأرتب الأولويات بوضوح حتى لا تضيع تفاصيل مهمة. وعند حدوث اختلاف في الرأي داخل الفريق، أبادر بهدوء إلى حوار مباشر وموضوعي للوصول معاً إلى حل بنّاء.',
      },
      {
        id: 'b2-bew-3',
        stepTitleDe: 'Schwäche professionell benennen',
        stepTitleAr: 'ذكر نقطة ضعف بأسلوب مهني ذكي',
        partnerRoleDe: 'Personalleiterin',
        partnerRoleAr: 'مديرة الموارد البشرية',
        partnerPromptDe: 'Wo sehen Sie persönlich noch Entwicklungsbedarf bei sich selbst?',
        partnerPromptAr: 'أين ترى شخصياً مجالاً ما زلت تحتاج لتطويره في نفسك؟',
        redemittel: [
          { de: 'Ehrlich gesagt bin ich manchmal zu perfektionistisch.', ar: 'بصراحة أكون أحياناً مثالياً أكثر من اللازم.' },
          { de: 'Ich arbeite aktiv daran, mein Fachvokabular noch weiter auszubauen.', ar: 'أعمل بنشاط على توسيع مفرداتي المهنية أكثر.' },
          { de: 'Konstruktives Feedback hilft mir, mich gezielt zu verbessern.', ar: 'الملاحظات البنّاءة تساعدني على التحسن بشكل موجه.' },
        ],
        modelAnswerDe:
          'Ich arbeite kontinuierlich daran, mein spezifisches Fachvokabular im Berufsalltag noch schneller und sicherer anzuwenden. Deshalb notiere ich mir neue Fachbegriffe sofort und bin für jedes konstruktive Feedback im Team sehr dankbar.',
        modelAnswerAr:
          'أعمل باستمرار على استخدام المصطلحات المهنية الدقيقة في الحياة العملية بسرعة وثقة أكبر. لذلك أدون المصطلحات الجديدة فوراً وأقدّر كل ملاحظة بنّاءة من الفريق.',
      },
      {
        id: 'b2-bew-4',
        stepTitleDe: 'Perspektive & Rückfragen',
        stepTitleAr: 'الآفاق المستقبلية والأسئلة الختامية',
        partnerRoleDe: 'Personalleiterin',
        partnerRoleAr: 'مديرة الموارد البشرية',
        partnerPromptDe: 'Wie stellen Sie sich Ihre berufliche Entwicklung bei uns in den nächsten fünf Jahren vor, und welche Fragen haben Sie noch?',
        partnerPromptAr: 'كيف تتصور تطورك المهني لدينا خلال السنوات الخمس القادمة، وما هي أسئلتك المتبقية؟',
        redemittel: [
          { de: 'Mein Ziel ist es, die Ausbildung erfolgreich abzuschließen und übernommen zu werden.', ar: 'هدفي إنهاء التكوين المهني بنجاح والاستمرار في العمل لديكم.' },
          { de: 'Langfristig möchte ich mich durch Fortbildungen weiterqualifizieren.', ar: 'على المدى الطويل أرغب في تطوير مؤهلاتي عبر دورات تخصصية.' },
          { de: 'Welche Weiterbildungsmöglichkeiten bieten Sie nach dem Abschluss an?', ar: 'ما هي فرص التطوير والتأهيل التي تقدمونها بعد التخرج؟' },
        ],
        modelAnswerDe:
          'Mein klares Ziel ist es, die Ausbildung mit sehr guten Ergebnissen abzuschließen und anschließend als feste Fachkraft in Ihrem Haus weiterzuarbeiten. Dazu hätte ich noch eine Frage: Welche Fort- und Weiterbildungsmöglichkeiten bieten Sie Ihren Mitarbeitenden an?',
        modelAnswerAr:
          'هدفي الواضح هو إنهاء التكوين المهني بنتائج ممتازة ثم الاستمرار ككفاءة دائمة في مؤسستكم. ولدي سؤال أخير: ما هي فرص التدريب والتطوير المستمر التي توفرونها لموظفيكم؟',
      },
    ],
  },
];

export function getDialogScenariosByLevel(
  level: DialogSpeakingLevel
): readonly DialogSpeakingScenario[] {
  return DIALOG_SPEAKING_SCENARIOS.filter((scenario) => scenario.level === level);
}
