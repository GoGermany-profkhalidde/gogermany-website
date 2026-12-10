import type { B2TelcSpezial2HoerenTopic } from '../types/b2TelcSpezial2Hoeren';
import {
  buildHoerenTeil2Topic,
  type HoerenTeil2TopicSeed,
} from './b2TelcSpezial2HoerenHelpers';

const TEIL2_SEEDS_PART2: HoerenTeil2TopicSeed[] = [
  // =========================================================================
  // 15 IN DEM RESTAURANT (Key: 46 R, 47 F, 48 R, 49 R, 50 F, 51 F, 52 F, 53 R, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 15,
    tocTitle: 'IN DEM RESTAURANT',
    subtitleAr: 'الطاهي أنطون لاوريتو · المطعم والطبخ والتدريب',
    guestName: 'Anton Laurito',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement: 'In dem Restaurant gab es einen Wasserschaden.',
        solution: true,
        question:
          'Herr Laurito, wir freuen uns über Ihren Besuch im Studio. Ihr Restaurant musste kürzlich kurz schließen – was war passiert?',
        answer:
          'Leider ist über Nacht eine alte Leitung geplatzt, sodass es in dem Restaurant einen schweren Wasserschaden gab und wir einige Tage trocknen mussten.',
        evidenceQuote:
          'sodass es in dem Restaurant einen schweren Wasserschaden gab',
        explanationDe:
          'Richtig: Im Restaurant kam es tatsächlich zu einem Wasserschaden.',
        explanationAr:
          'صحيح: تعرّض المطعم بالفعل لضرر مائي بسبب انفجار أنبوب مياه.',
      },
      {
        number: 47,
        statement: 'Anton Laurito ist bei seinen Großeltern aufgewachsen.',
        solution: false,
        question:
          'Haben Sie Ihre gesamte Kindheit bei Ihren Großeltern verbracht?',
        answer:
          'Nein, ich bin ganz normal bei meinen Eltern aufgewachsen; meine Großeltern habe ich aber jedes Wochenende besucht und dort das Kochen lieben gelernt.',
        evidenceQuote:
          'ich bin ganz normal bei meinen Eltern aufgewachsen; meine Großeltern habe ich aber jedes Wochenende besucht',
        explanationDe:
          'Falsch: Er wuchs bei seinen Eltern auf und besuchte die Großeltern nur am Wochenende.',
        explanationAr:
          'خطأ: نشأ لدى والديه وكان يزور أجداده في عطلات نهاية الأسبوع فقط.',
      },
      {
        number: 48,
        statement: 'Im Haus der Großeltern lebten auch andere Kinder.',
        solution: true,
        question:
          'War es bei Ihren Großeltern damals eher ruhig oder immer voller Leben?',
        answer:
          'Es war immer laut und fröhlich, denn im großen Haus meiner Großeltern lebten auch meine Cousins und Cousinen – es waren also ständig andere Kinder da.',
        evidenceQuote:
          'im großen Haus meiner Großeltern lebten auch meine Cousins und Cousinen',
        explanationDe:
          'Richtig: Neben den Großeltern lebten weitere Kinder (Cousins und Cousinen) im Haus.',
        explanationAr:
          'صحيح: عاش في بيت أجداده أطفال آخرون أيضاً من أبناء وبنات عمومته.',
      },
      {
        number: 49,
        statement:
          'Der Stress störte den Studiogast während der Ausbildung nicht.',
        solution: true,
        question:
          'In der Spitzenküche herrscht ein enormer Zeitdruck. Hat Sie dieser Stress in der Ausbildung nicht abgeschreckt?',
        answer:
          'Überhaupt nicht: Mich hat dieser Stress während meiner Ausbildung nie gestört, im Gegenteil, das hohe Tempo hat mich regelrecht angespornt.',
        evidenceQuote:
          'Mich hat dieser Stress während meiner Ausbildung nie gestört',
        explanationDe:
          'Richtig: Der Stress in der Ausbildung störte Anton Laurito nicht.',
        explanationAr:
          'صحيح: لم يزعجه الضغط أثناء فترة التدريب بل حفّزه أكثر.',
      },
      {
        number: 50,
        statement:
          'Bei neuen Mitarbeitern legt Anton Laurito am meisten Wert auf viel Erfahrung.',
        solution: false,
        question:
          'Stellen Sie in Ihrer Küche nur Köche mit jahrzehntelanger Berufserfahrung ein?',
        answer:
          'Nein, viel wichtiger als lange Berufserfahrung sind mir Neugier, Teamgeist und echte Leidenschaft – das Handwerk kann man bei uns lernen.',
        evidenceQuote:
          'viel wichtiger als lange Berufserfahrung sind mir Neugier, Teamgeist und echte Leidenschaft',
        explanationDe:
          'Falsch: Leidenschaft und Teamgeist zählen für ihn mehr als viel Erfahrung.',
        explanationAr:
          'خطأ: يقدّر الشغف وروح الفريق أكثر من سنوات الخبرة الطويلة.',
      },
      {
        number: 51,
        statement:
          'Aussehen und Geschmack der Speisen haben für den Koch den gleichen Stellenwert.',
        solution: false,
        question:
          'Sind Optik auf dem Teller und Geschmack für Sie genau gleich wichtig?',
        answer:
          'Für mich steht der Geschmack ganz eindeutig an erster Stelle; das schönste Arrangement hilft nichts, wenn das Gericht nicht hervorragend schmeckt.',
        evidenceQuote:
          'Für mich steht der Geschmack ganz eindeutig an erster Stelle',
        explanationDe:
          'Falsch: Der Geschmack ist ihm deutlich wichtiger als das Aussehen.',
        explanationAr:
          'خطأ: المذاق يأتي عنده في المرتبة الأولى قبل المظهر الجمالي للطبق.',
      },
      {
        number: 52,
        statement: 'In der Essschule können Kinder kochen lernen.',
        solution: false,
        question:
          'Bringen Sie in Ihrem Projekt „Essschule“ Kindern bei, wie man ein Drei-Gänge-Menü kocht?',
        answer:
          'Nein, dort stehen keine Kochkurse auf dem Programm; in der Essschule lernen Kinder spielerisch, Lebensmittel mit allen Sinnen zu riechen, zu schmecken und zu erkennen.',
        evidenceQuote:
          'dort stehen keine Kochkurse auf dem Programm; in der Essschule lernen Kinder spielerisch, Lebensmittel mit allen Sinnen zu riechen, zu schmecken und zu erkennen',
        explanationDe:
          'Falsch: Die Essschule ist kein Kochkurs, sondern eine Geschmacksschulung.',
        explanationAr:
          'خطأ: لا يتعلم الأطفال الطبخ في «مدرسة التذوق»، بل يتعرفون على الأطعمة بحواسهم.',
      },
      {
        number: 53,
        statement: 'Anton Laurito lehnt Fastfood nicht grundsätzlich ab.',
        solution: true,
        question:
          'Ist Fastfood für einen Spitzenkoch ein absolutes Tabu?',
        answer:
          'Keineswegs: Ich lehne Fastfood nicht pauschal ab – ein guter Burger aus frischen Zutaten ab und zu kann wunderbar schmecken.',
        evidenceQuote: 'Ich lehne Fastfood nicht pauschal ab',
        explanationDe:
          'Richtig: Er lehnt Fastfood nicht grundsätzlich ab.',
        explanationAr:
          'صحيح: لا يرفض الوجبات السريعة بشكل قاطع إذا كانت بمكونات جيدة.',
      },
      {
        number: 54,
        statement:
          'Der Koch hat eine gesunde Einstellung zum Thema Wettbewerb.',
        solution: true,
        question:
          'Macht Ihnen der harte Konkurrenzdruck unter Top-Restaurants schlaflose Nächte?',
        answer:
          'Gar nicht: Ich sehe Wettbewerb als faire Motivation, besser zu werden, ohne andere Kollegen zu beneiden – das halte ich für eine sehr gesunde Haltung.',
        evidenceQuote:
          'Ich sehe Wettbewerb als faire Motivation, besser zu werden, ohne andere Kollegen zu beneiden',
        explanationDe:
          'Richtig: Er geht konstruktiv und gesund mit Wettbewerb um.',
        explanationAr:
          'صحيح: ينظر إلى المنافسة بإيجابية كدافع للتطور دون حسد أو توتر.',
      },
      {
        number: 55,
        statement:
          'Zuhause probiert er gerne komplizierte Gerichte aus.',
        solution: false,
        question:
          'Kochen Sie privat in Ihrer eigenen Küche auch aufwendige Gourmet-Kreationen?',
        answer:
          'Um Gottes willen, nein! Zuhause mag ich es ganz schlicht: Nudeln mit Tomatensoße oder ein einfaches Brot reichen mir völlig.',
        evidenceQuote:
          'Zuhause mag ich es ganz schlicht: Nudeln mit Tomatensoße oder ein einfaches Brot reichen mir völlig',
        explanationDe:
          'Falsch: Zuhause kocht er schlichte, einfache Gerichte statt komplizierter Rezepte.',
        explanationAr:
          'خطأ: يفضّل في المنزل إعداد وجبات بسيطة جداً كالمعكرونة بصلصة الطماطم.',
      },
    ],
  },

  // =========================================================================
  // 16 Julia (Key: 46 R, 47 F, 48 R, 49 R, 50 R, 51 F, 52 F, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 16,
    tocTitle: 'Julia',
    subtitleAr: 'جوليا · تجربة العمل كجليسة أطفال (Au-pair) في فرنسا',
    guestName: 'Julia',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Julia hatte an einem Schüleraustausch kein Interesse.',
        solution: true,
        question:
          'Julia, hast du schon während der Schulzeit versucht, an einem Schüleraustausch teilzunehmen?',
        answer:
          'Ehrlich gesagt überhaupt nicht: An einem klassischen Schüleraustausch hatte ich damals gar kein Interesse, das kam erst viel später nach dem Abi.',
        evidenceQuote:
          'An einem klassischen Schüleraustausch hatte ich damals gar kein Interesse',
        explanationDe:
          'Richtig: Julia interessierte sich in der Schule nicht für einen Schüleraustausch.',
        explanationAr:
          'صحيح: لم تكن جوليا مهتمة ببرنامج التبادل الطلابي خلال المدرسة.',
      },
      {
        number: 47,
        statement:
          'Die Lehrer in Julias Schule weigerten sich, mit dem Austauschschüler Englisch zu sprechen.',
        solution: false,
        question:
          'Stimmt es, dass die Lehrkräfte an deiner Schule strikt kein Englisch mit ausländischen Gastschülern reden wollten?',
        answer:
          'Nein, ganz im Gegenteil: Die Lehrer waren total hilfsbereit und haben sofort auf Englisch erklärt, wenn der Austauschschüler im Unterricht etwas nicht verstand.',
        evidenceQuote:
          'Die Lehrer waren total hilfsbereit und haben sofort auf Englisch erklärt',
        explanationDe:
          'Falsch: Die Lehrer halfen dem Austauschschüler bereitwillig auf Englisch.',
        explanationAr:
          'خطأ: كان المعلمون متعاونين وتحدثوا بالإنجليزية لمساعدة الطالب الضيف.',
      },
      {
        number: 48,
        statement:
          'Frankreich ist als Aufenthaltsland bei Au-pairs nicht sehr gefragt.',
        solution: true,
        question:
          'Musstest du lange warten, weil alle nach Frankreich wollen?',
        answer:
          'Im Gegenteil, ich hatte sofort freie Auswahl: Die meisten wollen in die USA oder nach Australien, deshalb ist Frankreich bei Au-pairs gar nicht so stark gefragt.',
        evidenceQuote:
          'deshalb ist Frankreich bei Au-pairs gar nicht so stark gefragt',
        explanationDe:
          'Richtig: Frankreich ist bei Au-pairs weniger gefragt als englischsprachige Länder.',
        explanationAr:
          'صحيح: ليست فرنسا وجهة مطلوبة بكثرة مقارنة بالدول الناطقة بالإنجليزية.',
      },
      {
        number: 49,
        statement:
          'Julia hatte auch darüber nachgedacht, in die Schweiz zu fahren.',
        solution: true,
        question:
          'War Frankreich von Anfang an deine einzige Option für Französisch?',
        answer:
          'Nein, ich habe eine Zeit lang ernsthaft überlegt, stattdessen in die französischsprachige Schweiz zu gehen, bevor ich mich für Frankreich entschied.',
        evidenceQuote:
          'habe eine Zeit lang ernsthaft überlegt, stattdessen in die französischsprachige Schweiz zu gehen',
        explanationDe:
          'Richtig: Sie dachte zeitweise auch über die Schweiz nach.',
        explanationAr:
          'صحيح: فكرت جوليا أيضاً لفترة في الذهاب إلى سويسرا.',
      },
      {
        number: 50,
        statement:
          'Julia empfiehlt, mit der Gastfamilie einen Vertrag zu schließen.',
        solution: true,
        question:
          'Welcher Rat ist dir für künftige Au-pairs besonders wichtig?',
        answer:
          'Ich rate jedem dringend dazu, vor der Abreise einen schriftlichen Vertrag mit der Gastfamilie über Arbeitszeiten, Urlaub und Taschengeld abzuschließen.',
        evidenceQuote:
          'einen schriftlichen Vertrag mit der Gastfamilie über Arbeitszeiten, Urlaub und Taschengeld abzuschließen',
        explanationDe:
          'Richtig: Sie empfiehlt ausdrücklich einen Vertrag mit der Gastfamilie.',
        explanationAr:
          'صحيح: تنصح بشدة بإبرام عقد واضح مع العائلة المضيفة قبل السفر.',
      },
      {
        number: 51,
        statement:
          'Zu Beginn der Au-pair-Bewegung schickten Familien ihre Kinder zum Sprachunterricht in die Schweiz.',
        solution: false,
        question:
          'Ging es in den Anfängen der Au-pair-Bewegung in der Schweiz vor allem um formalen Sprachunterricht in Schulen?',
        answer:
          'Nein, ursprünglich schickten Schweizer Familien ihre Töchter in eine andere Sprachregion, damit sie im Haushalt mithalfen und nebenbei die Sprache lernten – klassischer Sprachunterricht war nicht der Ursprung.',
        evidenceQuote:
          'damit sie im Haushalt mithalfen und nebenbei die Sprache lernten – klassischer Sprachunterricht war nicht der Ursprung',
        explanationDe:
          'Falsch: Ursprünglich stand Mithilfe im Haushalt im Vordergrund, nicht Sprachunterricht.',
        explanationAr:
          'خطأ: لم يكن الهدف الأصلي دروس اللغة في المدارس بل المساعدة المنزلية وتعلم اللغة بالممارسة.',
      },
      {
        number: 52,
        statement:
          'Julia ist der Meinung, dass die Vermittlungskosten zu hoch sind.',
        solution: false,
        question:
          'Fandest du die Gebühren der Au-pair-Agentur überteuert?',
        answer:
          'Nein, die Vermittlungskosten waren absolut fair und angesichts der guten Betreuung und Sicherheit jeden Cent wert.',
        evidenceQuote:
          'die Vermittlungskosten waren absolut fair',
        explanationDe:
          'Falsch: Julia empfindet die Vermittlungsgebühren als angemessen.',
        explanationAr:
          'خطأ: ترى جوليا أن رسوم الوساطة عادلة وليست مرتفعة.',
      },
      {
        number: 53,
        statement: 'Julia verbrachte mit den Kindern auch Zeit in Paris.',
        solution: true,
        question:
          'Habt ihr auch gemeinsame Ausflüge in größere Städte gemacht?',
        answer:
          'Ja, mehrmals! Da wir nur eine Stunde entfernt wohnten, bin ich mit den Kindern oft nach Paris gefahren, um Museen und Parks zu besuchen.',
        evidenceQuote:
          'bin ich mit den Kindern oft nach Paris gefahren, um Museen und Parks zu besuchen',
        explanationDe:
          'Richtig: Julia unternahm mit den Kindern Ausflüge nach Paris.',
        explanationAr:
          'صحيح: قضت جوليا وقتاً مع الأطفال في باريس أيضاً.',
      },
      {
        number: 54,
        statement:
          'Es gab am Anfang Momente, in denen sich Julia der Gastfamilie nicht zugehörig fühlte.',
        solution: false,
        question:
          'Hast du dich in den ersten Wochen manchmal wie eine Fremde in der Gastfamilie gefühlt?',
        answer:
          'Zum Glück kein einziges Mal: Die Familie hat mich vom ersten Abend an so herzlich aufgenommen, dass ich mich sofort vollkommen zugehörig fühlte.',
        evidenceQuote:
          'dass ich mich sofort vollkommen zugehörig fühlte',
        explanationDe:
          'Falsch: Sie fühlte sich von Beginn an voll in die Familie integriert.',
        explanationAr:
          'خطأ: شعرت بالانتماء التام للعائلة المضيفة منذ اليوم الأول.',
      },
      {
        number: 55,
        statement:
          'Julia lernt im Sprachkurs mehr Französisch als durch den Kontakt mit der Gastfamilie.',
        solution: false,
        question:
          'Hat dir der formale Sprachkurs mehr gebracht als die täglichen Gespräche zu Hause?',
        answer:
          'Nein, im Alltag mit den Eltern und Kindern habe ich unendlich viel mehr Französisch gelernt als in den paar Stunden Sprachkurs.',
        evidenceQuote:
          'im Alltag mit den Eltern und Kindern habe ich unendlich viel mehr Französisch gelernt als in den paar Stunden Sprachkurs',
        explanationDe:
          'Falsch: Sie lernt vor allem im Alltag mit der Gastfamilie, nicht mehr im Sprachkurs.',
        explanationAr:
          'خطأ: تعلمت الفرنسية من التحدث اليومي مع العائلة أكثر بكثير من دورة اللغة.',
      },
    ],
  },

  // =========================================================================
  // 17 Carina (Key: 46 R, 47 F, 48 R, 49 R, 50 F, 51 F, 52 F, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 17,
    tocTitle: 'Carina',
    subtitleAr: 'الممثلة الشابة كارينا · التمثيل والمدرسة وتصوير الأفلام',
    guestName: 'Carina',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Der Berufseinstieg ist in anderen Ländern nicht leicht.',
        solution: true,
        question:
          'Carina, du hast schon an internationalen Castings teilgenommen. Ist der Start als junge Schauspielerin im Ausland einfacher als hier?',
        answer:
          'Überhaupt nicht: Der Berufseinstieg ist in anderen Ländern genauso hart und alles andere als leicht, weil dort noch mehr Talente konkurrieren.',
        evidenceQuote:
          'Der Berufseinstieg ist in anderen Ländern genauso hart und alles andere als leicht',
        explanationDe:
          'Richtig: Carina bestätigt, dass der Berufseinstieg im Ausland nicht leicht ist.',
        explanationAr:
          'صحيح: تؤكد كارينا أن بداية المسار المهني في بلدان أخرى ليست سهلة.',
      },
      {
        number: 47,
        statement: 'Carina ist ihr Beruf wichtiger als ihr Privatleben.',
        solution: false,
        question:
          'Steht die Schauspielkarriere für dich über Familie und Freunden?',
        answer:
          'Nein, mein Privatleben, meine Freunde und meine Familie stehen für mich ganz klar an erster Stelle – der Beruf kommt erst danach.',
        evidenceQuote:
          'mein Privatleben, meine Freunde und meine Familie stehen für mich ganz klar an erster Stelle',
        explanationDe:
          'Falsch: Ihr Privatleben ist ihr wichtiger als der Beruf.',
        explanationAr:
          'خطأ: حياتها الخاصة وعائلتها أهم لديها من عملها.',
      },
      {
        number: 48,
        statement: 'Carina hat sich der Agentur mit einem Film präsentiert.',
        solution: true,
        question:
          'Wie hast du deine erste Schauspielagentur auf dich aufmerksam gemacht?',
        answer:
          'Ich habe zu Hause einen kurzen Bewerbungsfilm gedreht und mich damit direkt bei der Agentur vorgestellt.',
        evidenceQuote:
          'habe zu Hause einen kurzen Bewerbungsfilm gedreht und mich damit direkt bei der Agentur vorgestellt',
        explanationDe:
          'Richtig: Sie bewarb sich mit einem selbstgedrehten Film bei der Agentur.',
        explanationAr:
          'صحيح: قدّمت نفسها للوكالة من خلال فيلم قصير صوّرته خصيصاً.',
      },
      {
        number: 49,
        statement:
          'Carina musste für einen Film ihr Gewicht stark verändern.',
        solution: true,
        question:
          'Hast du dich für eine Rolle schon einmal körperlich drastisch umstellen müssen?',
        answer:
          'Ja, für ein historisches Drama musste ich unter ärztlicher Aufsicht innerhalb weniger Monate mein Gewicht sehr stark reduzieren.',
        evidenceQuote:
          'musste ich unter ärztlicher Aufsicht innerhalb weniger Monate mein Gewicht sehr stark reduzieren',
        explanationDe:
          'Richtig: Für eine Filmrolle musste sie ihr Gewicht stark verändern.',
        explanationAr:
          'صحيح: اضطرت لتغيير وزنها بشكل كبير من أجل دور في فيلم.',
      },
      {
        number: 50,
        statement:
          'Carina macht lieber gefühlvolle Filme als Action-Filme.',
        solution: false,
        question:
          'Spielst du am liebsten ruhige, gefühlvolle Liebesdramen statt Action-Szenen?',
        answer:
          'Eigentlich genau umgekehrt: Ich liebe Bewegung, Stunts und Tempo – Action-Filme machen mir deutlich mehr Spaß als reine gefühlvolle Dramen.',
        evidenceQuote:
          'Action-Filme machen mir deutlich mehr Spaß als reine gefühlvolle Dramen',
        explanationDe:
          'Falsch: Sie bevorzugt Action-Filme gegenüber rein gefühlvollen Filmen.',
        explanationAr:
          'خطأ: تستمتع بأفلام الحركة والإثارة أكثر من الأفلام العاطفية الهادئة.',
      },
      {
        number: 51,
        statement:
          'Wegen der vielen Fehlstunden hatte Carina Probleme mit dem Direktor der Schule.',
        solution: false,
        question:
          'Gab es Ärger mit dem Schulleiter, wenn du wegen Dreharbeiten wochenlang fehltest?',
        answer:
          'Nein, unser Direktor war extrem verständnisvoll und hat mich immer unterstützt, solange meine Noten stimmten.',
        evidenceQuote:
          'unser Direktor war extrem verständnisvoll und hat mich immer unterstützt',
        explanationDe:
          'Falsch: Sie hatte keine Probleme mit dem Direktor; er unterstützte sie.',
        explanationAr:
          'خطأ: لم تواجه مشكلات مع مدير المدرسة بل كان متفهماً وداعماً لها.',
      },
      {
        number: 52,
        statement:
          'Carinas Eltern haben ihre Tochter von Anfang an unterstützt.',
        solution: false,
        question:
          'Waren deine Eltern gleich beim allerersten Casting begeistert?',
        answer:
          'Am Anfang leider überhaupt nicht: Meine Eltern waren sehr skeptisch und wollten erst, dass ich die Schule abschließe, bevor sie mich später doch unterstützten.',
        evidenceQuote:
          'Meine Eltern waren sehr skeptisch und wollten erst, dass ich die Schule abschließe',
        explanationDe:
          'Falsch: Anfangs waren ihre Eltern skeptisch und unterstützten sie nicht sofort.',
        explanationAr:
          'خطأ: لم يدعمها والداها منذ البداية بل كانا مترددين في أول الأمر.',
      },
      {
        number: 53,
        statement:
          'Carina findet den Wechsel zwischen Schule und Drehterminen nicht leicht.',
        solution: true,
        question:
          'Wie gelingt dir der ständige Spagat zwischen Matheunterricht und Filmset?',
        answer:
          'Ganz ehrlich, der ständige Wechsel zwischen Schule und Drehterminen fällt mir überhaupt nicht leicht und kostet viel Energie.',
        evidenceQuote:
          'der ständige Wechsel zwischen Schule und Drehterminen fällt mir überhaupt nicht leicht',
        explanationDe:
          'Richtig: Der Wechsel zwischen Schule und Drehterminen ist für sie schwierig.',
        explanationAr:
          'صحيح: تجد كارينا التنقل المستمر بين المدرسة ومواعيد التصوير أمراً صعباً.',
      },
      {
        number: 54,
        statement: 'Bei Dialogen darf man auch selbst etwas erfinden.',
        solution: true,
        question:
          'Muss jedes einzelne Wort aus dem Drehbuch stur auswendig aufgesagt werden?',
        answer:
          'Nein, viele Regisseure freuen sich sogar, wenn man bei Dialogen spontan improvisiert und selbst etwas Passendes erfindet.',
        evidenceQuote:
          'wenn man bei Dialogen spontan improvisiert und selbst etwas Passendes erfindet',
        explanationDe:
          'Richtig: Bei Dialogen ist eigenes Improvisieren bzw. Erfinden erlaubt.',
        explanationAr:
          'صحيح: يُسمح للممثلين بالارتجال وابتكار بعض العبارات في الحوارات.',
      },
      {
        number: 55,
        statement:
          'Carina empfiehlt, sich andere Schauspieler im Theater und in Filmen anzusehen.',
        solution: true,
        question:
          'Was können junge Nachwuchstalente tun, um ihr eigenes Spiel zu verbessern?',
        answer:
          'Mein bester Tipp ist: Schaut euch so oft wie möglich andere Schauspieler im Theater und in guten Filmen an – davon lernt man enorm viel.',
        evidenceQuote:
          'Schaut euch so oft wie möglich andere Schauspieler im Theater und in guten Filmen an',
        explanationDe:
          'Richtig: Sie empfiehlt, andere Schauspieler auf der Bühne und im Film zu beobachten.',
        explanationAr:
          'صحيح: تنصح بمشاهدة الممثلين الآخرين في المسرح والأفلام للتعلم منهم.',
      },
    ],
  },

  // =========================================================================
  // 18 Carina · 1 (MOD) (Key: 46 R, 47 F, 48 R, 49 R, 50 F, 51 F, 52 F, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 18,
    tocTitle: 'Carina · 1',
    subtitleAr: 'كارينا · النسخة المعدّلة 1 · التمثيل والدراسة',
    guestName: 'Carina',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Der Berufseinstieg ist in anderen Ländern nicht leicht.',
        solution: true,
        question:
          'Carina, ist es im Ausland leichter, als junge Schauspielerin Fuß zu fassen?',
        answer:
          'Nein, auch in anderen Ländern ist der Berufseinstieg keineswegs leicht, sondern mit enormem Druck verbunden.',
        evidenceQuote:
          'auch in anderen Ländern ist der Berufseinstieg keineswegs leicht',
        explanationDe: 'Richtig: Der Berufseinstieg im Ausland ist nicht leicht.',
        explanationAr: 'صحيح: دخول المجال المهني في دول أخرى ليس سهلاً.',
      },
      {
        number: 47,
        statement: 'Carina ist ihr Beruf wichtiger als ihr Privatleben.',
        solution: false,
        question: 'Ordnen Sie Ihr Privatleben komplett Ihrer Filmkarriere unter?',
        answer:
          'Auf keinen Fall: Zeit mit Familie und Freunden ist mir deutlich wichtiger als jeder Filmvertrag.',
        evidenceQuote:
          'Zeit mit Familie und Freunden ist mir deutlich wichtiger als jeder Filmvertrag',
        explanationDe: 'Falsch: Das Privatleben ist ihr wichtiger als der Beruf.',
        explanationAr: 'خطأ: حياتها الخاصة أهم لديها من مهنتها.',
      },
      {
        number: 48,
        statement:
          'Carina hat bei der Agentur mit einem Videofilm Interesse geweckt.',
        solution: true,
        question: 'Wie wurden die Agenten erstmals auf Sie aufmerksam?',
        answer:
          'Ich schickte der Agentur einen kurzen selbst aufgenommenen Videofilm, der sofort großes Interesse weckte.',
        evidenceQuote:
          'schickte der Agentur einen kurzen selbst aufgenommenen Videofilm, der sofort großes Interesse weckte',
        explanationDe: 'Richtig: Sie weckte mit einem Videofilm das Interesse der Agentur.',
        explanationAr: 'صحيح: لفتت انتباه الوكالة عبر مقطع فيديو أرسلته إليهم.',
      },
      {
        number: 49,
        statement: 'Carina hat für einen Film eine Diät gemacht.',
        solution: true,
        question: 'Mussten Sie für eine Rolle auch schon eine strenge Diät einhalten?',
        answer:
          'Ja, für die Rolle einer Langstreckenläuferin habe ich über mehrere Wochen eine strenge Diät gemacht.',
        evidenceQuote: 'habe ich über mehrere Wochen eine strenge Diät gemacht',
        explanationDe: 'Richtig: Für eine Filmrolle hielt sie eine Diät ein.',
        explanationAr: 'صحيح: اتبعت حمية غذائية صارمة من أجل دور سينمائي.',
      },
      {
        number: 50,
        statement:
          'Carina macht lieber gefühlvolle Filme als Action-Filme.',
        solution: false,
        question: 'Bevorzugen Sie ruhige Gefühlsfilme statt schneller Action-Produktionen?',
        answer:
          'Nein, ich drehe viel lieber temporeiche Action-Filme als klassische gefühlvolle Romanzen.',
        evidenceQuote:
          'drehe viel lieber temporeiche Action-Filme als klassische gefühlvolle Romanzen',
        explanationDe: 'Falsch: Sie mag Action-Filme lieber als gefühlvolle Filme.',
        explanationAr: 'خطأ: تفضل أفلام الحركة أكثر من الأفلام العاطفية.',
      },
      {
        number: 51,
        statement:
          'Wegen der vielen Fehlstunden hatte Carina Probleme mit dem Direktor der Schule.',
        solution: false,
        question: 'Hat der Schulleiter Ihnen wegen der Fehlzeiten Steine in den Weg gelegt?',
        answer:
          'Nein, im Gegenteil: Mit dem Direktor gab es nie Probleme, er hat meine Beurlaubungen immer wohlwollend genehmigt.',
        evidenceQuote: 'Mit dem Direktor gab es nie Probleme',
        explanationDe: 'Falsch: Es gab keine Konflikte mit dem Schulleiter.',
        explanationAr: 'خطأ: لم تواجه أي مشكلة مع مدير المدرسة.',
      },
      {
        number: 52,
        statement:
          'Carinas Eltern haben ihre Tochter von Anfang an unterstützt.',
        solution: false,
        question: 'Haben Ihre Eltern diesen Wunsch sofort vom ersten Tag an gefördert?',
        answer:
          'Nein, anfangs waren meine Eltern strikt dagegen und ließen sich erst viel später überzeugen.',
        evidenceQuote: 'anfangs waren meine Eltern strikt dagegen',
        explanationDe: 'Falsch: Ihre Eltern waren am Anfang dagegen.',
        explanationAr: 'خطأ: عارض والداها الفكرة في البداية ولم يدعماها فوراً.',
      },
      {
        number: 53,
        statement:
          'Carina hat beim Wechsel zwischen Schule und Drehterminen Schwierigkeiten.',
        solution: true,
        question: 'Fällt Ihnen das ständige Umschalten zwischen Klassenzimmer und Filmset schwer?',
        answer:
          'Ja, genau dieser ständige Wechsel zwischen Schule und Drehterminen bereitet mir tatsächlich große Schwierigkeiten.',
        evidenceQuote:
          'dieser ständige Wechsel zwischen Schule und Drehterminen bereitet mir tatsächlich große Schwierigkeiten',
        explanationDe: 'Richtig: Der Wechsel zwischen Schule und Dreharbeiten macht ihr Schwierigkeiten.',
        explanationAr: 'صحيح: تواجه صعوبات حقيقية عند التنقل بين المدرسة ومواعيد التصوير.',
      },
      {
        number: 54,
        statement: 'Bei Dialogen darf man auch selbst etwas erfinden.',
        solution: true,
        question: 'Bleibt bei Filmdialogen Raum für eigene Formulierungen?',
        answer:
          'Ja, oft ermutigt uns die Regie sogar dazu, bei Dialogen frei etwas Eigenes zu erfinden.',
        evidenceQuote: 'bei Dialogen frei etwas Eigenes zu erfinden',
        explanationDe: 'Richtig: Schauspieler dürfen bei Dialogen auch selbst etwas erfinden.',
        explanationAr: 'صحيح: يُسمح بابتكار جمل خاصة أثناء الحوارات.',
      },
      {
        number: 55,
        statement:
          'Carina empfiehlt, sich andere Schauspieler im Theater und in Filmen anzusehen.',
        solution: true,
        question: 'Welchen Tipp geben Sie anderen Jugendlichen mit Schauspielwunsch?',
        answer:
          'Ich empfehle unbedingt, so viele andere Schauspieler im Theater und im Kino wie möglich genau zu beobachten.',
        evidenceQuote:
          'so viele andere Schauspieler im Theater und im Kino wie möglich genau zu beobachten',
        explanationDe: 'Richtig: Sie rät, sich andere Schauspieler im Theater und in Filmen anzusehen.',
        explanationAr: 'صحيح: تنصح بمشاهدة ومراقبة الممثلين الآخرين في المسرح والأفلام.',
      },
    ],
  },

  // =========================================================================
  // 19 Carina · 2 (MOD) (Key: 46 F, 47 F, 48 F, 49 F, 50 F, 51 F, 52 F, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 19,
    tocTitle: 'Carina · 2',
    subtitleAr: 'كارينا · النسخة المعدّلة 2 · قرارات الأدوار وهوليوود',
    guestName: 'Carina',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Carina träumt davon, in Hollywood Filme zu drehen.',
        solution: false,
        question: 'Carina, ist es dein größter Traum, eines Tages nach Hollywood zu gehen?',
        answer:
          'Überhaupt nicht! Hollywood reizt mich gar nicht; ich möchte lieber in europäischen Filmproduktionen arbeiten.',
        evidenceQuote: 'Hollywood reizt mich gar nicht; ich möchte lieber in europäischen Filmproduktionen arbeiten',
        explanationDe: 'Falsch: Carina träumt nicht von Hollywood, sondern bevorzugt europäische Filme.',
        explanationAr: 'خطأ: لا تحلم بالعمل في هوليوود بل تفضل الإنتاجات الأوروبية.',
      },
      {
        number: 47,
        statement: 'Für Carina steht ihr Beruf an erster Stelle.',
        solution: false,
        question: 'Kommt der Beruf in deinem Leben vor allem anderen?',
        answer:
          'Nein, an erster Stelle stehen immer meine Familie und meine Gesundheit – niemals der Beruf.',
        evidenceQuote: 'an erster Stelle stehen immer meine Familie und meine Gesundheit – niemals der Beruf',
        explanationDe: 'Falsch: Familie und Gesundheit sind ihr wichtiger als der Beruf.',
        explanationAr: 'خطأ: عائلتها وصحتها في المرتبة الأولى وليس عملها.',
      },
      {
        number: 48,
        statement: 'Carina hat sich der Agentur mit einem Film präsentiert.',
        solution: false,
        question: 'Hast du dich damals mit einem Bewerbungsfilm bei deiner Agentur beworben?',
        answer:
          'Nein, ein Film war gar nicht nötig: Die Agentin hat mich zufällig live bei einer Schultheater-Aufführung entdeckt.',
        evidenceQuote: 'Die Agentin hat mich zufällig live bei einer Schultheater-Aufführung entdeckt',
        explanationDe: 'Falsch: In dieser Variante wurde sie beim Schultheater entdeckt, nicht durch einen Film.',
        explanationAr: 'خطأ: لم تتقدم بفيلم، بل اكتشفتها وكيلة المواهب في عرض مسرحي مدرسي.',
      },
      {
        number: 49,
        statement: 'Carina musste für einen Film ihr Gewicht stark verändern.',
        solution: false,
        question: 'Musstest du für eine Filmrolle schon einmal extrem zu- oder abnehmen?',
        answer:
          'Nein, so etwas musste ich zum Glück noch nie machen und würde das aus Gesundheitsgründen auch ablehnen.',
        evidenceQuote: 'so etwas musste ich zum Glück noch nie machen',
        explanationDe: 'Falsch: Sie musste ihr Gewicht für keinen Film stark verändern.',
        explanationAr: 'خطأ: لم تضطر يوماً لتغيير وزنها بشكل كبير من أجل فيلم.',
      },
      {
        number: 50,
        statement: 'Carina macht lieber gefühlvolle Filme als Action-Filme.',
        solution: false,
        question: 'Liegen dir gefühlvolle Melodramen mehr als Action-Filme?',
        answer:
          'Nein, ich habe keinen Favoriten in Richtung gefühlvoller Filme; spannende Krimis und Action begeistern mich deutlich mehr.',
        evidenceQuote: 'spannende Krimis und Action begeistern mich deutlich mehr',
        explanationDe: 'Falsch: Sie mag Action und Krimis lieber als gefühlvolle Filme.',
        explanationAr: 'خطأ: تفضل أفلام الحركة والجريمة أكثر من الأفلام العاطفية.',
      },
      {
        number: 51,
        statement:
          'Wegen der vielen Fehlstunden hatte Carina Probleme mit dem Direktor der Schule.',
        solution: false,
        question: 'Gab es wegen deiner Fehlzeiten Konflikte mit dem Schulleiter?',
        answer:
          'Nein, unser Direktor stand immer voll hinter mir, sodass es keinerlei Probleme gab.',
        evidenceQuote: 'sodass es keinerlei Probleme gab',
        explanationDe: 'Falsch: Es gab keine Probleme mit dem Direktor.',
        explanationAr: 'خطأ: لم تكن هناك أي مشكلات مع مدير المدرسة.',
      },
      {
        number: 52,
        statement: 'Carinas Eltern haben ihre Tochter von Anfang an unterstützt.',
        solution: false,
        question: 'Fanden deine Eltern deinen Wunsch von Anfang an großartig?',
        answer:
          'Nein, zuerst hatten meine Eltern große Bedenken und unterstützten mich erst nach meinem ersten Erfolg.',
        evidenceQuote: 'zuerst hatten meine Eltern große Bedenken',
        explanationDe: 'Falsch: Anfangs hatten ihre Eltern große Bedenken.',
        explanationAr: 'خطأ: كانت لدى والديها تحفظات كبيرة في البداية.',
      },
      {
        number: 53,
        statement:
          'Carina findet den Wechsel zwischen Schule und Drehterminen nicht immer problemlos.',
        solution: true,
        question: 'Klappt der Wechsel zwischen Schulbank und Drehterminen immer reibungslos?',
        answer:
          'Leider nicht: Der Wechsel zwischen Schule und Drehterminen ist oft stressig und keineswegs immer problemlos.',
        evidenceQuote: 'ist oft stressig und keineswegs immer problemlos',
        explanationDe: 'Richtig: Der Wechsel gelingt nicht immer problemlos.',
        explanationAr: 'صحيح: التنقل بين المدرسة والتصوير ليس سلساً دائماً.',
      },
      {
        number: 54,
        statement: 'Bei Dialogen darf man auch selbst etwas erfinden.',
        solution: true,
        question: 'Darfst du beim Drehen eigene Sätze in Dialoge einbauen?',
        answer:
          'Ja, gerade bei natürlichen Gesprächen darf man in Dialogen gern spontan selbst etwas erfinden.',
        evidenceQuote: 'darf man in Dialogen gern spontan selbst etwas erfinden',
        explanationDe: 'Richtig: Eigene Ergänzungen in Dialogen sind erlaubt.',
        explanationAr: 'صحيح: يُسمح بابتكار وإضافة عبارات خاصة في الحوارات.',
      },
      {
        number: 55,
        statement:
          'Carina würde keine reinen Action-Filmrollen ohne Anspruch spielen.',
        solution: true,
        question: 'Würdest du jede x-beliebige oberflächliche Filmrolle annehmen, solange die Gage stimmt?',
        answer:
          'Nein, das kommt für mich nicht infrage: Reine oberflächliche Rollen ohne inhaltlichen Anspruch würde ich niemals spielen.',
        evidenceQuote:
          'Reine oberflächliche Rollen ohne inhaltlichen Anspruch würde ich niemals spielen',
        explanationDe: 'Richtig: Carina lehnt anspruchslose Rollen ab.',
        explanationAr: 'صحيح: ترفض كارينا أداء أدوار سطحية تفتقر إلى المضمون الفني.',
      },
    ],
  },

  // =========================================================================
  // 20 Frau Schenk (Key: 46 R, 47 F, 48 F, 49 R, 50 F, 51 R, 52 R, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 20,
    tocTitle: 'Frau Schenk',
    subtitleAr: 'السيدة شينك · مديرة بيت شباب حديث في بافاريا',
    guestName: 'Angie Schenk',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Frau Schenk hat kurze blondierte Haare.',
        solution: true,
        question:
          'Frau Schenk, herzlich willkommen! Unsere Hörer sehen Sie ja nicht – vor mir sitzt eine energiegeladene Leiterin mit frecher Kurzhaarfrisur.',
        answer:
          'Ja, genau, meine kurzen blondierten Haare sind mein Markenzeichen – praktisch, wenn es in der Jugendherberge mal hektisch zugeht.',
        evidenceQuote: 'meine kurzen blondierten Haare sind mein Markenzeichen',
        explanationDe: 'Richtig: Frau Schenk hat kurze blondierte Haare.',
        explanationAr: 'صحيح: لدى السيدة شينك شعر قصير مصبوغ بالأشقر.',
      },
      {
        number: 47,
        statement: 'Angie ist der Künstlername von Frau Schenk.',
        solution: false,
        question: 'Alle nennen Sie Angie – ist das Ihr früherer Künstlername?',
        answer:
          'Nein, kein Künstlername: Ich heiße einfach Angelika und werde schon seit meiner Kindheit von allen kurz Angie genannt.',
        evidenceQuote: 'kein Künstlername: Ich heiße einfach Angelika und werde schon seit meiner Kindheit von allen kurz Angie genannt',
        explanationDe: 'Falsch: Angie ist ihr Spitzname (von Angelika), kein Künstlername.',
        explanationAr: 'خطأ: «أنجي» هو مجرد اسم تدليل من أنجيليكا وليس اسماً فنياً.',
      },
      {
        number: 48,
        statement:
          'Frau Schenk lebt seit etwas mehr als zwei Jahren in Bayern.',
        solution: false,
        question: 'Sind Sie erst vor gut zwei Jahren nach Bayern gezogen?',
        answer:
          'Oh nein, viel länger! Ich lebe schon seit fast zehn Jahren in Bayern und leite diese Jugendherberge seit zwei Jahren.',
        evidenceQuote: 'Ich lebe schon seit fast zehn Jahren in Bayern',
        explanationDe: 'Falsch: Sie lebt seit fast zehn Jahren in Bayern, nicht erst seit gut zwei Jahren.',
        explanationAr: 'خطأ: تعيش في بافاريا منذ ما يقارب عشر سنوات وليس منذ عامين فقط.',
      },
      {
        number: 49,
        statement:
          'Der Interviewer hat keine guten Erinnerungen an seine Aufenthalte in Jugendherbergen.',
        solution: true,
        question:
          'Wenn ich ganz ehrlich bin, habe ich selbst ziemlich schreckliche Erinnerungen an eiskalte Waschräume und hartes Brot in Jugendherbergen aus meiner Schulzeit – ist das heute noch so?',
        answer:
          'Haha, genau diese schlechten Erinnerungen höre ich von vielen Erwachsenen, aber heute haben moderne Jugendherbergen Hotelkomfort mit eigenem Bad.',
        evidenceQuote: 'genau diese schlechten Erinnerungen höre ich von vielen Erwachsenen',
        explanationDe: 'Richtig: Der Interviewer schildert seine schlechten Erinnerungen an frühere Jugendherbergen.',
        explanationAr: 'صحيح: يذكر المذيع أن ذكرياته القديمة عن بيوت الشباب كانت سيئة.',
      },
      {
        number: 50,
        statement:
          'Auch in der modernen Jugendherberge von Frau Schenk gibt es Schlafräume mit mehr als zehn Betten.',
        solution: false,
        question: 'Gibt es bei Ihnen noch die riesigen Schlafsäle mit zwölf oder sechzehn Betten?',
        answer:
          'Nein, die Zeiten sind endgültig vorbei: Unsere größten Zimmer sind Vier- oder maximal Sechsbettzimmer; Räume mit mehr als zehn Betten existieren bei uns gar nicht mehr.',
        evidenceQuote: 'Räume mit mehr als zehn Betten existieren bei uns gar nicht mehr',
        explanationDe: 'Falsch: Ihre moderne Jugendherberge hat höchstens Sechsbettzimmer.',
        explanationAr: 'خطأ: لا توجد غرف بأكثر من عشرة أسرّة، فأكبر الغرف تضم أربعة أو ستة أسرّة فقط.',
      },
      {
        number: 51,
        statement:
          'Nur bei Schulklassen achtet man auf Geschlechtertrennung in den Schlafräumen.',
        solution: true,
        question: 'Wie streng wird heute bei Jungen und Mädchen getrennt geschlafen?',
        answer:
          'Familien und erwachsene Gruppen teilen sich Zimmer flexibel auf, aber bei Schulklassen achten wir strikt auf getrennte Schlafräume für Mädchen und Jungen.',
        evidenceQuote: 'bei Schulklassen achten wir strikt auf getrennte Schlafräume für Mädchen und Jungen',
        explanationDe: 'Richtig: Geschlechtertrennung wird nur bei Schulklassen strikt beachtet.',
        explanationAr: 'صحيح: يُراعى الفصل بين الجنسين في غرف النوم فقط لدى الرحلات المدرسية.',
      },
      {
        number: 52,
        statement:
          'Das Angebot an Speisen wird auf die Wünsche der Gäste zugeschnitten.',
        solution: true,
        question: 'Müssen heute alle dasselbe Einheitsmenü essen?',
        answer:
          'Überhaupt nicht: Ob vegetarisch, vegan oder kulturelle Wünsche – unsere Küche stimmt das Speisenangebot ganz gezielt auf die Wünsche der jeweiligen Gruppen ab.',
        evidenceQuote: 'unsere Küche stimmt das Speisenangebot ganz gezielt auf die Wünsche der jeweiligen Gruppen ab',
        explanationDe: 'Richtig: Das Essen wird individuell an die Gästewünsche angepasst.',
        explanationAr: 'صحيح: يتم تكييف قائمة الطعام وفق رغبات واحتياجات النزلاء.',
      },
      {
        number: 53,
        statement:
          'Schüler aus ländlichen Regionen sind meist unproblematische Gäste.',
        solution: true,
        question: 'Merken Sie im Verhalten einen Unterschied zwischen verschiedenen Schulklassen?',
        answer:
          'Aus meiner Erfahrung sind Klassen aus ländlichen Regionen meistens besonders höfliche und unproblematische Gäste.',
        evidenceQuote: 'Klassen aus ländlichen Regionen meistens besonders höfliche und unproblematische Gäste',
        explanationDe: 'Richtig: Schüler vom Land gelten laut Frau Schenk meist als unkompliziert.',
        explanationAr: 'صحيح: يكون طلاب المناطق الريفية عادةً نزلاء مهذبين ولا يسببون مشكلات.',
      },
      {
        number: 54,
        statement:
          'Das Reiten zählt zu dem Sportprogramm der Jugendherberge.',
        solution: false,
        question: 'Gehört Reiten direkt zum hauseigenen Sportangebot Ihrer Jugendherberge?',
        answer:
          'Nein, wir bieten Klettern, Kanufahren und Bogenschießen an; ein eigenes Reitprogramm haben wir nicht.',
        evidenceQuote: 'ein eigenes Reitprogramm haben wir nicht',
        explanationDe: 'Falsch: Reiten gehört nicht zum Sportprogramm ihrer Jugendherberge.',
        explanationAr: 'خطأ: لا يدخل ركوب الخيل ضمن البرنامج الرياضي لبيت الشباب.',
      },
      {
        number: 55,
        statement:
          'Frau Schenk muss für ihre Dienstwohnung 800 € bezahlen.',
        solution: false,
        question: 'Zahlen Sie für Ihre Dienstwohnung auf dem Gelände 800 Euro Miete?',
        answer:
          'Nein, so viel zum Glück nicht: Die Dienstwohnung ist stark vergünstigt und kostet mich nur rund 350 Euro im Monat.',
        evidenceQuote: 'kostet mich nur rund 350 Euro im Monat',
        explanationDe: 'Falsch: Sie zahlt deutlich weniger als 800 € für ihre Dienstwohnung.',
        explanationAr: 'خطأ: تدفع نحو 350 يورو شهرياً فقط لسكنها الوظيفي وليس 800 يورو.',
      },
    ],
  },

  // =========================================================================
  // 21 Frau Schenk (MOD) (Key: 46 R, 47 F, 48 F, 49 R, 50 F, 51 R, 52 R, 53 R, 54 F, 55 F)
  // =========================================================================
  {
    topicNumber: 21,
    tocTitle: 'Frau Schenk',
    subtitleAr: 'السيدة شينك (النسخة المعدّلة) · إدارة بيت الشباب',
    guestName: 'Angie Schenk',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Frau Schenk hat kurze blondierte Haare.',
        solution: true,
        question: 'Frau Schenk, Ihre kurzen blondierten Haare fallen sofort auf – immer flott unterwegs?',
        answer:
          'Ja, meine kurzen blondierten Haare trage ich seit Jahren, die passen perfekt zu meinem lebhaften Job.',
        evidenceQuote: 'meine kurzen blondierten Haare trage ich seit Jahren',
        explanationDe: 'Richtig: Frau Schenk hat kurze blondierte Haare.',
        explanationAr: 'صحيح: لدى السيدة شينك شعر قصير أشقر.',
      },
      {
        number: 47,
        statement: 'Angie ist der Künstlername von Frau Schenk.',
        solution: false,
        question: 'Haben Sie früher auf der Bühne den Künstlernamen Angie benutzt?',
        answer:
          'Nein, Angie ist bloß die alltägliche Kurzform meines Vornamens Angelika, kein Künstlername.',
        evidenceQuote: 'Angie ist bloß die alltägliche Kurzform meines Vornamens Angelika, kein Künstlername',
        explanationDe: 'Falsch: Angie ist kein Künstlername, sondern ihr Rufname.',
        explanationAr: 'خطأ: «أنجي» هو اختصار لاسمها الحقيقي وليس اسماً فنياً.',
      },
      {
        number: 48,
        statement: 'Frau Schenk lebt seit etwas mehr als zwei Jahren in Bayern.',
        solution: false,
        question: 'Wohnen Sie erst seit gut zwei Jahren in Bayern?',
        answer:
          'Nein, in Bayern lebe ich bereits seit über neun Jahren; erst seit zwei Jahren leite ich dieses Haus.',
        evidenceQuote: 'in Bayern lebe ich bereits seit über neun Jahren',
        explanationDe: 'Falsch: Sie wohnt schon über neun Jahre in Bayern.',
        explanationAr: 'خطأ: تسكن في بافاريا منذ أكثر من تسع سنوات.',
      },
      {
        number: 49,
        statement:
          'Der Interviewer hat keine guten Erinnerungen an seine Aufenthalte in Jugendherbergen.',
        solution: true,
        question:
          'Ich gestehe offen, meine eigenen Erinnerungen an Jugendherbergen waren leider miserabel – graue Decken und strenge Regeln. Ist das heute anders?',
        answer:
          'Ja, genau diese negativen Erinnerungen haben fast alle Gäste Ihrer Generation, bis sie unsere modernen Zimmer sehen.',
        evidenceQuote: 'genau diese negativen Erinnerungen haben fast alle Gäste Ihrer Generation',
        explanationDe: 'Richtig: Der Interviewer erinnert sich ungern an seine früheren Aufenthalte.',
        explanationAr: 'صحيح: ذكريات المذيع عن بيوت الشباب سلبية جداً.',
      },
      {
        number: 50,
        statement:
          'Auch in der modernen Jugendherberge von Frau Schenk gibt es Schlafräume mit mehr als zehn Betten.',
        solution: false,
        question: 'Gibt es bei Ihnen noch große Säle mit über zehn Betten?',
        answer:
          'Nein, wir haben längst umgebaut; mehr als sechs Betten stehen in keinem unserer Zimmer.',
        evidenceQuote: 'mehr als sechs Betten stehen in keinem unserer Zimmer',
        explanationDe: 'Falsch: Kein Zimmer hat mehr als sechs Betten.',
        explanationAr: 'خطأ: لا توجد أي غرفة تضم أكثر من ستة أسرّة.',
      },
      {
        number: 51,
        statement:
          'Mädchen und Jungen müssen in verschiedenen Schlafräumen schlafen.',
        solution: true,
        question: 'Gelten bei Schulgruppen feste Regeln für die Zimmerverteilung?',
        answer:
          'Selbstverständlich: Bei Schulklassen müssen Mädchen und Jungen immer in verschiedenen Schlafräumen übernachten.',
        evidenceQuote: 'müssen Mädchen und Jungen immer in verschiedenen Schlafräumen übernachten',
        explanationDe: 'Richtig: Mädchen und Jungen schlafen getrennt.',
        explanationAr: 'صحيح: يجب أن ينام الأولاد والبنات في غرف نوم منفصلة.',
      },
      {
        number: 52,
        statement:
          'In der Jugendherberge wird das Essen den Wünschen der Gästegruppen angepasst.',
        solution: true,
        question: 'Richten Sie sich beim Essensplan nach den jeweiligen Gruppen?',
        answer:
          'Ja, wir sprechen den Menüplan vorher ab und passen das Essen flexibel an die Wünsche jeder Gästegruppe an.',
        evidenceQuote: 'passen das Essen flexibel an die Wünsche jeder Gästegruppe an',
        explanationDe: 'Richtig: Das Essen wird auf die Wünsche der Gruppen abgestimmt.',
        explanationAr: 'صحيح: يُعدّل الطعام حسب رغبات المجموعات النزيلة.',
      },
      {
        number: 53,
        statement:
          'Schüler aus ländlichen Regionen verhalten sich in der Regel anständig.',
        solution: true,
        question: 'Wie erleben Sie Schulklassen, die vom Land zu Ihnen kommen?',
        answer:
          'Schüler aus ländlichen Regionen verhalten sich in aller Regel ausgesprochen anständig und respektvoll.',
        evidenceQuote: 'verhalten sich in aller Regel ausgesprochen anständig und respektvoll',
        explanationDe: 'Richtig: Schüler aus ländlichen Regionen benehmen sich meist anständig.',
        explanationAr: 'صحيح: يتصرف طلاب المناطق الريفية عادةً بأدب واحترام.',
      },
      {
        number: 54,
        statement: 'Reiten ist Teil des Sportangebots der Jugendherberge.',
        solution: false,
        question: 'Können die Kinder bei Ihnen im Haus auch Reitstunden buchen?',
        answer:
          'Nein, Reiten gehört nicht zu unserem Sportangebot; dafür haben wir einen Klettergarten und Beachvolleyball.',
        evidenceQuote: 'Reiten gehört nicht zu unserem Sportangebot',
        explanationDe: 'Falsch: Reiten ist nicht Bestandteil des Sportangebots.',
        explanationAr: 'خطأ: ركوب الخيل ليس جزءاً من البرنامج الرياضي لبيت الشباب.',
      },
      {
        number: 55,
        statement: 'Frau Schenk muss für ihre Dienstwohnung 800 € bezahlen.',
        solution: false,
        question: 'Kostet die Dienstwohnung Sie monatlich 800 Euro?',
        answer:
          'Nein, zum Glück zahlen wir deutlich weniger – etwa 350 Euro inklusive Nebenkosten.',
        evidenceQuote: 'zahlen wir deutlich weniger – etwa 350 Euro inklusive Nebenkosten',
        explanationDe: 'Falsch: Die Dienstwohnung kostet nicht 800 €, sondern etwa 350 €.',
        explanationAr: 'خطأ: لا تدفع 800 يورو بل نحو 350 يورو فقط.',
      },
    ],
  },

  // =========================================================================
  // 22 Herr Karimov (Key: 46 F, 47 R, 48 F, 49 F, 50 R, 51 F, 52 F, 53 R, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 22,
    tocTitle: 'Herr Karimov',
    subtitleAr: 'السيد كريموف · منصة تبادل المساعدة بين الجيران ZEITPLAN',
    guestName: 'Herr Karimov',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Herr Karimov hat vor sechs Jahren die Internetplattform ZEITPLAN gegründet.',
        solution: false,
        question:
          'Herr Karimov, stimmt es, dass Sie die Nachbarschaftsplattform ZEITPLAN vor sechs Jahren ins Leben gerufen haben?',
        answer:
          'Nein, da gab es die Plattform schon längst: Ich bin erst vor sechs Jahren als Mitglied eingetreten; gegründet wurde ZEITPLAN schon vor über zwölf Jahren von einer Bürgerinitiative.',
        evidenceQuote:
          'Ich bin erst vor sechs Jahren als Mitglied eingetreten; gegründet wurde ZEITPLAN schon vor über zwölf Jahren',
        explanationDe:
          'Falsch: Herr Karimov gründete die Plattform nicht, sondern trat ihr vor sechs Jahren bei.',
        explanationAr:
          'خطأ: لم يؤسس السيد كريموف المنصة بل انضم إليها قبل ست سنوات.',
      },
      {
        number: 47,
        statement:
          'Die Mitglieder bekommen für ihre Hilfe ein Stundenguthaben.',
        solution: true,
        question: 'Wie funktioniert die Bezahlung bei ZEITPLAN genau?',
        answer:
          'Geld fließt bei uns gar nicht: Für jede geleistete Hilfsstunde erhalten die Mitglieder ein Stundenguthaben auf ihrem Zeitkonto, das sie später selbst einlösen können.',
        evidenceQuote:
          'Für jede geleistete Hilfsstunde erhalten die Mitglieder ein Stundenguthaben auf ihrem Zeitkonto',
        explanationDe:
          'Richtig: Hilfeleistungen werden als Stundenguthaben verbucht.',
        explanationAr:
          'صحيح: يحصل الأعضاء على رصيد ساعات مقابل مساعدتهم بدلاً من المال.',
      },
      {
        number: 48,
        statement: 'Herr Karimov hatte ein eigenes Handwerksunternehmen.',
        solution: false,
        question: 'Waren Sie früher selbstständig mit einem eigenen Handwerksbetrieb?',
        answer:
          'Nein, ich war mein ganzes Berufsleben lang angestellter Techniker in einer Fabrik und hatte nie ein eigenes Handwerksunternehmen.',
        evidenceQuote:
          'war mein ganzes Berufsleben lang angestellter Techniker in einer Fabrik und hatte nie ein eigenes Handwerksunternehmen',
        explanationDe: 'Falsch: Er war angestellter Techniker und hatte keinen eigenen Betrieb.',
        explanationAr: 'خطأ: كان تقنياً موظفاً في مصنع ولم يمتلك شركة حرفية خاصة.',
      },
      {
        number: 49,
        statement:
          'Nach dem Umzug aufs Land war er auf die Hilfe der Nachbarn angewiesen.',
        solution: false,
        question: 'Haben Sie nach einem Umzug aufs Land dringend Nachbarschaftshilfe gebraucht?',
        answer:
          'Nein, ich wohne schon seit dreißig Jahren mitten in der Stadt und bin nie aufs Land gezogen.',
        evidenceQuote: 'ich wohne schon seit dreißig Jahren mitten in der Stadt und bin nie aufs Land gezogen',
        explanationDe: 'Falsch: Er ist nie aufs Land gezogen, sondern lebt seit Jahrzehnten in der Stadt.',
        explanationAr: 'خطأ: لم ينتقل إلى الريف إطلاقاً بل يعيش في المدينة منذ ثلاثين عاماً.',
      },
      {
        number: 50,
        statement:
          'Manchmal erwarten Mitglieder keine Gegenleistung für ihre Arbeit.',
        solution: true,
        question: 'Wird tatsächlich jede einzelne Minute streng gegengerechnet?',
        answer:
          'Nicht immer: Manche Mitglieder helfen bei Kleinigkeiten einfach aus Freundschaft und verzichten bewusst auf jede Gegenleistung oder Zeitgutschrift.',
        evidenceQuote:
          'verzichten bewusst auf jede Gegenleistung oder Zeitgutschrift',
        explanationDe: 'Richtig: Gelegentlich helfen Mitglieder ohne eine Gegenleistung zu erwarten.',
        explanationAr: 'صحيح: يساعد بعض الأعضاء أحياناً دون انتظار أي مقابل أو رصيد ساعات.',
      },
      {
        number: 51,
        statement:
          'Meistens brauchen alleinstehende Frauen Herrn Karimovs Hilfe.',
        solution: false,
        question: 'Sind es fast immer alleinstehende Frauen, die Sie um Unterstützung bitten?',
        answer:
          'Nein, das ist völlig gemischt: Junge Familien, Studierende, ältere Ehepaare und alleinstehende Männer melden sich genauso häufig wie Frauen.',
        evidenceQuote:
          'Junge Familien, Studierende, ältere Ehepaare und alleinstehende Männer melden sich genauso häufig wie Frauen',
        explanationDe: 'Falsch: Seine Hilfe wird von ganz unterschiedlichen Personengruppen genutzt.',
        explanationAr: 'خطأ: لا تقتصر مساعدته على النساء العازبات بل تشمل العائلات والطلاب وكبار السن والرجال أيضاً.',
      },
      {
        number: 52,
        statement:
          'Viele Menschen sehen im ZEITPLAN eine Konkurrenz zu Handwerksbetrieben.',
        solution: false,
        question: 'Beschweren sich lokale Handwerker häufig, dass ZEITPLAN ihnen Aufträge wegnimmt?',
        answer:
          'Kaum jemand sieht darin eine Konkurrenz, denn wir übernehmen nur kleine Alltagsdienste wie Regale aufbauen oder Rasenmähen – für echte Handwerksarbeiten rufen auch wir Fachbetriebe.',
        evidenceQuote: 'Kaum jemand sieht darin eine Konkurrenz',
        explanationDe: 'Falsch: Die Plattform gilt kaum als Konkurrenz für Fachbetriebe.',
        explanationAr: 'خطأ: لا يرى الناس في المنصة منافسة للشركات الحرفية لأنها تقتصر على مساعدات يومية بسيطة.',
      },
      {
        number: 53,
        statement: 'Herr Karimov erledigt nicht so gerne Büroarbeit.',
        solution: true,
        question: 'Übernehmen Sie im Verein eigentlich auch gern die Buchhaltung und den Papierkram?',
        answer:
          'Um ehrlich zu sein: Ich repariere viel lieber Fahrräder oder Lampen – Büroarbeit und Formulare erledige ich wirklich nicht besonders gerne.',
        evidenceQuote: 'Büroarbeit und Formulare erledige ich wirklich nicht besonders gerne',
        explanationDe: 'Richtig: Herr Karimov macht Büroarbeit ungern.',
        explanationAr: 'صحيح: لا يحب السيد كريموف الأعمال المكتبية ويفضّل الأعمال اليدوية.',
      },
      {
        number: 54,
        statement:
          'Wer sich bei der Nachbarschaftshilfe einbringen möchte, muss sich persönlich vorstellen.',
        solution: true,
        question: 'Kann man sich einfach anonym online registrieren und sofort loslegen?',
        answer:
          'Nein, Vertrauen ist das Wichtigste: Wer bei uns mitmachen will, muss zuerst einmal persönlich zum Kennenlerngespräch vorbeikommen.',
        evidenceQuote: 'Wer bei uns mitmachen will, muss zuerst einmal persönlich zum Kennenlerngespräch vorbeikommen',
        explanationDe: 'Richtig: Eine persönliche Vorstellung ist für neue Mitglieder Pflicht.',
        explanationAr: 'صحيح: يشترط الحضور والتعارف الشخصي لكل من يرغب في الانضمام.',
      },
      {
        number: 55,
        statement: 'Herr Karimov brauchte vorübergehend einen Chauffeur.',
        solution: true,
        question: 'Haben Sie selbst eigentlich auch schon einmal Ihr eigenes Zeitguthaben genutzt?',
        answer:
          'Ja, nach einer Knieoperation durfte ich sechs Wochen nicht Auto fahren und brauchte vorübergehend jemanden, der mich als Chauffeur zu Arztterminen fuhr.',
        evidenceQuote:
          'brauchte vorübergehend jemanden, der mich als Chauffeur zu Arztterminen fuhr',
        explanationDe: 'Richtig: Nach einer Operation nutzte er zeitweise einen Fahrer.',
        explanationAr: 'صحيح: احتاج مؤقتاً إلى سائق يوصله لمواعيد الطبيب بعد عملية في ركبته.',
      },
    ],
  },

  // =========================================================================
  // 23 MARKUS (Key: 46 F, 47 R, 48 F, 49 R, 50 R, 51 F, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 23,
    tocTitle: 'MARKUS',
    subtitleAr: 'ماركوس · البحث العلمي في جامعة أمريكية بعد الدراسة في بون',
    guestName: 'Markus',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Markus ist schon während des Studiums an eine amerikanische Universität gegangen.',
        solution: false,
        question: 'Markus, bist du damals noch während deines Grundstudiums in die USA gewechselt?',
        answer:
          'Nein, ich habe mein gesamtes Studium komplett in Deutschland abgeschlossen und bin erst nach dem Diplom an eine amerikanische Universität gegangen.',
        evidenceQuote:
          'habe mein gesamtes Studium komplett in Deutschland abgeschlossen und bin erst nach dem Diplom an eine amerikanische Universität gegangen',
        explanationDe: 'Falsch: Er ging erst nach dem Studienabschluss in die USA.',
        explanationAr: 'خطأ: سافر إلى الجامعة الأمريكية بعد إنهاء دراسته في ألمانيا وليس أثنائها.',
      },
      {
        number: 47,
        statement:
          'Markus wollte in einem besonders erfolgreichen Team mitarbeiten.',
        solution: true,
        question: 'Warum fiel deine Wahl ausgerechnet auf diese Forschungsgruppe in Kalifornien?',
        answer:
          'Mein klares Ziel war es, Teil eines international besonders erfolgreichen und renommierten Forschungsteams zu werden.',
        evidenceQuote:
          'Teil eines international besonders erfolgreichen und renommierten Forschungsteams zu werden',
        explanationDe: 'Richtig: Er suchte gezielt die Mitarbeit in einem sehr erfolgreichen Team.',
        explanationAr: 'صحيح: أراد العمل ضمن فريق بحثي ناجح ومتميز عالمياً.',
      },
      {
        number: 48,
        statement:
          'Um eine Stelle in einer amerikanischen Forschergruppe zu bekommen, muss man viel Glück haben.',
        solution: false,
        question: 'Braucht man in erster Linie eine riesige Portion Glück für so eine Stelle?',
        answer:
          'Nein, Glück spielt da kaum eine Rolle: Entscheidend sind überzeugende Fachkenntnisse, gute Empfehlungen und klare Forschungsideen.',
        evidenceQuote: 'Glück spielt da kaum eine Rolle: Entscheidend sind überzeugende Fachkenntnisse',
        explanationDe: 'Falsch: Nicht Glück, sondern Qualifikation und Fachwissen sind entscheidend.',
        explanationAr: 'خطأ: الحظ لا يلعب دوراً كبيراً بل الكفاءة العلمية والتوصيات الجيدة.',
      },
      {
        number: 49,
        statement: 'Markus befindet sich zwischen Ausbildung und Beruf.',
        solution: true,
        question: 'Wo stehst du karrieremäßig genau mit deiner aktuellen Forschungszeit?',
        answer:
          'Ich bin genau in der Übergangsphase zwischen akademischer Ausbildung und dem späteren festen Einstieg ins Berufsleben.',
        evidenceQuote: 'in der Übergangsphase zwischen akademischer Ausbildung und dem späteren festen Einstieg ins Berufsleben',
        explanationDe: 'Richtig: Er steht in der Übergangsphase zwischen Ausbildung und Beruf.',
        explanationAr: 'صحيح: يمر ماركوس حالياً بمرحلة انتقالية بين الدراسة والعمل المهني.',
      },
      {
        number: 50,
        statement:
          'Das Studium in Bonn hat Markus sehr gut auf den Auslandsaufenthalt vorbereitet.',
        solution: true,
        question: 'Konntest du mit dem Wissen aus deiner Studienzeit in Bonn im US-Labor mithalten?',
        answer:
          'Absolut! Mein Studium in Bonn war fachlich so fundiert, dass es mich hervorragend auf die anspruchsvolle Arbeit im Ausland vorbereitet hat.',
        evidenceQuote:
          'Mein Studium in Bonn war fachlich so fundiert, dass es mich hervorragend auf die anspruchsvolle Arbeit im Ausland vorbereitet hat',
        explanationDe: 'Richtig: Das Bonner Studium bereitete ihn sehr gut vor.',
        explanationAr: 'صحيح: أعدّته دراسته في بون بشكل ممتاز للعمل والبحث في الخارج.',
      },
      {
        number: 51,
        statement:
          'Markus hatte nach der Ankunft in den USA sehr viele Schwierigkeiten.',
        solution: false,
        question: 'War die Eingewöhnung direkt nach deiner Ankunft in den Vereinigten Staaten sehr holprig?',
        answer:
          'Gar nicht: Die Universität hat mir bei Wohnung, Konto und Behörden geholfen, sodass ich nach der Ankunft kaum Schwierigkeiten hatte.',
        evidenceQuote: 'sodass ich nach der Ankunft kaum Schwierigkeiten hatte',
        explanationDe: 'Falsch: Der Start in den USA verlief weitgehend problemlos.',
        explanationAr: 'خطأ: لم يواجه صعوبات كثيرة بعد وصوله بفضل مساعدة الجامعة.',
      },
      {
        number: 52,
        statement:
          'Markus ist immer noch sehr nervös in der fremden Umgebung.',
        solution: false,
        question: 'Fühlst du dich im fremden Alltag drüben noch immer angespannt und unsicher?',
        answer:
          'Überhaupt nicht mehr: Nach den ersten paar Wochen habe ich mich völlig eingelebt und fühle mich dort inzwischen pudelwohl.',
        evidenceQuote: 'habe ich mich völlig eingelebt und fühle mich dort inzwischen pudelwohl',
        explanationDe: 'Falsch: Er ist nicht mehr nervös, sondern fühlt sich sehr wohl.',
        explanationAr: 'خطأ: لم يعد متوتراً بل تأقلم تماماً ويشعر براحة كبيرة.',
      },
      {
        number: 53,
        statement: 'Markus ist mit den Arbeitsbedingungen zufrieden.',
        solution: true,
        question: 'Wie findest du Ausstattung, Atmosphäre und Arbeitsbedingungen im Labor?',
        answer:
          'Die Geräte sind hochmodern, die Hierarchien flach – ich bin mit den Arbeitsbedingungen rundum zufrieden.',
        evidenceQuote: 'ich bin mit den Arbeitsbedingungen rundum zufrieden',
        explanationDe: 'Richtig: Er ist mit den Arbeitsbedingungen sehr zufrieden.',
        explanationAr: 'صحيح: يشعر ماركوس برضا تام عن ظروف العمل في المختبر.',
      },
      {
        number: 54,
        statement:
          'Markus befürwortet es nicht, dass sich Studenten in den USA früh auf ihren zukünftigen Beruf festlegen müssen.',
        solution: false,
        question: 'Findest du es schlecht, dass US-Studierende sich angeblich extrem früh auf einen Beruf festlegen müssen?',
        answer:
          'Das stimmt so gar nicht: In den USA ist das Bachelorstudium im Gegenteil sehr breit angelegt, sodass man sich dort erst spät festlegen muss – und genau das finde ich gut.',
        evidenceQuote:
          'In den USA ist das Bachelorstudium im Gegenteil sehr breit angelegt, sodass man sich dort erst spät festlegen muss',
        explanationDe: 'Falsch: US-Studenten müssen sich eben nicht früh festlegen.',
        explanationAr: 'خطأ: الدراسة في أمريكا واسعة ولا تُجبر الطلاب على التخصص المهني المبكر.',
      },
      {
        number: 55,
        statement:
          'Für Markus ist es ein Vorteil, dass er in Deutschland Referate und Vorträge halten musste.',
        solution: true,
        question: 'Hat dir eine bestimmte Fähigkeit aus deutschen Seminaren im Ausland besonders geholfen?',
        answer:
          'Ja, enorm! Dass ich in Deutschland ständig Referate und wissenschaftliche Vorträge halten musste, ist hier bei Kongressen ein riesiger Vorteil für mich.',
        evidenceQuote:
          'Dass ich in Deutschland ständig Referate und wissenschaftliche Vorträge halten musste, ist hier bei Kongressen ein riesiger Vorteil',
        explanationDe: 'Richtig: Seine Vortragserfahrung aus Deutschland bringt ihm große Vorteile.',
        explanationAr: 'صحيح: اعتياده على تقديم العروض والمحاضرات في ألمانيا يمنحه ميزة كبيرة في الخارج.',
      },
    ],
  },

  // =========================================================================
  // 24 Markus (MOD) (Key: 46 F, 47 R, 48 F, 49 R, 50 R, 51 F, 52 F, 53 R, 54 F, 55 R)
  // =========================================================================
  {
    topicNumber: 24,
    tocTitle: 'Markus',
    subtitleAr: 'ماركوس (النسخة المعدّلة) · الاستفادة من خبرات الدراسة في أمريكا',
    guestName: 'Markus',
    moderatorLabel: 'Moderatorin',
    items: [
      {
        number: 46,
        statement:
          'Markus ist schon während des Studiums an eine amerikanische Universität gegangen.',
        solution: false,
        question: 'Markus, bist du schon vor deinem Studienabschluss in die USA gewechselt?',
        answer:
          'Nein, ich habe erst meinen Abschluss in Deutschland gemacht und bin danach in die USA gegangen.',
        evidenceQuote: 'habe erst meinen Abschluss in Deutschland gemacht und bin danach in die USA gegangen',
        explanationDe: 'Falsch: Er wechselte erst nach dem Abschluss in die USA.',
        explanationAr: 'خطأ: سافر إلى أمريكا بعد التخرج وليس أثناء الدراسة.',
      },
      {
        number: 47,
        statement:
          'Markus wollte in einem besonders erfolgreichen Team mitarbeiten.',
        solution: true,
        question: 'Was war dein wichtigstes Motiv für den Wechsel an diese US-Uni?',
        answer:
          'Ich wollte unbedingt in einem weltweit besonders erfolgreichen Forschungsteam mitarbeiten.',
        evidenceQuote: 'in einem weltweit besonders erfolgreichen Forschungsteam mitarbeiten',
        explanationDe: 'Richtig: Er wollte Teil eines sehr erfolgreichen Teams werden.',
        explanationAr: 'صحيح: أراد الانضمام إلى فريق بحثي ناجح جداً.',
      },
      {
        number: 48,
        statement:
          'Um eine Stelle in einer amerikanischen Forschergruppe zu bekommen, muss man viel Glück haben.',
        solution: false,
        question: 'Ist eine solche Forschungsstelle reine Glückssache?',
        answer:
          'Nein, wer fachlich überzeugt und gut vernetzt ist, braucht kein großes Glück.',
        evidenceQuote: 'wer fachlich überzeugt und gut vernetzt ist, braucht kein großes Glück',
        explanationDe: 'Falsch: Leistung und Qualifikation zählen, nicht bloßes Glück.',
        explanationAr: 'خطأ: الكفاءة والتأهيل هما الأساس وليس الحظ.',
      },
      {
        number: 49,
        statement: 'Markus befindet sich zwischen Ausbildung und Beruf.',
        solution: true,
        question: 'Wie würdest du deine derzeitige Phase beruflich einordnen?',
        answer:
          'Ich befinde mich genau zwischen dem Abschluss meiner Ausbildung und der ersten regulären Berufsposition.',
        evidenceQuote: 'genau zwischen dem Abschluss meiner Ausbildung und der ersten regulären Berufsposition',
        explanationDe: 'Richtig: Er steht zwischen Ausbildung und Beruf.',
        explanationAr: 'صحيح: يقف حالياً بين مرحلة التعليم وبداية العمل الوظيفي.',
      },
      {
        number: 50,
        statement:
          'Markus profitiert in Amerika von Erfahrungen, die er während des Studiums gesammelt hat.',
        solution: true,
        question: 'Helfen dir die Erfahrungen aus deinem deutschen Studium im amerikanischen Forschungsalltag?',
        answer:
          'Ja, jeden Tag: Ich profitiere hier in Amerika enorm von all den Labor- und Seminarerfahrungen aus meinem Studium.',
        evidenceQuote: 'profitiere hier in Amerika enorm von all den Labor- und Seminarerfahrungen aus meinem Studium',
        explanationDe: 'Richtig: Er zieht großen Nutzen aus seinen Studienerfahrungen.',
        explanationAr: 'صحيح: يستفيد كثيراً في أمريكا من الخبرات التي اكتسبها خلال دراسته.',
      },
      {
        number: 51,
        statement:
          'Markus hatte nach der Ankunft in den USA sehr viele Schwierigkeiten.',
        solution: false,
        question: 'Hattest du nach der Landung in den USA viele Probleme im Alltag?',
        answer:
          'Nein, alles verlief dank der großartigen Hilfe der Kollegen viel einfacher als gedacht.',
        evidenceQuote: 'alles verlief dank der großartigen Hilfe der Kollegen viel einfacher als gedacht',
        explanationDe: 'Falsch: Er hatte nach seiner Ankunft kaum Schwierigkeiten.',
        explanationAr: 'خطأ: سارت الأمور بسلاسة دون صعوبات تُذكر.',
      },
      {
        number: 52,
        statement:
          'Markus ist immer noch sehr nervös in der fremden Umgebung.',
        solution: false,
        question: 'Bist du in der neuen Umgebung noch immer aufgeregt oder verunsichert?',
        answer:
          'Gar nicht mehr – ich kenne die Stadt gut und fühle mich mittlerweile ganz wie zu Hause.',
        evidenceQuote: 'fühle mich mittlerweile ganz wie zu Hause',
        explanationDe: 'Falsch: Er hat sich eingelebt und ist nicht mehr nervös.',
        explanationAr: 'خطأ: لم يعد متوتراً بل يشعر وكأنه في وطنه.',
      },
      {
        number: 53,
        statement: 'Markus ist mit den Arbeitsbedingungen zufrieden.',
        solution: true,
        question: 'Stimmen die Rahmenbedingungen in deinem amerikanischen Institut?',
        answer:
          'Ja, die Ausstattung und Zusammenarbeit sind erstklassig; ich bin mit den Arbeitsbedingungen sehr zufrieden.',
        evidenceQuote: 'ich bin mit den Arbeitsbedingungen sehr zufrieden',
        explanationDe: 'Richtig: Er ist mit den Arbeitsbedingungen zufrieden.',
        explanationAr: 'صحيح: هو راضٍ جداً عن ظروف العمل.',
      },
      {
        number: 54,
        statement:
          'Markus befürwortet es nicht, dass sich Studenten in den USA früh auf ihren zukünftigen Beruf festlegen müssen.',
        solution: false,
        question: 'Kritisierst du, dass amerikanische Studierende sich zu früh auf einen festen Beruf festlegen müssen?',
        answer:
          'Im Gegenteil, das System ist dort sehr flexibel – man legt sich erst spät fest, was mir persönlich sehr gefällt.',
        evidenceQuote: 'man legt sich erst spät fest, was mir persönlich sehr gefällt',
        explanationDe: 'Falsch: In den USA legt man sich erst spät fest, nicht früh.',
        explanationAr: 'خطأ: النظام الجامعي الأمريكي مرن ولا يجبر الطلاب على التخصص المبكر.',
      },
      {
        number: 55,
        statement:
          'Für Markus ist es ein Vorteil, dass er in Deutschland Referate und Vorträge halten musste.',
        solution: true,
        question: 'Zahlt sich die deutsche Seminar-Tradition mit vielen Referaten für dich aus?',
        answer:
          'Definitiv! Die Übung durch unzählige Referate und Vorträge in Deutschland verschafft mir heute bei Präsentationen einen echten Vorteil.',
        evidenceQuote: 'verschafft mir heute bei Präsentationen einen echten Vorteil',
        explanationDe: 'Richtig: Die Erfahrung mit Referaten und Vorträgen ist ein klarer Vorteil.',
        explanationAr: 'صحيح: تمنحه خبرته في تقديم العروض التقديمية في ألمانيا ميزة واضحة.',
      },
    ],
  },

  // =========================================================================
  // 25 Roland · Spielen (Key: 46 F, 47 R, 48 R, 49 R, 50 F, 51 F, 52 R, 53 F, 54 R, 55 R)
  // =========================================================================
  {
    topicNumber: 25,
    tocTitle: 'Roland · Spielen',
    subtitleAr: 'رولاند فونشمان · مدرب نادي فيكتوريا كولن لكرة القدم',
    guestName: 'Roland Wünschmann',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Roland Wünschmann arbeitet Vollzeit als Fußballtrainer bei Viktoria Köln.',
        solution: false,
        question:
          'Herr Wünschmann, sind Sie bei Viktoria Köln hauptberuflich in Vollzeit als Trainer angestellt?',
        answer:
          'Nein, ich habe einen regulären Hauptberuf in einer Firma und trainiere Viktoria Köln ehrenamtlich nach Feierabend.',
        evidenceQuote:
          'ich habe einen regulären Hauptberuf in einer Firma und trainiere Viktoria Köln ehrenamtlich nach Feierabend',
        explanationDe:
          'Falsch: Er arbeitet nicht Vollzeit als Trainer, sondern ehrenamtlich neben seinem Beruf.',
        explanationAr:
          'خطأ: لا يعمل مدرباً بدوام كامل بل يتطوع للتدريب بعد انتهاء وظيفته الأساسية.',
      },
      {
        number: 47,
        statement:
          'Viktoria Köln möchte nicht nur gegen Mannschaften aus der Verbandsliga spielen.',
        solution: true,
        question:
          'Reicht es dem Verein, dauerhaft gegen die bekannten Teams aus der Verbandsliga anzutreten?',
        answer:
          'Unser klares Ziel ist es, sportlich höher zu kommen und künftig nicht nur gegen Mannschaften aus der Verbandsliga zu spielen.',
        evidenceQuote:
          'künftig nicht nur gegen Mannschaften aus der Verbandsliga zu spielen',
        explanationDe:
          'Richtig: Der Verein will sich weiterentwickeln und gegen höherklassige Teams spielen.',
        explanationAr:
          'صحيح: يطمح النادي للصعود وعدم الاكتفاء بمواجهة فرق دوري Verbandsliga فقط.',
      },
      {
        number: 48,
        statement:
          'Zu Beginn dieser Saison hat ein Spieler Viktoria Köln verlassen.',
        solution: true,
        question: 'Gab es vor dem Saisonstart Abgänge im Kader?',
        answer:
          'Unser Team blieb fast komplett zusammen; lediglich ein einziger Spieler hat Viktoria Köln zu Beginn dieser Saison verlassen.',
        evidenceQuote:
          'lediglich ein einziger Spieler hat Viktoria Köln zu Beginn dieser Saison verlassen',
        explanationDe:
          'Richtig: Genau ein Spieler verließ den Verein zum Saisonbeginn.',
        explanationAr: 'صحيح: غادر لاعب واحد فقط النادي في بداية هذا الموسم.',
      },
      {
        number: 49,
        statement:
          'Neue Spieler kommen bei Viktoria Köln immer aus der eigenen Jugendmannschaft.',
        solution: true,
        question: 'Kaufen Sie für neue Positionen teure Spieler aus anderen Städten ein?',
        answer:
          'Nein, unsere Philosophie ist eindeutig: Neue Spieler rücken bei uns immer direkt aus der eigenen Jugendmannschaft in die erste Elf nach.',
        evidenceQuote:
          'Neue Spieler rücken bei uns immer direkt aus der eigenen Jugendmannschaft in die erste Elf nach',
        explanationDe:
          'Richtig: Neuzugänge stammen stets aus der eigenen Jugendabteilung.',
        explanationAr: 'صحيح: يأتي اللاعبون الجدد دائماً من فريق الشباب التابع للنادي نفسه.',
      },
      {
        number: 50,
        statement:
          'Die Mannschaft von Viktoria Köln hat Schwächen in der Abwehr.',
        solution: false,
        question: 'Macht Ihnen die Defensive in dieser Saison Sorgen?',
        answer:
          'Überhaupt nicht: Gerade unsere Abwehr steht bombenfest und hat die wenigsten Gegentore der gesamten Liga kassiert.',
        evidenceQuote: 'Gerade unsere Abwehr steht bombenfest und hat die wenigsten Gegentore der gesamten Liga kassiert',
        explanationDe: 'Falsch: Die Abwehr ist eine große Stärke der Mannschaft.',
        explanationAr: 'خطأ: خط الدفاع قوي جداً وتلقى أقل عدد من الأهداف في الدوري.',
      },
      {
        number: 51,
        statement:
          'Roland Wünschmann wagt die Prognose, dass in dieser Saison der 1. FC Mönchengladbach Meister wird.',
        solution: false,
        question: 'Tippen Sie darauf, dass der 1. FC Mönchengladbach am Ende den Titel holt?',
        answer:
          'So eine Prognose gebe ich nicht ab – die Liga ist extrem ausgeglichen, da kann ich keinen sicheren Meister vorhersagen.',
        evidenceQuote: 'So eine Prognose gebe ich nicht ab',
        explanationDe: 'Falsch: Er lehnt eine Meisterschaftsprognose ab.',
        explanationAr: 'خطأ: يرفض إطلاق أي توقع حول بطل الدوري هذا الموسم.',
      },
      {
        number: 52,
        statement:
          'Roland Wünschmann kann seinen Beruf und sein Ehrenamt als Fußballtrainer problemlos miteinander vereinbaren.',
        solution: true,
        question: 'Lassen sich Hauptberuf und Traineramt zeitlich gut unter einen Hut bringen?',
        answer:
          'Dank meines flexiblen Arbeitgebers klappt das wunderbar: Ich kann Beruf und Ehrenamt als Trainer völlig problemlos miteinander vereinbaren.',
        evidenceQuote:
          'Ich kann Beruf und Ehrenamt als Trainer völlig problemlos miteinander vereinbaren',
        explanationDe: 'Richtig: Die Vereinbarkeit von Beruf und Ehrenamt gelingt problemlos.',
        explanationAr: 'صحيح: يستطيع التوفيق بسلاسة بين وظيفته وعمله التطوعي كمدرب.',
      },
      {
        number: 53,
        statement:
          'Auch die Frau von Roland Wünschmann engagiert sich im Fußball.',
        solution: false,
        question: 'Ist Ihre Ehefrau auch aktiv im Fußballverein tätig?',
        answer:
          'Nein, meine Frau unterstützt mich zwar seelisch, aber für Fußball interessiert sie sich selbst gar nicht und engagiert sich lieber im Chor.',
        evidenceQuote: 'für Fußball interessiert sie sich selbst gar nicht',
        explanationDe: 'Falsch: Seine Frau engagiert sich nicht im Fußball.',
        explanationAr: 'خطأ: زوجته ليست مهتمة بكرة القدم ولا تشارك في أنشطتها.',
      },
      {
        number: 54,
        statement:
          'Der Vereinsvorstand schätzt Herrn Wünschmanns Arbeit.',
        solution: true,
        question: 'Spüren Sie Rückhalt von der Vereinsführung?',
        answer:
          'Auf jeden Fall: Der Vereinsvorstand steht geschlossen hinter mir und schätzt meine Arbeit sehr.',
        evidenceQuote: 'Der Vereinsvorstand steht geschlossen hinter mir und schätzt meine Arbeit sehr',
        explanationDe: 'Richtig: Der Vorstand schätzt seine Trainerarbeit.',
        explanationAr: 'صحيح: تقدر إدارة النادي عمله وتدعمه بقوة.',
      },
      {
        number: 55,
        statement:
          'Roland Wünschmann ist mit der bisherigen Nachwuchsförderung des Vereins zufrieden.',
        solution: true,
        question: 'Wie bewerten Sie die Jugendarbeit im Verein bisher?',
        answer:
          'Unsere Jugendtrainer leisten erstklassige Arbeit – ich bin mit der bisherigen Nachwuchsförderung rundum zufrieden.',
        evidenceQuote: 'ich bin mit der bisherigen Nachwuchsförderung rundum zufrieden',
        explanationDe: 'Richtig: Er ist mit der Nachwuchsförderung zufrieden.',
        explanationAr: 'صحيح: يعبر عن رضاه التام عن رعاية المواهب الشابة في النادي.',
      },
    ],
  },

  // =========================================================================
  // 26 Roland · aufsteigen (Key: 46 F, 47 F, 48 R, 49 R, 50 F, 51 F, 52 R, 53 F, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 26,
    tocTitle: 'Roland · aufsteigen',
    subtitleAr: 'رولاند · الصعود في الدوري (النسخة الثانية)',
    guestName: 'Roland Wünschmann',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Roland Wünschmann spielt selbst bei Viktoria Köln Fußball.',
        solution: false,
        question: 'Stehen Sie bei Viktoria Köln selbst noch als aktiver Spieler auf dem Rasen?',
        answer:
          'Nein, meine aktive Zeit als Spieler ist lange vorbei; ich stehe nur noch als Trainer an der Seitenlinie.',
        evidenceQuote: 'ich stehe nur noch als Trainer an der Seitenlinie',
        explanationDe: 'Falsch: Er ist Trainer und spielt nicht mehr selbst mit.',
        explanationAr: 'خطأ: لم يعد لاعباً بل يعمل مدرباً فقط على خط التماس.',
      },
      {
        number: 47,
        statement:
          'Viktoria Köln möchte am Ende der Spielsaison aufsteigen.',
        solution: false,
        question: 'Ist der sofortige Aufstieg am Ende dieser Spielsaison Ihr erklärtes Ziel?',
        answer:
          'Nein, das wäre zu früh: In dieser Saison wollen wir uns einfach in der oberen Tabellenhälfte stabilisieren, an einen Aufstieg denken wir noch nicht.',
        evidenceQuote: 'an einen Aufstieg denken wir noch nicht',
        explanationDe: 'Falsch: Ein Aufstieg am Ende dieser Saison ist nicht das Ziel.',
        explanationAr: 'خطأ: لا يفكر النادي بالصعود في نهاية هذا الموسم بعد.',
      },
      {
        number: 48,
        statement:
          'Zu Beginn dieser Saison hat ein Spieler Viktoria Köln verlassen.',
        solution: true,
        question: 'Hat jemand die Mannschaft zum Saisonstart verlassen?',
        answer:
          'Ja, genau ein Spieler ist zum Saisonbeginn berufsbedingt weggezogen und hat uns verlassen.',
        evidenceQuote: 'genau ein Spieler ist zum Saisonbeginn berufsbedingt weggezogen und hat uns verlassen',
        explanationDe: 'Richtig: Ein Spieler verließ die Mannschaft zu Saisonbeginn.',
        explanationAr: 'صحيح: غادر لاعب واحد الفريق في مطلع الموسم.',
      },
      {
        number: 49,
        statement:
          'Neue Spieler kommen bei Viktoria Köln immer aus der eigenen Jugendmannschaft.',
        solution: true,
        question: 'Woher holen Sie Ersatz, wenn Plätze im Kader frei werden?',
        answer:
          'Bei uns kommen neue Spieler konsequent immer aus der eigenen Jugendmannschaft.',
        evidenceQuote: 'kommen neue Spieler konsequent immer aus der eigenen Jugendmannschaft',
        explanationDe: 'Richtig: Neuzugänge kommen stets aus dem eigenen Nachwuchs.',
        explanationAr: 'صحيح: يُستقطب اللاعبون الجدد دائماً من فريق الشباب بالنادي.',
      },
      {
        number: 50,
        statement:
          'Die Mannschaft von Viktoria Köln hat Schwächen in der Abwehr.',
        solution: false,
        question: 'Kassiert Ihre Abwehr derzeit zu viele Gegentore?',
        answer:
          'Nein, unsere Abwehr ist das Prunkstück der Mannschaft und lässt kaum Chancen zu.',
        evidenceQuote: 'unsere Abwehr ist das Prunkstück der Mannschaft',
        explanationDe: 'Falsch: Die Abwehr arbeitet sehr stark.',
        explanationAr: 'خطأ: الدفاع هو أقوى خطوط الفريق ولا يعاني من ضعف.',
      },
      {
        number: 51,
        statement:
          'Roland Wünschmann wagt die Prognose, dass in dieser Saison der 1. FC Mönchengladbach Meister wird.',
        solution: false,
        question: 'Legen Sie sich auf den 1. FC Mönchengladbach als kommenden Meister fest?',
        answer:
          'Nein, ich halte nichts von voreiligen Prognosen – da lege ich mich sicher nicht fest.',
        evidenceQuote: 'ich halte nichts von voreiligen Prognosen',
        explanationDe: 'Falsch: Er gibt keine Meisterprognose ab.',
        explanationAr: 'خطأ: لا يطلق توقعات مبكرة حول الفريق الفائز بالبطولة.',
      },
      {
        number: 52,
        statement:
          'Roland Wünschmann kann seinen Beruf und sein Ehrenamt als Fußballtrainer problemlos miteinander vereinbaren.',
        solution: true,
        question: 'Gelingt Ihnen der Spagat zwischen Job und Fußballplatz gut?',
        answer:
          'Ja, beides lässt sich dank guter Organisation problemlos miteinander vereinbaren.',
        evidenceQuote: 'lässt sich dank guter Organisation problemlos miteinander vereinbaren',
        explanationDe: 'Richtig: Beruf und Ehrenamt lassen sich problemlos kombinieren.',
        explanationAr: 'صحيح: ينجح في الجمع بين عمله والتدريب دون مشكلات.',
      },
      {
        number: 53,
        statement:
          'Auch die Frau von Roland Wünschmann engagiert sich im Fußball.',
        solution: false,
        question: 'Hilft Ihre Frau ebenfalls im Fußballverein mit?',
        answer:
          'Nein, mit Fußball hat meine Frau nichts am Hut; sie verbringt ihre Freizeit anders.',
        evidenceQuote: 'mit Fußball hat meine Frau nichts am Hut',
        explanationDe: 'Falsch: Seine Frau engagiert sich nicht im Fußball.',
        explanationAr: 'خطأ: زوجته لا تشارك في أي نشاط متعلق بكرة القدم.',
      },
      {
        number: 54,
        statement: 'Der Vereinsvorstand schätzt Herrn Wünschmanns Arbeit.',
        solution: true,
        question: 'Sind die Verantwortlichen im Vorstand zufrieden mit Ihrem Kurs?',
        answer:
          'Ja, wir pflegen ein sehr vertrauensvolles Verhältnis und der Vorstand schätzt meine Arbeit ausdrücklich.',
        evidenceQuote: 'der Vorstand schätzt meine Arbeit ausdrücklich',
        explanationDe: 'Richtig: Der Vorstand schätzt seine Arbeit.',
        explanationAr: 'صحيح: يثمن مجلس إدارة النادي جهوده وعمله.',
      },
      {
        number: 55,
        statement:
          'Roland Wünschmann ist mit der bisherigen Nachwuchsförderung des Vereins noch nicht voll zufrieden.',
        solution: false,
        question: 'Sehen Sie bei der Nachwuchsförderung noch große Defizite, die Sie unzufrieden machen?',
        answer:
          'Nein, ganz im Gegenteil: Ich bin mit unserer bisherigen Nachwuchsförderung bereits vollauf zufrieden.',
        evidenceQuote: 'bin mit unserer bisherigen Nachwuchsförderung bereits vollauf zufrieden',
        explanationDe: 'Falsch: Er ist bereits voll zufrieden mit der Nachwuchsförderung.',
        explanationAr: 'خطأ: هو راضٍ تماماً بالفعل عن مستوى رعاية الناشئين في النادي.',
      },
    ],
  },

  // =========================================================================
  // 27 Roland · einer höheren Lige (Key: 46 F, 47 R, 48 R, 49 F, 50 R, 51 F, 52 F, 53 R, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 27,
    tocTitle: 'Roland · einer höheren Lige',
    subtitleAr: 'رولاند · اللعب في درجة أعلى والتكتيك الجديد',
    guestName: 'Roland Wünschmann',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement: 'Roland Wünschmann spielt selbst bei Viktoria Köln Fußball.',
        solution: false,
        question: 'Herr Wünschmann, schnüren Sie bei Viktoria Köln selbst noch die Fußballschuhe?',
        answer:
          'Nein, ich bin dort ausschließlich als Trainer tätig und spiele nicht mehr selbst mit.',
        evidenceQuote: 'bin dort ausschließlich als Trainer tätig und spiele nicht mehr selbst mit',
        explanationDe: 'Falsch: Er ist Trainer und spielt selbst nicht mit.',
        explanationAr: 'خطأ: يعمل مدرباً فقط ولا يلعب بنفسه.',
      },
      {
        number: 47,
        statement:
          'Viktoria Köln spielt seit Beginn der Saison in einer höheren Liga.',
        solution: true,
        question: 'Herzlichen Glückwunsch noch nachträglich: Ihr Team ist ja frisch aufgestiegen!',
        answer:
          'Danke! Genau, wir spielen seit Beginn dieser Saison endlich in einer höheren Liga und freuen uns über die neue Herausforderung.',
        evidenceQuote: 'wir spielen seit Beginn dieser Saison endlich in einer höheren Liga',
        explanationDe: 'Richtig: Seit Saisonbeginn spielt Viktoria Köln eine Klasse höher.',
        explanationAr: 'صحيح: يلعب الفريق منذ بداية الموسم في درجة دوري أعلى.',
      },
      {
        number: 48,
        statement:
          'Die meisten Spieler der Mannschaft haben schon in der letzten Saison bei Viktoria Köln gespielt.',
        solution: true,
        question: 'Haben Sie nach dem Aufstieg die halbe Mannschaft ausgetauscht?',
        answer:
          'Nein, fast der gesamte Kader blieb zusammen – die allermeisten Spieler haben schon in der letzten Saison bei uns gespielt.',
        evidenceQuote: 'die allermeisten Spieler haben schon in der letzten Saison bei uns gespielt',
        explanationDe: 'Richtig: Der Großteil des Teams war bereits in der Vorsaison dabei.',
        explanationAr: 'صحيح: أغلب لاعبي الفريق لعبوا مع النادي في الموسم الماضي أيضاً.',
      },
      {
        number: 49,
        statement:
          'Neuzugänge kommen bei Viktoria Köln meist aus ganz unterschiedlichen Mannschaften.',
        solution: false,
        question: 'Stammen Ihre neuen Spieler bunt gemischt aus vielen verschiedenen Vereinen?',
        answer:
          'Nein, wir holen kaum externe Spieler; unsere Neuzugänge kommen fast ausnahmslos aus unserer eigenen Jugend.',
        evidenceQuote: 'unsere Neuzugänge kommen fast ausnahmslos aus unserer eigenen Jugend',
        explanationDe: 'Falsch: Neuzugänge kommen fast alle aus der eigenen Jugend.',
        explanationAr: 'خطأ: يأتي اللاعبون الجدد غالباً من فريق الشباب التابع للنادي وليس من فرق مختلفة.',
      },
      {
        number: 50,
        statement:
          'Die Mannschaft von Viktoria Köln möchte in dieser Saison neue Spieltaktiken ausprobieren.',
        solution: true,
        question: 'Bleiben Sie gegen die stärkeren Gegner bei Ihrer alten Taktik?',
        answer:
          'Nein, in der höheren Liga müssen wir variabler werden und möchten in dieser Saison ganz gezielt neue Spieltaktiken ausprobieren.',
        evidenceQuote: 'möchten in dieser Saison ganz gezielt neue Spieltaktiken ausprobieren',
        explanationDe: 'Richtig: Das Team will neue Spieltaktiken testen.',
        explanationAr: 'صحيح: يعتزم الفريق تجربة خطط وتكتيكات لعب جديدة هذا الموسم.',
      },
      {
        number: 51,
        statement:
          'Roland Wünschmann wagt die Prognose, dass in dieser Saison der 1. FC Mönchengladbach Meister wird.',
        solution: false,
        question: 'Sehen Sie den 1. FC Mönchengladbach als sicheren Meister?',
        answer:
          'Nein, eine solche Prognose wage ich auf keinen Fall; die Saison ist noch viel zu lang.',
        evidenceQuote: 'eine solche Prognose wage ich auf keinen Fall',
        explanationDe: 'Falsch: Er lehnt eine Meisterschaftsprognose ab.',
        explanationAr: 'خطأ: يرفض التوقع بفوز فريق معين باللقب.',
      },
      {
        number: 52,
        statement:
          'Roland Wünschmann empfindet sein Ehrenamt oft als Belastung.',
        solution: false,
        question: 'Wird Ihnen die viele ehrenamtliche Arbeit am Abend nicht oft zur Last?',
        answer:
          'Überhaupt nicht: Das Training macht mir riesigen Spaß und ich empfinde mein Ehrenamt niemals als Belastung.',
        evidenceQuote: 'ich empfinde mein Ehrenamt niemals als Belastung',
        explanationDe: 'Falsch: Das Ehrenamt bereitet ihm Freude und ist keine Belastung.',
        explanationAr: 'خطأ: لا يشعر أن عمله التطوعي عبء بل يستمتع به كثيراً.',
      },
      {
        number: 53,
        statement:
          'Roland Wünschmanns Frau engagiert sich für denselben Verein.',
        solution: true,
        question: 'Sieht Ihre Frau Sie bei so vielen Spielen überhaupt noch?',
        answer:
          'Oh ja, wir sehen uns sogar auf dem Sportplatz, denn meine Frau engagiert sich ebenfalls ehrenamtlich bei Viktoria Köln in der Jugendarbeit.',
        evidenceQuote: 'meine Frau engagiert sich ebenfalls ehrenamtlich bei Viktoria Köln',
        explanationDe: 'Richtig: In dieser Variante engagiert sich auch seine Frau bei Viktoria Köln.',
        explanationAr: 'صحيح: تشارك زوجته أيضاً في العمل التطوعي بالنادي نفسه.',
      },
      {
        number: 54,
        statement:
          'Herr Wünschmann und der Vereinsvorstand sind meistens einer Meinung.',
        solution: true,
        question: 'Gibt es häufig Streit mit dem Vorstand über die Ausrichtung?',
        answer:
          'Ganz selten: Der Vereinsvorstand und ich ziehen an einem Strang und sind uns in fast allen Fragen einig.',
        evidenceQuote: 'sind uns in fast allen Fragen einig',
        explanationDe: 'Richtig: Trainer und Vorstand stimmen meistens überein.',
        explanationAr: 'صحيح: يتفق المدرب ومجلس الإدارة في معظم القضايا.',
      },
      {
        number: 55,
        statement:
          'Roland Wünschmann hofft auf Verbesserungen in der Nachwuchsförderung.',
        solution: false,
        question: 'Wünschen Sie sich dringende Reformen in der Jugendarbeit des Klubs?',
        answer:
          'Nein, unsere Nachwuchsförderung läuft bereits vorbildlich – da gibt es derzeit keinen Verbesserungsbedarf.',
        evidenceQuote: 'unsere Nachwuchsförderung läuft bereits vorbildlich – da gibt es derzeit keinen Verbesserungsbedarf',
        explanationDe: 'Falsch: Die Nachwuchsförderung ist bereits vorbildlich.',
        explanationAr: 'خطأ: رعاية الناشئين ممتازة بالفعل ولا يرى حاجة لتعديلات حالياً.',
      },
    ],
  },

  // =========================================================================
  // 28 Die Deutschen machen (Key: 46 F, 47 F, 48 R, 49 F, 50 R, 51 F, 52 F, 53 F, 54 R, 55 F)
  // =========================================================================
  {
    topicNumber: 28,
    tocTitle: 'Die Deutschen machen',
    subtitleAr: 'فنادق الاستجمام والعافية (Wellness-Hotels) وسلوك العطلات',
    guestName: 'Frau Lindner',
    moderatorLabel: 'Moderator',
    items: [
      {
        number: 46,
        statement:
          'Die Deutschen machen zurzeit gerne bis zu drei Wochen oder mehr Urlaub.',
        solution: false,
        question:
          'Frau Lindner, buchen die Deutschen im Moment besonders gern lange Urlaube von drei Wochen oder mehr?',
        answer:
          'Ganz im Gegenteil: Der Trend geht klar zum Kurzurlaub von drei bis vier Tagen; lange Reisen über drei Wochen sind selten geworden.',
        evidenceQuote:
          'Der Trend geht klar zum Kurzurlaub von drei bis vier Tagen; lange Reisen über drei Wochen sind selten geworden',
        explanationDe:
          'Falsch: Deutsche bevorzugen derzeit eher kurze Auszeiten statt dreiwöchiger Urlaube.',
        explanationAr:
          'خطأ: يفضل الألمان حالياً الإجازات القصيرة بدلاً من العطلات الطويلة لثلاثة أسابيع.',
      },
      {
        number: 47,
        statement: 'Viele Wellness-Hotels befinden sich in Großstädten.',
        solution: false,
        question: 'Liegen die meisten Wellness-Hotels zentral in großen Metropolen?',
        answer:
          'Nein, Gäste suchen Ruhe und Natur; deshalb liegen fast alle Wellness-Hotels auf dem Land, im Gebirge oder an der Küste, nicht in Großstädten.',
        evidenceQuote:
          'liegen fast alle Wellness-Hotels auf dem Land, im Gebirge oder an der Küste, nicht in Großstädten',
        explanationDe: 'Falsch: Wellness-Hotels liegen überwiegend im Grünen, nicht in Großstädten.',
        explanationAr: 'خطأ: تقع معظم فنادق الاستجمام في الريف والجبال وليس في المدن الكبرى.',
      },
      {
        number: 48,
        statement:
          'Wellness-Angebote gibt es vor allem in Hotels der gehobenen Kategorie.',
        solution: true,
        question: 'In welcher Hotelklasse findet man echte Wellness-Bereiche am ehesten?',
        answer:
          'Umfangreiche Wellness-Angebote findet man vor allem in Vier- und Fünf-Sterne-Häusern, also in Hotels der gehobenen Kategorie.',
        evidenceQuote:
          'findet man vor allem in Vier- und Fünf-Sterne-Häusern, also in Hotels der gehobenen Kategorie',
        explanationDe: 'Richtig: Wellness-Angebote dominieren in Hotels der gehobenen Kategorie.',
        explanationAr: 'صحيح: تتوفر عروض الاستجمام بالدرجة الأولى في الفنادق الراقية.',
      },
      {
        number: 49,
        statement:
          'Die von den Hotels angebotenen „Pakete“ enthalten in der Regel Vollpension.',
        solution: false,
        question: 'Umfassen die Wellness-Pakete normalerweise komplette Vollpension?',
        answer:
          'Nein, in der Regel buchen Gäste Halbpension mit Frühstück und Abendessen; Vollpension ist in solchen Paketen kaum noch üblich.',
        evidenceQuote:
          'in der Regel buchen Gäste Halbpension mit Frühstück und Abendessen; Vollpension ist in solchen Paketen kaum noch üblich',
        explanationDe: 'Falsch: Üblich ist Halbpension, nicht Vollpension.',
        explanationAr: 'خطأ: تتضمن الباقات عادةً نصف إقامة وليس إقامة كاملة.',
      },
      {
        number: 50,
        statement:
          'In den Hotels kann man auch schwimmen und in die Sauna gehen.',
        solution: true,
        question: 'Was gehört heute zur Grundausstattung eines Wellness-Hotels?',
        answer:
          'Ein großzügiges Schwimmbad und verschiedene Saunen gehören in jedem guten Wellness-Hotel selbstverständlich zum Standard.',
        evidenceQuote:
          'Ein großzügiges Schwimmbad und verschiedene Saunen gehören in jedem guten Wellness-Hotel selbstverständlich zum Standard',
        explanationDe: 'Richtig: Schwimmen und Saunieren gehören zum Angebot.',
        explanationAr: 'صحيح: يمكن للنزلاء السباحة واستخدام الساونا في هذه الفنادق.',
      },
      {
        number: 51,
        statement: 'Die Gäste nehmen die Sportangebote kaum wahr.',
        solution: false,
        question: 'Bleiben Fitnessraum und Yogakurse leer, weil alle nur auf der Liege ruhen?',
        answer:
          'Im Gegenteil: Die Gäste sind sehr aktiv und nehmen Kurse wie Aquagymnastik, Yoga und Nordic Walking begeistert und zahlreich wahr.',
        evidenceQuote:
          'nehmen Kurse wie Aquagymnastik, Yoga und Nordic Walking begeistert und zahlreich wahr',
        explanationDe: 'Falsch: Die Sportangebote werden intensiv genutzt.',
        explanationAr: 'خطأ: يقبل النزلاء بحماس على الأنشطة الرياضية واليوغا.',
      },
      {
        number: 52,
        statement:
          'Oft bieten die Hotels auch kulturelle Rahmenprogramme wie Stadtführungen und Opernbesuche an.',
        solution: false,
        question: 'Gehören Stadtführungen oder Opernabende häufig zum Programm der Wellness-Hotels?',
        answer:
          'Nein, wer ins Wellness-Hotel fährt, will abschalten und nicht im Abendkleid in die Oper eilen – solche kulturellen Rahmenprogramme gibt es dort fast nie.',
        evidenceQuote: 'solche kulturellen Rahmenprogramme gibt es dort fast nie',
        explanationDe: 'Falsch: Stadtführungen und Opernbesuche gehören kaum zum Angebot.',
        explanationAr: 'خطأ: نادراً ما تقدم هذه الفنادق برامج ثقافية مثل جولات المدن أو الأوبرا.',
      },
      {
        number: 53,
        statement:
          'Frauen kommen fast immer in Begleitung ihrer Ehemänner.',
        solution: false,
        question: 'Reisen weibliche Gäste fast ausschließlich gemeinsam mit ihrem Ehemann an?',
        answer:
          'Keineswegs: Sehr viele Frauen gönnen sich ein Wellness-Wochenende allein oder mit ihrer besten Freundin, ohne ihren Ehemann.',
        evidenceQuote:
          'Sehr viele Frauen gönnen sich ein Wellness-Wochenende allein oder mit ihrer besten Freundin, ohne ihren Ehemann',
        explanationDe: 'Falsch: Viele Frauen reisen allein oder mit Freundinnen an.',
        explanationAr: 'خطأ: تأتي كثيرات بمفردهن أو مع صديقاتهن وليس برفقة أزواجهن دائماً.',
      },
      {
        number: 54,
        statement: 'Die Hotels haben besondere Angebote für Männer.',
        solution: true,
        question: 'Bleiben männliche Gäste bei Kosmetik und Pflege außen vor?',
        answer:
          'Längst nicht mehr: Immer mehr Hotels entwickeln spezielle Anwendungen und besondere Wellness-Angebote gezielt für Männer.',
        evidenceQuote:
          'entwickeln spezielle Anwendungen und besondere Wellness-Angebote gezielt für Männer',
        explanationDe: 'Richtig: Es gibt inzwischen gezielte Wellness-Angebote für Männer.',
        explanationAr: 'صحيح: توفر الفنادق عروضاً خاصة ومصممة للرجال أيضاً.',
      },
      {
        number: 55,
        statement:
          'Mitglieder von Krankenkassen können die Hotels kostenlos besuchen.',
        solution: false,
        question: 'Übernehmen die gesetzlichen Krankenkassen einen Wellness-Aufenthalt komplett gratis?',
        answer:
          'Nein, kostenlos ist das nicht: Manche Kassen gewähren höchstens einen kleinen Zuschuss für zertifizierte Gesundheitskurse, aber den Hotelaufenthalt zahlt man selbst.',
        evidenceQuote:
          'kostenlos ist das nicht: Manche Kassen gewähren höchstens einen kleinen Zuschuss',
        explanationDe: 'Falsch: Krankenkassen bezahlen keinen kostenlosen Hotelbesuch.',
        explanationAr: 'خطأ: الإقامة ليست مجانية لأعضاء التأمين الصحي بل قد يحصلون فقط على دعم جزئي بسيط.',
      },
    ],
  },
];

export const B2_TELC_SPEZIAL2_HOEREN_TEIL2_PART2: B2TelcSpezial2HoerenTopic[] =
  TEIL2_SEEDS_PART2.map(buildHoerenTeil2Topic);
