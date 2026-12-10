import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil2Topic,
  type HoerenTeil2TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const TEIL2_SEEDS_PART3: HoerenTeil2TopicSeed[] = [
  // =========================================================================
  // 29 Herr Scherer (Key: 46 F, 47 F, 48 R, 49 R, 50 F, 51 F, 52 F, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 29,
    tocTitle: 'Herr Scherer',
    subtitleAr: 'السيد شيرر · سائق حافلة في النقل العام وحياته المهنية',
    guestName: 'Herr Scherer',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Herr Scherer wird an seinem Arbeitsplatz interviewt.',
        solution: false,
        question:
          'Herr Scherer, schön, dass Sie heute an Ihrem freien Tag extra zu uns ins Radiostudio gekommen sind und nicht im Bus sitzen!',
        answer:
          'Sehr gerne! Es tut gut, heute mal gemütlich hier im Studio zu sitzen statt am Steuer meines Linienbusses.',
        evidenceQuote:
          'heute mal gemütlich hier im Studio zu sitzen statt am Steuer meines Linienbusses',
        explanationDe:
          'Falsch: Das Interview findet im Radiostudio statt, nicht an seinem Arbeitsplatz im Bus.',
        explanationAr:
          'خطأ: تُجرى المقابلة داخل استوديو الإذاعة وليس في مكان عمله بالحافلة.',
      },
      {
        number: 47,
        statement:
          'Herr Scherer probt jede Woche zweimal mit dem Kirchenchor.',
        solution: false,
        question: 'Singen Sie jede Woche zweimal im Kirchenchor?',
        answer:
          'Nein, dafür hätte ich gar keine Zeit: Unser Kirchenchor probt immer nur einmal pro Woche am Donnerstagabend.',
        evidenceQuote:
          'Unser Kirchenchor probt immer nur einmal pro Woche am Donnerstagabend',
        explanationDe: 'Falsch: Er probt nur einmal pro Woche, nicht zweimal.',
        explanationAr: 'خطأ: يتدرب مع الجوقة مرة واحدة فقط في الأسبوع وليس مرتين.',
      },
      {
        number: 48,
        statement: 'Herr Scherer hat wechselnde Arbeitszeiten.',
        solution: true,
        question: 'Haben Sie jeden Tag feste Dienstzeiten von acht bis sechzehn Uhr?',
        answer:
          'Nein, im Schichtdienst wechseln meine Arbeitszeiten ständig: Mal beginne ich um vier Uhr morgens, mal fahre ich die Spätschicht bis Mitternacht.',
        evidenceQuote: 'im Schichtdienst wechseln meine Arbeitszeiten ständig',
        explanationDe: 'Richtig: Durch den Schichtdienst wechseln seine Arbeitszeiten regelmäßig.',
        explanationAr: 'صحيح: تتغير ساعات عمله باستمرار بسبب نظام الورديات.',
      },
      {
        number: 49,
        statement:
          'Verspätungen gehen häufig auf das Konto undisziplinierter Fahrgäste.',
        solution: true,
        question: 'Liegt es immer nur am Stau, wenn der Bus zu spät ankommt?',
        answer:
          'Nicht nur: Sehr oft entstehen Verspätungen durch undisziplinierte Fahrgäste, die Türen blockieren oder nicht nach hinten durchgehen.',
        evidenceQuote:
          'Sehr oft entstehen Verspätungen durch undisziplinierte Fahrgäste, die Türen blockieren',
        explanationDe: 'Richtig: Undisziplinierte Fahrgäste verursachen häufig Verspätungen.',
        explanationAr: 'صحيح: كثيراً ما تتسبب تصرفات الركاب غير المنضبطين في تأخر الحافلات.',
      },
      {
        number: 50,
        statement:
          'Herr Scherer und seine Kollegen verkaufen keine Fahrscheine mehr.',
        solution: false,
        question: 'Haben Automaten den Ticketverkauf beim Fahrer inzwischen komplett abgeschafft?',
        answer:
          'Nein, viele kaufen zwar per App, aber wir Fahrer verkaufen nach wie vor jeden Tag noch Einzelfahrscheine direkt vorn im Bus.',
        evidenceQuote:
          'wir Fahrer verkaufen nach wie vor jeden Tag noch Einzelfahrscheine direkt vorn im Bus',
        explanationDe: 'Falsch: Die Busfahrer verkaufen weiterhin Fahrscheine.',
        explanationAr: 'خطأ: لا يزال السائقون يبيعون التذاكر للركاب داخل الحافلة.',
      },
      {
        number: 51,
        statement:
          'Alkoholisierte Fahrgäste verursachen zunehmend Probleme.',
        solution: false,
        question: 'Nehmen Zwischenfälle mit betrunkenen Fahrgästen immer weiter zu?',
        answer:
          'Das kann ich nicht bestätigen: Dank verstärkter Sicherheitsstreifen an Wochenenden sind Probleme mit alkoholisierten Fahrgästen sogar deutlich zurückgegangen.',
        evidenceQuote:
          'sind Probleme mit alkoholisierten Fahrgästen sogar deutlich zurückgegangen',
        explanationDe: 'Falsch: Solche Probleme nehmen nicht zu, sondern sind zurückgegangen.',
        explanationAr: 'خطأ: انخفضت مشكلات الركاب المخمورين بفضل الدوريات الأمنية ولم تزدد.',
      },
      {
        number: 52,
        statement: 'Die Verkehrsbetriebe haben ein eigenes Schwimmbad.',
        solution: false,
        question: 'Können Sie nach der Schicht in einem eigenen Schwimmbad Ihres Arbeitgebers schwimmen gehen?',
        answer:
          'Nein, ein eigenes Schwimmbad besitzen die Verkehrsbetriebe nicht; wir bekommen lediglich vergünstigten Eintritt im städtischen Hallenbad.',
        evidenceQuote: 'ein eigenes Schwimmbad besitzen die Verkehrsbetriebe nicht',
        explanationDe: 'Falsch: Die Verkehrsbetriebe haben kein eigenes Schwimmbad.',
        explanationAr: 'خطأ: لا تملك شركة النقل مسبحاً خاصاً بها.',
      },
      {
        number: 53,
        statement:
          'Die Klimatisierung der Busse ist bei hohen Temperaturen nicht ausreichend.',
        solution: false,
        question: 'Schwitzen Sie im Hochsommer, weil die Klimaanlagen im Bus schlappmachen?',
        answer:
          'Zum Glück nicht mehr: Unsere neuen Busse haben leistungsstarke Klimaanlagen, die auch bei über 35 Grad absolut ausreichend kühlen.',
        evidenceQuote:
          'haben leistungsstarke Klimaanlagen, die auch bei über 35 Grad absolut ausreichend kühlen',
        explanationDe: 'Falsch: Die Klimatisierung in den Bussen funktioniert auch bei Hitze gut.',
        explanationAr: 'خطأ: أجهزة التكييف في الحافلات الحديثة قوية وكافية حتى في درجات الحرارة المرتفعة.',
      },
      {
        number: 54,
        statement:
          'Herr Scherer hat bei der Bundeswehr eine Ausbildung zum Automechaniker gemacht.',
        solution: false,
        question: 'Haben Sie bei der Bundeswehr den Beruf des Automechanikers erlernt?',
        answer:
          'Nein, bei der Bundeswehr habe ich nur meinen Lkw-Führerschein gemacht; eine Ausbildung zum Automechaniker habe ich nie absolviert.',
        evidenceQuote: 'eine Ausbildung zum Automechaniker habe ich nie absolviert',
        explanationDe: 'Falsch: Er machte bei der Bundeswehr keine Ausbildung zum Automechaniker.',
        explanationAr: 'خطأ: لم يتدرب كميكانيكي سيارات في الجيش بل حصل فقط على رخصة قيادة الشاحنات.',
      },
      {
        number: 55,
        statement:
          'Herr Scherer hat bei der Post 15 Jahre in Nachtschicht gearbeitet.',
        solution: true,
        question: 'Waren Sie vor Ihrer Zeit bei den Verkehrsbetrieben schon an ungewöhnliche Arbeitszeiten gewöhnt?',
        answer:
          'Oh ja, ich habe vorher 15 Jahre lang bei der Post in der Nachtschicht Pakete sortiert und gefahren.',
        evidenceQuote: 'habe vorher 15 Jahre lang bei der Post in der Nachtschicht Pakete sortiert und gefahren',
        explanationDe: 'Richtig: Er arbeitete 15 Jahre in Nachtschicht bei der Post.',
        explanationAr: 'صحيح: عمل سابقاً لدى البريد لمدة 15 عاماً في الوردية الليلية.',
      },
    ],
  },

  // =========================================================================
  // 30 beim wettkampf (Key: 46 R, 47 R, 48 F, 49 R, 50 F, 51 R, 52 F, 53 F, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 30,
    tocTitle: 'beim wettkampf',
    subtitleAr: 'بطل ركوب الأمواج السيد دوندر بيك · بطولة جزيرة سيلت',
    guestName: 'Herr Dunderbeck',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Beim Wettkampf auf Sylt gibt es mehr Zuschauer als bei anderen Surf-Wettkämpfen.',
        solution: true,
        question:
          'Herr Dunderbeck, warum ist der Windsurf-Worldcup auf Sylt für Sie der wichtigste Termin des Jahres?',
        answer:
          'Die Stimmung ist einzigartig: Beim Wettkampf auf Sylt strömen weitaus mehr Zuschauer an den Strand als bei jedem anderen Surf-Wettkampf weltweit.',
        evidenceQuote:
          'strömen weitaus mehr Zuschauer an den Strand als bei jedem anderen Surf-Wettkampf weltweit',
        explanationDe: 'Richtig: Auf Sylt gibt es mehr Zuschauer als bei anderen Surf-Wettkämpfen.',
        explanationAr: 'صحيح: يجذب السباق في جزيرة سيلت عدداً من الجماهير أكبر من أي سباق آخر.',
      },
      {
        number: 47,
        statement: 'Die Wind-Bedingungen sind auf Sylt sehr unberechenbar.',
        solution: true,
        question: 'Was macht das Surfen in der Nordsee vor Sylt sportlich so anspruchsvoll?',
        answer:
          'Innerhalb von zehn Minuten kann der Wind komplett drehen oder abflauen – die Windbedingungen auf Sylt sind extrem unberechenbar.',
        evidenceQuote: 'die Windbedingungen auf Sylt sind extrem unberechenbar',
        explanationDe: 'Richtig: Der Wind auf Sylt ist sehr unberechenbar.',
        explanationAr: 'صحيح: ظروف الرياح في جزيرة سيلت متقلبة جداً ويصعب التنبؤ بها.',
      },
      {
        number: 48,
        statement: 'Herr Dunderbeck ist noch immer so fit wie früher.',
        solution: false,
        question: 'Sind Sie körperlich heute noch exakt genauso fit wie mit zwanzig Jahren?',
        answer:
          'Ganz ehrlich, nein: Ich merke das Alter schon, brauche längere Regeneration und bin nicht mehr ganz so fit wie früher.',
        evidenceQuote: 'bin nicht mehr ganz so fit wie früher',
        explanationDe: 'Falsch: Er räumt ein, heute nicht mehr ganz so fit zu sein wie früher.',
        explanationAr: 'خطأ: يعترف بأنه لم يعد يتمتع باللياقة نفسها التي كانت لديه سابقاً.',
      },
      {
        number: 49,
        statement:
          'Im Freestyle hat er schon starke Gegner, die viel jünger sind als er.',
        solution: true,
        question: 'Wie schlagen sich die jungen Talente gegen Sie in der Disziplin Freestyle?',
        answer:
          'Gerade im Freestyle wachsen extrem starke Gegner nach, die zum Teil fünfzehn Jahre jünger sind als ich und unglaubliche Sprünge zeigen.',
        evidenceQuote:
          'Gerade im Freestyle wachsen extrem starke Gegner nach, die zum Teil fünfzehn Jahre jünger sind als ich',
        explanationDe: 'Richtig: Im Freestyle treten deutlich jüngere, starke Konkurrenten gegen ihn an.',
        explanationAr: 'صحيح: يواجه في الأسلوب الحر منافسين أقوياء أصغر منه سناً بكثير.',
      },
      {
        number: 50,
        statement:
          'Beim Slalom muss er auch mit starken Gegnern rechnen.',
        solution: false,
        question: 'Ist die Konkurrenz im Slalom genauso erdrückend stark für Sie?',
        answer:
          'Nein, im Slalom zählt reine Erfahrung und Taktik – dort dominiere ich das Feld klar und habe kaum ernsthafte Gegner zu fürchten.',
        evidenceQuote: 'dort dominiere ich das Feld klar und habe kaum ernsthafte Gegner zu fürchten',
        explanationDe: 'Falsch: Im Slalom fühlt er sich dank seiner Erfahrung überlegen und rechnet kaum mit starken Gegnern.',
        explanationAr: 'خطأ: يسيطر بخبرته على سباقات التعرج (Slalom) ولا يخشى منافسين أقوياء فيها.',
      },
      {
        number: 51,
        statement:
          'Sein Hobby ist, solche Strände zu suchen, wo sich im Windsurfen noch niemand ausprobiert hat.',
        solution: true,
        question: 'Was reizt Sie abseits der offiziellen Wettkämpfe am meisten?',
        answer:
          'Mein größtes Hobby ist es, abgelegene Küsten und Strände aufzuspüren, an denen vor mir noch niemand Windsurfen ausprobiert hat.',
        evidenceQuote:
          'abgelegene Küsten und Strände aufzuspüren, an denen vor mir noch niemand Windsurfen ausprobiert hat',
        explanationDe: 'Richtig: Er sucht leidenschaftlich gern unentdeckte Windsurf-Strände.',
        explanationAr: 'صحيح: هوايته البحث عن شواطئ لم يجرّب أحد ركوب الأمواج فيها من قبل.',
      },
      {
        number: 52,
        statement: 'Er hat ständig Angst vor den Haien.',
        solution: false,
        question: 'Plagt Sie draußen auf dem offenen Ozean nicht ständige Angst vor Haien?',
        answer:
          'Nein, Respekt vor dem Meer habe ich natürlich, aber ständige Angst vor Haien kenne ich nicht – sonst könnte man diesen Sport nicht ausüben.',
        evidenceQuote: 'ständige Angst vor Haien kenne ich nicht',
        explanationDe: 'Falsch: Er hat keine ständige Angst vor Haien.',
        explanationAr: 'خطأ: لا يعاني من خوف دائم من أسماك القرش.',
      },
      {
        number: 53,
        statement:
          'Seine Kinder haben noch ein bisschen Angst vor dem Wasser, obwohl er sie schon aufs Brett gesetzt hatte.',
        solution: false,
        question: 'Sind Ihre Kinder im Wasser noch etwas ängstlich, wenn sie aufs Brett steigen?',
        answer:
          'Kein bisschen! Meine Kinder lieben die Wellen, sind regelrechte Wasserratten und haben überhaupt keine Angst vor dem Wasser.',
        evidenceQuote: 'haben überhaupt keine Angst vor dem Wasser',
        explanationDe: 'Falsch: Seine Kinder haben keine Angst vor dem Wasser.',
        explanationAr: 'خطأ: أطفاله يحبون الماء والأمواج ولا يشعرون بأي خوف منه.',
      },
      {
        number: 54,
        statement:
          'Falls er auf Sylt siegen würde, würde er dies zuerst gerne mit seinen Freunden feiern.',
        solution: false,
        question: 'Wenn Sie am Sonntag auf Sylt gewinnen – geht es dann sofort auf eine große Party mit Ihren Freunden?',
        answer:
          'Nein, im Falle eines Sieges möchte ich zuerst ganz in Ruhe mit meiner Frau und meinen Kindern feiern, bevor irgendwann die Freunde dran sind.',
        evidenceQuote: 'möchte ich zuerst ganz in Ruhe mit meiner Frau und meinen Kindern feiern',
        explanationDe: 'Falsch: Er würde zuerst mit seiner Familie feiern, nicht mit Freunden.',
        explanationAr: 'خطأ: إذا فاز، سيحتفل أولاً بهدوء مع زوجته وأطفاله وليس مع أصدقائه.',
      },
      {
        number: 55,
        statement: 'Er hat zwei Kinder und sie gehen mit ihm auf Reisen.',
        solution: false,
        question: 'Begleiten Ihre beiden Kinder Sie regelmäßig auf Ihren weltweiten Wettkampfreisen?',
        answer:
          'Nein, wegen der Schule bleiben die Kinder meistens zu Hause bei meiner Frau und reisen nur in den Sommerferien manchmal mit.',
        evidenceQuote: 'wegen der Schule bleiben die Kinder meistens zu Hause bei meiner Frau',
        explanationDe: 'Falsch: Die Kinder bleiben wegen der Schule normalerweise zu Hause.',
        explanationAr: 'خطأ: يبقى الأطفال عادةً في المنزل بسبب المدرسة ولا يرافقونه في رحلاته.',
      },
    ],
  },

  // =========================================================================
  // 31 Vanessa (Key: 46 F, 47 R, 48 R, 49 R, 50 F, 51 R, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 31,
    tocTitle: 'Vanessa',
    subtitleAr: 'فانيسا · العمل عن بُعد كرحّالة رقمية (Digital Nomad)',
    guestName: 'Vanessa',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Vanessa versucht, so viele Orte wie möglich zu besuchen.',
        solution: false,
        question:
          'Vanessa, als digitale Nomadin reist du um die Welt – versuchst du dabei, möglichst viele Länder und Städte abzuhaken?',
        answer:
          'Überhaupt nicht: Ich bleibe lieber mehrere Monate an einem einzigen Ort, um Land und Leute wirklich kennenzulernen, statt möglichst viele Orte abzuklappern.',
        evidenceQuote:
          'Ich bleibe lieber mehrere Monate an einem einzigen Ort, um Land und Leute wirklich kennenzulernen, statt möglichst viele Orte abzuklappern',
        explanationDe:
          'Falsch: Sie reist langsam und will nicht möglichst viele Orte besuchen.',
        explanationAr:
          'خطأ: تفضل البقاء عدة أشهر في مكان واحد بدلاً من زيارة أكبر عدد ممكن من الأماكن.',
      },
      {
        number: 47,
        statement:
          'Mit den Arbeitsbedingungen in der Werbeagentur war Vanessa unzufrieden.',
        solution: true,
        question: 'Warum hast du damals deinen festen Job in der Werbeagentur gekündigt?',
        answer:
          'Ständige Überstunden, Großraumbüro und kaum Freiheit – ich war mit den Arbeitsbedingungen in der Werbeagentur zutiefst unzufrieden.',
        evidenceQuote:
          'ich war mit den Arbeitsbedingungen in der Werbeagentur zutiefst unzufrieden',
        explanationDe: 'Richtig: Die Arbeitsbedingungen in der Agentur machten sie unzufrieden.',
        explanationAr: 'صحيح: كانت فانيسا غير راضية إطلاقاً عن ظروف العمل في وكالة الإعلانات.',
      },
      {
        number: 48,
        statement:
          'Wenn Vanessa unter Menschen ist, schadet das manchmal ihrer Konzentration.',
        solution: true,
        question: 'Arbeitest du am liebsten in lebhaften Cafés und Co-Working-Spaces?',
        answer:
          'Gelegentlich ja, aber wenn zu viele Menschen um mich herum reden, leidet meine Konzentration tatsächlich manchmal deutlich darunter.',
        evidenceQuote:
          'wenn zu viele Menschen um mich herum reden, leidet meine Konzentration tatsächlich manchmal deutlich darunter',
        explanationDe: 'Richtig: Unter Menschen verliert sie manchmal ihre Konzentration.',
        explanationAr: 'صحيح: وجودها بين الناس يؤثر أحياناً سلباً على تركيزها.',
      },
      {
        number: 49,
        statement:
          'Die Sicherheit, die eine feste Stelle bietet, bedeutet Vanessa nicht viel.',
        solution: true,
        question: 'Vermisst du nicht das sichere monatliche Gehalt einer Festanstellung?',
        answer:
          'Ehrlich gesagt bedeutet mir die klassische Sicherheit einer festen Stelle nicht besonders viel; meine persönliche Freiheit ist mir tausendmal wichtiger.',
        evidenceQuote:
          'bedeutet mir die klassische Sicherheit einer festen Stelle nicht besonders viel',
        explanationDe: 'Richtig: Die Sicherheit einer Festanstellung hat für sie keine große Bedeutung.',
        explanationAr: 'صحيح: لا تعني لها الأمان الوظيفي للوظيفة الثابتة الكثير مقارنة بحريتها.',
      },
      {
        number: 50,
        statement:
          'Vanessa ist sich sicher, dass sie nie mehr als Angestellte arbeiten möchte.',
        solution: false,
        question: 'Schließt du es für alle Zukunft aus, jemals wieder eine Festanstellung anzunehmen?',
        answer:
          'Sag niemals nie: Wenn irgendwann ein spannendes, flexibles Jobangebot kommt, könnte ich mir durchaus vorstellen, auch wieder als Angestellte zu arbeiten.',
        evidenceQuote:
          'könnte ich mir durchaus vorstellen, auch wieder als Angestellte zu arbeiten',
        explanationDe: 'Falsch: Sie schließt eine spätere Festanstellung nicht grundsätzlich aus.',
        explanationAr: 'خطأ: لا تستبعد العودة للعمل كموظفة مستقبلاً إذا توفرت فرصة مرنة مناسبة.',
      },
      {
        number: 51,
        statement:
          'Dass sie immer wieder neue Auftraggeber suchen muss, hat für Vanessa auch Vorteile.',
        solution: true,
        question: 'Nervt es dich nicht, als Freiberuflerin ständig neue Kunden akquirieren zu müssen?',
        answer:
          'Klar kostet das Energie, aber es hat für mich auch große Vorteile: Ich bleibe kreativ, lerne ständig neue Branchen kennen und kann Projekte ablehnen, die nicht passen.',
        evidenceQuote:
          'es hat für mich auch große Vorteile: Ich bleibe kreativ, lerne ständig neue Branchen kennen',
        explanationDe: 'Richtig: Die ständige Suche nach neuen Auftraggebern bringt für sie auch Vorteile.',
        explanationAr: 'صحيح: ترى مزايا إيجابية في البحث المستمر عن عملاء جدد مثل التنوع والإبداع.',
      },
      {
        number: 52,
        statement:
          'Vanessas Eltern würden auch gerne öfter verreisen.',
        solution: false,
        question: 'Beneiden dich deine Eltern und träumen selbst davon, viel öfter auf Reisen zu gehen?',
        answer:
          'Gar nicht: Meine Eltern lieben ihren eigenen Garten und ihre feste Routine – die wollen gar nicht öfter verreisen.',
        evidenceQuote: 'die wollen gar nicht öfter verreisen',
        explanationDe: 'Falsch: Ihre Eltern bleiben lieber zu Hause und wollen nicht öfter verreisen.',
        explanationAr: 'خطأ: والداها يفضلان الاستقرار في المنزل ولا يرغبان في السفر أكثر.',
      },
      {
        number: 53,
        statement:
          'Es fiel Vanessa leicht, sich von persönlichen Gegenständen zu trennen.',
        solution: true,
        question: 'War es schmerzhaft, deine Wohnung aufzulösen und fast deinen ganzen Besitz wegzugeben?',
        answer:
          'Überraschenderweise überhaupt nicht: Es fiel mir unglaublich leicht, mich von meinen Möbeln und persönlichen Gegenständen zu trennen – ich fühlte mich richtig befreit.',
        evidenceQuote:
          'Es fiel mir unglaublich leicht, mich von meinen Möbeln und persönlichen Gegenständen zu trennen',
        explanationDe: 'Richtig: Das Loslassen ihrer persönlichen Sachen fiel ihr leicht.',
        explanationAr: 'صحيح: كان من السهل عليها التخلي عن ممتلكاتها وأغراضها الشخصية.',
      },
      {
        number: 54,
        statement:
          'Vanessa glaubt, dass man in Zukunft in mehr Berufen ortsunabhängig arbeiten kann.',
        solution: false,
        question: 'Rechnest du damit, dass künftig immer mehr Berufe komplett ortsunabhängig werden?',
        answer:
          'Da bin ich eher skeptisch: Die meisten Tätigkeiten im Handwerk, in der Pflege oder im Handel bleiben an einen festen Ort gebunden, sodass der Anteil kaum stark steigen wird.',
        evidenceQuote:
          'Die meisten Tätigkeiten im Handwerk, in der Pflege oder im Handel bleiben an einen festen Ort gebunden, sodass der Anteil kaum stark steigen wird',
        explanationDe: 'Falsch: Sie bezweifelt, dass deutlich mehr Berufe künftig ortsunabhängig werden.',
        explanationAr: 'خطأ: تشك فانيسا في زيادة عدد المهن المستقلة عن المكان بشكل كبير مستقبلاً.',
      },
      {
        number: 55,
        statement:
          'Auch wer ortsunabhängig arbeitet, sollte nicht zu oft den Ort wechseln.',
        solution: true,
        question: 'Was rätst du Einsteigern, die genau wie du von unterwegs arbeiten wollen?',
        answer:
          'Mein wichtigster Rat: Auch wenn man ortsunabhängig arbeitet, sollte man nicht ständig die Koffer packen und den Ort zu oft wechseln, sonst leidet die Produktivität.',
        evidenceQuote:
          'sollte man nicht ständig die Koffer packen und den Ort zu oft wechseln',
        explanationDe: 'Richtig: Sie rät davon ab, den Aufenthaltsort zu häufig zu wechseln.',
        explanationAr: 'صحيح: تنصح من يعمل عن بُعد بعدم تغيير مكان إقامته بكثرة.',
      },
    ],
  },

  // =========================================================================
  // 32 Zu Beginn (Key: 46 R, 47 R, 48 R, 49 R, 50 F, 51 R, 52 F, 53 R, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 32,
    tocTitle: 'Zu Beginn',
    subtitleAr: 'الطاهي أوله · الطبخ للفرق الموسيقية في الجولات الفنية',
    guestName: 'Ole',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Zu Beginn der Sendung hatte der Reporter ein exklusives Frühstücksrezept erwartet.',
        solution: true,
        question:
          'Ole, ganz ehrlich: Zu Beginn unserer Sendung hatte ich eigentlich gehofft, du verrätst uns ein exklusives Gourmet-Frühstücksrezept – stattdessen reden wir über Rockbands!',
        answer:
          'Haha, tut mir leid, wenn du auf ein schickes Frühstücksrezept gewartet hast – bei mir geht es eher handfest um Touren und Bühnenküche.',
        evidenceQuote:
          'wenn du auf ein schickes Frühstücksrezept gewartet hast',
        explanationDe:
          'Richtig: Der Reporter hatte anfangs ein exklusives Frühstücksrezept erwartet.',
        explanationAr:
          'صحيح: كان المذيع يتوقع في بداية الحلقة وصفة إفطار فاخرة وحصرية.',
      },
      {
        number: 47,
        statement: 'Ole hat sich vor 17 Jahren selbstständig gemacht.',
        solution: true,
        question: 'Wie lange bist du schon als dein eigener Chef im Tour-Catering unterwegs?',
        answer:
          'Genau vor 17 Jahren habe ich den Schritt gewagt und mich mit meinem mobilen Catering selbstständig gemacht.',
        evidenceQuote:
          'Genau vor 17 Jahren habe ich den Schritt gewagt und mich mit meinem mobilen Catering selbstständig gemacht',
        explanationDe: 'Richtig: Ole machte sich vor 17 Jahren selbstständig.',
        explanationAr: 'صحيح: بدأ أوله عمله المستقل منذ 17 عاماً بالضبط.',
      },
      {
        number: 48,
        statement: 'Davor hatte er eine Lehre als Koch absolviert.',
        solution: true,
        question: 'Bist du Quereinsteiger oder hast du das Handwerk klassisch gelernt?',
        answer:
          'Ich habe das ganz klassisch von der Pike auf gelernt und vor meiner Selbstständigkeit eine reguläre Lehre als Koch absolviert.',
        evidenceQuote:
          'vor meiner Selbstständigkeit eine reguläre Lehre als Koch absolviert',
        explanationDe: 'Richtig: Vorher absolvierte er eine Ausbildung als Koch.',
        explanationAr: 'صحيح: أنهى تدريباً مهنياً رسمياً كطاهٍ قبل عمله المستقل.',
      },
      {
        number: 49,
        statement: 'Er bevorzugt Gerichte ohne Fleisch.',
        solution: true,
        question: 'Was kommt bei dir persönlich am liebsten auf den Teller?',
        answer:
          'Ich koche zwar für jeden Geschmack, aber persönlich bevorzuge ich eindeutig vegetarische Gerichte ganz ohne Fleisch.',
        evidenceQuote: 'persönlich bevorzuge ich eindeutig vegetarische Gerichte ganz ohne Fleisch',
        explanationDe: 'Richtig: Er zieht fleischlose Gerichte vor.',
        explanationAr: 'صحيح: يفضّل شخصياً الأطباق النباتية الخالية من اللحم.',
      },
      {
        number: 50,
        statement: 'Ole sieht wie ein Punker aus.',
        solution: false,
        question: 'Unsere Hörer stellen sich bei Rock-Catering vielleicht bunte Irokesenhaare vor – siehst du aus wie ein Punker?',
        answer:
          'Überhaupt nicht! Ich trage ein schlichtes Hemd, Brille und ganz normale kurze Haare – wie ein Punker sehe ich wirklich kein bisschen aus.',
        evidenceQuote: 'wie ein Punker sehe ich wirklich kein bisschen aus',
        explanationDe: 'Falsch: Ole sieht ganz normal aus und nicht wie ein Punker.',
        explanationAr: 'خطأ: مظهره عادي تماماً ولا يشبه «البانك» بأي شكل.',
      },
      {
        number: 51,
        statement: 'Er kocht für Musiker, die auf Tournee sind.',
        solution: true,
        question: 'Wer sind deine typischen Auftraggeber das ganze Jahr über?',
        answer:
          'Ich reise im Tourbus mit und koche backstage täglich frisch für bekannte Musiker und ihre Crews, während sie auf Tournee sind.',
        evidenceQuote: 'koche backstage täglich frisch für bekannte Musiker und ihre Crews, während sie auf Tournee sind',
        explanationDe: 'Richtig: Er bekocht Musiker während ihrer Konzerttourneen.',
        explanationAr: 'صحيح: يطبخ يومياً للموسيقيين وفرقهم أثناء جولاتهم الفنية.',
      },
      {
        number: 52,
        statement: 'Zuletzt hat er für die Band „Die Prinzen“ gekocht.',
        solution: false,
        question: 'War dein allerletzter Einsatz die Tournee der Band „Die Prinzen“?',
        answer:
          'Mit „Die Prinzen“ war ich zwar vor Jahren mal unterwegs, aber zuletzt habe ich drei Wochen lang für eine junge Hamburger Indie-Band gekocht.',
        evidenceQuote: 'zuletzt habe ich drei Wochen lang für eine junge Hamburger Indie-Band gekocht',
        explanationDe: 'Falsch: Zuletzt kochte er für eine Hamburger Indie-Band, nicht für „Die Prinzen“.',
        explanationAr: 'خطأ: آخر عمل له كان لفرقة مستقلة من هامبورغ وليس لفرقة Die Prinzen.',
      },
      {
        number: 53,
        statement:
          'Ole nimmt eine komplette Kücheneinrichtung mit auf Tournee.',
        solution: true,
        question: 'Nutzt du einfach die Küchen in den jeweiligen Konzerthallen?',
        answer:
          'Nein, viele Hallen haben gar keine gute Küche, deshalb laden wir eine komplette mobile Kücheneinrichtung samt Herd, Öfen und Töpfen in den Truck und nehmen alles mit.',
        evidenceQuote:
          'laden wir eine komplette mobile Kücheneinrichtung samt Herd, Öfen und Töpfen in den Truck und nehmen alles mit',
        explanationDe: 'Richtig: Er bringt seine gesamte mobile Kücheneinrichtung mit auf Tour.',
        explanationAr: 'صحيح: يصطحب معه تجهيزات مطبخ متنقل كاملة في كل جولة.',
      },
      {
        number: 54,
        statement:
          'Er macht sich über den Sender lustig, weil der Reporter bei englischen Wörtern nachfragt.',
        solution: true,
        question: 'Warte mal, du hast gerade „Backstage-Rider“ gesagt – übersetz das unseren Hörern bitte kurz ins Deutsche.',
        answer:
          'Haha, typisch euer braver Sender – kaum fällt ein harmloses englisches Wort aus dem Tour-Alltag, schon musst du sofort streng nachfragen und übersetzen lassen!',
        evidenceQuote:
          'typisch euer braver Sender – kaum fällt ein harmloses englisches Wort aus dem Tour-Alltag, schon musst du sofort streng nachfragen',
        explanationDe: 'Richtig: Ole zieht den Sender humorvoll wegen der Nachfragen bei englischen Begriffen auf.',
        explanationAr: 'صحيح: يمازح الإذاعة ويسخر بلطف من استفسار المذيع الدائم عن الكلمات الإنجليزية.',
      },
      {
        number: 55,
        statement:
          'Die Musiker müssen immer essen, was auf den Tisch kommt.',
        solution: false,
        question: 'Müssen die Stars bei dir streng ohne Extrawünsche essen, was gerade im Topf ist?',
        answer:
          'Nein, natürlich berücksichtigen wir Allergien, vegane Wünsche und persönliche Vorlieben – niemand muss einfach schlucken, was auf den Tisch kommt.',
        evidenceQuote:
          'berücksichtigen wir Allergien, vegane Wünsche und persönliche Vorlieben – niemand muss einfach schlucken, was auf den Tisch kommt',
        explanationDe: 'Falsch: Individuelle Essenswünsche der Musiker werden berücksichtigt.',
        explanationAr: 'خطأ: يراعي تفضيلات وحساسيات الموسيقيين ولا يفرض عليهم وجبة واحدة.',
      },
    ],
  },

  // =========================================================================
  // 33 Die TU Dresden (Key: 46 F, 47 F, 48 R, 49 F, 50 R, 51 F, 52 R, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 33,
    tocTitle: 'Die TU Dresden',
    subtitleAr: 'الطالب ينس · الدراسة والحياة الطلابية في جامعة دريسدن التقنية',
    guestName: 'Jens',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'Die TU Dresden ist eine kleine Universität.',
        solution: false,
        question: 'Jens, du studierst an der TU Dresden – ist das eher eine kleine, familiäre Hochschule?',
        answer:
          'Keineswegs: Mit über dreißigtausend Studierenden gehört die TU Dresden zu den größten Universitäten in ganz Deutschland.',
        evidenceQuote:
          'Mit über dreißigtausend Studierenden gehört die TU Dresden zu den größten Universitäten in ganz Deutschland',
        explanationDe: 'Falsch: Die TU Dresden ist eine sehr große Universität.',
        explanationAr: 'خطأ: تعد جامعة دريسدن التقنية من أكبر الجامعات في ألمانيا وليست صغيرة.',
      },
      {
        number: 47,
        statement:
          'An der TU Dresden kann man nur technische Fächer studieren.',
        solution: false,
        question: 'Bedeutet „Technische Universität“, dass dort ausschließlich Ingenieurwissenschaften gelehrt werden?',
        answer:
          'Nein, überhaupt nicht: Als Volluniversität bietet die TU Dresden neben Technik auch Medizin, Sprachwissenschaften, Psychologie und Lehramt an.',
        evidenceQuote:
          'bietet die TU Dresden neben Technik auch Medizin, Sprachwissenschaften, Psychologie und Lehramt an',
        explanationDe: 'Falsch: Es gibt dort auch viele nicht-technische Fächer wie Medizin oder Sprachen.',
        explanationAr: 'خطأ: لا تقتصر الدراسة على التخصصات التقنية بل تشمل الطب واللغات وعلم النفس وغيرها.',
      },
      {
        number: 48,
        statement: 'Ältere Studierende kümmern sich um neue Studierende.',
        solution: true,
        question: 'Finden sich Erstsemester auf dem riesigen Campus allein zurecht?',
        answer:
          'Sie werden toll aufgefangen: In der Einführungswoche kümmern sich ältere Studierende als Tutoren gezielt um alle neuen Studierenden.',
        evidenceQuote:
          'kümmern sich ältere Studierende als Tutoren gezielt um alle neuen Studierenden',
        explanationDe: 'Richtig: Ältere Studierende betreuen die Erstsemester.',
        explanationAr: 'صحيح: يتولى الطلاب الأكبر سناً رعاية وإرشاد الطلاب الجدد.',
      },
      {
        number: 49,
        statement:
          'Man erreicht die Neustadt nicht mit öffentlichen Verkehrsmitteln.',
        solution: false,
        question: 'Kommt man abends vom Campus ohne Auto überhaupt in das Kneipenviertel Neustadt?',
        answer:
          'Aber klar! Mehrere Straßenbahn- und Buslinien fahren rund um die Uhr direkt in die Neustadt – man erreicht sie bestens mit öffentlichen Verkehrsmitteln.',
        evidenceQuote:
          'man erreicht sie bestens mit öffentlichen Verkehrsmitteln',
        explanationDe: 'Falsch: Die Neustadt ist sehr gut mit Bus und Straßenbahn erreichbar.',
        explanationAr: 'خطأ: يمكن الوصول إلى حي Neustadt بسهولة تامة عبر الترام والحافلات.',
      },
      {
        number: 50,
        statement:
          'Jens ist nicht sicher, ob er nach dem Studium einen interessanten Job bekommt.',
        solution: true,
        question: 'Blickst du schon völlig entspannt auf deinen Berufseinstieg nach dem Abschluss?',
        answer:
          'Ganz ehrlich bin ich mir noch gar nicht sicher, ob ich nach dem Studium wirklich sofort einen spannenden und interessanten Job finde.',
        evidenceQuote:
          'bin ich mir noch gar nicht sicher, ob ich nach dem Studium wirklich sofort einen spannenden und interessanten Job finde',
        explanationDe: 'Richtig: Jens ist sich bezüglich eines interessanten Jobs nach dem Studium unsicher.',
        explanationAr: 'صحيح: ليس ينس متأكداً بعد من حصوله على وظيفة ممتعة بعد التخرج.',
      },
      {
        number: 51,
        statement:
          'Studienanfänger können noch zwischen Bachelor und Diplom wählen.',
        solution: false,
        question: 'Können neue Studierende heute in jedem Fach noch frei zwischen Bachelor und Diplom wählen?',
        answer:
          'In meinem Fachbereich geht das längst nicht mehr – dort sind fast alle Studiengänge komplett umgestellt, sodass Studienanfänger nicht mehr frei wählen können.',
        evidenceQuote: 'sodass Studienanfänger nicht mehr frei wählen können',
        explanationDe: 'Falsch: Studienanfänger können nicht mehr zwischen Bachelor und Diplom wählen.',
        explanationAr: 'خطأ: لم يعد بإمكان الطلاب الجدد الاختيار بحرية بين البكالوريوس والدبلوم.',
      },
      {
        number: 52,
        statement:
          'Mit dem Semesterticket dürfen Studierende öffentliche Verkehrsmittel in Dresden nutzen.',
        solution: true,
        question: 'Sind die Fahrten mit Bus und Bahn in der Stadt für Studierende teuer?',
        answer:
          'Nein, im Semesterbeitrag ist das Semesterticket enthalten, mit dem man alle öffentlichen Verkehrsmittel in Dresden frei nutzen darf.',
        evidenceQuote:
          'mit dem man alle öffentlichen Verkehrsmittel in Dresden frei nutzen darf',
        explanationDe: 'Richtig: Das Semesterticket gilt für den öffentlichen Nahverkehr in Dresden.',
        explanationAr: 'صحيح: تتيح التذكرة الفصلية للطلاب استخدام جميع وسائل النقل العام في دريسدن.',
      },
      {
        number: 53,
        statement:
          'Für Studienanfänger gibt es die Möglichkeit, bestimmte Grundkenntnisse aufzufrischen.',
        solution: true,
        question: 'Was macht man, wenn man vor Beginn Angst vor Lücken in Mathe oder Physik hat?',
        answer:
          'Vor Vorlesungsbeginn bietet die Uni kostenlose Brückenkurse an, in denen Studienanfänger wichtige Grundkenntnisse gezielt auffrischen können.',
        evidenceQuote:
          'in denen Studienanfänger wichtige Grundkenntnisse gezielt auffrischen können',
        explanationDe: 'Richtig: Brückenkurse ermöglichen es Anfängern, Grundkenntnisse aufzufrischen.',
        explanationAr: 'صحيح: توفر الجامعة دورات تمهيدية لتجديد المعارف الأساسية للطلاب الجدد.',
      },
      {
        number: 54,
        statement: 'Im Studium gibt es keine Gruppenarbeit.',
        solution: false,
        question: 'Sitzt man bei euch das ganze Semester allein über seinen Büchern?',
        answer:
          'Im Gegenteil: Fast jede Woche stehen Projektseminare und Laborübungen an, bei denen intensive Gruppenarbeit Pflicht ist.',
        evidenceQuote: 'bei denen intensive Gruppenarbeit Pflicht ist',
        explanationDe: 'Falsch: Gruppenarbeit ist ein fester Bestandteil des Studiums.',
        explanationAr: 'خطأ: العمل الجماعي جزء أساسي وإلزامي في الدراسة الجامعية.',
      },
      {
        number: 55,
        statement:
          'An der TU Dresden kann man auch außergewöhnliche Sportarten treiben.',
        solution: true,
        question: 'Wie vielfältig ist der Hochschulsport an der TU Dresden?',
        answer:
          'Riesig! Neben Fußball und Schwimmen kann man dort auch sehr außergewöhnliche Sportarten wie Fechten, Fallschirmspringen oder Unterwasser-Rugby ausprobieren.',
        evidenceQuote:
          'kann man dort auch sehr außergewöhnliche Sportarten wie Fechten, Fallschirmspringen oder Unterwasser-Rugby ausprobieren',
        explanationDe: 'Richtig: Das Hochschulsportprogramm umfasst auch ungewöhnliche Sportarten.',
        explanationAr: 'صحيح: يمكن ممارسة رياضات غير تقليدية ومميزة ضمن الرياضة الجامعية.',
      },
    ],
  },

  // =========================================================================
  // 34 Lisa Eisenberg 2 (Key: 46 R, 47 F, 48 F, 49 F, 50 R, 51 F, 52 R, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 34,
    tocTitle: 'Lisa Eisenberg 2',
    subtitleAr: 'ليزا آيزنبرغ 2 · النسخة البديلة لمشروع شاحنة الطعام',
    guestName: 'Lisa Eisenberg',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Lisa Eisenberg war aus beruflichen Gründen in den USA.',
        solution: true,
        question:
          'Frau Eisenberg, Sie haben einige Monate in den USA verbracht – war das eine Dienstreise?',
        answer:
          'Ja, genau: Mein damaliges Unternehmen schickte mich aus beruflichen Gründen für ein Projekt an unsere Niederlassung in den USA.',
        evidenceQuote:
          'schickte mich aus beruflichen Gründen für ein Projekt an unsere Niederlassung in den USA',
        explanationDe: 'Richtig: In dieser zweiten Version war sie beruflich in den USA.',
        explanationAr: 'صحيح: في هذه النسخة سافرت ليزا إلى الولايات المتحدة لأسباب مهنية.',
      },
      {
        number: 47,
        statement:
          'Während einer Reise entschied sich Lisa Eisenberg für einen beruflichen Neuanfang.',
        solution: false,
        question: 'Haben Sie den Entschluss zum Jobwechsel schon direkt unterwegs auf der Reise gefasst?',
        answer:
          'Nein, die Idee kam erst viel später nach meiner Rückkehr, als ich wieder monatelang in Deutschland im Büro saß.',
        evidenceQuote:
          'die Idee kam erst viel später nach meiner Rückkehr, als ich wieder monatelang in Deutschland im Büro saß',
        explanationDe: 'Falsch: Die Entscheidung fiel erst lange nach ihrer Rückkehr in Deutschland.',
        explanationAr: 'خطأ: اتخذت قرار التغيير المهني بعد عودتها إلى ألمانيا بفترة طويلة وليس أثناء الرحلة.',
      },
      {
        number: 48,
        statement:
          'Lisa Eisenbergs Geschäftsidee stieß in ihrem Bekanntenkreis auf Skepsis.',
        solution: false,
        question: 'Haben Ihre Freunde und Bekannten skeptisch abgewunken?',
        answer:
          'Im Gegenteil: Mein gesamter Bekanntenkreis war sofort begeistert und hat mich tatkräftig ermutigt.',
        evidenceQuote: 'Mein gesamter Bekanntenkreis war sofort begeistert und hat mich tatkräftig ermutigt',
        explanationDe: 'Falsch: Ihr Bekanntenkreis war begeistert statt skeptisch.',
        explanationAr: 'خطأ: أبدى معارفها حماساً وتشجيعاً كبيراً ولم يكونوا متشككين.',
      },
      {
        number: 49,
        statement:
          'Lisa Eisenberg hat sich auf regionale Speisen spezialisiert.',
        solution: false,
        question: 'Bieten Sie in Ihrem Wagen vor allem traditionelle deutsche Regionalküche an?',
        answer:
          'Nein, wir kochen bewusst internationale Streetfood-Spezialitäten aus Asien und Lateinamerika statt klassischer regionaler Speisen.',
        evidenceQuote:
          'kochen bewusst internationale Streetfood-Spezialitäten aus Asien und Lateinamerika statt klassischer regionaler Speisen',
        explanationDe: 'Falsch: Sie bietet internationales Streetfood statt regionaler Küche an.',
        explanationAr: 'خطأ: تتخصص في أطعمة الشارع العالمية وليس في الأطباق الإقليمية.',
      },
      {
        number: 50,
        statement:
          'In der Mittagszeit erzielt Lisa Eisenberg den Großteil ihres Umsatzes.',
        solution: true,
        question: 'Wann ist vor Ihrer Ausgabetheke am meisten los?',
        answer:
          'Ganz klar zwischen zwölf und vierzehn Uhr: In der Mittagszeit erzielen wir den mit Abstand größten Teil unseres Umsatzes.',
        evidenceQuote:
          'In der Mittagszeit erzielen wir den mit Abstand größten Teil unseres Umsatzes',
        explanationDe: 'Richtig: Der Großteil des Umsatzes entsteht in der Mittagszeit.',
        explanationAr: 'صحيح: تحقق الجزء الأكبر من المبيعات خلال وقت الغداء.',
      },
      {
        number: 51,
        statement:
          'Lisa Eisenberg muss nicht mehr aktiv nach Kunden suchen.',
        solution: false,
        question: 'Kommen inzwischen alle Kunden ganz von selbst ohne Werbung?',
        answer:
          'Leider nicht: Die Konkurrenz wächst stetig, deshalb muss ich nach wie vor aktiv Werbung machen und neue Firmenkunden ansprechen.',
        evidenceQuote:
          'muss ich nach wie vor aktiv Werbung machen und neue Firmenkunden ansprechen',
        explanationDe: 'Falsch: Sie muss weiterhin aktiv neue Kunden werben.',
        explanationAr: 'خطأ: ما زالت مضطرة للبحث النشط عن زبائن جدد والتسويق لمشروعها.',
      },
      {
        number: 52,
        statement:
          'Lisa Eisenberg bietet für Firmen täglich auch abends Gerichte an.',
        solution: true,
        question: 'Beliefern Sie Unternehmen auch am späten Nachmittag und Abend?',
        answer:
          'Ja, auf Wunsch vieler Schichtbetriebe bieten wir für Firmen inzwischen täglich auch abends frische warme Gerichte an.',
        evidenceQuote:
          'bieten wir für Firmen inzwischen täglich auch abends frische warme Gerichte an',
        explanationDe: 'Richtig: Firmen erhalten täglich auch abends Gerichte.',
        explanationAr: 'صحيح: تقدم وجبات مسائية يومياً للشركات أيضاً.',
      },
      {
        number: 53,
        statement:
          'Es war für Lisa Eisenberg leicht, ein geeignetes Fahrzeug zu finden.',
        solution: false,
        question: 'Haben Sie schnell einen passenden Verkaufswagen gefunden?',
        answer:
          'Nein, das war eine echte Geduldsprobe: Ich habe fast ein ganzes Jahr gesucht, bis ich endlich ein geeignetes Fahrzeug fand.',
        evidenceQuote:
          'habe fast ein ganzes Jahr gesucht, bis ich endlich ein geeignetes Fahrzeug fand',
        explanationDe: 'Falsch: Die Fahrzeugsuche war sehr langwierig und schwierig.',
        explanationAr: 'خطأ: استغرق العثور على عربة مناسبة قرابة عام كامل ولم يكن سهلاً.',
      },
      {
        number: 54,
        statement:
          'Lisa Eisenberg hat als Studentin nebenbei in der Gastronomie gearbeitet.',
        solution: true,
        question: 'Hatten Sie schon während Ihrer Studienzeit Erfahrung im Umgang mit Gästen gesammelt?',
        answer:
          'Ja, ich habe mein gesamtes Studium damit finanziert, nebenbei in verschiedenen Cafés und Restaurants in der Gastronomie zu arbeiten.',
        evidenceQuote:
          'nebenbei in verschiedenen Cafés und Restaurants in der Gastronomie zu arbeiten',
        explanationDe: 'Richtig: Während des Studiums jobbte sie in der Gastronomie.',
        explanationAr: 'صحيح: عملت في قطاع المطاعم والمقاهي أثناء دراستها الجامعية.',
      },
      {
        number: 55,
        statement:
          'In den nächsten Monaten wird Lisa Eisenberg einen zweiten Wagen kaufen.',
        solution: true,
        question: 'Steht bei Ihnen bald der nächste große Wachstumsschritt an?',
        answer:
          'Ja, der Kaufvertrag ist fast unterschriftsreif: In den nächsten Monaten werden wir tatsächlich einen zweiten Wagen anschaffen.',
        evidenceQuote:
          'In den nächsten Monaten werden wir tatsächlich einen zweiten Wagen anschaffen',
        explanationDe: 'Richtig: Der Kauf eines zweiten Wagens steht unmittelbar bevor.',
        explanationAr: 'صحيح: ستشتري عربة ثانية في الأشهر القليلة القادمة.',
      },
    ],
  },

  // =========================================================================
  // 35 Franz Schumacher (Key: 46 R, 47 R, 48 F, 49 R, 50 F, 51 R, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 35,
    tocTitle: 'Franz Schumacher',
    subtitleAr: 'فرانتس شوماخر · بائع خضار وفواكه في سوق لانداو الأسبوعي',
    guestName: 'Franz Schumacher',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Franz Schumacher handelt nicht nur mit Produkten aus eigenem Anbau.',
        solution: true,
        question:
          'Herr Schumacher, stammt eigentlich das gesamte bunte Sortiment an Ihrem Marktstand von Ihren eigenen Feldern?',
        answer:
          'Nein, längst nicht alles: Ich verkaufe zwar eigenes Gemüse, handle aber auch mit Zitrusfrüchten und Spezialitäten, die nicht aus eigenem Anbau stammen.',
        evidenceQuote:
          'handle aber auch mit Zitrusfrüchten und Spezialitäten, die nicht aus eigenem Anbau stammen',
        explanationDe: 'Richtig: Er verkauft nicht ausschließlich eigene Erzeugnisse.',
        explanationAr: 'صحيح: لا يقتصر بيعه على محاصيله الخاصة بل يبيع منتجات أخرى أيضاً.',
      },
      {
        number: 47,
        statement:
          'Herr Schumacher lässt sich auch von anderen Bauern Produkte liefern.',
        solution: true,
        question: 'Arbeiten Sie dafür mit anderen Landwirten aus der Pfalz zusammen?',
        answer:
          'Ja, jede Woche lassen wir uns Äpfel, Spargel und Beeren direkt von befreundeten Bauern aus der Region anliefern.',
        evidenceQuote:
          'lassen wir uns Äpfel, Spargel und Beeren direkt von befreundeten Bauern aus der Region anliefern',
        explanationDe: 'Richtig: Andere Bauern beliefern ihn zusätzlich mit Produkten.',
        explanationAr: 'صحيح: يتلقى توريدات من مزارعين آخرين في المنطقة أيضاً.',
      },
      {
        number: 48,
        statement: 'Auf dem Markt sind schon viele Besucher unterwegs.',
        solution: false,
        question:
          'Es ist jetzt sechs Uhr morgens – drängeln sich vor Ihrem Stand schon die ersten Scharen von Besuchern?',
        answer:
          'Noch ist es hier auf dem Platz fast menschenleer; die meisten Besucher kommen erst ab halb neun vorbei.',
        evidenceQuote: 'Noch ist es hier auf dem Platz fast menschenleer',
        explanationDe: 'Falsch: Zum Zeitpunkt des Interviews ist der Markt noch fast leer.',
        explanationAr: 'خطأ: السوق شبه فارغ وقت المقابلة في الصباح الباكر.',
      },
      {
        number: 49,
        statement:
          'Die große Mehrheit der Kunden von Herrn Schumacher sind Stammkunden.',
        solution: true,
        question: 'Kennen Sie die Gesichter vor Ihrer Waage meistens schon beim Namen?',
        answer:
          'Ja, rund achtzig Prozent meiner Käufer kommen seit Jahren jede Woche – die große Mehrheit sind treue Stammkunden.',
        evidenceQuote: 'die große Mehrheit sind treue Stammkunden',
        explanationDe: 'Richtig: Etwa 80 % seiner Kundschaft sind Stammkunden.',
        explanationAr: 'صحيح: الأغلبية العظمى من زبائنه هم زبائن دائمون منذ سنوات.',
      },
      {
        number: 50,
        statement:
          'Herr Schumacher ist auf die Pfälzer Kartoffeln besonders stolz.',
        solution: false,
        question: 'Sind Ihre Pfälzer Kartoffeln das Produkt, auf das Sie am allermeisten stolz sind?',
        answer:
          'Kartoffeln verkaufen sich gut, aber besonders stolz bin ich eigentlich auf unsere aromatischen sonnengereiften Tomaten, nicht auf die Kartoffeln.',
        evidenceQuote:
          'besonders stolz bin ich eigentlich auf unsere aromatischen sonnengereiften Tomaten, nicht auf die Kartoffeln',
        explanationDe: 'Falsch: Besonders stolz ist er auf seine Tomaten, nicht auf die Kartoffeln.',
        explanationAr: 'خطأ: يفتخر بشكل خاص بالطماطم الناضجة وليس ببطاطا منطقة بفالتس.',
      },
      {
        number: 51,
        statement:
          'Franz Schumacher hat keine hohe Meinung vom „Fachhändlerverein vom Rathausplatz“.',
        solution: true,
        question: 'Unterstützt der „Fachhändlerverein vom Rathausplatz“ die Markthändler gut?',
        answer:
          'Ehrlich gesagt halte ich von diesem Verein gar nichts: Der kassiert nur Beiträge und setzt sich kaum für unsere echten Anliegen ein.',
        evidenceQuote: 'Ehrlich gesagt halte ich von diesem Verein gar nichts',
        explanationDe: 'Richtig: Er äußert sich sehr kritisch über den Verein.',
        explanationAr: 'صحيح: ليس لدى شوماخر رأي إيجابي في هذه الجمعية وينتقد أداءها.',
      },
      {
        number: 52,
        statement:
          'Herr Schumacher kommt morgens sehr früh auf den Markt, um sich einen guten Platz für seinen Stand zu sichern.',
        solution: false,
        question: 'Stehen Sie so früh auf, damit Ihnen niemand Ihren besten Standplatz wegschnappt?',
        answer:
          'Nein, mein Standplatz ist seit Jahren fest von der Stadt zugeteilt – ich komme nur so früh, weil das Ausladen und Dekorieren der Kisten zwei Stunden dauert.',
        evidenceQuote: 'mein Standplatz ist seit Jahren fest von der Stadt zugeteilt',
        explanationDe: 'Falsch: Sein Platz ist fest reserviert; er kommt früh wegen des Aufbaus.',
        explanationAr: 'خطأ: مكانه محجوز وثابت منذ سنوات، ويحضر باكراً فقط لترتيب البضاعة.',
      },
      {
        number: 53,
        statement:
          'Herr Schumacher hat seit über 20 Jahren einen Stand auf dem Landauer Markt.',
        solution: true,
        question: 'Wie lange stehen Sie schon hier auf dem Landauer Wochenmarkt?',
        answer:
          'In diesem Frühjahr feiere ich mein fünfundzwanzigstes Jubiläum – ich habe also schon seit deutlich über 20 Jahren meinen Stand auf dem Landauer Markt.',
        evidenceQuote: 'seit deutlich über 20 Jahren meinen Stand auf dem Landauer Markt',
        explanationDe: 'Richtig: Er steht seit 25 Jahren (also über 20 Jahre) auf dem Landauer Markt.',
        explanationAr: 'صحيح: يمتلك كشكاً في سوق لانداو منذ 25 عاماً أي أكثر من 20 عاماً.',
      },
      {
        number: 54,
        statement:
          'Herr Schumacher trägt eine Mütze, um sich vor Kälte zu schützen.',
        solution: false,
        question: 'Tragen Sie Ihre berühmte Schiebermütze heute wegen der morgendlichen Kälte?',
        answer:
          'Ach nein, mir ist gar nicht kalt – die Mütze trage ich aus reiner Gewohnheit das ganze Jahr über als mein Erkennungszeichen, selbst im Hochsommer.',
        evidenceQuote:
          'die Mütze trage ich aus reiner Gewohnheit das ganze Jahr über als mein Erkennungszeichen',
        explanationDe: 'Falsch: Er trägt die Mütze aus Gewohnheit als Markenzeichen, nicht gegen Kälte.',
        explanationAr: 'خطأ: يرتدي القبعة بحكم العادة طوال العام كعلامة مميزة له وليس للوقاية من البرد.',
      },
      {
        number: 55,
        statement:
          'Herr Schumacher möchte in Zukunft einen Verkaufsstand in einer Markthalle eröffnen.',
        solution: true,
        question: 'Welche Pläne haben Sie für die nächsten Jahre mit Ihrem Geschäft?',
        answer:
          'Wenn die Stadt die neue überdachte Markthalle baut, möchte ich dort auf jeden Fall künftig einen festen Verkaufsstand eröffnen.',
        evidenceQuote: 'möchte ich dort auf jeden Fall künftig einen festen Verkaufsstand eröffnen',
        explanationDe: 'Richtig: Er plant künftig einen Verkaufsstand in einer Markthalle.',
        explanationAr: 'صحيح: يطمح مستقبلاً إلى افتتاح جناح بيع دائم في قاعة السوق المغطاة.',
      },
    ],
  },

  // =========================================================================
  // 36 Meron Makeba (Key: 46 F, 47 F, 48 F, 49 R, 50 R, 51 F, 52 F, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 36,
    tocTitle: 'Meron Makeba',
    subtitleAr: 'العدّاءة ميرون ماكيبا · ألعاب القوى والاندماج وبطولة العالم',
    guestName: 'Meron Makeba',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Meron Makeba hat schon in Ghana Leichtathletik gemacht.',
        solution: false,
        question:
          'Frau Makeba, haben Sie Ihre Leidenschaft für die Leichtathletik bereits als Kind in Ghana entdeckt?',
        answer:
          'Nein, in Ghana habe ich überhaupt keinen Sport im Verein getrieben; mit der Leichtathletik begann ich erst nach unserem Umzug hier in Deutschland.',
        evidenceQuote:
          'mit der Leichtathletik begann ich erst nach unserem Umzug hier in Deutschland',
        explanationDe: 'Falsch: Sie fing erst in Deutschland mit Leichtathletik an.',
        explanationAr: 'خطأ: لم تمارس ألعاب القوى في غانا بل بدأت بها بعد انتقالها إلى ألمانيا.',
      },
      {
        number: 47,
        statement:
          'Frau Makeba ist mit ihrem Ergebnis bei der WM sehr zufrieden.',
        solution: false,
        question: 'Sind Sie nach dem Finale bei der Weltmeisterschaft restlos glücklich mit Ihrer Platzierung?',
        answer:
          'Ehrlich gesagt nicht: Ich hatte mir eine Medaille erhofft und bin über den knappen fünften Platz doch ziemlich enttäuscht.',
        evidenceQuote: 'bin über den knappen fünften Platz doch ziemlich enttäuscht',
        explanationDe: 'Falsch: Sie ist mit ihrem WM-Ergebnis enttäuscht statt sehr zufrieden.',
        explanationAr: 'خطأ: تشعر بخيبة أمل لحصولها على المركز الخامس وليست راضية جداً عن النتيجة.',
      },
      {
        number: 48,
        statement:
          'Frau Makeba hat im vergangenen Jahr ihre Eltern in Ghana besucht.',
        solution: false,
        question: 'Konnten Sie im letzten Jahr mal wieder zu Ihren Eltern nach Ghana fliegen?',
        answer:
          'Nein, meine Eltern leben schon seit vielen Jahren ebenfalls in Deutschland; in Ghana war ich zuletzt vor fünf Jahren.',
        evidenceQuote: 'meine Eltern leben schon seit vielen Jahren ebenfalls in Deutschland',
        explanationDe: 'Falsch: Ihre Eltern leben in Deutschland und sie war vergangenes Jahr nicht in Ghana.',
        explanationAr: 'خطأ: يعيش والداها في ألمانيا أيضاً ولم تزر غانا العام الماضي.',
      },
      {
        number: 49,
        statement:
          'Das Publikum hat bei der WM die Sportler aller Nationen unterstützt.',
        solution: true,
        question: 'Wie haben Sie die Atmosphäre im Stadion bei der WM erlebt?',
        answer:
          'Fantastisch und unglaublich fair: Das Publikum hat begeistert geklatscht und die Sportler aller Nationen gleichermaßen angefeuert.',
        evidenceQuote:
          'Das Publikum hat begeistert geklatscht und die Sportler aller Nationen gleichermaßen angefeuert',
        explanationDe: 'Richtig: Die Zuschauer unterstützten Athleten aus allen Ländern.',
        explanationAr: 'صحيح: شجع الجمهور الرياضيين من جميع الدول بحماس وعدالة.',
      },
      {
        number: 50,
        statement:
          'Frau Makeba trifft selten andere Sportler aus Ghana.',
        solution: true,
        question: 'Haben Sie bei internationalen Wettkämpfen oft Kontakt zu Athleten aus Ghana?',
        answer:
          'Eigentlich sehr selten, weil Ghana in meiner Disziplin kaum Teilnehmer stellt und unsere Trainingslager an ganz verschiedenen Orten liegen.',
        evidenceQuote: 'Eigentlich sehr selten, weil Ghana in meiner Disziplin kaum Teilnehmer stellt',
        explanationDe: 'Richtig: Sie begegnet nur selten Sportlern aus Ghana.',
        explanationAr: 'صحيح: نادراً ما تلتقي برياضيين آخرين من غانا.',
      },
      {
        number: 51,
        statement:
          'Für Frau Makeba ist Ghana noch immer ihre Heimat.',
        solution: false,
        question: 'Fühlt sich Ghana für Sie bis heute als Ihre eigentliche Heimat an?',
        answer:
          'Nein, ich mag das Land meiner Kindheit, aber meine echte Heimat ist inzwischen eindeutig Deutschland, wo meine Freunde und meine Familie sind.',
        evidenceQuote: 'meine echte Heimat ist inzwischen eindeutig Deutschland',
        explanationDe: 'Falsch: Deutschland ist heute ihre Heimat, nicht mehr Ghana.',
        explanationAr: 'خطأ: تعتبر ألمانيا اليوم وطنها الحقيقي حيث تعيش عائلتها وأصدقاؤها.',
      },
      {
        number: 52,
        statement:
          'Wegen ihres Migrationshintergrundes hatte Frau Makeba keine Schwierigkeiten.',
        solution: false,
        question: 'Blieben Ihnen Vorurteile wegen Ihrer Herkunft im Alltag komplett erspart?',
        answer:
          'Leider nein: Gerade bei der Wohnungssuche oder im Alltag musste ich wegen meines Migrationshintergrundes durchaus unangenehme Schwierigkeiten erleben.',
        evidenceQuote:
          'musste ich wegen meines Migrationshintergrundes durchaus unangenehme Schwierigkeiten erleben',
        explanationDe: 'Falsch: Sie erlebte durchaus Schwierigkeiten wegen ihres Migrationshintergrundes.',
        explanationAr: 'خطأ: واجهت بالفعل صعوبات في حياتها اليومية بسبب أصولها المهاجرة.',
      },
      {
        number: 53,
        statement:
          'Anfangs war Frau Makeba in ihrem Verein die einzige Migrantin.',
        solution: false,
        question: 'Waren Sie bei Ihrem Einstieg im Sportverein damals das einzige Mitglied mit Migrationshintergrund?',
        answer:
          'Nein, unser Verein war schon immer bunt gemischt – als ich anfing, trainierten dort bereits Kinder aus mehr als zehn verschiedenen Ländern.',
        evidenceQuote:
          'als ich anfing, trainierten dort bereits Kinder aus mehr als zehn verschiedenen Ländern',
        explanationDe: 'Falsch: Im Verein gab es von Anfang an viele Mitglieder verschiedener Herkunft.',
        explanationAr: 'خطأ: لم تكن المهاجرة الوحيدة في النادي بل كان يضم أطفالاً من أكثر من عشر دول.',
      },
      {
        number: 54,
        statement:
          'Frau Makeba glaubt nicht, dass man aufgrund der Herkunft in bestimmten Sportarten bevorzugt wird.',
        solution: true,
        question: 'Glauben Sie, dass Sportler bestimmter Herkunft in manchen Disziplinen von vornherein bevorzugt werden?',
        answer:
          'Nein, daran glaube ich nicht: Am Ende entscheidet allein die gestoppte Zeit oder gemessene Weite, nicht die Herkunft.',
        evidenceQuote: 'daran glaube ich nicht: Am Ende entscheidet allein die gestoppte Zeit oder gemessene Weite, nicht die Herkunft',
        explanationDe: 'Richtig: Im Sport zählt ihrer Meinung nach nur Leistung, nicht Herkunft.',
        explanationAr: 'صحيح: لا تعتقد أن الأصل يمنح تفضيلاً في الرياضة، فالنتائج والأداء هما المعيار الوحيد.',
      },
      {
        number: 55,
        statement:
          'Frau Makebas Erfahrungen im privaten Bereich unterscheiden sich stark von denen im Sport.',
        solution: true,
        question: 'Erleben Sie im Privatleben genau denselben respektvollen Umgang wie auf der Laufbahn?',
        answer:
          'Leider gar nicht: Im Sport zählt nur Fairness, während ich im privaten Alltag viel häufiger Vorurteilen begegne – diese Erfahrungen unterscheiden sich stark voneinander.',
        evidenceQuote: 'diese Erfahrungen unterscheiden sich stark voneinander',
        explanationDe: 'Richtig: Private und sportliche Erfahrungen unterscheiden sich deutlich.',
        explanationAr: 'صحيح: تختلف تجاربها في الحياة الخاصة كثيراً عن الأجواء العادلة في الرياضة.',
      },
    ],
  },

  // =========================================================================
  // 37 Frau Kedar Malta (Key: 46 F, 47 R, 48 R, 49 F, 50 F, 51 R, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 37,
    tocTitle: 'Frau Kedar Malta',
    subtitleAr: 'السيدة كيدار في مالطا · العيش واللغة والاندماج في الجزيرة',
    guestName: 'Frau Kedar',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Frau Kedar kommt aus Düsseldorf.',
        solution: false,
        question: 'Frau Kedar, vor Ihrem Umzug ins Mittelmeer haben Sie in Düsseldorf gelebt, stimmt das?',
        answer:
          'Fast in der Nachbarschaft, aber nein: Ich stamme ursprünglich aus Köln, nicht aus Düsseldorf.',
        evidenceQuote: 'Ich stamme ursprünglich aus Köln, nicht aus Düsseldorf',
        explanationDe: 'Falsch: Sie kommt aus Köln, nicht aus Düsseldorf.',
        explanationAr: 'خطأ: تنحدر السيدة كيدار من مدينة كولن وليس من دوسلدورف.',
      },
      {
        number: 47,
        statement: 'Sie lebt jetzt in Malta.',
        solution: true,
        question: 'Und heute haben Sie Ihren festen Wohnsitz dauerhaft auf der Insel Malta?',
        answer:
          'Ja, genau – ich lebe jetzt schon seit einigen Jahren fest auf Malta und fühle mich dort sehr wohl.',
        evidenceQuote: 'ich lebe jetzt schon seit einigen Jahren fest auf Malta',
        explanationDe: 'Richtig: Sie wohnt derzeit in Malta.',
        explanationAr: 'صحيح: تعيش حالياً بشكل دائم في مالطا.',
      },
      {
        number: 48,
        statement: 'Sie ist aktiv und engagiert in Malta.',
        solution: true,
        question: 'Verbringen Sie Ihre Tage dort eher ruhig am Strand oder mischen Sie sich ins Inselleben ein?',
        answer:
          'Am Strand liege ich selten: Ich bin in Kulturvereinen und Nachbarschaftsprojekten sehr aktiv und engagiert auf Malta.',
        evidenceQuote: 'bin in Kulturvereinen und Nachbarschaftsprojekten sehr aktiv und engagiert auf Malta',
        explanationDe: 'Richtig: Sie engagiert sich aktiv vor Ort in Malta.',
        explanationAr: 'صحيح: هي نشطة ومندمجة بقوة في المشاريع الثقافية والمجتمعية في مالطا.',
      },
      {
        number: 49,
        statement: 'Sie möchte nach Vancouver umziehen.',
        solution: false,
        question: 'Stimmt es, dass Sie bald schon wieder die Koffer packen und nach Vancouver ziehen wollen?',
        answer:
          'Nein, Vancouver besuche ich höchstens mal im Urlaub bei Freunden; umziehen möchte ich dorthin auf keinen Fall.',
        evidenceQuote: 'umziehen möchte ich dorthin auf keinen Fall',
        explanationDe: 'Falsch: Sie plant keinen Umzug nach Vancouver.',
        explanationAr: 'خطأ: لا تنوي الانتقال للعيش في فانكوفر بل تزورها للسياحة فقط.',
      },
      {
        number: 50,
        statement:
          'Sie genießt es, das ganze Jahr im Mittelmeer zu baden.',
        solution: false,
        question: 'Springen Sie dank der südlichen Lage wirklich das ganze Jahr über ins Meer?',
        answer:
          'Nein, im Winter ist mir das Wasser deutlich zu frisch – ich bade nur von Mai bis Oktober im Mittelmeer, nicht das ganze Jahr.',
        evidenceQuote: 'ich bade nur von Mai bis Oktober im Mittelmeer, nicht das ganze Jahr',
        explanationDe: 'Falsch: Im Winter badet sie nicht im Meer.',
        explanationAr: 'خطأ: لا تسبح طوال العام بل من مايو إلى أكتوبر فقط لأن الماء بارد شتاءً.',
      },
      {
        number: 51,
        statement:
          'Der Moderator kennt die Temperatur des Mittelmeers im Winter nicht.',
        solution: true,
        question:
          'Ehrlich gesagt habe ich gar keine Ahnung, wie warm oder kalt das Mittelmeer im Winter eigentlich ist – hat es da noch zwanzig Grad?',
        answer:
          'Haha, schön wär’s! Nein, im Januar und Februar sinkt die Wassertemperatur rund um Malta auf etwa fünfzehn Grad ab.',
        evidenceQuote: 'im Januar und Februar sinkt die Wassertemperatur rund um Malta auf etwa fünfzehn Grad ab',
        explanationDe: 'Richtig: Der Moderator sagt selbst, dass er die Wintertemperatur des Mittelmeers nicht kennt.',
        explanationAr: 'صحيح: يعترف المذيع صراحة بأنه لا يعرف درجة حرارة البحر المتوسط في الشتاء.',
      },
      {
        number: 52,
        statement:
          'Der Moderator denkt, in Malta gibt es drei Amtssprachen.',
        solution: true,
        question:
          'Auf Malta sprechen doch alle durcheinander – ich dachte immer, Malta hätte drei offizielle Amtssprachen: Maltesisch, Englisch und Italienisch?',
        answer:
          'Viele vermuten das wegen der Nähe zu Sizilien, aber offiziell hat Malta nur zwei Amtssprachen: Maltesisch und Englisch.',
        evidenceQuote: 'offiziell hat Malta nur zwei Amtssprachen: Maltesisch und Englisch',
        explanationDe: 'Richtig: Der Moderator glaubt irrtümlich, es gebe drei Amtssprachen.',
        explanationAr: 'صحيح: يظن المذيع أن لمالطا ثلاث لغات رسمية، فتصحح له الضيفة أنها لغتان فقط.',
      },
      {
        number: 53,
        statement: 'Die Malteser waren konservativ und zurückhaltend.',
        solution: false,
        question: 'Haben Sie die Einheimischen anfangs als sehr verschlossen, konservativ und zurückhaltend erlebt?',
        answer:
          'Ganz im Gegenteil: Die Malteser begegneten mir unglaublich offen, herzlich und kontaktfreudig – überhaupt nicht zurückhaltend.',
        evidenceQuote: 'begegneten mir unglaublich offen, herzlich und kontaktfreudig – überhaupt nicht zurückhaltend',
        explanationDe: 'Falsch: Sie erlebte die Malteser als offen und herzlich, nicht zurückhaltend.',
        explanationAr: 'خطأ: وجدت المالطيين منفتحين وودودين للغاية وليسوا متحفظين.',
      },
      {
        number: 54,
        statement: 'Sie plante, die maltesische Sprache zu lernen.',
        solution: false,
        question: 'Haben Sie sich von Anfang an fest vorgenommen, fließend Maltesisch zu lernen?',
        answer:
          'Ehrlich gesagt habe ich das nie ernsthaft geplant, weil man auf Malta im Alltag und Beruf überall mühelos mit Englisch weiterkommt.',
        evidenceQuote: 'Ehrlich gesagt habe ich das nie ernsthaft geplant, weil man auf Malta im Alltag und Beruf überall mühelos mit Englisch weiterkommt',
        explanationDe: 'Falsch: Sie plante nicht, Maltesisch zu lernen, da Englisch ausreicht.',
        explanationAr: 'خطأ: لم تخطط لتعلم اللغة المالطية لأن اللغة الإنجليزية كافية في كل مكان.',
      },
      {
        number: 55,
        statement: 'Malteser kommen aus verschiedenen Religionen.',
        solution: true,
        question: 'Lebt auf der Insel heute religiöse Vielfalt im Alltag?',
        answer:
          'Ja, durch Zuwanderung und Geschichte leben auf Malta heute Menschen aus ganz verschiedenen Religionen friedlich nebeneinander.',
        evidenceQuote: 'leben auf Malta heute Menschen aus ganz verschiedenen Religionen friedlich nebeneinander',
        explanationDe: 'Richtig: Auf Malta leben Menschen verschiedener Religionen zusammen.',
        explanationAr: 'صحيح: يعيش في مالطا اليوم سكان من ديانات مختلفة معاً.',
      },
    ],
  },

  // =========================================================================
  // 38 Frau Keder aus Malta (Key: 46 F, 47 R, 48 F, 49 R, 50 R, 51 F, 52 F, 53 R, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 38,
    tocTitle: 'Frau Keder aus Malta',
    subtitleAr: 'السيدة كيدر من مالطا (النسخة الثانية) · الحياة في الجزيرة',
    guestName: 'Frau Keder',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Frau Keder kommt aus Düsseldorf.',
        solution: false,
        question: 'Frau Keder, stammen Sie ursprünglich aus Düsseldorf?',
        answer:
          'Nein, meine Heimatstadt ist Hamburg – in Düsseldorf habe ich nie gewohnt.',
        evidenceQuote: 'meine Heimatstadt ist Hamburg – in Düsseldorf habe ich nie gewohnt',
        explanationDe: 'Falsch: Sie kommt aus Hamburg, nicht aus Düsseldorf.',
        explanationAr: 'خطأ: هي من هامبورغ ولم تسكن في دوسلدورف.',
      },
      {
        number: 47,
        statement: 'Sie lebt jetzt in Malta.',
        solution: true,
        question: 'Ihr Lebensmittelpunkt liegt aber inzwischen ganz klar auf Malta?',
        answer:
          'Ja, ich lebe jetzt fest in Malta und genieße das mediterrane Inselleben sehr.',
        evidenceQuote: 'ich lebe jetzt fest in Malta',
        explanationDe: 'Richtig: Sie lebt jetzt in Malta.',
        explanationAr: 'صحيح: تعيش الآن بشكل دائم في مالطا.',
      },
      {
        number: 48,
        statement: 'Sie ist aktiv und engagiert in Malta.',
        solution: false,
        question: 'Engagieren Sie sich dort in vielen Vereinen und Initiativen?',
        answer:
          'Nein, ich lebe dort bewusst sehr zurückgezogen als freie Autorin und bin in keinen lokalen Vereinen aktiv.',
        evidenceQuote: 'lebe dort bewusst sehr zurückgezogen als freie Autorin und bin in keinen lokalen Vereinen aktiv',
        explanationDe: 'Falsch: In dieser Variante lebt sie zurückgezogen und engagiert sich nicht in Vereinen.',
        explanationAr: 'خطأ: في هذه النسخة تعيش بهدوء وعزلة ولا تشارك في أنشطة أو جمعيات محلية.',
      },
      {
        number: 49,
        statement: 'Sie genießt es, das ganze Jahr im Mittelmeer zu baden.',
        solution: true,
        question: 'Schwimmen Sie dort wirklich in jeder Jahreszeit im Meer?',
        answer:
          'Ja, ich liebe es! Selbst im Winter gehe ich jeden Morgen kurz ins Wasser und genieße es, das ganze Jahr über im Mittelmeer zu baden.',
        evidenceQuote: 'genieße es, das ganze Jahr über im Mittelmeer zu baden',
        explanationDe: 'Richtig: Sie badet tatsächlich das ganze Jahr über im Mittelmeer.',
        explanationAr: 'صحيح: تستمتع بالسباحة في البحر المتوسط طوال أشهر السنة.',
      },
      {
        number: 50,
        statement:
          'Der Moderator kennt die Temperatur des Mittelmeers im Winter nicht.',
        solution: true,
        question: 'Ich muss gestehen, ich weiß überhaupt nicht, wie viele Grad das Mittelmeer im Winter hat – friert man da nicht sofort?',
        answer:
          'Es hat immer noch milde sechzehn Grad – mit etwas Gewöhnung ist das herrlich erfrischend!',
        evidenceQuote: 'Es hat immer noch milde sechzehn Grad',
        explanationDe: 'Richtig: Der Moderator weiß nicht, wie warm das Mittelmeer im Winter ist.',
        explanationAr: 'صحيح: لا يعرف المذيع درجة حرارة البحر المتوسط في الشتاء.',
      },
      {
        number: 51,
        statement:
          'Der Moderator denkt, in Malta gibt es drei Amtssprachen.',
        solution: false,
        question:
          'Auf Malta gibt es ja bekanntlich zwei Amtssprachen – Englisch und Maltesisch. Wie kommen Sie damit zurecht?',
        answer:
          'Genau richtig, Englisch und Maltesisch sind die beiden offiziellen Sprachen, was den Alltag sehr einfach macht.',
        evidenceQuote: 'Genau richtig, Englisch und Maltesisch sind die beiden offiziellen Sprachen',
        explanationDe: 'Falsch: Der Moderator nennt korrekt zwei Amtssprachen, nicht drei.',
        explanationAr: 'خطأ: يذكر المذيع بشكل صحيح وجود لغتين رسميتين فقط وليس ثلاث لغات.',
      },
      {
        number: 52,
        statement: 'Die Malteser waren konservativ und zurückhaltend.',
        solution: false,
        question: 'Wirkten die Malteser Ihnen gegenüber distanziert und konservativ?',
        answer:
          'Gar nicht: Die Menschen dort sind ausgesprochen warmherzig, modern und überhaupt nicht zurückhaltend.',
        evidenceQuote: 'ausgesprochen warmherzig, modern und überhaupt nicht zurückhaltend',
        explanationDe: 'Falsch: Die Malteser waren offen und warmherzig.',
        explanationAr: 'خطأ: المالطيون دافئون ومنفتحون وليسوا متحفظين.',
      },
      {
        number: 53,
        statement: 'Malteser kommen aus verschiedenen Religionen.',
        solution: true,
        question: 'Prägen heute unterschiedliche Religionen die Gesellschaft auf Malta?',
        answer:
          'Ja, auf der Insel leben heute Menschen aus ganz verschiedenen Religionen und Kulturen zusammen.',
        evidenceQuote: 'leben heute Menschen aus ganz verschiedenen Religionen und Kulturen zusammen',
        explanationDe: 'Richtig: Auf Malta gibt es Menschen verschiedener Religionen.',
        explanationAr: 'صحيح: ينتمي السكان في مالطا إلى ديانات وثقافات متنوعة.',
      },
      {
        number: 54,
        statement: 'Sie plante, die maltesische Sprache zu lernen.',
        solution: true,
        question: 'Hatten Sie sich vorgenommen, auch selbst Maltesisch zu lernen?',
        answer:
          'Ja, ich habe schon vor dem Umzug fest geplant, die maltesische Sprache zu lernen, und besuche jetzt zweimal pro Woche einen Kurs.',
        evidenceQuote: 'habe schon vor dem Umzug fest geplant, die maltesische Sprache zu lernen',
        explanationDe: 'Richtig: Sie plante von Anfang an, Maltesisch zu lernen.',
        explanationAr: 'صحيح: خططت منذ البداية لتعلم اللغة المالطية وتحضر دورة حالياً.',
      },
      {
        number: 55,
        statement: 'Sie möchte nach Vancouver umziehen.',
        solution: false,
        question: 'Überlegen Sie, als Nächstes nach Vancouver auszuwandern?',
        answer:
          'Nein, ein Umzug nach Vancouver steht überhaupt nicht zur Debatte – ich bleibe auf Malta.',
        evidenceQuote: 'ein Umzug nach Vancouver steht überhaupt nicht zur Debatte',
        explanationDe: 'Falsch: Sie möchte nicht nach Vancouver umziehen.',
        explanationAr: 'خطأ: لا تفكر بالانتقال إلى فانكوفر وتريد البقاء في مالطا.',
      },
    ],
  },

  // =========================================================================
  // 39 Nadine Wagner (Key: 46 F, 47 R, 48 R, 49 F, 50 R, 51 R, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 39,
    tocTitle: 'Nadine Wagner',
    subtitleAr: 'الصحفية نادين فاغنر · رحلة حول العالم على الدراجة النارية',
    guestName: 'Nadine Wagner',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Nadine Wagner ist gerade erst von ihrer Weltreise zurückgekehrt.',
        solution: false,
        question:
          'Frau Wagner, liegen Ihre Koffer noch unausgepackt im Flur – sind Sie gerade erst von Ihrer Weltreise heimgekehrt?',
        answer:
          'Nein, ich bin schon seit fast anderthalb Jahren wieder zurück in Deutschland und habe in der Zwischenzeit sogar mein Buch über die Reise geschrieben.',
        evidenceQuote: 'ich bin schon seit fast anderthalb Jahren wieder zurück in Deutschland',
        explanationDe: 'Falsch: Sie ist bereits seit fast anderthalb Jahren zurück.',
        explanationAr: 'خطأ: عادت من رحلتها منذ نحو عام ونصف وليس للتو.',
      },
      {
        number: 47,
        statement:
          'Sie hatte vor der Weltreise einige Zweifel und Bedenken.',
        solution: true,
        question: 'Sind Sie völlig angstfrei und ohne jede Sorge losgefahren?',
        answer:
          'Überhaupt nicht: Vor dem Start hatte ich schlaflose Nächte voller Zweifel und Bedenken, ob ich das allein schaffe.',
        evidenceQuote: 'Vor dem Start hatte ich schlaflose Nächte voller Zweifel und Bedenken',
        explanationDe: 'Richtig: Vor der Abreise hatte sie Zweifel und Bedenken.',
        explanationAr: 'صحيح: راودتها شكوك ومخاوف كثيرة قبل انطلاق الرحلة.',
      },
      {
        number: 48,
        statement:
          'Die Journalistin ist während ihrer Reise auch geflogen.',
        solution: true,
        question: 'Haben Sie wirklich jeden einzelnen Kilometer auf dem Land- und Seeweg zurückgelegt?',
        answer:
          'Fast, aber um von Asien nach Südamerika zu gelangen, musste ich unterwegs tatsächlich einmal ein Flugzeug nehmen.',
        evidenceQuote: 'musste ich unterwegs tatsächlich einmal ein Flugzeug nehmen',
        explanationDe: 'Richtig: Für einen Streckenabschnitt ist sie geflogen.',
        explanationAr: 'صحيح: اضطرت للسفر بالطائرة في جزء من رحلتها.',
      },
      {
        number: 49,
        statement:
          'Sie hat für dieses Abenteuer ihre Stelle gekündigt.',
        solution: false,
        question: 'Mussten Sie für die lange Auszeit Ihren festen Vertrag in der Redaktion kündigen?',
        answer:
          'Zum Glück nicht: Mein Arbeitgeber gewährte mir ein unbezahltes Sabbatjahr, sodass ich meine Stelle nicht kündigen musste.',
        evidenceQuote: 'sodass ich meine Stelle nicht kündigen musste',
        explanationDe: 'Falsch: Sie nahm unbezahlten Urlaub (Sabbatjahr) und kündigte nicht.',
        explanationAr: 'خطأ: لم تستقل من وظيفتها بل حصلت على إجازة غير مدفوعة (سنة تفرغ).',
      },
      {
        number: 50,
        statement:
          'Ihre Freunde waren unterschiedlicher Meinung über ihr Vorhaben.',
        solution: true,
        question: 'Wie nahm Ihr Freundeskreis die Ankündigung Ihrer Weltreise auf?',
        answer:
          'Ganz gemischt: Einige fanden die Idee mutig und genial, andere hielten es für leichtsinnig – meine Freunde waren da sehr unterschiedlicher Meinung.',
        evidenceQuote: 'meine Freunde waren da sehr unterschiedlicher Meinung',
        explanationDe: 'Richtig: Die Reaktionen im Freundeskreis gingen stark auseinander.',
        explanationAr: 'صحيح: اختلفت آراء أصدقائها بين مؤيد ومتحفظ حول فكرة الرحلة.',
      },
      {
        number: 51,
        statement:
          'In Tadschikistan hat sie eine Zeit lang andere Motorradfahrer begleitet.',
        solution: true,
        question: 'Waren Sie auf den einsamen Hochgebirgsstraßen immer ganz allein unterwegs?',
        answer:
          'Meistens ja, aber auf dem Pamir-Highway in Tadschikistan habe ich mich zwei Wochen lang einer kleinen Gruppe anderer Motorradfahrer angeschlossen und sie begleitet.',
        evidenceQuote:
          'in Tadschikistan habe ich mich zwei Wochen lang einer kleinen Gruppe anderer Motorradfahrer angeschlossen und sie begleitet',
        explanationDe: 'Richtig: In Tadschikistan fuhr sie zeitweise mit anderen Motorradfahrern zusammen.',
        explanationAr: 'صحيح: رافقت مجموعة من سائقي الدراجات النارية لفترة في طاجيكستان.',
      },
      {
        number: 52,
        statement:
          'Sie hat auf der Reise ihr ganzes Erspartes aufgebracht.',
        solution: false,
        question: 'War Ihr Sparkonto am Ende der Reise komplett leergeräumt?',
        answer:
          'Nein, ich habe sehr sparsam gelebt und sogar noch einen Teil meines Ersparten wieder mit nach Hause gebracht.',
        evidenceQuote: 'sogar noch einen Teil meines Ersparten wieder mit nach Hause gebracht',
        explanationDe: 'Falsch: Sie verbrauchte nicht ihr gesamtes Erspartes.',
        explanationAr: 'خطأ: لم تنفق كل مدخراتها بل عادت بجزء منها إلى الوطن.',
      },
      {
        number: 53,
        statement:
          'Nadine Wagner hat auf der Reise gelegentlich gearbeitet.',
        solution: true,
        question: 'Haben Sie unterwegs komplett pausiert oder ab und zu noch Artikel geschrieben?',
        answer:
          'Ich habe unterwegs gelegentlich Reportagen für deutsche Zeitschriften geschrieben und mir damit einen Teil der Reisekasse verdient.',
        evidenceQuote: 'Ich habe unterwegs gelegentlich Reportagen für deutsche Zeitschriften geschrieben',
        explanationDe: 'Richtig: Sie arbeitete während der Reise gelegentlich als Journalistin.',
        explanationAr: 'صحيح: عملت من حين لآخر أثناء الرحلة بكتابة تقارير لمجلات ألمانية.',
      },
      {
        number: 54,
        statement: 'Sie hat am meisten ihre eigene Wohnung vermisst.',
        solution: false,
        question: 'Was haben Sie unterwegs im Zelt am schmerzlichsten vermisst – Ihre gemütliche eigene Wohnung?',
        answer:
          'Die Wohnung habe ich erstaunlich wenig vermisst; am allermeisten fehlten mir die spontanen Gespräche mit meiner Familie und meinen engen Freunden.',
        evidenceQuote:
          'am allermeisten fehlten mir die spontanen Gespräche mit meiner Familie und meinen engen Freunden',
        explanationDe: 'Falsch: Sie vermisste vor allem Familie und Freunde, nicht ihre Wohnung.',
        explanationAr: 'خطأ: افتقدت عائلتها وأصدقاءها أكثر من شقتها.',
      },
      {
        number: 55,
        statement:
          'Nach ihrer Rückkehr musste sie nicht lange nach einer neuen Arbeit suchen.',
        solution: true,
        question: 'War es nach Ihrer Rückkehr schwer, beruflich wieder Fuß zu fassen?',
        answer:
          'Überhaupt nicht: Schon wenige Wochen nach meiner Rückkehr bekam ich ein tolles Angebot bei einem Magazin und musste nicht lange nach neuer Arbeit suchen.',
        evidenceQuote: 'musste nicht lange nach neuer Arbeit suchen',
        explanationDe: 'Richtig: Sie fand sehr schnell wieder eine neue Arbeitsstelle.',
        explanationAr: 'صحيح: لم تبحث طويلاً عن عمل جديد بعد عودتها وحصلت على عرض بسرعة.',
      },
    ],
  },

  // =========================================================================
  // 40 Mirjam Pressier (Key: 46 R, 47 R, 48 F, 49 F, 50 R, 51 F, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 40,
    tocTitle: 'Mirjam Pressier',
    subtitleAr: 'الكاتبة والمترجمة ميريام بريسلر · الطفولة والأدب والترجمة',
    guestName: 'Mirjam Pressier',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Mirjam Pressier freut sich, in Kürze die Doktorwürde der Universität Groningen zu erhalten.',
        solution: true,
        question:
          'Frau Pressier, Ihnen steht in wenigen Wochen eine ganz besondere akademische Ehrung in den Niederlanden bevor!',
        answer:
          'Ja, ich bin wirklich sehr gerührt und freue mich riesig, in Kürze die Ehrendoktorwürde der Universität Groningen zu erhalten.',
        evidenceQuote:
          'freue mich riesig, in Kürze die Ehrendoktorwürde der Universität Groningen zu erhalten',
        explanationDe: 'Richtig: Sie freut sich auf die baldige Verleihung der Doktorwürde in Groningen.',
        explanationAr: 'صحيح: تسعد الكاتبة بحصولها قريباً على الدكتوراه الفخرية من جامعة خرونينغن.',
      },
      {
        number: 47,
        statement: 'Sie arbeitet auch als Übersetzerin.',
        solution: true,
        question: 'Schreiben Sie ausschließlich eigene Romane oder sind Sie noch in einem anderen literarischen Feld tätig?',
        answer:
          'Neben meinen eigenen Büchern arbeite ich schon seit Jahrzehnten mit großer Leidenschaft auch als literarische Übersetzerin aus dem Niederländischen und Hebräischen.',
        evidenceQuote: 'arbeite ich schon seit Jahrzehnten mit großer Leidenschaft auch als literarische Übersetzerin',
        explanationDe: 'Richtig: Sie ist neben ihrer Autorentätigkeit auch Übersetzerin.',
        explanationAr: 'صحيح: تعمل أيضاً كمترجمة أدبية إلى جانب كتابتها للروايات.',
      },
      {
        number: 48,
        statement: 'Sie hat als Erste Anne Frank ins Deutsche übersetzt.',
        solution: false,
        question: 'Waren Sie eigentlich die allererste Übersetzerin, die das Tagebuch der Anne Frank ins Deutsche übertragen hat?',
        answer:
          'Nein, die erste deutsche Übersetzung entstand schon in den fünfziger Jahren durch eine andere Übersetzerin; ich habe später eine vollständige Neuübersetzung erarbeitet.',
        evidenceQuote:
          'die erste deutsche Übersetzung entstand schon in den fünfziger Jahren durch eine andere Übersetzerin',
        explanationDe: 'Falsch: Eine andere Übersetzerin übersetzte Anne Frank zuerst; sie fertigte später eine Neuübersetzung an.',
        explanationAr: 'خطأ: لم تكن أول من ترجم مذكرات آن فرانك إلى الألمانية، بل قدمت ترجمة جديدة لاحقاً.',
      },
      {
        number: 49,
        statement:
          'Sie macht jedes Jahr Urlaub in einem Ferienhaus bei Venedig.',
        solution: false,
        question: 'Verbringen Sie jedes Jahr Ihren Sommerurlaub in Ihrem kleinen Ferienhaus bei Venedig?',
        answer:
          'Nein, ich reise zwar gern nach Italien, aber ein Ferienhaus bei Venedig besitze ich nicht und mache dort auch nicht jedes Jahr Urlaub.',
        evidenceQuote: 'ein Ferienhaus bei Venedig besitze ich nicht und mache dort auch nicht jedes Jahr Urlaub',
        explanationDe: 'Falsch: Sie verbringt nicht jedes Jahr Urlaub in einem Ferienhaus bei Venedig.',
        explanationAr: 'خطأ: لا تقضي عطلتها كل عام في بيت عطلات قرب البندقية.',
      },
      {
        number: 50,
        statement:
          'Wenn sie an ihre Kindheit denkt, denkt sie an den Krieg.',
        solution: true,
        question: 'Welche Bilder tauchen zuerst auf, wenn Sie an Ihre frühen Kinderjahre zurückdenken?',
        answer:
          'Da ich 1940 geboren wurde, denke ich bei meiner Kindheit unweigerlich zuerst an den Krieg, an Sirenen und die ständige Angst.',
        evidenceQuote: 'denke ich bei meiner Kindheit unweigerlich zuerst an den Krieg',
        explanationDe: 'Richtig: Ihre Kindheitserinnerungen sind stark vom Krieg geprägt.',
        explanationAr: 'صحيح: ترتبط ذكريات طفولتها مباشرةً بالحرب والخوف.',
      },
      {
        number: 51,
        statement: 'Der Kontakt zu ihren Pflegeeltern war sehr gut.',
        solution: false,
        question: 'Hatten Sie ein besonders herzliches und enges Verhältnis zu Ihren Pflegeeltern?',
        answer:
          'Leider überhaupt nicht: Der Kontakt zu meinen Pflegeeltern war kühl und schwierig, echte Wärme habe ich dort kaum erlebt.',
        evidenceQuote: 'Der Kontakt zu meinen Pflegeeltern war kühl und schwierig',
        explanationDe: 'Falsch: Das Verhältnis zu den Pflegeeltern war distanziert und schwierig.',
        explanationAr: 'خطأ: كانت العلاقة مع والديها بالتبني باردة وصعبة ولم تكن جيدة.',
      },
      {
        number: 52,
        statement: 'Ihre Werke haben oft biographische Züge.',
        solution: true,
        question: 'Fließen eigene Lebenserfahrungen in Ihre Romane ein?',
        answer:
          'Ja, fast unvermeidlich: Viele meiner Werke tragen deutliche biographische Züge, auch wenn die Geschichten literarisch verfremdet sind.',
        evidenceQuote: 'Viele meiner Werke tragen deutliche biographische Züge',
        explanationDe: 'Richtig: Ihre Bücher enthalten häufig autobiografische Elemente.',
        explanationAr: 'صحيح: تحمل أعمالها الأدبية غالباً ملامح وتجارب من سيرتها الذاتية.',
      },
      {
        number: 53,
        statement:
          'Ihre erste Lektüre war ein Roman, der in Petersburg spielt.',
        solution: false,
        question: 'War das allererste Buch, das Sie je verschlungen haben, ein russischer Roman aus Petersburg?',
        answer:
          'Nein, ein Petersburg-Roman kam erst als Jugendliche dazu; meine allererste Lektüre als Kind waren klassische Märchenbücher.',
        evidenceQuote: 'meine allererste Lektüre als Kind waren klassische Märchenbücher',
        explanationDe: 'Falsch: Ihre erste Lektüre waren Märchenbücher, kein Roman aus Petersburg.',
        explanationAr: 'خطأ: كانت قراءتها الأولى قصصاً خرافية للأطفال وليست رواية تدور في بطرسبرغ.',
      },
      {
        number: 54,
        statement: 'Als Kind las sie immer im Keller des Hauses.',
        solution: false,
        question: 'Haben Sie sich zum Lesen immer heimlich im dunklen Keller versteckt?',
        answer:
          'Nein, nicht im Keller: Ich verkroch mich mit meinen Büchern immer ganz oben auf dem Dachboden unter dem Fenster.',
        evidenceQuote: 'verkroch mich mit meinen Büchern immer ganz oben auf dem Dachboden',
        explanationDe: 'Falsch: Sie las als Kind auf dem Dachboden, nicht im Keller.',
        explanationAr: 'خطأ: كانت تقرأ في العلية أعلى المنزل وليس في القبو.',
      },
      {
        number: 55,
        statement:
          'Ihre Pflegemutter wollte nicht, dass sie Tagebuch schreibt.',
        solution: true,
        question: 'Durften Sie als Mädchen wenigstens ungestört Ihre Gedanken in ein Tagebuch schreiben?',
        answer:
          'Nicht einmal das: Meine Pflegemutter war strikt dagegen und wollte nicht, dass ich Tagebuch schreibe, weil sie misstrauisch war.',
        evidenceQuote: 'wollte nicht, dass ich Tagebuch schreibe',
        explanationDe: 'Richtig: Ihre Pflegemutter lehnte das Tagebuchschreiben ab.',
        explanationAr: 'صحيح: لم تسمح لها أمها بالتبني بكتابة مذكراتها اليومية.',
      },
    ],
  },

  // =========================================================================
  // 41 Mirjam Pressier (MOD) (Key: 46 R, 47 R, 48 R, 49 F, 50 R, 51 F, 52 R, 53 F, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 41,
    tocTitle: 'Mirjam Pressier',
    subtitleAr: 'ميريام بريسلر (النسخة المعدّلة) · عملها حول آن فرانك وأدبها',
    guestName: 'Mirjam Pressler',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Mirjam Pressler freut sich, in Kürze die Doktorwürde der Universität Groningen zu erhalten.',
        solution: true,
        question:
          'Frau Pressler, die Universität Groningen verleiht Ihnen in Kürze die Ehrendoktorwürde – wie fühlen Sie sich dabei?',
        answer:
          'Ich empfinde große Dankbarkeit und freue mich außerordentlich, bald die Doktorwürde der Universität Groningen entgegennehmen zu dürfen.',
        evidenceQuote:
          'freue mich außerordentlich, bald die Doktorwürde der Universität Groningen entgegennehmen zu dürfen',
        explanationDe: 'Richtig: Sie freut sich sehr über die bevorstehende Doktorwürde in Groningen.',
        explanationAr: 'صحيح: تعبر عن سعادتها الكبيرة بتلقي الدكتوراه الفخرية من جامعة خرونينغن قريباً.',
      },
      {
        number: 47,
        statement: 'Sie arbeitet auch als Übersetzerin.',
        solution: true,
        question: 'Sind Sie neben dem Schreiben auch weiterhin als Übersetzerin aktiv?',
        answer:
          'Ja, das Übersetzen ist mein zweites Standbein – ich arbeite seit vielen Jahren sehr gern als Übersetzerin.',
        evidenceQuote: 'ich arbeite seit vielen Jahren sehr gern als Übersetzerin',
        explanationDe: 'Richtig: Sie arbeitet auch als Übersetzerin.',
        explanationAr: 'صحيح: تعمل أيضاً كمترجمة منذ سنوات طويلة.',
      },
      {
        number: 48,
        statement: 'Sie hat über Anne Frank gearbeitet.',
        solution: true,
        question: 'Welchen Stellenwert hatte die Beschäftigung mit Anne Frank in Ihrem Schaffen?',
        answer:
          'Einen ganz zentralen: Ich habe viele Jahre intensiv über Anne Frank, ihre Familie und ihre Tagebücher geforscht und geschrieben.',
        evidenceQuote:
          'habe viele Jahre intensiv über Anne Frank, ihre Familie und ihre Tagebücher geforscht und geschrieben',
        explanationDe:
          'Richtig: In dieser modifizierten Variante lautet die Aussage „über Anne Frank gearbeitet“ – das trifft voll zu.',
        explanationAr:
          'صحيح: في هذه النسخة المعدلة تؤكد أنها عملت وبحثت وكتبت لسنوات طويلة حول آن فرانك.',
      },
      {
        number: 49,
        statement:
          'Sie macht jedes Jahr Urlaub in einem Ferienhaus bei Venedig.',
        solution: false,
        question: 'Fahren Sie jedes Jahr fest in ein eigenes Ferienhaus bei Venedig?',
        answer:
          'Nein, das stimmt nicht – ich fahre zwar gelegentlich nach Italien, habe aber kein festes Ferienhaus bei Venedig.',
        evidenceQuote: 'habe aber kein festes Ferienhaus bei Venedig',
        explanationDe: 'Falsch: Sie macht nicht jedes Jahr Urlaub in einem Ferienhaus bei Venedig.',
        explanationAr: 'خطأ: لا تقضي عطلتها سنوياً في بيت عطلات قرب البندقية.',
      },
      {
        number: 50,
        statement:
          'Wenn sie an ihre Kindheit denkt, denkt sie an den Krieg.',
        solution: true,
        question: 'Welche Erinnerung prägt Ihren Blick zurück auf die Kindheit am stärksten?',
        answer:
          'Wenn ich an meine Kindheit zurückdenke, steht sofort der Krieg mit all seinen Entbehrungen vor meinen Augen.',
        evidenceQuote: 'steht sofort der Krieg mit all seinen Entbehrungen vor meinen Augen',
        explanationDe: 'Richtig: Der Krieg prägt ihre Kindheitserinnerungen.',
        explanationAr: 'صحيح: تستحضر الحرب فوراً عندما تتذكر طفولتها.',
      },
      {
        number: 51,
        statement: 'Der Kontakt zu ihren Pflegeeltern war sehr gut.',
        solution: false,
        question: 'Verstanden Sie sich mit Ihren Pflegeeltern besonders gut?',
        answer:
          'Leider nein: Zwischen meinen Pflegeeltern und mir herrschte große Distanz, ein gutes Verhältnis entstand nie.',
        evidenceQuote: 'ein gutes Verhältnis entstand nie',
        explanationDe: 'Falsch: Der Kontakt zu den Pflegeeltern war nicht gut.',
        explanationAr: 'خطأ: لم تنشأ علاقة جيدة بينها وبين والديها بالتبني.',
      },
      {
        number: 52,
        statement: 'Ihre Werke haben oft biografische Züge.',
        solution: true,
        question: 'Findet man in Ihren Romanen häufig Spuren Ihres eigenen Lebens?',
        answer:
          'Ja, meine Werke haben ganz oft biografische Züge, weil ich eigene Erinnerungen literarisch verarbeite.',
        evidenceQuote: 'meine Werke haben ganz oft biografische Züge',
        explanationDe: 'Richtig: Ihre Bücher weisen oft biografische Elemente auf.',
        explanationAr: 'صحيح: تتضمن مؤلفاتها غالباً ملامح من حياتها الشخصية.',
      },
      {
        number: 53,
        statement:
          'Ihre erste Lektüre war ein Roman, der in Petersburg spielt.',
        solution: false,
        question: 'War Ihr allererstes Leseerlebnis ein Roman aus Petersburg?',
        answer:
          'Nein, meine ersten Bücher waren einfache Kinder- und Märchenbücher, erst viel später las ich Romane über Petersburg.',
        evidenceQuote: 'meine ersten Bücher waren einfache Kinder- und Märchenbücher',
        explanationDe: 'Falsch: Ihre erste Lektüre waren Kinder- und Märchenbücher.',
        explanationAr: 'خطأ: كانت أولى قراءاتها كتب أطفال وحكايات وليست رواية في بطرسبرغ.',
      },
      {
        number: 54,
        statement: 'Als Kind las sie immer im Keller des Hauses.',
        solution: false,
        question: 'Zogen Sie sich als Kind zum Lesen immer in den Keller zurück?',
        answer:
          'Nein, mein Lieblingsplatz zum Lesen war der helle Dachboden, niemals der Keller.',
        evidenceQuote: 'mein Lieblingsplatz zum Lesen war der helle Dachboden, niemals der Keller',
        explanationDe: 'Falsch: Sie las auf dem Dachboden, nicht im Keller.',
        explanationAr: 'خطأ: كانت تقرأ في العلية وليس في القبو.',
      },
      {
        number: 55,
        statement:
          'Ihre Pflegemutter wollte nicht, dass sie Tagebuch schreibt.',
        solution: true,
        question: 'Hat Ihre Pflegemutter Sie beim Tagebuchschreiben ermutigt?',
        answer:
          'Im Gegenteil: Sie verbot es mir regelrecht und wollte absolut nicht, dass ich Tagebuch schreibe.',
        evidenceQuote: 'wollte absolut nicht, dass ich Tagebuch schreibe',
        explanationDe: 'Richtig: Ihre Pflegemutter wollte nicht, dass sie Tagebuch schreibt.',
        explanationAr: 'صحيح: رفضت أمها بالتبني تماماً أن تكتب مذكرات يومية.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART3: B2TelcSpezial2HoerenTopic[] =
  TEIL2_SEEDS_PART3.map(buildHoerenTeil2Topic);
