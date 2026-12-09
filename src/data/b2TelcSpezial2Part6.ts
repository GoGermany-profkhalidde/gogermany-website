import type { B2TelcSpezial2Topic } from '../types/b2TelcSpezial2';

/**
 * Teil 6 (Abschluss) der 6-teiligen Sammlung „B2 telc Spezial 2“ (S. 500–525):
 * Thema 71 Sprachwandel (Sprachbausteine 2 mit offiziellem Wortkasten & Lösungsschlüssel).
 */
export const B2_TELC_SPEZIAL2_PART6_TOPICS: B2TelcSpezial2Topic[] = [
  {
    id: 'b2sp2-71-sprachwandel',
    topicNumber: 71,
    code: '71',
    title: '71 Sprachwandel',
    subtitleAr: 'تغيّر اللغة الألمانية وتطورها في عصر الرقمنة (قواعد 2)',
    partBatch: 6,
    sprachbausteine2: {
      id: 'b2sp2-71-sprachwandel-sb2',
      part: 'sprachbausteine-2',
      setNumber: 71,
      collectionLabel: 'B2 telc Spezial 2 · 71 Sprachwandel',
      titleDe: '71 Sprachwandel – Sprachbausteine 2 (Sprachwandel)',
      titleAr: 'القواعد والتراكيب الجزء 2 · تغيّر اللغة (Sprachwandel)',
      themeTag: 'Sprachwandel',
      durationMinutes: 15,
      maxPoints: 15,
      instructionDe:
        'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort aus dem Wortkasten (a–o) in die jeweilige Lücke (31–40) passt. Jedes Wort darf nur einmal verwendet werden.',
      instructionAr:
        'اقرأ النص التالي واختر الكلمة المناسبة من الصندوق (a–o) لكل فراغ من 31 إلى 40 (تُستخدم كل كلمة مرة واحدة فقط).',
      textTitle: 'Sprachwandel',
      paragraphs: [
        'Deutsche Sprache, schwere Sprache! Warum heißt es zum Beispiel das Mädchen, wenn Mädchen doch immer weiblich sind? Wieso hat man Angst vor Spinnen und nicht wegen Spinnen? Die Erklärung ist simpel und frustrierend [31]! Im Laufe der Zeit haben sich durch unseren Sprachgebrauch sprachliche Phänomene etabliert, die heutzutage als willkürlich und unlogisch empfunden werden können.',
        'Sprachhistoriker Rüdiger Müllerlein sagt [32]: „In Deutschland gibt es keine Institution, die regelt, was falsch und was richtig ist. Da sich unsere Sprache in einem stetigen Wandel befindet, müssen alle Grammatikbücher, die auf dem Markt sind, deshalb regelmäßig erneuert werden.“ Vor allem für Deutschlernende stellt dies eine große Herausforderung dar. Woher [33] man denn, was richtig und was falsch ist, wenn sich das ständig ändert? Darauf antwortet der Sprachhistoriker: „Derzeit orientiert man sich an der Sprache, die im Rundfunk und im Fernsehen gesprochen wird.“',
        'Für Deutschlernende, die noch [34] Zeit zu Zeit im Regeldschungel herumirren, gibt es aber laut Rüdiger Müllerlein Grund zur Hoffnung: „Da die sozialen Medien das klassische Fernsehen nach und nach verdrängen, passt sich unsere Sprache auch in den anderen Bereichen immer mehr an dieses sogenannte Social-Media-Deutsch [35].“ Die Meinungen über diese Entwicklungen gehen auseinander. So [36] Kritiker beispielsweise ein verbindliches Regelwerk, in dem Rechtschreibung, Aussprache und Grammatik geregelt sind. Sie sehen diese Veränderungen nämlich als Zeichen des Sprachverfalls. Die Verbindung, die man [37] der eigenen Kultur hat, könne verloren gehen, wenn viele deutsche Begriffe von englischen Ausdrücken verdrängt werden würden.',
        'Rüdiger Müllerlein [38] von diesem Anliegen wenig: „Im Zeitalter der Globalisierung ergibt es keinen Sinn, eine Sprache konservieren zu wollen. Es gibt zum Beispiel immer wieder neue technische Begriffe, die in den Sprachgebrauch aufgenommen werden müssen, da mitunter die notwendige deutsche [39] Verfügung stehen.“ Sprache ist also ein Spiegel der Gesellschaft und Sprachwandel somit ein natürlicher Prozess, der sich durch ein Regelwerk nicht aufhalten [40].',
      ],
      wordBank: {
        a: 'AN',
        b: 'AUF',
        c: 'DAZU',
        d: 'FORDERN',
        e: 'FÖRDERN',
        f: 'GLEICHZEITIG',
        g: 'HÄLT',
        h: 'KANN',
        i: 'KENNT',
        j: 'LÄSST',
        k: 'VON',
        l: 'WEISS',
        m: 'ZU',
        n: 'ZUGLEICH',
        o: 'ZUR',
      },
      gaps: [
        {
          gapNumber: 31,
          solution: 'n',
          explanationDe:
            'Das nachgestellte Adverb „zugleich“ verbindet zwei Eigenschaften: „simpel und frustrierend zugleich!“ (= beides gleichzeitig).',
          explanationAr:
            'الظرف «zugleich» (في الوقت نفسه) يربط بين الصفتين: التفسير بسيط ومحبط في آنٍ واحد.',
        },
        {
          gapNumber: 32,
          solution: 'c',
          explanationDe:
            'Das Pronominaladverb „dazu“ verweist auf das zuvor genannte Thema: „Sprachhistoriker Rüdiger Müllerlein sagt dazu: …“.',
          explanationAr:
            'الظرف «dazu» يعود على الموضوع السابق بمعنى: يقول المؤرخ اللغوي حول ذلك.',
        },
        {
          gapNumber: 33,
          solution: 'l',
          explanationDe:
            'Mit einem W-Fragesatz („was richtig und was falsch ist“) steht das Verb „wissen“ in der 3. Person Singular: „Woher weiß man denn…“.',
          explanationAr:
            'مع الجملة الاستفهامية غير المباشرة «was richtig und was falsch ist» نستخدم الفعل «wissen» مع «man»: «Woher weiß man».',
        },
        {
          gapNumber: 34,
          solution: 'k',
          explanationDe:
            'Feste zeitliche Wendung: „von Zeit zu Zeit“ (= ab und zu / gelegentlich).',
          explanationAr:
            'تعبير زمني ثابت: «von Zeit zu Zeit» أي من حين إلى آخر.',
        },
        {
          gapNumber: 35,
          solution: 'a',
          explanationDe:
            'Trennbares reflexives Verb „sich anpassen an + Akkusativ“: „passt sich … an dieses sogenannte Social-Media-Deutsch an“.',
          explanationAr:
            'الفعل الانعكاسي المنفصل «sich anpassen» يتطلب البادئة «an» في نهاية الجملة بمعنى: تتكيّف لغتنا مع لغة وسائل التواصل.',
        },
        {
          gapNumber: 36,
          solution: 'd',
          explanationDe:
            '„fordern“ (= verlangen) passt zum Subjekt im Plural „Kritiker“: „So fordern Kritiker beispielsweise ein verbindliches Regelwerk“ (nicht „fördern“ = unterstützen).',
          explanationAr:
            'الفعل «fordern» (يطالبون) يناسب الفاعل الجمع «Kritiker»، أي يطالب النقاد بقواعد ملزمة، بخلاف «fördern» التي تعني يدعم.',
        },
        {
          gapNumber: 37,
          solution: 'm',
          explanationDe:
            'Das Nomen „Verbindung“ steht hier mit der Präposition „zu + Dativ“: „Die Verbindung, die man zu der eigenen Kultur hat“.',
          explanationAr:
            'الاسم «Verbindung» (الصلة/العلاقة) يقترن هنا بحرف الجر «zu + Dativ»: الصلة التي تربط المرء بثقافته.',
        },
        {
          gapNumber: 38,
          solution: 'g',
          explanationDe:
            'Feste Redewendung: „wenig / nichts von etwas halten“ (= eine geringe Meinung von etwas haben) → „hält von diesem Anliegen wenig“.',
          explanationAr:
            'تعبير اصطلاحي ثابت: «wenig von etwas halten» أي لا يرى قيمة كبيرة في هذا المطلب.',
        },
        {
          gapNumber: 39,
          solution: 'o',
          explanationDe:
            'Feste Nomen-Verb-Verbindung: „zur Verfügung stehen“ (= vorhanden/verfügbar sein).',
          explanationAr:
            'تعبير ثابت: «zur Verfügung stehen» بمعنى أن يكون متاحاً أو متوفراً.',
        },
        {
          gapNumber: 40,
          solution: 'j',
          explanationDe:
            'Passiversatzform „sich + Infinitiv + lassen“ (= kann nicht aufgehalten werden): „der sich durch ein Regelwerk nicht aufhalten lässt“.',
          explanationAr:
            'صيغة بديلة للمبني للمجهول «sich + Infinitiv + lassen» تعني: عملية طبيعية لا يمكن إيقافها بقواعد رسمية.',
        },
      ],
    },
  },
];
