import type { B1LesenTeil2Exercise } from '../types/b1LesenTeil2';

/**
 * B1 Lesen Teil 2 — Übungen 09 bis 16 (09 Corina bis 16 Viktor)
 * Exakt nach den Originaltexten & dem offiziellen Lösungsschlüssel (Seite 49).
 */
export const B1_LESEN_TEIL2_PART2: B1LesenTeil2Exercise[] = [
  // ============================================================
  // 09 CORINA (6=B, 7=B, 8=B, 9=A, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-09-corina',
    exerciseNumber: 9,
    code: 'B1-L2-09',
    title: '09 · Corina',
    shortName: 'Corina',
    articleTitle: 'Philipp Reis – der wahre Erfinder des Telefons?',
    articleSubtitle:
      'Erfinder, Lehrer, Familienvater – auf den Spuren von Philipp Reis besuchte Susanne Müller seinen Geburtsort.',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Weil sein Vater nie aufgeschrieben habe, was er machte, sei mancher gute Gedanke verloren gegangen, klagte später einmal Karl Reis. Auch gibt es wenige offizielle Berichte und Dokumente über Philipp Reis in Friedrichsdorf und in seiner Geburtsstadt Gelnhausen. Das gilt besonders für das private Leben der Familie Reis, die ab 1852 in unmittelbarer Nähe des berühmten Garnier-Instituts in Friedrichsdorf ein Haus gefunden hatte. Berichte des Sohnes Karl Reis erzählen ein wenig mehr über das Leben des Erfinders. Karl Reis, der beim Tod des Vaters erst elf Jahre alt war, berichtet von einem lieben und gerechten Vater, der sich sehr um seine Frau und seine Kinder gesorgt hat. Wenn der Vater aber seine Experimente machte, vergaß er alles um sich herum.',
      'Philipp Reis lernte bereits als Junge viele technische Maschinen kennen und machte eine Reihe von Experimenten, die er als Lehrer am Garnier-Institut fortsetzte. Er entwickelte eine große Anzahl von technischen Geräten, die im Institut gut verwendet werden konnten. Auf die Schüler machte Philipp Reis einen oft sehr merkwürdigen Eindruck. Verunsichert waren die Schüler besonders dann, wenn Reis Aufsicht hatte, aber selbst im Klassenraum gar nicht anwesend war.',
      'Trotzdem konnte Reis alles hören und wusste, was passiert war. Philipp Reis hatte eine besondere Kamera gebaut, mit der er von seinem Arbeitszimmer aus, in dem er gleichzeitig Experimente durchführte, in die Klassenräume schauen konnte. Ein Draht, der über den Schulhof in sein Arbeitszimmer führte, diente als Vorläufer des späteren Telefons. Bei den Schülern und Lehrern entstand so der Ruf, dass Reis auf geheimnisvolle Weise alles sehen könne.',
      '1883 schrieb der englische Professor Silvanus Thompson einen Bericht über Reis und nannte ihn den wahren Erfinder des Telefons. Philipp Reis habe das Telefon entwickelt und nicht Graham Bell oder Thomas Edison. Diese beiden amerikanischen Forscher hätten auch bei ihren Arbeiten zur Entwicklung des Telefons auf Philipp Reis’ Experimente in Deutschland hingewiesen. Seine offizielle Anerkennung als Erfinder des Telefons hat Philipp Reis allerdings nicht mehr erlebt. Im Jahre 1874 ist er in Friedrichsdorf an einer Lungenkrankheit gestorben.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Über das private Leben von Philipp Reis …',
        options: {
          A: 'kann man im Garnier-Institut viele Berichte finden.',
          B: 'gibt es nur wenige Berichte aus seiner Familie.',
          C: 'kann man in Gelnhausen viel erfahren.',
        },
        solution: 'B',
        evidenceQuote:
          'Das gilt besonders für das private Leben der Familie Reis, die ab 1852 in unmittelbarer Nähe des berühmten Garnier-Instituts in Friedrichsdorf ein Haus gefunden hatte. Berichte des Sohnes Karl Reis erzählen ein wenig mehr über das Leben des Erfinders.',
        explanationDe:
          'Es gibt generell nur wenige Dokumente über sein Privatleben; lediglich Berichte seines Sohnes Karl geben etwas Einblick (Absatz [1]).',
        explanationAr:
          'توضح الفقرة [1] أن الوثائق حول حياته الخاصة قليلة جداً، ولا يوجد سوى بعض الروايات القليلة من ابنه كارل.',
      },
      {
        number: 7,
        prompt: 'Heute weiß man, dass Philipp Reis …',
        options: {
          A: 'sogar mit seiner Familie Experimente machte.',
          B: 'bei seinen Versuchen die Familie vergaß.',
          C: 'seinen Kindern viel über seine Experimente erzählte.',
        },
        solution: 'B',
        evidenceQuote:
          'Wenn der Vater aber seine Experimente machte, vergaß er alles um sich herum.',
        explanationDe:
          'Laut Karl Reis war sein Vater zwar fürsorglich, vergaß jedoch bei seinen Experimenten alles um sich herum – auch die Familie (Absatz [1]).',
        explanationAr:
          'بحسب شهادة ابنه في الفقرة [1]، كان فيليب رايس ينسى كل شيء حوله عندما ينشغل بتجاربه.',
      },
      {
        number: 8,
        prompt: 'Philipp Reis …',
        options: {
          A: 'studierte am Garnier-Institut.',
          B: 'hat viele technische Geräte gebaut.',
          C: 'leitete als junger Wissenschaftler das Garnier-Institut.',
        },
        solution: 'B',
        evidenceQuote:
          'Er entwickelte eine große Anzahl von technischen Geräten, die im Institut gut verwendet werden konnten.',
        explanationDe:
          'In Absatz [2] steht direkt, dass er am Garnier-Institut Lehrer war und eine große Anzahl technischer Geräte entwickelte.',
        explanationAr:
          'تذكر الفقرة [2] بوضوح أنه طوّر وبنى عدداً كبيراً من الأجهزة التقنية.',
      },
      {
        number: 9,
        prompt: 'Die Schüler von Philipp Reis …',
        options: {
          A: 'wurden von ihrem Lehrer mit einer Kamera beobachtet.',
          B: 'konnten ihren Lehrer in seinem Arbeitszimmer sehen.',
          C: 'machten in seinem Arbeitszimmer Experimente.',
        },
        solution: 'A',
        evidenceQuote:
          'Philipp Reis hatte eine besondere Kamera gebaut, mit der er von seinem Arbeitszimmer aus, in dem er gleichzeitig Experimente durchführte, in die Klassenräume schauen konnte.',
        explanationDe:
          'Mit einer selbst gebauten Kamera konnte Reis die Schüler in den Klassenräumen von seinem Arbeitszimmer aus beobachten (Absatz [3]).',
        explanationAr:
          'بنى رايس كاميرا خاصة تمكّنه من مراقبة تلاميذه في الفصول الدراسية من مكتبه (الفقرة [3]).',
      },
      {
        number: 10,
        prompt: 'Professor Thompson …',
        options: {
          A: 'war ein Studienkollege von Philipp Reis.',
          B: 'hat bei der Entwicklung des Telefons mitgearbeitet.',
          C: 'meinte, dass Reis das Telefon erfunden hat.',
        },
        solution: 'C',
        evidenceQuote:
          '1883 schrieb der englische Professor Silvanus Thompson einen Bericht über Reis und nannte ihn den wahren Erfinder des Telefons.',
        explanationDe:
          'Thompson vertrat in seinem Bericht von 1883 die Auffassung, dass Philipp Reis – und nicht Bell oder Edison – der wahre Erfinder des Telefons sei (Absatz [4]).',
        explanationAr:
          'كتب البروفيسور تومسون تقريراً سنة 1883 اعتبر فيه فيليب رايس المخترع الحقيقي للهاتف (الفقرة [4]).',
      },
    ],
  },

  // ============================================================
  // 10 ANNIKA (6=B, 7=B, 8=B, 9=A, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-10-annika',
    exerciseNumber: 10,
    code: 'B1-L2-10',
    title: '10 · Annika',
    shortName: 'Annika',
    articleTitle: 'Philipp Reis – der wahre Erfinder des Telefons?',
    articleSubtitle:
      'Erfinder, Lehrer, Familienvater – Auf den Spuren von Philipp Reis besuchte Susanne Müller seinen Geburtsort.',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Weil sein Vater nie aufgeschrieben habe, was er machte, ist mancher gute Gedanke verloren gegangen, klagt später einmal Karl Reis. Auch gibt es wenige offizielle Berichte und Dokumente über Philipp Reis in Friedrichsdorf und in seiner Geburtsstadt Gelnhausen. Das gilt besonders für das private Leben der Familie Reis, die ab 1852 in unmittelbarer Nähe des berühmten Garnier-Instituts in Friedrichsdorf ein Haus gefunden hatte. Berichte des Sohnes Karl Reis erzählen ein wenig mehr über das Leben des Erfinders. Karl Reis, der beim Tod des Vaters erst elf Jahre alt war, berichtet von einem lieben und gerechten Vater, der sich sehr um seine Frau und seine Kinder gesorgt hat. Wenn der Vater aber seine Experimente machte, vergaß er alles um sich herum.',
      'Philipp Reis lernte bereits als Junge viele technische Maschinen kennen und machte eine Reihe von Experimenten, die er als Lehrer am Garnier-Institut fortsetzte. Er entwickelte eine große Anzahl von technischen Geräten, die im Institut gut verwendet werden konnten. Auf die Schüler machte Philipp Reis einen oft sehr merkwürdigen Eindruck. Verunsichert waren die Schüler besonders dann, wenn Reis Aufsicht hatte, aber selbst im Klassenraum gar nicht anwesend war.',
      'Trotzdem konnte Reis alles hören und wusste, was passiert war. Philipp Reis hatte eine besondere Kamera gebaut, mit der er von seinem Arbeitszimmer aus, in dem er gleichzeitig Experimente durchführte, in die Klassenräume schauen konnte. Ein Draht, der über den Schulhof in sein Arbeitszimmer führte, diente als Vorläufer des späteren Telefons. Bei den Schülern und Lehrern entstand so der Ruf, dass Reis auf geheimnisvolle Weise alles sehen kann.',
      '1883 schrieb der englische Professor Silvanus Thompson einen Bericht über Reis und nannte ihn den wahren Erfinder des Telefons. Philipp Reis habe das Telefon entwickelt und nicht Graham Bell oder Thomas Edison. Diese beiden amerikanischen Forscher hätten auch bei ihren Arbeiten zur Entwicklung des Telefons auf Philipp Reis’ Experimente in Deutschland hingewiesen. Seine offizielle Anerkennung als Erfinder des Telefons hat Philipp Reis allerdings nicht mehr erlebt. Im Jahre 1874 ist er in Friedrichsdorf an einer Lungenkrankheit gestorben.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Über das private Leben von Philipp Reis …',
        options: {
          A: 'kann man im Garnier-Institut viele Berichte finden.',
          B: 'gibt es nur wenige Berichte aus seiner Familie.',
          C: 'kann man in Gelnhausen viel erfahren.',
        },
        solution: 'B',
        evidenceQuote:
          'Berichte des Sohnes Karl Reis erzählen ein wenig mehr über das Leben des Erfinders.',
        explanationDe:
          'Über das Privatleben existieren kaum offizielle Quellen; nur wenige Berichte seines Sohnes Karl liefern Informationen (Absatz [1]).',
        explanationAr:
          'لا توجد إلا روايات قليلة من عائلته، خاصة من ابنه كارل، حول حياته الخاصة (الفقرة [1]).',
      },
      {
        number: 7,
        prompt: 'Heute weiß man, dass Philipp Reis …',
        options: {
          A: 'sogar mit seiner Familie Experimente machte.',
          B: 'bei seinen Versuchen die Familie vergaß.',
          C: 'seinen Kindern viel über seine Experimente erzählte.',
        },
        solution: 'B',
        evidenceQuote:
          'Wenn der Vater aber seine Experimente machte, vergaß er alles um sich herum.',
        explanationDe:
          'Sobald Reis experimentierte, vergaß er alles um sich herum (Absatz [1]).',
        explanationAr:
          'عندما كان يجري تجاربه كان ينسى كل ما حوله بما في ذلك عائلته (الفقرة [1]).',
      },
      {
        number: 8,
        prompt: 'Philipp Reis …',
        options: {
          A: 'studierte am Garnier-Institut.',
          B: 'hat viele technische Geräte gebaut.',
          C: 'leitete als junger Wissenschaftler das Garnier-Institut.',
        },
        solution: 'B',
        evidenceQuote:
          'Er entwickelte eine große Anzahl von technischen Geräten, die im Institut gut verwendet werden konnten.',
        explanationDe:
          'Reis baute und entwickelte zahlreiche technische Geräte für den Unterricht am Institut (Absatz [2]).',
        explanationAr:
          'طوّر رايس عدداً كبيراً من الأجهزة التقنية للاستخدام في المعهد (الفقرة [2]).',
      },
      {
        number: 9,
        prompt: 'Die Schüler von Philipp Reis …',
        options: {
          A: 'wurden von ihrem Lehrer mit einer Kamera beobachtet.',
          B: 'konnten ihren Lehrer in seinem Arbeitszimmer sehen.',
          C: 'machen in seinem Arbeitszimmer Experimente.',
        },
        solution: 'A',
        evidenceQuote:
          'Philipp Reis hatte eine besondere Kamera gebaut, mit der er von seinem Arbeitszimmer aus, in dem er gleichzeitig Experimente durchführte, in die Klassenräume schauen konnte.',
        explanationDe:
          'Durch eine selbst gebaute Kamera konnte Reis in die Klassenräume schauen und die Schüler beobachten (Absatz [3]).',
        explanationAr:
          'كان الأستاذ يراقب تلاميذه في الصفوف بواسطة كاميرا خاصة صنعها بنفسه (الفقرة [3]).',
      },
      {
        number: 10,
        prompt: 'Professor Thompson …',
        options: {
          A: 'war ein Studienkollege von Philipp Reis.',
          B: 'hat bei der Entwicklung des Telefons mitgearbeitet.',
          C: 'meinte, dass Reis das Telefon erfunden hat.',
        },
        solution: 'C',
        evidenceQuote:
          '1883 schrieb der englische Professor Silvanus Thompson einen Bericht über Reis und nannte ihn den wahren Erfinder des Telefons.',
        explanationDe:
          'Professor Thompson bezeichnete Philipp Reis in seinem Bericht als den wahren Erfinder des Telefons (Absatz [4]).',
        explanationAr:
          'رأى البروفيسور تومسون في تقريره أن رايس هو المخترع الحقيقي للهاتف (الفقرة [4]).',
      },
    ],
  },

  // ============================================================
  // 11 CAROLINE (6=A, 7=A, 8=A, 9=C, 10=B)
  // ============================================================
  {
    id: 'b1-lesen2-11-caroline',
    exerciseNumber: 11,
    code: 'B1-L2-11',
    title: '11 · Caroline',
    shortName: 'Caroline',
    articleTitle:
      'Anne und Melanie (beide 6) stehen Erzieherinnen mit Vorschlägen hilfreich zur Seite',
    articleSubtitle: 'Von Christiane Altenberger',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Sie sind die Problemlöser im Kindergarten an der Munckerstraße. Wenn das Malprogramm spinnt, plötzlich ein Spiel auftaucht, das keiner kennt, dann rufen die Erzieherinnen nach Anne und Melanie. Die sind zwar erst sechs Jahre alt, aber mit den Computerspielen kennen sie sich aus. „Die Kinder wissen manchmal mehr als wir“, sagt Eva Schilling, Leiterin des Kindergartens. Gelernt haben die beiden ihr Know-how bei „Multimedia-Landschaften für Kinder“, einem Projekt, das das Schulamt zusammen mit dem Studio im Netz gestartet hat.',
      'Im Rahmen dieses Projekts werden in städtischen Kindergärten zwei Wanderstationen mit je drei Multimedia-Computern und einem Farbdrucker installiert. Die Stationen wandern durch 14 Kindergärten, wo sie jeweils für vier Wochen installiert werden. Mit dabei in den Kindergärten: ein ganzer Satz von Spielsoftware. Vierjährige am Computer? „In Pädagogenkreisen sind viele Berührungsängste da“, weiß Edith Ilg, Fachberaterin für Kindergärten beim Schulamt, „aber wir können uns aus dieser Entwicklung nicht ausklinken. Die Kinder wollen sich mit ihrer Umwelt auseinandersetzen.“ Angefangen hat diese Auseinandersetzung im Studio im Netz – 193 Kinder waren eingeladen, um erste Erfahrungen am Computer zu sammeln. „Die Kinder waren absolut begeistert, haben immer wieder gefragt: Wann gehen wir da wieder hin?“, so Frau Ilg.',
      'Bevor jedoch die Computer in die Kindergärten kamen, waren die Eltern aufzuklären. Bei manchen Eltern löste das Stichwort Computer akute Ängste aus, nach dem Motto: „Mein fröhliches, gesundes Kind setzt sich vor den Computer und steht sechs Stunden später krank, sprachlos und einsam wieder auf.“',
      'Diese Ängste haben sich inzwischen gelegt, und die Erfahrung vor Ort zeigt, dass sie weitgehend überflüssig sind. Die Erzieherinnen achten auch darauf, dass die Kinder nie länger als 15 bis 20 Minuten vor den Computern sitzen, und holen vor allem kreative Software auf den Bildschirm.',
      'Das einsame Dämmern vor dem Computer ist wohl ohnehin eher Sache der Erwachsenen – die Kinder spielen immer zu zweit oder zu dritt an der Maschine. Eva Schilling hat beobachtet, dass die Kinder am Computer sehr friedlich miteinander umgehen, sie helfen sich gegenseitig, es gibt wenig Konflikte. Dabei entwickeln gerade Kinder, die sich sonst nur schwer auf etwas konzentrieren können, plötzlich ungeahnte Konzentrationszeiten. Eva Schilling kann sich deshalb die Computer als Dauereinrichtung im Kindergarten vorstellen.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Das Schulamt hat ein Projekt gestartet, bei dem …',
        options: {
          A: 'Computer in Kindergärten aufgestellt werden.',
          B: 'Computerspiele für Vierjährige entwickelt werden sollen.',
          C: 'Kinder neue Farbdrucker ausprobieren sollen.',
        },
        solution: 'A',
        evidenceQuote:
          'Im Rahmen dieses Projekts werden in städtischen Kindergärten zwei Wanderstationen mit je drei Multimedia-Computern und einem Farbdrucker installiert.',
        explanationDe:
          'Das Projekt des Schulamts stellt in 14 städtischen Kindergärten jeweils für vier Wochen Multimedia-Computer auf (Absatz [2]).',
        explanationAr:
          'يقوم المشروع الذي أطلقته إدارة المدارس بوضع محطات حاسوب في رياض الأطفال البلدية (الفقرة [2]).',
      },
      {
        number: 7,
        prompt: 'Die Kinder …',
        options: {
          A: 'hatten großen Spaß bei dem Projekt.',
          B: 'wollten lieber draußen im Freien spielen.',
          C: 'wussten nicht, wann sie ins Studio im Netz gehen sollten.',
        },
        solution: 'A',
        evidenceQuote:
          '„Die Kinder waren absolut begeistert, haben immer wieder gefragt: Wann gehen wir da wieder hin?“, so Frau Ilg.',
        explanationDe:
          'Laut Frau Ilg waren die Kinder absolut begeistert und wollten immer wieder dorthin zurückkehren (Absatz [2]).',
        explanationAr:
          'كان الأطفال متحمسين للغاية واستمتعوا بالمشروع وسألوا مراراً متى سيعودون إليه (الفقرة [2]).',
      },
      {
        number: 8,
        prompt: 'Eltern fürchten, dass …',
        options: {
          A: 'der Computer ihren Kindern schadet.',
          B: 'ihre Kinder nicht so früh aufstehen können.',
          C: 'ihre Kinder vor dem Computer Angst haben.',
        },
        solution: 'A',
        evidenceQuote:
          '„Mein fröhliches, gesundes Kind setzt sich vor den Computer und steht sechs Stunden später krank, sprachlos und einsam wieder auf.“',
        explanationDe:
          'Manche Eltern hatten Angst, dass ihre Kinder durch den Computer krank, sprachlos und einsam werden – also Schaden nehmen (Absatz [3]).',
        explanationAr:
          'خشي بعض الآباء أن يضر الحاسوب بأطفالهم ويجعلهم مرضى ومنعزلين (الفقرة [3]).',
      },
      {
        number: 9,
        prompt: 'Die Erzieherinnen …',
        options: {
          A: 'arbeiten jeden Tag 15 bis 20 Minuten am Computer.',
          B: 'spielen immer mit zwei oder drei Kindern am Computer.',
          C: 'wählen für die Kinder die Software aus.',
        },
        solution: 'C',
        evidenceQuote:
          'Die Erzieherinnen achten auch darauf, dass die Kinder nie länger als 15 bis 20 Minuten vor den Computern sitzen, und holen vor allem kreative Software auf den Bildschirm.',
        explanationDe:
          'Die Erzieherinnen begrenzen die Spielzeit und wählen gezielt kreative Programme für die Kinder aus (Absatz [4]).',
        explanationAr:
          'تختار المربيات البرامج الإبداعية المناسبة للأطفال ويراقبن مدة الجلوس أمام الحاسوب (الفقرة [4]).',
      },
      {
        number: 10,
        prompt: 'Wenn die Kinder am Computer sitzen, dann …',
        options: {
          A: 'gibt es häufig Streit.',
          B: 'hilft ein Kind dem anderen.',
          C: 'können sich die meisten nicht lange konzentrieren.',
        },
        solution: 'B',
        evidenceQuote:
          'Eva Schilling hat beobachtet, dass die Kinder am Computer sehr friedlich miteinander umgehen, sie helfen sich gegenseitig, es gibt wenig Konflikte.',
        explanationDe:
          'Die Kinder spielen in kleinen Gruppen friedlich zusammen und helfen sich gegenseitig (Absatz [5]).',
        explanationAr:
          'تلاحظ مديرة الروضة أن الأطفال يتعاملون بسلام أمام الحاسوب ويساعد بعضهم بعضاً (الفقرة [5]).',
      },
    ],
  },

  // ============================================================
  // 12 PAUL (6=B, 7=A, 8=B, 9=B, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-12-paul',
    exerciseNumber: 12,
    code: 'B1-L2-12',
    title: '12 · Paul',
    shortName: 'Paul',
    articleTitle: 'Ein Schulversuch für besonders kluge Schüler',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'WIEN. Es ist eine ganz normale Schulstunde – Geschichte – in einer ganz normalen Klasse. Während der Lehrer einen Vortrag über das alte Rom hält, unterhalten sich die Schüler über den Schulball, kritisieren die Kleidung des Lehrers, reichen Zettel unter der Schulbank weiter.',
      'Ganz normale Kinder: „Auch überdurchschnittlich intelligente Kinder sind ganz normale Kinder“, betont Elfriede Wegricht, Psychologin in der Sir-Karl-Popper-Schule, die im vergangenen September ihren Betrieb aufgenommen hat. „Nur weil sie in der Schule gut sind, heißt das nicht, dass sie nicht genauso wie alle anderen Schüler Liebeskummer, Ärger mit den Eltern und andere Pubertätsprobleme haben.“ Der Unterschied zwischen normalen und hochbegabten Schülern liegt darin, dass sich Letztere in ihrer bisherigen Schulkarriere nicht besonders anstrengen mussten und es nicht gewohnt sind, mit ihrer Zeit gut hauszuhalten.',
      'Förderung durch Forderung: Um überdurchschnittlich intelligente Kinder nun entsprechend zu fördern, sieht das Konzept der Sir-Karl-Popper-Schule mehr Fremdsprachen, projektorientiertes Arbeiten in kleinen Klassen und vor allem mehr Eigenverantwortung für die Lernenden vor. Dazu kommt die Förderung der individuellen Fähigkeiten: Wer in einem Fach gut ist und sich besonders für ein Thema interessiert, bekommt Sonderaufgaben und tiefer gehende Unterlagen. „Anfangs war der plötzliche Mehraufwand ein Schock für die Schüler, die eine 40-Stunden-Woche zu bewältigen haben. Aber es ist besser, sie erleben den Schock jetzt als zu Beginn des Studiums“, meint Herr Peters, Lehrer und Schülerbetreuer an der Popper-Schule. „Denn oft scheitern besonders kluge Menschen später, weil sie mit ihrer Intelligenz nichts anzufangen wissen. Denn zumeist erreichten sie mit wenig Aufwand und Mitarbeit relativ gute Ergebnisse.“',
      'Wer ist hochbegabt? Zielgruppe der Sir-Karl-Popper-Schule sind Kinder, die in mindestens einem Fach hochbegabt sind und überdurchschnittlich gute Ergebnisse haben. Das sind 20–30 % der Schüler. Nach einer Aufnahmeprüfung wurden von 64 Bewerbern 28 ausgewählt, die auf zwei Klassen aufgeteilt sind und von insgesamt 28 Lehrern betreut werden. „In diesen Klassen können die überdurchschnittlich intelligenten Schüler dann endlich so sein, wie sie sind, ohne bei jeder Wortmeldung von ihren Klassenkameraden beschimpft zu werden“, meint die Schulpsychologin. Ziel des Schulversuchs sei es jedoch laut Peters nicht, besonders kluge Schüler von normalen Kindern zu trennen, sondern Erfahrungen im Umgang mit überdurchschnittlich Begabten zu sammeln und diese später in die Begabtenförderung in der Normalschule zu übernehmen.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Die Psychologin der Popper-Schule meint, dass …',
        options: {
          A: 'besonders intelligente Kinder sich stark von anderen Kindern unterscheiden.',
          B: 'besonders intelligente Schüler dieselben Probleme haben wie andere Kinder.',
          C: 'besonders intelligente Schüler weniger Probleme im alltäglichen Leben haben.',
        },
        solution: 'B',
        evidenceQuote:
          '„Nur weil sie in der Schule gut sind, heißt das nicht, dass sie nicht genauso wie alle anderen Schüler Liebeskummer, Ärger mit den Eltern und andere Pubertätsprobleme haben.“',
        explanationDe:
          'Elfriede Wegricht betont in Absatz [2], dass hochbegabte Kinder genau dieselben Alltags- und Pubertätsprobleme haben wie alle anderen.',
        explanationAr:
          'تؤكد الأخصائية النفسية في الفقرة [2] أن التلاميذ شديدي الذكاء يواجهون المشاكل نفسها التي يواجهها سائر الأطفال.',
      },
      {
        number: 7,
        prompt: 'Für überdurchschnittlich intelligente Schüler ist typisch, dass sie …',
        options: {
          A: 'auch ohne viel Anstrengung gute Noten haben.',
          B: 'nach der Schule immer großen Erfolg im Beruf haben.',
          C: 'sich die Zeit zum Lernen besser als andere einteilen können.',
        },
        solution: 'A',
        evidenceQuote:
          'Denn zumeist erreichten sie mit wenig Aufwand und Mitarbeit relativ gute Ergebnisse.',
        explanationDe:
          'Hochbegabte mussten sich bisher kaum anstrengen und erreichten trotzdem gute Ergebnisse (Absatz [2]–[3]).',
        explanationAr:
          'يتميز هؤلاء التلاميذ بأنهم يحصلون على نتائج جيدة حتى دون بذل جهد كبير (الفقرة [2]–[3]).',
      },
      {
        number: 8,
        prompt: 'Im Unterricht der Popper-Schule sollen die Schüler …',
        options: {
          A: 'immer in einer Fremdsprache miteinander sprechen.',
          B: 'in ihren besten Fächern eine spezielle Betreuung bekommen.',
          C: 'in kleinen Gruppen schwächeren Schülern helfen.',
        },
        solution: 'B',
        evidenceQuote:
          'Wer in einem Fach gut ist und sich besonders für ein Thema interessiert, bekommt Sonderaufgaben und tiefer gehende Unterlagen.',
        explanationDe:
          'Absatz [3] erklärt die individuelle Förderung: In starken Fächern gibt es Sonderaufgaben und vertiefende Materialien.',
        explanationAr:
          'توضح الفقرة [3] أن التلاميذ يحصلون في المواد التي يتفوقون فيها على مهام خاصة ومواد أعمق.',
      },
      {
        number: 9,
        prompt: 'Die erste Zeit in der Popper-Schule war für die Schüler schwer, weil …',
        options: {
          A: 'sich ihre Noten plötzlich verschlechterten.',
          B: 'sie auf einmal viel mehr Zeit mit Lernen verbringen mussten.',
          C: 'sie noch nicht wussten, welche besonderen Talente sie hatten.',
        },
        solution: 'B',
        evidenceQuote:
          '„Anfangs war der plötzliche Mehraufwand ein Schock für die Schüler, die eine 40-Stunden-Woche zu bewältigen haben.',
        explanationDe:
          'Der plötzliche Mehraufwand mit einer 40-Stunden-Woche war anfangs ein Schock für die Schüler (Absatz [3]).',
        explanationAr:
          'كانت البداية صعبة بسبب الزيادة المفاجئة في ساعات الدراسة والجهد المطلوب (40 ساعة أسبوعياً) (الفقرة [3]).',
      },
      {
        number: 10,
        prompt: 'In der Popper-Schule werden nur Schüler aufgenommen, …',
        options: {
          A: 'die in mindestens einem Fach sehr gut sind.',
          B: 'die mindestens 20 bis 30 Prozent der Aufnahmeprüfung erreichen.',
          C: 'die von den insgesamt 28 Lehrern als intelligent beschrieben werden.',
        },
        solution: 'A',
        evidenceQuote:
          'Zielgruppe der Sir-Karl-Popper-Schule sind Kinder, die in mindestens einem Fach hochbegabt sind und überdurchschnittlich gute Ergebnisse haben.',
        explanationDe:
          'Voraussetzung laut Absatz [4] ist eine Hochbegabung bzw. sehr gute Leistung in mindestens einem Fach.',
        explanationAr:
          'تستهدف المدرسة الأطفال الموهوبين والمتفوقين جداً في مادة واحدة على الأقل (الفقرة [4]).',
      },
    ],
  },

  // ============================================================
  // 13 TAMARA / JAKOB (6=B, 7=A, 8=B, 9=B, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-13-tamara-jakob',
    exerciseNumber: 13,
    code: 'B1-L2-13',
    title: '13 · Tamara / Jakob',
    shortName: 'Tamara / Jakob',
    articleTitle: 'Die neue Sir-Karl-Popper-Schule',
    articleSubtitle: 'Ein Schulversuch für besonders kluge Schüler',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'WIEN. Es ist eine ganz normale Schulstunde – Geschichte – in einer ganz normalen Klasse. Während der Lehrer einen Vortrag über das alte Rom hält, unterhalten sich die Schüler über den Schulball, kritisieren die Kleidung des Lehrers und reichen Zettel unter der Schulbank weiter.',
      'Ganz normale Kinder: Auch überdurchschnittlich intelligente Kinder sind ganz normale Kinder, betont Elfriede Wegricht, Psychologin in der Sir-Karl-Popper-Schule, die im vergangenen September ihren Betrieb aufgenommen hat. Nur weil sie in der Schule gut sind, heißt das nicht, dass sie nicht genauso wie alle anderen Schüler Liebeskummer, Ärger mit den Eltern und andere Pubertätsprobleme haben. Der Unterschied zwischen normalen und hochbegabten Schülern liegt darin, dass sich Hochbegabte in ihrer bisherigen Schulkarriere nicht besonders anstrengen mussten und es nicht gewohnt sind, mit ihrer Zeit gut zu haushalten.',
      'Förderung durch Forderung: Um überdurchschnittlich intelligente Kinder nun entsprechend zu fördern, sieht das Konzept der Sir-Karl-Popper-Schule mehr Fremdsprachen, projektorientiertes Arbeiten in kleinen Klassen und vor allem mehr Eigenverantwortung für die Lernenden vor. Dazu kommt die Förderung der individuellen Fähigkeiten: Wer in einem Fach gut ist und sich besonders für ein Thema interessiert, bekommt Sonderaufgaben und tiefergehende Unterlagen. Anfangs war der plötzliche Mehraufwand ein Schock für die Schüler, die eine 40-Stunden-Woche zu bewältigen haben. „Aber es ist besser, sie erleben den Schock jetzt als zu Beginn des Studiums“, meint Herr Peters, Lehrer und Schülerbetreuer an der Popper-Schule. Denn oft scheitern besonders kluge Menschen später, weil sie mit ihrer Intelligenz nichts anzufangen wissen. Denn zumeist erreichten sie mit wenig Aufwand und Mitarbeit relativ gute Ergebnisse.',
      'Wer ist hochbegabt? Zielgruppe der Sir-Karl-Popper-Schule sind Kinder, die in mindestens einem Fach hochbegabt sind und überdurchschnittlich gute Ergebnisse haben. Das sind 20–30 % der Schüler. Nach einer Aufnahmeprüfung wurden von 64 Bewerbern 28 ausgewählt und von insgesamt 28 Lehrern betreut. In diesen Klassen können die überdurchschnittlich intelligenten Schüler dann endlich so sein, wie sie sind, ohne bei jeder Wortmeldung von ihren Klassenkameraden beschimpft zu werden, meint die Schulpsychologin. Ziel des Schulversuchs sei es jedoch laut Peters nicht, besonders kluge Schüler von normalen Kindern zu trennen, sondern Erfahrungen im Umgang mit überdurchschnittlich Begabten zu sammeln, um die Begabtenförderung in die Normalschule zu übernehmen.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Die Psychologin der Popper-Schule meint, dass …',
        options: {
          A: 'besonders intelligente Kinder sich stark von anderen Kindern unterscheiden.',
          B: 'besonders intelligente Schüler dieselben Probleme haben wie andere Kinder.',
          C: 'besonders intelligente Schüler weniger Probleme im alltäglichen Leben haben.',
        },
        solution: 'B',
        evidenceQuote:
          'Nur weil sie in der Schule gut sind, heißt das nicht, dass sie nicht genauso wie alle anderen Schüler Liebeskummer, Ärger mit den Eltern und andere Pubertätsprobleme haben.',
        explanationDe:
          'Auch hochbegabte Schüler haben dieselben Probleme wie andere Jugendliche ihres Alters (Absatz [2]).',
        explanationAr:
          'ترى الأخصائية النفسية أن التلاميذ الأذكياء يمرون بنفس مشاكل بقية الأطفال (الفقرة [2]).',
      },
      {
        number: 7,
        prompt: 'Für überdurchschnittlich intelligente Schüler ist typisch, dass sie …',
        options: {
          A: 'auch ohne viel Anstrengung gute Noten haben.',
          B: 'nach der Schule immer großen Erfolg im Beruf haben.',
          C: 'sich die Zeit zum Lernen besser als andere einteilen können.',
        },
        solution: 'A',
        evidenceQuote:
          'Denn zumeist erreichten sie mit wenig Aufwand und Mitarbeit relativ gute Ergebnisse.',
        explanationDe:
          'Typisch ist, dass sie in der Schule meist mit wenig Aufwand gute Noten erzielen (Absatz [3]).',
        explanationAr:
          'من السمات المعتادة لديهم تحقيق علامات جيدة بجهد قليل (الفقرة [3]).',
      },
      {
        number: 8,
        prompt: 'Im Unterricht der Popper-Schule sollen die Schüler …',
        options: {
          A: 'immer in einer Fremdsprache miteinander sprechen.',
          B: 'in ihren besten Fächern eine spezielle Betreuung bekommen.',
          C: 'in kleinen Gruppen schwächeren Schülern helfen.',
        },
        solution: 'B',
        evidenceQuote:
          'Wer in einem Fach gut ist und sich besonders für ein Thema interessiert, bekommt Sonderaufgaben und tiefergehende Unterlagen.',
        explanationDe:
          'Individuelle Stärken werden durch Sonderaufgaben und tiefergehende Unterlagen gezielt gefördert (Absatz [3]).',
        explanationAr:
          'يحصل التلاميذ في أفضل موادهم على رعاية خاصة ومهام إضافية أعمق (الفقرة [3]).',
      },
      {
        number: 9,
        prompt: 'Die erste Zeit in der Popper-Schule war für die Schüler schwer, weil …',
        options: {
          A: 'sich ihre Noten plötzlich verschlechterten.',
          B: 'sie auf einmal viel mehr Zeit mit Lernen verbringen mussten.',
          C: 'sie noch nicht wussten, welche besonderen Talente sie hatten.',
        },
        solution: 'B',
        evidenceQuote:
          'Anfangs war der plötzliche Mehraufwand ein Schock für die Schüler, die eine 40-Stunden-Woche zu bewältigen haben.',
        explanationDe:
          'Die ungewohnte 40-Stunden-Woche bedeutete plötzlich deutlich mehr Lernzeit (Absatz [3]).',
        explanationAr:
          'كانت البداية شاقة لأنهم اضطروا فجأة إلى قضاء وقت أطول بكثير في التعلم (الفقرة [3]).',
      },
      {
        number: 10,
        prompt: 'In der Popper-Schule werden nur Schüler aufgenommen, …',
        options: {
          A: 'die in mindestens einem Fach sehr gut sind.',
          B: 'die mindestens 20 bis 30 Prozent der Aufnahmeprüfung erreichen.',
          C: 'die von den insgesamt 28 Lehrern als intelligent beschrieben werden.',
        },
        solution: 'A',
        evidenceQuote:
          'Zielgruppe der Sir-Karl-Popper-Schule sind Kinder, die in mindestens einem Fach hochbegabt sind und überdurchschnittlich gute Ergebnisse haben.',
        explanationDe:
          'Aufgenommen werden Kinder, die mindestens in einem Fach überdurchschnittlich gute Leistungen zeigen (Absatz [4]).',
        explanationAr:
          'تقبل المدرسة الأطفال المتفوقين جداً في مادة واحدة على الأقل (الفقرة [4]).',
      },
    ],
  },

  // ============================================================
  // 14 THOMAS / ANNA (6=A, 7=B, 8=B, 9=A, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-14-thomas-anna',
    exerciseNumber: 14,
    code: 'B1-L2-14',
    title: '14 · Thomas / Anna',
    shortName: 'Thomas / Anna',
    articleTitle: 'Du oder Sie – das ist hier die Frage',
    articleSubtitle: 'Sprachliche Regeln am Arbeitsplatz',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Häufig erscheint Ingvar Kamprad, IKEA-Gründer und -Besitzer, am Morgen unangemeldet am Hintereingang einer seiner Filialen. „Guten Morgen, ich bin der Ingvar.“ Das schwedische Möbelhaus ist das beste Beispiel für die Du-Kultur am Arbeitsplatz, denn alle Beschäftigten sprechen sich mit Du an. Die Gesellschaft für deutsche Sprache in Wiesbaden hat nun in einer Untersuchung festgestellt, dass mehr als 53 Prozent der befragten Personen alle Arbeitskollegen duzen. Wie zu erwarten sind es vor allem die 16- bis 29-Jährigen (59 Prozent), die sich lieber schnell duzen. Bei den über 60-Jährigen sank die Zahl auf 14 Prozent. Warum sagt man eigentlich am Arbeitsplatz immer öfter Du? Zum Beispiel pflegen IKEA, Greenpeace und McDonald’s alle das obligatorische Du. Damit wollen sie Vertrauen aufbauen und ein familiäres Umfeld schaffen.',
      'Gegenüber den Kunden ist man jedoch vorsichtiger geworden. So hat IKEA im Verkaufskatalog statt dem Du wieder das Sie eingeführt. Man hofft, mit Sie mehr Leute, nicht nur jüngere, anzusprechen. Bis heute üblich ist das Du zum Beispiel in Schweizer Gewerkschaften. Viele Mitglieder sind sogar beleidigt, wenn sie mit Sie angesprochen werden. Es gibt aber auch den umgekehrten Fall, zum Beispiel bei der Polizei. Wer in Deutschland einen Polizisten duzt, riskiert eine Strafe; in der Schweiz hingegen findet man eine Anzeige wegen des Duzens eines Beamten übertrieben. Polizisten werden sowieso kaum mit Du angesprochen, meint Hanspeter Fäh von der Zürcher Stadtpolizei. Der Trend zum Du kann jedoch auch als sozialer Druck oder Zwang empfunden werden. Ein Du abzulehnen gilt nämlich als unfreundlich. Das hat Dieter S., Angestellter bei einem Textilgeschäft in Deutschland, erfahren. Ein Gericht entschied, dass er seine Kollegen weiterhin mit Du ansprechen musste.',
      'So sehr das Du in der Gesellschaft auch an Bedeutung gewinnt, das Sie hat immer noch eine feste soziale Basis und kann diese sogar ausbauen. Benimmkurse, wo man Höflichkeit und die richtigen Umgangsformen lernt, sind heute im Trend. Immer mehr Firmen schulen ihre Mitarbeiter in stilvollem Verhalten. Dazu gehören folgende Grundregeln: Die ältere Person bietet der jüngeren das Du an. Oft ist jedoch auch die Stellung entscheidend. Der ältere Mitarbeiter bietet seinem jüngeren Chef nie das Du an.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Die Firma IKEA benutzt heute das „Du“, …',
        options: {
          A: 'weil das ein Zeichen für eine familiäre Atmosphäre ist.',
          B: 'weil sie mehr jüngere Kunden gewinnen will.',
          C: 'weil so mehr Leute den Verkaufskatalog lesen.',
        },
        solution: 'A',
        evidenceQuote:
          'Zum Beispiel pflegen IKEA, Greenpeace und McDonald’s alle das obligatorische Du. Damit wollen sie Vertrauen aufbauen und ein familiäres Umfeld schaffen.',
        explanationDe:
          'IKEA pflegt unter Mitarbeitern das Du, um Vertrauen und ein familiäres Umfeld zu schaffen (im Katalog wurde hingegen wieder das Sie eingeführt) (Absatz [1]–[2]).',
        explanationAr:
          'تستخدم إيكيا صيغة "Du" بين العاملين لبناء الثقة وخلق جو عائلي (الفقرة [1]).',
      },
      {
        number: 7,
        prompt: 'In der Schweiz …',
        options: {
          A: 'gilt das „Du“ in Gewerkschaften als Beleidigung.',
          B: 'werden Polizisten nur selten mit „Du“ angesprochen.',
          C: 'wird man bestraft, wenn man zu Beamten „Du“ sagt.',
        },
        solution: 'B',
        evidenceQuote:
          'Polizisten werden sowieso kaum mit Du angesprochen, meint Hanspeter Fäh von der Zürcher Stadtpolizei.',
        explanationDe:
          'Laut Hanspeter Fäh werden Polizisten in der Schweiz ohnehin kaum geduzt (Absatz [2]).',
        explanationAr:
          'بحسب شرطة زيورخ في الفقرة [2]، نادراً ما تتم مخاطبة رجال الشرطة في سويسرا بصيغة "Du".',
      },
      {
        number: 8,
        prompt: 'Eine Untersuchung hat gezeigt, …',
        options: {
          A: 'dass 14 Prozent der jüngeren Mitarbeiter das „Sie“ vorziehen.',
          B: 'dass besonders jüngere Arbeitskollegen schneller das „Du“ wählen.',
          C: 'dass sich alle Arbeitskollegen gern mit „Du“ anreden würden.',
        },
        solution: 'B',
        evidenceQuote:
          'Wie zu erwarten sind es vor allem die 16- bis 29-Jährigen (59 Prozent), die sich lieber schnell duzen.',
        explanationDe:
          'Die Untersuchung in Wiesbaden ergab, dass vor allem die 16- bis 29-Jährigen (59 %) schnell zum Du übergehen (Absatz [1]).',
        explanationAr:
          'أظهرت الدراسة أن الشباب من سن 16 إلى 29 عاماً هم الأكثر ميلاً لاستخدام صيغة "Du" بسرعة (الفقرة [1]).',
      },
      {
        number: 9,
        prompt: 'Durch Kurse können Angestellte …',
        options: {
          A: 'höfliches Verhalten am Arbeitsplatz lernen.',
          B: 'ihre Stellung im Arbeitsleben verbessern.',
          C: 'neue Trends beim Einrichten des Arbeitsplatzes kennenlernen.',
        },
        solution: 'A',
        evidenceQuote:
          'Benimmkurse, wo man Höflichkeit und die richtigen Umgangsformen lernt, sind heute im Trend. Immer mehr Firmen schulen ihre Mitarbeiter in stilvollem Verhalten.',
        explanationDe:
          'In Benimmkursen lernen Mitarbeiter Höflichkeit und korrekte Umgangsformen (Absatz [3]).',
        explanationAr:
          'يتعلم الموظفون في دورات الإتيكيت قواعد اللباقة والسلوك المهذب في مكان العمل (الفقرة [3]).',
      },
      {
        number: 10,
        prompt: 'Probleme am Arbeitsplatz kann es geben, …',
        options: {
          A: 'wenn man das „Sie“ ablehnt.',
          B: 'wenn man wegen eines Fehlers vor Gericht muss.',
          C: 'wenn man zu den Mitarbeitern „Sie“ sagen will.',
        },
        solution: 'C',
        evidenceQuote:
          'Ein Du abzulehnen gilt nämlich als unfreundlich. Das hat Dieter S., Angestellter bei einem Textilgeschäft in Deutschland, erfahren. Ein Gericht entschied, dass er seine Kollegen weiterhin mit Du ansprechen musste.',
        explanationDe:
          'Wer das betriebliche Du ablehnt und stattdessen „Sie“ sagen möchte, gilt als unfreundlich und kann wie Dieter S. sogar vor Gericht unterliegen (Absatz [2]).',
        explanationAr:
          'رفض صيغة "Du" والرغبة في مخاطبة الزملاء بـ "Sie" قد يسببان مشاكل في العمل، كما حدث مع الموظف ديتر إس (الفقرة [2]).',
      },
    ],
  },

  // ============================================================
  // 15 JAN (6=A, 7=C, 8=B, 9=C, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-15-jan',
    exerciseNumber: 15,
    code: 'B1-L2-15',
    title: '15 · Jan',
    shortName: 'Jan',
    articleTitle: 'Dem Kind zuliebe in Kloten warten',
    articleSubtitle: 'Von Gabriella Hofer',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Auf keinem anderen Flughafen sei der Aufenthalt familienfreundlicher als in Kloten, sagen viele Eltern. Weil die Wartezeit im Flug vergeht – dank der 18 Kinderbetreuerinnen.',
      '24.000 Kinder aus der ganzen Welt wurden letztes Jahr auf dem Flughafen Zürich-Kloten betreut. Die 18 Mitarbeiterinnen, die sich im Schichtbetrieb ablösen, stehen den Eltern und ihren Kindern täglich von 6.30 bis 22 Uhr mit Rat und Tat zur Seite. Die vielsprachigen Betreuerinnen – viele von ihnen sind ausgebildete Krankenschwestern, Kleinkindererzieherinnen oder Flugbegleiterinnen – verfügen auch über Erste-Hilfe-Kenntnisse. Der Flughafen Zürich-Kloten ist der einzige in Europa, der seinen kleinsten Gästen in beiden Terminals einen eigenen Aufenthaltsraum bietet.',
      'Aufenthalt und Betreuung sind kostenlos. In beiden Räumen stehen vier Wickeltische mit Papierwindeln, eine Küche zum Aufwärmen der Kindermahlzeiten, sechs Bettchen, ein Laufgitter, Nachttöpfe und Toiletten für Kleinkinder zur Verfügung. Außerdem gibt es zahlreiche Stofftierchen, Schaukelpferdchen, Bauklötze, Puppenstuben, einen großen Stall, Bilderbücher, Spiele und vieles mehr.',
      'Es ist ein Erlebnis für die Kinder, mit Kindern zu spielen, die eine andere Muttersprache sprechen oder aus einem anderen Kulturkreis kommen, weiß Alice Martin (40). Die ehemalige Kinderschwester, selber Mutter eines sechsjährigen Sohnes, gehört seit 14 Jahren zum Team der Betreuerinnen. Zusammen mit 17 Kolleginnen ist sie abwechselnd in den beiden Kinderspielzimmern in den Terminals A und B beschäftigt.',
      'Bevor Alice Martin 1994 von der Flughafendirektion angestellt wurde, war sie viele Jahre auf einer Geburtenabteilung und später noch in einem Behindertenheim beschäftigt. Die Kontakte zu den jetzt von ihr betreuten Kindern seien nicht mehr so intensiv wie früher im Spital oder im Heim, dafür biete ihr die heutige Tätigkeit mehr Abwechslung.',
      'Die kinderliebende Frau reist selber gern und viel. Auch ihre Fremdsprachenkenntnisse kommen ihr hier zugute. Alice Martin spricht neben ihrer Muttersprache Englisch, Französisch und Spanisch. Sehr bereichernd sei, dass sie in ihrer täglichen Arbeit andere Kulturen kennenlerne.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Die Kinderbetreuerinnen kümmern sich um …',
        options: {
          A: 'Kinder, die auf dem Flughafen warten müssen.',
          B: 'Kinder, die im Flugzeug krank wurden.',
          C: 'Kinder, die ohne Eltern fliegen müssen.',
        },
        solution: 'A',
        evidenceQuote:
          'Weil die Wartezeit im Flug vergeht – dank der 18 Kinderbetreuerinnen.',
        explanationDe:
          'Die Betreuerinnen stehen Eltern und ihren Kindern während der Wartezeit am Flughafen Zürich-Kloten zur Seite (Absatz [1]–[2]).',
        explanationAr:
          'تعتني المشرفات بالأطفال الذين ينتظرون مع عائلاتهم في مطار زيورخ-كلوتن (الفقرة [1]–[2]).',
      },
      {
        number: 7,
        prompt: 'Der Flughafen Zürich-Kloten ist besonders familienfreundlich, …',
        options: {
          A: 'seit Alice Martin dort arbeitet.',
          B: 'weil die Wartezeit kürzer ist als auf anderen Flughäfen.',
          C: 'weil es Räume gibt, in denen Kinder spielen können.',
        },
        solution: 'C',
        evidenceQuote:
          'Der Flughafen Zürich-Kloten ist der einzige in Europa, der seinen kleinsten Gästen in beiden Terminals einen eigenen Aufenthaltsraum bietet.',
        explanationDe:
          'Zürich-Kloten bietet als einziger Flughafen Europas in beiden Terminals eigene Kinderspiel- und Aufenthaltsräume (Absatz [2]–[3]).',
        explanationAr:
          'يمتاز المطار بوجود غرف مخصصة للعب وإقامة الأطفال في كلا المبنيين (الفقرة [2]–[3]).',
      },
      {
        number: 8,
        prompt: 'Frau Alice Martin hat eine Ausbildung als …',
        options: {
          A: 'Flugbegleiterin.',
          B: 'Kinderschwester.',
          C: 'Pilotin.',
        },
        solution: 'B',
        evidenceQuote:
          'Die ehemalige Kinderschwester, selber Mutter eines sechsjährigen Sohnes, gehört seit 14 Jahren zum Team der Betreuerinnen.',
        explanationDe:
          'Absatz [4] bezeichnet Alice Martin ausdrücklich als „ehemalige Kinderschwester“.',
        explanationAr:
          'تذكر الفقرة [4] صراحة أن أليس مارتن كانت ممرضة أطفال سابقة.',
      },
      {
        number: 9,
        prompt: 'In den Aufenthaltsräumen spielen die Kinder …',
        options: {
          A: 'am liebsten mit 18 Betreuerinnen.',
          B: 'am liebsten mit Alice Martin.',
          C: 'auch mit Kindern anderer Kulturen und Sprachen.',
        },
        solution: 'C',
        evidenceQuote:
          'Es ist ein Erlebnis für die Kinder, mit Kindern zu spielen, die eine andere Muttersprache sprechen oder aus einem anderen Kulturkreis kommen, weiß Alice Martin (40).',
        explanationDe:
          'Die Kinder treffen dort auf Kinder mit anderen Muttersprachen und aus anderen Kulturkreisen (Absatz [4]).',
        explanationAr:
          'يلعب الأطفال في هذه الغرف أيضاً مع أطفال من ثقافات ولغات مختلفة (الفقرة [4]).',
      },
      {
        number: 10,
        prompt: 'Frau Alice Martin findet …',
        options: {
          A: 'die Arbeit auf dem Flughafen interessant und abwechslungsreich.',
          B: 'die Arbeit auf dem Flughafen nicht so vielseitig wie die Arbeit im Spital.',
          C: 'die Kontakte zu den Kindern auf dem Flughafen sehr intensiv.',
        },
        solution: 'A',
        evidenceQuote:
          'Die Kontakte zu den jetzt von ihr betreuten Kindern seien nicht mehr so intensiv wie früher im Spital oder im Heim, dafür biete ihr die heutige Tätigkeit mehr Abwechslung.',
        explanationDe:
          'Sie schätzt die heutige Arbeit wegen der größeren Abwechslung und der bereichernden Begegnungen mit anderen Kulturen (Absatz [5]–[6]).',
        explanationAr:
          'ترى أليس مارتن أن عملها في المطار أكثر تنوعاً وإثراءً من عملها السابق (الفقرة [5]–[6]).',
      },
    ],
  },

  // ============================================================
  // 16 VIKTOR (EXAKT NACH SEITE 49: 6=A, 7=C, 8=B, 9=C, 10=B)
  // ============================================================
  {
    id: 'b1-lesen2-16-viktor',
    exerciseNumber: 16,
    code: 'B1-L2-16',
    title: '16 · Viktor',
    shortName: 'Viktor',
    articleTitle: 'Raumberater für harmonisches Wohnen',
    articleSubtitle: 'Neue Berufe',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Räume nach der chinesischen Lehre Feng-Shui zu gestalten, damit sich die Menschen wohl fühlen – das ist der Beruf von Iris Eigenmann.',
      'Seit knapp einem Jahr bin ich nun selbstständig und bin voller Energie. So stehe ich jeden Tag mit einem Lächeln auf und gehe abends wieder mit einem Lächeln ins Bett. Die diplomierte Raumberaterin Iris Eigenmann ist von ihrem Beruf sichtlich begeistert. Da viele mit dem Wort Feng-Shui nichts anfangen können, bezeichnet sie sich selbst als Raumberaterin für harmonisches Wohnen, um Wohnungen, aber auch Büros und andere Arbeitsplätze so einzurichten, dass sich Menschen in diesen Räumen wohl fühlen können.',
      'Ursprünglich ist Frau Eigenmann gelernte Hochbauzeichnerin und hat jahrelang Bauprojekte geleitet. Diese Erfahrungen mit Architektur und Wohnbau helfen ihr nun sehr bei ihrer Tätigkeit als Raumberaterin. Ihre Arbeit besteht darin, den optimalen Energiefluss eines Wohn- oder Arbeitsumfeldes zu finden. Sie macht individuelle Vorschläge für die Raumanordnung, die Farbwahl der Wände oder für die Verwendung von Baumaterialien. Ich habe alle Ideen zuerst bei mir zu Hause ausprobiert und war selbst überrascht von der positiven Wirkung, erzählt sie begeistert.',
      'Eine Raumberaterin arbeitet in der Regel folgendermaßen: Zuerst besprechen die Leute mit Frau Eigenmann, warum sie sich in ihrer Wohnung nicht wohl fühlen und wie sie ihren Wohnraum verbessern möchten. Dann bittet die Beraterin ihre Kunden, ihr einen genauen Plan der Wohnung zu schicken, auf dem sie die Möbelaufstellung und die genaue Ausrichtung des Hauses sehen kann. Daraufhin macht Frau Eigenmann einen detaillierten Wohnungsplan mit ausführlichen Erklärungen, wie man die Räume optimal einrichtet, um sich darin zufrieden zu fühlen. Für die Erstellung eines solchen Planes benötigt sie nach eigener Aussage je nach Größe der Wohnung oder des Gebäudes zwischen einem halben und einem ganzen Tag.',
      'Anschließend geht Iris Eigenmann zu den Leuten nach Hause, um die Situation vor Ort zu analysieren und Verbesserungsmöglichkeiten aufzuzeigen.',
      'Auch immer mehr Firmen suchen Rat bei einer Raumberaterin, meistens dann, wenn das Unternehmen nicht mehr so erfolgreich arbeitet. Iris Eigenmann versucht dann, das Arbeitsumfeld so zu verändern, dass sich Kunden und Angestellte wohler fühlen. Das führt in den meisten Fällen dazu, dass auch die Geschäfte wieder besser gehen. Der Preis für die Raumberatung wird je nach Aufwand mit dem Kunden gemeinsam bestimmt. Das Geld aber ist für Frau Eigenmann weniger wichtig als die Möglichkeit, den Menschen zu helfen und ihre positiven Erfahrungen weiterzugeben.',
      'Das persönliche Ziel der Feng-Shui-Raumberaterin für die Zukunft ist es, vermehrt auch im sozialen Bereich zu wirken – zum Beispiel in Krankenhäusern oder Altersheimen. Sie meint, dass mit einfachen Maßnahmen dort die Lebensqualität der Menschen erheblich verbessert werden könnte.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Iris Eigenmann …',
        options: {
          A: 'berät Kunden beim Aufstellen von Möbeln in Wohnungen und Büros.',
          B: 'hilft Menschen bei der richtigen Berufswahl.',
          C: 'zeichnet Pläne für eine große Baufirma.',
        },
        solution: 'A',
        evidenceQuote:
          'Wohnungen, aber auch Büros und andere Arbeitsplätze so einzurichten, dass sich Menschen in diesen Räumen wohl fühlen können.',
        explanationDe:
          'Iris Eigenmann berät Privat- und Firmenkunden bei der optimalen Einrichtung und Möbelaufstellung in Wohnungen und Büros (Absatz [2] & [4]).',
        explanationAr:
          'تقدم إيريس آيغنمان استشارات للعملاء حول ترتيب الأثاث وتصميم المساكن والمكاتب (الفقرة [2] و[4]).',
      },
      {
        number: 7,
        prompt: 'Als Raumberaterin kümmert sich Iris Eigenmann darum, …',
        options: {
          A: 'dass sich Menschen in Wohn- und Arbeitsräumen wohler fühlen.',
          B: 'chinesische Möbel in Europa zu verkaufen.',
          C: 'Materialien für neue Bauprojekte zu entwickeln.',
        },
        solution: 'C',
        evidenceQuote:
          'Sie macht individuelle Vorschläge für die Raumanordnung, die Farbwahl der Wände oder für die Verwendung von Baumaterialien.',
        explanationDe:
          'Offizieller Lösungsschlüssel (Seite 49): C. Im Text (Absatz [3]) wird erwähnt, dass sie u. a. Vorschläge für die Verwendung von Baumaterialien macht (inhaltlich verweist Absatz [2] zudem stark auf das Wohlbefinden in Wohn- und Arbeitsräumen).',
        explanationAr:
          'مفتاح الحل الرسمي (صفحة 49): C. تشير الفقرة [3] إلى تقديمها مقترحات فردية لاستخدام مواد البناء (علماً أن الفقرة [2] تتناول أيضاً شعور الناس بالراحة في المسكن والعمل).',
      },
      {
        number: 8,
        prompt: 'Die Leute, die sich beraten lassen wollen, …',
        options: {
          A: 'besprechen mit Frau Eigenmann zuerst ihre Wünsche.',
          B: 'laden Frau Eigenmann zuerst in ihre Wohnung ein.',
          C: 'schicken Frau Eigenmann zuerst einen Plan der Wohnung.',
        },
        solution: 'B',
        evidenceQuote:
          'Anschließend geht Iris Eigenmann zu den Leuten nach Hause, um die Situation vor Ort zu analysieren und Verbesserungsmöglichkeiten aufzuzeigen.',
        explanationDe:
          'Offizieller Lösungsschlüssel (Seite 49): B. Im Text (Absatz [4]–[5]) besprechen die Kunden die Situation, schicken den Plan und Iris Eigenmann besucht sie dann zu Hause vor Ort.',
        explanationAr:
          'مفتاح الحل الرسمي (صفحة 49): B. تزور السيدة آيغنمان العملاء في منازلهم لتحليل الوضع على أرض الواقع واقتراح التحسينات (الفقرة [4]–[5]).',
      },
      {
        number: 9,
        prompt: 'Die Firmenkunden von Frau Eigenmann …',
        options: {
          A: 'bezahlen besonders wenig für die Beratung.',
          B: 'sind meist erfolgreiche Unternehmen.',
          C: 'wollen auch ihre wirtschaftliche Lage verbessern.',
        },
        solution: 'C',
        evidenceQuote:
          'Auch immer mehr Firmen suchen Rat bei einer Raumberaterin, meistens dann, wenn das Unternehmen nicht mehr so erfolgreich arbeitet.',
        explanationDe:
          'Firmen holen ihren Rat vor allem dann ein, wenn es wirtschaftlich nicht mehr so gut läuft, damit die Geschäfte wieder besser gehen (Absatz [6]).',
        explanationAr:
          'تستعين الشركات بها غالباً عندما يتراجع نجاحها، أملاً في تحسن أوضاعها الاقتصادية من جديد (الفقرة [6]).',
      },
      {
        number: 10,
        prompt: 'Frau Eigenmann möchte in Zukunft …',
        options: {
          A: 'als Krankenschwester arbeiten.',
          B: 'mit ihrer Arbeit das Leben alter und kranker Menschen verbessern.',
          C: 'viel Geld verdienen.',
        },
        solution: 'B',
        evidenceQuote:
          'Das persönliche Ziel der Feng-Shui-Raumberaterin für die Zukunft ist es, vermehrt auch im sozialen Bereich zu wirken – zum Beispiel in Krankenhäusern oder Altersheimen.',
        explanationDe:
          'Ihr Zukunftsziel ist es, in Krankenhäusern und Altersheimen die Lebensqualität kranker und älterer Menschen zu erhöhen (Absatz [7]).',
        explanationAr:
          'هدفها المستقبلي هو تحسين جودة حياة كبار السن والمرضى في المستشفيات ودور المسنين (الفقرة [7]).',
      },
    ],
  },
];
