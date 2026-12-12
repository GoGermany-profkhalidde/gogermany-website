import type { B1LesenTeil2Exercise } from '../types/b1LesenTeil2';

/**
 * B1 Lesen Teil 2 — Übungen 01 bis 08 (01 Petra bis 08 Andreas)
 * Exakt nach den Originaltexten & dem offiziellen Lösungsschlüssel (Seite 49).
 */
export const B1_LESEN_TEIL2_PART1: B1LesenTeil2Exercise[] = [
  // ============================================================
  // 01 PETRA (6=B, 7=B, 8=C, 9=C, 10=C) — GRATIS FÜR GÄSTE
  // ============================================================
  {
    id: 'b1-lesen2-01-petra',
    exerciseNumber: 1,
    code: 'B1-L2-01',
    title: '01 · Petra',
    shortName: 'Petra',
    articleTitle: 'Leipzigerin geht in den USA auf Sendung',
    articleSubtitle:
      'Drei Monate Praktikum für junge Sachsen im Land der unbegrenzten Möglichkeiten',
    isFreeForGuests: true,
    recommendedMinutes: 20,
    paragraphs: [
      '„Manchmal fühle ich mich wie ein Missionar“, scherzt Ulrike Rudelt. Das Bild vom Deutschen, der Lederhosen trägt, Bier trinkt und Sauerkraut isst, hält sich ihrer Meinung nach in der Öffentlichkeit Amerikas ganz stark und wird vor allem in der Fernsehwerbung ständig wiederholt. „Dagegen kämpfe ich“, sagt die 25-Jährige selbstbewusst, die derzeit ein dreimonatiges Praktikum am Institute of International Studies in Kalifornien absolviert und so oft es geht über die Heimat erzählt.',
      'An der Uni in Monterey darf die Leipziger Studentin neben dem Hospitieren auch selbst unterrichten. Das Interesse der Studenten und Dozenten an der deutschen Sprache, an Geschichte und Gegenwart Deutschlands ist groß. Richtig in Fahrt kommt Ulrike, wenn es um den Mauerfall geht und darum, wie sich der Osten nach der Wende entwickelt hat. „Die Chancen, die ich jetzt habe, hatten meine Eltern nicht“, sagt sie. So ging sie nach dem Studium als Au-Pair-Mädchen nach England und machte im Rahmen studentischer Austauschprogramme bereits Praktika in den USA und den Niederlanden.',
      'Einen Vorgeschmack vom „American Way of Life“ gab es bereits während des einwöchigen Einführungsseminars in New York, schwärmt Cornelia Schiemenz. „Die Stadt pulsiert, und wir hatten jede Menge Spaß.“ Auf dem Programm standen Ausflüge, und dazu hörten sie viele Vorträge zum Welthandel, zum Kampf gegen Arbeitslosigkeit, zur wirtschaftlichen Entwicklung der USA und zur Kriminalitätsbekämpfung. In Denver, wo die Studentin für Kommunikations- und Medienwissenschaft die Arbeit eines TV-Senders kennenlernt, steht sie nach einigen Tagen selbst vor der Kamera und darf Beiträge für den Sender produzieren. „Ich bin absolut glücklich“, sagt die 23-Jährige.',
      'Antje Kutzer, die dritte Leipzigerin in der Gruppe, hat es nach Los Angeles verschlagen. Nach dem Abitur hat sie Reiseverkehrskauffrau gelernt und erste Erfahrungen in der Reisekette New World Travel gesammelt. „Anfangs hatte ich großes Heimweh, es sind doch einige Kilometer weg von Leipzig“, erzählt die 23-Jährige. „Doch dann stellte ich mich der Chefin im besten Englisch vor, worauf sie auf Deutsch antwortete, dass sie sich wahnsinnig freut, dass ich ihr über die Schulter sehen will.“',
      'Die drei Frauen zählen zu den 20 jungen Berufsanfängern aus Ostdeutschland, die unter 2100 Bewerbern der Pall-Mall-Initiative ausgewählt wurden und ein dreimonatiges Praktikum in den Staaten absolvieren. Bei der Auswahl der Praktikanten wird auch auf Auslandserfahrung Wert gelegt. Schließlich geht es nicht darum, dass die Teilnehmer ein paar schöne Wochen im Land der unbegrenzten Möglichkeiten erleben. Die Unternehmen stellen zumeist hohe Anforderungen.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Die Werbung in den Vereinigten Staaten …',
        options: {
          A: 'beschäftigt sich überhaupt nicht mit Deutschland.',
          B: 'zeigt immer wieder dasselbe Bild von Deutschland.',
          C: 'zeigt viele unterschiedliche Seiten von Deutschland.',
        },
        solution: 'B',
        evidenceQuote:
          'Das Bild vom Deutschen, der Lederhosen trägt, Bier trinkt und Sauerkraut isst, hält sich ihrer Meinung nach in der Öffentlichkeit Amerikas ganz stark und wird vor allem in der Fernsehwerbung ständig wiederholt.',
        explanationDe:
          'Im Absatz [1] heißt es, dass das klischeehafte Bild vom Deutschen vor allem in der Fernsehwerbung ständig wiederholt wird – also immer wieder dasselbe Bild zeigt.',
        explanationAr:
          'توضح الفقرة [1] أن الصورة النمطية للألماني تتكرر باستمرار في الإعلانات التلفزيونية الأمريكية، أي تُظهر دائماً الصورة نفسها.',
      },
      {
        number: 7,
        prompt: 'Die Eltern von Ulrike Rudelt …',
        options: {
          A: 'arbeiteten und lebten lange Jahre in den Niederlanden.',
          B: 'hatten nicht die Möglichkeiten wie ihre Tochter.',
          C: 'wollen ihre Tochter nun in den USA besuchen.',
        },
        solution: 'B',
        evidenceQuote:
          '„Die Chancen, die ich jetzt habe, hatten meine Eltern nicht“, sagt sie.',
        explanationDe:
          'Ulrike betont in Absatz [2] ausdrücklich, dass ihre Eltern die heutigen Chancen und Möglichkeiten nicht hatten.',
        explanationAr:
          'تؤكد أولريكه في الفقرة [2] أن والديها لم يحصلا على الفرص والإمكانات نفسها التي تمتلكها هي اليوم.',
      },
      {
        number: 8,
        prompt: 'Während die Praktikantinnen in New York waren, …',
        options: {
          A: 'bekamen sie eine Stadtführung.',
          B: 'besuchten sie einen Sprachkurs.',
          C: 'wurden sie über wichtige Themen informiert.',
        },
        solution: 'C',
        evidenceQuote:
          'Auf dem Programm standen Ausflüge, und dazu hörten sie viele Vorträge zum Welthandel, zum Kampf gegen Arbeitslosigkeit, zur wirtschaftlichen Entwicklung der USA und zur Kriminalitätsbekämpfung.',
        explanationDe:
          'In New York hörten sie viele Vorträge zu wichtigen wirtschaftlichen und gesellschaftlichen Themen (Absatz [3]).',
        explanationAr:
          'في نيويورك استمعن إلى محاضرات عديدة حول مواضيع مهمة مثل التجارة العالمية ومكافحة البطالة والجريمة (الفقرة [3]).',
      },
      {
        number: 9,
        prompt: 'Antje Kutzer, die dritte Leipzigerin, …',
        options: {
          A: 'kommt eigentlich aus Österreich.',
          B: 'wollte dort ihr Abitur machen und dann studieren.',
          C: 'wurde von ihrer neuen Chefin freundlich aufgenommen.',
        },
        solution: 'C',
        evidenceQuote:
          'worauf sie auf Deutsch antwortete, dass sie sich wahnsinnig freut, dass ich ihr über die Schulter sehen will.',
        explanationDe:
          'In Absatz [4] antwortet die Chefin auf Deutsch und sagt, dass sie sich wahnsinnig freut – ein sehr freundlicher Empfang.',
        explanationAr:
          'ترد المديرة بالألمانية معبرة عن سعادتها الكبيرة بقدوم أنتيه، مما يدل على استقبالها الودود لها (الفقرة [4]).',
      },
      {
        number: 10,
        prompt: 'Wer als Praktikantin ins Ausland geht, …',
        options: {
          A: 'braucht schon einige Berufserfahrungen.',
          B: 'soll dabei vor allem das Land kennenlernen.',
          C: 'soll schon einmal im Ausland gewesen sein.',
        },
        solution: 'C',
        evidenceQuote:
          'Bei der Auswahl der Praktikanten wird auch auf Auslandserfahrung Wert gelegt.',
        explanationDe:
          'Absatz [5] nennt ausdrücklich Auslandserfahrung als wichtiges Auswahlkriterium.',
        explanationAr:
          'تنص الفقرة [5] صراحة على أن الخبرة السابقة في الخارج تعد معياراً مهماً عند اختيار المتدربين.',
      },
    ],
  },

  // ============================================================
  // 02 ALICIA (6=B, 7=B, 8=C, 9=C, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-02-alicia',
    exerciseNumber: 2,
    code: 'B1-L2-02',
    title: '02 · Alicia',
    shortName: 'Alicia',
    articleTitle: 'Leipzigerin geht in den USA auf Sendung',
    articleSubtitle:
      'Drei Monate Praktikum für junge Sachsen im Land der unbegrenzten Möglichkeiten',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      '„Manchmal fühle ich mich wie ein Missionar“, scherzt Ulrike Rudelt. Das Bild vom Deutschen, der Lederhosen trägt, Bier trinkt und Sauerkraut isst, hält sich ihrer Meinung nach in der Öffentlichkeit Amerikas ganz stark und wird vor allem in der Fernsehwerbung ständig wiederholt. „Dagegen kämpfe ich“, sagt die 25-Jährige selbstbewusst, die derzeit ein dreimonatiges Praktikum am Institute of International Studies in Kalifornien absolviert und so oft es geht über die Heimat erzählt.',
      'An der Uni in Monterey darf die Leipziger Studentin neben dem Hospitieren auch selbst unterrichten. Das Interesse der Studenten und Dozenten an der deutschen Sprache, an Geschichte und Gegenwart Deutschlands ist groß. Richtig in Fahrt kommt Ulrike, wenn es um den Mauerfall geht und darum, wie sich der Osten nach der Wende entwickelt hat. „Die Chancen, die ich jetzt habe, hatten meine Eltern nicht“, sagt sie. So ging sie nach dem Studium als Au-Pair-Mädchen nach England und machte im Rahmen studentischer Austauschprogramme bereits Praktika in den USA und den Niederlanden.',
      'Einen Vorgeschmack vom „American Way of Life“ gab es bereits während des einwöchigen Einführungsseminars in New York, schwärmt Cornelia Schiemenz. „Die Stadt pulsiert, und wir hatten jede Menge Spaß.“ Auf dem Programm standen Ausflüge, und dazu hörten sie viele Vorträge zum Welthandel, zum Kampf gegen Arbeitslosigkeit, zur wirtschaftlichen Entwicklung der USA und zur Kriminalitätsbekämpfung. In Denver, wo die Studentin für Kommunikations- und Medienwissenschaft die Arbeit eines TV-Senders kennenlernt, steht sie nach einigen Tagen selbst vor der Kamera und darf Beiträge für den Sender produzieren. „Ich bin absolut glücklich“, sagt die 23-Jährige.',
      'Antje Kutzer, die dritte Leipzigerin in der Gruppe, hat es nach Los Angeles verschlagen. Nach dem Abitur hat sie Reiseverkehrskauffrau gelernt und erste Erfahrungen in der Reisekette New World Travel gesammelt. „Anfangs hatte ich großes Heimweh, es sind doch einige Kilometer weg von Leipzig“, erzählt die 23-Jährige. „Doch dann stellte ich mich der Chefin im besten Englisch vor, worauf sie auf Deutsch antwortete, dass sie sich wahnsinnig freut, dass ich ihr über die Schulter sehen will.“',
      'Die drei Frauen zählen zu den 20 jungen Berufsanfängern aus Ostdeutschland, die unter 2100 Bewerbern der Pall-Mall-Initiative ausgewählt wurden und ein dreimonatiges Praktikum in den Staaten absolvieren. Bei der Auswahl der Praktikanten wird auch auf Auslandserfahrung Wert gelegt. Schließlich geht es nicht darum, dass die Teilnehmer ein paar schöne Wochen im Land der unbegrenzten Möglichkeiten erleben. Die Unternehmen stellen zumeist hohe Anforderungen.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Die Werbung in den Vereinigten Staaten …',
        options: {
          A: 'beschäftigt sich überhaupt nicht mit Deutschland.',
          B: 'zeigt immer wieder dasselbe Bild von Deutschland.',
          C: 'zeigt viele unterschiedliche Seiten von Deutschland.',
        },
        solution: 'B',
        evidenceQuote:
          'Das Bild vom Deutschen, der Lederhosen trägt, Bier trinkt und Sauerkraut isst, hält sich ihrer Meinung nach in der Öffentlichkeit Amerikas ganz stark und wird vor allem in der Fernsehwerbung ständig wiederholt.',
        explanationDe:
          'In Absatz [1] wird beschrieben, dass die US-Fernsehwerbung das klassische Deutschland-Klischee ständig wiederholt.',
        explanationAr:
          'تشير الفقرة [1] إلى أن الإعلانات الأمريكية تكرر دائماً الصورة النمطية نفسها عن ألمانيا.',
      },
      {
        number: 7,
        prompt: 'Die Eltern von Ulrike Rudelt …',
        options: {
          A: 'arbeiteten und lebten lange Jahre in den Niederlanden.',
          B: 'hatten nicht die Möglichkeiten wie ihre Tochter.',
          C: 'wollen ihre Tochter nun in den USA besuchen.',
        },
        solution: 'B',
        evidenceQuote:
          '„Die Chancen, die ich jetzt habe, hatten meine Eltern nicht“, sagt sie.',
        explanationDe:
          'Ulrike hebt hervor, dass ihre Eltern früher nicht dieselben internationalen Chancen hatten wie sie (Absatz [2]).',
        explanationAr:
          'توضح أولريكه أن والديها لم يحظيا بالفرص نفسها المتاحة لها اليوم (الفقرة [2]).',
      },
      {
        number: 8,
        prompt: 'Während die Praktikantinnen in New York waren, …',
        options: {
          A: 'bekamen sie eine Stadtführung.',
          B: 'besuchten sie einen Sprachkurs.',
          C: 'wurden sie über wichtige Themen informiert.',
        },
        solution: 'C',
        evidenceQuote:
          'Auf dem Programm standen Ausflüge, und dazu hörten sie viele Vorträge zum Welthandel, zum Kampf gegen Arbeitslosigkeit, zur wirtschaftlichen Entwicklung der USA und zur Kriminalitätsbekämpfung.',
        explanationDe:
          'Das Einführungsseminar in New York bot zahlreiche Fachvorträge zu wichtigen aktuellen Themen (Absatz [3]).',
        explanationAr:
          'تضمنت الندوة التعريفية في نيويورك محاضرات عديدة حول قضايا اقتصادية ومجتمعية مهمة (الفقرة [3]).',
      },
      {
        number: 9,
        prompt: 'Antje Kutzer, die dritte Leipzigerin in der Gruppe, …',
        options: {
          A: 'kommt eigentlich aus Österreich.',
          B: 'wollte dort ihr Abitur machen und dann studieren.',
          C: 'wurde von ihrer neuen Chefin freundlich aufgenommen.',
        },
        solution: 'C',
        evidenceQuote:
          'worauf sie auf Deutsch antwortete, dass sie sich wahnsinnig freut, dass ich ihr über die Schulter sehen will.',
        explanationDe:
          'Die neue Chefin in Los Angeles empfing Antje herzlich und begrüßte sie sogar auf Deutsch (Absatz [4]).',
        explanationAr:
          'رحبت المديرة الجديدة بأنتيه بحرارة وردّت عليها باللغة الألمانية (الفقرة [4]).',
      },
      {
        number: 10,
        prompt: 'Wer als Praktikantin ins Ausland geht, …',
        options: {
          A: 'braucht schon einige Berufserfahrungen.',
          B: 'soll dabei vor allem das Land kennenlernen.',
          C: 'soll schon einmal im Ausland gewesen sein.',
        },
        solution: 'C',
        evidenceQuote:
          'Bei der Auswahl der Praktikanten wird auch auf Auslandserfahrung Wert gelegt.',
        explanationDe:
          'Vorhandene Auslandserfahrung spielt bei der Auswahl eine wichtige Rolle (Absatz [5]).',
        explanationAr:
          'تؤكد الفقرة [5] أن امتلاك خبرة سابقة في الخارج يعد شرطاً مهماً لاختيار المتدربين.',
      },
    ],
  },

  // ============================================================
  // 03 EVA (6=C, 7=B, 8=B, 9=A, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-03-eva',
    exerciseNumber: 3,
    code: 'B1-L2-03',
    title: '03 · Eva',
    shortName: 'Eva',
    articleTitle: 'Schlafstörungen – die meisten Ursachen sind harmlos',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Lange Zeit hat man geglaubt, dass der Schlaf nur so etwas ist wie der kleine Bruder des Todes – ein Zustand, in dem der Körper Energie spart und alles langsamer läuft. Erst in den 50er Jahren des letzten Jahrhunderts fand man heraus, dass Schlafen etwas sehr Aktives ist und Nacht für Nacht in unterschiedlichen Abschnitten verläuft. Der Schweizer Schlafforscher Alexander Borbély hat diesen Vorgang mit einer Treppe verglichen, über die wir jede Nacht mehrmals gehen.',
      'Zunächst sind wir wach, dann schlafen wir ein und gehen bis tief hinab in den Keller in einen tiefen Schlaf. Danach geht es wieder hoch in einen leichten Schlaf, der von lebhaften, intensiven Träumen und schnellen Augenbewegungen begleitet wird. Daher wird diese Phase auch REM-Schlaf (rapid eye movements = schnelle Augenbewegungen) genannt. Dieser Abschnitt ist im Gegensatz zu den anderen Phasen mit etwa 20 Minuten sehr kurz, soll aber äußerst wichtig für die physische Erholung sein.',
      'Damit hat die Wissenschaft aber noch lange nicht alle Probleme des Schlafes gelöst. Erwiesen ist nur: Wir brauchen ihn zur körperlichen Erholung, auch wenn wir ihn manchmal als Zeitverschwendung empfinden – immerhin verbringen wir ein Drittel unseres Lebens mit Schlafen.',
      'Warum können wir aber nicht immer sofort einschlafen, wenn wir müde sind? Tatsächlich klagen viele Menschen in den westlichen Industrienationen über gelegentliche oder dauernde Schlafstörungen. So muss unser Körper, insbesondere das Gehirn, die Eindrücke des Tages erst einmal verarbeiten, damit wir gesund schlafen. Dieses System reagiert so sensibel, dass schon kleine Ursachen – äußere und innere – störend wirken können.',
      'Äußere Ursachen können sein: Lärm, eine ungewohnte Umgebung, ein zu spätes, zu reichliches Essen, Kälte oder Wärme – alles wirkt sich auf unser Wohlbefinden und somit auch auf den Schlaf aus.',
      'Als innere Ursachen kommen Schmerzen, Angst oder Ärger über ungelöste Konflikte in Frage.',
      'Erkrankungen beeinflussen den Schlaf, auch Medikamente können eine störende Rolle spielen. Alles, was uns gedanklich stark beschäftigt, kann unseren Schlaf beeinträchtigen. Wer aber nur gelegentlich nachts aufwacht oder auch einmal einige Tage schlecht schläft, braucht sich keine Sorgen zu machen. Ein paar schlaflose Nächte lassen sich schnell wieder nachholen.',
      'Eine echte Schlafstörung liegt erst dann vor, wenn unsere Leistungsfähigkeit oder unsere Gesundheit auf Dauer stark beeinträchtigt werden. Dann sollte man auf jeden Fall ärztlichen Rat suchen.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Der Schweizer Schlafforscher Alexander Borbély …',
        options: {
          A: 'behauptet, dass der gesunde Schlaf gleichmäßig ist.',
          B: 'beschäftigt sich seit 50 Jahren mit dem Thema Schlaf.',
          C: 'meint, dass es beim Schlaf verschiedene Stufen gibt.',
        },
        solution: 'C',
        evidenceQuote:
          'Der Schweizer Schlafforscher Alexander Borbély hat diesen Vorgang mit einer Treppe verglichen, über die wir jede Nacht mehrmals gehen.',
        explanationDe:
          'Durch den Vergleich mit einer Treppe zeigt Borbély, dass der Schlaf in verschiedenen Stufen bzw. Abschnitten verläuft (Absatz [1]).',
        explanationAr:
          'بمقارنته النوم بالسلم يبيّن الباحث بوربيلي أن النوم يمر بمراحل ودرجات مختلفة طوال الليل (الفقرة [1]).',
      },
      {
        number: 7,
        prompt: 'Während der Leichtschlafphase …',
        options: {
          A: 'erholt man sich nicht gut.',
          B: 'träumt man besonders viel.',
          C: 'wacht man öfter auf.',
        },
        solution: 'B',
        evidenceQuote:
          'Danach geht es wieder hoch in einen leichten Schlaf, der von lebhaften, intensiven Träumen und schnellen Augenbewegungen begleitet wird.',
        explanationDe:
          'Laut Absatz [2] ist der leichte Schlaf (REM-Schlaf) von lebhaften, intensiven Träumen begleitet.',
        explanationAr:
          'وفقاً للفقرة [2] تصاحب مرحلة النوم الخفيف أحلام حية ومكثفة.',
      },
      {
        number: 8,
        prompt: 'Die Wissenschaft ist heute der Meinung, dass …',
        options: {
          A: 'alle Probleme des Schlafes gelöst sind.',
          B: 'der Schlaf der körperlichen Erholung dient.',
          C: 'man durch Schlafen viel Zeit verliert.',
        },
        solution: 'B',
        evidenceQuote:
          'Erwiesen ist nur: Wir brauchen ihn zur körperlichen Erholung',
        explanationDe:
          'Absatz [3] nennt ausdrücklich als wissenschaftlich erwiesen, dass wir den Schlaf zur körperlichen Erholung brauchen.',
        explanationAr:
          'تؤكد الفقرة [3] أن الثابت علمياً هو أننا نحتاج النوم للراحة الجسدية واستعادة النشاط.',
      },
      {
        number: 9,
        prompt: 'Vor allem die Menschen in westlichen Ländern …',
        options: {
          A: 'klagen darüber, dass sie schlecht schlafen können.',
          B: 'können ohne Sorgen und Probleme schlafen.',
          C: 'werden beim Schlafen gelegentlich gestört.',
        },
        solution: 'A',
        evidenceQuote:
          'Tatsächlich klagen viele Menschen in den westlichen Industrienationen über gelegentliche oder dauernde Schlafstörungen.',
        explanationDe:
          'In Absatz [4] steht direkt, dass viele Menschen in den westlichen Industrienationen über Schlafstörungen klagen.',
        explanationAr:
          'تذكر الفقرة [4] مباشرة أن الكثير من الناس في الدول الصناعية الغربية يشكون من اضطرابات النوم.',
      },
      {
        number: 10,
        prompt: 'Zum Arzt sollen die Menschen gehen, die …',
        options: {
          A: 'längere Zeit sehr schlecht schlafen.',
          B: 'manchmal nachts aufwachen.',
          C: 'zu viel und zu lange schlafen.',
        },
        solution: 'A',
        evidenceQuote:
          'Eine echte Schlafstörung liegt erst dann vor, wenn unsere Leistungsfähigkeit oder unsere Gesundheit auf Dauer stark beeinträchtigt werden. Dann sollte man auf jeden Fall ärztlichen Rat suchen.',
        explanationDe:
          'Erst wenn die Schlafprobleme dauerhaft die Gesundheit oder Leistungsfähigkeit beeinträchtigen, soll man zum Arzt gehen (Absatz [8]).',
        explanationAr:
          'توصي الفقرة [8] باستشارة الطبيب فقط عندما تؤثر مشاكل النوم بشكل دائم وكبير على الصحة أو الأداء.',
      },
    ],
  },

  // ============================================================
  // 04 IRIS (6=B, 7=B, 8=B, 9=C, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-04-iris',
    exerciseNumber: 4,
    code: 'B1-L2-04',
    title: '04 · Iris',
    shortName: 'Iris',
    articleTitle:
      'Informationsveranstaltungen sind wichtige Grundlagen für die Berufswahl',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Die Entscheidung, welchen Beruf man erlernen will, ist nicht leicht. Große Firmen bieten spezielle Informationsveranstaltungen für Schülerinnen und Schüler an. Wir haben einen Info-Nachmittag der Bank Credit Suisse in Bern besucht und uns danach bei den Jugendlichen umgehört.',
      '20 Schülerinnen und Schüler kann Irene Leiser um Punkt 13 Uhr zu diesem Info-Nachmittag begrüßen. Die Jugendlichen kommen aus dem ganzen Kanton Bern und haben sich vorher bei der Bank angemeldet. Viermal im Frühling und zwei weitere Male im August werden diese Info-Veranstaltungen bei der Credit Suisse durchgeführt. Sie richten sich vor allem an Schülerinnen und Schüler aus der 8. Klasse. Irene Leiser hat gute Erfahrungen mit diesen Veranstaltungen gemacht. Die Jugendlichen können danach ihre Erwartungen an den Beruf und die Ausbildung an die Realität anpassen.',
      'Im ersten Teil des Nachmittags erklärt Frau Leiser die Hauptaufgaben einer Bank und stellt die Firma vor. Danach treten die Lehrlinge in Aktion: Daniel Sommer und Linda Schmidt sind im zweiten Lehrjahr und erzählen aus ihrem Berufsalltag. Dieser Teil gefällt den Schülerinnen und Schülern besonders gut.',
      'Die Jugendlichen identifizieren sich mit den Lehrlingen und sehen, wo sie selbst in zwei Jahren beruflich stehen könnten. Das fasziniert sie sehr. Zum Schluss folgen Informationen darüber, welche Voraussetzungen man mitbringen muss und wie man sich bewirbt. Um 16:30 Uhr schließt Frau Leiser die Veranstaltung. Sie ist zufrieden mit dem Nachmittag. Die Gruppe war sehr aufmerksam. Interessierten Schülerinnen und Schülern gibt sie folgenden Tipp: Gehen Sie auch noch zu anderen Firmen. Fragen Sie dort möglichst viele Lehrlinge und Mitarbeiter nach ihren Erfahrungen. Wir haben danach eine Schülerin und einen Schüler befragt, wie sie den Nachmittag erlebt haben:',
      'Tugba Kaptan aus Biel, 8. Klasse: Mich fasziniert das Umfeld einer Bank. Ich hätte mehr Leute bei der Arbeit sehen wollen, zum Beispiel am Schalter. Aber der Tag hat mir weitergeholfen. Ich habe viele Dinge erfahren, die ich bisher nicht gewusst habe. Solche Nachmittage sind ideal, weil man da schulfrei hat.',
      'Alan Blank aus Mühleberg, 8. Klasse: Die Bank ist eigentlich mein Traumberuf und bietet mir nach der Lehre viele Entscheidungsmöglichkeiten. Ich habe mich umgeschaut und mich über viele Berufe informiert. Jetzt weiß ich, dass ich eine Lehre in diesem Bereich machen will. Ich suche nach der optimalen Lehrstelle. Eine Großbank wäre toll für mich. Dieser Nachmittag hat mir gefallen. Alles war sehr gut organisiert. Ich kann solche Veranstaltungen nur empfehlen. Was mir persönlich gefehlt hat, ist eine Führung durch den Betrieb. Es ist wichtig zu sehen, wie das alles genau vor sich geht.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Um Berufe kennenzulernen, …',
        options: {
          A: 'arbeiten Berner Schüler in den Ferien bei großen Firmen.',
          B: 'nehmen Berner Schüler an Informationsveranstaltungen von großen Firmen teil.',
          C: 'sollen Berner Schüler zweimal jährlich ein Praktikum machen.',
        },
        solution: 'B',
        evidenceQuote:
          'Große Firmen bieten spezielle Informationsveranstaltungen für Schülerinnen und Schüler an.',
        explanationDe:
          'Große Firmen wie die Credit Suisse in Bern bieten Info-Veranstaltungen an, zu denen sich Jugendliche aus dem ganzen Kanton anmelden (Absatz [1]–[2]).',
        explanationAr:
          'تقدم الشركات الكبرى فعاليات تعريفية للطلاب للتعرف على المهن، كما في بنك كريدي سويس في برن (الفقرة [1]–[2]).',
      },
      {
        number: 7,
        prompt: 'Frau Leiser …',
        options: {
          A: 'erzählt aus ihrem Berufsalltag in der Bank.',
          B: 'stellt die wichtigsten Aufgaben der Bank vor.',
          C: 'zeigt den Jugendlichen die ganze Firma.',
        },
        solution: 'B',
        evidenceQuote:
          'Im ersten Teil des Nachmittags erklärt Frau Leiser die Hauptaufgaben einer Bank und stellt die Firma vor.',
        explanationDe:
          'Laut Absatz [3] erklärt Frau Leiser die Hauptaufgaben einer Bank, während die Lehrlinge aus dem Berufsalltag erzählen.',
        explanationAr:
          'تشرح السيدة لايزر المهام الرئيسية للبنك وتقدم الشركة، بينما يتحدث المتدربون عن حياتهم اليومية في العمل (الفقرة [3]).',
      },
      {
        number: 8,
        prompt: 'An dem Informationsnachmittag …',
        options: {
          A: 'bekamen die Jugendlichen eine Liste mit Bewerbungstipps.',
          B: 'war die Gruppe interessiert und hat gut zugehört.',
          C: 'wurden viele Fragen gestellt.',
        },
        solution: 'B',
        evidenceQuote:
          'Sie ist zufrieden mit dem Nachmittag. Die Gruppe war sehr aufmerksam.',
        explanationDe:
          'Frau Leiser lobt in Absatz [4], dass die Gruppe sehr aufmerksam war – also interessiert zugehört hat.',
        explanationAr:
          'تعبّر السيدة لايزر عن رضاها وتقول إن المجموعة كانت منتبهة ومهتمة جداً (الفقرة [4]).',
      },
      {
        number: 9,
        prompt: 'Tugba Kaptan …',
        options: {
          A: 'fand es gut, dass sie am Schalter arbeiten durfte.',
          B: 'fand es schade, dass an diesem Nachmittag die Schule ausgefallen ist.',
          C: 'hat viele Informationen bekommen.',
        },
        solution: 'C',
        evidenceQuote:
          'Ich habe viele Dinge erfahren, die ich bisher nicht gewusst habe.',
        explanationDe:
          'Tugba sagt in Absatz [5], dass ihr der Tag weitergeholfen hat und sie viele neue Dinge erfahren hat.',
        explanationAr:
          'تقول توغبا في الفقرة [5] إنها تعرفت على أشياء كثيرة لم تكن تعرفها من قبل.',
      },
      {
        number: 10,
        prompt: 'Alan Blank …',
        options: {
          A: 'möchte später gern bei einer Bank arbeiten.',
          B: 'möchte viele Dinge besser nicht selbst entscheiden.',
          C: 'weiß noch nicht, was er machen will.',
        },
        solution: 'A',
        evidenceQuote:
          'Die Bank ist eigentlich mein Traumberuf und bietet mir nach der Lehre viele Entscheidungsmöglichkeiten.',
        explanationDe:
          'Alan bezeichnet die Bank als seinen Traumberuf und sucht gezielt nach einer Lehrstelle in diesem Bereich (Absatz [6]).',
        explanationAr:
          'يصف آلان العمل في البنك بأنه مهنة أحلامه ويرغب في إيجاد تدريب مهني في هذا المجال (الفقرة [6]).',
      },
    ],
  },

  // ============================================================
  // 05 SOPHIE (6=C, 7=A, 8=A, 9=A, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-05-sophie',
    exerciseNumber: 5,
    code: 'B1-L2-05',
    title: '05 · Sophie',
    shortName: 'Sophie',
    articleTitle: 'Die Sendung mit der Maus',
    articleSubtitle: 'Eine Ausstellung über die berühmte Fernsehserie',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'SPEYER. Mit dem Fragebogen in der Hand marschieren die Grundschüler durch das Historische Museum in Speyer. „Wie heißt doch noch mal der, der die Maus gezeichnet hat?“, fragt Anna. Lisa entdeckt den Namen neben dem Zeichenpult. „Friedrich Streich“, kritzelt sie auf ihr Blatt. Allerdings erst, nachdem sie sich bei einem erwachsenen Ausstellungsbesucher vergewissert hat, dass diese Information auch richtig ist.',
      '„Maus Oleum“ heißt die Ausstellung im Jungen Museum, die sich mit einem Stück Fernsehgeschichte beschäftigt. Sie zeigt über 30 Jahre der Geschichte der „Sendung mit der Maus“. In den farbenfrohen Räumen wird gezeigt, was und wer hinter den Lach- und Sachgeschichten steckt. Eine Weltkarte beweist, dass die Maus international bekannt ist. Kaum ein Land, in dem die beliebte Kindersendung nicht zu sehen ist.',
      'Die orangefarbene Maus erklärt die Welt, indem sie selbstverständlich gewordene Dinge hinterfragt. Mit welchen Mitteln dies geschieht, das zeigt die Ausstellung. Was steckt in einer Parkuhr? Wie funktioniert eine Luftpumpe? Woraus wird Creme gemacht? Wie kommen die Löcher in den Käse? Mit solchen und anderen Fragen verblüfft und fasziniert die Maus auch ihre großen Zuschauer, die sich schlagartig daran erinnern, dass sie einst entschieden neugieriger waren. Wie Detektive, die im Auftrag der Kinder ganz genau hingucken, gehen die Macher an jede Sendung heran. Sie wollen genauso viel wissen und verstehen wie die Kinder selbst. Deshalb wird zum Beispiel die Parkuhr einfach aufgeschraubt oder das Innere einer Fahrradpumpe gezeigt.',
      'An Vorschlägen, was die Maus erklären könnte, fehlt es nicht. Woche für Woche kommen Briefe aus aller Welt. Einige davon sind auch in der Ausstellung zu lesen. „Liebe Maus“, heißt es da. „Wir sind heute an einem Druckzentrum vorbeigefahren. Bitte sage uns doch, wie eine Zeitung gemacht wird.“ Seit 1971 ist die Maus aktiv: Sie reist in die Vergangenheit oder blickt in die Zukunft, sie beantwortet Fragen und lässt Kinder aus verschiedenen Ländern selbst erzählen. Auch schwierige Themen wie Politik sind dank der Maus kinderleicht zu verstehen.',
      'Überall dort, wo man in der Ausstellung etwas anfassen und ausprobieren kann, wo kleine und große Geheimnisse gelüftet werden, staunen die kleinen Besucher. Bilder werden zum Laufen gebracht, Töne erzeugt und Kameras getestet.',
      'Die Maus ist inzwischen auch bei Künstlern beliebt. Sie ist auf Bildern, Postkarten und Plakaten auf der ganzen Welt zu sehen. Schöner aber sind die kleinen Kunstwerke aus Kinderhand, die die Fernsehmacher im Laufe der Jahre gesammelt haben: bunte Bilder und sogar ein Puppentheater ganz aus Pappe – alles für die Maus.',
      'Öffnungszeiten: Die Ausstellung in Speyer ist noch bis zum 27. Oktober geöffnet. Dienstags bis sonntags von 10 bis 18 Uhr, mittwochs bis 20 Uhr.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Die Maus …',
        options: {
          A: 'führt Kinder durch das Museum.',
          B: 'wird in einer Werbefirma gezeichnet.',
          C: 'wurde von Friedrich Streich erfunden.',
        },
        solution: 'C',
        evidenceQuote:
          '„Wie heißt doch noch mal der, der die Maus gezeichnet hat?“, fragt Anna. Lisa entdeckt den Namen neben dem Zeichenpult. „Friedrich Streich“, kritzelt sie auf ihr Blatt.',
        explanationDe:
          'In Absatz [1] erfahren die Kinder im Museum, dass Friedrich Streich die Maus gezeichnet bzw. geschaffen hat.',
        explanationAr:
          'تبيّن الفقرة [1] أن فريدريش شترايش هو الذي رسم وابتكر شخصية الفأرة.',
      },
      {
        number: 7,
        prompt: 'Das Thema der Ausstellung …',
        options: {
          A: 'ist die Geschichte der Sendung mit der Maus.',
          B: 'ist 30 Jahre Junges Museum.',
          C: 'sind Kinder aus aller Welt.',
        },
        solution: 'A',
        evidenceQuote:
          'Sie zeigt über 30 Jahre der Geschichte der „Sendung mit der Maus“.',
        explanationDe:
          'Absatz [2] beschreibt direkt, dass die Ausstellung „Maus Oleum“ über 30 Jahre der Geschichte der Fernsehserie zeigt.',
        explanationAr:
          'توضح الفقرة [2] أن المعرض يتناول أكثر من 30 عاماً من تاريخ برنامج "Sendung mit der Maus".',
      },
      {
        number: 8,
        prompt: 'Die Sendung mit der Maus …',
        options: {
          A: 'erhält Post aus der ganzen Welt.',
          B: 'hat es schwer, noch neue Themen zu finden.',
          C: 'nimmt nur Vorschläge von Kindern an.',
        },
        solution: 'A',
        evidenceQuote: 'Woche für Woche kommen Briefe aus aller Welt.',
        explanationDe:
          'Laut Absatz [4] treffen jede Woche Briefe mit Themenvorschlägen aus aller Welt bei der Redaktion ein.',
        explanationAr:
          'بحسب الفقرة [4] تصل إلى البرنامج أسبوعياً رسائل واقتراحات من جميع أنحاء العالم.',
      },
      {
        number: 9,
        prompt: 'Die Ausstellung …',
        options: {
          A: 'erlaubt den Kindern, mit den Ausstellungsstücken zu spielen.',
          B: 'erlaubt den Kindern nicht, die Ausstellungsstücke anzufassen.',
          C: 'ist nur für Kinder geöffnet.',
        },
        solution: 'A',
        evidenceQuote:
          'Überall dort, wo man in der Ausstellung etwas anfassen und ausprobieren kann, wo kleine und große Geheimnisse gelüftet werden, staunen die kleinen Besucher.',
        explanationDe:
          'In Absatz [5] steht ausdrücklich, dass die Besucher Dinge anfassen, ausprobieren, Töne erzeugen und Kameras testen können.',
        explanationAr:
          'تؤكد الفقرة [5] أنه يُسمح للأطفال بلمس المعروضات وتجربتها واللعب بها.',
      },
      {
        number: 10,
        prompt: 'Die Maus …',
        options: {
          A: 'erhält von den Kindern Geschenke aus verschiedenen Materialien.',
          B: 'gibt es nur auf Postkarten und Plakaten zu kaufen.',
          C: 'ist aus Wolle und Papier.',
        },
        solution: 'A',
        evidenceQuote:
          'Schöner aber sind die kleinen Kunstwerke aus Kinderhand, die die Fernsehmacher im Laufe der Jahre gesammelt haben: bunte Bilder und sogar ein Puppentheater ganz aus Pappe – alles für die Maus.',
        explanationDe:
          'Kinder schicken der Maus bunte Bilder und gebastelte Werke wie ein Puppentheater aus Pappe (Absatz [6]).',
        explanationAr:
          'تحصل الفأرة من الأطفال على أعمال فنية وهدايا متنوعة مثل الصور الملونة ومسرح دمى من الكرتون (الفقرة [6]).',
      },
    ],
  },

  // ============================================================
  // 06 NADJA / CLAUDIA (6=B, 7=B, 8=B, 9=C, 10=C)
  // ============================================================
  {
    id: 'b1-lesen2-06-nadja-claudia',
    exerciseNumber: 6,
    code: 'B1-L2-06',
    title: '06 · Nadja / Claudia',
    shortName: 'Nadja / Claudia',
    articleTitle: 'Verheiratet mit Handy und Computer',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Die Woche mit sechzig bis achtzig Arbeitsstunden war für Volkmar Bergmann ganz normal. Der Gründer und Chefingenieur einer Software-Firma hatte von montags bis freitags einen Zwölfstundentag und arbeitete auch an Samstagen und Sonntagen. Das Geschäft ging sehr gut. Die Firma wurde immer größer: 1.100 Mitarbeiterinnen und Mitarbeiter – darauf konnte Volkmar Bergmann wirklich stolz sein.',
      'Die Arbeit machte ihm Spaß, jedenfalls so lange, bis sein Sohn geboren wurde. Auf einmal fing er an, die Dinge in einem anderen Licht zu sehen. Er wollte aus dem Stress mit Nacht- und Wochenendarbeit herauskommen. Jahrelang gelang ihm das nicht. Erst als er sich entschlossen hatte, sein Leben vollkommen zu ändern, wurde es besser: Heute arbeitet Bergmann nur 20 Stunden die Woche, als Berater für die Firma, die ihm früher einmal gehörte. Er hat Zeit für die Kinder und sagt: „Ich bin zufriedener als jemals zuvor in meinem Leben.“',
      'Glück gehabt. Anderen Vielarbeitern ist eine solche Änderung nicht möglich, sie bleiben mit ihrem Schreibtisch verheiratet. „Ein 24-Stunden-Arbeitstag ist der Trend“, sagt Bryan E. Robinson, Professor in den USA. Millionen von Arbeitnehmern geben ihre ganze Kraft für ihren Job. Wir leben in einer Welt, die vor allem den Menschen alle Chancen bietet, für die die Arbeit das Wichtigste im Leben ist, den sogenannten Workaholics. Diese Menschen können Gutes nur noch in ihrer Arbeit tun. Sie haben längst die Fähigkeit verloren, ein Privatleben zu führen und sich um ihre Familie und ihre Freunde zu kümmern.',
      'Die Schwierigkeiten der Menschen, die an der Krankheit Workaholismus leiden, nehmen ständig zu. Immer mehr Menschen laufen Gefahr, von ihrer Arbeit regelrecht aufgefressen zu werden. Das Ende dieser Entwicklung lässt sich leicht absehen: Die Mitarbeiter werden häufiger krank, Arbeitsfreude und Motivation nehmen ab, es kommt zu Fehlern und Pannen. Das Familienleben leidet.',
      'Moderne Technik und Medien machen es möglich: Durch das Handy ist man überall und jederzeit erreichbar. Mit Laptops und Mini-Computern ist man unabhängig vom Arbeitsplatz und kann von jedem Ort der Welt aus im Internet surfen oder seine elektronische Post erledigen. Die räumliche Grenze zwischen dem Zuhause und dem Büro besteht für viele nicht mehr. Der Arbeitsplatz wird als Zuhause angesehen und das Zuhause wird zum Arbeitsplatz. Eigentlich waren die neuen Medien dazu gedacht, die Arbeit einfacher zu machen. In Wirklichkeit führen sie dazu, dass die Arbeit immer tiefer in den Bereich der Freizeit eindringt. Ein Privatleben, in dem man von der Arbeit einmal ganz abschalten kann, gibt es schon heute für viele nicht mehr.',
      'Inzwischen gibt es Seminare für Arbeitskranke, in denen die Teilnehmenden lernen sollen, wieder zu leben und nicht nur zu funktionieren. Der Psychologe Ulrich Beer gibt seinen Patienten in einer solchen Situation einen einfachen Rat: Im Kalender müssen genauso viele private wie berufliche Termine stehen. Familie und Beruf sind gleich wichtig.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Volkmar Bergmann …',
        options: {
          A: 'wollte bei einer anderen Firma arbeiten.',
          B: 'wollte mehr Zeit für sein Privatleben haben.',
          C: 'wollte nur noch nachts und an Wochenenden arbeiten.',
        },
        solution: 'B',
        evidenceQuote:
          'Er wollte aus dem Stress mit Nacht- und Wochenendarbeit herauskommen.',
        explanationDe:
          'Nach der Geburt seines Sohnes wollte Bergmann den Dauerstress beenden und arbeitet heute nur noch 20 Stunden, um Zeit für die Kinder zu haben (Absatz [2]).',
        explanationAr:
          'بعد ولادة ابنه أراد بيرغمان الخروج من ضغط العمل المتواصل وتقليص ساعاته ليحصل على وقت لحياته الخاصة وعائلته (الفقرة [2]).',
      },
      {
        number: 7,
        prompt: 'Es gibt viele Menschen, …',
        options: {
          A: 'die gerne einen anderen Schreibtisch hätten.',
          B: 'die heute bereits arbeitskrank sind.',
          C: 'die pro Woche nur noch 24 Stunden arbeiten.',
        },
        solution: 'B',
        evidenceQuote:
          'Die Schwierigkeiten der Menschen, die an der Krankheit Workaholismus leiden, nehmen ständig zu.',
        explanationDe:
          'Absatz [3]–[4] beschreibt Millionen von „Workaholics“, die an der Krankheit Workaholismus (Arbeitssucht) leiden.',
        explanationAr:
          'توضح الفقرة [3]–[4] أن أعداد المصابين بمرض إدمان العمل (Workaholismus) في ازدياد مستمر.',
      },
      {
        number: 8,
        prompt: 'Durch die moderne Technik …',
        options: {
          A: 'haben die Menschen mehr Zeit für das Privatleben.',
          B: 'kann die Arbeit fast überall erledigt werden.',
          C: 'wird es in Zukunft immer weniger Arbeit geben.',
        },
        solution: 'B',
        evidenceQuote:
          'Mit Laptops und Mini-Computern ist man unabhängig vom Arbeitsplatz und kann von jedem Ort der Welt aus im Internet surfen oder seine elektronische Post erledigen.',
        explanationDe:
          'Durch Handy und Laptop ist man nicht mehr an das Büro gebunden und kann von überall aus arbeiten (Absatz [5]).',
        explanationAr:
          'بفضل الهاتف المحمول والحاسوب المحمول يمكن إنجاز العمل من أي مكان في العالم تقريباً (الفقرة [5]).',
      },
      {
        number: 9,
        prompt: 'Laut Professor Robinson …',
        options: {
          A: 'wollen viele Menschen weniger arbeiten.',
          B: 'kann viel Arbeit den Menschen gut tun.',
          C: 'leben viele Menschen nur noch für ihren Beruf.',
        },
        solution: 'C',
        evidenceQuote:
          'Millionen von Arbeitnehmern geben ihre ganze Kraft für ihren Job.',
        explanationDe:
          'In Absatz [3] erklärt Professor Robinson, dass ein 24-Stunden-Arbeitstag der Trend sei und Millionen ihre ganze Kraft in den Job stecken.',
        explanationAr:
          'يوضح البروفيسور روبنسون في الفقرة [3] أن ملايين الموظفين يكرسون كل طاقتهم لوظيفتهم وفقدوا القدرة على عيش حياة خاصة.',
      },
      {
        number: 10,
        prompt: 'In Seminaren sollen die Teilnehmer lernen, …',
        options: {
          A: 'kranken Mitarbeitern zu helfen.',
          B: 'wie man die Arbeit im Büro besser organisieren kann.',
          C: 'ein gesundes Verhältnis zur Arbeit zu finden.',
        },
        solution: 'C',
        evidenceQuote:
          'Inzwischen gibt es Seminare für Arbeitskranke, in denen die Teilnehmenden lernen sollen, wieder zu leben und nicht nur zu funktionieren.',
        explanationDe:
          'Ziel der Seminare ist es, Familie und Beruf wieder ins Gleichgewicht zu bringen und ein gesundes Verhältnis zur Arbeit zu finden (Absatz [6]).',
        explanationAr:
          'تهدف هذه الندوات إلى تعليم المشاركين كيف يعيشون من جديد ويوازنون بشكل صحي بين العمل والحياة الخاصة (الفقرة [6]).',
      },
    ],
  },

  // ============================================================
  // 07 NICOLE (6=C, 7=A, 8=A, 9=B, 10=A)
  // ============================================================
  {
    id: 'b1-lesen2-07-nicole',
    exerciseNumber: 7,
    code: 'B1-L2-07',
    title: '07 · Nicole',
    shortName: 'Nicole',
    articleTitle: 'Computerkurse sind schon für Kinder spannend',
    articleSubtitle: 'Schreiben, Rechnen, Programme installieren',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Schaden oder nützen Computer unseren Kindern? Das fragen sich viele Eltern. Ein Computerkurs-Veranstalter ist sich ganz sicher: Wenn man den Kindern beibringt, den Computer richtig einzusetzen, ist er sogar eine Lernhilfe. Seit fünf Jahren bietet Franz Krapfenbauer Computerkurse für Kinder zwischen sieben und vierzehn Jahren an und ist von seinen Schülern begeistert. Am liebsten würden die Kinder drei Stunden ohne Pause durcharbeiten. Und das, obwohl in seinen Kursen nicht gespielt wird, sondern der Computer als Lernhilfe genutzt wird. Im ersten Kurs lernen die Kinder den Umgang mit dem Betriebssystem und erste Grundzüge der Textverarbeitung. Das Geheimnis von Krapfenbauer: „Ich erkläre die Programme in der Sprache der Kinder und langweile sie nicht mit technischen Details.“ Sein Talent entdeckte er, als sich seine eigenen Kinder für den PC zu interessieren begannen. Seine Tochter brachte immer mehr Mitschüler zum sonntäglichen PC-Training mit, bis eines Tages klar war: Das muss auf professionelle Beine gestellt werden.',
      'Das Schwierigste war, einen passenden und vor allem kostengünstigen Raum zu finden, denn Geld brachten die Kinderkurse am Anfang sehr wenig ein. Ein Bekannter, der Direktor eines Hotels ist, hatte schließlich die passende Lösung: Die Schulungsräume im Hotel stehen den Kindern nun an den Wochenenden zur Verfügung. Allgemein rät Krapfenbauer, Kinder so früh wie möglich an den Computer zu lassen, allerdings nur unter Aufsicht und mit den richtigen Programmen. Beim Computer ist es wie beim Fernseher: Wenn man ihn als Kindermädchen einsetzt, ohne sich darum zu kümmern, was die Kinder damit machen, kann das negative Folgen haben. Schon für drei- bis vierjährige Kinder gibt es sehr gute Spielprogramme, die mit Vorschulaufgaben vergleichbar sind.',
      'Gerade in der Zeit nach Weihnachten haben Krapfis Kindercomputerkurse Hochsaison. Viele Eltern haben einen Computer unter den Christbaum gestellt und wollen jetzt, dass ihre Kinder frühzeitig damit umgehen lernen. Wobei der Seminarleiter für manche Eltern sogar zu viel Wissen weitergibt. Einige Eltern haben sich schon beschwert, weil ihre Kinder jetzt Hausaufgaben am Computer lösen. Die manchmal befürchtete Überforderung der Kinder hat Krapfenbauer noch nicht erlebt. Ganz im Gegenteil, die Kleinen sind oft gar nicht zu stoppen, wenn sie wieder etwas Neues erlernt haben. Viele Teilnehmer kommen dann auch gern zu den nächsten Kursen. Zeichenprogramme oder Spiele kommen in den Computerkursen höchstens als Belohnung am Rande vor.',
      'Das größte Hindernis auf dem Weg zum Computerexperten ist für die Kinder in manchen Fällen die negative Einstellung der Eltern. „Die Erwachsenen kennen oft nur die komplizierten Datenbankanwendungen und Programme aus dem Büro und können sich gar nicht vorstellen, was man mit dem Computer noch alles machen kann“, bedauert Krapfenbauer. Natürlich wirkt sich diese negative Grundeinstellung auch auf die Kinder aus. Überraschenderweise sind es dann oft die Großeltern, die für Computerkurse das Geld geben, damit ihre Enkelkinder mit dem PC richtig umgehen lernen.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'In den Computerkursen von Franz Krapfenbauer …',
        options: {
          A: 'lernen die Kinder vor allem neue Computerspiele kennen.',
          B: 'lernen Kinder ab 14 Jahren das richtige Arbeiten mit dem Computer.',
          C: 'werden die Computerprogramme so einfach wie möglich erklärt.',
        },
        solution: 'C',
        evidenceQuote:
          '„Ich erkläre die Programme in der Sprache der Kinder und langweile sie nicht mit technischen Details.“',
        explanationDe:
          'Krapfenbauer vermeidet komplizierte technische Details und erklärt kindgerecht und einfach (Absatz [1]).',
        explanationAr:
          'يشرح كرابفنباور البرامج بلغة الأطفال وبأبسط صورة دون إملالهم بالتفاصيل التقنية (الفقرة [1]).',
      },
      {
        number: 7,
        prompt: 'Am Anfang war es für Franz Krapfenbauer schwierig, …',
        options: {
          A: 'einen geeigneten Raum für die Kurse zu finden.',
          B: 'genug Kinder für den Computerkurs zu finden.',
          C: 'seine Tochter für den Computer zu begeistern.',
        },
        solution: 'A',
        evidenceQuote:
          'Das Schwierigste war, einen passenden und vor allem kostengünstigen Raum zu finden, denn Geld brachten die Kinderkurse am Anfang sehr wenig ein.',
        explanationDe:
          'Absatz [2] nennt das Finden eines passenden, bezahlbaren Raums als größte Anfangsschwierigkeit.',
        explanationAr:
          'تذكر الفقرة [2] أن أصعب أمر في البداية كان إيجاد قاعة مناسبة وغير مكلفة للدورات.',
      },
      {
        number: 8,
        prompt: 'Herr Krapfenbauer meint, …',
        options: {
          A: 'dass auch kleine Kinder mit dem Computer arbeiten sollen.',
          B: 'dass Kinder unter vier Jahren zu jung für den Computer seien.',
          C: 'dass sich Kinder alleine mit dem Computer beschäftigen sollen.',
        },
        solution: 'A',
        evidenceQuote:
          'Allgemein rät Krapfenbauer, Kinder so früh wie möglich an den Computer zu lassen, allerdings nur unter Aufsicht und mit den richtigen Programmen.',
        explanationDe:
          'Er empfiehlt einen möglichst frühen Einstieg (schon ab 3–4 Jahren mit passenden Programmen), allerdings unter Aufsicht (Absatz [2]).',
        explanationAr:
          'ينصح كرابفنباور بإتاحة الحاسوب للأطفال في سن مبكرة جداً تحت الإشراف ومع البرامج المناسبة (الفقرة [2]).',
      },
      {
        number: 9,
        prompt: 'Viele Kinder …',
        options: {
          A: 'machen im Kurs ihre Hausaufgaben am Computer.',
          B: 'machen nach dem ersten Kurs noch einen weiteren Kurs.',
          C: 'probieren im Kurs neue Computerspiele aus.',
        },
        solution: 'B',
        evidenceQuote:
          'Viele Teilnehmer kommen dann auch gern zu den nächsten Kursen.',
        explanationDe:
          'Laut Absatz [3] sind die Kinder so motiviert, dass viele anschließend weitere Kurse besuchen.',
        explanationAr:
          'توضح الفقرة [3] أن كثيراً من الأطفال المشاركين يعودون لحضور الدورات التالية.',
      },
      {
        number: 10,
        prompt: 'Franz Krapfenbauer erzählt, …',
        options: {
          A: 'dass die Computerkurse oft von den Großeltern bezahlt werden.',
          B: 'dass einige Eltern selbst als Computerexperten arbeiten.',
          C: 'dass er auch Computerkurse in Büros plant.',
        },
        solution: 'A',
        evidenceQuote:
          'Überraschenderweise sind es dann oft die Großeltern, die für Computerkurse das Geld geben, damit ihre Enkelkinder mit dem PC richtig umgehen lernen.',
        explanationDe:
          'In Absatz [4] berichtet er, dass häufig die Großeltern die Kursgebühren für ihre Enkel übernehmen.',
        explanationAr:
          'يذكر في الفقرة [4] أن الأجداد هم غالباً من يدفعون تكاليف دورات الحاسوب لأحفادهم.',
      },
    ],
  },

  // ============================================================
  // 08 ANDREAS (6=C, 7=C, 8=A, 9=B, 10=B)
  // ============================================================
  {
    id: 'b1-lesen2-08-andreas',
    exerciseNumber: 8,
    code: 'B1-L2-08',
    title: '08 · Andreas',
    shortName: 'Andreas',
    articleTitle: 'Das machen wir mit links',
    articleSubtitle: 'Leben',
    isFreeForGuests: false,
    recommendedMinutes: 20,
    paragraphs: [
      'Über eine Million Österreicher sind Linkshänder – und langsam setzen sie sich durch in der Rechtshänder-Welt. „Schau, der macht das mit der linken Hand.“ Solche und ähnliche Kommentare hörte der gelernte Porzellanformer Gerhard Spur (51) von Besuchern, die die Porzellanmanufaktur im Wiener Augarten besichtigten und dem Künstler beim Herstellen eines Kunstwerkes zusahen – allerdings nur früher, als nur die rechte Hand die sogenannte „schöne Hand“ war, die man zum Arbeiten, Schreiben usw. verwenden durfte. Heute ist es offensichtlich normal, dass jemand mit der linken Hand Vasen aus Porzellan bearbeitet. Gerhard Spur wird jedenfalls nicht mehr bestaunt.',
      'Links arbeiten: Gut 15 Prozent der Menschheit sind Linkshänder. Über die Gründe für Linkshändigkeit ist sich die Wissenschaft nicht einig. Fest steht nur: Wenn Kinder gezwungen werden, statt mit der linken Hand mit der rechten Hand zu schreiben, hat dies schwerwiegende Folgen. „Dies führt zu Knoten im Kopf“, so die Linkshänder-Expertin Johanna Barbara Sattler. Spätestens wenn umgeschulte Kinder mit dem Lesen und Schreiben beginnen, macht sich das Chaos im Kopf bemerkbar. In der Schule ist es mittlerweile verboten, Linkshänder auf rechts umzuschulen. Probleme machen allerdings noch Arbeitsplätze, die nicht für Linkshänder geeignet sind, erklärt Erich Pospischill, Leiter des arbeitsmedizinischen Zentrums Mödling: „Schon die Computermaus auf der falschen Seite führt zu rascherer Ermüdung, weil das Gehirn durch das ständige Umdenken zusätzlich belastet wird.“',
      'Lösungen im Betrieb: Die Maschine, an der Slata Tanasic tagtäglich arbeitet, funktioniert von links unten nach rechts oben. Genau verkehrt für die 41-Jährige, die seit 21 Jahren im Seibert-Elektronikwerk arbeitet. „Ich habe gesagt, dass ich mit der Maschine so nicht arbeiten kann.“ Und das wurde akzeptiert. Slata wurde in einen anderen Arbeitsbereich versetzt und macht jetzt Arbeiten, die auch mit der linken Hand möglich sind: Montieren und Vorbereiten der Bauteile.',
      'Eltern können helfen: Bei Kleinkindern lässt sich nicht sofort erkennen, ob sie links- oder rechtshändig sind, sagt die Expertin Sattler: „Viele Kinder ahmen zuerst die Tätigkeiten in unserer rechtshändigen Welt nach.“ Deshalb rät Sattler den Eltern, ihren Kindern beim Herausfinden ihrer Händigkeit zu helfen: „Blumen gießen mit einer kleinen Kanne, einen Ball werfen – bei diesen Handlungen greifen Kinder automatisch mit der starken Hand zu.“ Und dann sollten Eltern bereits erste Konsequenzen ziehen.',
    ],
    questions: [
      {
        number: 6,
        prompt: 'Gerhard Spur …',
        options: {
          A: 'arbeitet heute nur noch mit der rechten Hand.',
          B: 'arbeitete früher mit Linkshändern zusammen.',
          C: 'stellt seine Kunstwerke mit der linken Hand her.',
        },
        solution: 'C',
        evidenceQuote:
          'Heute ist es offensichtlich normal, dass jemand mit der linken Hand Vasen aus Porzellan bearbeitet.',
        explanationDe:
          'Der Porzellanformer Gerhard Spur bearbeitet seine Porzellanvasen bzw. Kunstwerke mit der linken Hand (Absatz [1]).',
        explanationAr:
          'يصنع فنان الخزف غيرهارد شبور أعماله الفنية بيده اليسرى، وهو ما أصبح أمراً طبيعياً اليوم (الفقرة [1]).',
      },
      {
        number: 7,
        prompt: 'Heute ist wissenschaftlich bewiesen, dass …',
        options: {
          A: 'es eine klare Ursache für Linkshändigkeit gibt.',
          B: 'Linkshänder besser im Lesen und Schreiben sind.',
          C: 'Linkshändern das Schreiben mit der rechten Hand schadet.',
        },
        solution: 'C',
        evidenceQuote:
          'Fest steht nur: Wenn Kinder gezwungen werden, statt mit der linken Hand mit der rechten Hand zu schreiben, hat dies schwerwiegende Folgen.',
        explanationDe:
          'Die Gründe sind noch ungeklärt, aber es steht fest, dass das Umschulen auf rechts schwerwiegende Folgen hat und schadet (Absatz [2]).',
        explanationAr:
          'رغم عدم وضوح الأسباب، فإن الثابت علمياً هو أن إجبار الأعسر على الكتابة باليد اليمنى له عواقب ضارة وخطيرة (الفقرة [2]).',
      },
      {
        number: 8,
        prompt: 'Erich Pospischill meint, dass …',
        options: {
          A: 'es für Linkshänder sehr oft keine geeigneten Arbeitsplätze gibt.',
          B: 'Linkshänder vor allem im Computerbereich eingesetzt werden.',
          C: 'Linkshänder wesentlich öfter krank sind.',
        },
        solution: 'A',
        evidenceQuote:
          'Probleme machen allerdings noch Arbeitsplätze, die nicht für Linkshänder geeignet sind, erklärt Erich Pospischill',
        explanationDe:
          'Pospischill weist in Absatz [2] darauf hin, dass viele Arbeitsplätze noch nicht für Linkshänder geeignet sind.',
        explanationAr:
          'يشير إريك بوسبيشيل في الفقرة [2] إلى أن أماكن العمل غير الملائمة للعُسر لا تزال تسبب مشاكل كبيرة.',
      },
      {
        number: 9,
        prompt: 'Frau Slata Tanasic …',
        options: {
          A: 'arbeitet seit 41 Jahren in der gleichen Firma.',
          B: 'erledigt alle Arbeiten mit der linken Hand.',
          C: 'ist seit 21 Jahren an der gleichen Maschine beschäftigt.',
        },
        solution: 'B',
        evidenceQuote:
          'Slata wurde in einen anderen Arbeitsbereich versetzt und macht jetzt Arbeiten, die auch mit der linken Hand möglich sind: Montieren und Vorbereiten der Bauteile.',
        explanationDe:
          'Sie wurde versetzt und führt nun gezielt Tätigkeiten aus, die sie mit der linken Hand erledigen kann (Absatz [3]).',
        explanationAr:
          'نُقلت سلاتا إلى قسم آخر حيث تقوم الآن بجميع الأعمال التي يمكن إنجازها باليد اليسرى (الفقرة [3]).',
      },
      {
        number: 10,
        prompt: 'Laut der Linkshänder-Expertin Johanna Sattler …',
        options: {
          A: 'haben Linkshänder meistens auch linkshändige Eltern.',
          B: 'kann man Linkshändigkeit bei kleinen Kindern nicht gleich entdecken.',
          C: 'sind linkshändige Kinder besonders gut im Ballspielen.',
        },
        solution: 'B',
        evidenceQuote:
          'Bei Kleinkindern lässt sich nicht sofort erkennen, ob sie links- oder rechtshändig sind, sagt die Expertin Sattler',
        explanationDe:
          'Absatz [4] sagt wörtlich, dass man bei Kleinkindern nicht sofort erkennen kann, welche Hand die stärkere ist.',
        explanationAr:
          'تؤكد الخبيرة في الفقرة [4] أنه لا يمكن اكتشاف ما إذا كان الطفل أعسر أم أيمن فوراً في سن مبكرة.',
      },
    ],
  },
];
