import type {
  CTestExercise,
  DafArticleBadge,
  GlossaryEntry,
  GrammarClozeItem,
  GrammarLevel,
  GrammarMcItem,
  GrammarMistake,
  GrammarTopic,
  ReadingTextItem,
  VerbListTabKey,
  VerbListTable,
} from "../types/dozentenGrammarStudio";

interface RawTopicCatalogEntry {
  ref?: string;
  subGroup?: string;
  id?: string;
  level?: GrammarLevel;
  category?: string;
  title?: string;
  subtitle?: string;
  summaryDe?: string;
  summaryAr?: string;
  rule1?: [string, string, string];
  rule2?: [string, string, string];
  rule3?: [string, string, string];
  rule4?: [string, string, string];
  mistakes?: GrammarMistake[];
  tableHeaders?: string[];
  tableRows?: string[][];
  examples?: [string, string, string?][];
  cloze?: [string, string, string, string?][];
  mc?: [string, string[], number, string, string?];
}

const CANONICAL_CATEGORY_MAP: Record<string, string> = {
  "4. Verben • Verbergänzungen": "4. Verbergänzungen",
  "5. Artikel / Nomenbegleiter": "7. Artikel / Nomenbegleiter",
  "6. Adjektive / Deklination": "8. Adjektive / Deklination",
  "7. Pronomen & Präpositionen": "10. Pronomen / Fürwörter",
  "7. Präpositionen": "11. Präpositionen",
  "8. Satzlehre & Syntax": "16. Satzlehre • Nebensätze",
};

const DETAILED_TOPICS: Record<string, GrammarTopic> = {
  "a1-artikel": {
    "id": "a1-artikel",
    "level": "A1",
    "category": "5. Artikel / Nomenbegleiter",
    "title": "Bestimmter & unbestimmter Artikel (Nominativ & Akkusativ)",
    "subtitle": "Maskulin (der/ein), Feminin (die/eine), Neutrum (das/ein) und Plural (die/–)",
    "summaryDe": "Im Deutschen hat jedes Nomen ein grammatisches Geschlecht (Genus): maskulin (der), feminin (die) oder neutrum (das). Im Akkusativ (Wen oder was?) ändert sich nur der maskuline Artikel von 'der/ein' zu 'den/einen'.",
    "summaryAr": "في اللغة الألمانية لكل اسم جنس نحوي: مذكر (der)، مؤنث (die)، أو محايد (das). في حالة النصب (Akkusativ) تتغير أداة المذكر فقط من der/ein إلى den/einen.",
    "rules": [
      {
        "headingDe": "1. Bestimmter Artikel (der, die, das, die)",
        "textDe": "Den bestimmten Artikel benutzt man, wenn eine Person oder Sache bekannt oder konkret bestimmt ist: der Tisch, die Lampe, das Buch, die Bücher (Plural).",
        "textAr": "تُستخدم أداة التعريف (der, die, das) عندما يكون الشخص أو الشيء معروفاً أو محدداً."
      },
      {
        "headingDe": "2. Unbestimmter Artikel (ein, eine, ein)",
        "textDe": "Den unbestimmten Artikel benutzt man, wenn etwas neu eingeführt oder nicht genau bestimmt ist. Im Plural gibt es keinen unbestimmten Artikel (Nullartikel).",
        "textAr": "تُستخدم أداة التنكير (ein, eine) عندما نذكر الشيء لأول مرة. في الجمع لا توجد أداة تنكير."
      },
      {
        "headingDe": "3. Veränderung im Akkusativ (nur Maskulin!)",
        "textDe": "Nach Verben wie 'haben, kaufen, suchen, brauchen, essen, trinken, lesen' steht das Objekt im Akkusativ: Ich kaufe den Tisch / einen Tisch. Feminin, Neutrum und Plural bleiben unverändert.",
        "textAr": "بعد أفعال مثل haben و kaufen و suchen يأتي المفعول به في حالة Akkusativ، وتتغير فيه أداة المذكر فقط إلى den / einen."
      },
      {
        "headingDe": "4. Lernstrategie: Nomen immer mit Artikel & Plural lernen",
        "textDe": "Lernen Sie jedes neue Wort zusammen mit der Farbe und dem Artikel: Blau = der (Maskulin), Rot = die (Feminin), Grün = das (Neutrum), Gelb = die (Plural).",
        "textAr": "احفظ كل كلمة جديدة دائماً مع أداتها وصيغة الجمع الخاصة بها."
      }
    ],
    "mistakes": [
      {
        "wrong": "Ich habe ein Bruder und ich kaufe der Apfel.",
        "right": "Ich habe einen Bruder und ich kaufe den Apfel.",
        "reasonDe": "'Bruder' und 'Apfel' sind maskulin (der) und stehen nach 'haben' und 'kaufen' im Akkusativ → einen / den.",
        "reasonAr": "كلمتا Bruder و Apfel مذكر وتقعان بعد فعلي haben و kaufen في حالة Akkusativ لذا نستخدم einen / den."
      }
    ],
    "table": {
      "captionDe": "Deklination der Artikel im Nominativ und Akkusativ",
      "headers": [
        "Kasus",
        "Maskulin (der)",
        "Feminin (die)",
        "Neutrum (das)",
        "Plural (die)"
      ],
      "rows": [
        {
          "label": "Nominativ (bestimmt)",
          "cells": [
            {
              "text": "der Tisch",
              "badge": "art-der"
            },
            {
              "text": "die Tasche",
              "badge": "art-die"
            },
            {
              "text": "das Buch",
              "badge": "art-das"
            },
            {
              "text": "die Bücher",
              "badge": "art-pl"
            }
          ]
        },
        {
          "label": "Nominativ (unbestimmt)",
          "cells": [
            {
              "text": "ein Tisch",
              "badge": "art-der"
            },
            {
              "text": "eine Tasche",
              "badge": "art-die"
            },
            {
              "text": "ein Buch",
              "badge": "art-das"
            },
            {
              "text": "– Bücher",
              "badge": "art-pl"
            }
          ]
        },
        {
          "label": "Akkusativ (bestimmt)",
          "cells": [
            {
              "text": "den Tisch (!)",
              "badge": "art-der"
            },
            {
              "text": "die Tasche",
              "badge": "art-die"
            },
            {
              "text": "das Buch",
              "badge": "art-das"
            },
            {
              "text": "die Bücher",
              "badge": "art-pl"
            }
          ]
        },
        {
          "label": "Akkusativ (unbestimmt)",
          "cells": [
            {
              "text": "einen Tisch (!)",
              "badge": "art-der"
            },
            {
              "text": "eine Tasche",
              "badge": "art-die"
            },
            {
              "text": "ein Buch",
              "badge": "art-das"
            },
            {
              "text": "– Bücher",
              "badge": "art-pl"
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "Das ist <strong>ein</strong> Kugelschreiber. Ich brauche <strong>den</strong> Kugelschreiber.",
        "ar": "هذا قلم حبر. أنا أحتاج القلم.",
        "note": "Nom → Akk m"
      },
      {
        "de": "Hier liegt <strong>eine</strong> Zeitung. Liest du <strong>die</strong> Zeitung?",
        "ar": "هنا توجد صحيفة. هل تقرأ الصحيفة؟",
        "note": "Feminin"
      },
      {
        "de": "Wir kaufen <strong>ein</strong> Wörterbuch und <strong>einen</strong> Rucksack.",
        "ar": "نحن نشتري قاموساً وحقيبة ظهر.",
        "note": "Akk n + m"
      },
      {
        "de": "Der Lehrer erklärt <strong>die</strong> Regeln und <strong>die</strong> Beispiele.",
        "ar": "يشرح المعلم القواعد والأمثلة.",
        "note": "Plural"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Ergänzen Sie den passenden Artikel im Nominativ oder Akkusativ.",
      "instructionAr": "أكمل الجمل بالأداة المناسبة في حالة الرفع أو النصب.",
      "items": [
        {
          "before": "1. Ich kaufe heute",
          "answer": "einen",
          "after": "Tisch für mein Zimmer. (der Tisch – unbestimmt)",
          "hint": "Akkusativ m"
        },
        {
          "before": "2. Wo ist",
          "answer": "die",
          "after": "Tasche von Sara? (die Tasche – bestimmt)",
          "hint": "Nominativ f"
        },
        {
          "before": "3. Wir suchen",
          "answer": "eine",
          "after": "Wohnung in Köln. (die Wohnung – unbestimmt)",
          "hint": "Akkusativ f"
        },
        {
          "before": "4. Hast du",
          "answer": "den",
          "after": "Schlüssel für die Tür? (der Schlüssel – bestimmt)",
          "hint": "Akkusativ m"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Wählen Sie die richtige Artikelform aus.",
      "items": [
        {
          "question": "Ich trinke morgens gern ______ Kaffee. (der Kaffee)",
          "options": [
            "ein",
            "einen",
            "eine"
          ],
          "correctIndex": 1,
          "explanationDe": "'trinken' verlangt den Akkusativ. Da 'der Kaffee' maskulin ist, heißt es 'einen Kaffee'.",
          "explanationAr": "الفعل trinken يتطلب حالة Akkusativ، وبما أن Kaffee مذكر تصبح الأداة einen."
        }
      ]
    }
  },
  "a1-praesens": {
    "id": "a1-praesens",
    "level": "A1",
    "category": "1. Verben • Konjugation",
    "title": "Regelmäßige Verben im Präsens",
    "subtitle": "Verbstamm + Personalendungen (-e, -st, -t, -en, -t, -en)",
    "summaryDe": "Regelmäßige (schwache) Verben bestehen aus dem Verbstamm und der Personalendung. Man entfernt die Infinitiv-Endung '-en' (z. B. lern-en → Verbstamm: lern) und hängt die Endung an.",
    "summaryAr": "تتكون الأفعال المنتظمة في المضارع من جذر الفعل مضافاً إليه نهاية الضمير الشخصي بعد حذف نهاية المصدر -en.",
    "rules": [
      {
        "headingDe": "1. Standard-Endungen im Präsens",
        "textDe": "ich -e (lerne), du -st (lernst), er/sie/es -t (lernt), wir -en (lernen), ihr -t (lernt), sie/Sie -en (lernen).",
        "textAr": "النهايات القياسية في المضارع هي: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en."
      },
      {
        "headingDe": "2. Besonderheit bei Verbstamm auf -t, -d, -chn, -ffn",
        "textDe": "Endet der Verbstamm auf -t oder -d (z. B. arbeiten, warten, finden), schiebt man bei 'du', 'er/sie/es' und 'ihr' ein '-e-' ein: du arbeitest, er arbeitet, ihr arbeitet.",
        "textAr": "إذا انتهى جذر الفعل بحرف t أو d نضيف حرف e قبل النهاية لتسهيل النطق: du arbeitest, er arbeitet."
      },
      {
        "headingDe": "3. Verbstamm auf -s, -ss, -ß, -z, -tz",
        "textDe": "Endet der Verbstamm auf einen Zischlaut (heißen, tanzen, reisen, sitzen), fällt das '-s' bei 'du' weg: du heißt (NICHT heißst!), du tanzt, du reist.",
        "textAr": "إذا انتهى جذر الفعل بصوت صفير مثل ß أو z نضع -t فقط مع du: du heißt, du tanzt."
      },
      {
        "headingDe": "4. Verben auf -eln und -ern (wandern, sammeln)",
        "textDe": "Bei Verben auf '-eln' und '-ern' entfällt im Infinitiv nur das '-n'. Bei 'ich' fällt bei '-eln' meist das 'e' weg: ich sammle, wir sammeln, wir wandern.",
        "textAr": "الأفعال المنتهية بـ -eln و -ern تأخذ في الجمع -n فقط (wir wandern, wir sammeln)."
      }
    ],
    "mistakes": [
      {
        "wrong": "Du heißst Sara und er arbeit im Büro.",
        "right": "Du heißt Sara und er arbeitet im Büro.",
        "reasonDe": "Nach '-ß' steht bei 'du' nur '-t' (heißt). Nach Stamm auf '-t' braucht 'er' ein zusätzliches '-e-' (arbeitet).",
        "reasonAr": "بعد ß نضع -t فقط مع du، وعندما ينتهي الجذر بـ t نضيف e قبل t مع er."
      }
    ],
    "table": {
      "captionDe": "Konjugationsmuster regelmäßiger Verben im Präsens",
      "headers": [
        "Pronomen",
        "Endung",
        "lernen (Standard)",
        "arbeiten (Stamm auf -t)",
        "heißen (Stamm auf -ß)"
      ],
      "rows": [
        {
          "label": "ich",
          "cells": [
            {
              "text": "-e",
              "badge": "art-der"
            },
            {
              "text": "lerne"
            },
            {
              "text": "arbeite"
            },
            {
              "text": "heiße"
            }
          ]
        },
        {
          "label": "du",
          "cells": [
            {
              "text": "-st",
              "badge": "art-die"
            },
            {
              "text": "lernst"
            },
            {
              "text": "arbeitest (!)"
            },
            {
              "text": "heißt (!)"
            }
          ]
        },
        {
          "label": "er / sie / es",
          "cells": [
            {
              "text": "-t",
              "badge": "art-das"
            },
            {
              "text": "lernt"
            },
            {
              "text": "arbeitet (!)"
            },
            {
              "text": "heißt"
            }
          ]
        },
        {
          "label": "wir",
          "cells": [
            {
              "text": "-en",
              "badge": "art-pl"
            },
            {
              "text": "lernen"
            },
            {
              "text": "arbeiten"
            },
            {
              "text": "heißen"
            }
          ]
        },
        {
          "label": "ihr",
          "cells": [
            {
              "text": "-t",
              "badge": "art-das"
            },
            {
              "text": "lernt"
            },
            {
              "text": "arbeitet (!)"
            },
            {
              "text": "heißt"
            }
          ]
        },
        {
          "label": "sie / Sie",
          "cells": [
            {
              "text": "-en",
              "badge": "art-pl"
            },
            {
              "text": "lernen"
            },
            {
              "text": "arbeiten"
            },
            {
              "text": "heißen"
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "Wir <strong>lernen</strong> zusammen Deutsch bei GoGermany.",
        "ar": "نتعلم الألمانية معاً في GoGermany.",
        "note": "wir + -en"
      },
      {
        "de": "Warum <strong>wartest</strong> du schon wieder auf den Bus?",
        "ar": "لماذا تنتظر الحافلة مرة أخرى؟",
        "note": "warten → wartest"
      },
      {
        "de": "Wie <strong>heißen</strong> Sie und wo <strong>wohnen</strong> Sie?",
        "ar": "ما اسم حضرتك وأين تسكن؟",
        "note": "Höflichkeitsform Sie"
      },
      {
        "de": "Am Wochenende <strong>wandern</strong> wir gern in den Bergen.",
        "ar": "في عطلة نهاية الأسبوع نتنزه سيراً في الجبال.",
        "note": "wandern"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Konjugieren Sie die regelmäßigen Verben im Präsens.",
      "instructionAr": "صرّف الأفعال المنتظمة التالية في زمن المضارع.",
      "items": [
        {
          "before": "1. Ich",
          "answer": "kaufe",
          "after": "heute frisches Obst auf dem Markt. (kaufen)",
          "hint": "ich + -e"
        },
        {
          "before": "2. Wann",
          "answer": "beginnt",
          "after": "der Unterricht am Montag? (beginnen)",
          "hint": "er/es + -t"
        },
        {
          "before": "3. Warum",
          "answer": "antwortest",
          "after": "du nicht auf meine Nachricht? (antworten)",
          "hint": "Stamm auf -t → -est"
        },
        {
          "before": "4. Meine Eltern",
          "answer": "wohnen",
          "after": "seit zehn Jahren in Köln. (wohnen)",
          "hint": "Plural + -en"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Wählen Sie die richtige Verbform.",
      "items": [
        {
          "question": "Mein Kollege ______ jeden Tag acht Stunden im Büro. (arbeiten)",
          "options": [
            "arbitt",
            "arbeitet",
            "arbeitst"
          ],
          "correctIndex": 1,
          "explanationDe": "Der Stamm 'arbeit-' endet auf -t, deshalb braucht die 3. Person Singular ein '-et': arbeitet.",
          "explanationAr": "جذر الفعل ينتهي بحرف t لذا نضيف -et في المفرد الغائب."
        }
      ]
    }
  },
  "a1-trennbare-verben": {
    "id": "a1-trennbare-verben",
    "level": "A1",
    "category": "1. Verben • Konjugation",
    "title": "Trennbare und untrennbare Verben",
    "subtitle": "Satzklammer im Hauptsatz: Präfix am Satzende vs. untrennbare Vorsilben",
    "summaryDe": "Viele deutsche Verben bestehen aus einer Vorsilbe (Präfix) und einem Basisverb. Bei trennbaren Verben (z. B. einkaufen, aufstehen, anrufen) wandert das betonte Präfix im Hauptsatz ganz ans Satzende.",
    "summaryAr": "تتكون أفعال كثيرة في الألمانية من بادئة وفعل أساسي. في الأفعال المنفصلة تنتقل البادئة المشددة إلى نهاية الجملة الرئيسية تماماً.",
    "rules": [
      {
        "headingDe": "1. Trennbare Präfixe (betont!)",
        "textDe": "Typische trennbare Präfixe sind: ab-, an-, auf-, aus-, ein-, fern-, mit-, nach-, vor-, weg-, zu-, zurück-. Beispiel: Ich kaufe im Supermarkt ein.",
        "textAr": "البادئات المنفصلة تكون مشددة في النطق وتنتقل إلى آخر الجملة مثل: ab-, an-, auf-, aus-, ein-, mit-, vor-, zurück-."
      },
      {
        "headingDe": "2. Untrennbare Präfixe (unbetont!)",
        "textDe": "Die Vorsilben be-, emp-, ent-, er-, ge-, miss-, ver-, zer- werden NIE getrennt: Ich verstehe den Satz. Er bezahlt die Rechnung.",
        "textAr": "البادئات غير المنفصلة (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) لا تنفصل أبداً عن الفعل."
      },
      {
        "headingDe": "3. Trennbare Verben mit Modalverb & im Nebensatz",
        "textDe": "Steht ein Modalverb auf Position 2, bleibt das trennbare Verb zusammen am Ende: Ich muss heute einkaufen. Im Nebensatz bleibt es ebenfalls zusammen: ..., weil ich um 7 Uhr aufstehe.",
        "textAr": "مع الأفعال الناقصة وفي الجملة الجانبية تبقى البادئة متصلة بالفعل في نهاية الجملة."
      },
      {
        "headingDe": "4. Partizip II (Perfekt)",
        "textDe": "Bei trennbaren Verben steht '-ge-' zwischen Präfix und Stamm (eingekauft, aufgestanden), bei untrennbaren Verben gibt es KEIN 'ge-' (verstanden, bezahlt).",
        "textAr": "في الماضي التام يدخل المقطع ge- بين البادئة والفعل المنفصل (eingekauft)، بينما لا يأخذ الفعل غير المنفصل ge- أبداً (verstanden)."
      }
    ],
    "mistakes": [
      {
        "wrong": "Ich einkaufe heute Obst und du verstehst nicht.",
        "right": "Ich kaufe heute Obst ein und du verstehst nicht.",
        "reasonDe": "'einkaufen' ist trennbar ('ein' ans Ende!), während 'verstehen' untrennbar ist ('ver-' bleibt am Verb).",
        "reasonAr": "الفعل einkaufen منفصل فتذهب ein إلى آخر الجملة، أما verstehen فغير منفصل."
      }
    ],
    "table": {
      "captionDe": "Vergleich: Trennbare vs. untrennbare Verben",
      "headers": [
        "Typ",
        "Präfixe",
        "Infinitiv",
        "Präsens (Hauptsatz)",
        "Perfekt (Partizip II)"
      ],
      "rows": [
        {
          "label": "Trennbar",
          "cells": [
            {
              "text": "ein-, an-, auf-, ab-, mit-",
              "badge": "art-der"
            },
            {
              "text": "einkaufen"
            },
            {
              "text": "Ich kaufe heute ein."
            },
            {
              "text": "hat eingekauft"
            }
          ]
        },
        {
          "label": "Trennbar",
          "cells": [
            {
              "text": "auf-, zurück-, vor-",
              "badge": "art-der"
            },
            {
              "text": "aufstehen"
            },
            {
              "text": "Er steht um 7 Uhr auf."
            },
            {
              "text": "ist aufgestanden"
            }
          ]
        },
        {
          "label": "Untrennbar",
          "cells": [
            {
              "text": "ver-, be-, er-, ent-",
              "badge": "art-die"
            },
            {
              "text": "verstehen"
            },
            {
              "text": "Wir verstehen alles."
            },
            {
              "text": "hat verstanden (!)"
            }
          ]
        },
        {
          "label": "Untrennbar",
          "cells": [
            {
              "text": "be-, ge-, miss-, zer-",
              "badge": "art-die"
            },
            {
              "text": "bezahlen"
            },
            {
              "text": "Sie bezahlt sofort."
            },
            {
              "text": "hat bezahlt (!)"
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "Der Zug <strong>fährt</strong> pünktlich um 8:15 Uhr <strong>ab</strong>.",
        "ar": "ينطلق القطار في الموعد تماماً الساعة 8:15.",
        "note": "abfahren (trennbar)"
      },
      {
        "de": "<strong>Rufst</strong> du mich heute Abend bitte <strong>an</strong>?",
        "ar": "هل تتصل بي مساء اليوم من فضلك؟",
        "note": "anrufen (trennbar)"
      },
      {
        "de": "Der Lehrer <strong>erklärt</strong> die neue Regel sehr gut.",
        "ar": "يشرح المعلم القاعدة الجديدة بشكل ممتاز.",
        "note": "erklären (untrennbar)"
      },
      {
        "de": "Ich <strong>lade</strong> dich herzlich zu meiner Party <strong>ein</strong>.",
        "ar": "أدعوك بكل سرور إلى حفلتي.",
        "note": "einladen (trennbar)"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Ergänzen Sie das trennbare Präfix am Satzende oder das konjugierte Verb.",
      "instructionAr": "أكمل الجمل بالبادئة المنفصلة في نهاية الجملة أو بالفعل المصرف.",
      "items": [
        {
          "before": "1. Ich stehe jeden Morgen um 6:30 Uhr",
          "answer": "auf",
          "after": ". (aufstehen)",
          "hint": "Präfix auf-"
        },
        {
          "before": "2. Wann",
          "answer": "kaufst",
          "after": "du im Supermarkt ein? (einkaufen – du)",
          "hint": "du + kaufen"
        },
        {
          "before": "3. Bitte machen Sie das Fenster",
          "answer": "zu",
          "after": ", es ist kalt! (zumachen)",
          "hint": "Präfix zu-"
        },
        {
          "before": "4. Wir",
          "answer": "verstehen",
          "after": "die deutsche Grammatik immer besser. (verstehen)",
          "hint": "untrennbar!"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Welche Satzstellung ist richtig?",
      "items": [
        {
          "question": "Bilden Sie einen Satz mit 'fernsehen' (er / abends / gern):",
          "options": [
            "Er fernsieht abends gern.",
            "Er sieht abends gern fern.",
            "Er sieht fern abends gern."
          ],
          "correctIndex": 1,
          "explanationDe": "'fernsehen' ist ein trennbares Verb: 'sieht' steht auf Position 2 und 'fern' steht ganz am Ende.",
          "explanationAr": "الفعل fernsehen منفصل، لذا يأتي sieht في المركز الثاني و fern في نهاية الجملة."
        }
      ]
    }
  },
  "a2-perfekt": {
    "id": "a2-perfekt",
    "level": "A2",
    "category": "2. Verben • Tempus",
    "title": "Das Perfekt (Vergangenheit mit 'haben' und 'sein')",
    "subtitle": "Bildung mit Hilfsverb (Position 2) + Partizip II (Satzende)",
    "summaryDe": "Das Perfekt ist die wichtigste Vergangenheitsform in der gesprochenen deutschen Sprache. Es besteht aus dem konjugierten Hilfsverb ('haben' oder 'sein') auf Position 2 und dem Partizip II ganz am Satzende.",
    "summaryAr": "الماضي التام (Perfekt) هو أهم صيغة للماضي في اللغة المحكية، ويتكون من الفعل المساعد (haben أو sein) في المركز الثاني واسم المفعول (Partizip II) في نهاية الجملة.",
    "rules": [
      {
        "headingDe": "1. Wann benutzt man 'sein' als Hilfsverb?",
        "textDe": "Man benutzt 'sein' bei Verben der Ortsveränderung (fahren, gehen, fliegen, kommen, reisen), der Zustandsänderung (aufstehen, einschlafen, aufwachen) sowie bei 'sein', 'bleiben' und 'passieren'.",
        "textAr": "نستخدم sein مع أفعال الحركة والانتقال المكاني وتغير الحالة ومع الأفعال sein و bleiben و passieren."
      },
      {
        "headingDe": "2. Wann benutzt man 'haben' als Hilfsverb?",
        "textDe": "Alle anderen Verben (ca. 90 % aller Verben, alle Verben mit Akkusativobjekt sowie alle reflexiven Verben) bilden das Perfekt mit 'haben': Ich habe gelernt / gegessen / mich gefreut.",
        "textAr": "تأخذ بقية الأفعال (حوالي 90% من الأفعال والأفعال المتعدية والمنعكسة) الفعل المساعد haben."
      },
      {
        "headingDe": "3. Partizip II der regelmäßigen Verben",
        "textDe": "Regelmäßige Verben bilden das Partizip II mit 'ge- + Verbstamm + -(e)t': lernen → gelernt, kaufen → gekauft, arbeiten → gearbeitet.",
        "textAr": "الأفعال المنتظمة تُصاغ بـ ge + الجذر + t مثل: gelernt, gekauft."
      },
      {
        "headingDe": "4. Partizip II der unregelmäßigen Verben & Verben auf -ieren",
        "textDe": "Starke Verben enden auf '-en' und wechseln oft den Vokal (trinken → getrunken, schreiben → geschrieben). Verben auf '-ieren' haben KEIN 'ge-' (studieren → studiert, telefonieren → telefoniert).",
        "textAr": "الأفعال القوية تنتهي بـ -en (getrunken, geschrieben)، والأفعال المنتهية بـ -ieren لا تأخذ ge- (studiert)."
      }
    ],
    "mistakes": [
      {
        "wrong": "Gestern ich habe nach Berlin gefahren und habe viel gestudiert.",
        "right": "Gestern bin ich nach Berlin gefahren und habe viel studiert.",
        "reasonDe": "'fahren' (Ortswechsel) verlangt 'sein' + Inversion (bin ich). 'studieren' endet auf '-ieren' und hat kein 'ge-' (studiert).",
        "reasonAr": "الفعل fahren يدل على حركة فيأخذ sein، والفعل studieren ينتهي بـ -ieren فلا يأخذ ge-."
      }
    ],
    "table": {
      "captionDe": "Bildungsmuster des Perfekts",
      "headers": [
        "Verbtyp",
        "Infinitiv",
        "Hilfsverb",
        "Partizip II",
        "Beispielsatz im Perfekt"
      ],
      "rows": [
        {
          "label": "Regelmäßig",
          "cells": [
            {
              "text": "lernen"
            },
            {
              "text": "haben",
              "badge": "art-der"
            },
            {
              "text": "gelernt"
            },
            {
              "text": "Ich habe gestern Deutsch gelernt."
            }
          ]
        },
        {
          "label": "Unregelmäßig",
          "cells": [
            {
              "text": "schreiben"
            },
            {
              "text": "haben",
              "badge": "art-der"
            },
            {
              "text": "geschrieben"
            },
            {
              "text": "Er hat eine E-Mail geschrieben."
            }
          ]
        },
        {
          "label": "Ortswechsel",
          "cells": [
            {
              "text": "fahren"
            },
            {
              "text": "sein (!)",
              "badge": "art-die"
            },
            {
              "text": "gefahren"
            },
            {
              "text": "Wir sind nach München gefahren."
            }
          ]
        },
        {
          "label": "Endung -ieren",
          "cells": [
            {
              "text": "telefonieren"
            },
            {
              "text": "haben",
              "badge": "art-der"
            },
            {
              "text": "telefoniert (!)"
            },
            {
              "text": "Sie hat lange mit Sara telefoniert."
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "Am Wochenende <strong>sind</strong> wir ans Meer <strong>gefahren</strong>.",
        "ar": "في عطلة نهاية الأسبوع سافرنا إلى البحر.",
        "note": "Ortswechsel → sein"
      },
      {
        "de": "Was <strong>hast</strong> du gestern Abend <strong>gegessen</strong>?",
        "ar": "ماذا أكلت مساء أمس؟",
        "note": "essen → gegessen"
      },
      {
        "de": "Mein Bruder <strong>hat</strong> in Deutschland Informatik <strong>studiert</strong>.",
        "ar": "درس أخي المعلوماتية في ألمانيا.",
        "note": "-ieren ohne ge-"
      },
      {
        "de": "Ich <strong>bin</strong> heute schon um 6 Uhr <strong>aufgestanden</strong>.",
        "ar": "استيقظت اليوم منذ الساعة السادسة.",
        "note": "trennbar + sein"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Ergänzen Sie 'haben' oder 'sein' in der richtigen Form.",
      "instructionAr": "أكمل الجمل بالتصريف الصحيح للفعل المساعد haben أو sein.",
      "items": [
        {
          "before": "1. Gestern",
          "answer": "habe",
          "after": "ich ein spannendes Buch gelesen. (lesen)",
          "hint": "Akkusativobjekt → haben"
        },
        {
          "before": "2. Wann",
          "answer": "seid",
          "after": "ihr gestern Abend nach Hause gekommen? (kommen)",
          "hint": "Ortswechsel + ihr → seid"
        },
        {
          "before": "3. Meine Schwester",
          "answer": "ist",
          "after": "vor zwei Jahren nach Berlin gezogen. (umziehen)",
          "hint": "Ortswechsel → ist"
        },
        {
          "before": "4. Wir",
          "answer": "haben",
          "after": "uns sehr über deinen Besuch gefreut. (sich freuen)",
          "hint": "reflexiv → haben"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Wählen Sie das richtige Partizip II.",
      "items": [
        {
          "question": "Der Zug ist pünktlich in Frankfurt ______.",
          "options": [
            "angekommt",
            "angekommen",
            "geankommen"
          ],
          "correctIndex": 1,
          "explanationDe": "'ankommen' ist trennbar und stark: an + ge + kommen = angekommen.",
          "explanationAr": "الفعل ankommen منفصل وقوي لذا اسم المفعول هو angekommen."
        }
      ]
    }
  },
  "a2-wechselpraepositionen": {
    "id": "a2-wechselpraepositionen",
    "level": "A2",
    "category": "7. Präpositionen",
    "title": "Wechselpräpositionen (Wo? Dativ vs. Wohin? Akkusativ)",
    "subtitle": "an, auf, hinter, in, neben, über, unter, vor, zwischen",
    "summaryDe": "Die neun Wechselpräpositionen verlangen bei einer Position oder Ruhe (Frage: Wo?) den Dativ und bei einer Richtungsbewegung zu einem Ziel (Frage: Wohin?) den Akkusativ.",
    "summaryAr": "تأخذ حروف الجر المتغيرة التسعة حالة Dativ عند السؤال بـ Wo? (المكان الثابت) وحالة Akkusativ عند السؤال بـ Wohin? (الحركة والاتجاه).",
    "rules": [
      {
        "headingDe": "1. Die 9 Wechselpräpositionen",
        "textDe": "an, auf, hinter, in, neben, über, unter, vor, zwischen. Sie beschreiben die räumliche Lage oder Richtung.",
        "textAr": "حروف الجر التسعة هي: an, auf, hinter, in, neben, über, unter, vor, zwischen."
      },
      {
        "headingDe": "2. Frage 'Wo?' → Dativ (Position / Ruhe)",
        "textDe": "Typische Positionsverben sind: liegen, stehen, sitzen, hängen, sein, wohnen. Artikel im Dativ: dem (m/n), der (f), den + -n (Pl.).",
        "textAr": "مع السؤال Wo? والأفعال الدالة على الثبات (liegen, stehen, sitzen, hängen) نستخدم حالة Dativ."
      },
      {
        "headingDe": "3. Frage 'Wohin?' → Akkusativ (Richtung / Bewegung)",
        "textDe": "Typische Richtungsverben sind: legen, stellen, setzen, hängen, gehen, fahren, fliegen. Artikel im Akkusativ: den (m), die (f), das (n), die (Pl.).",
        "textAr": "مع السؤال Wohin? والأفعال الدالة على الحركة والوضع (legen, stellen, setzen, gehen) نستخدم حالة Akkusativ."
      },
      {
        "headingDe": "4. Häufige Verschmelzungen",
        "textDe": "in + dem = im, in + das = ins, an + dem = am, an + das = ans, auf + das = aufs.",
        "textAr": "الاختصارات الشائعة: in + dem = im، و in + das = ins، و an + dem = am."
      }
    ],
    "mistakes": [
      {
        "wrong": "Ich stelle die Tasse auf dem Tisch. Jetzt steht sie auf den Tisch.",
        "right": "Ich stelle die Tasse auf den Tisch (Wohin?). Jetzt steht sie auf dem Tisch (Wo?).",
        "reasonDe": "'stellen' = Richtung (Wohin? → Akkusativ: den Tisch). 'stehen' = Position (Wo? → Dativ: dem Tisch).",
        "reasonAr": "الفعل stellen يدل على الحركة (Akkusativ: den)، أما stehen فيدل على الثبات (Dativ: dem)."
      }
    ],
    "table": {
      "captionDe": "Gegenüberstellung: Wohin? (Akkusativ) vs. Wo? (Dativ)",
      "headers": [
        "Genus",
        "Wohin? (Akkusativ)",
        "Beispiel (Richtung)",
        "Wo? (Dativ)",
        "Beispiel (Position)"
      ],
      "rows": [
        {
          "label": "Maskulin (der Tisch)",
          "cells": [
            {
              "text": "auf den",
              "badge": "art-der"
            },
            {
              "text": "Ich lege das Buch auf den Tisch."
            },
            {
              "text": "auf dem",
              "badge": "art-der"
            },
            {
              "text": "Das Buch liegt auf dem Tisch."
            }
          ]
        },
        {
          "label": "Feminin (die Tasche)",
          "cells": [
            {
              "text": "in die",
              "badge": "art-die"
            },
            {
              "text": "Ich stecke den Pass in die Tasche."
            },
            {
              "text": "in der",
              "badge": "art-die"
            },
            {
              "text": "Der Pass ist in der Tasche."
            }
          ]
        },
        {
          "label": "Neutrum (das Kino)",
          "cells": [
            {
              "text": "in das / ins",
              "badge": "art-das"
            },
            {
              "text": "Wir gehen heute Abend ins Kino."
            },
            {
              "text": "in dem / im",
              "badge": "art-das"
            },
            {
              "text": "Wir sitzen schon im Kino."
            }
          ]
        },
        {
          "label": "Plural (die Bücher)",
          "cells": [
            {
              "text": "zwischen die",
              "badge": "art-pl"
            },
            {
              "text": "Stell das Heft zwischen die Bücher."
            },
            {
              "text": "zwischen den",
              "badge": "art-pl"
            },
            {
              "text": "Das Heft steht zwischen den Büchern."
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "Ich hänge das Bild <strong>an die</strong> Wand. Jetzt hängt es <strong>an der</strong> Wand.",
        "ar": "أعلّق الصورة على الحائط. الآن هي معلقة على الحائط.",
        "note": "die Wand (f)"
      },
      {
        "de": "Die Kinder laufen <strong>in den</strong> Garten und spielen <strong>im</strong> Garten.",
        "ar": "يركض الأطفال إلى الحديقة ويلعبون في الحديقة.",
        "note": "der Garten (m)"
      },
      {
        "de": "Setz dich bitte <strong>neben mich</strong>! Du sitzt <strong>neben mir</strong>.",
        "ar": "اجلس بجانبي من فضلك! أنت تجلس بجانبي.",
        "note": "Pronomen"
      },
      {
        "de": "Die Lampe hängt genau <strong>über dem</strong> Esstisch.",
        "ar": "المصباح معلق فوق طاولة الطعام تماماً.",
        "note": "Wo? → Dativ"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Entscheiden Sie: Wo? (Dativ) oder Wohin? (Akkusativ). Ergänzen Sie den Artikel.",
      "instructionAr": "حدد هل السؤال بـ Wo? أو Wohin? ثم أكمل بالأداة الصحيحة.",
      "items": [
        {
          "before": "1. Ich lege mein Handy auf",
          "answer": "den",
          "after": "Schreibtisch. (der Schreibtisch – Wohin?)",
          "hint": "Wohin? → Akk m"
        },
        {
          "before": "2. Mein Handy liegt jetzt auf",
          "answer": "dem",
          "after": "Schreibtisch. (der Schreibtisch – Wo?)",
          "hint": "Wo? → Dat m"
        },
        {
          "before": "3. Am Sonntag gehen wir zusammen in",
          "answer": "das",
          "after": "Museum. (das Museum – Wohin?)",
          "hint": "Wohin? → Akk n (ins)"
        },
        {
          "before": "4. Die Katze schläft ruhig unter",
          "answer": "dem",
          "after": "Bett. (das Bett – Wo?)",
          "hint": "Wo? → Dat n"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Wählen Sie die richtige Ergänzung.",
      "items": [
        {
          "question": "Sara stellt die Blumen ______ Vase. (die Vase – Wohin?)",
          "options": [
            "in der",
            "in die",
            "im"
          ],
          "correctIndex": 1,
          "explanationDe": "'stellen' drückt eine Richtung aus (Wohin?). Bei femininem Nomen (die Vase) lautet der Akkusativ 'in die'.",
          "explanationAr": "الفعل stellen يدل على الاتجاه والمؤنث في حالة Akkusativ يأخذ in die."
        }
      ]
    }
  },
  "b1-nebensaetze": {
    "id": "b1-nebensaetze",
    "level": "B1",
    "category": "8. Satzlehre & Syntax",
    "title": "Nebensätze mit 'weil', 'dass' und 'obwohl'",
    "subtitle": "Subjunktionen + konjugiertes Verb ganz am Satzende",
    "summaryDe": "Subjunktionen (unterordnende Konjunktionen) wie 'weil' (Grund), 'dass' (Inhalt) und 'obwohl' (Gegengrund) leiten einen Nebensatz ein. Das konjugierte Verb wandert dabei immer ans Ende des Nebensatzes.",
    "summaryAr": "تُدخل أدوات الربط الثانوية مثل weil (السبب) و dass (المحتوى) و obwohl (التناقض) جملة جانبية ينتقل فيها الفعل المصرف إلى نهاية الجملة تماماً.",
    "rules": [
      {
        "headingDe": "1. Verb-Endstellung im Nebensatz",
        "textDe": "Nach 'weil, da, dass, obwohl' steht das Subjekt direkt nach der Subjunktion und das konjugierte Verb steht am Ende: Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
        "textAr": "بعد weil و dass و obwohl يأتي الفاعل مباشرة ثم بقية الجملة ويوضع الفعل المصرف في النهاية تماماً."
      },
      {
        "headingDe": "2. Trennbare Verben & Perfekt im Nebensatz",
        "textDe": "Im Nebensatz wird ein trennbares Verb wieder zusammengeschrieben (..., weil der Zug um 8 Uhr abfährt). Im Perfekt steht 'haben/sein' ganz hinten (..., weil ich gestern gelernt habe).",
        "textAr": "في الجملة الجانبية يُكتب الفعل المنفصل متصلاً (abfährt)، وفي الماضي التام يأتي الفعل المساعد haben/sein في النهاية تماماً."
      },
      {
        "headingDe": "3. Nebensatz vor dem Hauptsatz (Verb-Verb-Regel)",
        "textDe": "Beginnt der Satz mit dem Nebensatz, folgt nach dem Komma sofort das konjugierte Verb des Hauptsatzes: Obwohl es regnet, gehen wir spazieren.",
        "textAr": "إذا بدأت الجملة بالجملة الجانبية، يأتي بعد الفاصلة مباشرة الفعل المصرف للجملة الرئيسية."
      },
      {
        "headingDe": "4. Unterschied: 'weil' (Grund) vs. 'obwohl' (Konzessiv)",
        "textDe": "'weil' nennt eine logische Ursache (Ich bleibe zu Hause, weil ich krank bin). 'obwohl' drückt einen Widerspruch aus (Er geht arbeiten, obwohl er krank ist).",
        "textAr": "تُستخدم weil لذكر السبب المنطقي، بينما تُستخدم obwohl للتعبير عن التناقض (بالرغم من)."
      }
    ],
    "mistakes": [
      {
        "wrong": "Weil ich habe keine Zeit, ich kann nicht kommen.",
        "right": "Weil ich keine Zeit habe, kann ich nicht kommen.",
        "reasonDe": "Im Nebensatz steht 'habe' am Ende; im anschließenden Hauptsatz steht 'kann' direkt nach dem Komma (Position 1 des Hauptsatzes).",
        "reasonAr": "في الجملة الجانبية يوضع habe في النهاية، وبعد الفاصلة يبدأ الرئيسي بالفعل kann مباشرة."
      }
    ],
    "table": {
      "captionDe": "Strukturvergleich: Hauptsatz + Nebensatz vs. Nebensatz + Hauptsatz",
      "headers": [
        "Satzstellung",
        "Teil 1",
        "Komma",
        "Teil 2 (Verbposition beachten!)"
      ],
      "rows": [
        {
          "label": "HS + NS (weil)",
          "cells": [
            {
              "text": "Ich bin glücklich,"
            },
            {
              "text": ","
            },
            {
              "text": "weil ich die Prüfung bestanden habe."
            }
          ]
        },
        {
          "label": "NS + HS (weil)",
          "cells": [
            {
              "text": "Weil ich die Prüfung bestanden habe,"
            },
            {
              "text": ","
            },
            {
              "text": "bin ich glücklich. (!)"
            }
          ]
        },
        {
          "label": "HS + NS (dass)",
          "cells": [
            {
              "text": "Der Lehrer weiß,"
            },
            {
              "text": ","
            },
            {
              "text": "dass wir fleißig üben."
            }
          ]
        },
        {
          "label": "HS + NS (obwohl)",
          "cells": [
            {
              "text": "Wir machen einen Ausflug,"
            },
            {
              "text": ","
            },
            {
              "text": "obwohl das Wetter kalt ist."
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "Ich freue mich sehr, <strong>dass</strong> du mich in Fes <strong>besuchst</strong>.",
        "ar": "يسعدني كثيراً أنك تزورني في فاس.",
        "note": "dass + Verb Ende"
      },
      {
        "de": "<strong>Obwohl</strong> die Grammatik schwer <strong>ist</strong>, <strong>macht</strong> das Lernen Spaß.",
        "ar": "بالرغم من أن القواعد صعبة، إلا أن التعلم ممتع.",
        "note": "Verb-Verb nach Komma"
      },
      {
        "de": "Er kommt heute später, <strong>weil</strong> er noch zum Arzt <strong>gehen muss</strong>.",
        "ar": "سيأتي متأخراً اليوم لأنه لا يزال مضطراً للذهاب إلى الطبيب.",
        "note": "Modalverb am Ende"
      },
      {
        "de": "Sie sagt, <strong>dass</strong> sie gestern den Vertrag <strong>unterschrieben hat</strong>.",
        "ar": "تقول إنها وقّعت العقد أمس.",
        "note": "Perfekt im NS"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Ergänzen Sie 'weil', 'dass' oder 'obwohl' bzw. die richtige Verbform am Ende.",
      "instructionAr": "أكمل الجمل بأداة الربط المناسبة (weil, dass, obwohl) أو بالفعل الصحيح في النهاية.",
      "items": [
        {
          "before": "1. Ich glaube,",
          "answer": "dass",
          "after": "du die B1-Prüfung sicher bestehst.",
          "hint": "Inhaltssatz"
        },
        {
          "before": "2. Er zieht eine dicke Jacke an,",
          "answer": "weil",
          "after": "es draußen sehr kalt ist.",
          "hint": "Grund / Ursache"
        },
        {
          "before": "3.",
          "answer": "Obwohl",
          "after": "sie sehr müde war, hat sie noch zwei Stunden gelernt.",
          "hint": "Gegengrund (groß am Anfang)"
        },
        {
          "before": "4. Wir wissen, dass der Zug um 10 Uhr",
          "answer": "abfährt",
          "after": ". (abfahren)",
          "hint": "trennbar im NS zusammen"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Welche Satzstellung ist grammatisch korrekt?",
      "items": [
        {
          "question": "Vervollständigen Sie: 'Obwohl er wenig geschlafen hat, ______.'",
          "options": [
            "er ist heute sehr fit",
            "ist er heute sehr fit",
            "er heute sehr fit ist"
          ],
          "correctIndex": 1,
          "explanationDe": "Wenn der Nebensatz auf Position 1 steht, beginnt der Hauptsatz direkt nach dem Komma mit dem konjugierten Verb ('ist er...').",
          "explanationAr": "عندما تبدأ الجملة بجملة جانبية، يبدأ الرئيسي بعد الفاصلة مباشرة بالفعل المصرف (ist er)."
        }
      ]
    }
  },
  "b1-relativsaetze": {
    "id": "b1-relativsaetze",
    "level": "B1",
    "category": "7. Pronomen & Präpositionen",
    "title": "Relativpronomen und Relativsätze (Nominativ, Akkusativ, Dativ, Genitiv)",
    "subtitle": "Nomen näher beschreiben: Genus & Numerus vom Bezugswort, Kasus vom Relativsatz",
    "summaryDe": "Relativsätze beschreiben ein Nomen genauer und stehen zwischen Kommas. Das Relativpronomen richtet sich in Genus (der/die/das) und Numerus (Singular/Plural) nach dem Bezugswort, aber der Kasus hängt vom Verb im Relativsatz ab.",
    "summaryAr": "تصف جمل الوصل الاسم بدقة وتوضع بين فاصلتين. يتبع ضمير الوصل الاسم الموصوف في الجنس والعدد، بينما تتحدد حالته الإعرابية حسب الفعل داخل جملة الوصل.",
    "rules": [
      {
        "headingDe": "1. Die goldene Doppel-Regel für Relativpronomen",
        "textDe": "Schritt 1: Welches Geschlecht und welche Zahl hat das Bezugswort? Schritt 2: Welchen Kasus verlangt das Verb IM Relativsatz? Das Verb steht im Relativsatz ganz am Ende.",
        "textAr": "القاعدة الذهبية: الجنس والعدد من الاسم الموصوف، والحالة الإعرابية من الفعل داخل جملة الوصل، والفعل يوضع في نهاية جملة الوصل."
      },
      {
        "headingDe": "2. Formen im Nominativ, Akkusativ und Dativ",
        "textDe": "Die Relativpronomen entsprechen fast genau dem bestimmten Artikel (der, die, das, die / den, die, das, die / dem, der, dem, denen!). Achtung: Dativ Plural heißt 'denen'!",
        "textAr": "ضمائر الوصل تشبه أدوات التعريف تماماً باستثناء حالة Dativ للجمع فتصبح denen وحالة Genitiv فتصبح dessen / deren."
      },
      {
        "headingDe": "3. Relativpronomen im Genitiv (dessen / deren)",
        "textDe": "Drückt der Relativsatz einen Besitz aus, steht 'dessen' (maskulin/neutrum) oder 'deren' (feminin/Plural): Die Kollegin, deren Laptop kaputt ist, arbeitet heute zu Hause.",
        "textAr": "للتعبير عن الملكية في جملة الوصل نستخدم dessen للمذكر والمحايد، و deren للمؤنث والجمع."
      },
      {
        "headingDe": "4. Relativsätze mit Präpositionen",
        "textDe": "Verlangt das Verb im Relativsatz eine Präposition, steht die Präposition VOR dem Relativpronomen: Das ist der Freund, auf den ich warte.",
        "textAr": "إذا احتاج الفعل في جملة الوصل إلى حرف جر، يوضع حرف الجر قبل ضمير الوصل مباشرة."
      }
    ],
    "mistakes": [
      {
        "wrong": "Das sind die Schüler, die ich gestern geholfen habe.",
        "right": "Das sind die Schüler, denen ich gestern geholfen habe.",
        "reasonDe": "'helfen' verlangt den Dativ! Im Dativ Plural heißt das Relativpronomen 'denen' (nicht 'die').",
        "reasonAr": "الفعل helfen يتطلب حالة Dativ، وضمير الوصل في Dativ الجمع هو denen."
      }
    ],
    "table": {
      "captionDe": "Übersicht aller Relativpronomen",
      "headers": [
        "Kasus",
        "Maskulin",
        "Feminin",
        "Neutrum",
        "Plural"
      ],
      "rows": [
        {
          "label": "Nominativ",
          "cells": [
            {
              "text": "der",
              "badge": "art-der"
            },
            {
              "text": "die",
              "badge": "art-die"
            },
            {
              "text": "das",
              "badge": "art-das"
            },
            {
              "text": "die",
              "badge": "art-pl"
            }
          ]
        },
        {
          "label": "Akkusativ",
          "cells": [
            {
              "text": "den",
              "badge": "art-der"
            },
            {
              "text": "die",
              "badge": "art-die"
            },
            {
              "text": "das",
              "badge": "art-das"
            },
            {
              "text": "die",
              "badge": "art-pl"
            }
          ]
        },
        {
          "label": "Dativ",
          "cells": [
            {
              "text": "dem",
              "badge": "art-der"
            },
            {
              "text": "der",
              "badge": "art-die"
            },
            {
              "text": "dem",
              "badge": "art-das"
            },
            {
              "text": "denen (!)",
              "badge": "art-pl"
            }
          ]
        },
        {
          "label": "Genitiv",
          "cells": [
            {
              "text": "dessen (!)",
              "badge": "art-der"
            },
            {
              "text": "deren (!)",
              "badge": "art-die"
            },
            {
              "text": "dessen (!)",
              "badge": "art-das"
            },
            {
              "text": "deren (!)",
              "badge": "art-pl"
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "Der Lehrer, <strong>der</strong> uns Deutsch unterrichtet, kommt aus Köln.",
        "ar": "المعلم الذي يدرسنا الألمانية قادم من كولن.",
        "note": "Nom m"
      },
      {
        "de": "Das Buch, <strong>das</strong> ich gerade lese, ist sehr spannend.",
        "ar": "الكتاب الذي أقرأه حالياً مشوق جداً.",
        "note": "Akk n"
      },
      {
        "de": "Die Nachbarin, <strong>der</strong> ich beim Umzug helfe, ist Ärztin.",
        "ar": "الجارة التي أساعدها في الانتقال طبيبة.",
        "note": "Dat f"
      },
      {
        "de": "Der Mann, <strong>dessen</strong> Auto dort parkt, ist mein Chef.",
        "ar": "الرجل الذي تقف سيارته هناك هو مديري.",
        "note": "Gen m"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Ergänzen Sie das passende Relativpronomen.",
      "instructionAr": "أكمل الجمل بضمير الوصل المناسب.",
      "items": [
        {
          "before": "1. Ist das der Kollege,",
          "answer": "den",
          "after": "du gestern im Bahnhof getroffen hast? (der Kollege – Akk)",
          "hint": "treffen + Akk m"
        },
        {
          "before": "2. Hier ist die E-Mail, auf",
          "answer": "die",
          "after": "ich seit gestern warte. (die E-Mail – Akk)",
          "hint": "warten auf + Akk f"
        },
        {
          "before": "3. Das sind unsere Freunde, mit",
          "answer": "denen",
          "after": "wir nach Berlin fahren. (Plural – Dat)",
          "hint": "mit + Dat Pl"
        },
        {
          "before": "4. Die Studentin,",
          "answer": "deren",
          "after": "Referat sehr gut war, bekam eine Eins. (Gen f)",
          "hint": "Genitiv f → deren"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Wählen Sie das richtige Relativpronomen.",
      "items": [
        {
          "question": "Das Kind, ______ das Fahrrad gehört, spielt im Hof.",
          "options": [
            "das",
            "dem",
            "dessen"
          ],
          "correctIndex": 1,
          "explanationDe": "'gehören' verlangt den Dativ. Für das neutrale Bezugswort 'das Kind' lautet der Dativ 'dem'.",
          "explanationAr": "الفعل gehören يتطلب حالة Dativ، وضمير الوصل للمحايد في Dativ هو dem."
        }
      ]
    }
  },
  "b1-konjunktiv2": {
    "id": "b1-konjunktiv2",
    "level": "B1",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Konjunktiv II (Höflichkeit, Ratschläge, Wünsche & irreale Bedingungen)",
    "subtitle": "wäre, hätte, könnte, müsste, sollte + würde + Infinitiv",
    "summaryDe": "Mit dem Konjunktiv II verlassen wir die reale Welt: Wir formulieren besonders höfliche Bitten, geben Ratschläge, äußern irreale Wünsche und sprechen über Bedingungen, die nicht real sind.",
    "summaryAr": "تُستخدم صيغة Konjunktiv II للتعبير عن الطلبات المهذبة، وتقديم النصائح، والتمني غير الواقعي، والجمل الشرطية الافتراضية.",
    "rules": [
      {
        "headingDe": "1. Die wichtigsten Stammformen: wäre, hätte, könnte, müsste, sollte",
        "textDe": "ich wäre, du wär(e)st, er wäre; ich hätte, du hättest, er hätte; ich könnte, ich müsste, ich sollte. Bei den meisten anderen Verben benutzt man 'würde + Infinitiv'.",
        "textAr": "أهم الصيغ المباشرة هي wäre و hätte و könnte و müsste و sollte، ومع بقية الأفعال نستخدم würde + المصدر."
      },
      {
        "headingDe": "2. Höfliche Bitten und Fragen",
        "textDe": "Könnten Sie mir bitte helfen? Hätten Sie kurz Zeit für mich? Ich hätte gern einen Kaffee.",
        "textAr": "للطلب المهذب: Könnten Sie mir bitte helfen? أو Hätten Sie kurz Zeit?."
      },
      {
        "headingDe": "3. Ratschläge geben mit 'sollte' / 'an deiner Stelle'",
        "textDe": "Du solltest mehr Wasser trinken. An deiner Stelle würde ich sofort zum Arzt gehen.",
        "textAr": "لتقديم النصيحة نستخدم sollte أو عبارة An deiner Stelle würde ich..."
      },
      {
        "headingDe": "4. Irreale Wünsche und Bedingungssätze mit 'wenn'",
        "textDe": "Wenn ich doch mehr Zeit hätte! Wenn ich im Lotto gewinnen würde, würde ich eine Weltreise machen.",
        "textAr": "للتمني والجمل الشرطية الافتراضية نستخدم wenn مع صيغة Konjunktiv II."
      }
    ],
    "mistakes": [
      {
        "wrong": "Wenn ich mehr Geld habe, würde ich ein Haus kaufen.",
        "right": "Wenn ich mehr Geld hätte, würde ich ein Haus kaufen.",
        "reasonDe": "In einem irrealen Bedingungssatz stehen BEIDE Teilsätze im Konjunktiv II ('hätte' im wenn-Satz, 'würde ... kaufen' im Hauptsatz).",
        "reasonAr": "في الجملة الشرطية الافتراضية يجب أن يكون الفعلان في صيغة Konjunktiv II."
      }
    ],
    "table": {
      "captionDe": "Konjugation der wichtigsten Konjunktiv-II-Formen",
      "headers": [
        "Pronomen",
        "sein → wäre",
        "haben → hätte",
        "können → könnte",
        "sollen → sollte"
      ],
      "rows": [
        {
          "label": "ich",
          "cells": [
            {
              "text": "wäre",
              "badge": "art-der"
            },
            {
              "text": "hätte"
            },
            {
              "text": "könnte"
            },
            {
              "text": "sollte"
            }
          ]
        },
        {
          "label": "du",
          "cells": [
            {
              "text": "wär(e)st",
              "badge": "art-die"
            },
            {
              "text": "hättest"
            },
            {
              "text": "könntest"
            },
            {
              "text": "solltest"
            }
          ]
        },
        {
          "label": "er / sie / es",
          "cells": [
            {
              "text": "wäre",
              "badge": "art-das"
            },
            {
              "text": "hätte"
            },
            {
              "text": "könnte"
            },
            {
              "text": "sollte"
            }
          ]
        },
        {
          "label": "wir / sie / Sie",
          "cells": [
            {
              "text": "wären",
              "badge": "art-pl"
            },
            {
              "text": "hätten"
            },
            {
              "text": "könnten"
            },
            {
              "text": "sollten"
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "<strong>Könnten</strong> Sie das bitte noch einmal wiederholen?",
        "ar": "هل يمكن لحضرتك إعادة ذلك مرة أخرى من فضلك؟",
        "note": "Höflichkeit"
      },
      {
        "de": "Du <strong>solltest</strong> vor der Prüfung genug schlafen.",
        "ar": "ينبغي عليك أن تنام جيداً قبل الامتحان.",
        "note": "Ratschlag"
      },
      {
        "de": "Wenn ich jetzt Urlaub <strong>hätte</strong>, <strong>wäre</strong> ich am Meer.",
        "ar": "لو كانت لديّ إجازة الآن، لكنتُ على شاطئ البحر.",
        "note": "Irreale Bedingung"
      },
      {
        "de": "Ich <strong>würde</strong> gern besser Deutsch <strong>sprechen</strong>.",
        "ar": "أودّ أن أتحدث الألمانية بشكل أفضل.",
        "note": "würde + Infinitiv"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Ergänzen Sie die passende Form im Konjunktiv II.",
      "instructionAr": "أكمل الجمل بالصيغة المناسبة في Konjunktiv II.",
      "items": [
        {
          "before": "1. Entschuldigung,",
          "answer": "hätten",
          "after": "Sie einen Moment Zeit für mich? (haben – Sie)",
          "hint": "Höflichkeitsform Sie"
        },
        {
          "before": "2. Wenn ich du",
          "answer": "wäre",
          "after": ", würde ich das Angebot annehmen. (sein – ich)",
          "hint": "ich + wäre"
        },
        {
          "before": "3. Du",
          "answer": "solltest",
          "after": "nicht so viel Kaffee trinken. (sollen – du)",
          "hint": "Ratschlag"
        },
        {
          "before": "4.",
          "answer": "Könntest",
          "after": "du mir bitte das Salz reichen? (können – du)",
          "hint": "Höfliche Bitte"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Wählen Sie die richtige Form.",
      "items": [
        {
          "question": "Wenn wir ein Auto ______, könnten wir ans Meer fahren.",
          "options": [
            "haben",
            "hätten",
            "wären"
          ],
          "correctIndex": 1,
          "explanationDe": "Für Besitz ('ein Auto haben') lautet der Konjunktiv II bei 'wir': hätten.",
          "explanationAr": "صيغة Konjunktiv II من الفعل haben مع الضمير wir هي hätten."
        }
      ]
    }
  },
  "b1-passiv": {
    "id": "b1-passiv",
    "level": "B1",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Vorgangspassiv (werden + Partizip II)",
    "subtitle": "Die Handlung steht im Mittelpunkt, nicht die handelnde Person",
    "summaryDe": "Im Passiv ist die Handlung oder der Prozess wichtig, während der Handelnde (Agens) unbekannt oder unwichtig ist. Das Vorgangspassiv bildet man mit dem Hilfsverb 'werden' + Partizip II.",
    "summaryAr": "في المبني للمجهول (Vorgangspassiv) يكون الحدث نفسه هو الأهم وليس الفاعل، ويُصاغ من الفعل المساعد werden + اسم المفعول Partizip II.",
    "rules": [
      {
        "headingDe": "1. Bildung im Präsens und Präteritum",
        "textDe": "Präsens: werden (konjugiert) + Partizip II (Das Haus wird gebaut). Präteritum: wurden (konjugiert) + Partizip II (Das Haus wurde gebaut).",
        "textAr": "في المضارع: wird/werden + Partizip II، وفي الماضي البسيط: wurde/wurden + Partizip II."
      },
      {
        "headingDe": "2. Vom Aktivsatz zum Passivsatz",
        "textDe": "Das Akkusativobjekt des Aktivsatzes wird zum Subjekt (Nominativ) des Passivsatzes! Aktiv: Der Mechaniker repariert den Wagen → Passiv: Der Wagen wird repariert.",
        "textAr": "يتحول المفعول به المنصوب (Akkusativ) في جملة المبني للمعلوم إلى فاعل مرفوع (Nominativ) في المبني للمجهول."
      },
      {
        "headingDe": "3. Angabe des Urhebers mit 'von' oder 'durch'",
        "textDe": "Personen oder Institutionen nennt man mit 'von + Dativ' (Der Brief wird vom Chef unterschrieben). Mittel/Ursachen nennt man mit 'durch + Akkusativ'.",
        "textAr": "إذا أردنا ذكر الفاعل نستخدم von + Dativ للأشخاص، و durch + Akkusativ للوسيلة أو السبب."
      },
      {
        "headingDe": "4. Passiv mit Modalverben",
        "textDe": "Modalverb (Position 2) + Partizip II + 'werden' am Ende: Die Hausaufgaben müssen gemacht werden.",
        "textAr": "مع الأفعال الناقصة يوضع الفعل الناقص في المركز الثاني، وفي النهاية يأتي Partizip II + werden."
      }
    ],
    "mistakes": [
      {
        "wrong": "Gestern wird das Paket geliefert.",
        "right": "Gestern wurde das Paket geliefert.",
        "reasonDe": "'Gestern' signalisiert die Vergangenheit → im Passiv Präteritum benutzt man 'wurde' (nicht 'wird').",
        "reasonAr": "كلمة gestern تدل على الماضي لذا نستخدم wurde بدلاً من wird."
      }
    ],
    "table": {
      "captionDe": "Zeitformen des Vorgangspassivs im Überblick",
      "headers": [
        "Zeitform",
        "Hilfsverb",
        "Partizip II / Ende",
        "Beispielsatz"
      ],
      "rows": [
        {
          "label": "Passiv Präsens",
          "cells": [
            {
              "text": "wird / werden",
              "badge": "art-der"
            },
            {
              "text": "repariert"
            },
            {
              "text": "Der Computer wird heute repariert."
            }
          ]
        },
        {
          "label": "Passiv Präteritum",
          "cells": [
            {
              "text": "wurde / wurden",
              "badge": "art-die"
            },
            {
              "text": "repariert"
            },
            {
              "text": "Der Computer wurde gestern repariert."
            }
          ]
        },
        {
          "label": "Passiv Perfekt",
          "cells": [
            {
              "text": "ist / sind",
              "badge": "art-das"
            },
            {
              "text": "repariert worden (!)"
            },
            {
              "text": "Der Computer ist repariert worden."
            }
          ]
        },
        {
          "label": "Mit Modalverb",
          "cells": [
            {
              "text": "muss / kann",
              "badge": "art-pl"
            },
            {
              "text": "repariert werden"
            },
            {
              "text": "Der Computer muss repariert werden."
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "In Deutschland <strong>wird</strong> viel Brot <strong>gegessen</strong>.",
        "ar": "يُؤكل الكثير من الخبز في ألمانيا.",
        "note": "Passiv Präsens"
      },
      {
        "de": "Die Schule <strong>wurde</strong> im Jahr 1995 <strong>gebaut</strong>.",
        "ar": "بُنيت المدرسة في عام 1995.",
        "note": "Passiv Präteritum"
      },
      {
        "de": "Der Patient <strong>wird von der Ärztin untersucht</strong>.",
        "ar": "يُفحص المريض من قِبل الطبيبة.",
        "note": "von + Dativ"
      },
      {
        "de": "Hier <strong>darf</strong> nicht <strong>geraucht werden</strong>.",
        "ar": "لا يُسمح بالتدخين هنا.",
        "note": "Modalverb + Passiv"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Ergänzen Sie 'wird', 'werden', 'wurde' oder 'wurden'.",
      "instructionAr": "أكمل الجمل بصيغة المبني للمجهول الصحيحة (wird, werden, wurde, wurden).",
      "items": [
        {
          "before": "1. Die E-Mails",
          "answer": "werden",
          "after": "jeden Morgen von der Sekretärin beantwortet. (Präsens Pl.)",
          "hint": "Plural Präsens"
        },
        {
          "before": "2. Gestern",
          "answer": "wurde",
          "after": "ein neuer Supermarkt in unserer Straße eröffnet. (Präteritum Sg.)",
          "hint": "Singular Präteritum"
        },
        {
          "before": "3. Wann",
          "answer": "wird",
          "after": "das Essen serviert? (Präsens Sg.)",
          "hint": "Singular Präsens"
        },
        {
          "before": "4. Im letzten Jahr",
          "answer": "wurden",
          "after": "viele neue Wohnungen gebaut. (Präteritum Pl.)",
          "hint": "Plural Präteritum"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Wählen Sie die richtige Passiv-Form.",
      "items": [
        {
          "question": "Im Unterricht ______ nur Deutsch ______.",
          "options": [
            "wird ... gesprochen",
            "wurde ... sprechen",
            "wird ... gespricht"
          ],
          "correctIndex": 0,
          "explanationDe": "Passiv Präsens = 'wird' + Partizip II ('gesprochen').",
          "explanationAr": "المبني للمجهول في المضارع يتكون من wird + اسم المفعول gesprochen."
        }
      ]
    }
  },
  "b1-adjektivdeklination": {
    "id": "b1-adjektivdeklination",
    "level": "B1",
    "category": "6. Adjektive / Deklination",
    "title": "Adjektivdeklination (Typ 1, Typ 2 & Typ 3)",
    "subtitle": "Endungen nach bestimmtem Artikel, unbestimmtem Artikel und Nullartikel",
    "summaryDe": "Steht ein Adjektiv direkt vor einem Nomen (attributiv), bekommt es eine Endung (-e, -en, -er, -es, -em). Die Endung hängt vom Artikel vor dem Adjektiv, vom Genus und vom Kasus ab.",
    "summaryAr": "عندما تأتي الصفة قبل الاسم مباشرة تأخذ نهاية إعرابية (-e, -en, -er, -es, -em) تعتمد على الأداة السابقة لها والجنس والحالة الإعرابية.",
    "rules": [
      {
        "headingDe": "1. Typ 1: Nach bestimmtem Artikel (der, die, das, dieser, jeder, alle)",
        "textDe": "Hier gibt es nur zwei Endungen: '-e' (im Nominativ Singular m/f/n und im Akkusativ Singular f/n) und '-en' in ALLEN anderen Fällen (Akkusativ m, kompletter Dativ, Genitiv und kompletter Plural!).",
        "textAr": "بعد أداة التعريف توجد نهايتان فقط: -e في المفرد المرفوع والمؤنث والمحايد المنصوب، و -en في باقي الحالات والجمع كله."
      },
      {
        "headingDe": "2. Typ 2: Nach unbestimmtem Artikel (ein, kein, mein, dein...)",
        "textDe": "Wo 'ein/kein/mein' keine eigene Genus-Endung hat (Nominativ Maskulin, Nominativ/Akkusativ Neutrum), übernimmt das Adjektiv das Signal: ein guter Mann, ein neues Buch.",
        "textAr": "بعد أداة التنكير وملحقاتها تأخذ الصفة علامة الجنس في المذكر المرفوع (-er) والمحايد المرفوع والمنصوب (-es)."
      },
      {
        "headingDe": "3. Typ 3: Nach Nullartikel (ohne Artikel)",
        "textDe": "Steht kein Artikel vor dem Nomen, trägt das Adjektiv die Endung des bestimmten Artikels (außer Genitiv m/n → -en): frischer Kaffee, kalte Milch, warmes Brot, nette Leute.",
        "textAr": "بدون أداة تأخذ الصفة نهاية أداة التعريف نفسها لتدل على الجنس والحالة."
      },
      {
        "headingDe": "4. Merksatz für alle Pluralformen mit Artikel",
        "textDe": "Nach 'die, meine, keine, alle, viele' endet das Adjektiv im Plural fast immer auf '-en': die neuen Bücher, meine lieben Freunde.",
        "textAr": "بعد أدوات الجمع مثل die و meine و keine تنتهي الصفة دائماً بـ -en."
      }
    ],
    "mistakes": [
      {
        "wrong": "Ich trinke gern einen heißer Kaffee und kaufe ein neue Handy.",
        "right": "Ich trinke gern einen heißen Kaffee und kaufe ein neues Handy.",
        "reasonDe": "Nach 'einen' (Akkusativ Maskulin) steht immer '-en' (heißen). Nach 'ein' (Akkusativ Neutrum) steht '-es' (neues).",
        "reasonAr": "بعد einen نضع دائماً -en، وبعد ein للمحايد نضع -es."
      }
    ],
    "table": {
      "captionDe": "Kompaktübersicht der Adjektivendungen",
      "headers": [
        "Kasus / Genus",
        "Typ 1 (bestimmt)",
        "Typ 2 (ein / mein / kein)",
        "Typ 3 (Nullartikel)"
      ],
      "rows": [
        {
          "label": "Nominativ Maskulin",
          "cells": [
            {
              "text": "der gute Mann",
              "badge": "art-der"
            },
            {
              "text": "ein guter Mann"
            },
            {
              "text": "guter Kaffee"
            }
          ]
        },
        {
          "label": "Akkusativ Maskulin",
          "cells": [
            {
              "text": "den guten Mann",
              "badge": "art-der"
            },
            {
              "text": "einen guten Mann"
            },
            {
              "text": "guten Kaffee"
            }
          ]
        },
        {
          "label": "Nom / Akk Feminin",
          "cells": [
            {
              "text": "die gute Frau",
              "badge": "art-die"
            },
            {
              "text": "eine gute Frau"
            },
            {
              "text": "gute Milch"
            }
          ]
        },
        {
          "label": "Nom / Akk Neutrum",
          "cells": [
            {
              "text": "das gute Kind",
              "badge": "art-das"
            },
            {
              "text": "ein gutes Kind"
            },
            {
              "text": "gutes Brot"
            }
          ]
        },
        {
          "label": "Dativ Singular (m/f/n)",
          "cells": [
            {
              "text": "dem / der guten...",
              "badge": "art-pl"
            },
            {
              "text": "einem / einer guten..."
            },
            {
              "text": "gutem / guter..."
            }
          ]
        },
        {
          "label": "Plural (Nom / Akk / Dat)",
          "cells": [
            {
              "text": "die / den guten...",
              "badge": "art-pl"
            },
            {
              "text": "meine / meinen guten..."
            },
            {
              "text": "gute / guten Leute"
            }
          ]
        }
      ]
    },
    "examples": [
      {
        "de": "Der <strong>neue</strong> Kollege hat ein <strong>modernes</strong> Büro.",
        "ar": "الزميل الجديد لديه مكتب حديث.",
        "note": "Typ 1 + Typ 2"
      },
      {
        "de": "Wir helfen der <strong>alten</strong> Dame mit den <strong>schweren</strong> Taschen.",
        "ar": "نساعد السيدة المسنة في حمل الحقائب الثقيلة.",
        "note": "Dativ → -en"
      },
      {
        "de": "Zum Frühstück esse ich gern <strong>frisches</strong> Brot mit <strong>türkischem</strong> Käse.",
        "ar": "على الفطور آكل الخبز الطازج مع الجبن.",
        "note": "Typ 3 Nullartikel"
      },
      {
        "de": "Alle <strong>fleißigen</strong> Schüler bestehen die Prüfung.",
        "ar": "جميع الطلاب المجتهدين ينجحون في الامتحان.",
        "note": "Plural → -en"
      }
    ],
    "clozeExercise": {
      "instructionDe": "Ergänzen Sie die richtige Adjektivendung.",
      "instructionAr": "أكمل الجمل بنهاية الصفة الصحيحة.",
      "items": [
        {
          "before": "1. Ich möchte gern einen stark",
          "answer": "en",
          "after": "Kaffee trinken. (stark – Akk m)",
          "hint": "nach einen → -en"
        },
        {
          "before": "2. Das ist ein sehr interessant",
          "answer": "es",
          "after": "Buch. (interessant – Nom n)",
          "hint": "ein + Neutrum → -es"
        },
        {
          "before": "3. Sie wohnt in einer groß",
          "answer": "en",
          "after": "Stadt. (groß – Dat f)",
          "hint": "Dativ → -en"
        },
        {
          "before": "4. Die klein",
          "answer": "en",
          "after": "Kinder spielen im Park. (klein – Nom Pl)",
          "hint": "Plural nach die → -en"
        }
      ]
    },
    "mcExercise": {
      "instructionDe": "Welche Endung passt?",
      "items": [
        {
          "question": "Mein ______ Bruder studiert Medizin in Heidelberg. (älter)",
          "options": [
            "ältere",
            "älterer",
            "älteren"
          ],
          "correctIndex": 1,
          "explanationDe": "'mein' hat im Nominativ Maskulin keine Endung, deshalb bekommt das Adjektiv '-er': Mein älterer Bruder.",
          "explanationAr": "أداة الملكية mein لا تحمل علامة المذكر في الرفع فتأخذ الصفة النهاية -er."
        }
      ]
    }
  }
};

const TOPIC_CATALOG_SPEC: RawTopicCatalogEntry[] = [
  {
    "id": "a1-konjugation-ueberblick",
    "level": "A1",
    "category": "1. Verben • Konjugation",
    "title": "Konjugation (Überblick)",
    "subtitle": "Grundlagen der Verbformen: Person, Numerus, Tempus, Modus und Genus Verbi",
    "summaryDe": "Unter Konjugation versteht man die Veränderung eines Verbs nach Person (1./2./3.), Zahl (Singular/Plural), Zeitform (Tempus), Aussageweise (Modus: Indikativ, Konjunktiv, Imperativ) und Handlungsrichtung (Aktiv/Passiv).",
    "summaryAr": "تصريف الفعل هو تغيير شكل الفعل حسب الشخص والعدد والزمن والصيغة والمبني للمعلوم أو للمجهول.",
    "rule1": [
      "1. Infinite vs. finite Verbformen",
      "Infinite Formen sind nicht konjugiert: Infinitiv (lernen), Partizip I (lernend) und Partizip II (gelernt). Finite Formen sind nach Person und Zeit konjugiert (ich lerne, du lerntest) und stehen im Aussagesatz auf Position 2.",
      "الأشكال غير المصرفة هي المصدر واسم الفاعل واسم المفعول، أما الفعل المصرف فيتغير حسب الضمير ويقع في المركز الثاني في الجملة الخبرية."
    ],
    "rule2": [
      "2. Schwache, starke und gemischte Verben",
      "Schwache (regelmäßige) Verben ändern ihren Stammvokal nie (lernen – lernte – gelernt). Starke Verben wechseln den Stammvokal (fahren – fuhr – gefahren). Gemischte Verben kombinieren Vokalwechsel + '-te/-t' (denken – dachte – gedacht).",
      "الأفعال الضعيفة لا تغير حرف العلة، بينما تغيره الأفعال القوية والمختلطة."
    ],
    "tableHeaders": [
      "Verbklasse",
      "Infinitiv",
      "Präsens (3. Sg.)",
      "Präteritum",
      "Perfekt"
    ],
    "tableRows": [
      [
        "Schwach (regelmäßig)",
        "lernen",
        "lernt",
        "lernte",
        "hat gelernt"
      ],
      [
        "Stark (unregelmäßig)",
        "fahren",
        "fährt",
        "fuhr",
        "ist gefahren"
      ],
      [
        "Gemischt",
        "denken",
        "denkt",
        "dachte",
        "hat gedacht"
      ],
      [
        "Unregelmäßig",
        "sein",
        "ist",
        "war",
        "ist gewesen"
      ]
    ],
    "examples": [
      [
        "Ich <strong>lerne</strong> Deutsch und mein Bruder <strong>fährt</strong> nach Berlin.",
        "أنا أتعلم الألمانية وأخي يسافر إلى برلين.",
        "Finite Verben Pos. 2"
      ],
      [
        "Wir haben gestern viel <strong>gedacht</strong> und <strong>gelernt</strong>.",
        "فكرنا وتعلمنا كثيراً بالأمس.",
        "Partizip II am Ende"
      ]
    ],
    "cloze": [
      [
        "1. Im Aussagesatz steht das konjugierte Verb auf Position",
        "2",
        ". (Zahl)",
        "Verbposition"
      ],
      [
        "2. Das Partizip II von 'denken' lautet",
        "gedacht",
        ". (denken)",
        "gemischtes Verb"
      ]
    ],
    "mc": [
      "Welche Form ist eine infinite Verbform?",
      [
        "ich lerne",
        "gelernt",
        "du lerntest"
      ],
      1,
      "'gelernt' ist das Partizip II und wird nicht nach Person konjugiert.",
      "gelernt هو اسم المفعول ولا يُصرّف حسب الضمير."
    ]
  },
  {
    "id": "a1-verb-sein",
    "level": "A1",
    "category": "1. Verben • Konjugation",
    "title": "Verb ’sein‘",
    "subtitle": "Das wichtigste unregelmäßige Verb: ich bin, du bist, er/sie/es ist...",
    "summaryDe": "Das Verb 'sein' ist völlig unregelmäßig. Man benutzt es für Namen, Berufe, Herkunft, Alter, Eigenschaften (Adjektive) und als Hilfsverb im Perfekt bei Bewegungsverben.",
    "summaryAr": "الفعل sein غير منتظم تماماً ويُستخدم للتعريف بالاسم والمهنة والجنسية والعمر والصفات وكفعل مساعد في الماضي.",
    "rule1": [
      "1. Alle Formen von 'sein' im Präsens",
      "ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.",
      "تصريف sein في المضارع: ich bin, du bist, er ist, wir sind, ihr seid, sie/Sie sind."
    ],
    "rule2": [
      "2. Gebrauch von 'sein'",
      "Wir sind aus Marokko. Er ist Arzt. Ich bin 25 Jahre alt. Das Wetter ist schön.",
      "يُستخدم مع الجنسية والمهنة والعمر والصفات."
    ],
    "tableHeaders": [
      "Person",
      "Präsens",
      "Präteritum",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "ich",
        "bin",
        "war",
        "Ich bin Schüler bei GoGermany."
      ],
      [
        "du",
        "bist",
        "warst",
        "Du bist sehr pünktlich."
      ],
      [
        "er / sie / es",
        "ist",
        "war",
        "Sie ist Ärztin in Köln."
      ],
      [
        "wir / sie / Sie",
        "sind",
        "waren",
        "Wir sind heute im Kurs."
      ],
      [
        "ihr",
        "seid",
        "wart",
        "Ihr seid sehr fleißig."
      ]
    ],
    "examples": [
      [
        "Ich <strong>bin</strong> 24 Jahre alt und <strong>bin</strong> Student.",
        "عمري 24 سنة وأنا طالب.",
        "Alter + Beruf"
      ],
      [
        "<strong>Seid</strong> ihr heute Abend zu Hause?",
        "هل أنتم في المنزل مساء اليوم؟",
        "ihr → seid"
      ]
    ],
    "cloze": [
      [
        "1. Wie alt",
        "ist",
        "dein Bruder? (sein)",
        "er → ist"
      ],
      [
        "2. Wir",
        "sind",
        "aus Fes und wohnen jetzt in Deutschland. (sein)",
        "wir → sind"
      ]
    ],
    "mc": [
      "Welche Form passt? 'Ihr ______ heute sehr pünktlich!'",
      [
        "sind",
        "seid",
        "bist"
      ],
      1,
      "Bei 'ihr' heißt es immer 'seid' (mit d am Ende!).",
      "مع الضمير ihr يكون التصريف seid."
    ]
  },
  {
    "id": "a1-verb-haben",
    "level": "A1",
    "category": "1. Verben • Konjugation",
    "title": "Verb ‚haben‘",
    "subtitle": "Besitz, Familie, Zeit, Hunger/Durst und Hilfsverb im Perfekt",
    "summaryDe": "Das Verb 'haben' verlangt immer eine Akkusativ-Ergänzung (Ich habe einen Bruder / Zeit / Hunger). Bei 'du' und 'er/sie/es' fällt das '-b-' weg: du hast, er hat.",
    "summaryAr": "يتطلب الفعل haben مفعولاً به في حالة Akkusativ، ويُحذف حرف b مع du و er/sie/es.",
    "rule1": [
      "1. Alle Formen von 'haben' im Präsens",
      "ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.",
      "تصريف haben في المضارع: ich habe, du hast, er hat, wir haben, ihr habt, sie/Sie haben."
    ],
    "rule2": [
      "2. Feste Ausdrücke mit 'haben'",
      "Hunger haben, Durst haben, Zeit haben, Angst haben, Glück haben, Kopfschmerzen haben.",
      "تعبيرات ثابتة مع haben: يشعر بالجوع، العطش، لديه وقت، خوف، حظ."
    ],
    "tableHeaders": [
      "Person",
      "Präsens",
      "Präteritum",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "ich",
        "habe",
        "hatte",
        "Ich habe ein neues Buch."
      ],
      [
        "du",
        "hast",
        "hattest",
        "Hast du heute Zeit?"
      ],
      [
        "er / sie / es",
        "hat",
        "hatte",
        "Er hat zwei Kinder."
      ],
      [
        "wir / sie / Sie",
        "haben",
        "hatten",
        "Wir haben Hunger."
      ],
      [
        "ihr",
        "habt",
        "hattet",
        "Ihr habt viel Glück."
      ]
    ],
    "examples": [
      [
        "<strong>Hast</strong> du morgen Nachmittag Zeit?",
        "هل لديك وقت بعد ظهر الغد؟",
        "du → hast"
      ],
      [
        "Meine Schwester <strong>hat</strong> eine schöne Wohnung.",
        "أختي لديها شقة جميلة.",
        "sie → hat"
      ]
    ],
    "cloze": [
      [
        "1. Entschuldigung,",
        "haben",
        "Sie einen Stift für mich? (haben – Sie)",
        "Sie → haben"
      ],
      [
        "2. Das Kind",
        "hat",
        "großen Hunger. (haben)",
        "es → hat"
      ]
    ],
    "mc": [
      "Welche Form ist richtig? 'Er ______ leider keine Zeit.'",
      [
        "habt",
        "hat",
        "hast"
      ],
      1,
      "Bei 'er/sie/es' lautet die Form 'hat'.",
      "التصريف مع er هو hat."
    ]
  },
  {
    "ref": "a1-praesens"
  },
  {
    "id": "a1-unregelmaessige-verben",
    "level": "A1",
    "category": "1. Verben • Konjugation",
    "title": "Unregelmäßige Verben",
    "subtitle": "Starke Verben mit Vokalwechsel in der 2. und 3. Person Singular (du, er/sie/es)",
    "summaryDe": "Viele starke Verben wechseln im Präsens nur bei 'du' und 'er/sie/es' den Stammvokal: e → i (sprechen → spricht), e → ie (lesen → liest), a → ä (fahren → fährt). 'ich, wir, ihr, sie/Sie' bleiben regelmäßig!",
    "summaryAr": "تغير الأفعال القوية حرف العلة في المضارع فقط مع du و er/sie/es: مثل e → i و e → ie و a → ä.",
    "rule1": [
      "1. Vokalwechsel e → i und e → ie",
      "sprechen → du sprichst, er spricht; essen → er isst; nehmen → er nimmt; lesen → du liest, er liest; sehen → er sieht.",
      "تغير الحرف e إلى i أو ie مع du و er/sie/es فقط."
    ],
    "rule2": [
      "2. Vokalwechsel a → ä und au → äu",
      "fahren → du fährst, er fährt; schlafen → er schläft; laufen → du läufst, er läuft.",
      "تغير الحرف a إلى ä و au إلى äu مع du و er/sie/es."
    ],
    "tableHeaders": [
      "Infinitiv",
      "ich",
      "du",
      "er / sie / es",
      "wir / ihr / sie"
    ],
    "tableRows": [
      [
        "sprechen (e → i)",
        "spreche",
        "sprichst",
        "spricht",
        "sprechen / sprecht"
      ],
      [
        "lesen (e → ie)",
        "lese",
        "liest",
        "liest",
        "lesen / lest"
      ],
      [
        "fahren (a → ä)",
        "fahre",
        "fährst",
        "fährt",
        "fahren / fahrt"
      ],
      [
        "nehmen (e → i + mm)",
        "nehme",
        "nimmst",
        "nimmt",
        "nehmen / nehmt"
      ]
    ],
    "examples": [
      [
        "Sara <strong>spricht</strong> sehr gut Deutsch und <strong>liest</strong> viele Bücher.",
        "تتحدث سارة الألمانية جيداً وتقرأ كتباً كثيرة.",
        "e → i / ie"
      ],
      [
        "Wann <strong>fährt</strong> der nächste Zug nach Köln?",
        "متى ينطلق القطار التالي إلى كولن؟",
        "a → ä"
      ]
    ],
    "cloze": [
      [
        "1. Was",
        "liest",
        "du gerade? (lesen – du)",
        "e → ie: liest"
      ],
      [
        "2. Mein Vater",
        "fährt",
        "jeden Tag mit dem Auto zur Arbeit. (fahren)",
        "a → ä: fährt"
      ]
    ],
    "mc": [
      "Wie lautet die richtige Form? 'Er ______ heute ein Käsebrötchen.' (essen)",
      [
        "esst",
        "isst",
        "ißt"
      ],
      1,
      "'essen' wechselt e → i und wird mit 'ss' geschrieben: er isst.",
      "تصريف essen مع er هو isst."
    ]
  },
  {
    "ref": "a1-trennbare-verben"
  },
  {
    "id": "a1-modalverben",
    "level": "A1",
    "category": "1. Verben • Konjugation",
    "title": "Modalverben",
    "subtitle": "dürfen, können, mögen, müssen, sollen, wollen + Infinitiv am Satzende",
    "summaryDe": "Modalverben verändern die Aussage eines anderen Verbs (Fähigkeit, Pflicht, Erlaubnis, Wunsch). Sie stehen konjugiert auf Position 2 und das Vollverb steht im Infinitiv ganz am Ende (Satzklammer). 'ich' und 'er/sie/es' sind im Singular gleich!",
    "summaryAr": "توضع الأفعال الناقصة مصرفّة في المركز الثاني ويأتي الفعل الأساسي في المصدر في نهاية الجملة تماماً، ويتطابق تصريفها مع ich و er/sie/es.",
    "rule1": [
      "1. Bedeutung der 6 Modalverben",
      "können (Fähigkeit/Möglichkeit), müssen (Notwendigkeit/Pflicht), dürfen (Erlaubnis/Verbot), wollen (fester Wunsch/Plan), sollen (Auftrag/Empfehlung), mögen/möchten (Vorliebe/höflicher Wunsch).",
      "معاني الأفعال الناقصة الستة: الاستطاعة، الضرورة، الإذن، الإرادة، التكليف، الرغبة."
    ],
    "rule2": [
      "2. Satzklammer & Besonderheit Singular",
      "Ich kann gut schwimmen. Er muss heute arbeiten. Beachte: ich kann = er kann; ich muss = er muss (keine Endung '-t' in der 3. Person!).",
      "لا تأخذ صيغة المفرد الغائب نهاية -t مع الأفعال الناقصة."
    ],
    "tableHeaders": [
      "Modalverb",
      "ich / er / sie / es",
      "du",
      "wir / sie / Sie",
      "ihr"
    ],
    "tableRows": [
      [
        "können",
        "kann",
        "kannst",
        "können",
        "könnt"
      ],
      [
        "müssen",
        "muss",
        "musst",
        "müssen",
        "müsst"
      ],
      [
        "dürfen",
        "darf",
        "darfst",
        "dürfen",
        "dürft"
      ],
      [
        "wollen",
        "will",
        "willst",
        "wollen",
        "wollt"
      ],
      [
        "sollen",
        "soll",
        "sollst",
        "sollen",
        "sollt"
      ],
      [
        "möchten",
        "möchte",
        "möchtest",
        "möchten",
        "möchtet"
      ]
    ],
    "examples": [
      [
        "Hier <strong>darf</strong> man nicht <strong>parken</strong>.",
        "لا يُسمح بركن السيارة هنا.",
        "Verbot → dürfen"
      ],
      [
        "Wir <strong>wollen</strong> im Sommer nach Deutschland <strong>reisen</strong>.",
        "نريد السفر إلى ألمانيا في الصيف.",
        "Plan → wollen"
      ]
    ],
    "cloze": [
      [
        "1. Ich",
        "muss",
        "heute Abend noch für die Prüfung lernen. (müssen)",
        "ich → muss"
      ],
      [
        "2.",
        "Können",
        "Sie mir bitte den Weg zum Bahnhof erklären? (können – Sie)",
        "Sie → Können"
      ]
    ],
    "mc": [
      "Welche Form ist richtig? 'Mein Sohn ______ schon sehr gut lesen.' (können)",
      [
        "könnt",
        "kann",
        "kannst"
      ],
      1,
      "Bei 'er/sie/es' heißt es 'kann' (ohne -t).",
      "التصريف الصحيح مع er هو kann."
    ]
  },
  {
    "id": "a1-imperativ",
    "level": "A1",
    "category": "1. Verben • Konjugation",
    "title": "Imperativ",
    "subtitle": "Aufforderungen, Bitten und Ratschläge an 'du', 'ihr' und 'Sie'",
    "summaryDe": "Mit dem Imperativ richtet man eine Bitte, eine Aufforderung oder einen Ratschlag direkt an eine oder mehrere Personen. Das Verb steht im Imperativsatz immer auf Position 1.",
    "summaryAr": "تُستخدم صيغة الأمر (Imperativ) لتوجيه طلب أو نصيحة بشكل مباشر، ويوضع الفعل دائماً في المركز الأول في الجملة.",
    "rule1": [
      "1. Imperativ für 'du' (eine vertraute Person)",
      "Man nimmt die du-Form ohne '-st' und ohne Pronomen: Komm! Lern! Hilf mir! Lies das Buch! Bei Stamm auf -t/-d steht ein '-e': Arbeite nicht so viel! Bei 'sein' heißt es: Sei pünktlich!",
      "مع du نحذف النهاية -st والضمير: Komm! Lies! Hilf!"
    ],
    "rule2": [
      "2. Imperativ für 'ihr' und 'Sie'",
      "ihr-Form ohne Pronomen: Kommt bitte! Lernt fleißig! Seid ruhig! Sie-Form MIT Pronomen 'Sie': Kommen Sie bitte herein! Seien Sie bitte pünktlich!",
      "مع ihr نستخدم تصريف ihr بدون ضمير، ومع Sie نضع الفعل أولاً متبوعاً بـ Sie."
    ],
    "tableHeaders": [
      "Adressat",
      "lernen",
      "sprechen (e → i)",
      "fahren (a → ä)",
      "sein (Ausnahme)"
    ],
    "tableRows": [
      [
        "du (Singular)",
        "Lern(e)!",
        "Sprich!",
        "Fahr(e)!",
        "Sei!"
      ],
      [
        "ihr (Plural)",
        "Lernt!",
        "Sprecht!",
        "Fahrt!",
        "Seid!"
      ],
      [
        "Sie (Höflich)",
        "Lernen Sie!",
        "Sprechen Sie!",
        "Fahren Sie!",
        "Seien Sie!"
      ]
    ],
    "examples": [
      [
        "<strong>Hilf</strong> mir bitte kurz bei den Hausaufgaben!",
        "ساعدني قليلاً في الواجبات المنزلية من فضلك!",
        "du → Hilf!"
      ],
      [
        "<strong>Nehmen Sie</strong> bitte Platz und <strong>warten Sie</strong> einen Moment!",
        "تفضل بالجلوس وانتظر لحظة من فضلك!",
        "Sie-Imperativ"
      ]
    ],
    "cloze": [
      [
        "1. Sara,",
        "lies",
        "bitte den Text laut vor! (lesen – du)",
        "e → ie: Lies"
      ],
      [
        "2. Kinder,",
        "seid",
        "bitte leise, der Unterricht beginnt! (sein – ihr)",
        "ihr → seid"
      ]
    ],
    "mc": [
      "Wie lautet der Imperativ für 'Sie' beim Verb 'sein'?",
      [
        "Sind Sie pünktlich!",
        "Seien Sie pünktlich!",
        "Seid Sie pünktlich!"
      ],
      1,
      "Die Höflichkeitsform im Imperativ lautet 'Seien Sie!'.",
      "صيغة الأمر المهذبة من sein هي Seien Sie!."
    ]
  },
  {
    "id": "a2-reflexive-verben",
    "level": "A2",
    "category": "1. Verben • Konjugation",
    "title": "Reflexive Verben",
    "subtitle": "Verben mit Reflexivpronomen (mich, dich, sich, uns, euch, sich)",
    "summaryDe": "Reflexive Verben beziehen sich auf das Subjekt zurück und stehen mit einem Reflexivpronomen (z. B. sich freuen, sich beeilen, sich vorstellen, sich interessieren für). In der 3. Person und bei 'Sie' lautet es immer 'sich'.",
    "summaryAr": "تعود الأفعال المنعكسة على الفاعل وتقترن بضمير انعكاسي (mich, dich, sich, uns, euch) ويكون مع الغائب وصيغة الاحترام دائماً sich.",
    "rule1": [
      "1. Reflexivpronomen im Akkusativ (Standard)",
      "ich freue mich, du freust dich, er/sie/es freut sich, wir freuen uns, ihr freut euch, sie/Sie freuen sich.",
      "الضمائر الانعكاسية في حالة Akkusativ: mich, dich, sich, uns, euch, sich."
    ],
    "rule2": [
      "2. Reflexivpronomen im Dativ (bei zusätzlichem Akkusativobjekt)",
      "Nur bei 'ich' (mir) und 'du' (dir) ändert sich das Pronomen, wenn es noch ein Akkusativobjekt gibt: Ich putze mir (Dat) die Zähne (Akk). Du kaufst dir (Dat) eine Jacke (Akk).",
      "يتغير الضمير إلى mir مع ich و dir مع du فقط إذا وجد مفعول به ثانٍ منصوب في الجملة."
    ],
    "tableHeaders": [
      "Person",
      "Reflexiv (Akkusativ)",
      "Reflexiv (Dativ)",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "ich",
        "mich",
        "mir (!)",
        "Ich beeile mich. / Ich wasche mir die Hände."
      ],
      [
        "du",
        "dich",
        "dir (!)",
        "Freust du dich? / Du kaufst dir ein Buch."
      ],
      [
        "er / sie / es",
        "sich",
        "sich",
        "Er interessiert sich für Musik."
      ],
      [
        "wir",
        "uns",
        "uns",
        "Wir treffen uns um 18 Uhr."
      ],
      [
        "ihr",
        "euch",
        "euch",
        "Setzt euch bitte!"
      ],
      [
        "sie / Sie",
        "sich",
        "sich",
        "Bitte setzen Sie sich!"
      ]
    ],
    "examples": [
      [
        "Wir <strong>freuen uns</strong> sehr auf den Deutschkurs.",
        "نحن نتطلع بفرح لدورة اللغة الألمانية.",
        "wir → uns"
      ],
      [
        "Ich <strong>ziehe mir</strong> schnell den Mantel <strong>an</strong>.",
        "أرتدي معطفي بسرعة.",
        "Dativ mir + Akk"
      ]
    ],
    "cloze": [
      [
        "1. Beeil",
        "dich",
        ", sonst verpassen wir den Zug! (du)",
        "du → dich"
      ],
      [
        "2. Meine Eltern erholen",
        "sich",
        "am Wochenende im Park. (sie Pl.)",
        "sie → sich"
      ]
    ],
    "mc": [
      "Welches Pronomen fehlt? 'Ich putze ______ jeden Morgen die Zähne.'",
      [
        "mich",
        "mir",
        "sich"
      ],
      1,
      "'die Zähne' ist das Akkusativobjekt, deshalb steht das Reflexivpronomen im Dativ: 'mir'.",
      "وجود مفعول به منصوب يجعل الضمير الانعكاسي في حالة Dativ أي mir."
    ]
  },
  {
    "id": "a1-gegenwart",
    "level": "A1",
    "category": "2. Verben • Tempus",
    "title": "Gegenwart (Präsens)",
    "subtitle": "Gebrauch des Präsens für Gegenwart, allgemeine Wahrheiten und Zukunft",
    "summaryDe": "Das Präsens beschreibt Handlungen, die gerade jetzt passieren, regelmäßige Gewohnheiten, allgemeingültige Tatsachen und – zusammen mit einer Zeitangabe – auch Pläne in der Zukunft.",
    "summaryAr": "يُستخدم زمن المضارع للتعبير عن الحاضر والعادات المتكررة والحقائق العامة وكذلك المستقبل عند وجود ظرف زمان.",
    "rule1": [
      "1. Gegenwart & regelmäßige Handlungen",
      "Ich lerne gerade Deutsch. Jeden Tag stehe ich um 7 Uhr auf.",
      "التعبير عن اللحظة الحالية أو العادات اليومية."
    ],
    "rule2": [
      "2. Zukunft mit Zeitangabe (morgen, nächste Woche, bald)",
      "Im Deutschen benutzt man für die Zukunft meistens das Präsens + Zeitangabe: Morgen fahre ich nach Berlin.",
      "للتعبير عن المستقبل غالباً ما يُستخدم المضارع مع ظرف زمان مثل morgen."
    ],
    "tableHeaders": [
      "Gebrauch",
      "Signalwörter",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Jetzt / Aktuell",
        "jetzt, gerade, im Moment",
        "Wir üben gerade die deutsche Grammatik."
      ],
      [
        "Gewohnheit",
        "immer, oft, jeden Tag, montags",
        "Er trinkt morgens immer Kaffee."
      ],
      [
        "Zukunft",
        "morgen, bald, nächstes Jahr",
        "Nächste Woche schreiben wir einen Test."
      ]
    ],
    "examples": [
      [
        "Morgen <strong>fliegt</strong> mein Bruder nach Frankfurt.",
        "غداً يسافر أخي بالطائرة إلى فرانكفورت.",
        "Zukunft im Präsens"
      ],
      [
        "Die Erde <strong>dreht</strong> sich um die Sonne.",
        "تدور الأرض حول الشمس.",
        "Allgemeine Wahrheit"
      ]
    ],
    "cloze": [
      [
        "1. Morgen",
        "besuchen",
        "wir unsere Tante in Köln. (besuchen – wir)",
        "Zukunft im Präsens"
      ],
      [
        "2. Im Moment",
        "regnet",
        "es draußen sehr stark. (regnen)",
        "Gegenwart"
      ]
    ],
    "mc": [
      "Wie drückt man 'Morgen nach München fahren' im Alltag am häufigsten aus?",
      [
        "Morgen fahre ich nach München.",
        "Morgen bin ich nach München gefahren.",
        "Morgen fuhr ich nach München."
      ],
      0,
      "Mit einer Zukunftsangabe ('morgen') steht im Alltag das Präsens.",
      "مع وجود ظرف زمان للمستقبل نستخدم المضارع."
    ]
  },
  {
    "ref": "a2-perfekt"
  },
  {
    "id": "b1-praeteritum",
    "level": "B1",
    "category": "2. Verben • Tempus",
    "title": "Präteritum",
    "subtitle": "Die schriftliche Vergangenheit (Erzählungen, Berichte, Nachrichten) sowie 'sein', 'haben' & Modalverben",
    "summaryDe": "Das Präteritum (Imperfekt) wird vor allem in geschriebenen Texten (Büchern, Zeitungen, Berichten) verwendet. Bei 'sein' (war), 'haben' (hatte) und den Modalverben (konnte, musste, wollte...) benutzt man es auch im Alltag statt des Perfekts.",
    "summaryAr": "يُستخدم الماضي البسيط (Präteritum) في النصوص المكتوبة والقصص والأخبار، كما يُستخدم في المحادثة اليومية مع sein و haben والأفعال الناقصة.",
    "rule1": [
      "1. Regelmäßige Verben: Verbstamm + -te-",
      "ich lernte, du lerntest, er lernte, wir lernten, ihr lerntet, sie lernten. Bei Stamm auf -t/-d: arbeitete, wartete.",
      "الأفعال المنتظمة تأخذ اللاحقة -te- بعد جذر الفعل."
    ],
    "rule2": [
      "2. Unregelmäßige (starke) Verben: Vokalwechsel ohne '-te'",
      "gehen → ging, kommen → kam, schreiben → schrieb, sprechen → sprach. Beachte: 'ich' und 'er/sie/es' haben KEINE Endung!",
      "الأفعال القوية تغير حرف العلة بدون -te ويكون تصريف ich و er/sie/es متطابقاً."
    ],
    "tableHeaders": [
      "Person",
      "lernen (schwach)",
      "gehen (stark)",
      "sein",
      "haben",
      "können"
    ],
    "tableRows": [
      [
        "ich",
        "lernte",
        "ging",
        "war",
        "hatte",
        "konnte"
      ],
      [
        "du",
        "lerntest",
        "gingst",
        "warst",
        "hattest",
        "konntest"
      ],
      [
        "er / sie / es",
        "lernte",
        "ging",
        "war",
        "hatte",
        "konnte"
      ],
      [
        "wir / sie / Sie",
        "lernten",
        "gingen",
        "waren",
        "hatten",
        "konnten"
      ],
      [
        "ihr",
        "lerntet",
        "gingt",
        "wart",
        "hattet",
        "konntet"
      ]
    ],
    "examples": [
      [
        "Gestern <strong>war</strong> ich krank und <strong>konnte</strong> nicht kommen.",
        "أمس كنت مريضاً ولم أستطع الحضور.",
        "sein + Modalverb"
      ],
      [
        "Goethe <strong>schrieb</strong> viele berühmte Gedichte und Dramen.",
        "كتب غوته العديد من القصائد والمسرحيات الشهيرة.",
        "Schriftsprache"
      ]
    ],
    "cloze": [
      [
        "1. Als Kind",
        "wohnte",
        "ich in einer kleinen Stadt. (wohnen – ich)",
        "schwach: -te"
      ],
      [
        "2. Gestern",
        "kam",
        "der Zug leider zwanzig Minuten zu spät. (kommen)",
        "stark: kam"
      ]
    ],
    "mc": [
      "Wie lautet das Präteritum von 'sprechen' (3. Person Singular)?",
      [
        "sprechte",
        "sprach",
        "gesprochen"
      ],
      1,
      "'sprechen' ist ein starkes Verb: sprechen – sprach – gesprochen.",
      "الماضي البسيط من sprechen هو sprach."
    ]
  },
  {
    "id": "b1-plusquamperfekt",
    "level": "B1",
    "category": "2. Verben • Tempus",
    "title": "Plusquamperfekt",
    "subtitle": "Die Vorvergangenheit: hatte / war + Partizip II",
    "summaryDe": "Das Plusquamperfekt beschreibt ein Ereignis, das noch vor einem anderen Ereignis in der Vergangenheit stattgefunden hat. Es wird besonders häufig zusammen mit 'nachdem' verwendet.",
    "summaryAr": "يعبر الماضي الأسبق (Plusquamperfekt) عن حدث وقع قبل حدث آخر في الماضي، ويُستخدم بكثرة مع أداة الربط nachdem.",
    "rule1": [
      "1. Bildung: 'hatte' oder 'war' + Partizip II",
      "Verben mit 'haben' im Perfekt nehmen 'hatte' (Ich hatte gegessen). Verben mit 'sein' im Perfekt nehmen 'war' (Er war gefahren).",
      "يتكون من hatte أو war + اسم المفعول Partizip II في نهاية الجملة."
    ],
    "rule2": [
      "2. Zeitenfolge mit 'nachdem'",
      "Vorzeitigkeit (Plusquamperfekt) → Nachzeitigkeit (Präteritum): Nachdem ich die Prüfung bestanden hatte, feierte ich mit Freunden.",
      "مع nachdem يأتي الحدث الأول في Plusquamperfekt والحدث الثاني في Präteritum."
    ],
    "tableHeaders": [
      "Hilfsverb",
      "Beispiel Plusquamperfekt",
      "Anschluss im Präteritum"
    ],
    "tableRows": [
      [
        "hatte + Partizip II",
        "Nachdem er gefrühstückt hatte,",
        "fuhr er zur Arbeit."
      ],
      [
        "war + Partizip II",
        "Nachdem wir in Berlin angekommen waren,",
        "suchten wir unser Hotel."
      ]
    ],
    "examples": [
      [
        "Als ich am Bahnhof ankam, <strong>war</strong> der Zug schon <strong>abgefahren</strong>.",
        "عندما وصلت إلى المحطة كان القطار قد انطلق بالفعل.",
        "Vorvergangenheit"
      ],
      [
        "Nachdem sie den Text <strong>gelesen hatte</strong>, beantwortete sie die Fragen.",
        "بعد أن قرأت النص، أجابت عن الأسئلة.",
        "nachdem + Plusq."
      ]
    ],
    "cloze": [
      [
        "1. Nachdem wir gegessen",
        "hatten",
        ", gingen wir spazieren. (haben)",
        "wir + hatte → hatten"
      ],
      [
        "2. Als ich aufwachte,",
        "war",
        "die Sonne schon aufgegangen. (sein)",
        "aufgehen → war"
      ]
    ],
    "mc": [
      "Welche Form ist Plusquamperfekt?",
      [
        "Ich bin nach Hause gegangen.",
        "Ich war nach Hause gegangen.",
        "Ich ging nach Hause."
      ],
      1,
      "Plusquamperfekt mit 'sein' bildet man mit 'war + Partizip II'.",
      "الماضي الأسبق يتكون من war + اسم المفعول."
    ]
  },
  {
    "id": "b1-futur1",
    "level": "B1",
    "category": "2. Verben • Tempus",
    "title": "Futur I",
    "subtitle": "Pläne, Versprechen, Prognosen und Vermutungen: werden + Infinitiv",
    "summaryDe": "Das Futur I wird mit dem konjugierten Hilfsverb 'werden' (Position 2) und dem Infinitiv (Satzende) gebildet. Man benutzt es für feste Absichten, Vorhersagen und Vermutungen über die Gegenwart.",
    "summaryAr": "يُصاغ المستقبل الأول من الفعل المساعد werden في المركز الثاني والمصدر في نهاية الجملة، ويُستخدم للوعود والتوقعات والافتراضات.",
    "rule1": [
      "1. Bildung: werden + Infinitiv am Ende",
      "ich werde lernen, du wirst lernen, er/sie/es wird lernen, wir werden lernen, ihr werdet lernen, sie/Sie werden lernen.",
      "تصريف werden: werde, wirst, wird, werden, werdet, werden + المصدر في النهاية."
    ],
    "rule2": [
      "2. Gebrauch: Prognosen, Versprechen & Vermutungen",
      "Prognose: Morgen wird es regnen. Versprechen: Ich werde dir bestimmt helfen! Vermutung (oft mit 'wohl'): Er ist nicht da – er wird wohl krank sein.",
      "يُستخدم للتنبؤ بالطقس، الوعود، والاحتمالات في الحاضر."
    ],
    "tableHeaders": [
      "Person",
      "werden",
      "Infinitiv (Ende)",
      "Bedeutung"
    ],
    "tableRows": [
      [
        "ich",
        "werde",
        "studieren.",
        "Absicht / Plan"
      ],
      [
        "du",
        "wirst",
        "die Prüfung bestehen.",
        "Prognose / Ermutigung"
      ],
      [
        "er / sie / es",
        "wird",
        "wohl noch arbeiten.",
        "Vermutung (Gegenwart)"
      ],
      [
        "wir / sie / Sie",
        "werden",
        "pünktlich kommen.",
        "Versprechen"
      ]
    ],
    "examples": [
      [
        "Nächstes Jahr <strong>werde</strong> ich in Deutschland <strong>studieren</strong>.",
        "في العام القادم سأدرس في ألمانيا.",
        "Plan / Absicht"
      ],
      [
        "Tim antwortet nicht. Er <strong>wird</strong> wohl schon <strong>schlafen</strong>.",
        "تيم لا يرد. لعلّه نائم الآن.",
        "Vermutung"
      ]
    ],
    "cloze": [
      [
        "1. Ich verspreche dir: Ich",
        "werde",
        "morgen pünktlich da sein! (werden – ich)",
        "ich → werde"
      ],
      [
        "2. Wann",
        "wirst",
        "du mit dem Studium fertig sein? (werden – du)",
        "du → wirst"
      ]
    ],
    "mc": [
      "Wie lautet das Futur I? 'Am Wochenende ______ wir einen Ausflug ______.'",
      [
        "werden ... machen",
        "wurden ... gemacht",
        "wird ... machen"
      ],
      0,
      "Futur I bei 'wir' = 'werden' + Infinitiv ('machen').",
      "المستقبل الأول مع wir يتكون من werden + المصدر."
    ]
  },
  {
    "id": "b2-futur2",
    "level": "B2",
    "category": "2. Verben • Tempus",
    "title": "Futur II",
    "subtitle": "Abgeschlossene Handlung in der Zukunft oder Vermutung über die Vergangenheit",
    "summaryDe": "Das Futur II drückt aus, dass eine Handlung zu einem bestimmten Zeitpunkt in der Zukunft bereits abgeschlossen sein wird, oder formuliert eine Vermutung über ein vergangenes Ereignis.",
    "summaryAr": "يعبر المستقبل الثاني عن حدث سيكون قد اكتمل بحلول وقت معين في المستقبل، أو عن افتراض بشأن حدث في الماضي.",
    "rule1": [
      "1. Bildung: werden + Partizip II + haben/sein",
      "Bis nächste Woche werde ich das Buch gelesen haben. Bis morgen wird er in Berlin angekommen sein.",
      "يتكون من werden في المركز الثاني، وفي النهاية اسم المفعول + haben أو sein."
    ],
    "rule2": [
      "2. Vermutung über die Vergangenheit",
      "Sara ist nicht im Büro. Sie wird wohl schon nach Hause gegangen sein.",
      "يُستخدم أيضاً للتخمين حول حدث انتهى في الماضي."
    ],
    "tableHeaders": [
      "Gebrauch",
      "Struktur",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Abgeschlossene Zukunft",
        "werden + Partizip II + haben",
        "Bis Freitag werde ich den Bericht geschrieben haben."
      ],
      [
        "Vermutung Vergangenheit",
        "werden + Partizip II + sein",
        "Er wird den Zug wohl verpasst haben."
      ]
    ],
    "examples": [
      [
        "Bis zum Sommer <strong>werde</strong> ich die B2-Prüfung <strong>abgelegt haben</strong>.",
        "بحلول الصيف سأكون قد اجتزت امتحان B2.",
        "Abgeschlossene Zukunft"
      ],
      [
        "Die Straße ist nass – es <strong>wird</strong> wohl geregnet <strong>haben</strong>.",
        "الشارع مبلل – لعلّها قد أمطرت.",
        "Vermutung"
      ]
    ],
    "cloze": [
      [
        "1. Bis morgen Abend werde ich alle Aufgaben",
        "erledigt haben",
        ". (erledigen + haben)",
        "Futur II"
      ],
      [
        "2. Er kommt nicht – er",
        "wird",
        "den Termin wohl vergessen haben. (werden)",
        "Vermutung"
      ]
    ],
    "mc": [
      "Welche Satzklammer bildet das Futur II?",
      [
        "werden + Infinitiv",
        "werden + Partizip II + haben/sein",
        "hatten + Partizip II"
      ],
      1,
      "Futur II besteht aus 'werden' + Partizip II + 'haben' oder 'sein'.",
      "يتكون المستقبل الثاني من werden + اسم المفعول + haben أو sein."
    ]
  },
  {
    "ref": "b1-passiv"
  },
  {
    "id": "b2-nicht-passivfaehig",
    "level": "B2",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Nicht passivfähige Verben",
    "subtitle": "Welche Verben kein persönliches Passiv bilden können (haben, besitzen, kennen, wissen, kosten...)",
    "summaryDe": "Nicht jedes Verb kann ein Passiv bilden. Besonders Verben ohne echte Handlung (Zustands- und Besitzverben), reflexive Verben und unpersönliche Verben sind nicht passivfähig.",
    "summaryAr": "ليست كل الأفعال قابلة للبناء للمجهول؛ فالأفعال الدالة على الملكية والحالة والأفعال المنعكسة لا يُبنى منها المبني للمجهول.",
    "rule1": [
      "1. Besitz- und Zustandsverben",
      "haben, besitzen, bekommen, erhalten, kriegen, wissen, kennen, kosten, wiegen, enthalten, umfassen → KEIN Passiv! (Falsch: Ein Auto wird von mir gehabt).",
      "أفعال الملكية والحالة مثل haben, besitzen, bekommen, wissen, kosten لا تُبنى للمجهول."
    ],
    "rule2": [
      "2. Reflexive Verben & 'es gibt'",
      "Echte reflexive Verben (sich freuen, sich beeilen, sich erkälten) sowie 'es gibt' und Witterungsverben (regnen, schneien) bilden kein Passiv.",
      "الأفعال المنعكسة وعبارة es gibt وأفعال الطقس لا تُبنى للمجهول."
    ],
    "tableHeaders": [
      "Verbgruppe",
      "Beispiele",
      "Passiv möglich?"
    ],
    "tableRows": [
      [
        "Besitz / Erhalt",
        "haben, besitzen, bekommen, erhalten",
        "Nein (kein Passiv)"
      ],
      [
        "Maß / Inhalt / Wissen",
        "kosten, wiegen, wissen, kennen",
        "Nein (kein Passiv)"
      ],
      [
        "Reflexive Verben",
        "sich beeilen, sich bedanken",
        "Nein (kein Passiv)"
      ],
      [
        "Handlungsverben",
        "bauen, reparieren, untersuchen",
        "Ja (Passiv möglich)"
      ]
    ],
    "examples": [
      [
        "Er <strong>bekommt</strong> morgen ein Paket. (Kein Passiv möglich!)",
        "سيستلم طرداً غداً.",
        "bekommen = nicht passivfähig"
      ],
      [
        "Das Buch <strong>kostet</strong> 20 Euro. (Kein Passiv möglich!)",
        "الكتاب يكلف 20 يورو.",
        "kosten = nicht passivfähig"
      ]
    ],
    "cloze": [
      [
        "1. Das Verb 'besitzen' ist",
        "nicht",
        "passivfähig. (nicht / immer)",
        "Besitzverb"
      ],
      [
        "2. Auch echte",
        "reflexive",
        "Verben wie 'sich freuen' bilden kein Passiv. (reflexive / trennbare)",
        "reflexiv"
      ]
    ],
    "mc": [
      "Welches Verb kann KEIN Passiv bilden?",
      [
        "reparieren",
        "bekommen",
        "bezahlen"
      ],
      1,
      "'bekommen' drückt einen Empfang ohne aktive Handlung aus und bildet kein Passiv.",
      "الفعل bekommen غير قابل للبناء للمجهول."
    ]
  },
  {
    "id": "b2-zustandspassiv",
    "level": "B2",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Zustandspassiv",
    "subtitle": "Das Ergebnis einer abgeschlossenen Handlung: sein + Partizip II",
    "summaryDe": "Während das Vorgangspassiv (werden + Partizip II) den Ablauf einer Handlung beschreibt, beschreibt das Zustandspassiv (sein + Partizip II) das fertige Ergebnis danach.",
    "summaryAr": "يصف المبني للمجهول للحالة (Zustandspassiv) النتيجة النهائية بعد انتهاء الفعل، ويتكون من sein + اسم المفعول.",
    "rule1": [
      "1. Vorgang vs. Zustand",
      "Vorgang (18:00 Uhr): Das Geschäft wird geschlossen. Zustand (18:05 Uhr): Das Geschäft ist geschlossen.",
      "العملية: يُغلق المتجر (wird geschlossen) ← الحالة الناتجة: المتجر مغلق (ist geschlossen)."
    ],
    "rule2": [
      "2. Zeitformen des Zustandspassivs",
      "Präsens: Die Tür ist geöffnet (ist + Partizip II). Präteritum: Die Tür war geöffnet (war + Partizip II).",
      "في المضارع: ist/sind + اسم المفعول، وفي الماضي: war/waren + اسم المفعول."
    ],
    "tableHeaders": [
      "Vergleich",
      "Hilfsverb",
      "Beispielsatz",
      "Bedeutung"
    ],
    "tableRows": [
      [
        "Vorgangspassiv",
        "werden",
        "Die Wohnung wird renoviert.",
        "Die Arbeiter arbeiten gerade."
      ],
      [
        "Zustandspassiv (Präs.)",
        "sein (ist/sind)",
        "Die Wohnung ist renoviert.",
        "Die Renovierung ist fertig."
      ],
      [
        "Zustandspassiv (Prät.)",
        "sein (war/waren)",
        "Die Wohnung war renoviert.",
        "Damals war sie schon fertig."
      ]
    ],
    "examples": [
      [
        "Der Tisch <strong>ist</strong> schon <strong>gedeckt</strong>, wir können essen!",
        "الطاولة جاهزة ومرتبة بالفعل، يمكننا الأكل!",
        "Ergebnis / Zustand"
      ],
      [
        "Als wir ankamen, <strong>war</strong> das Fenster <strong>geöffnet</strong>.",
        "عندما وصلنا كانت النافذة مفتوحة.",
        "Zustand Präteritum"
      ]
    ],
    "cloze": [
      [
        "1. Keine Sorge, alle Rechnungen",
        "sind",
        "schon bezahlt. (sein – Plural)",
        "Zustand Präsens"
      ],
      [
        "2. Gestern Abend",
        "war",
        "die Tür fest abgeschlossen. (sein – Präteritum)",
        "Zustand Präteritum"
      ]
    ],
    "mc": [
      "Welcher Satz drückt ein Zustandspassiv aus?",
      [
        "Das Auto wird gerade gewaschen.",
        "Das Auto ist jetzt sauber gewaschen.",
        "Er wäscht das Auto."
      ],
      1,
      "'ist ... gewaschen' beschreibt das fertige Ergebnis (Zustandspassiv).",
      "صيغة ist gewaschen تعبر عن الحالة الناتجة."
    ]
  },
  {
    "id": "b2-passiversatz",
    "level": "B2",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Passiversatz",
    "subtitle": "Passiv umschreiben: sich lassen + Infinitiv, sein + zu + Infinitiv, Adjektive auf -bar/-lich",
    "summaryDe": "In der gehobenen Schriftsprache ersetzt man 'können + Passiv' oder 'müssen + Passiv' häufig durch elegante Passiversatzformen.",
    "summaryAr": "في اللغة المكتوبة الراقية غالباً ما يُستبدل المبني للمجهول مع können أو müssen بصيغ بديلة أنيقة.",
    "rule1": [
      "1. Ersatz für 'können + Passiv'",
      "a) sich lassen + Infinitiv: Das Problem lässt sich leicht lösen. b) Adjektive auf -bar / -lich: Das Problem ist leicht lösbar.",
      "بدائل können + Passiv: صيغة sich lassen + المصدر أو الصفات المنتهية بـ -bar / -lich."
    ],
    "rule2": [
      "2. Ersatz für 'müssen / sollen + Passiv'",
      "sein + zu + Infinitiv: Die Regeln sind einzuhalten (= müssen eingehalten werden). Der Text ist bis morgen zu übersetzen.",
      "بديل müssen + Passiv: صيغة sein + zu + المصدر."
    ],
    "tableHeaders": [
      "Passiv mit Modalverb",
      "Passiversatzform",
      "Beispiel"
    ],
    "tableRows": [
      [
        "kann gelöst werden",
        "sich lassen + Infinitiv",
        "Die Aufgabe lässt sich schnell lösen."
      ],
      [
        "kann trinken / benutzt werden",
        "sein + Adjektiv auf -bar",
        "Das Wasser ist trinkbar."
      ],
      [
        "muss beachtet werden",
        "sein + zu + Infinitiv",
        "Die Hinweise sind genau zu beachten."
      ]
    ],
    "examples": [
      [
        "Dieses Smartphone <strong>lässt sich</strong> sehr einfach <strong>bedienen</strong>.",
        "هذا الهاتف الذكي سهل الاستخدام للغاية.",
        "sich lassen = können"
      ],
      [
        "Alle Formulare <strong>sind</strong> vollständig <strong>auszufüllen</strong>.",
        "يجب تعبئة جميع الاستمارات بالكامل.",
        "sein + zu = müssen"
      ]
    ],
    "cloze": [
      [
        "1. Das Fenster",
        "lässt",
        "sich leider nicht öffnen. (sich lassen)",
        "Ersatz für können"
      ],
      [
        "2. Die Hausordnung ist von allen Bewohnern",
        "einzuhalten",
        ". (einhalten + zu)",
        "Ersatz für müssen"
      ]
    ],
    "mc": [
      "Was bedeutet: 'Der Text ist gut lesbar'?",
      [
        "Der Text muss gelesen werden.",
        "Der Text kann gut gelesen werden.",
        "Der Text wurde gelesen."
      ],
      1,
      "Adjektive auf '-bar' ersetzen 'können + Passiv'.",
      "الصفات المنتهية بـ -bar تحل محل können + Passiv."
    ]
  },
  {
    "id": "b2-konjunktiv1",
    "level": "B2",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Konjunktiv I",
    "subtitle": "Indirekte Rede in Nachrichten, Zeitungen und wissenschaftlichen Texten",
    "summaryDe": "Der Konjunktiv I dient der neutralen Wiedergabe fremder Aussagen (indirekte Rede). Man bildet ihn aus dem Verbstamm + -e, -est, -e, -en, -et, -en. Besonders wichtig ist die 3. Person Singular (er sage, er habe, er sei, er könne).",
    "summaryAr": "تُستخدم صيغة Konjunktiv I لنقل الكلام غير المباشر بحيادية في الأخبار والتقارير، وأهمها المفرد الغائب.",
    "rule1": [
      "1. Bildung der 3. Person Singular (Präsens)",
      "Verbstamm + -e: sagen → er sage, haben → er habe, können → er könne, müssen → er müsse. Ausnahme 'sein': ich sei, du sei(e)st, er/sie/es sei, wir seien, ihr seiet, sie/Sie seien.",
      "المفرد الغائب يأخذ نهاية -e دائماً (er habe, er komme, er könne) ما عدا sein فيصبح sei."
    ],
    "rule2": [
      "2. Ersatzregel (Konjunktiv II)",
      "Wenn der Konjunktiv I genauso aussieht wie der Indikativ (z. B. sie kommen = Indikativ & Konj. I), weicht man auf den Konjunktiv II aus (sie kämen / würden kommen).",
      "إذا تطابقت صيغة Konjunktiv I مع المضارع العادي ننتقل إلى صيغة Konjunktiv II."
    ],
    "tableHeaders": [
      "Person",
      "sein (Konj. I)",
      "haben (Konj. I)",
      "kommen (Konj. I)",
      "können (Konj. I)"
    ],
    "tableRows": [
      [
        "ich",
        "sei",
        "habe",
        "komme (→ käme)",
        "könne"
      ],
      [
        "er / sie / es",
        "sei (!)",
        "habe (!)",
        "komme (!)",
        "könne (!)"
      ],
      [
        "wir / sie / Sie",
        "seien",
        "haben (→ hätten)",
        "kommen (→ kämen)",
        "können (→ könnten)"
      ]
    ],
    "examples": [
      [
        "Die Ministerin erklärte, die Lage <strong>sei</strong> unter Kontrolle.",
        "صرحت الوزيرة أن الوضع تحت السيطرة.",
        "sein → sei"
      ],
      [
        "Der Zeuge sagte, er <strong>habe</strong> nichts <strong>gesehen</strong>.",
        "قال الشاهد إنه لم يرَ شيئاً.",
        "Perfekt Konj. I"
      ]
    ],
    "cloze": [
      [
        "1. Der Arzt sagt, der Patient",
        "sei",
        "auf dem Weg der Besserung. (sein – Konj. I)",
        "er → sei"
      ],
      [
        "2. Sie berichtete, sie",
        "habe",
        "den Zug leider verpasst. (haben – Konj. I)",
        "sie → habe"
      ]
    ],
    "mc": [
      "Wie lautet der Konjunktiv I von 'sein' in der 3. Person Singular?",
      [
        "wäre",
        "sei",
        "ist"
      ],
      1,
      "In der indirekten Rede (Konjunktiv I) heißt es 'er/sie/es sei'.",
      "صيغة Konjunktiv I من sein للمفرد الغائب هي sei."
    ]
  },
  {
    "ref": "b1-konjunktiv2"
  },
  {
    "id": "b1-konj2-hoeflichkeit",
    "level": "B1",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Konjunktiv II der Höflichkeit",
    "subtitle": "Besonders höfliche Bitten, Fragen und Bestellungen im Alltag und Beruf",
    "summaryDe": "Mit dem Konjunktiv II (könnten, würden, hätten, wären, dürfte) klingen Bitten im Restaurant, im Büro oder bei Behörden viel freundlicher und höflicher als mit dem Imperativ.",
    "summaryAr": "تُستخدم صيغة Konjunktiv II لجعل الطلبات والأسئلة في المطعم أو العمل أو الدوائر الرسمية أكثر تهذيباً ولطفاً.",
    "rule1": [
      "1. Höfliche Fragen mit 'Könnten' und 'Würden'",
      "Könnten Sie mir bitte helfen? Würden Sie das Fenster bitte schließen? Dürfte ich Sie kurz etwas fragen?",
      "الأسئلة المهذبة: Könnten Sie...? / Würden Sie...? / Dürfte ich...?"
    ],
    "rule2": [
      "2. Höfliche Wünsche im Restaurant oder Geschäft",
      "Ich hätte gern eine Tasse Kaffee. Ich würde gern einen Termin vereinbaren.",
      "للطلب المهذب نستخدم: Ich hätte gern... أو Ich würde gern..."
    ],
    "tableHeaders": [
      "Direkt (Imperativ)",
      "Höflich (Konjunktiv II)"
    ],
    "tableRows": [
      [
        "Geben Sie mir das Formular!",
        "Könnten Sie mir bitte das Formular geben?"
      ],
      [
        "Ich will einen Kaffee.",
        "Ich hätte gern einen Kaffee."
      ],
      [
        "Wiederholen Sie den Satz!",
        "Würden Sie den Satz bitte wiederholen?"
      ]
    ],
    "examples": [
      [
        "<strong>Hätten</strong> Sie morgen um 10 Uhr einen Termin frei?",
        "هل يتوفر لديكم موعد غداً الساعة العاشرة؟",
        "höfliche Anfrage"
      ],
      [
        "<strong>Dürfte</strong> ich mir kurz Ihren Stift ausleihen?",
        "هل لي أن أستعير قلمك للحظة؟",
        "höfliche Bitte"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Würden",
        "Sie bitte etwas langsamer sprechen? (werden – Sie)",
        "Höfliche Bitte"
      ],
      [
        "2. Ich",
        "hätte",
        "gern die Speisekarte, bitte. (haben – ich)",
        "Restaurant"
      ]
    ],
    "mc": [
      "Welche Formulierung ist am höflichsten?",
      [
        "Gib mir mal das Buch!",
        "Könntest du mir bitte das Buch geben?",
        "Du gibst mir das Buch."
      ],
      1,
      "Mit 'Könntest du mir bitte...' formuliert man eine sehr höfliche Bitte.",
      "استخدام Könntest du mir bitte يجعل الطلب مهذباً جداً."
    ]
  },
  {
    "id": "b1-konj2-ratschlaege",
    "level": "B1",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Ratschläge geben",
    "subtitle": "Empfehlungen aussprechen mit 'sollte', 'könnte' und 'An deiner Stelle würde ich...'",
    "summaryDe": "Wenn man Freunden oder Kollegen einen Tipp oder Rat geben möchte, verwendet man den Konjunktiv II von 'sollen' (du solltest / Sie sollten) oder die Wendung 'An deiner Stelle würde ich...'.",
    "summaryAr": "لتقديم نصيحة لصديق أو زميل نستخدم صيغة Konjunktiv II من الفعل sollen أو عبارة An deiner Stelle würde ich...",
    "rule1": [
      "1. Ratschläge mit 'sollte' / 'könnte'",
      "Du solltest regelmäßig Vokabeln wiederholen. Sie könnten einen Sprachkurs bei GoGermany besuchen.",
      "استخدام sollte للنصيحة القوية و könnte للاقتراح."
    ],
    "rule2": [
      "2. Die Wendung 'An deiner / Ihrer Stelle'",
      "An deiner Stelle würde ich sofort mit dem Chef sprechen.",
      "عبارة لو كنت مكانك: An deiner Stelle würde ich..."
    ],
    "tableHeaders": [
      "Situation",
      "Ratschlag mit Konjunktiv II"
    ],
    "tableRows": [
      [
        "Kopfschmerzen",
        "Du solltest eine Pause machen und viel Wasser trinken."
      ],
      [
        "Prüfungsangst",
        "An deiner Stelle würde ich früh schlafen gehen."
      ],
      [
        "Jobsuche",
        "Sie könnten Ihre Bewerbungsunterlagen prüfen lassen."
      ]
    ],
    "examples": [
      [
        "Du <strong>solltest</strong> jeden Tag 20 Minuten laut auf Deutsch lesen.",
        "ينبغي عليك القراءة بصوت عالٍ بالألمانية لمدة 20 دقيقة يومياً.",
        "Ratschlag"
      ],
      [
        "<strong>An Ihrer Stelle würde</strong> ich den Vertrag genau durchlesen.",
        "لو كنت مكان حضرتك لقرأت العقد بدقة.",
        "Empfehlung"
      ]
    ],
    "cloze": [
      [
        "1. Du siehst müde aus – du",
        "solltest",
        "dich ein bisschen ausruhen. (sollen – du)",
        "du → solltest"
      ],
      [
        "2. An deiner Stelle",
        "würde",
        "ich den Arzt anrufen. (werden – ich)",
        "ich → würde"
      ]
    ],
    "mc": [
      "Welcher Satz ist ein typischer Ratschlag?",
      [
        "Du musst sofort gehen!",
        "Du solltest mehr Sport treiben.",
        "Du treibst Sport."
      ],
      1,
      "'Du solltest...' ist die Standardform für einen freundlichen Ratschlag.",
      "صيغة Du solltest هي الصيغة القياسية لتقديم النصيحة."
    ]
  },
  {
    "id": "b1-konj2-wunschsaetze",
    "level": "B1",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "Wunschsätze",
    "subtitle": "Irreale Wünsche mit 'Wenn ... doch / nur' und Partikeln",
    "summaryDe": "Mit irrealen Wunschsätzen drückt man aus, dass man sich die Gegenwart oder Vergangenheit anders wünscht, als sie tatsächlich ist. Oft stehen dabei die Partikeln 'doch', 'nur' oder 'bloß'.",
    "summaryAr": "تُستخدم جمل التمني للتعبير عن رغبة في تغيير الواقع الحالي أو الماضي، وغالباً ما تقترن بكلمات التوكيد doch أو nur أو bloß.",
    "rule1": [
      "1. Wunschsatz mit 'Wenn' (Verb am Ende)",
      "Wenn ich doch mehr Zeit hätte! Wenn der Sommer nur schon da wäre!",
      "مع wenn يوضع الفعل في نهاية الجملة ونضيف doch أو nur."
    ],
    "rule2": [
      "2. Wunschsatz ohne 'Wenn' (Verb auf Position 1)",
      "Hätte ich doch mehr Zeit! Wäre der Sommer nur schon da!",
      "بدون wenn يوضع الفعل المصرف في المركز الأول مباشرة."
    ],
    "tableHeaders": [
      "Struktur",
      "Beispiel Gegenwart",
      "Beispiel Vergangenheit"
    ],
    "tableRows": [
      [
        "Mit 'Wenn'",
        "Wenn ich nur reicher wäre!",
        "Wenn ich doch früher losgefahren wäre!"
      ],
      [
        "Ohne 'Wenn' (Pos. 1)",
        "Wäre ich nur reicher!",
        "Wäre ich doch früher losgefahren!"
      ]
    ],
    "examples": [
      [
        "<strong>Wenn</strong> ich doch schon fließend Deutsch <strong>sprechen könnte</strong>!",
        "ليتني أستطيع التحدث بالألمانية بطلاقة الآن!",
        "mit wenn"
      ],
      [
        "<strong>Hätte</strong> ich nur meine Regenschirm <strong>mitgenommen</strong>!",
        "ليتني أخذت مظلتي معي!",
        "ohne wenn (Vergangenheit)"
      ]
    ],
    "cloze": [
      [
        "1. Wenn heute doch schon Wochenende",
        "wäre",
        "! (sein)",
        "Verb am Ende"
      ],
      [
        "2.",
        "Hätte",
        "ich nur nicht so viel Geld ausgegeben! (haben – ich)",
        "Verb Pos. 1"
      ]
    ],
    "mc": [
      "Welcher Wunschsatz ohne 'wenn' ist richtig?",
      [
        "Ich hätte doch mehr Freizeit!",
        "Hätte ich doch mehr Freizeit!",
        "Doch hätte ich mehr Freizeit!"
      ],
      1,
      "Ohne 'wenn' steht das finite Verb im Konjunktiv II auf Position 1.",
      "بدون wenn يوضع الفعل في المركز الأول."
    ]
  },
  {
    "id": "b1-konj2-bedingungssaetze",
    "level": "B1",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "irreale Bedingungssätze",
    "subtitle": "Hypothetische 'wenn'-Sätze in Gegenwart und Vergangenheit",
    "summaryDe": "Irreale Bedingungssätze beschreiben eine Bedingung, die in der Realität nicht erfüllt ist, und deren Folge. Beide Teilsätze stehen im Konjunktiv II.",
    "summaryAr": "تصف الجمل الشرطية الافتراضية شرطاً غير متحقق في الواقع ونتيجته، ويأتي الفعلان في صيغة Konjunktiv II.",
    "rule1": [
      "1. Irrealer Bedingungssatz in der Gegenwart",
      "Wenn ich ein Auto hätte, würde ich ans Meer fahren. (Ohne 'wenn': Hätte ich ein Auto, würde ich ans Meer fahren.)",
      "في الحاضر: wenn + Konj. II، وفي الجواب würde + المصدر أو wäre/hätte/könnte."
    ],
    "rule2": [
      "2. Irrealer Bedingungssatz in der Vergangenheit",
      "Bildung mit 'hätte / wäre + Partizip II': Wenn ich gestern mehr gelernt hätte, hätte ich die Prüfung bestanden.",
      "في الماضي: hätte أو wäre + اسم المفعول في كلا الجزأين."
    ],
    "tableHeaders": [
      "Zeitstufe",
      "Nebensatz (Bedingung)",
      "Hauptsatz (Folge)"
    ],
    "tableRows": [
      [
        "Gegenwart",
        "Wenn ich in Berlin wohnen würde,",
        "könnte ich dich oft besuchen."
      ],
      [
        "Vergangenheit",
        "Wenn ich früher aufgestanden wäre,",
        "hätte ich den Bus erreicht."
      ]
    ],
    "examples": [
      [
        "Wenn das Wetter besser <strong>wäre</strong>, <strong>würden</strong> wir im Park <strong>grillen</strong>.",
        "لو كان الطقس أفضل، لشوينا في الحديقة.",
        "Gegenwart"
      ],
      [
        "Wenn er mich angerufen <strong>hätte</strong>, <strong>wäre</strong> ich sofort <strong>gekommen</strong>.",
        "لو كان قد اتصل بي، لأتيت فوراً.",
        "Vergangenheit"
      ]
    ],
    "cloze": [
      [
        "1. Wenn ich viel Geld hätte,",
        "würde",
        "ich eine Weltreise machen. (werden – ich)",
        "Gegenwart"
      ],
      [
        "2. Wenn wir den Zug nicht verpasst",
        "hätten",
        ", wären wir pünktlich gewesen. (haben – wir)",
        "Vergangenheit"
      ]
    ],
    "mc": [
      "Vervollständigen Sie: 'Wenn ich gestern Zeit gehabt hätte, ______.'",
      [
        "ich wäre gekommen",
        "wäre ich gekommen",
        "bin ich gekommen"
      ],
      1,
      "Nach dem Nebensatz auf Position 1 beginnt der Hauptsatz mit dem finiten Verb ('wäre ich...').",
      "بعد الجملة الشرطية يبدأ جواب الشرط بالفعل المصرف مباشرة."
    ]
  },
  {
    "id": "b2-konj2-vergleichssaetze",
    "level": "B2",
    "category": "3. Verben • Passiv & Konjunktiv",
    "title": "irreale Vergleichssätze",
    "subtitle": "Vergleiche mit 'als ob', 'als wenn' und 'als' + Konjunktiv II",
    "summaryDe": "Mit irrealen Vergleichssätzen vergleicht man eine Situation mit einer Vorstellung, die nicht der Wirklichkeit entspricht: Er tut so, als ob er alles wüsste.",
    "summaryAr": "تُستخدم جمل المقارنة الافتراضية لتشبيه موقف بحالة غير حقيقية باستخدام als ob أو als wenn أو als مع Konjunktiv II.",
    "rule1": [
      "1. Mit 'als ob' oder 'als wenn' (Verb am Ende)",
      "Sie sieht so müde aus, als ob sie die ganze Nacht nicht geschlafen hätte.",
      "مع als ob و als wenn يوضع الفعل في نهاية الجملة في صيغة Konjunktiv II."
    ],
    "rule2": [
      "2. Mit 'als' allein (Verb direkt nach 'als' auf Position 2!)",
      "Lässt man 'ob' weg, steht das konjugierte Verb direkt nach 'als': Er spricht Deutsch, als wäre er in Deutschland aufgewachsen.",
      "عند استخدام als بمفردها يأتي الفعل المصرف بعدها مباشرة."
    ],
    "tableHeaders": [
      "Einleitung",
      "Verbposition",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "als ob",
        "Verb am Ende",
        "Er tut so, als ob er der Chef wäre."
      ],
      [
        "als wenn",
        "Verb am Ende",
        "Es sieht aus, als wenn es gleich regnen würde."
      ],
      [
        "als (ohne ob)",
        "Verb direkt nach 'als'",
        "Er tut so, als wäre er der Chef."
      ]
    ],
    "examples": [
      [
        "Du benimmst dich, <strong>als ob</strong> du nichts <strong>wüsstest</strong>.",
        "تتصرف وكأنك لا تعرف شيئاً.",
        "als ob + Verb Ende"
      ],
      [
        "Sie spricht, <strong>als hätte</strong> sie alles selbst <strong>erlebt</strong>.",
        "تتحدث وكأنها عاشت كل شيء بنفسها.",
        "als + Verb direkt"
      ]
    ],
    "cloze": [
      [
        "1. Er gibt so viel Geld aus, als ob er Millionär",
        "wäre",
        ". (sein)",
        "als ob → Verb Ende"
      ],
      [
        "2. Sie sieht aus, als",
        "hätte",
        "sie einen Geist gesehen. (haben)",
        "als → Verb direkt"
      ]
    ],
    "mc": [
      "Welche Wortstellung ist richtig?",
      [
        "Er tut so, als ob wäre er krank.",
        "Er tut so, als wäre er krank.",
        "Er tut so, als er krank wäre."
      ],
      1,
      "Nach 'als' (ohne 'ob') folgt das finite Verb im Konjunktiv II direkt auf Position 2.",
      "بعد als بدون ob يأتي الفعل المصرف مباشرة."
    ]
  },
  {
    "id": "a1-erg-nominativ",
    "level": "A1",
    "category": "4. Verbergänzungen",
    "title": "Nominativ",
    "subtitle": "Subjekt (Wer oder was?) und Prädikativ nach 'sein, werden, bleiben'",
    "summaryDe": "Jeder vollständige deutsche Satz hat ein Subjekt im Nominativ (Frage: Wer oder was?). Auch nach den Verben 'sein', 'werden' und 'bleiben' steht eine Nominativ-Ergänzung (Gleichsetzungsnominativ).",
    "summaryAr": "كل جملة ألمانية كاملة تحتوي على فاعل في حالة الرفع (Nominativ)، كما يأتي المرفوع بعد الأفعال sein و werden و bleiben.",
    "rule1": [
      "1. Das Subjekt bestimmt das Verb",
      "Das Verb richtet sich in Person und Zahl immer nach dem Subjekt im Nominativ: Der Schüler (Sg.) lernt. Die Schüler (Pl.) lernen.",
      "يتطابق الفعل دائماً مع الفاعل في الإفراد والجمع."
    ],
    "rule2": [
      "2. Verben mit zwei Nominativen: sein, werden, bleiben",
      "Mein Bruder (Nom) ist ein guter Arzt (Nom). Er bleibt mein bester Freund (Nom).",
      "الأفعال sein و werden و bleiben تأخذ اسماً مرفوعاً بعدها أيضاً."
    ],
    "tableHeaders": [
      "Verb",
      "Subjekt (Nominativ)",
      "Nominativ-Ergänzung"
    ],
    "tableRows": [
      [
        "sein",
        "Mein Vater",
        "ist ein erfahrener Ingenieur."
      ],
      [
        "werden",
        "Meine Schwester",
        "wird nächste Woche Ärztin."
      ],
      [
        "bleiben",
        "Dieses Buch",
        "bleibt mein Lieblingsbuch."
      ]
    ],
    "examples": [
      [
        "<strong>Der neue Kurs</strong> beginnt am Montag.",
        "تبدأ الدورة الجديدة يوم الاثنين.",
        "Subjekt (Was?)"
      ],
      [
        "Herr Khalid ist <strong>ein geduldiger Lehrer</strong>.",
        "الأستاذ خالد معلم صبور.",
        "sein + Nominativ"
      ]
    ],
    "cloze": [
      [
        "1. Mein Onkel ist",
        "ein",
        "bekannter Architekt. (ein – Nominativ m)",
        "sein + Nom m"
      ],
      [
        "2. Wann",
        "beginnt",
        "der Deutschunterricht? (beginnen)",
        "Subjekt Sg."
      ]
    ],
    "mc": [
      "Welches Verb verlangt eine Nominativ-Ergänzung statt eines Akkusativs?",
      [
        "kaufen",
        "bleiben",
        "suchen"
      ],
      1,
      "Nach 'sein, werden, bleiben' steht der Nominativ.",
      "بعد الأفعال sein و werden و bleiben تأتي حالة Nominativ."
    ]
  },
  {
    "id": "a1-erg-akkusativ",
    "level": "A1",
    "category": "4. Verben • Verbergänzungen",
    "title": "Akkusativ",
    "subtitle": "Direktes Objekt (Wen oder was?) bei transitiven Verben",
    "summaryDe": "Die meisten deutschen Verben verlangen eine Akkusativ-Ergänzung (z. B. haben, kaufen, lesen, essen, trinken, suchen, finden, besuchen, fragen). Nur im Maskulinum ändert sich der Artikel zu 'den / einen'.",
    "summaryAr": "تأخذ معظم الأفعال الألمانية مفعولاً به منصوباً (Akkusativ)، وتتغير فيه أداة المذكر فقط إلى den / einen.",
    "rule1": [
      "1. Frage nach dem Akkusativ: Wen oder was?",
      "Wen besuchst du? – Ich besuche meinen Freund. Was liest du? – Ich lese einen Roman.",
      "السؤال عن المنصوب يكون بـ Wen? للعاقل و Was? لغير العاقل."
    ],
    "rule2": [
      "2. Wichtige Verben mit Akkusativ",
      "haben, brauchen, kaufen, verkaufen, essen, trinken, lesen, schreiben, hören, sehen, verstehen, lieben, kennen.",
      "أهم الأفعال المتعدية: haben, kaufen, suchen, lesen, essen, trinken, verstehen."
    ],
    "tableHeaders": [
      "Verb",
      "Frage",
      "Beispielsatz (Akkusativ)"
    ],
    "tableRows": [
      [
        "kaufen",
        "Was kaufst du?",
        "Ich kaufe einen neuen Computer."
      ],
      [
        "besuchen",
        "Wen besucht er?",
        "Er besucht seinen Großvater."
      ],
      [
        "verstehen",
        "Wen/Was verstehst du?",
        "Wir verstehen den Lehrer sehr gut."
      ]
    ],
    "examples": [
      [
        "Ich brauche <strong>einen</strong> Kugelschreiber und <strong>ein</strong> Heft.",
        "أحتاج قلماً ودفتر ملاحظات.",
        "Akk m + n"
      ],
      [
        "Kennst du <strong>den</strong> neuen Kollegen schon?",
        "هل تعرف الزميل الجديد بالفعل؟",
        "kennen + Akk m"
      ]
    ],
    "cloze": [
      [
        "1. Wir essen heute Abend",
        "einen",
        "frischen Salat. (der Salat)",
        "Akkusativ m"
      ],
      [
        "2. Ich suche",
        "meinen",
        "Schlüssel seit zehn Minuten. (mein Schlüssel)",
        "Akkusativ m"
      ]
    ],
    "mc": [
      "Welches Verb steht mit dem Akkusativ?",
      [
        "helfen",
        "brauchen",
        "danken"
      ],
      1,
      "'brauchen' verlangt den Akkusativ (Ich brauche einen Stift), 'helfen' und 'danken' den Dativ.",
      "الفعل brauchen يتطلب حالة Akkusativ."
    ]
  },
  {
    "id": "a2-erg-dativ",
    "level": "A2",
    "category": "4. Verbergänzungen",
    "title": "Dativ",
    "subtitle": "Verben mit Dativ-Ergänzung (Wem?): helfen, danken, gefallen, gehören, schmecken...",
    "summaryDe": "Eine wichtige Gruppe von Verben verlangt eine Dativ-Ergänzung (meist eine Person – Frage: Wem?). Die Artikel im Dativ lauten: dem (m), der (f), dem (n), den + -n (Plural).",
    "summaryAr": "تتطلب مجموعة مهمة من الأفعال مفعولاً في حالة Dativ (للسؤال بـ Wem?) مثل helfen و danken و gefallen و gehören.",
    "rule1": [
      "1. Die wichtigsten Dativ-Verben",
      "helfen, danken, gefallen, gehören, schmecken, passen, stehen, gratulieren, antworten, glauben, vertrauen, fehlen, passieren, wehtun.",
      "أهم أفعال Dativ: يساعد، يشكر، يعجب، يخص، يستطيب، يناسب، يهنئ، يجيب."
    ],
    "rule2": [
      "2. Artikel und Endungen im Dativ",
      "Maskulin: dem/einem, Feminin: der/einer, Neutrum: dem/einem, Plural: den/meinen + Nomen bekommt '-n' (den Kindern, den Freunden).",
      "في حالة Dativ الجمع نضيف -n إلى نهاية الاسم أيضاً (den Kindern)."
    ],
    "tableHeaders": [
      "Verb",
      "Beispielsatz (Dativ)",
      "Arabisch"
    ],
    "tableRows": [
      [
        "helfen",
        "Kann ich dem Mann / der Frau helfen?",
        "يساعد"
      ],
      [
        "gefallen",
        "Die Stadt gefällt meinen Eltern sehr gut.",
        "يعجب"
      ],
      [
        "gehören",
        "Das Handy gehört dem Schüler.",
        "يخص / ينتمي لـ"
      ],
      [
        "schmecken",
        "Das Essen schmeckt den Kindern.",
        "يعجب مذاقه"
      ]
    ],
    "examples": [
      [
        "Ich danke <strong>dir</strong> und <strong>deiner</strong> Familie herzlich!",
        "أشكرك وأشكر عائلتك من القلب!",
        "danken + Dativ"
      ],
      [
        "Mein Rücken tut <strong>mir</strong> heute weh.",
        "ظهري يؤلمني اليوم.",
        "wehtun + Dativ"
      ]
    ],
    "cloze": [
      [
        "1. Wir gratulieren",
        "unserem",
        "Lehrer zum Geburtstag. (unser Lehrer)",
        "Dativ m"
      ],
      [
        "2. Gefällt",
        "dir",
        "deine neue Wohnung? (du – Dativ)",
        "du → dir"
      ]
    ],
    "mc": [
      "Welche Ergänzung ist richtig? 'Der Schüler antwortet ______.'",
      [
        "den Lehrer",
        "dem Lehrer",
        "der Lehrer"
      ],
      1,
      "'antworten' verlangt eine Dativ-Ergänzung: dem Lehrer.",
      "الفعل antworten يأخذ حالة Dativ أي dem Lehrer."
    ]
  },
  {
    "id": "a2-erg-dativ-akkusativ",
    "level": "A2",
    "category": "4. Verbergänzungen",
    "title": "Dativ und Akkusativ",
    "subtitle": "Verben mit zwei Objekten (Person = Dativ, Sache = Akkusativ): geben, schenken, erklären...",
    "summaryDe": "Viele Verben des Gebens und Mitteilens haben zwei Objekte: einen Empfänger (Person im Dativ – Wem?) und einen Gegenstand (Sache im Akkusativ – Was?).",
    "summaryAr": "تأخذ أفعال الإعطاء والشرح مفعولين: الشخص المستلم في حالة Dativ، والشيء المعطى في حالة Akkusativ.",
    "rule1": [
      "1. Person = Dativ, Sache = Akkusativ",
      "Ich gebe dem Schüler (Dativ) das Buch (Akkusativ). Der Lehrer erklärt den Schülern (Dativ) die Regel (Akkusativ).",
      "الشخص في حالة Dativ والشيء في حالة Akkusativ."
    ],
    "rule2": [
      "2. Reihenfolge bei Nomen vs. Pronomen",
      "Zwei Nomen: Dativ vor Akkusativ (Ich schenke meiner Mutter Blumen). Ein Pronomen + Nomen: Pronomen zuerst! Zwei Pronomen: Akkusativ vor Dativ (Ich gebe es ihm).",
      "عند وجود اسمين يتقدم Dativ، وعند وجود ضميرين يتقدم ضمير Akkusativ على Dativ."
    ],
    "tableHeaders": [
      "Verb",
      "Subjekt",
      "Dativ (Person)",
      "Akkusativ (Sache)"
    ],
    "tableRows": [
      [
        "schenken",
        "Ich",
        "meinem Freund",
        "einen Kugelschreiber."
      ],
      [
        "schicken",
        "Sie",
        "ihrer Chefin",
        "eine E-Mail."
      ],
      [
        "kaufen",
        "Der Vater",
        "seinem Sohn",
        "ein Fahrrad."
      ],
      [
        "zeigen",
        "Wir",
        "den Gästen",
        "die Altstadt."
      ]
    ],
    "examples": [
      [
        "Kannst du <strong>mir</strong> (Dat) bitte <strong>den Schlüssel</strong> (Akk) geben?",
        "هل يمكنك إعطائي المفتاح من فضلك؟",
        "Dat + Akk"
      ],
      [
        "Ich habe das Buch gekauft und schenke <strong>es ihm</strong>.",
        "اشتريت الكتاب وسأهديه إياه.",
        "Pronomen: Akk vor Dat"
      ]
    ],
    "cloze": [
      [
        "1. Der Kellner bringt",
        "dem",
        "Gast die Speisekarte. (der Gast – Dativ)",
        "Person = Dativ"
      ],
      [
        "2. Ich empfehle",
        "dir",
        "diesen guten Deutschkurs. (du – Dativ)",
        "du → dir"
      ]
    ],
    "mc": [
      "Welche Satzstellung mit zwei Pronomen ist richtig?",
      [
        "Ich gebe ihm es.",
        "Ich gebe es ihm.",
        "Ich es ihm gebe."
      ],
      1,
      "Bei zwei Personalpronomen steht der Akkusativ ('es') vor dem Dativ ('ihm').",
      "عند اجتماع ضميرين يتقدم ضمير النصب es على ضمير الجر ihm."
    ]
  },
  {
    "id": "a2-erg-situativ",
    "level": "A2",
    "category": "4. Verbergänzungen",
    "title": "Situativ",
    "subtitle": "Ortsangabe als notwendige Ergänzung (Wo?) bei 'wohnen, liegen, stehen, sitzen, sich befinden'",
    "summaryDe": "Einige Verben brauchen eine Ortsangabe (Wo?), damit der Satz vollständig und sinnvoll ist (Situativ-Ergänzung): Ich wohne in Köln. Das Buch liegt auf dem Tisch.",
    "summaryAr": "تحتاج بعض الأفعال إلى مكمل مكاني (Wo?) ليكتمل معنى الجملة مثل wohnen و liegen و stehen و sich befinden.",
    "rule1": [
      "1. Typische Verben mit Situativ-Ergänzung",
      "wohnen, leben, liegen, stehen, sitzen, hängen, bleiben, stattfinden, sich befinden.",
      "أهم الأفعال التي تتطلب مكملاً مكانياً: يسكن، يقع، يقف، يجلس، يُعقد."
    ],
    "rule2": [
      "2. Kasus nach lokalen Präpositionen (Wo?)",
      "Auf die Frage 'Wo?' folgt bei Wechselpräpositionen (in, an, auf, neben...) und bei 'bei' immer der Dativ.",
      "بعد السؤال Wo? يأتي الاسم دائماً في حالة Dativ."
    ],
    "tableHeaders": [
      "Verb",
      "Frage",
      "Situativ-Ergänzung (Wo?)"
    ],
    "tableRows": [
      [
        "wohnen",
        "Wo wohnst du?",
        "Ich wohne in der Bahnhofstraße."
      ],
      [
        "sich befinden",
        "Wo befindet sich das Hotel?",
        "Das Hotel befindet sich am Marktplatz."
      ],
      [
        "stattfinden",
        "Wo findet der Kurs statt?",
        "Der Kurs findet im Raum 204 statt."
      ]
    ],
    "examples": [
      [
        "Meine Familie <strong>lebt in</strong> Marokko.",
        "تعيش عائلتي في المغرب.",
        "Wo? → in + Dat"
      ],
      [
        "Die Universität <strong>liegt am</strong> Rhein.",
        "تقع الجامعة على نهر الراين.",
        "an + dem = am"
      ]
    ],
    "cloze": [
      [
        "1. Der Deutschkurs findet",
        "im",
        "zweiten Stock statt. (in + dem)",
        "Wo? → im"
      ],
      [
        "2. Wo",
        "befindet",
        "sich bitte der Ausgang? (sich befinden)",
        "Situativverb"
      ]
    ],
    "mc": [
      "Welche Frage passt zur Situativ-Ergänzung?",
      [
        "Wohin?",
        "Wo?",
        "Woher?"
      ],
      1,
      "Die Situativ-Ergänzung beschreibt einen festen Ort und antwortet auf 'Wo?'.",
      "المكمل المكاني الثابت يجيب عن السؤال Wo?."
    ]
  },
  {
    "id": "a2-erg-akkusativ-direktiv",
    "level": "A2",
    "category": "4. Verbergänzungen",
    "title": "Akkusativ und Direktiv",
    "subtitle": "Verben mit Objekt + Richtungsangabe (Wohin?): legen, stellen, setzen, hängen, bringen, schicken",
    "summaryDe": "Verben wie 'legen, stellen, setzen, hängen, stecken, bringen, schicken' verlangen sowohl ein Akkusativobjekt (Was?) als auch eine Richtungsangabe (Wohin?).",
    "summaryAr": "تتطلب أفعال مثل legen و stellen و setzen و bringen مفعولاً به منصوباً (Was?) ومكملاً اتجاهياً (Wohin?) معاً.",
    "rule1": [
      "1. Doppelte Ergänzung: Was (Akk) + Wohin (Direktiv)?",
      "Ich stelle die Flasche (Akk) auf den Tisch (Direktiv). Sie steckt den Schlüssel (Akk) in die Tasche (Direktiv).",
      "مفعول به منصوب + اتجاه الحركة."
    ],
    "rule2": [
      "2. Unterschied zwischen Position und Aktion",
      "legen (hinlegen) vs. liegen; stellen (hinstellen) vs. stehen; setzen (hinsetzen) vs. sitzen.",
      "الفرق بين الفعل الدال على الوضع (legen, stellen, setzen) والفعل الدال على الثبات (liegen, stehen, sitzen)."
    ],
    "tableHeaders": [
      "Verb",
      "Akkusativobjekt (Was?)",
      "Direktiv-Ergänzung (Wohin?)"
    ],
    "tableRows": [
      [
        "stellen",
        "den Stuhl",
        "ans Fenster."
      ],
      [
        "legen",
        "die Zeitung",
        "auf das Sofa."
      ],
      [
        "hängen",
        "den Mantel",
        "in den Schrank."
      ],
      [
        "schicken",
        "das Paket",
        "nach Deutschland."
      ]
    ],
    "examples": [
      [
        "Bitte <strong>leg</strong> deinen Ausweis <strong>auf den Tisch</strong>!",
        "ضع بطاقتك الشخصية على الطاولة من فضلك!",
        "Akk + Wohin"
      ],
      [
        "Er <strong>bringt</strong> seinen Freund <strong>zum Bahnhof</strong>.",
        "يوصل صديقه إلى محطة القطار.",
        "Akk + zu + Dat"
      ]
    ],
    "cloze": [
      [
        "1. Ich hänge meine Jacke in",
        "den",
        "Kleiderschrank. (der Schrank – Wohin?)",
        "Akk + Wohin"
      ],
      [
        "2. Bitte",
        "stell",
        "die Schuhe vor die Tür! (stellen – du)",
        "Imperativ"
      ]
    ],
    "mc": [
      "Welcher Satz enthält Akkusativ + Direktiv?",
      [
        "Das Bild hängt an der Wand.",
        "Ich hänge das Bild an die Wand.",
        "Ich sehe das Bild."
      ],
      1,
      "'das Bild' (Akkusativ) + 'an die Wand' (Direktiv).",
      "الجملة تحتوي على مفعول به منصوب واتجاه حركة."
    ]
  },
  {
    "id": "a2-erg-direktiv",
    "level": "A2",
    "category": "4. Verbergänzungen",
    "title": "Direktiv",
    "subtitle": "Richtungsangabe (Wohin? / Woher?) bei Bewegungsverben: gehen, fahren, fliegen, kommen",
    "summaryDe": "Bewegungsverben wie 'gehen, fahren, fliegen, reisen, kommen, laufen' verlangen eine Direktiv-Ergänzung (Richtung: Wohin? oder Herkunft: Woher?).",
    "summaryAr": "تتطلب أفعال الحركة مثل gehen و fahren و fliegen و kommen مكملاً اتجاهياً يجيب عن Wohin? أو Woher?.",
    "rule1": [
      "1. Wohin? (Ziel der Bewegung)",
      "Nach Städten/Ländern ohne Artikel: nach Berlin, nach Marokko. Nach Ländern mit Artikel: in die Schweiz, in die Türkei. Nach Orten/Räumen: ins Kino, zum Arzt, ans Meer.",
      "للمدن والدول بدون أداة نستخدم nach، وللدول بأداة نستخدم in + Akk، وللأشخاص نستخدم zu."
    ],
    "rule2": [
      "2. Woher? (Ausgangspunkt / Herkunft)",
      "aus Marokko, aus der Türkei, vom Arzt, aus dem Supermarkt.",
      "للسؤال عن المصدر Woher? نستخدم aus أو von + Dativ."
    ],
    "tableHeaders": [
      "Frage",
      "Präposition",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Wohin? (Stadt/Land)",
        "nach",
        "Wir fliegen im August nach Frankfurt."
      ],
      [
        "Wohin? (Raum/Gebäude)",
        "in + Akk",
        "Die Schüler gehen in das Klassenzimmer."
      ],
      [
        "Wohin? (Person/Institution)",
        "zu + Dat",
        "Ich gehe heute Nachmittag zum Zahnarzt."
      ],
      [
        "Woher? (Herkunft)",
        "aus / von + Dat",
        "Er kommt gerade aus der Bibliothek."
      ]
    ],
    "examples": [
      [
        "Morgen <strong>fahre</strong> ich mit dem Zug <strong>nach Köln</strong>.",
        "غداً أسافر بالقطار إلى كولن.",
        "Wohin? → nach"
      ],
      [
        "Mein Kollege <strong>kommt aus</strong> Syrien.",
        "زميلي قادم من سوريا.",
        "Woher? → aus"
      ]
    ],
    "cloze": [
      [
        "1. Im Sommer reisen wir",
        "nach",
        "Spanien. (nach / in / zu)",
        "Land ohne Artikel"
      ],
      [
        "2. Ich muss heute dringend",
        "zum",
        "Arzt gehen. (zu + dem)",
        "Person → zum"
      ]
    ],
    "mc": [
      "Welche Präposition steht bei '______ Schweiz fahren'?",
      [
        "nach",
        "in die",
        "zu"
      ],
      1,
      "Bei Ländern mit Artikel ('die Schweiz') benutzt man 'in + Akkusativ': in die Schweiz.",
      "مع الدول التي لها أداة مثل die Schweiz نستخدم in + Akkusativ."
    ]
  },
  {
    "id": "b1-erg-praepositional",
    "level": "B1",
    "category": "4. Verbergänzungen",
    "title": "Präpositional",
    "subtitle": "Verben mit fester Präposition + Kasus + Fragewörter (Woran? / An wen?)",
    "summaryDe": "Viele Verben sind fest mit einer bestimmten Präposition und einem festen Kasus verbunden (z. B. warten auf + Akk, teilnehmen an + Dat). Man muss Verb + Präposition + Kasus zusammen lernen.",
    "summaryAr": "ترتبط أفعال كثيرة بحرف جر ثابت وحالة إعرابية محددة (مثل warten auf + Akk و teilnehmen an + Dat) ويجب حفظها معاً.",
    "rule1": [
      "1. Fragewörter: Sachen vs. Personen",
      "Sache: wo(r) + Präposition (Worauf wartest du? – Auf den Bus). Person: Präposition + wen/wem (Auf wen wartest du? – Auf meinen Freund).",
      "لغير العاقل نستخدم wo(r) + حرف الجر، وللعاقل نستخدم حرف الجر + wen أو wem."
    ],
    "rule2": [
      "2. Pronominaladverbien (darauf, daran, darüber...)",
      "Statt das Nomen zu wiederholen, sagt man bei Sachen: Ich warte darauf. Ich freue mich darüber.",
      "لغير العاقل نستخدم da(r) + حرف الجر للإشارة إلى الشيء السابق."
    ],
    "tableHeaders": [
      "Verb + Präposition",
      "Kasus",
      "Frage (Sache / Person)",
      "Pronominaladverb"
    ],
    "tableRows": [
      [
        "warten auf",
        "Akkusativ",
        "Worauf? / Auf wen?",
        "darauf"
      ],
      [
        "sich interessieren für",
        "Akkusativ",
        "Wofür? / Für wen?",
        "dafür"
      ],
      [
        "teilnehmen an",
        "Dativ",
        "Woran? / An wem?",
        "daran"
      ],
      [
        "träumen von",
        "Dativ",
        "Wovon? / Von wem?",
        "davon"
      ]
    ],
    "examples": [
      [
        "<strong>Woran</strong> denkst du gerade? – Ich denke <strong>an meine Prüfung</strong>.",
        "فيمَ تفكر الآن؟ – أفكر في امتحاني.",
        "denken an + Akk"
      ],
      [
        "<strong>Mit wem</strong> hast du telefoniert? – <strong>Mit meinem Lehrer</strong>.",
        "مع من تحدثت هاتفياً؟ – مع معلمي.",
        "Person → Mit wem"
      ]
    ],
    "cloze": [
      [
        "1. Wir freuen uns sehr",
        "auf",
        "die Sommerferien. (Zukunft)",
        "sich freuen auf"
      ],
      [
        "2.",
        "Wofür",
        "interessiert sich dein Bruder? (Sache – für)",
        "wo + für"
      ]
    ],
    "mc": [
      "Wie fragt man nach einer Person bei 'warten auf + Akkusativ'?",
      [
        "Worauf wartest du?",
        "Auf wen wartest du?",
        "Auf wem wartest du?"
      ],
      1,
      "Bei Personen benutzt man Präposition + wen (Akkusativ): Auf wen wartest du?",
      "للسؤال عن شخص نستخدم حرف الجر + wen."
    ]
  },
  {
    "id": "b1-dass-nominativ",
    "level": "B1",
    "category": "5. Ergänzungssätze",
    "title": "dass-Sätze im Nominativ",
    "subtitle": "Der Nebensatz ersetzt das Subjekt (Es ist wichtig, dass... / Dass..., freut mich)",
    "summaryDe": "Ein 'dass'-Satz kann die Rolle des Subjekts (Nominativ) im Hauptsatz übernehmen. Steht der 'dass'-Satz hinten, steht im Hauptsatz oft das Platzhalter-Pronomen 'es'.",
    "summaryAr": "يمكن لجملة dass أن تقوم بدور الفاعل المرفوع في الجملة، وعندما تأتي في النهاية يوضع الضمير es في بداية الجملة الرئيسية.",
    "rule1": [
      "1. Mit Platzhalter 'es' am Anfang",
      "Es ist sehr wichtig, dass Sie jeden Tag Deutsch sprechen. Es freut mich, dass es dir gut geht.",
      "مع وجود es في بداية الجملة: Es ist wichtig, dass..."
    ],
    "rule2": [
      "2. 'dass'-Satz auf Position 1 (ohne 'es'!)",
      "Steht der 'dass'-Satz auf Position 1, entfällt 'es' und das Verb des Hauptsatzes folgt direkt nach dem Komma: Dass du pünktlich kommst, freut mich.",
      "إذا بدأت الجملة بـ dass يُحذف الضمير es ويأتي الفعل المصرف بعد الفاصلة مباشرة."
    ],
    "tableHeaders": [
      "Stellung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Hauptsatz mit 'es' + dass-Satz",
        "Es ist schade, dass du heute nicht mitkommen kannst."
      ],
      [
        "dass-Satz auf Position 1",
        "Dass du heute nicht mitkommen kannst, ist schade."
      ]
    ],
    "examples": [
      [
        "<strong>Es</strong> ist bekannt, <strong>dass</strong> Lesen den Wortschatz erweitert.",
        "من المعروف أن القراءة توسّع المفردات.",
        "Nominativ mit es"
      ],
      [
        "<strong>Dass</strong> alle Schüler bestanden haben, <strong>freut</strong> den Lehrer.",
        "أن جميع الطلاب قد نجحوا يسعد المعلم.",
        "Pos. 1 ohne es"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Es",
        "ist gut, dass wir heute viel Zeit haben. (Platzhalter)",
        "Platzhalter Nominativ"
      ],
      [
        "2. Dass du mir hilfst,",
        "finde",
        "ich sehr nett. (finden – ich)",
        "Verb nach Komma"
      ]
    ],
    "mc": [
      "Welcher Satz ist richtig?",
      [
        "Dass du kommst, es freut mich.",
        "Dass du kommst, freut mich.",
        "Dass du kommst, mich freut."
      ],
      1,
      "Steht der Subjektsatz auf Position 1, fällt 'es' weg und das finite Verb ('freut') folgt sofort.",
      "عندما تتصدر جملة الفاعل الجملة يُحذف es ويأتي الفعل مباشرة."
    ]
  },
  {
    "id": "b1-dass-akkusativ",
    "level": "B1",
    "category": "5. Ergänzungssätze",
    "title": "dass-Sätze im Akkusativ",
    "subtitle": "Nach Verben des Denkens, Sagens und Fühlens (wissen, glauben, hoffen, sagen, merken...)",
    "summaryDe": "Nach Verben wie 'wissen, denken, glauben, meinen, hoffen, sagen, erzählen, hören, sehen' steht der Inhalt der Aussage als 'dass'-Satz (Akkusativ-Ergänzung) mit dem Verb am Ende.",
    "summaryAr": "بعد أفعال القول والتفكير والأمل مثل wissen و glauben و sagen و hoffen تأتي جملة dass في موقع المفعول به المنصوب.",
    "rule1": [
      "1. Typische Verben mit 'dass'-Objektsatz",
      "sagen, erklären, behaupten, wissen, denken, glauben, hoffen, vermuten, feststellen, merken.",
      "أفعال شائعة تأخذ جملة dass: يقول، يشرح، يعرف، يظن، يأمل، يلاحظ."
    ],
    "rule2": [
      "2. Verb am Ende & Kommapflicht",
      "Vor 'dass' steht immer ein Komma, und das konjugierte Verb steht am Satzende: Ich hoffe, dass wir uns bald wiedersehen.",
      "تُوضع فاصلة دائماً قبل dass ويوضع الفعل المصرف في نهاية الجملة."
    ],
    "tableHeaders": [
      "Hauptsatz (Verb)",
      "Nebensatz (dass + Verb am Ende)"
    ],
    "tableRows": [
      [
        "Ich weiß,",
        "dass die Prüfung am Freitag stattfindet."
      ],
      [
        "Er hat gesagt,",
        "dass er heute Abend länger arbeiten muss."
      ],
      [
        "Wir hoffen,",
        "dass das Wetter am Wochenende schön wird."
      ]
    ],
    "examples": [
      [
        "Hast du gehört, <strong>dass</strong> unsere Lehrerin morgen <strong>kommt</strong>?",
        "هل سمعت أن معلمتنا ستأتي غداً؟",
        "hören + dass"
      ],
      [
        "Ich glaube, <strong>dass</strong> dieser Weg schneller <strong>ist</strong>.",
        "أعتقد أن هذا الطريق أسرع.",
        "glauben + dass"
      ]
    ],
    "cloze": [
      [
        "1. Sara sagt,",
        "dass",
        "sie seit sechs Monaten in Köln wohnt. (dass / ob)",
        "Aussage → dass"
      ],
      [
        "2. Ich hoffe, dass du die Nachricht",
        "bekommen hast",
        ". (bekommen + haben)",
        "Perfekt am Ende"
      ]
    ],
    "mc": [
      "Wann benutzt man 'dass' (mit Doppel-s)?",
      [
        "Als Artikel vor einem Nomen (dass Buch)",
        "Als Konjunktion nach einem Komma (Ich weiß, dass...)",
        "Als Relativpronomen"
      ],
      1,
      "'dass' mit Doppel-s ist immer eine Subjunktion, die einen Nebensatz einleitet.",
      "تُكتب dass بحرفي s عندما تكون أداة ربط بعد فاصلة."
    ]
  },
  {
    "id": "b1-dass-praepositional",
    "level": "B1",
    "category": "5. Ergänzungssätze",
    "title": "dass-Sätze als Präpositional-Ergänzung",
    "subtitle": "Verben mit Präposition + Pronominaladverb (darauf, darüber, daran) + dass-Satz",
    "summaryDe": "Verlangt ein Verb eine Präposition (z. B. sich freuen auf, warten auf, sich ärgern über, daran denken), steht im Hauptsatz oft das Pronominaladverb 'da(r)- + Präposition' als Ankündigung für den 'dass'-Satz.",
    "summaryAr": "عندما يتطلب الفعل حرف جر، يظهر في الجملة الرئيسية غالباً الظرف الضميري da(r)+حرف الجر تمهيداً لجملة dass.",
    "rule1": [
      "1. Ankündigung mit 'darauf / darüber / daran / davon'",
      "Ich freue mich darauf, dass wir uns bald treffen. Er ärgert sich darüber, dass der Zug Verspätung hat.",
      "التمهيد بـ darauf / darüber قبل جملة dass."
    ],
    "rule2": [
      "2. Wann ist das Pronominaladverb obligatorisch?",
      "Bei Verben wie 'achten auf, bestehen auf, sich verlassen auf, sich bedanken für' steht 'darauf / dafür' fast immer im Hauptsatz.",
      "مع أفعال مثل achten auf و sich verlassen auf يكون وجود darauf ضرورياً."
    ],
    "tableHeaders": [
      "Verb + Präposition",
      "Hauptsatz mit Pronominaladverb",
      "dass-Satz"
    ],
    "tableRows": [
      [
        "sich freuen über",
        "Wir freuen uns darüber,",
        "dass du die Prüfung bestanden hast."
      ],
      [
        "warten auf",
        "Ich warte darauf,",
        "dass der Brief endlich ankommt."
      ],
      [
        "sich bedanken für",
        "Er bedankt sich dafür,",
        "dass wir ihm geholfen haben."
      ]
    ],
    "examples": [
      [
        "Bitte achte <strong>darauf</strong>, <strong>dass</strong> alle Fenster geschlossen sind.",
        "يرجى الانتباه إلى أن جميع النوافذ مغلقة.",
        "achten auf → darauf"
      ],
      [
        "Ich verlasse mich <strong>darauf</strong>, <strong>dass</strong> du pünktlich bist.",
        "أعتمد على أنك ستكون منضبطاً في الموعد.",
        "sich verlassen auf"
      ]
    ],
    "cloze": [
      [
        "1. Ich freue mich",
        "darauf",
        ", dass wir im Sommer nach Marokko fliegen. (auf)",
        "da + r + auf"
      ],
      [
        "2. Sie ärgert sich",
        "darüber",
        ", dass es schon wieder regnet. (über)",
        "da + r + über"
      ]
    ],
    "mc": [
      "Welches Pronominaladverb passt zu 'sich interessieren für'?",
      [
        "daran",
        "dafür",
        "darauf"
      ],
      1,
      "'für' + 'da-' ergibt 'dafür': Ich interessiere mich dafür, dass...",
      "يتكون الظرف الضميري من da + für ليصبح dafür."
    ]
  },
  {
    "id": "b1-infinitivsaetze",
    "level": "B1",
    "category": "5. Ergänzungssätze",
    "title": "Infinitivsätze",
    "subtitle": "Nebensätze ohne eigenes Subjekt mit 'zu + Infinitiv'",
    "summaryDe": "Haben Hauptsatz und Nebensatz dasselbe Subjekt, kann man statt eines 'dass'-Satzes oft einen eleganten Infinitivsatz mit 'zu + Infinitiv' bilden (z. B. nach versuchen, hoffen, vorhaben, vergessen, anfangen, Es ist wichtig...).",
    "summaryAr": "إذا كان الفاعل واحداً في الجملتين، يمكن استبدال جملة dass بجملة مصدرية باستخدام zu + المصدر.",
    "rule1": [
      "1. Stellung von 'zu' bei einfachen und trennbaren Verben",
      "Einfaches Verb: 'zu' steht direkt vor dem Infinitiv (zu lernen, zu kommen). Trennbares Verb: 'zu' steht ZWISCHEN Präfix und Stamm (einzukaufen, aufzustehen, anzurufen!).",
      "يوضع حرف zu قبل الفعل البسيط مباشرة، أما في الفعل المنفصل فيدخل بين البادئة والفعل (einzukaufen)."
    ],
    "rule2": [
      "2. Infinitiv mit Modalverb oder Perfekt",
      "Mit Modalverb: ..., alles verstehen zu können. Vergangenheit: ..., den Brief abgeschickt zu haben.",
      "في الماضي التام يأتي اسم المفعول ثم zu haben أو zu sein."
    ],
    "tableHeaders": [
      "Hauptsatz",
      "Infinitivsatz (zu + Infinitiv)"
    ],
    "tableRows": [
      [
        "Ich habe heute keine Zeit,",
        "im Supermarkt einzukaufen. (!)"
      ],
      [
        "Es ist sehr wichtig,",
        "jeden Tag neue Wörter zu lernen."
      ],
      [
        "Er hat vergessen,",
        "seine Mutter anzurufen. (!)"
      ]
    ],
    "examples": [
      [
        "Wir haben vor, im nächsten Jahr eine Reise <strong>zu machen</strong>.",
        "ننوي القيام برحلة في العام القادم.",
        "vorhaben + zu"
      ],
      [
        "Vergiss nicht, die Tür <strong>abzuschließen</strong>!",
        "لا تنسَ أن تقفل الباب!",
        "trennbar: ab-zu-schließen"
      ]
    ],
    "cloze": [
      [
        "1. Ich versuche, jeden Morgen um 6:30 Uhr",
        "aufzustehen",
        ". (aufstehen)",
        "trennbar + zu"
      ],
      [
        "2. Es macht mir Spaß, Deutsch",
        "zu lernen",
        ". (lernen)",
        "einfach + zu"
      ]
    ],
    "mc": [
      "Wie lautet die richtige Form von 'einkaufen' im Infinitivsatz?",
      [
        "zu einkaufen",
        "einzukaufen",
        "einkaufenzu"
      ],
      1,
      "Bei trennbaren Verben steht 'zu' zwischen Präfix und Verbstamm: einzukaufen.",
      "في الأفعال المنفصلة يوضع zu بين البادئة والفعل: einzukaufen."
    ]
  },
  {
    "id": "b1-indirekte-fragen",
    "level": "B1",
    "category": "5. Ergänzungssätze",
    "title": "Indirekte Fragesätze",
    "subtitle": "Höfliche Fragen einleiten mit 'ob' (Ja/Nein-Fragen) oder W-Fragewörtern",
    "summaryDe": "Indirekte Fragesätze sind Nebensätze mit dem Verb am Ende. Bei W-Fragen bleibt das Fragewort (wann, wo, warum, wie...) erhalten; bei Ja/Nein-Fragen benutzt man die Subjunktion 'ob'.",
    "summaryAr": "الأسئلة غير المباشرة هي جمل جانبية يوضع فيها الفعل في النهاية؛ نستخدم أداة الاستفهام نفسها (wann, wo...) أو ob للأسئلة التي تبدأ بفعل.",
    "rule1": [
      "1. Indirekte W-Frage (Fragewort + Verb am Ende)",
      "Direkt: Wann fährt der Zug ab? → Indirekt: Können Sie mir sagen, wann der Zug abfährt?",
      "السؤال بأداة استفهام يحتفظ بالأداة وينقل الفعل إلى النهاية."
    ],
    "rule2": [
      "2. Indirekte Ja/Nein-Frage (mit 'ob')",
      "Direkt: Kommt Sara heute? → Indirekt: Ich weiß nicht, ob Sara heute kommt.",
      "السؤال بدون أداة استفهام يُربط بـ ob ويوضع الفعل في النهاية."
    ],
    "tableHeaders": [
      "Fragetyp",
      "Direkte Frage",
      "Indirekte Frage (Verb am Ende)"
    ],
    "tableRows": [
      [
        "W-Frage",
        "Wo liegt der Bahnhof?",
        "Entschuldigung, wissen Sie, wo der Bahnhof liegt?"
      ],
      [
        "W-Frage",
        "Wie viel kostet das Ticket?",
        "Ich möchte wissen, wie viel das Ticket kostet."
      ],
      [
        "Ja/Nein-Frage",
        "Hat das Museum geöffnet?",
        "Können Sie mir sagen, ob das Museum geöffnet hat?"
      ]
    ],
    "examples": [
      [
        "Ich habe keine Ahnung, <strong>ob</strong> der Kurs morgen <strong>stattfindet</strong>.",
        "ليس لدي أي فكرة عما إذا كانت الدورة ستُعقد غداً.",
        "Ja/Nein → ob"
      ],
      [
        "Darf ich fragen, <strong>woher</strong> Sie <strong>kommen</strong>?",
        "هل لي أن أسأل من أين حضرتك؟",
        "W-Frage → woher"
      ]
    ],
    "cloze": [
      [
        "1. Wissen Sie vielleicht,",
        "ob",
        "hier in der Nähe eine Apotheke ist? (Ja/Nein)",
        "Ja/Nein-Frage → ob"
      ],
      [
        "2. Können Sie mir sagen, wann der Bus",
        "abfährt",
        "? (abfahren)",
        "trennbar im NS"
      ]
    ],
    "mc": [
      "Welches Wort leitet eine indirekte Ja/Nein-Frage ein?",
      [
        "dass",
        "ob",
        "weil"
      ],
      1,
      "Indirekte Ja/Nein-Fragen werden immer mit 'ob' eingeleitet.",
      "الأسئلة غير المباشرة التي إجابتها بنعم أو لا تُربط بـ ob."
    ]
  },
  {
    "id": "b1-infinitivkonstruktionen",
    "level": "B1",
    "category": "5. Ergänzungssätze",
    "title": "Infinitivkonstruktionen",
    "subtitle": "um ... zu (Zweck), ohne ... zu (Fehlen), anstatt / statt ... zu (Alternative)",
    "summaryDe": "Die Infinitivkonstruktionen 'um ... zu' (Finalsatz), 'ohne ... zu' (Modalsatz) und 'anstatt ... zu' (Substitutivsatz) verbinden zwei Handlungen desselben Subjekts ohne Konjugation im Nebensatz.",
    "summaryAr": "تُستخدم التراكيب المصدرية um ... zu (للغاية) و ohne ... zu (بدون أن) و anstatt ... zu (بدلاً من أن) عندما يكون الفاعل واحداً.",
    "rule1": [
      "1. 'um ... zu' (Absicht / Ziel – Frage: Wozu?)",
      "Ich lerne Deutsch, um in Deutschland zu studieren. (Nur bei gleichem Subjekt! Bei verschiedenen Subjekten benutzt man 'damit').",
      "تُستخدم um ... zu لبيان الهدف والغاية عندما يكون الفاعل واحداً."
    ],
    "rule2": [
      "2. 'ohne ... zu' und 'anstatt / statt ... zu'",
      "ohne ... zu: Er ging weg, ohne sich zu verabschieden. anstatt ... zu: Anstatt zu lernen, spielte er Videospiele.",
      "ohne ... zu تعني بدون أن، و anstatt ... zu تعني بدلاً من أن."
    ],
    "tableHeaders": [
      "Konstruktion",
      "Bedeutung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "um ... zu + Infinitiv",
        "Zweck / Ziel (Wozu?)",
        "Sie spart Geld, um ein Auto zu kaufen."
      ],
      [
        "ohne ... zu + Infinitiv",
        "etwas passiert nicht",
        "Er unterschrieb, ohne den Vertrag zu lesen."
      ],
      [
        "(an)statt ... zu + Infinitiv",
        "Alternative statt Erwartung",
        "Statt fernzusehen, liest sie ein Buch."
      ]
    ],
    "examples": [
      [
        "Wir besuchen einen Deutschkurs, <strong>um</strong> die B1-Prüfung <strong>zu bestehen</strong>.",
        "نحضر دورة ألمانية لكي ننجح في امتحان B1.",
        "Zweck → um ... zu"
      ],
      [
        "Man kann keine Sprache lernen, <strong>ohne</strong> regelmäßig <strong>zu üben</strong>.",
        "لا يمكن تعلم أي لغة دون التدرب بانتظام.",
        "ohne ... zu"
      ]
    ],
    "cloze": [
      [
        "1. Ich fahre nach Deutschland,",
        "um",
        "dort als Ingenieur zu arbeiten. (um / damit)",
        "gleiches Subjekt"
      ],
      [
        "2. Er verließ das Haus,",
        "ohne",
        "die Tür abzuschließen. (ohne / statt)",
        "ohne ... zu"
      ]
    ],
    "mc": [
      "Welche Konstruktion drückt eine Alternative aus?",
      [
        "um ... zu",
        "ohne ... zu",
        "anstatt ... zu"
      ],
      2,
      "'anstatt ... zu' (oder 'statt ... zu') beschreibt, was man anstelle einer erwarteten Handlung tut.",
      "تُستخدم anstatt ... zu للتعبير عن فعل بديل."
    ]
  },
  {
    "id": "a2-genusbestimmung",
    "level": "A2",
    "category": "6. Nomen / Substantive",
    "title": "Genusbestimmung",
    "subtitle": "Regeln für Maskulin (der), Feminin (die) und Neutrum (das) nach Bedeutung und Endung",
    "summaryDe": "Ob ein Nomen 'der', 'die' oder 'das' hat, erkennt man oft an der Bedeutung (z. B. Tage, Monate = der) oder an der Wortendung (z. B. -ung, -heit, -keit = die; -chen, -lein = das).",
    "summaryAr": "يمكن معرفة أداة الاسم (der, die, das) من خلال المعنى (مثل الأيام والشهور = der) أو من خلال نهاية الكلمة (مثل -ung = die و -chen = das).",
    "rule1": [
      "1. Maskulin (der) – Bedeutung & Endungen",
      "Bedeutung: männliche Personen, Wochentage (der Montag), Monate (der Januar), Jahreszeiten (der Sommer), Niederschläge (der Regen). Endungen: -er, -ling, -ismus, -or (der Lehrer, der Motor).",
      "المذكر (der): الأيام والشهور والفصول والطقس والنهايات -er, -ling, -ismus, -or."
    ],
    "rule2": [
      "2. Feminin (die) & Neutrum (das) – Sichere Endungen",
      "Immer 'die': -ung (die Zeitung), -heit (die Gesundheit), -keit (die Möglichkeit), -schaft (die Freundschaft), -tion (die Information), -tät (die Universität), -ei (die Bäckerei). Immer 'das': -chen (das Mädchen), -lein, -ment, -um (das Studium).",
      "المؤنث (die): -ung, -heit, -keit, -schaft, -tion, -tät. والمحايد (das): -chen, -lein, -ment, -um."
    ],
    "tableHeaders": [
      "Genus",
      "Sichere Endungen",
      "Beispiele"
    ],
    "tableRows": [
      [
        "Maskulin (der)",
        "-ling, -ismus, -or, -ant",
        "der Lehrling, der Tourismus, der Motor"
      ],
      [
        "Feminin (die)",
        "-ung, -heit, -keit, -schaft, -tion, -tät",
        "die Wohnung, die Freiheit, die Station"
      ],
      [
        "Neutrum (das)",
        "-chen, -lein, -ment, -um, Ge- + -e",
        "das Brötchen, das Instrument, das Zentrum"
      ]
    ],
    "examples": [
      [
        "<strong>Die</strong> Gesundheit und <strong>die</strong> Bildung sind sehr wichtig.",
        "الصحة والتعليم مهمان جداً.",
        "-heit / -ung → die"
      ],
      [
        "<strong>Das</strong> Mädchen isst <strong>ein</strong> frisches Brötchen.",
        "الفتاة تأكل خبزاً صغيراً طازجاً.",
        "-chen → das"
      ]
    ],
    "cloze": [
      [
        "1. Endung -ung:",
        "die",
        "Wohnung (der / die / das)",
        "-ung = immer die"
      ],
      [
        "2. Endung -chen:",
        "das",
        "Mädchen (der / die / das)",
        "-chen = immer das"
      ]
    ],
    "mc": [
      "Welchen Artikel haben ALLE Nomen auf '-heit', '-keit' und '-ung'?",
      [
        "der",
        "die",
        "das"
      ],
      1,
      "Nomen mit den Endungen -heit, -keit und -ung sind zu 100 % feminin (die).",
      "جميع الأسماء المنتهية بـ -heit و -keit و -ung مؤنثة دائماً (die)."
    ]
  },
  {
    "id": "a2-pluralbildung",
    "level": "A2",
    "category": "6. Nomen / Substantive",
    "title": "Pluralbildung",
    "subtitle": "Die 5 wichtigsten Pluralendungen (-e, -(e)n, -er, -s, keine Endung) + Umlaut",
    "summaryDe": "Im Plural haben alle Nomen den bestimmten Artikel 'die'. Es gibt fünf typische Pluralendungen, die man am besten zusammen mit dem neuen Nomen lernt.",
    "summaryAr": "تأخذ جميع الأسماء في صيغة الجمع أداة التعريف die، وهناك خمس نهايات أساسية للجمع في الألمانية.",
    "rule1": [
      "1. Die 5 Pluraltypen im Überblick",
      "1) -(e)n (sehr häufig bei Feminin!): die Frau → die Frauen, die Tasche → die Taschen. 2) -e (oft mit Umlaut): der Tisch → die Tische, der Stuhl → die Stühle. 3) -er (oft Neutrum + Umlaut): das Kind → die Kinder, das Buch → die Bücher.",
      "أنواع الجمع: -(e)n للمؤنث غالباً، و -e للمذكر، و -er للمحايد مع إمالة الحرف الصوتي غالباً."
    ],
    "rule2": [
      "2. Nullendung (-) und -s-Plural",
      "4) Keine Endung (bei -er, -el, -en, -chen): der Lehrer → die Lehrer, der Apfel → die Äpfel. 5) -s (Fremdwörter & Endung auf Vokal): das Auto → die Autos, das Handy → die Handys.",
      "الأسماء المنتهية بـ -er/-el/-en/-chen لا تأخذ نهاية إضافية، والكلمات الأجنبية تأخذ -s."
    ],
    "tableHeaders": [
      "Pluraltyp",
      "Singular",
      "Plural",
      "Regelhinweis"
    ],
    "tableRows": [
      [
        "-(e)n",
        "die Lampe / die Studentin",
        "die Lampen / die Studentinnen",
        "Fast alle femininen Nomen"
      ],
      [
        "-e / ¨-e",
        "der Tag / der Arzt",
        "die Tage / die Ärzte",
        "Viele maskuline Nomen"
      ],
      [
        "-er / ¨-er",
        "das Bild / das Haus",
        "die Bilder / die Häuser",
        "Viele neutrale Nomen"
      ],
      [
        "– / ¨",
        "der Schüler / der Vater",
        "die Schüler / die Väter",
        "Endung auf -er, -el, -en"
      ],
      [
        "-s",
        "das Foto / das Taxi",
        "die Fotos / die Taxis",
        "Endung auf a, i, o, u, y"
      ]
    ],
    "examples": [
      [
        "In unserer Klasse lernen 15 <strong>Schüler</strong> und 12 <strong>Schülerinnen</strong>.",
        "يتعلم في صفنا 15 طالباً و 12 طالبة.",
        "-er vs. -innen"
      ],
      [
        "Wir haben zwei <strong>Bücher</strong> und drei <strong>Hefte</strong> gekauft.",
        "اشترينا كتابين وثلاثة دفاتر.",
        "¨-er + -e"
      ]
    ],
    "cloze": [
      [
        "1. das Buch → die",
        "Bücher",
        "(Plural)",
        "Umlaut + -er"
      ],
      [
        "2. die Wohnung → die",
        "Wohnungen",
        "(Plural)",
        "-ung + -en"
      ]
    ],
    "mc": [
      "Wie lautet der Plural von 'das Auto'?",
      [
        "die Auten",
        "die Autos",
        "die Auter"
      ],
      1,
      "Nomen auf -o, -a, -i, -u, -y bilden den Plural mit '-s': die Autos.",
      "الأسماء المنتهية بحرف علة تأخذ -s في الجمع."
    ]
  },
  {
    "id": "b1-komposita",
    "level": "B1",
    "category": "6. Nomen / Substantive",
    "title": "Komposita",
    "subtitle": "Zusammengesetzte Nomen: Das letzte Wort bestimmt Artikel und Plural!",
    "summaryDe": "Im Deutschen kann man zwei oder mehr Wörter zu einem neuen Kompositum verbinden (z. B. die Sprache + der Kurs = der Sprachkurs). Das Grundwort ganz rechts bestimmt immer das Genus (den Artikel) und den Plural.",
    "summaryAr": "يمكن دمج كلمتين أو أكثر لتكوين اسم مركب واحد، وتحدد الكلمة الأخيرة على اليمين دائماً أداة التعريف وصيغة الجمع.",
    "rule1": [
      "1. Bestimmungswort + Grundwort",
      "Links steht das Bestimmungswort (erklärt genauer: Was für ein Kurs?), rechts steht das Grundwort (der Kurs → also DER Deutschkurs!).",
      "الكلمة الأولى توضح المعنى، والكلمة الأخيرة تحدد الجنس والأداة."
    ],
    "rule2": [
      "2. Fugenelemente (-s-, -n-, -e-)",
      "Manchmal steht zwischen den Wörtern ein Fugenzeichen zur besseren Aussprache: der Geburtstag (Geburt + s + Tag), die Straßenbahn (Straße + n + Bahn).",
      "توضع أحياناً أحرف ربط مثل -s- أو -n- بين الكلمتين لتسهيل النطق."
    ],
    "tableHeaders": [
      "Wort 1",
      "Fuge",
      "Grundwort (rechts)",
      "Kompositum (Artikel = Grundwort)"
    ],
    "tableRows": [
      [
        "das Haus",
        "–",
        "die Aufgabe",
        "die Hausaufgabe"
      ],
      [
        "die Arbeit",
        "-s-",
        "der Platz",
        "der Arbeitsplatz"
      ],
      [
        "das Kind",
        "-er-",
        "das Zimmer",
        "das Kinderzimmer"
      ],
      [
        "der Schlaf",
        "–",
        "das Zimmer",
        "das Schlafzimmer"
      ]
    ],
    "examples": [
      [
        "<strong>Der</strong> Hauptbahnhof liegt direkt im Stadtzentrum.",
        "تقع محطة القطار الرئيسية في وسط المدينة مباشرة.",
        "der Bahnhof → der"
      ],
      [
        "Wir machen heute eine Übung im <strong>Arbeitsbuch</strong>.",
        "نقوم اليوم بتمرين في كتاب التمارين.",
        "das Buch → das"
      ]
    ],
    "cloze": [
      [
        "1. die Küche + der Tisch =",
        "der",
        "Küchentisch (der / die / das)",
        "Grundwort: der Tisch"
      ],
      [
        "2. der Apfel + der Saft =",
        "der",
        "Apfelsaft (der / die / das)",
        "Grundwort: der Saft"
      ]
    ],
    "mc": [
      "Welchen Artikel hat 'das Wörterbuch + die Seite' (= ______ Wörterbuchseite)?",
      [
        "der",
        "die",
        "das"
      ],
      1,
      "Das letzte Wort ist 'die Seite', deshalb heißt es 'die Wörterbuchseite'.",
      "الكلمة الأخيرة هي die Seite لذا تأخذ الكلمة المركبة الأداة die."
    ]
  },
  {
    "id": "b1-n-deklination",
    "level": "B1",
    "category": "6. Nomen / Substantive",
    "title": "n-Deklination",
    "subtitle": "Maskuline Nomen mit der Endung '-en' oder '-n' im Akkusativ, Dativ und Genitiv",
    "summaryDe": "Eine Gruppe maskuliner Nomen (fast immer männliche Personen oder Tiere) bekommt in allen Fällen außer dem Nominativ Singular die Endung '-en' oder '-n' (z. B. der Student → den/dem/des Studenten).",
    "summaryAr": "تأخذ مجموعة من الأسماء المذكرة (غالباً أشخاص أو حيوانات) النهاية -en أو -n في جميع الحالات الإعرابية ما عدا المفرد المرفوع.",
    "rule1": [
      "1. Welche Nomen gehören zur n-Deklination?",
      "1) Maskuline Personen auf '-e': der Junge, der Kollege, der Kunde, der Nachbar (-n), der Herr (-n). 2) Berufs- & Personennomen auf -ent, -ant, -ist, -oge, -at: der Student, der Patient, der Polizist, der Biologe, der Automat.",
      "تشمل الأسماء المذكرة المنتهية بـ -e مثل Kollege و Kunde، والمنتهية بـ -ent, -ant, -ist, -oge."
    ],
    "rule2": [
      "2. Besondere Formen: 'der Herr' und 'der Name'",
      "der Herr → Singular: den/dem/des Herrn (mit -n), Plural: die Herren (mit -en). Der Name → Genitiv: des Namens (-ns).",
      "كلمة Herr تأخذ -n في المفرد و -en في الجمع."
    ],
    "tableHeaders": [
      "Kasus",
      "der Student",
      "der Kollege",
      "der Herr",
      "der Name"
    ],
    "tableRows": [
      [
        "Nominativ Sg.",
        "der Student",
        "der Kollege",
        "der Herr",
        "der Name"
      ],
      [
        "Akkusativ Sg.",
        "den Studenten (!)",
        "den Kollegen (!)",
        "den Herrn (!)",
        "den Namen (!)"
      ],
      [
        "Dativ Sg.",
        "dem Studenten (!)",
        "dem Kollegen (!)",
        "dem Herrn (!)",
        "dem Namen (!)"
      ],
      [
        "Genitiv Sg.",
        "des Studenten (!)",
        "des Kollegen (!)",
        "des Herrn (!)",
        "des Namens (!)"
      ]
    ],
    "examples": [
      [
        "Ich frage <strong>den Kollegen</strong> und helfe <strong>dem neuen Studenten</strong>.",
        "أسأل الزميل وأساعد الطالب الجديد.",
        "Akk + Dat mit -en"
      ],
      [
        "Die Ärztin untersucht <strong>den Patienten</strong> gründlich.",
        "تفحص الطبيبة المريض بدقة.",
        "Patient → Patienten"
      ]
    ],
    "cloze": [
      [
        "1. Wir gratulieren dem neuen",
        "Kollegen",
        "zum Erfolg. (der Kollege – Dativ)",
        "n-Deklination"
      ],
      [
        "2. Kennst du diesen netten",
        "Studenten",
        "? (der Student – Akkusativ)",
        "n-Deklination"
      ]
    ],
    "mc": [
      "Welche Form ist richtig? 'Ich spreche mit dem ______.' (der Kunde)",
      [
        "Kunde",
        "Kunden",
        "Kundes"
      ],
      1,
      "'der Kunde' gehört zur n-Deklination und bekommt im Dativ '-n': mit dem Kunden.",
      "الاسم Kunde يتبع قاعدة n-Deklination فيأخذ -n في حالة Dativ."
    ]
  },
  {
    "id": "b1-genitiv",
    "level": "B1",
    "category": "6. Nomen / Substantive",
    "title": "Genitiv",
    "subtitle": "Zugehörigkeit & Besitz (Wessen?): des/eines + -(e)s (Maskulin/Neutrum), der/einer (Feminin/Plural)",
    "summaryDe": "Der Genitiv drückt meist eine Zugehörigkeit oder einen Besitz aus (Frage: Wessen?) und steht nach Genitiv-Präpositionen wie 'wegen, trotz, während'. Maskuline und neutrale Nomen erhalten die Endung '-s' oder '-es'.",
    "summaryAr": "يعبر المضاف إليه (Genitiv) عن الملكية والانتماء (السؤال Wessen?) ويأتي بعد حروف الجر مثل wegen و trotz و während.",
    "rule1": [
      "1. Artikel und Nomen-Endung im Genitiv",
      "Maskulin & Neutrum: des / eines + Nomen mit '-es' (bei einsilbigen Wörtern: des Mannes, des Kindes) oder '-s' (bei mehrsilbigen Wörtern: des Lehrers, des Autos). Feminin & Plural: der / einer (ohne Endung am Nomen!).",
      "في المذكر والمحايد نستخدم des/eines ويأخذ الاسم نهاية -s أو -es، وفي المؤنث والجمع نستخدم der دون نهاية للاسم."
    ],
    "rule2": [
      "2. Eigennamen im Genitiv (ohne Artikel)",
      "Steht ein Name vor dem Nomen, bekommt er ein '-s': Saras Buch, Khalids Unterricht, Deutschlands Hauptstadt.",
      "أسماء العلم تأخذ -s مباشرة قبل الاسم المملوك مثل: Saras Buch."
    ],
    "tableHeaders": [
      "Genus / Numerus",
      "Bestimmter Artikel",
      "Unbestimmter Artikel",
      "Beispiel"
    ],
    "tableRows": [
      [
        "Maskulin",
        "des (-s / -es)",
        "eines (-s / -es)",
        "das Auto des Vaters / eines Mannes"
      ],
      [
        "Neutrum",
        "des (-s / -es)",
        "eines (-s / -es)",
        "das Zimmer des Kindes / eines Mädchens"
      ],
      [
        "Feminin",
        "der",
        "einer",
        "die Tasche der Lehrerin / einer Frau"
      ],
      [
        "Plural",
        "der",
        "meiner / keiner",
        "die Bücher der Schüler"
      ]
    ],
    "examples": [
      [
        "Das ist das Büro <strong>des Direktors</strong>.",
        "هذا هو مكتب المدير.",
        "Genitiv m (-s)"
      ],
      [
        "Die Korrektur <strong>der Hausaufgaben</strong> dauert eine Stunde.",
        "يستغرق تصحيح الواجبات المنزلية ساعة.",
        "Genitiv Plural"
      ]
    ],
    "cloze": [
      [
        "1. Das ist der Schlüssel",
        "des",
        "Autos. (das Auto – Genitiv)",
        "Genitiv n"
      ],
      [
        "2. Die Qualität",
        "der",
        "Produkte ist ausgezeichnet. (die Produkte – Pl.)",
        "Genitiv Pl."
      ]
    ],
    "mc": [
      "Wie lautet der Genitiv von 'der Tag'?",
      [
        "des Tag",
        "des Tages",
        "der Tages"
      ],
      1,
      "Einsilbige maskuline Nomen bekommen im Genitiv meist '-es': des Tages.",
      "الأسماء المذكرة ذات المقطع الواحد تأخذ -es في حالة Genitiv."
    ]
  },
  {
    "id": "b2-adjektive-als-nomen",
    "level": "B2",
    "category": "6. Nomen / Substantive",
    "title": "Adjektive und Partizipien als Nomen",
    "subtitle": "Substantivierte Adjektive (der Deutsche, ein Angestellter, alles Gute, etwas Neues)",
    "summaryDe": "Adjektive und Partizipien können wie Nomen verwendet werden. Sie werden großgeschrieben, behalten aber genau die Endungen der Adjektivdeklination!",
    "summaryAr": "يمكن استخدام الصفات وأسماء الفاعل والمفعول كأسماء؛ فتُكتب بحرف كبير لكنها تحتفظ بنهايات تصريف الصفات نفسها.",
    "rule1": [
      "1. Personenbezeichnungen (der/ein Bekannte(r), Angestellte(r), Reisende(r))",
      "Nach bestimmtem Artikel (-e/-en): der Deutsche, den Deutschen, die Angestellte. Nach unbestimmtem Artikel (-er/-e/-en): ein Deutscher, einen Deutschen, eine Angestellte.",
      "تتبع نفس قواعد تصريف الصفات بعد أداة التعريف وأداة التنكير."
    ],
    "rule2": [
      "2. Neutrale Begriffe nach 'etwas, nichts, viel, wenig, alles'",
      "Nach 'etwas, nichts, viel, wenig' steht die Endung '-es' (etwas Neues, nichts Wichtiges). Nach 'alles, das' steht '-e' (alles Gute, das Beste).",
      "بعد etwas و nichts تأخذ الصفة نهاية -es، وبعد alles و das تأخذ -e."
    ],
    "tableHeaders": [
      "Typ",
      "Nach 'der / die / das'",
      "Nach 'ein / eine' oder 'etwas/alles'"
    ],
    "tableRows": [
      [
        "Maskulin (bekannt)",
        "der Bekannte / den Bekannten",
        "ein Bekannter / einen Bekannten"
      ],
      [
        "Feminin (angestellt)",
        "die Angestellte",
        "eine Angestellte"
      ],
      [
        "Neutrum (neu / gut)",
        "das Neue / das Gute",
        "etwas Neues / alles Gute"
      ]
    ],
    "examples": [
      [
        "Ich wünsche dir zum Geburtstag <strong>alles Gute</strong> und viel Gesundheit!",
        "أتمنى لك في عيد ميلادك كل الخير والكثير من الصحة!",
        "alles + -e"
      ],
      [
        "Gibt es heute in den Nachrichten <strong>etwas Neues</strong>?",
        "هل يوجد جديد في الأخبار اليوم؟",
        "etwas + -es"
      ]
    ],
    "cloze": [
      [
        "1. Ein",
        "Bekannter",
        "von mir arbeitet als Arzt in Hamburg. (bekannt – Nom m)",
        "ein + -er"
      ],
      [
        "2. Ich habe dir nichts",
        "Schlechtes",
        "getan! (schlecht – nach nichts)",
        "nichts + -es"
      ]
    ],
    "mc": [
      "Welche Schreibung und Endung ist richtig?",
      [
        "Ich wünsche dir alles gute!",
        "Ich wünsche dir alles Gute!",
        "Ich wünsche dir alles Gutes!"
      ],
      1,
      "Nach 'alles' wird das substantivierte Adjektiv großgeschrieben und endet auf '-e': alles Gute.",
      "بعد alles يُكتب الاسم المشتق بحرف كبير وينتهي بـ -e."
    ]
  },
  {
    "id": "b2-nominalisierung",
    "level": "B2",
    "category": "6. Nomen / Substantive",
    "title": "Nominalisierung",
    "subtitle": "Verben und Nebensätze in Nomen umwandeln (beim Lesen, durch das Lernen, zur Vorbereitung)",
    "summaryDe": "In wissenschaftlichen Texten, Zeitungen und Prüfungen (B2/C1) werden Verben häufig zu Nomen umgewandelt (Nominalstil). Jeder Infinitiv kann mit dem Artikel 'das' nominalisiert werden (das Lernen, das Lesen).",
    "summaryAr": "في النصوص الرسمية والعلمية غالباً ما تُحوّل الأفعال إلى أسماء، وكل مصدر يمكن تحويله إلى اسم محايد بإضافة das.",
    "rule1": [
      "1. Infinitive als Nomen (immer 'das' + Großschreibung)",
      "lernen → das Lernen; rauchen → das Rauchen; beim Essen (= während man isst), zum Schreiben (= um zu schreiben).",
      "تحويل المصدر إلى اسم محايد: das Lesen, beim Arbeiten, zum Lernen."
    ],
    "rule2": [
      "2. Nominalisierung von Nebensätzen (B2-Transformation)",
      "Nebensatz: Bevor wir abreisen, packen wir die Koffer. → Nominalstil: Vor der Abreise packen wir die Koffer.",
      "تحويل الجملة الجانبية إلى تركيب اسمي مع حرف جر."
    ],
    "tableHeaders": [
      "Verbalstil (Nebensatz)",
      "Nominalstil (Präposition + Nomen)"
    ],
    "tableRows": [
      [
        "Während man lernt, soll man nicht fernsehen.",
        "Beim Lernen soll man nicht fernsehen."
      ],
      [
        "Nachdem wir angekommen waren, riefen wir an.",
        "Nach unserer Ankunft riefen wir an."
      ],
      [
        "Weil es stark regnete, blieben wir zu Hause.",
        "Wegen des starken Regens blieben wir zu Hause."
      ]
    ],
    "examples": [
      [
        "<strong>Beim Lesen</strong> deutscher Zeitungen lernt man viele neue Wörter.",
        "أثناء قراءة الصحف الألمانية يتعلم المرء كلمات جديدة كثيرة.",
        "bei + dem = beim"
      ],
      [
        "<strong>Zur Vorbereitung</strong> auf die Prüfung machen wir viele Übungen.",
        "للتحضير للامتحان نقوم بالكثير من التمارين.",
        "zu + der = zur"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Beim",
        "Autofahren darf man nicht telefonieren. (bei + dem)",
        "Nominalisierung"
      ],
      [
        "2. Vor der",
        "Abreise",
        "kontrollieren wir unsere Reisepässe. (abreisen → die ___)",
        "Nomen auf -e"
      ]
    ],
    "mc": [
      "Welchen Artikel haben nominalisierte Infinitive wie '______ Schwimmen'?",
      [
        "der",
        "die",
        "das"
      ],
      2,
      "Alle nominalisierten Infinitive sind neutral (das): das Schwimmen, das Lesen.",
      "جميع المصادر المحولة إلى أسماء تكون محايدة (das)."
    ]
  },
  {
    "id": "a2-nullartikel",
    "level": "A2",
    "category": "7. Artikel / Nomenbegleiter",
    "title": "Nullartikel",
    "subtitle": "Wann im Deutschen KEIN Artikel vor dem Nomen steht",
    "summaryDe": "In bestimmten Situationen steht vor einem Nomen überhaupt kein Artikel (Nullartikel): im Plural unbestimmter Nomen, bei Berufen/Nationalitäten nach 'sein', bei Stoffen/Materialien, Städten/Ländern (ohne Artikel) und abstrakten Begriffen.",
    "summaryAr": "لا تُستخدم أداة قبل الاسم في حالات محددة: الجمع النكرة، المهن والجنسيات بعد sein، المواد، المدن والدول بدون أداة، والمفاهيم المجردة.",
    "rule1": [
      "1. Plural & unzählbare Mengen / Materialien",
      "Plural von 'ein': Ich kaufe Äpfel und Tomaten. Materialien/Getränke: Ich trinke Wasser / Kaffee. Der Ring ist aus Gold.",
      "في الجمع النكرة ومع السوائل والمواد لا نضع أداة."
    ],
    "rule2": [
      "2. Berufe, Nationalitäten, Städte & Länder",
      "Er ist Ingenieur (ohne Artikel!). Sie ist Marokkanerin. Wir wohnen in Köln / in Deutschland.",
      "مع المهن والجنسيات بعد sein ومع أسماء المدن والدول بدون أداة."
    ],
    "tableHeaders": [
      "Kategorie",
      "Beispiel mit Nullartikel"
    ],
    "tableRows": [
      [
        "Unbestimmter Plural",
        "Dort stehen Kinder und Lehrer."
      ],
      [
        "Beruf / Nationalität",
        "Mein Bruder ist Arzt und meine Schwester ist Studentin."
      ],
      [
        "Getränke / Stoffe",
        "Wir brauchen Milch, Zucker und Mehl."
      ],
      [
        "Gefühle / Eigenschaften",
        "Ich wünsche dir viel Glück, Erfolg und Gesundheit!"
      ]
    ],
    "examples": [
      [
        "Mein Vater ist <strong>Lehrer</strong> und arbeitet in <strong>Casablanca</strong>.",
        "والدي معلم ويعمل في الدار البيضاء.",
        "Beruf + Stadt"
      ],
      [
        "Zum Frühstück trinke ich <strong>Tee</strong> ohne <strong>Zucker</strong>.",
        "على الفطور أشرب شاياً بدون سكر.",
        "Stoff / Menge"
      ]
    ],
    "cloze": [
      [
        "1. Frau Becker ist",
        "–",
        "Ärztin von Beruf. (ein / eine / –)",
        "Beruf nach sein"
      ],
      [
        "2. Ich brauche noch",
        "–",
        "Wasser und Brot. (der / das / –)",
        "unzählbare Menge"
      ]
    ],
    "mc": [
      "Wo steht der Nullartikel?",
      [
        "Ich kaufe einen Tisch.",
        "Er ist Ingenieur.",
        "Das ist das Auto."
      ],
      1,
      "Bei Berufen und Nationalitäten nach 'sein' steht kein Artikel.",
      "بعد الفعل sein لا نضع أداة قبل المهنة أو الجنسية."
    ]
  },
  {
    "ref": "a1-artikel"
  },
  {
    "id": "a1-unbestimmter-artikel",
    "level": "A1",
    "category": "7. Artikel / Nomenbegleiter",
    "title": "Unbestimmter Artikel",
    "subtitle": "ein, eine, ein (Nominativ) und einen, eine, ein (Akkusativ)",
    "summaryDe": "Der unbestimmte Artikel (ein, eine, ein) wird benutzt, wenn eine Sache oder Person unbekannt, neu oder beliebig ist. Im Plural existiert kein unbestimmter Artikel.",
    "summaryAr": "تُستخدم أداة التنكير (ein, eine, ein) عند ذكر شيء أو شخص غير محدد أو لأول مرة، ولا توجد أداة تنكير للجمع.",
    "rule1": [
      "1. Formen im Nominativ und Akkusativ",
      "Nominativ: ein (m), eine (f), ein (n). Akkusativ: einen (m!), eine (f), ein (n). Dativ: einem (m), einer (f), einem (n).",
      "تصريف أداة التنكير: ein, eine, ein في الرفع، و einen في النصب للمذكر."
    ],
    "rule2": [
      "2. Vergleich: Unbestimmt → Bestimmt",
      "Beim ersten Mal unbestimmt, beim zweiten Mal bestimmt: Dort steht ein Mann. Der Mann wartet auf den Bus.",
      "عند الذكر الأول نستخدم أداة التنكير، وعند التكرار نستخدم أداة التعريف."
    ],
    "tableHeaders": [
      "Kasus",
      "Maskulin",
      "Feminin",
      "Neutrum",
      "Plural"
    ],
    "tableRows": [
      [
        "Nominativ",
        "ein Stuhl",
        "eine Lampe",
        "ein Kind",
        "– Stühle"
      ],
      [
        "Akkusativ",
        "einen Stuhl (!)",
        "eine Lampe",
        "ein Kind",
        "– Stühle"
      ],
      [
        "Dativ",
        "einem Stuhl",
        "einer Lampe",
        "einem Kind",
        "– Stühlen"
      ]
    ],
    "examples": [
      [
        "Ich habe <strong>einen</strong> Bruder und <strong>eine</strong> Schwester.",
        "لديّ أخ واحد وأخت واحدة.",
        "Akk m + f"
      ],
      [
        "Wir wohnen in <strong>einem</strong> großen Haus.",
        "نسكن في منزل كبير.",
        "Dativ n"
      ]
    ],
    "cloze": [
      [
        "1. Auf dem Tisch liegt",
        "ein",
        "Heft. (das Heft – Nominativ)",
        "Neutrum Nom"
      ],
      [
        "2. Ich möchte",
        "einen",
        "Apfel essen. (der Apfel – Akkusativ)",
        "Maskulin Akk"
      ]
    ],
    "mc": [
      "Wie lautet der unbestimmte Artikel im Dativ Feminin ('in ______ Stadt')?",
      [
        "ein",
        "eine",
        "einer"
      ],
      2,
      "Im Dativ Feminin lautet der unbestimmte Artikel 'einer': in einer Stadt.",
      "أداة التنكير للمؤنث في حالة Dativ هي einer."
    ]
  },
  {
    "id": "a1-possessivartikel",
    "level": "A1",
    "category": "7. Artikel / Nomenbegleiter",
    "title": "Possessivartikel",
    "subtitle": "Besitz anzeigen: mein, dein, sein, ihr, unser, euer, ihr, Ihr",
    "summaryDe": "Possessivartikel (mein, dein, sein, ihr...) zeigen, wem etwas gehört. Sie bekommen genau dieselben Endungen wie der unbestimmte Artikel 'ein' (im Plural wie 'keine').",
    "summaryAr": "تُستخدم أدوات الملكية (mein, dein, sein...) للدلالة على الملكية وتأخذ نفس نهايات أداة التنكير ein.",
    "rule1": [
      "1. Die Stammformen nach Besitzer",
      "ich → mein, du → dein, er/es → sein, sie (Sg.) → ihr, wir → unser, ihr (Pl.) → euer (Achtung: eure!), sie (Pl.) → ihr, Sie → Ihr (groß!).",
      "الضمائر: ich→mein, du→dein, er/es→sein, sie→ihr, wir→unser, ihr→euer, sie→ihr, Sie→Ihr."
    ],
    "rule2": [
      "2. Endungen nach dem Nomen (Geschlecht & Kasus)",
      "Nominativ: mein Vater (m), meine Mutter (f), mein Kind (n), meine Eltern (Pl.). Akkusativ Maskulin: meinen Vater!",
      "تأخذ النهاية -e للمؤنث والجمع، و -en للمذكر المنصوب."
    ],
    "tableHeaders": [
      "Besitzer",
      "Maskulin (Nom/Akk)",
      "Feminin (Nom/Akk)",
      "Neutrum (Nom/Akk)",
      "Plural (Nom/Akk)"
    ],
    "tableRows": [
      [
        "ich",
        "mein / meinen",
        "meine",
        "mein",
        "meine"
      ],
      [
        "du",
        "dein / deinen",
        "deine",
        "dein",
        "deine"
      ],
      [
        "er / es",
        "sein / seinen",
        "seine",
        "sein",
        "seine"
      ],
      [
        "sie (Sg.)",
        "ihr / ihren",
        "ihre",
        "ihr",
        "ihre"
      ],
      [
        "wir",
        "unser / unseren",
        "unsere",
        "unser",
        "unsere"
      ],
      [
        "ihr (Pl.)",
        "euer / euren (!)",
        "eure (!)",
        "euer",
        "eure (!)"
      ]
    ],
    "examples": [
      [
        "Sara besucht heute <strong>ihre</strong> Großeltern und <strong>ihren</strong> Onkel.",
        "تزور سارة اليوم أجدادها وعمها.",
        "sie → ihr-"
      ],
      [
        "Habt ihr <strong>eure</strong> Hausaufgaben schon gemacht?",
        "هل أنجزتم واجباتكم المنزلية بالفعل؟",
        "ihr → eure"
      ]
    ],
    "cloze": [
      [
        "1. Herr Khalid erklärt",
        "seinen",
        "Schülern die Grammatik. (er – Dativ Pl.)",
        "er → seinen"
      ],
      [
        "2. Wo wohnt",
        "eure",
        "Deutschlehrerin? (ihr – die Lehrerin)",
        "euer + e → eure"
      ]
    ],
    "mc": [
      "Welche Form ist richtig? 'Ich liebe ______ Familie.' (ich + die Familie)",
      [
        "mein",
        "meine",
        "meinen"
      ],
      1,
      "'die Familie' ist feminin, deshalb lautet der Possessivartikel 'meine'.",
      "الكلمة Familie مؤنثة لذا نستخدم meine."
    ]
  },
  {
    "id": "b1-demonstrativartikel",
    "level": "B1",
    "category": "7. Artikel / Nomenbegleiter",
    "title": "Demonstrativartikel",
    "subtitle": "Auf etwas konkret zeigen: dieser, diese, dieses, diese & jener, solcher",
    "summaryDe": "Mit Demonstrativartikeln wie 'dieser, diese, dieses' hebt man eine bestimmte Person oder Sache hervor (z. B. beim Einkaufen: Diese Jacke gefällt mir besser als jene).",
    "summaryAr": "تُستخدم أدوات الإشارة (dieser, diese, dieses) للإشارة إلى شخص أو شيء محدد وتأخذ نفس نهايات أداة التعريف.",
    "rule1": [
      "1. Deklination von 'dieser' (= wie der bestimmte Artikel)",
      "Nominativ: dieser (m), diese (f), dieses (n), diese (Pl.). Akkusativ: diesen (m), diese (f), dieses (n), diese (Pl.). Dativ: diesem, dieser, diesem, diesen.",
      "تُصرّف dieser تماماً مثل أداة التعريف der, die, das."
    ],
    "rule2": [
      "2. 'jener' und 'solcher'",
      "'jener' verweist auf etwas Weiteres/Entferntes; 'solcher' drückt eine Art oder Beschaffenheit aus (solche Fragen).",
      "تُستخدم jener للإشارة للبعيد و solcher للإشارة إلى النوع."
    ],
    "tableHeaders": [
      "Kasus",
      "Maskulin",
      "Feminin",
      "Neutrum",
      "Plural"
    ],
    "tableRows": [
      [
        "Nominativ",
        "dieser Mantel",
        "diese Hose",
        "dieses Hemd",
        "diese Schuhe"
      ],
      [
        "Akkusativ",
        "diesen Mantel",
        "diese Hose",
        "dieses Hemd",
        "diese Schuhe"
      ],
      [
        "Dativ",
        "diesem Mantel",
        "dieser Hose",
        "diesem Hemd",
        "diesen Schuhen"
      ]
    ],
    "examples": [
      [
        "<strong>Dieses</strong> Wörterbuch hier ist sehr hilfreich.",
        "هذا القاموس هنا مفيد جداً.",
        "Neutrum Nom"
      ],
      [
        "In <strong>diesem</strong> Jahr möchte ich die B1-Prüfung machen.",
        "في هذه السنة أرغب في اجتياز امتحان B1.",
        "Dativ n"
      ]
    ],
    "cloze": [
      [
        "1. Wie findest du",
        "diesen",
        "Pullover? (der Pullover – Akkusativ)",
        "Akkusativ m"
      ],
      [
        "2. Mit",
        "dieser",
        "U-Bahn fahren wir direkt ins Zentrum. (die U-Bahn – Dativ)",
        "Dativ f"
      ]
    ],
    "mc": [
      "Welche Form passt? '______ Buch habe ich schon gelesen.' (das Buch)",
      [
        "Dieser",
        "Diese",
        "Dieses"
      ],
      2,
      "'das Buch' ist neutral, deshalb lautet der Demonstrativartikel 'Dieses'.",
      "كلمة Buch محايدة لذا نستخدم Dieses."
    ]
  },
  {
    "id": "b1-indefinitartikel",
    "level": "B1",
    "category": "7. Artikel / Nomenbegleiter",
    "title": "Indefinitartikel",
    "subtitle": "Unbestimmte Mengen: alle, einige, manche, viele, wenige, mehrere, jeder",
    "summaryDe": "Indefinitartikel bezeichnen eine unbestimmte Menge oder Anzahl (z. B. jeder Schüler, alle Kinder, viele Leute, einige Fragen). Sie werden wie der bestimmte Artikel dekliniert.",
    "summaryAr": "تدل أدوات التنكير الكمية (مثل jeder, alle, viele, einige) على كمية أو عدد غير محدد وتأخذ نهايات أداة التعريف.",
    "rule1": [
      "1. Singular: 'jeder, jede, jedes'",
      "'jeder' steht nur im Singular: Jeder Tag ist wichtig. Ich lerne jede Woche neue Wörter.",
      "تُستخدم jeder في المفرد فقط وتأخذ نهايات der, die, das."
    ],
    "rule2": [
      "2. Plural: 'alle, viele, wenige, einige, manche, mehrere'",
      "Alle Schüler sind da. Viele Menschen lernen Deutsch. Ich habe noch einige Fragen.",
      "تُستخدم في الجمع وتأخذ نهاية -e في الرفع والنصب و -en في الجر."
    ],
    "tableHeaders": [
      "Wort",
      "Numerus",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "jeder / jede / jedes",
        "nur Singular",
        "Jedes Kind braucht Bildung."
      ],
      [
        "alle",
        "meist Plural",
        "Alle Teilnehmer haben den Test bestanden."
      ],
      [
        "viele / wenige",
        "Plural / unzählbar",
        "Viele Studenten kommen aus dem Ausland."
      ],
      [
        "einige / manche",
        "Plural",
        "Einige Übungen sind etwas schwierig."
      ]
    ],
    "examples": [
      [
        "<strong>Jeder</strong> Schüler bekommt ein eigenes Arbeitsblatt.",
        "يحصل كل طالب على ورقة عمل خاصة به.",
        "Singular m"
      ],
      [
        "Wir haben heute <strong>viele</strong> interessante Texte gelesen.",
        "قرأنا اليوم العديد من النصوص الشيقة.",
        "Plural Akk"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Jede",
        "Sprache hat ihre eigenen Regeln. (die Sprache – Nom f)",
        "jeder + Feminin"
      ],
      [
        "2.",
        "Alle",
        "Bücher liegen auf dem Tisch. (die Bücher – Nom Pl)",
        "Plural"
      ]
    ],
    "mc": [
      "Welche Form ist richtig? 'Ich wünsche ______ Teilnehmern viel Erfolg!' (Dativ Plural)",
      [
        "alle",
        "allen",
        "alles"
      ],
      1,
      "Im Dativ Plural endet 'alle' auf '-en': allen Teilnehmern.",
      "في حالة Dativ للجمع نستخدم allen."
    ]
  },
  {
    "id": "a2-interrogativartikel",
    "level": "A2",
    "category": "7. Artikel / Nomenbegleiter",
    "title": "Interrogativartikel",
    "subtitle": "Nach einer Auswahl oder Eigenschaft fragen: welcher/welche/welches & was für ein",
    "summaryDe": "Mit 'welcher, welche, welches' fragt man nach einer konkreten Auswahl aus einer bekannten Gruppe. Mit 'was für ein...' fragt man nach der Art oder Eigenschaft einer Sache.",
    "summaryAr": "تُستخدم welcher/welche/welches للسؤال عن اختيار محدد من مجموعة، بينما تُستخدم was für ein للسؤال عن النوع والصفة.",
    "rule1": [
      "1. 'welcher, welche, welches' (Auswahl)",
      "Deklination wie 'der, die, das': Welcher Bus fährt zum Bahnhof? Welche Sprache sprichst du? Welches Buch liest du?",
      "تأخذ welcher نفس نهايات أداة التعريف der, die, das."
    ],
    "rule2": [
      "2. 'was für ein / eine / ein' (Art / Eigenschaft)",
      "'ein' wird nach dem Kasus dekliniert, 'was für' bleibt unverändert: Was für einen Beruf hast du? Was für ein Auto fährst du?",
      "يتغير ein حسب الحالة الإعرابية بينما تبقى was für ثابتة."
    ],
    "tableHeaders": [
      "Fragewort",
      "Bedeutung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "welcher / welche / welches",
        "konkrete Auswahl",
        "Welchen Kurs besuchen Sie? – Den B1-Kurs."
      ],
      [
        "was für ein / eine / ein",
        "Eigenschaft / Art",
        "Was für ein Kurs ist das? – Ein Intensivkurs."
      ]
    ],
    "examples": [
      [
        "<strong>Welches</strong> Kleid gefällt dir besser, das rote oder das blaue?",
        "أي فستان يعجبك أكثر، الأحمر أم الأزرق؟",
        "Auswahl"
      ],
      [
        "<strong>Was für einen</strong> Kaffee trinkst du gern? – Cappuccino.",
        "أي نوع من القهوة تحب أن تشرب؟",
        "Eigenschaft / Art"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Welche",
        "Fremdsprachen sprechen Sie? (Plural)",
        "Plural → Welche"
      ],
      [
        "2. Was für",
        "einen",
        "Film habt ihr gestern gesehen? (der Film – Akkusativ)",
        "Akkusativ m"
      ]
    ],
    "mc": [
      "Welche Frage passt zur Antwort: 'Den blauen Mantel.'?",
      [
        "Was für ein Mantel?",
        "Welchen Mantel nimmst du?",
        "Welcher Mantel nimmst du?"
      ],
      1,
      "'nehmen' verlangt den Akkusativ Maskulin: Welchen Mantel nimmst du?",
      "الفعل nehmen يتطلب حالة النصب للمذكر: Welchen Mantel."
    ]
  },
  {
    "ref": "b1-adjektivdeklination"
  },
  {
    "id": "b1-adjektivdeklination-typ2",
    "level": "B1",
    "category": "8. Adjektive / Deklination",
    "title": "Adjektivdeklination Typ2",
    "subtitle": "Adjektivendungen nach unbestimmtem Artikel (ein), Negativartikel (kein) und Possessivartikel (mein...)",
    "summaryDe": "Bei Typ 2 steht vor dem Adjektiv ein Artikelwort wie 'ein, kein, mein, dein, sein, ihr, unser, euer'. Im Nominativ Maskulin (-er) sowie im Nominativ/Akkusativ Neutrum (-es) übernimmt das Adjektiv das Genussignal.",
    "summaryAr": "في النوع الثاني يسبق الصفة أداة تنكير أو نفي أو ملكية، فتأخذ الصفة علامة المذكر (-er) والمحايد (-es) في الرفع.",
    "rule1": [
      "1. Die drei Signalendungen im Singular",
      "Nominativ Maskulin: ein guter Freund (-er). Nominativ/Akkusativ Neutrum: ein gutes Buch (-es). Nominativ/Akkusativ Feminin: eine gute Idee (-e).",
      "المذكر المرفوع -er، والمحايد المرفوع والمنصوب -es، والمؤنث -e."
    ],
    "rule2": [
      "2. Überall sonst steht '-en'",
      "Im Akkusativ Maskulin (einen guten Freund), im kompletten Dativ (einem/einer guten...), im Genitiv und im gesamten Plural (meine/keine guten Freunde) endet das Adjektiv immer auf '-en'.",
      "في باقي الحالات والجمع كله تنتهي الصفة دائماً بـ -en."
    ],
    "tableHeaders": [
      "Kasus",
      "Maskulin",
      "Feminin",
      "Neutrum",
      "Plural (meine / keine)"
    ],
    "tableRows": [
      [
        "Nominativ",
        "ein kleiner Tisch",
        "eine kleine Lampe",
        "ein kleines Kind",
        "meine kleinen Kinder"
      ],
      [
        "Akkusativ",
        "einen kleinen Tisch",
        "eine kleine Lampe",
        "ein kleines Kind",
        "meine kleinen Kinder"
      ],
      [
        "Dativ",
        "einem kleinen Tisch",
        "einer kleinen Lampe",
        "einem kleinen Kind",
        "meinen kleinen Kindern"
      ]
    ],
    "examples": [
      [
        "Das ist <strong>mein neuer</strong> Laptop und <strong>meine neue</strong> Tasche.",
        "هذا حاسوبي المحمول الجديد وحقيبتي الجديدة.",
        "Nom m + f"
      ],
      [
        "Wir wohnen in <strong>einer ruhigen</strong> Straße.",
        "نسكن في شارع هادئ.",
        "Dativ f → -en"
      ]
    ],
    "cloze": [
      [
        "1. Er hat sich ein teuer",
        "es",
        "Smartphone gekauft. (teuer – Akk n)",
        "ein + Neutrum → -es"
      ],
      [
        "2. Das ist mein best",
        "er",
        "Freund aus Marokko. (best – Nom m)",
        "mein + Maskulin → -er"
      ]
    ],
    "mc": [
      "Welche Endung ist richtig? 'Ich habe keine ______ Zeit.' (viel)",
      [
        "viele",
        "vieler",
        "vielen"
      ],
      0,
      "Nach 'keine' im Akkusativ Feminin endet das Adjektiv auf '-e': keine viele / keine freie Zeit.",
      "بعد keine للمؤنث تنتهي الصفة بـ -e."
    ]
  },
  {
    "id": "b1-adjektivdeklination-typ3",
    "level": "B1",
    "category": "8. Adjektive / Deklination",
    "title": "Adjektivdeklination Typ3",
    "subtitle": "Adjektivendungen nach Nullartikel (ohne Artikel vor dem Nomen)",
    "summaryDe": "Steht überhaupt kein Artikel vor dem Nomen (z. B. bei Getränken, Materialien, im Plural oder nach Zahlen), übernimmt das Adjektiv die Endungen des bestimmten Artikels.",
    "summaryAr": "عندما لا تسبق الصفة أي أداة (Nullartikel)، تأخذ الصفة نهايات أداة التعريف نفسها لتوضيح الجنس والحالة الإعرابية.",
    "rule1": [
      "1. Nominativ und Akkusativ ohne Artikel",
      "Maskulin: frischer Kaffee (Nom) / frischen Kaffee (Akk). Feminin: kalte Milch. Neutrum: warmes Brot. Plural: nette Leute.",
      "في الرفع: -er للمذكر، -e للمؤنث والجمع، و -es للمحايد."
    ],
    "rule2": [
      "2. Dativ ohne Artikel",
      "Maskulin/Neutrum: mit kaltem Wasser (-em). Feminin: mit großer Freude (-er). Plural: mit neuen Freunden (-en).",
      "في حالة الجر بدون أداة: -em للمذكر والمحايد، -er للمؤنث، و -en للجمع."
    ],
    "tableHeaders": [
      "Kasus",
      "Maskulin",
      "Feminin",
      "Neutrum",
      "Plural"
    ],
    "tableRows": [
      [
        "Nominativ",
        "frischer Fisch",
        "frische Milch",
        "frisches Obst",
        "frische Äpfel"
      ],
      [
        "Akkusativ",
        "frischen Fisch",
        "frische Milch",
        "frisches Obst",
        "frische Äpfel"
      ],
      [
        "Dativ",
        "mit frischem Fisch",
        "mit frischer Milch",
        "mit frischem Obst",
        "mit frischen Äpfeln"
      ]
    ],
    "examples": [
      [
        "Ich trinke den Tee am liebsten mit <strong>frischer</strong> Minze.",
        "أحب شرب الشاي مع النعناع الطازج.",
        "Dativ f → -er"
      ],
      [
        "Im Kurs lernen viele <strong>motivierte</strong> Schüler.",
        "يتعلم في الدورة العديد من الطلاب المتحمسين.",
        "Plural Nom → -e"
      ]
    ],
    "cloze": [
      [
        "1. Wir wünschen euch viel",
        "en",
        "Erfolg bei der Prüfung! (viel – Akk m)",
        "Nullartikel Akk m"
      ],
      [
        "2. Kalt",
        "es",
        "Wasser erfrischt im Sommer. (kalt – Nom n)",
        "Nullartikel Nom n"
      ]
    ],
    "mc": [
      "Welche Form ist richtig? 'Er trinkt morgens immer ______ Kaffee.' (schwarz – Akkusativ)",
      [
        "schwarzer",
        "schwarzen",
        "schwarzem"
      ],
      1,
      "Ohne Artikel lautet der Akkusativ Maskulin '-en': schwarzen Kaffee.",
      "في حالة النصب للمذكر بدون أداة تأخذ الصفة -en."
    ]
  },
  {
    "id": "a2-komparativ-superlativ",
    "level": "A2",
    "category": "8. Adjektive / Deklination",
    "title": "Komparativ und Superlativ",
    "subtitle": "Steigerung der Adjektive und Vergleiche mit 'als' und 'so ... wie'",
    "summaryDe": "Mit dem Komparativ (-er) vergleicht man zwei Dinge (größer als), mit dem Superlativ (am ...-sten / der ...-ste) bezeichnet man den höchsten Grad. Bei Gleichheit benutzt man 'so ... wie' mit dem Positiv.",
    "summaryAr": "تُستخدم صيغة المقارنة (Komparativ) للمقارنة بين شيئين مع als، وصيغة التفضيل (Superlativ) لأعلى درجة، وللتساوي نستخدم so ... wie.",
    "rule1": [
      "1. Bildung & Umlautregel",
      "Positiv: schnell → Komparativ: schneller → Superlativ: am schnellsten. Kurze Adjektive mit a, o, u bekommen oft einen Umlaut: alt → älter → am ältesten, groß → größer → am größten, jung → jünger → am jüngsten.",
      "تُضاف -er للمقارنة و am ...-sten للتفضيل، مع إمالة الحرف الصوتي في الصفات القصيرة مثل alt → älter."
    ],
    "rule2": [
      "2. Unregelmäßige Steigerungen & Vergleichswörter",
      "gut – besser – am besten; gern – lieber – am liebsten; viel – mehr – am meisten; hoch – höher – am höchsten. Gleichheit: so schnell wie (+ Positiv). Unterschied: schneller als (+ Komparativ).",
      "صفات شاذة: gut→besser، gern→lieber، viel→mehr. للتساوي so ... wie وللتفاضل als."
    ],
    "tableHeaders": [
      "Positiv",
      "Komparativ (+ als)",
      "Superlativ (am ...)",
      "Superlativ (mit Artikel)"
    ],
    "tableRows": [
      [
        "klein",
        "kleiner",
        "am kleinsten",
        "der kleinste"
      ],
      [
        "alt (Umlaut!)",
        "älter",
        "am ältesten",
        "der älteste"
      ],
      [
        "gut (unregelm.)",
        "besser",
        "am besten",
        "der beste"
      ],
      [
        "gern (unregelm.)",
        "lieber",
        "am liebsten",
        "–"
      ],
      [
        "viel (unregelm.)",
        "mehr",
        "am meisten",
        "die meisten"
      ]
    ],
    "examples": [
      [
        "Mein Bruder ist <strong>älter als</strong> ich, aber ich bin <strong>so groß wie</strong> er.",
        "أخي أكبر مني سناً، لكنني طويل مثله.",
        "als vs. so ... wie"
      ],
      [
        "Ich trinke <strong>lieber</strong> Tee als Kaffee, aber <strong>am liebsten</strong> trinke ich Wasser.",
        "أفضل شرب الشاي على القهوة، ولكن أكثر ما أحب شربه هو الماء.",
        "gern → lieber"
      ]
    ],
    "cloze": [
      [
        "1. Berlin ist viel",
        "größer",
        "als Köln. (groß – Komparativ)",
        "Umlaut: größer"
      ],
      [
        "2. Sara spricht",
        "so",
        "gut Deutsch wie ihre Lehrerin. (so / als)",
        "Gleichheit → so ... wie"
      ]
    ],
    "mc": [
      "Wie lautet der Komparativ von 'gut'?",
      [
        "guter",
        "besser",
        "am besten"
      ],
      1,
      "'gut' steigert unregelmäßig: gut – besser – am besten.",
      "صيغة المقارنة من gut هي besser."
    ]
  },
  {
    "id": "b2-partizipien-als-adjektive",
    "level": "B2",
    "category": "8. Adjektive / Deklination",
    "title": "Partizipien als Adjektive",
    "subtitle": "Partizip I (aktiv & gleichzeitig) vs. Partizip II (passiv & abgeschlossen) vor dem Nomen",
    "summaryDe": "Sowohl das Partizip I (Infinitiv + -d: lachend) als auch das Partizip II (gelernt, geöffnet) können wie Adjektive vor einem Nomen stehen und werden ganz normal dekliniert.",
    "summaryAr": "يمكن استخدام اسم الفاعل (Partizip I) واسم المفعول (Partizip II) كصفات قبل الاسم ويُصرّفان كأي صفة عادية.",
    "rule1": [
      "1. Partizip I (Infinitiv + -d): Aktiv & gleichzeitig",
      "Das schlafende Kind (= Das Kind, das gerade schläft). Die lachenden Schüler (= Die Schüler, die lachen).",
      "اسم الفاعل يدل على حدث نشط ومستمر في نفس الوقت."
    ],
    "rule2": [
      "2. Partizip II: Passiv & bereits abgeschlossen",
      "Das reparierte Auto (= Das Auto, das repariert wurde). Der geschriebene Brief (= Der Brief, der geschrieben worden ist).",
      "اسم المفعول يدل على حدث مكتمل أو مبني للمجهول."
    ],
    "tableHeaders": [
      "Form",
      "Bedeutung",
      "Beispiel vor dem Nomen"
    ],
    "tableRows": [
      [
        "Partizip I (kochend)",
        "aktiv, läuft gerade",
        "das kochende Wasser"
      ],
      [
        "Partizip II (gekocht)",
        "passiv, ist schon fertig",
        "das gekochte Ei"
      ]
    ],
    "examples": [
      [
        "Der <strong>ankommende</strong> Zug aus München hat fünf Minuten Verspätung.",
        "القطار القادم من ميونخ متأخر خمس دقائق.",
        "Partizip I (aktiv)"
      ],
      [
        "Die <strong>korrigierten</strong> Tests liegen auf dem Tisch.",
        "الاختبارات المصححة موضوعة على الطاولة.",
        "Partizip II (abgeschlossen)"
      ]
    ],
    "cloze": [
      [
        "1. Das",
        "weinende",
        "Baby wird von seiner Mutter getröstet. (weinen – Partizip I)",
        "aktiv: weinend + e"
      ],
      [
        "2. Ich habe das",
        "verlorene",
        "Handy wiedergefunden. (verlieren – Partizip II)",
        "passiv: verloren + e"
      ]
    ],
    "mc": [
      "Welche Form drückt eine bereits abgeschlossene Handlung aus?",
      [
        "das lesende Buch",
        "das gelesene Buch",
        "das lesene Buch"
      ],
      1,
      "Das Partizip II ('gelesen' + Endung '-e') beschreibt eine abgeschlossene Handlung.",
      "اسم المفعول gelesene يدل على حدث مكتمل."
    ]
  },
  {
    "id": "a1-zahlwoerter",
    "level": "A1",
    "category": "8. Adjektive / Deklination",
    "title": "Zahlwörter / Numeralia",
    "subtitle": "Kardinalzahlen (eins, zwei, hundert) und Ordinalzahlen (der erste, am zweiten...)",
    "summaryDe": "Kardinalzahlen geben eine Menge an (1, 2, 3...). Ordinalzahlen geben eine Reihenfolge oder ein Datum an: von 1 bis 19 mit '-t-', ab 20 mit '-st-'.",
    "summaryAr": "تدل الأعداد الأصلية على الكمية، بينما تدل الأعداد الترتيبية على الترتيب والتاريخ وتُصاغ بإضافة -t- حتى 19 و -st- من 20 فصاعداً.",
    "rule1": [
      "1. Ordinalzahlen 1 bis 19: Zahl + -t- + Adjektivendung",
      "Ausnahmen: der erste (1.), der dritte (3.), der siebte (7.), der achte (8.). Danach: der vierte, fünfte, neunzehnte.",
      "الأعداد الترتيبية من 1 إلى 19 تأخذ -t- (مع شذوذ 1, 3, 7, 8)."
    ],
    "rule2": [
      "2. Ordinalzahlen ab 20 & Datumsangabe",
      "Ab 20 mit '-st-': der zwanzigste, der dreißigste. Datum: Heute ist der erste Mai (Nominativ). Am zweiten Mai habe ich Geburtstag (Dativ → -en!).",
      "من 20 فصاعداً نضيف -st-، ومع التاريخ المسبوق بـ am نستخدم نهاية -en."
    ],
    "tableHeaders": [
      "Zahl",
      "Kardinalzahl",
      "Ordinalzahl (Nominativ)",
      "Datum nach 'am' (Dativ)"
    ],
    "tableRows": [
      [
        "1",
        "eins",
        "der erste",
        "am ersten"
      ],
      [
        "3",
        "drei",
        "der dritte",
        "am dritten"
      ],
      [
        "7",
        "sieben",
        "der siebte",
        "am siebten"
      ],
      [
        "20",
        "zwanzig",
        "der zwanzigste",
        "am zwanzigsten"
      ]
    ],
    "examples": [
      [
        "Heute ist der <strong>zehnte</strong> Oktober.",
        "اليوم هو العاشر من أكتوبر.",
        "Nominativ (-te)"
      ],
      [
        "Unser Kurs beginnt <strong>am fünfzehnten</strong> September.",
        "تبدأ دورتنا في الخامس عشر من سبتمبر.",
        "Dativ nach am (-ten)"
      ]
    ],
    "cloze": [
      [
        "1. Mein Geburtstag ist am",
        "dritten",
        "April. (3. – nach am)",
        "am + -ten"
      ],
      [
        "2. Wir wohnen im",
        "zweiten",
        "Stock. (2. – in + dem)",
        "Dativ → zweiten"
      ]
    ],
    "mc": [
      "Wie schreibt man 'am 21. Mai' in Worten?",
      [
        "am einundzwanzigte Mai",
        "am einundzwanzigsten Mai",
        "am einundzwanziger Mai"
      ],
      1,
      "Ab 20 steht '-st-' und nach 'am' (Dativ) die Endung '-en': am einundzwanzigsten Mai.",
      "من 20 فصاعداً نضيف -st- ومع am نضيف -en."
    ]
  },
  {
    "id": "b2-adjektivgruppen",
    "level": "B2",
    "category": "8. Adjektive / Deklination",
    "title": "Adjektivgruppen",
    "subtitle": "Adjektive mit festen Präpositionen (stolz auf, zufrieden mit, interessiert an...)",
    "summaryDe": "Genau wie Verben verbinden sich auch viele Adjektive mit einer festen Präposition und einem festen Kasus (z. B. stolz sein auf + Akk, zufrieden sein mit + Dat, interessiert sein an + Dat).",
    "summaryAr": "ترتبط صفات كثيرة بحروف جر ثابتة وحالات إعرابية محددة مثل stolz auf + Akk و zufrieden mit + Dat.",
    "rule1": [
      "1. Wichtige Adjektive mit Akkusativ",
      "stolz auf, böse auf, neidisch auf, gespannt auf, froh über, glücklich über, traurig über, bekannt für, dankbar für.",
      "صفات تأخذ حالة النصب: stolz auf, gespannt auf, froh über, dankbar für."
    ],
    "rule2": [
      "2. Wichtige Adjektive mit Dativ",
      "zufrieden mit, einverstanden mit, interessiert an, abhängig von, überzeugt von, enttäuscht von, beliebt bei, freundlich zu.",
      "صفات تأخذ حالة الجر: zufrieden mit, interessiert an, abhängig von, freundlich zu."
    ],
    "tableHeaders": [
      "Adjektiv + Präposition",
      "Kasus",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "stolz sein auf",
        "Akkusativ",
        "Die Eltern sind stolz auf ihren Sohn."
      ],
      [
        "zufrieden sein mit",
        "Dativ",
        "Ich bin mit meiner Note sehr zufrieden."
      ],
      [
        "interessiert sein an",
        "Dativ",
        "Er ist an einer Arbeitsstelle interessiert."
      ],
      [
        "dankbar sein für",
        "Akkusativ",
        "Wir sind Ihnen für die schnelle Hilfe dankbar."
      ]
    ],
    "examples": [
      [
        "Bist du mit dem Ergebnis deiner Prüfung <strong>zufrieden</strong>?",
        "هل أنت راضٍ عن نتيجة امتحانك؟",
        "zufrieden mit + Dat"
      ],
      [
        "Alle Kinder sind sehr <strong>gespannt auf</strong> die Ferien.",
        "جميع الأطفال متشوقون جداً للعطلة.",
        "gespannt auf + Akk"
      ]
    ],
    "cloze": [
      [
        "1. Wir sind sehr stolz",
        "auf",
        "unsere Leistungen. (stolz ___)",
        "auf + Akk"
      ],
      [
        "2. Der Lehrer ist mit",
        "den",
        "Schülern sehr zufrieden. (die Schüler – Dativ)",
        "mit + Dativ Pl."
      ]
    ],
    "mc": [
      "Welche Präposition gehört zu 'zufrieden'?",
      [
        "auf",
        "mit",
        "für"
      ],
      1,
      "Es heißt immer 'zufrieden sein mit + Dativ'.",
      "الصفة zufrieden تقترن دائماً بحرف الجر mit."
    ]
  },
  {
    "id": "a2-lokaladverbien",
    "level": "A2",
    "category": "9. Adverbien",
    "title": "Lokaladverbien",
    "subtitle": "Orts- und Richtungsangaben: hier, dort, da, oben, unten, links, rechts, hin und her",
    "summaryDe": "Lokaladverbien geben einen Ort (Wo?), eine Richtung (Wohin?) oder eine Herkunft (Woher?) an. Sie werden nicht dekliniert.",
    "summaryAr": "تحدد ظروف المكان الموقع أو الاتجاه أو المصدر ولا تتغير نهاياتها بالإعراب.",
    "rule1": [
      "1. Ort (Wo?): hier, dort, da, oben, unten, vorne, hinten, links, rechts, draußen, drinnen",
      "Hier wohne ich. Die Bibliothek ist oben links. Die Kinder spielen draußen.",
      "ظروف المكان الثابت: hier, dort, oben, unten, links, rechts, draußen, drinnen."
    ],
    "rule2": [
      "2. Richtung (Wohin? / Woher?): 'hin' vs. 'her'",
      "'hin' = vom Sprecher weg (Geh bitte dorthin!). 'her' = zum Sprecher hin (Komm bitte hierher!). dorthin, hierher, hinein, heraus, hinauf, herunter.",
      "hin تعني الابتعاد عن المتكلم، و her تعني الاقتراب نحو المتكلم."
    ],
    "tableHeaders": [
      "Frage",
      "Lokaladverbien",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Wo?",
        "hier, dort, oben, unten, draußen, drinnen",
        "Im Sommer sitzen wir gern draußen."
      ],
      [
        "Wohin? (weg)",
        "dorthin, hinein, hinaus, nach oben",
        "Ich fahre morgen dorthin."
      ],
      [
        "Woher? (her)",
        "hierher, von oben, von rechts",
        "Wie bist du hierher gekommen?"
      ]
    ],
    "examples": [
      [
        "Komm bitte schnell <strong>hierher</strong> und schau dir das an!",
        "تعال إلى هنا بسرعة وانظر إلى هذا!",
        "zum Sprecher → her"
      ],
      [
        "Gehen Sie an der Ampel nach <strong>links</strong> und dann geradeaus.",
        "اتجه يساراً عند إشارة المرور ثم إلى الأمام مباشرة.",
        "Richtung"
      ]
    ],
    "cloze": [
      [
        "1. Bitte komm mal kurz",
        "hierher",
        ", ich brauche deine Hilfe! (zum Sprecher)",
        "her = zum Sprecher"
      ],
      [
        "2. Es regnet, deshalb bleiben wir heute",
        "drinnen",
        ". (drinnen / draußen)",
        "im Haus → drinnen"
      ]
    ],
    "mc": [
      "Welches Adverb drückt eine Bewegung ZUM Sprecher aus?",
      [
        "dorthin",
        "hierher",
        "hinaus"
      ],
      1,
      "'her' bezeichnet immer die Richtung zum Sprecher hin ('hierher').",
      "المقطع her يدل على الاتجاه نحو المتكلم."
    ]
  },
  {
    "id": "a2-temporaladverbien",
    "level": "A2",
    "category": "9. Adverbien",
    "title": "Temporaladverbien",
    "subtitle": "Zeitpunkt (heute, gestern, morgen), Dauer (lange, immer) und Häufigkeit (oft, manchmal, nie)",
    "summaryDe": "Temporaladverbien geben an, wann etwas passiert, wie lange es dauert oder wie oft es sich wiederholt.",
    "summaryAr": "تحدد ظروف الزمان متى يحدث الفعل أو كم يستمر أو كم مرة يتكرر.",
    "rule1": [
      "1. Zeitpunkt: vorgestern – gestern – heute – morgen – übermorgen",
      "Außerdem: morgens, vormittags, mittags, nachmittags, abends, nachts, damals, bald, sofort, inzwischen, danach.",
      "ظروف تحديد الوقت: أمس، اليوم، غداً، صباحاً، مساءً، قريباً، فوراً."
    ],
    "rule2": [
      "2. Häufigkeit (von 100 % bis 0 %)",
      "immer (100 %) → meistens → oft / häufig → manchmal → selten → nie / niemals (0 %).",
      "ظروف التكرار من 100% إلى 0%: immer, meistens, oft, manchmal, selten, nie."
    ],
    "tableHeaders": [
      "Kategorie",
      "Adverbien",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Vergangenheit",
        "gestern, vorgestern, früher, damals",
        "Früher hatte ich kein Smartphone."
      ],
      [
        "Gegenwart",
        "heute, jetzt, gerade, momentan",
        "Gerade schreibe ich eine E-Mail."
      ],
      [
        "Zukunft",
        "morgen, übermorgen, bald, gleich",
        "Wir fangen gleich mit dem Unterricht an."
      ],
      [
        "Häufigkeit",
        "immer, oft, manchmal, selten, nie",
        "Er kommt nie zu spät."
      ]
    ],
    "examples": [
      [
        "<strong>Morgens</strong> trinke ich immer eine große Tasse Kaffee.",
        "في الصباح أشرب دائماً كوباً كبيراً من القهوة.",
        "jeden Morgen"
      ],
      [
        "Ich habe heute viel Arbeit, aber <strong>morgen</strong> habe ich frei.",
        "لديّ عمل كثير اليوم، لكن غداً لديّ عطلة.",
        "heute vs. morgen"
      ]
    ],
    "cloze": [
      [
        "1. Heute ist Montag, also war",
        "gestern",
        "Sonntag. (gestern / morgen)",
        "Tag davor"
      ],
      [
        "2. Sara ist sehr pünktlich – sie kommt",
        "nie",
        "zu spät. (immer / nie)",
        "0 % Häufigkeit"
      ]
    ],
    "mc": [
      "Welches Adverb bedeutet 'jeden Abend'?",
      [
        "gestern Abend",
        "abends",
        "heute Abend"
      ],
      1,
      "Adverbien auf '-s' (morgens, abends, montags) drücken eine regelmäßige Wiederholung aus.",
      "الظروف المنتهية بـ -s تدل على التكرار المنتظم."
    ]
  },
  {
    "id": "a2-modaladverbien",
    "level": "A2",
    "category": "9. Adverbien",
    "title": "Modaladverbien",
    "subtitle": "Art und Weise sowie Bewertung: gern, leider, hoffentlich, vielleicht, bestimmt, umsonst",
    "summaryDe": "Modaladverbien beschreiben, wie etwas geschieht oder wie der Sprecher eine Aussage bewertet (z. B. leider, hoffentlich, vielleicht, gern).",
    "summaryAr": "تصف ظروف الكيفية كيف يحدث الفعل أو رأي المتكلم فيه مثل gern و leider و hoffentlich و vielleicht.",
    "rule1": [
      "1. Art und Weise: gern, ungern, alleine, zusammen, gemeinsam, umsonst, vergebens",
      "Ich lerne gern Deutsch. Wir arbeiten zusammen. Der Eintritt ist heute umsonst (= kostenlos).",
      "ظروف الكيفية: بكل سرور، معاً، مجاناً."
    ],
    "rule2": [
      "2. Bewertung & Wahrscheinlichkeit: leider, hoffentlich, bestimmt, sicher, vielleicht, wahrscheinlich",
      "Hoffentlich scheint morgen die Sonne! Leider kann ich heute nicht kommen.",
      "ظروف التقييم والاحتمال: للأسف، نأمل، بالتأكيد، ربما."
    ],
    "tableHeaders": [
      "Adverb",
      "Bedeutung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "gern",
        "mit Freude / Vorliebe",
        "Ich lese gern deutsche Bücher."
      ],
      [
        "leider",
        "Bedauern",
        "Leider ist der Kurs schon voll."
      ],
      [
        "hoffentlich",
        "Wunsch / Hoffnung",
        "Hoffentlich bestehst du die Prüfung!"
      ],
      [
        "vielleicht",
        "Möglichkeit (ca. 50 %)",
        "Vielleicht fahren wir am Sonntag ans Meer."
      ]
    ],
    "examples": [
      [
        "<strong>Hoffentlich</strong> kommt der Zug heute pünktlich an!",
        "نأمل أن يصل القطار في الموعد اليوم!",
        "Hoffnung"
      ],
      [
        "<strong>Leider</strong> habe ich meine Brille zu Hause vergessen.",
        "للأسف نسيت نظارتي في المنزل.",
        "Bedauern"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Leider",
        "habe ich heute keine Zeit für einen Kaffee. (Leider / Hoffentlich)",
        "Bedauern"
      ],
      [
        "2. Ich spiele sehr",
        "gern",
        "Fußball mit meinen Freunden. (gern / vielleicht)",
        "Vorliebe"
      ]
    ],
    "mc": [
      "Welches Wort drückt eine Hoffnung aus?",
      [
        "leider",
        "hoffentlich",
        "umsonst"
      ],
      1,
      "'hoffentlich' drückt einen Wunsch oder eine Hoffnung aus.",
      "كلمة hoffentlich تعبر عن الأمل والتمني."
    ]
  },
  {
    "id": "b2-partikeln",
    "level": "B2",
    "category": "9. Adverbien",
    "title": "Partikeln",
    "subtitle": "Modalpartikeln (doch, mal, ja, eben, halt, denn, eigentlich) in der gesprochenen Sprache",
    "summaryDe": "Modalpartikeln (Würzwörter) sind im gesprochenen Deutsch extrem wichtig: Sie ändern nicht den sachlichen Inhalt, sondern verleihen dem Satz Emotion, Freundlichkeit, Überraschung oder Nachdruck.",
    "summaryAr": "تُعدّ جزيئات التعبير (Modalpartikeln) مهمة جداً في اللغة المحكية لأنها تضفي على الجملة مشاعر اللطف أو الدهشة أو التأكيد.",
    "rule1": [
      "1. 'mal', 'doch' und 'ja'",
      "'mal' macht Bitten lockerer (Hilf mir mal!). 'doch' erinnert an Bekanntes oder macht Imperative freundlicher (Komm doch rein! Das weißt du doch!). 'ja' drückt Überraschung aus (Du bist ja schon da!).",
      "mal لتلطيف الطلب، doch للتذكير أو الترحيب، و ja للتعبير عن الدهشة."
    ],
    "rule2": [
      "2. 'denn', 'eigentlich' und 'eben / halt'",
      "'denn' steht in Fragen aus Interesse (Woher kommst du denn?). 'eigentlich' leitet ein Thema locker ein (Hast du eigentlich Geschwister?). 'eben / halt' drückt aus, dass man etwas nicht ändern kann.",
      "denn في الأسئلة لإظهار الاهتمام، و eigentlich لتغيير الموضوع بلطف."
    ],
    "tableHeaders": [
      "Partikel",
      "Satzart / Funktion",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "mal",
        "freundliche Bitte / Aufforderung",
        "Kannst du mir mal deinen Stift leihen?"
      ],
      [
        "doch",
        "Erinnerung / freundliche Einladung",
        "Setz dich doch! Wir haben doch Zeit."
      ],
      [
        "ja",
        "Überraschung / Feststellung",
        "Das ist ja eine tolle Idee!"
      ],
      [
        "denn",
        "interessierte Rückfrage",
        "Wie spät ist es denn?"
      ]
    ],
    "examples": [
      [
        "Komm <strong>doch mal</strong> kurz her und schau dir das an!",
        "تعال إلى هنا للحظة من فضلك وانظر إلى هذا!",
        "doch + mal"
      ],
      [
        "Was machst du <strong>denn</strong> am Wochenende?",
        "ماذا ستفعل في عطلة نهاية الأسبوع؟",
        "Frage mit denn"
      ]
    ],
    "cloze": [
      [
        "1. Das weißt du",
        "doch",
        ", wir haben es gestern gelernt! (doch / denn)",
        "Erinnerung"
      ],
      [
        "2. Wie heißt du",
        "denn",
        "? (Interesse in einer Frage)",
        "Fragepartikel"
      ]
    ],
    "mc": [
      "Welche Partikel steht typischerweise in W-Fragen aus Interesse?",
      [
        "denn",
        "ja",
        "eben"
      ],
      0,
      "'denn' steht in Fragesätzen und macht die Frage freundlicher und interessierter.",
      "تُستخدم denn في الأسئلة لإظهار الاهتمام."
    ]
  },
  {
    "id": "a1-personalpronomen",
    "level": "A1",
    "category": "10. Pronomen / Fürwörter",
    "title": "Personalpronomen",
    "subtitle": "ich, du, er, sie, es, wir, ihr, sie, Sie im Nominativ, Akkusativ und Dativ",
    "summaryDe": "Personalpronomen ersetzen ein bereits bekanntes Nomen oder bezeichnen die Gesprächspartner. Sie ändern ihre Form je nach Kasus (Nominativ, Akkusativ, Dativ).",
    "summaryAr": "تحل الضمائر الشخصية محل الاسم المعروف أو تشير إلى المتكلم والمخاطب والغائب، وتتغير أشكالها حسب الحالة الإعرابية.",
    "rule1": [
      "1. Nominativ, Akkusativ und Dativ im Überblick",
      "Nominativ: ich, du, er, sie, es, wir, ihr, sie, Sie. Akkusativ: mich, dich, ihn, sie, es, uns, euch, sie, Sie. Dativ: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen.",
      "تصريف الضمائر في الحالات الثلاث: ich/mich/mir، du/dich/dir، er/ihn/ihm، sie/sie/ihr."
    ],
    "rule2": [
      "2. Pronomen richten sich nach dem grammatischen Geschlecht!",
      "Der Tisch → er/ihn/ihm; die Tasche → sie/sie/ihr; das Buch → es/es/ihm; die Bücher → sie/sie/ihnen.",
      "يتبع الضمير الجنس النحوي للاسم (der→er, die→sie, das→es)."
    ],
    "tableHeaders": [
      "Nominativ",
      "Akkusativ (Wen/Was?)",
      "Dativ (Wem?)"
    ],
    "tableRows": [
      [
        "ich",
        "mich",
        "mir"
      ],
      [
        "du",
        "dich",
        "dir"
      ],
      [
        "er / sie / es",
        "ihn / sie / es",
        "ihm / ihr / ihm"
      ],
      [
        "wir",
        "uns",
        "uns"
      ],
      [
        "ihr",
        "euch",
        "euch"
      ],
      [
        "sie / Sie",
        "sie / Sie",
        "ihnen / Ihnen"
      ]
    ],
    "examples": [
      [
        "Wo ist mein Schlüssel? – Ich habe <strong>ihn</strong> auf den Tisch gelegt.",
        "أين مفتاحي؟ – وضعته على الطاولة.",
        "der Schlüssel → ihn"
      ],
      [
        "Können Sie <strong>mir</strong> bitte helfen? – Ja, ich helfe <strong>Ihnen</strong> gern!",
        "هل يمكنك مساعدتي من فضلك؟ – نعم، أساعدك بكل سرور!",
        "helfen + Dativ"
      ]
    ],
    "cloze": [
      [
        "1. Wie geht es",
        "dir",
        "? – Danke, es geht mir sehr gut! (du – Dativ)",
        "du → dir"
      ],
      [
        "2. Ich kenne den Mann nicht. Kennst du",
        "ihn",
        "? (er – Akkusativ)",
        "er → ihn"
      ]
    ],
    "mc": [
      "Welche Form passt? 'Meine Schwester hat Geburtstag. Ich schenke ______ ein Buch.'",
      [
        "sie",
        "ihr",
        "ihm"
      ],
      1,
      "'schenken' verlangt für die Person den Dativ. Für 'sie' (Feminin Singular) lautet der Dativ 'ihr'.",
      "الضمير المؤنث في حالة Dativ هو ihr."
    ]
  },
  {
    "id": "b1-demonstrativpronomen",
    "level": "B1",
    "category": "10. Pronomen / Fürwörter",
    "title": "Demonstrativpronomen",
    "subtitle": "Betonte Pronomen ohne Nomen: der, die, das, denen & dieser, diese, dieses",
    "summaryDe": "Demonstrativpronomen stehen allein (ohne Nomen) und verweisen betont auf Personen oder Dinge. Im Dativ Plural heißt es 'denen' und im Genitiv 'dessen / deren'.",
    "summaryAr": "تقف ضمائر الإشارة بمفردها دون اسم لتشير بتأكيد إلى شخص أو شيء، وتكون في Dativ الجمع denen.",
    "rule1": [
      "1. 'der, die, das' als Demonstrativpronomen",
      "Kennst du Herrn Müller? – Nein, den kenne ich nicht. Hast du deine Freunde gefragt? – Ja, denen habe ich schon geschrieben.",
      "تُستخدم der, die, das كضمائر إشارة منفصلة، وفي Dativ الجمع تصبح denen."
    ],
    "rule2": [
      "2. 'dieser, diese, dieses' ohne Nomen",
      "Welchen Pullover nimmst du? – Ich nehme diesen hier.",
      "يمكن استخدام dieser/diese/dieses بمفردها للإشارة المباشرة."
    ],
    "tableHeaders": [
      "Kasus",
      "Maskulin",
      "Feminin",
      "Neutrum",
      "Plural"
    ],
    "tableRows": [
      [
        "Nominativ",
        "der / dieser",
        "die / diese",
        "das / dieses",
        "die / diese"
      ],
      [
        "Akkusativ",
        "den / diesen",
        "die / diese",
        "das / dieses",
        "die / diese"
      ],
      [
        "Dativ",
        "dem / diesem",
        "der / dieser",
        "dem / diesem",
        "denen (!) / diesen"
      ]
    ],
    "examples": [
      [
        "Wem gehört das Auto? – <strong>Dem</strong> dort drüben.",
        "لمن تعود هذه السيارة؟ – لذاك الشخص هناك.",
        "Dativ m"
      ],
      [
        "Wo sind meine Bücher? – <strong>Die</strong> liegen noch auf dem Tisch.",
        "أين كتبي؟ – إنها لا تزال على الطاولة.",
        "Plural"
      ]
    ],
    "cloze": [
      [
        "1. Kennst du die neuen Nachbarn? – Nein, mit",
        "denen",
        "habe ich noch nicht gesprochen. (Dativ Pl.)",
        "Dativ Plural"
      ],
      [
        "2. Welches Handy kaufst du? – Ich kaufe",
        "dieses",
        ". (das Handy – Akk n)",
        "Neutrum"
      ]
    ],
    "mc": [
      "Wie lautet das Demonstrativpronomen im Dativ Plural?",
      [
        "die",
        "den",
        "denen"
      ],
      2,
      "Als Pronomen ohne Nomen lautet der Dativ Plural 'denen'.",
      "ضمير الإشارة في حالة Dativ الجمع هو denen."
    ]
  },
  {
    "id": "b1-indefinitpronomen",
    "level": "B1",
    "category": "10. Pronomen / Fürwörter",
    "title": "Indefinitpronomen",
    "subtitle": "man, jemand, niemand, etwas, nichts, alles, einer/keiner",
    "summaryDe": "Indefinitpronomen stehen für nicht näher bestimmte Personen oder Sachen (z. B. man, jemand, niemand, etwas, nichts).",
    "summaryAr": "تُستخدم الضمائر غير المحددة للإشارة إلى أشخاص أو أشياء غير معينة مثل man و jemand و niemand و etwas و nichts.",
    "rule1": [
      "1. 'man' (allgemein: die Leute)",
      "'man' steht immer im Nominativ Singular mit der 3. Person Singular: In Deutschland spricht man Deutsch. Akkusativ: einen, Dativ: einem.",
      "الضمير man يُعامل دائماً معاملة المفرد الغائب (er/sie/es)."
    ],
    "rule2": [
      "2. Personen: 'jemand' / 'niemand' | Sachen: 'etwas' / 'nichts'",
      "Ist hier jemand? – Nein, hier ist niemand. Hast du etwas gehört? – Nein, ich habe nichts gehört.",
      "للأشخاص: jemand (أحد ما) و niemand (لا أحد). للأشياء: etwas (شيء ما) و nichts (لا شيء)."
    ],
    "tableHeaders": [
      "Pronomen",
      "Bezug",
      "Kasusformen",
      "Beispiel"
    ],
    "tableRows": [
      [
        "man",
        "Personen (allgemein)",
        "Nom: man, Akk: einen, Dat: einem",
        "Hier darf man nicht rauchen."
      ],
      [
        "jemand / niemand",
        "Person (unbekannt)",
        "Akk: jemanden, Dat: jemandem",
        "Ich habe jemanden gesehen."
      ],
      [
        "etwas / nichts",
        "Sache (unbestimmt)",
        "unveränderlich",
        "Möchtest du etwas trinken?"
      ]
    ],
    "examples": [
      [
        "Wenn <strong>man</strong> viel übt, macht <strong>man</strong> schnelle Fortschritte.",
        "عندما يتدرب المرء كثيراً يحقق تقدماً سريعاً.",
        "man + 3. Person Sg."
      ],
      [
        "War gestern <strong>jemand</strong> im Büro? – Nein, <strong>niemand</strong>.",
        "هل كان أحد في المكتب أمس؟ – لا، لا أحد.",
        "jemand vs. niemand"
      ]
    ],
    "cloze": [
      [
        "1. In der Bibliothek muss",
        "man",
        "leise sprechen. (man / mann)",
        "Pronomen mit einem n"
      ],
      [
        "2. Ich habe großen Hunger, ich möchte jetzt",
        "etwas",
        "essen. (etwas / nichts)",
        "Sache"
      ]
    ],
    "mc": [
      "Welches Verb passt zu 'man'?",
      [
        "Hier kann man gut lernen.",
        "Hier können man gut lernen.",
        "Hier kannst man gut lernen."
      ],
      0,
      "'man' verlangt immer die 3. Person Singular ('kann').",
      "الضمير man يأخذ دائماً تصريف المفرد الغائب."
    ]
  },
  {
    "id": "a2-reflexivpronomen",
    "level": "A2",
    "category": "10. Pronomen / Fürwörter",
    "title": "Reflexivpronomen",
    "subtitle": "mich, dich, sich, uns, euch, sich im Akkusativ und Dativ (mir, dir)",
    "summaryDe": "Reflexivpronomen beziehen sich auf das Subjekt des Satzes zurück. Nur in der 1. und 2. Person Singular unterscheidet man zwischen Akkusativ (mich, dich) und Dativ (mir, dir).",
    "summaryAr": "تعود الضمائر الانعكاسية على الفاعل، ويُفرّق بين النصب والجر فقط في المتكلم والمخاطب المفرد (mich/mir و dich/dir).",
    "rule1": [
      "1. Formen im Akkusativ und Dativ",
      "Akkusativ: mich, dich, sich, uns, euch, sich. Dativ: mir, dir, sich, uns, euch, sich.",
      "تصريف الضمائر الانعكاسية في النصب والجر."
    ],
    "rule2": [
      "2. Wann steht Dativ (mir / dir)?",
      "Wenn der Satz bereits ein Akkusativobjekt hat (z. B. einen Körperteil oder ein Kleidungsstück): Ich kämme mir (Dat) die Haare (Akk).",
      "نستخدم mir أو dir عندما يوجد مفعول به ثانٍ منصوب في الجملة."
    ],
    "tableHeaders": [
      "Person",
      "Akkusativ",
      "Dativ",
      "Beispiel"
    ],
    "tableRows": [
      [
        "ich",
        "mich",
        "mir",
        "Ich wasche mich. / Ich wasche mir das Gesicht."
      ],
      [
        "du",
        "dich",
        "dir",
        "Du ziehst dich an. / Du ziehst dir die Schuhe an."
      ],
      [
        "er/sie/es/sie/Sie",
        "sich",
        "sich",
        "Er rasiert sich."
      ],
      [
        "wir / ihr",
        "uns / euch",
        "uns / euch",
        "Wir beeilen uns."
      ]
    ],
    "examples": [
      [
        "Hast du <strong>dir</strong> schon die Hände gewaschen?",
        "هل غسلت يديك بالفعل؟",
        "Dativ dir + Akk"
      ],
      [
        "Wir setzen <strong>uns</strong> in die erste Reihe.",
        "نجلس في الصف الأول.",
        "Akkusativ uns"
      ]
    ],
    "cloze": [
      [
        "1. Ich kaufe",
        "mir",
        "morgen ein neues Wörterbuch. (ich – Dativ)",
        "Akk-Objekt vorhanden"
      ],
      [
        "2. Wann trefft ihr",
        "euch",
        "vor dem Kino? (ihr)",
        "ihr → euch"
      ]
    ],
    "mc": [
      "Welches Reflexivpronomen fehlt? 'Du musst ______ warm anziehen, es schneit!'",
      [
        "dir",
        "dich",
        "sich"
      ],
      1,
      "Ohne weiteres Akkusativobjekt ('sich anziehen') steht bei 'du' der Akkusativ 'dich'.",
      "بدون مفعول به ثانٍ نستخدم dich مع الضمير du."
    ]
  },
  {
    "ref": "b1-relativsaetze"
  },
  {
    "id": "b1-possessivpronomen",
    "level": "B1",
    "category": "10. Pronomen / Fürwörter",
    "title": "Possessivpronomen",
    "subtitle": "Besitzanzeigende Pronomen OHNE Nomen: meiner, meine, meines / deiner, deine, deines...",
    "summaryDe": "Steht das Possessivwort allein (ohne Nomen dahinter), wird es zum Possessivpronomen und erhält im Nominativ Maskulin '-er' (meiner) und im Nominativ/Akkusativ Neutrum '-es' (meines/meins).",
    "summaryAr": "عندما تقف أداة الملكية بمفردها دون اسم بعدها تصبح ضمير ملكية وتأخذ النهاية -er للمذكر و -es للمحايد.",
    "rule1": [
      "1. Unterschied: Possessivartikel vs. Possessivpronomen",
      "Mit Nomen (Artikel): Das ist mein Stift / mein Buch. Ohne Nomen (Pronomen): Das ist meiner / meines (meins)!",
      "مع الاسم: mein Stift / mein Buch، وبدون اسم: meiner / meines."
    ],
    "rule2": [
      "2. Deklination wie 'dieser / dieser / dieses'",
      "Maskulin: meiner (Nom), meinen (Akk), meinem (Dat). Feminin: meine, meine, meiner. Neutrum: meines, meines, meinem. Plural: meine, meine, meinen.",
      "تُصرّف ضمائر الملكية تماماً مثل dieser, diese, dieses."
    ],
    "tableHeaders": [
      "Genus",
      "Mit Nomen (Artikel)",
      "Ohne Nomen (Pronomen Nom.)",
      "Ohne Nomen (Pronomen Akk.)"
    ],
    "tableRows": [
      [
        "Maskulin (der Stift)",
        "Das ist mein Stift.",
        "Das ist meiner.",
        "Ich nehme meinen."
      ],
      [
        "Feminin (die Tasche)",
        "Das ist meine Tasche.",
        "Das ist meine.",
        "Ich nehme meine."
      ],
      [
        "Neutrum (das Handy)",
        "Das ist mein Handy.",
        "Das ist meines / meins.",
        "Ich nehme meines / meins."
      ],
      [
        "Plural (die Bücher)",
        "Das sind meine Bücher.",
        "Das sind meine.",
        "Ich nehme meine."
      ]
    ],
    "examples": [
      [
        "Wem gehört der Regenschirm? – Das ist <strong>meiner</strong>!",
        "لمن تعود هذه المظلة؟ – إنها لي!",
        "der Schirm → meiner"
      ],
      [
        "Hast du einen Kugelschreiber? – Nein, ich habe <strong>meinen</strong> vergessen.",
        "هل معك قلم؟ – لا، لقد نسيت قلمي.",
        "Akkusativ m → meinen"
      ]
    ],
    "cloze": [
      [
        "1. Ist das dein Auto? – Ja, das ist",
        "meines",
        ". (das Auto – Nom n)",
        "das Auto → meines"
      ],
      [
        "2. Mein Kaffee ist kalt, wie ist",
        "deiner",
        "? (der Kaffee – Nom m)",
        "der Kaffee → deiner"
      ]
    ],
    "mc": [
      "Welche Form passt? 'Ich habe keinen Stift. Kannst du mir ______ leihen?' (dein + der Stift, Akk.)",
      [
        "dein",
        "deiner",
        "deinen"
      ],
      2,
      "Ohne Nomen im Akkusativ Maskulin heißt es 'deinen'.",
      "بدون اسم في حالة النصب للمذكر نستخدم deinen."
    ]
  },
  {
    "id": "b1-pronomen-es",
    "level": "B1",
    "category": "10. Pronomen / Fürwörter",
    "title": "Pronomen ‚es‘",
    "subtitle": "Personalpronomen (das Kind → es), unpersönliches Subjekt (Es regnet) und Platzhalter",
    "summaryDe": "Das kleine Wort 'es' hat im Deutschen drei wichtige Aufgaben: 1) Es ersetzt ein neutrales Nomen, 2) es ist unpersönliches Subjekt bei Wetter, Uhrzeit und Befinden, 3) es dient als Platzhalter für Nebensätze.",
    "summaryAr": "للكلمة es ثلاث وظائف أساسية: ضمير للمحايد، وفاعل غير شخصي للطقس والوقت والحال، ونائب فاعل تمهيدي للجمل الجانبية.",
    "rule1": [
      "1. Unpersönliches Subjekt (Wetter, Uhrzeit, Befinden)",
      "Es regnet / schneit. Es ist 15 Uhr. Wie geht es dir? – Es geht mir gut.",
      "يُستخدم مع الطقس والساعة والسؤال عن الحال."
    ],
    "rule2": [
      "2. Platzhalter auf Position 1 (darf nicht im Mittelfeld stehen!)",
      "Es freut mich, dass du kommst. Stellt man ein anderes Wort auf Position 1, fällt das Platzhalter-'es' weg: Mich freut, dass du kommst!",
      "إذا جاء عنصر آخر في المركز الأول يُحذف الضمير التمهيدي es."
    ],
    "tableHeaders": [
      "Funktion",
      "Beispielsatz",
      "Hinweis"
    ],
    "tableRows": [
      [
        "Personalpronomen",
        "Wo ist das Buch? – Es liegt dort.",
        "ersetzt 'das Buch'"
      ],
      [
        "Wetter / Zeit / Zustand",
        "Es ist kalt. Es gibt viel Arbeit.",
        "obligatorisches Subjekt"
      ],
      [
        "Platzhalter Pos. 1",
        "Es ist schön, dich zu sehen.",
        "fällt weg bei Umstellung"
      ]
    ],
    "examples": [
      [
        "In unserer Stadt <strong>gibt es</strong> viele Parks und Museen.",
        "يوجد في مدينتنا العديد من الحدائق والمتاحف.",
        "es gibt + Akk"
      ],
      [
        "<strong>Es</strong> tut mir leid, dass ich zu spät komme.",
        "يؤسفني أنني تأخرت.",
        "Befinden / Bedauern"
      ]
    ],
    "cloze": [
      [
        "1. Wie spät ist",
        "es",
        "? – Es ist halb neun.",
        "Uhrzeit"
      ],
      [
        "2. Heute regnet",
        "es",
        "den ganzen Tag.",
        "Wetter"
      ]
    ],
    "mc": [
      "Was passiert mit dem Platzhalter-'es' in: 'Es ist wichtig, dass du lernst' → 'Wichtig ______'?",
      [
        "Wichtig es ist, dass du lernst.",
        "Wichtig ist, dass du lernst.",
        "Wichtig ist es, dass du lernst."
      ],
      1,
      "Das Platzhalter-'es' steht nur auf Position 1 und entfällt, wenn ein anderes Wort auf Position 1 rückt.",
      "يُحذف الضمير التمهيدي es إذا تصدر عنصر آخر الجملة."
    ]
  },
  {
    "id": "a2-praep-akkusativ",
    "level": "A2",
    "category": "11. Präpositionen",
    "title": "Präpositionen mit Akkusativ",
    "subtitle": "durch, für, gegen, ohne, um, bis (+ entlang)",
    "summaryDe": "Nach den Präpositionen 'durch, für, gegen, ohne, um, bis' steht das folgende Nomen oder Pronomen IMMER im Akkusativ.",
    "summaryAr": "بعد حروف الجر durch, für, gegen, ohne, um, bis يأتي الاسم أو الضمير دائماً في حالة النصب (Akkusativ).",
    "rule1": [
      "1. Die 6 wichtigsten Akkusativ-Präpositionen (Merkwort: FUDGE-O-B)",
      "für (Zweck/Empfänger), um (Uhrzeit / rund um), durch (Bewegung hindurch / Mittel), gegen (Widerstand / ca. Uhrzeit), ohne (Fehlen), bis (Endpunkt).",
      "حروف الجر الستة: für, um, durch, gegen, ohne, bis."
    ],
    "rule2": [
      "2. Verschmelzungen im Akkusativ",
      "für + das = fürs, durch + das = durchs, um + das = ums.",
      "الاختصارات: fürs, durchs, ums."
    ],
    "tableHeaders": [
      "Präposition",
      "Verwendung",
      "Beispielsatz (Akkusativ)"
    ],
    "tableRows": [
      [
        "für",
        "Empfänger, Zweck, Zeitraum",
        "Das Geschenk ist für meinen Vater."
      ],
      [
        "um",
        "Uhrzeit, kreisförmige Bewegung",
        "Der Kurs beginnt um 9 Uhr. Wir sitzen um den Tisch."
      ],
      [
        "durch",
        "Bewegung hindurch",
        "Wir spazieren durch den Park."
      ],
      [
        "gegen",
        "Kollision, Meinung, ungefähre Zeit",
        "Er fährt gegen einen Baum. Ich komme gegen 18 Uhr."
      ],
      [
        "ohne",
        "ohne etwas/jemanden",
        "Ich trinke Kaffee ohne Zucker."
      ]
    ],
    "examples": [
      [
        "Vielen Dank <strong>für</strong> <strong>deine</strong> schnelle Hilfe!",
        "شكراً جزيلاً على مساعدتك السريعة!",
        "für + Akk f"
      ],
      [
        "Ohne <strong>einen</strong> gültigen Pass kann man nicht fliegen.",
        "بدون جواز سفر ساري المفعول لا يمكن السفر بالطائرة.",
        "ohne + Akk m"
      ]
    ],
    "cloze": [
      [
        "1. Wir gehen am Sonntag durch",
        "den",
        "Wald spazieren. (der Wald)",
        "durch + Akk m"
      ],
      [
        "2. Dieses Buch ist für",
        "meinen",
        "jüngeren Bruder. (mein Bruder)",
        "für + Akk m"
      ]
    ],
    "mc": [
      "Welche Präposition verlangt IMMER den Akkusativ?",
      [
        "mit",
        "für",
        "bei"
      ],
      1,
      "'für' gehört zu den reinen Akkusativ-Präpositionen ('mit' und 'bei' stehen mit Dativ).",
      "حرف الجر für يتطلب دائماً حالة Akkusativ."
    ]
  },
  {
    "id": "a2-praep-dativ",
    "level": "A2",
    "category": "11. Präpositionen",
    "title": "Präpositionen mit Dativ",
    "subtitle": "aus, außer, bei, gegenüber, mit, nach, seit, von, zu",
    "summaryDe": "Nach den Präpositionen 'aus, außer, bei, gegenüber, mit, nach, seit, von, zu' steht das Nomen oder Pronomen IMMER im Dativ.",
    "summaryAr": "بعد حروف الجر aus, außer, bei, gegenüber, mit, nach, seit, von, zu يأتي الاسم أو الضمير دائماً في حالة الجر (Dativ).",
    "rule1": [
      "1. Die 9 Dativ-Präpositionen",
      "aus (Herkunft/Material), außer (Ausnahme), bei (Personen/Arbeitgeber/Nähe), gegenüber (vis-à-vis), mit (Begleitung/Transportmittel), nach (Richtung Städte/Länder & Zeit danach), seit (Zeitdauer ab Vergangenheit), von (Herkunft/Besitz), zu (Richtung Personen/Orte).",
      "حروف الجر التسعة: aus, außer, bei, gegenüber, mit, nach, seit, von, zu."
    ],
    "rule2": [
      "2. Wichtige Verschmelzungen im Dativ",
      "bei + dem = beim, von + dem = vom, zu + dem = zum, zu + der = zur.",
      "الاختصارات الشائعة: beim, vom, zum, zur."
    ],
    "tableHeaders": [
      "Präposition",
      "Verwendung",
      "Beispielsatz (Dativ)"
    ],
    "tableRows": [
      [
        "mit",
        "Verkehrsmittel / Begleitung",
        "Ich fahre mit dem Bus zur Schule."
      ],
      [
        "seit",
        "Beginn in Vergangenheit bis heute",
        "Er lernt seit einem Jahr Deutsch."
      ],
      [
        "bei",
        "Ort / Firma / Person",
        "Sie arbeitet bei einer deutschen Firma."
      ],
      [
        "zu",
        "Ziel (Person / Einrichtung)",
        "Ich gehe zum Arzt / zur Bank."
      ],
      [
        "aus / von",
        "Herkunft / Ausgangspunkt",
        "Er kommt aus Marokko / vom Bahnhof."
      ]
    ],
    "examples": [
      [
        "<strong>Seit</strong> <strong>einem</strong> Monat wohne ich <strong>bei</strong> <strong>meinem</strong> Onkel.",
        "منذ شهر وأنا أسكن عند عمي.",
        "seit + bei (Dativ)"
      ],
      [
        "Wir fahren <strong>mit der</strong> Straßenbahn <strong>zum</strong> Hauptbahnhof.",
        "نذهب بالترام إلى محطة القطار الرئيسية.",
        "mit + zu (Dativ)"
      ]
    ],
    "cloze": [
      [
        "1. Ich fahre jeden Morgen mit",
        "dem",
        "Zug nach Köln. (der Zug)",
        "mit + Dat m"
      ],
      [
        "2. Sara kommt",
        "aus",
        "Fes und lernt seit sechs Monaten Deutsch. (aus / nach)",
        "Herkunft → aus"
      ]
    ],
    "mc": [
      "Welche Verschmelzung ist richtig? 'Ich gehe ______ Post.' (zu + die Post)",
      [
        "zum Post",
        "zur Post",
        "beim Post"
      ],
      1,
      "'die Post' ist feminin; im Dativ wird 'zu + der' zu 'zur': zur Post.",
      "المؤنث die Post يأخذ في حالة الجر zur."
    ]
  },
  {
    "ref": "a2-wechselpraepositionen"
  },
  {
    "id": "b1-praep-genitiv",
    "level": "B1",
    "category": "11. Präpositionen",
    "title": "Präpositionen mit Genitiv",
    "subtitle": "während, wegen, trotz, statt / anstatt, außerhalb, innerhalb",
    "summaryDe": "In der Standardsprache und in Prüfungen (B1/B2) verlangen 'während, wegen, trotz, statt/anstatt, außerhalb, innerhalb' den Genitiv.",
    "summaryAr": "في اللغة الفصحى والامتحانات تتطلب حروف الجر während, wegen, trotz, statt, außerhalb, innerhalb حالة المضاف إليه (Genitiv).",
    "rule1": [
      "1. Bedeutung der wichtigsten Genitiv-Präpositionen",
      "während (zeitlich: gleichzeitig), wegen (kausal: Grund), trotz (konzessiv: Gegengrund), (an)statt (Alternative), außerhalb / innerhalb (räumlich/zeitlich).",
      "معاني حروف الجر: أثناء (während)، بسبب (wegen)، بالرغم من (trotz)، بدلاً من (statt)."
    ],
    "rule2": [
      "2. Genitivformen nach der Präposition",
      "Maskulin/Neutrum: wegen des Regens / wegen des Wetters. Feminin/Plural: trotz der Kälte / während der Ferien.",
      "في المذكر والمحايد نستخدم des + -s/-es، وفي المؤنث والجمع نستخدم der."
    ],
    "tableHeaders": [
      "Präposition",
      "Bedeutung",
      "Beispielsatz (Genitiv)"
    ],
    "tableRows": [
      [
        "wegen",
        "Grund (kausal)",
        "Wegen des schlechten Wetters bleiben wir zu Hause."
      ],
      [
        "trotz",
        "Widerspruch (konzessiv)",
        "Trotz seiner Erkältung geht er zur Arbeit."
      ],
      [
        "während",
        "Gleichzeitigkeit (temporal)",
        "Während des Unterrichts darf man nicht telefonieren."
      ],
      [
        "(an)statt",
        "Ersatz / Alternative",
        "Statt eines Kaffees trinke ich heute Tee."
      ]
    ],
    "examples": [
      [
        "<strong>Während der</strong> Sommerferien fahren viele Familien ans Meer.",
        "خلال العطلة الصيفية تسافر عائلات كثيرة إلى البحر.",
        "während + Gen Pl."
      ],
      [
        "<strong>Trotz des</strong> Staus kamen wir noch pünktlich an.",
        "بالرغم من الازدحام وصلنا في الموعد.",
        "trotz + Gen m"
      ]
    ],
    "cloze": [
      [
        "1. Wegen",
        "des",
        "starken Regens fiel das Fußballspiel aus. (der Regen)",
        "Genitiv m"
      ],
      [
        "2.",
        "Trotz",
        "der schwierigen Fragen haben alle bestanden. (Trotz / Wegen)",
        "Gegengrund → Trotz"
      ]
    ],
    "mc": [
      "Welche Form passt? 'Während ______ Prüfung herrscht absolute Ruhe.' (die Prüfung)",
      [
        "der",
        "des",
        "den"
      ],
      0,
      "'die Prüfung' ist feminin; im Genitiv lautet der Artikel 'der': während der Prüfung.",
      "المؤنث في حالة Genitiv يأخذ الأداة der."
    ]
  },
  {
    "id": "a2-lokale-praepositionen",
    "level": "A2",
    "category": "11. Präpositionen",
    "title": "Lokale Präpositionen",
    "subtitle": "Orte, Länder, Städte, Gebäude und Personen: in, nach, zu, bei, an, auf, aus, von",
    "summaryDe": "Lokale Präpositionen antworten auf die drei wichtigen Ortsfragen: Wo? (Position), Wohin? (Richtung) und Woher? (Herkunft).",
    "summaryAr": "تجيب حروف الجر المكانية عن الأسئلة الثلاثة: Wo? (المكان)، Wohin? (الاتجاه)، و Woher? (المصدر).",
    "rule1": [
      "1. Länder und Städte (Wo? Wohin? Woher?)",
      "Ohne Artikel (Köln, Deutschland, Marokko): Wo? → in (in Köln); Wohin? → nach (nach Köln); Woher? → aus (aus Köln). Mit Artikel (die Schweiz, die Türkei, die USA): Wo? → in + Dativ (in der Schweiz); Wohin? → in + Akkusativ (in die Schweiz).",
      "المدن والدول بدون أداة: in للمكان، nach للاتجاه، aus للمصدر. والدول بأداة: in + Dat للمكان و in + Akk للاتجاه."
    ],
    "rule2": [
      "2. Personen & Geschäfte / Gebäude",
      "Personen (Arzt, Freund, Friseur): Wo? → bei + Dat (beim Arzt); Wohin? → zu + Dat (zum Arzt); Woher? → von + Dat (vom Arzt). Geschlossene Räume (Supermarkt, Kino): Wo? → im; Wohin? → ins; Woher? → aus dem.",
      "مع الأشخاص: bei للمكان، zu للاتجاه، von للمصدر."
    ],
    "tableHeaders": [
      "Ziel / Ort",
      "Wo? (Dativ)",
      "Wohin?",
      "Woher? (Dativ)"
    ],
    "tableRows": [
      [
        "Stadt / Land (ohne Art.)",
        "in Berlin / in Marokko",
        "nach Berlin / nach Marokko",
        "aus Berlin / aus Marokko"
      ],
      [
        "Land (mit Artikel)",
        "in der Schweiz / in den USA",
        "in die Schweiz / in die USA",
        "aus der Schweiz / aus den USA"
      ],
      [
        "Personen / Arzt",
        "beim Arzt / bei Sara",
        "zum Arzt / zu Sara",
        "vom Arzt / von Sara"
      ],
      [
        "Gebäude / Raum",
        "im Supermarkt / in der Schule",
        "ins Kino / in die Schule",
        "aus dem Kino / aus der Schule"
      ]
    ],
    "examples": [
      [
        "Ich bin gerade <strong>beim</strong> Arzt und gehe danach <strong>zur</strong> Apotheke.",
        "أنا الآن عند الطبيب وسأذهب بعد ذلك إلى الصيدلية.",
        "bei + zu"
      ],
      [
        "Meine Tante lebt <strong>in den</strong> Niederlanden.",
        "تعيش عمتي في هولندا.",
        "Plural-Land → in den"
      ]
    ],
    "cloze": [
      [
        "1. Wir fliegen nächsten Monat",
        "nach",
        "Deutschland. (Wohin?)",
        "Land ohne Artikel"
      ],
      [
        "2. Kommst du gerade",
        "vom",
        "Zahnarzt? (von + dem)",
        "Woher Person → vom"
      ]
    ],
    "mc": [
      "Welche Kombination für 'die Türkei' ist richtig?",
      [
        "Ich fahre nach Türkei.",
        "Ich fliege in die Türkei.",
        "Ich wohne in die Türkei."
      ],
      1,
      "Bei 'die Türkei' steht auf die Frage 'Wohin?' 'in + Akkusativ' → in die Türkei.",
      "مع die Türkei نستخدم في الاتجاه in die Türkei."
    ]
  },
  {
    "id": "a2-temporale-praepositionen",
    "level": "A2",
    "category": "11. Präpositionen",
    "title": "Temporale Präpositionen",
    "subtitle": "Uhrzeiten (um), Tage/Tageszeiten (am), Monate/Jahreszeiten (im), Dauer (seit, vor, von...bis, ab)",
    "summaryDe": "Temporale Präpositionen geben einen genauen Zeitpunkt oder eine Zeitdauer an: um (Uhrzeit), am (Tage/Datum), im (Monate/Jahreszeiten).",
    "summaryAr": "تحدد حروف الجر الزمنية الوقت أو المدة: um للساعات، و am للأيام والتواريخ، و im للشهور والفصول.",
    "rule1": [
      "1. Die drei Grundregeln: um – am – im",
      "um + Uhrzeit (um 8 Uhr). am + Wochentag / Tageszeit / Datum (am Montag, am Abend, am 1. Mai – Ausnahme: in der Nacht!). im + Monat / Jahreszeit / Jahr (im Januar, im Sommer, im Jahr 2026).",
      "um مع الساعة، am مع الأيام وأجزاء اليوم والتاريخ، im مع الشهور والفصول."
    ],
    "rule2": [
      "2. 'seit' vs. 'vor' und 'von ... bis' / 'ab'",
      "'seit + Dativ': begann in der Vergangenheit und dauert noch an (Ich lerne seit 6 Monaten Deutsch). 'vor + Dativ': abgeschlossenes Ereignis in der Vergangenheit (Vor 6 Monaten bin ich angekommen).",
      "seit للحدث المستمر حتى الآن، و vor للحدث المنتهي في الماضي."
    ],
    "tableHeaders": [
      "Präposition",
      "Verwendung",
      "Beispiel"
    ],
    "tableRows": [
      [
        "um",
        "Uhrzeit",
        "Der Film beginnt um 20:15 Uhr."
      ],
      [
        "am (an + dem)",
        "Wochentag, Tageszeit, Datum",
        "Am Samstag fahren wir ans Meer."
      ],
      [
        "im (in + dem)",
        "Monat, Jahreszeit",
        "Im Winter schneit es oft."
      ],
      [
        "seit (+ Dativ)",
        "Dauer bis jetzt",
        "Wir wohnen seit zwei Jahren hier."
      ],
      [
        "vor (+ Dativ)",
        "Zeitpunkt in der Vergangenheit",
        "Vor zwei Jahren sind wir umgezogen."
      ]
    ],
    "examples": [
      [
        "<strong>Am</strong> Montag <strong>um</strong> 9:00 Uhr beginnt unser neuer Kurs.",
        "يوم الاثنين الساعة 9:00 تبدأ دورتنا الجديدة.",
        "Tag + Uhrzeit"
      ],
      [
        "<strong>Im</strong> August ist es in Marokko sehr warm.",
        "في شهر أغسطس يكون الجو دافئاً جداً في المغرب.",
        "Monat → im"
      ]
    ],
    "cloze": [
      [
        "1. Der Zug fährt genau",
        "um",
        "14:30 Uhr ab. (um / am / im)",
        "Uhrzeit → um"
      ],
      [
        "2. Ich lerne schon",
        "seit",
        "einem Jahr bei GoGermany. (seit / vor)",
        "dauert noch an"
      ]
    ],
    "mc": [
      "Welche Präposition steht bei Tageszeiten mit Ausnahme von 'Nacht'?",
      [
        "um",
        "am",
        "im"
      ],
      1,
      "Es heißt 'am Morgen, am Mittag, am Nachmittag, am Abend' (aber: 'in der Nacht').",
      "نستخدم am مع أجزاء اليوم ما عدا الليل فنقول in der Nacht."
    ]
  },
  {
    "id": "a1-fragewoerter",
    "level": "A1",
    "category": "12. Fragewörter",
    "title": "Fragewörter (W-Fragen & Ja/Nein-Fragen)",
    "subtitle": "Wer? Was? Wo? Wohin? Woher? Wann? Wie? Warum? Welcher? Wessen?",
    "summaryDe": "In W-Fragen steht das Fragewort auf Position 1 und das konjugierte Verb direkt auf Position 2. In Entscheidungsfragen (Ja/Nein-Fragen) steht das Verb auf Position 1.",
    "summaryAr": "في الأسئلة التي تبدأ بأداة استفهام تأتي الأداة في المركز الأول والفعل في المركز الثاني، وفي أسئلة نعم/لا يأتي الفعل في المركز الأول.",
    "rule1": [
      "1. Die wichtigsten W-Fragewörter",
      "Wer? (Person Nom), Wen? (Person Akk), Wem? (Person Dat), Wessen? (Besitz Gen), Was? (Sache), Wo? (Ort), Wohin? (Richtung), Woher? (Herkunft), Wann? (Zeit), Warum? (Grund), Wie? (Art/Weise).",
      "أهم أدوات الاستفهام: Wer, Wen, Wem, Wessen, Was, Wo, Wohin, Woher, Wann, Warum, Wie."
    ],
    "rule2": [
      "2. Zusammensetzungen mit 'Wie'",
      "Wie alt? Wie viel? Wie viele? Wie lange? Wie oft? Wie spät? Wie weit?",
      "تركيبات مع Wie: كم العمر، كم الكمية، كم العدد، كم المدة، كم مرة، كم الساعة."
    ],
    "tableHeaders": [
      "Fragewort",
      "Fragt nach...",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Wer / Wen / Wem?",
        "Person (Nom / Akk / Dat)",
        "Wer ist das? / Wen suchst du? / Wem hilfst du?"
      ],
      [
        "Wo / Wohin / Woher?",
        "Ort / Richtung / Herkunft",
        "Wo wohnst du? / Wohin gehst du? / Woher kommst du?"
      ],
      [
        "Wann / Wie lange?",
        "Zeitpunkt / Zeitdauer",
        "Wann beginnt der Kurs? / Wie lange dauert er?"
      ],
      [
        "Warum / Wozu?",
        "Grund / Zweck",
        "Warum lernst du Deutsch?"
      ]
    ],
    "examples": [
      [
        "<strong>Woher</strong> kommen Sie und <strong>wo</strong> wohnen Sie jetzt?",
        "من أين حضرتك وأين تسكن الآن؟",
        "Woher vs. Wo"
      ],
      [
        "<strong>Wie viele</strong> Geschwister hast du? – Ich habe zwei Brüder.",
        "كم عدد إخوتك؟ – لديّ أخوان.",
        "Wie viele + Plural"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Wohin",
        "fährst du im Urlaub? – Nach Berlin. (Wo / Wohin / Woher)",
        "Richtung → Wohin"
      ],
      [
        "2.",
        "Wem",
        "gehört dieses Wörterbuch? – Mir! (Wer / Wen / Wem)",
        "gehören + Dativ"
      ]
    ],
    "mc": [
      "Welches Fragewort fragt nach dem Besitzer (Genitiv)?",
      [
        "Wem?",
        "Wessen?",
        "Wen?"
      ],
      1,
      "'Wessen?' fragt nach dem Besitz (Wessen Auto ist das? – Das ist Saras Auto).",
      "أداة الاستفهام Wessen? تسأل عن الملكية."
    ]
  },
  {
    "id": "a2-kasus-vier-faelle",
    "level": "A2",
    "category": "13. Kasus / 4 Fälle",
    "title": "Kasus / 4 Fälle",
    "subtitle": "Nominativ, Genitiv, Dativ und Akkusativ im direkten Vergleich",
    "summaryDe": "Die deutsche Sprache kennt vier Fälle (Kasus): Nominativ (Wer/Was?), Genitiv (Wessen?), Dativ (Wem?) und Akkusativ (Wen/Was?). Sie zeigen die grammatische Rolle jedes Nomens im Satz.",
    "summaryAr": "تحتوي اللغة الألمانية على أربع حالات إعرابية (Nominativ, Genitiv, Dativ, Akkusativ) تحدد وظيفة كل اسم في الجملة.",
    "rule1": [
      "1. Die 4 Kontrollfragen",
      "1. Nominativ = Wer oder was? (Subjekt). 2. Genitiv = Wessen? (Besitz). 3. Dativ = Wem? (indirektes Objekt). 4. Akkusativ = Wen oder was? (direktes Objekt).",
      "أسئلة الفحص الأربعة: Wer/Was للرفع، Wessen للمضاف إليه، Wem للجر، Wen/Was للنصب."
    ],
    "rule2": [
      "2. Komplette Artikel-Matrix (bestimmt / unbestimmt)",
      "Nur im Maskulinum unterscheiden sich alle 4 Fälle deutlich: der – des – dem – den (bzw. ein – eines – einem – einen).",
      "في المذكر تختلف الأدوات بوضوح في الحالات الأربع: der – des – dem – den."
    ],
    "tableHeaders": [
      "Kasus (Frage)",
      "Maskulin",
      "Feminin",
      "Neutrum",
      "Plural"
    ],
    "tableRows": [
      [
        "1. Nominativ (Wer/Was?)",
        "der / ein",
        "die / eine",
        "das / ein",
        "die / meine"
      ],
      [
        "2. Genitiv (Wessen?)",
        "des / eines (+s)",
        "der / einer",
        "des / eines (+s)",
        "der / meiner"
      ],
      [
        "3. Dativ (Wem?)",
        "dem / einem",
        "der / einer",
        "dem / einem",
        "den / meinen (+n)"
      ],
      [
        "4. Akkusativ (Wen/Was?)",
        "den / einen",
        "die / eine",
        "das / ein",
        "die / meine"
      ]
    ],
    "examples": [
      [
        "<strong>Der Lehrer</strong> (Nom) gibt <strong>dem Schüler</strong> (Dat) <strong>den Stift</strong> (Akk) <strong>des Direktors</strong> (Gen).",
        "يعطي المعلم الطالب قلم المدير.",
        "Alle 4 Kasus in einem Satz!"
      ],
      [
        "<strong>Die Mutter</strong> (Nom) kauft <strong>ihrem Kind</strong> (Dat) <strong>ein Eis</strong> (Akk).",
        "تشتري الأم لطفلها مثلجات.",
        "Nom + Dat + Akk"
      ]
    ],
    "cloze": [
      [
        "1. Der Vater schenkt",
        "seinem",
        "Sohn ein Fahrrad. (Dativ Maskulin)",
        "Wem? → Dativ m"
      ],
      [
        "2. Ich habe",
        "den",
        "Film gestern im Kino gesehen. (Akkusativ Maskulin)",
        "Wen/Was? → Akk m"
      ]
    ],
    "mc": [
      "In welchem Kasus steht 'den Kindern' in: 'Ich lese den Kindern eine Geschichte vor'?",
      [
        "Nominativ",
        "Dativ Plural",
        "Akkusativ Plural"
      ],
      1,
      "'den' + Nomen mit '-n' ('Kindern') ist das eindeutige Zeichen für den Dativ Plural.",
      "الأداة den مع إضافة -n للاسم علامة أكيدة على Dativ الجمع."
    ]
  },
  {
    "id": "a1-negation",
    "level": "A1",
    "category": "14. Negation / Verneinung",
    "title": "Negation / Verneinung",
    "subtitle": "Wann benutzt man 'kein' und wann 'nicht'? + Position von 'nicht' im Satz",
    "summaryDe": "Im Deutschen verneint man entweder mit 'kein-' (vor Nomen ohne Artikel oder mit unbestimmtem Artikel) oder mit 'nicht' (Verben, Adjektive, Adverbien, Eigennamen und Nomen mit bestimmtem Artikel).",
    "summaryAr": "للنفي في الألمانية نستخدم kein قبل الأسماء النكرة، و nicht لنفي الأفعال والصفات والأسماء المعرفة وأسماء العلم.",
    "rule1": [
      "1. Wann benutzt man 'kein, keine, keinen...'?",
      "Vor Nomen mit 'ein/eine' oder Nullartikel: Hast du ein Auto? – Nein, ich habe kein Auto. Hast du Zeit? – Nein, ich habe keine Zeit.",
      "تُستخدم kein لنفي الاسم المسبوق بـ ein أو بدون أداة، وتأخذ نفس نهايات ein."
    ],
    "rule2": [
      "2. Wann benutzt man 'nicht' und wo steht es?",
      "Bei Verben, Adjektiven, Eigennamen und bestimmtem Artikel: Das Buch ist nicht teuer. Ich kenne den Mann nicht. 'nicht' steht vor Adjektiven/Präpositionen, aber am Ende vor dem zweiten Verbteil!",
      "تُستخدم nicht لنفي الأفعال والصفات والمعارف، وتأتي قبل الصفة أو حرف الجر أو في نهاية الجملة."
    ],
    "tableHeaders": [
      "Typ",
      "Positiver Satz",
      "Negierter Satz"
    ],
    "tableRows": [
      [
        "Nomen (unbestimmt)",
        "Ich habe einen Bruder.",
        "Ich habe keinen Bruder."
      ],
      [
        "Nomen (Nullartikel)",
        "Wir haben heute Unterricht.",
        "Wir haben heute keinen Unterricht."
      ],
      [
        "Adjektiv / Adverb",
        "Der Kaffee ist heiß.",
        "Der Kaffee ist nicht heiß."
      ],
      [
        "Verb / Best. Artikel",
        "Ich kaufe das Auto.",
        "Ich kaufe das Auto nicht."
      ]
    ],
    "examples": [
      [
        "Heute habe ich <strong>keine</strong> Hausaufgaben und muss <strong>nicht</strong> arbeiten.",
        "اليوم ليس لديّ واجبات منزلية ولا يجب أن أعمل.",
        "keine vs. nicht"
      ],
      [
        "Sara wohnt <strong>nicht</strong> in Berlin, sondern in Köln.",
        "سارة لا تسكن في برلين، بل في كولن.",
        "nicht vor Ortsangabe"
      ]
    ],
    "cloze": [
      [
        "1. Ich trinke morgens",
        "keinen",
        "Kaffee, ich trinke lieber Tee. (der Kaffee)",
        "Nomen ohne Art. → keinen"
      ],
      [
        "2. Warum kommst du heute",
        "nicht",
        "zum Unterricht? (nicht / kein)",
        "Verb verneinen → nicht"
      ]
    ],
    "mc": [
      "Welche Verneinung ist richtig? 'Entschuldigung, ich habe ______ Kleingeld.'",
      [
        "nicht",
        "kein",
        "keine"
      ],
      1,
      "'das Kleingeld' steht ohne Artikel → man verneint mit 'kein': kein Kleingeld.",
      "الاسم المحايد بدون أداة يُنفى بـ kein."
    ]
  },
  {
    "id": "b2-attribute",
    "level": "B2",
    "category": "15. Attribute",
    "title": "Attribute (Links- und Rechtsattribute)",
    "subtitle": "Nomen näher bestimmen: Adjektive, Partizipien, Genitivattribute, Präpositionalattribute & Relativsätze",
    "summaryDe": "Attribute sind Beifügungen zu einem Nomen (Nomen-Erweiterungen). Sie stehen entweder VOR dem Nomen (Linksattribute: Artikel, Adjektive, Partizipien) oder NACH dem Nomen (Rechtsattribute: Genitiv, Präpositionen, Relativsätze).",
    "summaryAr": "الصفات والمكملات الاسمية (Attribute) تصف الاسم بدقة وتقع إما قبله (كالصفات وأسماء الفاعل) أو بعده (كالمضاف إليه وجمل الوصل).",
    "rule1": [
      "1. Linksattribute (vor dem Nomen)",
      "Artikel + Adjektiv + Partizip: Der fleißige Schüler; das gestern gekaufte Buch (erweitertes Partizipialattribut im B2-Stil).",
      "تقع قبل الاسم: الصفة أو اسم الفاعل أو اسم المفعول."
    ],
    "rule2": [
      "2. Rechtsattribute (nach dem Nomen)",
      "Genitivattribut: das Auto meines Vaters. Präpositionalattribut: die Angst vor der Prüfung. Relativsatz: der Mann, der dort steht.",
      "تقع بعد الاسم: المضاف إليه أو جار ومجرور أو جملة وصل."
    ],
    "tableHeaders": [
      "Attribut-Art",
      "Position",
      "Beispiel (Nomen = 'der Brief')"
    ],
    "tableRows": [
      [
        "Adjektivattribut",
        "vor dem Nomen",
        "der lange Brief"
      ],
      [
        "Partizipialattribut",
        "vor dem Nomen",
        "der gestern geschriebene Brief"
      ],
      [
        "Genitivattribut",
        "nach dem Nomen",
        "der Brief meiner Schwester"
      ],
      [
        "Präpositionalattribut",
        "nach dem Nomen",
        "der Brief an meinen Lehrer"
      ],
      [
        "Relativsatz",
        "nach dem Nomen",
        "der Brief, den ich gestern erhalten habe"
      ]
    ],
    "examples": [
      [
        "Die <strong>vor zwei Tagen angekommene</strong> E-Mail wurde schon beantwortet.",
        "تم الرد بالفعل على البريد الإلكتروني الذي وصل قبل يومين.",
        "Linksattribut (Partizip II)"
      ],
      [
        "Das Interesse <strong>an deutschen Sprachkursen</strong> steigt ständig.",
        "الاهتمام بدورات اللغة الألمانية يزداد باستمرار.",
        "Präpositionalattribut"
      ]
    ],
    "cloze": [
      [
        "1. Das",
        "gestern",
        "gekochte Essen schmeckt noch sehr gut. (Linksattribut)",
        "Partizipialattribut"
      ],
      [
        "2. Die Freude",
        "über",
        "den Erfolg war bei allen groß. (Freude ___ + Akk)",
        "Präpositionalattribut"
      ]
    ],
    "mc": [
      "Welches Beispiel zeigt ein Rechtsattribut?",
      [
        "der schnelle Zug",
        "der Zug nach Frankfurt",
        "der ankommende Zug"
      ],
      1,
      "'nach Frankfurt' steht rechts hinter dem Bezugsnomen 'der Zug' (Präpositionalattribut).",
      "الجار والمجرور nach Frankfurt يأتي بعد الاسم كـ Rechtsattribut."
    ]
  },
  {
    "id": "a1-satzarten",
    "level": "A1",
    "category": "16. Satzlehre • Grundlagen",
    "title": "Satzarten",
    "subtitle": "Aussagesatz, W-Frage, Ja/Nein-Frage und Aufforderungssatz (Imperativ)",
    "summaryDe": "Im Deutschen bestimmt die Position des konjugierten Verbs die Satzart: Position 2 im Aussagesatz und in der W-Frage, Position 1 in der Ja/Nein-Frage und im Aufforderungssatz.",
    "summaryAr": "يحدد موقع الفعل المصرف نوع الجملة في الألمانية: المركز الثاني في الجملة الخبرية وسؤال الاستفهام، والمركز الأول في سؤال نعم/لا وصيغة الأمر.",
    "rule1": [
      "1. Verb auf Position 2 (Aussagesatz & W-Frage)",
      "Aussagesatz: Ich lerne heute Deutsch. / Heute lerne ich Deutsch. W-Frage: Wann lernst du Deutsch?",
      "الفعل المصرف في المركز الثاني في الجملة الخبرية وسؤال أداة الاستفهام."
    ],
    "rule2": [
      "2. Verb auf Position 1 (Ja/Nein-Frage & Imperativ)",
      "Ja/Nein-Frage: Lernst du heute Deutsch? – Ja, ich lerne Deutsch. Imperativ: Lern bitte Deutsch!",
      "الفعل المصرف في المركز الأول في سؤال نعم/لا وجملة الأمر."
    ],
    "tableHeaders": [
      "Satzart",
      "Position 1",
      "Position 2 (Verb!)",
      "Rest des Satzes"
    ],
    "tableRows": [
      [
        "Aussagesatz (Subjekt vorn)",
        "Wir",
        "fahren",
        "morgen nach Berlin."
      ],
      [
        "Aussagesatz (Zeit vorn)",
        "Morgen",
        "fahren",
        "wir nach Berlin. (!)"
      ],
      [
        "W-Frage",
        "Wann",
        "fahrt",
        "ihr nach Berlin?"
      ],
      [
        "Ja/Nein-Frage",
        "Fahrt",
        "ihr",
        "morgen nach Berlin?"
      ],
      [
        "Aufforderungssatz",
        "Fahrt",
        "bitte",
        "vorsichtig!"
      ]
    ],
    "examples": [
      [
        "<strong>Am Wochenende</strong> <strong>besuchen</strong> wir unsere Freunde.",
        "في عطلة نهاية الأسبوع نزور أصدقاءنا.",
        "Inversion: Verb Pos. 2"
      ],
      [
        "<strong>Hast</strong> du morgen Zeit für einen Kaffee?",
        "هل لديك وقت غداً لشرب القهوة؟",
        "Ja/Nein → Verb Pos. 1"
      ]
    ],
    "cloze": [
      [
        "1. Heute",
        "habe",
        "ich leider keine Zeit. (haben – ich)",
        "Verb auf Pos. 2"
      ],
      [
        "2.",
        "Kommst",
        "du morgen auch zum Kurs? (kommen – du)",
        "Ja/Nein-Frage → Pos. 1"
      ]
    ],
    "mc": [
      "Welche Satzstellung ist richtig, wenn 'Morgen' auf Position 1 steht?",
      [
        "Morgen ich gehe ins Kino.",
        "Morgen gehe ich ins Kino.",
        "Morgen ins Kino gehe ich."
      ],
      1,
      "Das konjugierte Verb bleibt IMMER auf Position 2 ('Morgen gehe ich...').",
      "يبقى الفعل المصرف دائماً في المركز الثاني."
    ]
  },
  {
    "id": "a2-konjunktionen",
    "level": "A2",
    "category": "16. Satzlehre • Grundlagen",
    "title": "Konjunktionen",
    "subtitle": "Hauptsatz-Konjunktionen auf Position 0: und, oder, aber, sondern, denn (ADUSO)",
    "summaryDe": "Koordinierende Konjunktionen (aber, denn, und, sondern, oder – Merkwort: ADUSO) verbinden zwei gleichrangige Hauptsätze. Sie stehen auf Position 0 und ändern die Wortstellung nicht!",
    "summaryAr": "تُربط أدوات العطف (aber, denn, und, sondern, oder) بين جملتين رئيسيتين وتقف في المركز 0 دون أن تغير ترتيب الكلمات.",
    "rule1": [
      "1. Die 5 ADUSO-Konjunktionen (Position 0)",
      "und (Addition), oder (Alternative), aber (Einschränkung/Gegensatz), sondern (Korrektur nach Negation), denn (Begründung).",
      "أدوات الربط الخمس: und (و)، oder (أو)، aber (لكن)، sondern (بل)، denn (لأن)."
    ],
    "rule2": [
      "2. Unterschied: 'aber' vs. 'sondern' und 'denn' vs. 'weil'",
      "'sondern' steht NUR nach einer Verneinung (nicht/kein) als direkte Korrektur: Er wohnt nicht in Berlin, sondern in Köln. 'denn' = Position 0 (denn ich bin krank), 'weil' = Nebensatz (weil ich krank bin).",
      "تُستخدم sondern بعد النفي لتصحيح المعلومة، بينما denn تبقي الفعل في المركز الثاني."
    ],
    "tableHeaders": [
      "Konjunktion",
      "Bedeutung",
      "Beispielsatz (Verb bleibt auf Pos. 2!)"
    ],
    "tableRows": [
      [
        "und",
        "Aufzählung / Addition",
        "Ich lese ein Buch und (ich) trinke Tee."
      ],
      [
        "oder",
        "Alternative / Wahl",
        "Fahren wir mit dem Bus oder gehen wir zu Fuß?"
      ],
      [
        "aber",
        "Einschränkung / Gegensatz",
        "Die Wohnung ist klein, aber sie ist sehr hell."
      ],
      [
        "sondern",
        "Korrektur nach Negation",
        "Das ist kein Hund, sondern eine Katze."
      ],
      [
        "denn",
        "Grund (Hauptsatz!)",
        "Ich bleibe zu Hause, denn ich habe Fieber."
      ]
    ],
    "examples": [
      [
        "Er kommt nicht aus Spanien, <strong>sondern</strong> er kommt aus Marokko.",
        "هو ليس من إسبانيا، بل هو من المغرب.",
        "Korrektur → sondern"
      ],
      [
        "Wir beeilen uns, <strong>denn</strong> der Zug fährt gleich ab.",
        "نحن نستعجل لأن القطار سينطلق حالاً.",
        "denn + Pos. 2"
      ]
    ],
    "cloze": [
      [
        "1. Ich möchte mitkommen,",
        "aber",
        "ich muss noch arbeiten. (aber / sondern)",
        "Gegensatz ohne Negation"
      ],
      [
        "2. Sie lernt nicht Englisch,",
        "sondern",
        "sie lernt Deutsch. (aber / sondern)",
        "Korrektur nach nicht"
      ]
    ],
    "mc": [
      "Welche Konjunktion steht auf Position 0 und verlangt KEINE Verb-Endstellung?",
      [
        "weil",
        "denn",
        "obwohl"
      ],
      1,
      "'denn' ist eine koordinierende Konjunktion (Position 0); danach folgt ganz normal Subjekt + Verb.",
      "أداة الربط denn تقف في المركز 0 ولا ترسل الفعل للنهاية."
    ]
  },
  {
    "id": "b1-satzverbindende-adverbien",
    "level": "B1",
    "category": "16. Satzlehre • Grundlagen",
    "title": "Satzverbindende Adverbien",
    "subtitle": "Konjunktionaladverbien auf Position 1: deshalb, trotzdem, außerdem, danach, sonst, allerdings",
    "summaryDe": "Satzverbindende Adverbien (deshalb, deswegen, darum, trotzdem, außerdem, danach, sonst) verbinden zwei Sätze inhaltlich, zählen aber als eigenes Satzglied (Position 1) – das Verb folgt direkt dahinter auf Position 2!",
    "summaryAr": "تُربط الظروف الرابطة مثل deshalb و trotzdem و außerdem الجمل معنوياً، وتحتل المركز الأول فيأتي الفعل المصرف بعدها مباشرة في المركز الثاني.",
    "rule1": [
      "1. Die wichtigsten Konjunktionaladverbien",
      "deshalb / deswegen / darum (Folge), trotzdem (Gegensatz), außerdem / darüber hinaus (Zusatz), danach / anschließend (Reihenfolge), sonst (negative Folge).",
      "أهم الظروف الرابطة: deshalb (لذلك)، trotzdem (مع ذلك)، außerdem (علاوة على ذلك)، danach (بعد ذلك)، sonst (وإلا)."
    ],
    "rule2": [
      "2. Wortstellung: Adverb (Pos. 1) + Verb (Pos. 2) + Subjekt (Pos. 3)",
      "Es regnet stark. Trotzdem gehen wir spazieren. (Oder im Mittelfeld: Wir gehen trotzdem spazieren.)",
      "تأتي في المركز الأول ويليها الفعل المصرف مباشرة في المركز الثاني."
    ],
    "tableHeaders": [
      "Adverb",
      "Bedeutung",
      "Beispielsatz (Verb auf Pos. 2!)"
    ],
    "tableRows": [
      [
        "deshalb / darum",
        "Folge (Konsekutiv)",
        "Ich bin krank, deshalb bleibe ich im Bett."
      ],
      [
        "trotzdem",
        "Gegensatz (Konzessiv)",
        "Es ist kalt, trotzdem zieht er keine Jacke an."
      ],
      [
        "außerdem",
        "Ergänzung (Additiv)",
        "Er spricht Deutsch, außerdem spricht er Englisch."
      ],
      [
        "sonst",
        "Bedingung / Warnung",
        "Beeil dich, sonst verpasst du den Bus!"
      ]
    ],
    "examples": [
      [
        "Die Prüfung ist morgen, <strong>deshalb lerne</strong> ich heute den ganzen Abend.",
        "الامتحان غداً، لذلك أدرس طوال المساء اليوم.",
        "deshalb + Verb"
      ],
      [
        "Die Aufgabe war schwer, <strong>trotzdem haben</strong> alle sie gelöst.",
        "كانت المهمة صعبة، ومع ذلك حلّها الجميع.",
        "trotzdem + Verb"
      ]
    ],
    "cloze": [
      [
        "1. Ich habe Kopfschmerzen,",
        "deshalb",
        "gehe ich heute früh schlafen. (deshalb / trotzdem)",
        "Folge → deshalb"
      ],
      [
        "2. Zieh dich warm an,",
        "sonst",
        "erkältest du dich! (sonst / außerdem)",
        "Warnung → sonst"
      ]
    ],
    "mc": [
      "Welche Wortstellung ist richtig?",
      [
        "Ich bin müde, deshalb ich gehe nach Hause.",
        "Ich bin müde, deshalb gehe ich nach Hause.",
        "Ich bin müde, deshalb nach Hause gehe ich."
      ],
      1,
      "'deshalb' besetzt Position 1, deshalb steht das finite Verb 'gehe' direkt auf Position 2.",
      "يحتل الظرف deshalb المركز الأول فيأتي الفعل gehe في المركز الثاني مباشرة."
    ]
  },
  {
    "id": "b1-angaben-tekamolo",
    "level": "B1",
    "category": "16. Satzlehre • Grundlagen",
    "title": "Angaben (TeKaMoLo)",
    "subtitle": "Die richtige Reihenfolge der Angaben im Mittelfeld: Temporal – Kausal – Modal – Lokal",
    "summaryDe": "Wenn mehrere Angaben (Zeit, Grund, Art und Weise, Ort) zusammen in einem deutschen Satz stehen, folgen sie der klassischen Reihenfolge Te-Ka-Mo-Lo.",
    "summaryAr": "عند اجتماع عدة ظروف في الجملة الألمانية، فإنها تتبع الترتيب القياسي TeKaMoLo: الزمان، ثم السبب، ثم الكيفية، ثم المكان.",
    "rule1": [
      "1. Die 4 Bausteine von TeKaMoLo",
      "Te = Temporal (Wann? Wie oft?), Ka = Kausal (Warum?), Mo = Modal (Wie? Mit wem? Womit?), Lo = Lokal (Wo? Wohin?).",
      "التسلسل: الزمان (Te) ← السبب (Ka) ← الكيفية والوسيلة (Mo) ← المكان (Lo)."
    ],
    "rule2": [
      "2. Beispiele mit allen vier Angaben",
      "Ich fahre heute (Te) wegen des Kurses (Ka) mit dem Zug (Mo) nach Köln (Lo).",
      "مثال جامع: أسافر اليوم (زمان) بسبب الدورة (سبب) بالقطار (وسيلة) إلى كولن (مكان)."
    ],
    "tableHeaders": [
      "1. Temporal (Wann?)",
      "2. Kausal (Warum?)",
      "3. Modal (Wie/Womit?)",
      "4. Lokal (Wo/Wohin?)"
    ],
    "tableRows": [
      [
        "gestern",
        "wegen der Prüfung",
        "fleißig",
        "in der Bibliothek"
      ],
      [
        "morgen",
        "aus Zeitmangel",
        "mit dem Taxi",
        "zum Flughafen"
      ],
      [
        "jeden Tag",
        "zur Entspannung",
        "allein",
        "im Park"
      ]
    ],
    "examples": [
      [
        "Wir fahren <strong>morgen</strong> (Te) <strong>mit dem Auto</strong> (Mo) <strong>ans Meer</strong> (Lo).",
        "نسافر غداً بالسيارة إلى البحر.",
        "Te → Mo → Lo"
      ],
      [
        "Sara hat <strong>gestern</strong> (Te) <strong>wegen einer Erkältung</strong> (Ka) <strong>zu Hause</strong> (Lo) gelernt.",
        "درست سارة أمس في المنزل بسبب نزلة برد.",
        "Te → Ka → Lo"
      ]
    ],
    "cloze": [
      [
        "1. Reihenfolge: Temporal → Kausal →",
        "Modal",
        "→ Lokal. (Modal / Nominativ)",
        "Mo = Modal"
      ],
      [
        "2. Er fährt heute (Te) mit dem Bus (Mo)",
        "zur",
        "Schule (Lo). (zu + der)",
        "Lokal am Ende"
      ]
    ],
    "mc": [
      "Welcher Satz folgt exakt der Regel TeKaMoLo?",
      [
        "Ich fahre nach Berlin morgen mit dem Zug.",
        "Ich fahre morgen mit dem Zug nach Berlin.",
        "Ich fahre mit dem Zug morgen nach Berlin."
      ],
      1,
      "morgen (Temporal) → mit dem Zug (Modal) → nach Berlin (Lokal).",
      "الترتيب الصحيح هو: الزمان ثم الوسيلة ثم المكان."
    ]
  },
  {
    "ref": "b1-nebensaetze"
  },
  {
    "id": "b1-kausalsaetze",
    "level": "B1",
    "category": "16. Satzlehre • Nebensätze",
    "title": "Kausalsätze",
    "subtitle": "Gründe und Ursachen angeben mit 'weil' und 'da' (Frage: Warum? Weshalb?)",
    "summaryDe": "Kausalsätze nennen den Grund für eine Handlung. Sie werden mit den Subjunktionen 'weil' oder 'da' eingeleitet, und das konjugierte Verb steht am Satzende.",
    "summaryAr": "توضح الجمل السببية سبب الفعل وتبدأ بأداة الربط weil أو da ويوضع الفعل المصرف في نهاية الجملة.",
    "rule1": [
      "1. Unterschied zwischen 'weil' und 'da'",
      "'weil' steht meist nach dem Hauptsatz oder als direkte Antwort auf 'Warum?'. 'da' steht besonders gern am Satzanfang, wenn der Grund schon bekannt ist.",
      "تُستخدم weil غالباً بعد الجملة الرئيسية أو كإجابة على Warum?، وتُستخدم da في بداية الجملة غالباً."
    ],
    "rule2": [
      "2. Verb-Endstellung beachten",
      "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte. Da es stark regnet, nehmen wir einen Regenschirm mit.",
      "يوضع الفعل المصرف في نهاية الجملة تماماً بعد weil و da."
    ],
    "tableHeaders": [
      "Konjunktion",
      "Position",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "weil",
        "HS + NS (oder Antwort)",
        "Er bleibt zu Hause, weil er krank ist."
      ],
      [
        "da",
        "meist NS + HS",
        "Da der Zug Verspätung hat, komme ich später."
      ]
    ],
    "examples": [
      [
        "Warum lernst du Deutsch? – <strong>Weil</strong> ich in Deutschland studieren <strong>möchte</strong>.",
        "لماذا تتعلم الألمانية؟ – لأنني أرغب في الدراسة في ألمانيا.",
        "weil + Verb Ende"
      ],
      [
        "<strong>Da</strong> alle Plätze besetzt <strong>waren</strong>, <strong>mussten</strong> wir stehen.",
        "بما أن جميع المقاعد كانت محجوزة، اضطررنا للوقوف.",
        "da am Anfang"
      ]
    ],
    "cloze": [
      [
        "1. Wir kaufen heute ein,",
        "weil",
        "der Kühlschrank leer ist. (weil / obwohl)",
        "Grund → weil"
      ],
      [
        "2.",
        "Da",
        "du mir geholfen hast, bin ich schnell fertig geworden. (Da / Damit)",
        "Grund am Anfang"
      ]
    ],
    "mc": [
      "Welche Satzstellung ist richtig?",
      [
        "Ich gehe schlafen, weil ich bin müde.",
        "Ich gehe schlafen, weil ich müde bin.",
        "Ich gehe schlafen, weil müde ich bin."
      ],
      1,
      "Nach 'weil' steht das konjugierte Verb ('bin') ganz am Ende.",
      "بعد weil يأتي الفعل المصرف bin في نهاية الجملة."
    ]
  },
  {
    "id": "b1-konzessivsaetze",
    "level": "B1",
    "category": "16. Satzlehre • Nebensätze",
    "title": "Konzessivsätze",
    "subtitle": "Gegengrund / Widerspruch ausdrücken mit 'obwohl' und 'obgleich'",
    "summaryDe": "Konzessivsätze drücken eine überraschende Folge oder einen Widerspruch aus (ein Grund führt nicht zur erwarteten Folge). Sie werden mit 'obwohl' oder 'obgleich' eingeleitet.",
    "summaryAr": "تعبر الجمل التنازلية (obwohl / obgleich) عن التناقض أو نتيجة غير متوقعة رغم وجود سبب.",
    "rule1": [
      "1. Bedeutung von 'obwohl'",
      "Erwartung: Wenn es regnet, bleibt man zu Hause. Widerspruch (Konzessiv): Obwohl es regnet, gehen wir spazieren.",
      "تُستخدم obwohl للتعبير عن حدوث عكس المتوقع (بالرغم من)."
    ],
    "rule2": [
      "2. Vergleich: 'obwohl' (Nebensatz) vs. 'trotzdem' (Hauptsatz)",
      "Obwohl er müde ist, arbeitet er weiter. ↔ Er ist müde, trotzdem arbeitet er weiter.",
      "obwohl ترسل الفعل للنهاية، بينما trotzdem تضع الفعل في المركز الثاني."
    ],
    "tableHeaders": [
      "Nebensatz (obwohl)",
      "Hauptsatz (trotzdem)"
    ],
    "tableRows": [
      [
        "Obwohl das Buch teuer ist, kaufe ich es.",
        "Das Buch ist teuer, trotzdem kaufe ich es."
      ],
      [
        "Sie lächelt, obwohl sie Stress hat.",
        "Sie hat Stress, trotzdem lächelt sie."
      ]
    ],
    "examples": [
      [
        "<strong>Obwohl</strong> Deutsch nicht leicht <strong>ist</strong>, <strong>macht</strong> der Unterricht viel Spaß.",
        "بالرغم من أن الألمانية ليست سهلة، إلا أن الدرس ممتع جداً.",
        "obwohl + Verb Ende"
      ],
      [
        "Er hat die Prüfung bestanden, <strong>obwohl</strong> er wenig Zeit <strong>hatte</strong>.",
        "نجح في الامتحان بالرغم من أنه كان لديه وقت قليل.",
        "Widerspruch"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Obwohl",
        "der Bus pünktlich abfuhr, kamen wir wegen des Staus zu spät. (Weil / Obwohl)",
        "Gegensatz → Obwohl"
      ],
      [
        "2. Sie geht joggen, obwohl es draußen sehr kalt",
        "ist",
        ". (sein)",
        "Verb am Ende"
      ]
    ],
    "mc": [
      "Welche Subjunktion passt? '______ er stark erkältet ist, geht er zur Arbeit.'",
      [
        "Weil",
        "Obwohl",
        "Damit"
      ],
      1,
      "Zur Arbeit zu gehen, wenn man krank ist, ist ein Gegengrund → 'Obwohl'.",
      "الذهاب للعمل رغم المرض تناقض لذا نستخدم Obwohl."
    ]
  },
  {
    "id": "b1-finalsaetze",
    "level": "B1",
    "category": "16. Satzlehre • Nebensätze",
    "title": "Finalsätze",
    "subtitle": "Absicht, Ziel und Zweck (Frage: Wozu?): 'damit' vs. 'um ... zu'",
    "summaryDe": "Finalsätze geben ein Ziel oder eine Absicht an (Frage: Wozu?). Bei gleichem Subjekt bevorzugt man 'um ... zu + Infinitiv'; bei unterschiedlichen Subjekten muss man 'damit + Nebensatz' verwenden.",
    "summaryAr": "تحدد الجمل الغائية الهدف أو الغاية (Wozu?)؛ نستخدم um ... zu عند اتحاد الفاعل، و damit عند اختلاف الفاعل.",
    "rule1": [
      "1. Gleiches Subjekt → 'um ... zu + Infinitiv'",
      "Ich lerne jeden Tag Vokabeln, um die B1-Prüfung zu bestehen. (Subjekt in beiden Teilen = 'ich').",
      "عندما يكون الفاعل واحداً نستخدم um ... zu + المصدر."
    ],
    "rule2": [
      "2. Verschiedene Subjekte → 'damit' (Verb am Ende!)",
      "Der Lehrer erklärt alles langsam, damit die Schüler es gut verstehen. (Subjekt 1 = der Lehrer, Subjekt 2 = die Schüler).",
      "عندما يختلف الفاعل نستخدم damit ويوضع الفعل في نهاية الجملة."
    ],
    "tableHeaders": [
      "Subjekte",
      "Konstruktion",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Gleich (ich = ich)",
        "um ... zu + Infinitiv",
        "Ich spare Geld, um ein neues Laptop zu kaufen."
      ],
      [
        "Verschieden (ich ≠ mein Sohn)",
        "damit + Verb Ende",
        "Ich spare Geld, damit mein Sohn studieren kann."
      ]
    ],
    "examples": [
      [
        "Wir wiederholen die Regeln, <strong>um</strong> keine Fehler <strong>zu machen</strong>.",
        "نراجع القواعد لكي لا نرتكب أخطاء.",
        "gleiches Subjekt"
      ],
      [
        "Ich schreibe dir die Adresse auf, <strong>damit</strong> du den Weg sofort <strong>findest</strong>.",
        "أكتب لك العنوان لكي تجد الطريق فوراً.",
        "verschiedene Subjekte"
      ]
    ],
    "cloze": [
      [
        "1. Ich stelle den Wecker,",
        "damit",
        "ich morgen nicht verschlafe. (ich / ich → auch damit möglich)",
        "Zweck → damit"
      ],
      [
        "2. Er fährt nach Berlin,",
        "um",
        "dort eine Arbeit zu finden. (um / damit)",
        "um ... zu"
      ]
    ],
    "mc": [
      "Wann MUSS man 'damit' statt 'um ... zu' verwenden?",
      [
        "Wenn beide Sätze dasselbe Subjekt haben",
        "Wenn Hauptsatz und Nebensatz unterschiedliche Subjekte haben",
        "In der Vergangenheit"
      ],
      1,
      "Bei unterschiedlichen Subjekten ('Ich helfe dir, damit du...') ist nur 'damit' möglich.",
      "عند اختلاف الفاعل في الجملتين يجب استخدام damit."
    ]
  },
  {
    "id": "b2-adversativsaetze",
    "level": "B2",
    "category": "16. Satzlehre • Nebensätze",
    "title": "Adversativsätze",
    "subtitle": "Gegensätze gegenüberstellen mit 'während', 'wohingegen' und 'hingegen'",
    "summaryDe": "Adversativsätze stellen zwei gegensätzliche Sachverhalte einander gegenüber (ohne zeitliche Bedeutung). Typische Subjunktionen sind 'während' und 'wohingegen'.",
    "summaryAr": "تُستخدم الجمل الاستدراكية للمقارنة بين موقفين متضادين باستخدام während أو wohingegen (بمعنى بينما / في حين).",
    "rule1": [
      "1. Gegensätze mit 'während' und 'wohingegen'",
      "Während mein Bruder gern Sport treibt, lese ich lieber Bücher. In Süddeutschland scheint oft die Sonne, wohingegen es im Norden regnet.",
      "تُستخدم während و wohingegen للمقابلة بين حقيقتين متناقضتين."
    ],
    "rule2": [
      "2. Verb-Endstellung im Nebensatz",
      "Beide Subjunktionen leiten einen Nebensatz ein – das konjugierte Verb steht ganz am Satzende.",
      "يوضع الفعل المصرف في نهاية الجملة تماماً بعد während و wohingegen."
    ],
    "tableHeaders": [
      "Konnektor",
      "Satzstellung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "während",
        "Nebensatz (Verb Ende)",
        "Während Sara sofort antwortet, wartet Tim oft lange."
      ],
      [
        "wohingegen",
        "Nebensatz (Verb Ende)",
        "Der Sommer war heiß, wohingegen der Herbst sehr kühl ist."
      ]
    ],
    "examples": [
      [
        "<strong>Während</strong> ich morgens Kaffee <strong>trinke</strong>, bevorzugt meine Schwester grünen Tee.",
        "بينما أشرب القهوة صباحاً، تفضل أختي الشاي الأخضر.",
        "Gegensatz"
      ],
      [
        "In Großstädten sind Mieten hoch, <strong>wohingegen</strong> das Leben auf dem Land günstiger <strong>ist</strong>.",
        "في المدن الكبرى الإيجارات مرتفعة، في حين أن الحياة في الريف أرخص.",
        "wohingegen"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Während",
        "er gern reist, bleibt sie am liebsten zu Hause. (Während / Damit)",
        "Gegensatz"
      ],
      [
        "2. Im Süden ist es warm, wohingegen es im Norden oft kalt",
        "ist",
        ". (sein)",
        "Verb am Ende"
      ]
    ],
    "mc": [
      "Welche Bedeutung hat 'während' in: 'Während ich lerne, schläft mein Bruder'?",
      [
        "Grund",
        "Gegenüberstellung / Gleichzeitigkeit",
        "Bedingung"
      ],
      1,
      "'während' drückt hier sowohl Gleichzeitigkeit als auch einen Gegensatz aus.",
      "تُستخدم während للمقابلة والتزامن."
    ]
  },
  {
    "id": "b2-modalsaetze",
    "level": "B2",
    "category": "16. Satzlehre • Nebensätze",
    "title": "Modalsätze",
    "subtitle": "Art, Weise und Mittel (Frage: Wie? Wodurch?): 'indem', 'dadurch, dass' und 'ohne dass'",
    "summaryDe": "Modalsätze beschreiben, auf welche Art und Weise oder durch welches Mittel etwas geschieht (indem, dadurch dass) oder dass etwas unterbleibt (ohne dass).",
    "summaryAr": "توضح الجمل الكيفية والوسيلة التي يتم بها الفعل باستخدام indem أو dadurch, dass أو غياب شيء باستخدام ohne dass.",
    "rule1": [
      "1. Mittel & Methode: 'indem' / 'dadurch, dass'",
      "Du verbesserst dein Deutsch, indem du jeden Tag laut liest. (Frage: Wie / Wodurch verbesserst du dein Deutsch?)",
      "تُستخدم indem لبيان الطريقة أو الوسيلة (من خلال / عبر)."
    ],
    "rule2": [
      "2. Begleitumstand: 'ohne dass' vs. 'ohne ... zu'",
      "Bei verschiedenen Subjekten benutzt man 'ohne dass': Er ging weg, ohne dass wir es bemerkten. Bei gleichem Subjekt benutzt man 'ohne ... zu'.",
      "عند اختلاف الفاعل نستخدم ohne dass، وعند اتحاده نستخدم ohne ... zu."
    ],
    "tableHeaders": [
      "Konjunktion",
      "Bedeutung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "indem",
        "Art und Weise / Mittel",
        "Man lernt Wörter, indem man Beispielsätze bildet."
      ],
      [
        "dadurch, dass",
        "Mittel (betont)",
        "Er spart Zeit, dadurch dass er online lernt."
      ],
      [
        "ohne dass",
        "etwas passiert nicht (2 Subjekte)",
        "Sie half mir, ohne dass ich sie darum bat."
      ]
    ],
    "examples": [
      [
        "Sie können die Prüfung bestehen, <strong>indem</strong> Sie regelmäßig <strong>üben</strong>.",
        "يمكنكم النجاح في الامتحان من خلال التدرب بانتظام.",
        "Mittel → indem"
      ],
      [
        "Der Dieb öffnete die Tür, <strong>ohne dass</strong> jemand etwas <strong>hörte</strong>.",
        "فتح اللص الباب دون أن يسمع أحد شيئاً.",
        "ohne dass (2 Subjekte)"
      ]
    ],
    "cloze": [
      [
        "1. Man spart viel Geld,",
        "indem",
        "man selbst zu Hause kocht. (indem / obwohl)",
        "Mittel → indem"
      ],
      [
        "2. Er verließ den Raum, ohne",
        "dass",
        "der Lehrer es merkte. (dass / zu)",
        "2 Subjekte → ohne dass"
      ]
    ],
    "mc": [
      "Welche Subjunktion antwortet auf die Frage 'Wodurch / Wie?'?",
      [
        "obwohl",
        "indem",
        "falls"
      ],
      1,
      "'indem' beschreibt das Mittel oder die Methode, wie ein Ziel erreicht wird.",
      "أداة الربط indem تجيب عن السؤال كيف أو بأي وسيلة."
    ]
  },
  {
    "id": "b1-konditionalsaetze",
    "level": "B1",
    "category": "16. Satzlehre • Nebensätze",
    "title": "Konditionalsätze",
    "subtitle": "Bedingungen formulieren mit 'wenn', 'falls' und 'sofern' (Frage: Wann? Unter welcher Bedingung?)",
    "summaryDe": "Konditionalsätze nennen eine Bedingung, unter der eine Handlung stattfindet. Sie werden mit 'wenn', 'falls' oder 'sofern' eingeleitet.",
    "summaryAr": "تحدد الجمل الشرطية الشرط اللازم لحدوث الفعل وتبدأ بـ wenn أو falls أو sofern.",
    "rule1": [
      "1. 'wenn' und 'falls' (Verb am Ende)",
      "Wenn das Wetter schön ist, machen wir einen Ausflug. Falls du Fragen hast, ruf mich bitte an!",
      "مع wenn و falls يوضع الفعل المصرف في نهاية الجملة."
    ],
    "rule2": [
      "2. Konditionalsatz ohne 'wenn' (Verb auf Position 1!)",
      "In formellen Texten lässt man 'wenn' oft weg; dann steht das Verb auf Position 1: Hast du Fragen, (dann) ruf mich an!",
      "يمكن حذف wenn ووضع الفعل في المركز الأول مباشرة للدلالة على الشرط."
    ],
    "tableHeaders": [
      "Konjunktion",
      "Bedeutung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "wenn",
        "allgemeine Bedingung",
        "Wenn ich Zeit habe, besuche ich dich."
      ],
      [
        "falls",
        "eventuelle Bedingung",
        "Falls es regnet, nehmen wir den Bus."
      ],
      [
        "ohne 'wenn' (Pos. 1)",
        "gehobener Stil",
        "Regnet es, bleiben wir zu Hause."
      ]
    ],
    "examples": [
      [
        "<strong>Wenn</strong> du jeden Tag 30 Minuten <strong>lernst</strong>, <strong>wirst</strong> du schnell Fortschritte machen.",
        "إذا درست 30 دقيقة يومياً، فستحقق تقدماً سريعاً.",
        "Bedingung"
      ],
      [
        "<strong>Falls</strong> der Zug Verspätung <strong>hat</strong>, <strong>schreibe</strong> ich dir eine Nachricht.",
        "في حال تأخر القطار، سأكتب لك رسالة.",
        "falls"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Falls",
        "du Hilfe brauchst, kannst du mich jederzeit fragen. (Falls / Obwohl)",
        "Bedingung"
      ],
      [
        "2. Wenn wir die Prüfung bestehen,",
        "feiern",
        "wir zusammen! (feiern – wir)",
        "Verb nach Komma"
      ]
    ],
    "mc": [
      "Welche Wortstellung gilt im Konditionalsatz ohne 'wenn'?",
      [
        "Du hast Fragen, ruf mich an.",
        "Hast du Fragen, ruf mich an.",
        "Fragen hast du, ruf mich an."
      ],
      1,
      "Ohne 'wenn' steht das konjugierte Verb auf Position 1 ('Hast du Fragen,...').",
      "بدون wenn يوضع الفعل في المركز الأول."
    ]
  },
  {
    "id": "b2-konsekutivsaetze",
    "level": "B2",
    "category": "16. Satzlehre • Nebensätze",
    "title": "Konsekutivsätze",
    "subtitle": "Folge und Konsequenz ausdrücken mit 'sodass', 'so ..., dass' und 'infolgedessen'",
    "summaryDe": "Konsekutivsätze nennen die Folge aus einer vorhergehenden Handlung. Sie werden mit 'sodass' (oder 'so + Adjektiv, dass') eingeleitet.",
    "summaryAr": "توضح الجمل النتيجية نتيجة الفعل السابق وتبدأ بـ sodass أو so ..., dass (لدرجة أن).",
    "rule1": [
      "1. 'sodass' (nach dem Komma)",
      "Es hat die ganze Nacht geschneit, sodass die Straßen heute glatt sind.",
      "تُستخدم sodass بعد الفاصلة لبيان النتيجة ويوضع الفعل في النهاية."
    ],
    "rule2": [
      "2. 'so + Adjektiv/Adverb, dass'",
      "Der Film war so spannend, dass ich ihn zweimal gesehen habe. Er sprach so leise, dass niemand ihn verstand.",
      "تُستخدم so + صفة + dass للتعبير عن شدة الصفة ونتيجتها."
    ],
    "tableHeaders": [
      "Struktur",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Hauptsatz, sodass + Verb Ende",
        "Der Bus kam pünktlich, sodass wir den Zug erreichten."
      ],
      [
        "so + Adjektiv, dass + Verb Ende",
        "Die Prüfung war so leicht, dass alle fertig wurden."
      ]
    ],
    "examples": [
      [
        "Herr Khalid erklärt die Regeln <strong>so</strong> klar, <strong>dass</strong> alle Schüler sie sofort <strong>verstehen</strong>.",
        "يشرح الأستاذ خالد القواعد بوضوح شديد لدرجة أن جميع الطلاب يفهمونها فوراً.",
        "so ..., dass"
      ],
      [
        "Ich habe den Wecker nicht gehört, <strong>sodass</strong> ich heute verschlafen <strong>habe</strong>.",
        "لم أسمع المنبه، مما أدى إلى أنني تأخرت في النوم اليوم.",
        "sodass"
      ]
    ],
    "cloze": [
      [
        "1. Es war",
        "so",
        "kalt, dass wir alle eine dicke Jacke anzogen. (so / weil)",
        "so + Adjektiv, dass"
      ],
      [
        "2. Wir sind früh losgefahren,",
        "sodass",
        "wir ohne Stau ankamen. (sodass / obwohl)",
        "Folge → sodass"
      ]
    ],
    "mc": [
      "Welche Konstruktion passt? 'Das Buch war ______ interessant, ______ ich es an einem Tag las.'",
      [
        "weil ... dass",
        "so ... dass",
        "obwohl ... dass"
      ],
      1,
      "'so + Adjektiv, dass' drückt die Folge eines hohen Grades aus.",
      "تُستخدم so + صفة + dass للتعبير عن النتيجة."
    ]
  },
  {
    "id": "b1-temp-wenn-als",
    "level": "B1",
    "category": "16. Satzlehre • Temporalsätze",
    "title": "wenn und als",
    "subtitle": "Der wichtigste Unterschied in der Vergangenheit: einmalig ('als') vs. mehrmals/Gegenwart/Zukunft ('wenn')",
    "summaryDe": "Beide Konjunktionen bezeichnen einen Zeitpunkt (Gleichzeitigkeit). 'als' steht ausschließlich für ein EINMALIGES Ereignis in der Vergangenheit; 'wenn' steht für Gegenwart, Zukunft und WIEDERHOLTE Ereignisse in der Vergangenheit.",
    "summaryAr": "تُستخدم als حصرياً لحدث وقع مرة واحدة في الماضي، بينما تُستخدم wenn للحاضر والمستقبل والأحداث المتكررة في الماضي.",
    "rule1": [
      "1. Wann benutzt man 'als'? (Nur 1x in der Vergangenheit!)",
      "Als ich 18 Jahre alt war, machte ich meinen Führerschein. Als wir gestern ankamen, regnete es.",
      "تُستخدم als فقط عند الحديث عن حدث واحد في الماضي."
    ],
    "rule2": [
      "2. Wann benutzt man 'wenn'? (Gegenwart, Zukunft & 'immer wenn' in der Vergangenheit)",
      "Gegenwart/Zukunft: Wenn ich nach Deutschland fliege, besuche ich dich. Wiederholung Vergangenheit: (Immer) wenn ich in den Ferien bei meiner Oma war, backte sie Kuchen.",
      "تُستخدم wenn في الحاضر والمستقبل وعند تكرار الحدث في الماضي (immer wenn)."
    ],
    "tableHeaders": [
      "Zeitstufe",
      "Einmalig (1x)",
      "Mehrmals / Wiederholt (immer)"
    ],
    "tableRows": [
      [
        "Vergangenheit",
        "als (Als ich ankam...)",
        "wenn (Immer wenn ich kam...)"
      ],
      [
        "Gegenwart",
        "wenn (Wenn ich jetzt lerne...)",
        "wenn (Wenn ich lerne...)"
      ],
      [
        "Zukunft",
        "wenn (Wenn ich morgen fahre...)",
        "wenn (Wenn ich fahre...)"
      ]
    ],
    "examples": [
      [
        "<strong>Als</strong> ich ein Kind <strong>war</strong>, <strong>wohnte</strong> ich in Fes.",
        "عندما كنت طفلاً سكنتُ في فاس.",
        "einmalig Vergangenheit → als"
      ],
      [
        "<strong>Wenn</strong> ich nächste Woche Zeit <strong>habe</strong>, <strong>gehen</strong> wir ins Kino.",
        "عندما يكون لديّ وقت الأسبوع القادم سنذهب إلى السينما.",
        "Zukunft → wenn"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Als",
        "ich gestern nach Hause kam, lag schon ein Brief auf dem Tisch. (Als / Wenn)",
        "1x Vergangenheit → Als"
      ],
      [
        "2. Immer",
        "wenn",
        "wir im Sommer ans Meer fuhren, schien die Sonne. (als / wenn)",
        "wiederholt → wenn"
      ]
    ],
    "mc": [
      "Welche Konjunktion passt? '______ ich 2024 nach Köln kam, sprach ich noch wenig Deutsch.'",
      [
        "Wenn",
        "Als",
        "Während"
      ],
      1,
      "Die Ankunft in Köln im Jahr 2024 ist ein einmaliges Ereignis in der Vergangenheit → 'Als'.",
      "حدث وقع مرة واحدة في الماضي لذا نستخدم Als."
    ]
  },
  {
    "id": "b1-temp-waehrend",
    "level": "B1",
    "category": "16. Satzlehre • Temporalsätze",
    "title": "während",
    "subtitle": "Zwei gleichzeitige Handlungen (Frage: Wann? Wie lange?)",
    "summaryDe": "Die Subjunktion 'während' verbindet zwei Handlungen, die genau zur selben Zeit ablaufen (Gleichzeitigkeit). Das Verb steht am Ende des Nebensatzes.",
    "summaryAr": "تربط أداة الربط während بين حدثين يقعان في الوقت نفسه تماماً، ويوضع الفعل في نهاية الجملة.",
    "rule1": [
      "1. Gleichzeitigkeit in Gegenwart, Vergangenheit und Zukunft",
      "Während ich koche, deckt mein Bruder den Tisch. Während wir im Unterricht saßen, schneite es draußen.",
      "تدل على تزامن حدثين في أي زمن."
    ],
    "rule2": [
      "2. Vergleich: Subjunktion 'während' vs. Präposition 'während'",
      "Subjunktion (+ Verb Ende): Während ich esse, lese ich nicht. Präposition (+ Genitiv): Während des Essens lese ich nicht.",
      "كأداة ربط تأتي مع جملة وفعل في النهاية، وكحرف جر تأتي مع Genitiv."
    ],
    "tableHeaders": [
      "Nebensatz mit 'während'",
      "Hauptsatz"
    ],
    "tableRows": [
      [
        "Während der Lehrer die Regel erklärt,",
        "machen die Schüler Notizen."
      ],
      [
        "Während wir auf den Zug warteten,",
        "tranken wir einen Kaffee."
      ]
    ],
    "examples": [
      [
        "<strong>Während</strong> ich Musik <strong>höre</strong>, <strong>kann</strong> ich mich gut konzentrieren.",
        "بينما أستمع إلى الموسيقى أستطيع التركيز جيداً.",
        "Gleichzeitigkeit"
      ],
      [
        "Sie hat Deutsch gelernt, <strong>während</strong> sie in Berlin <strong>studierte</strong>.",
        "تعلمت الألمانية بينما كانت تدرس في برلين.",
        "Vergangenheit"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Während",
        "ich meine Hausaufgaben mache, hört meine Schwester Musik. (Während / Bevor)",
        "gleichzeitig"
      ],
      [
        "2. Während wir im Urlaub",
        "waren",
        ", passte unser Nachbar auf die Blumen auf. (sein)",
        "Verb am Ende"
      ]
    ],
    "mc": [
      "Welche Zeitbeziehung drückt 'während' aus?",
      [
        "Vorzeitigkeit",
        "Gleichzeitigkeit",
        "Nachzeitigkeit"
      ],
      1,
      "'während' drückt aus, dass zwei Handlungen parallel zur gleichen Zeit stattfinden.",
      "تُستخدم während للتعبير عن التزامن بين حدثين."
    ]
  },
  {
    "id": "b1-temp-bevor",
    "level": "B1",
    "category": "16. Satzlehre • Temporalsätze",
    "title": "bevor",
    "subtitle": "Nachzeitigkeit im Nebensatz ('bevor' / 'ehe'): Was passiert zuerst, was danach?",
    "summaryDe": "Mit 'bevor' (oder 'ehe') drückt man aus, dass die Handlung im Hauptsatz zeitlich VOR der Handlung im 'bevor'-Satz stattfindet.",
    "summaryAr": "تُستخدم bevor (قبل أن) لبيان أن حدث الجملة الرئيسية يقع زمنياً قبل حدث الجملة الجانبية.",
    "rule1": [
      "1. Zeitliche Abfolge verstehen",
      "1. Zuerst: Ich putze mir die Zähne. 2. Danach: Ich gehe schlafen. → Bevor ich schlafen gehe, putze ich mir die Zähne.",
      "الحدث الأول هو تنظيف الأسنان والثاني هو النوم: قبل أن أنام أنظف أسناني."
    ],
    "rule2": [
      "2. Vergleich: Subjunktion 'bevor' vs. Präposition 'vor'",
      "Subjunktion: Bevor der Unterricht beginnt, trinken wir Kaffee. Präposition (+ Dativ): Vor dem Unterricht trinken wir Kaffee.",
      "تُستخدم bevor قبل جملة فعلية، و vor + Dativ قبل الاسم."
    ],
    "tableHeaders": [
      "Reihenfolge",
      "Satz mit 'bevor' (Verb am Ende)"
    ],
    "tableRows": [
      [
        "1. Hände waschen → 2. essen",
        "Bevor wir essen, waschen wir uns die Hände."
      ],
      [
        "1. Ticket kaufen → 2. einsteigen",
        "Kauf bitte ein Ticket, bevor du in den Zug einsteigst!"
      ]
    ],
    "examples": [
      [
        "<strong>Bevor</strong> ich nach Deutschland <strong>flog</strong>, <strong>lernte</strong> ich schon A1 und A2.",
        "قبل أن أسافر إلى ألمانيا، تعلمت مستويي A1 و A2 بالفعل.",
        "bevor + Verb Ende"
      ],
      [
        "Schließ bitte alle Fenster, <strong>bevor</strong> du das Haus <strong>verlässt</strong>!",
        "أغلق جميع النوافذ من فضلك قبل أن تغادر المنزل!",
        "Imperativ + bevor"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Bevor",
        "du den Vertrag unterschreibst, solltest du ihn genau lesen. (Bevor / Nachdem)",
        "vorher lesen"
      ],
      [
        "2. Ich trinke immer einen Kaffee, bevor ich zur Arbeit",
        "fahre",
        ". (fahren – ich)",
        "Verb am Ende"
      ]
    ],
    "mc": [
      "Welcher Satz hat dieselbe Bedeutung wie 'Vor der Abreise packen wir die Koffer'?",
      [
        "Nachdem wir abreisen, packen wir die Koffer.",
        "Bevor wir abreisen, packen wir die Koffer.",
        "Während wir abreisen, packen wir die Koffer."
      ],
      1,
      "'vor + Nomen' entspricht zeitlich dem Nebensatz mit 'bevor'.",
      "حرف الجر vor يطابق في المعنى أداة الربط bevor."
    ]
  },
  {
    "id": "b1-temp-nachdem",
    "level": "B1",
    "category": "16. Satzlehre • Temporalsätze",
    "title": "nachdem",
    "subtitle": "Vorzeitigkeit mit fester Zeitenfolge (Perfekt → Präsens; Plusquamperfekt → Präteritum)",
    "summaryDe": "Mit 'nachdem' ist die Handlung im Nebensatz bereits abgeschlossen, bevor die Handlung im Hauptsatz beginnt. Deshalb braucht 'nachdem' eine feste Zeitverschiebung!",
    "summaryAr": "تُستخدم nachdem (بعد أن) لبيان أن حدث الجملة الجانبية قد اكتمل قبل بدء الجملة الرئيسية، وتتطلب تدرجاً زمنياً محدداً.",
    "rule1": [
      "1. Zeitenfolge für Gegenwart / Zukunft",
      "Nebensatz = Perfekt → Hauptsatz = Präsens / Futur: Nachdem ich gefrühstückt habe, gehe ich zur Arbeit.",
      "للحاضر والمستقبل: بعد nachdem نستخدم Perfekt وفي الجملة الرئيسية نستخدم Präsens."
    ],
    "rule2": [
      "2. Zeitenfolge für die Vergangenheit (Prüfungsklassiker B1!)",
      "Nebensatz = Plusquamperfekt (hatte/war + Partizip II) → Hauptsatz = Präteritum / Perfekt: Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.",
      "في الماضي: بعد nachdem نستخدم Plusquamperfekt وفي الجملة الرئيسية نستخدم Präteritum."
    ],
    "tableHeaders": [
      "Zeitstufe",
      "nachdem-Satz (Vorzeitigkeit)",
      "Hauptsatz (Danach)"
    ],
    "tableRows": [
      [
        "Gegenwart / Zukunft",
        "Perfekt (habe gelernt)",
        "Präsens / Futur (mache ich Pause)"
      ],
      [
        "Vergangenheit",
        "Plusquamperfekt (hatte gelernt / war gefahren)",
        "Präteritum (machte ich Pause)"
      ]
    ],
    "examples": [
      [
        "<strong>Nachdem</strong> wir die Grammatik <strong>geübt haben</strong>, <strong>machen</strong> wir einen Test.",
        "بعد أن تدربنا على القواعد، نجري اختباراً.",
        "Perfekt → Präsens"
      ],
      [
        "<strong>Nachdem</strong> der Zug <strong>abgefahren war</strong>, <strong>ging</strong> er nach Hause.",
        "بعد أن انطلق القطار، ذهب إلى المنزل.",
        "Plusquamperfekt → Präteritum"
      ]
    ],
    "cloze": [
      [
        "1. Nachdem ich meine Hausaufgaben gemacht",
        "habe",
        ", treffe ich meine Freunde. (Präsens im HS)",
        "Perfekt → Präsens"
      ],
      [
        "2. Nachdem sie das Buch gelesen",
        "hatte",
        ", gab sie es mir zurück. (Präteritum im HS)",
        "Plusq. → Präteritum"
      ]
    ],
    "mc": [
      "Welche Zeitform steht im 'nachdem'-Satz, wenn der Hauptsatz im Präteritum steht?",
      [
        "Präsens",
        "Plusquamperfekt",
        "Futur I"
      ],
      1,
      "Bei Präteritum im Hauptsatz verlangt 'nachdem' das Plusquamperfekt ('hatte/war + Partizip II').",
      "عندما تكون الجملة الرئيسية في Präteritum تأتي جملة nachdem في Plusquamperfekt."
    ]
  },
  {
    "id": "b1-temp-seitdem",
    "level": "B1",
    "category": "16. Satzlehre • Temporalsätze",
    "title": "seitdem",
    "subtitle": "Beginn in der Vergangenheit, der bis in die Gegenwart andauert ('seitdem' / 'seit')",
    "summaryDe": "Mit 'seitdem' (oder kurz 'seit') beschreibt man ein Ereignis, das in der Vergangenheit begonnen hat und bis heute noch andauert.",
    "summaryAr": "تُستخدم seitdem أو seit (منذ أن) لوصف حدث بدأ في الماضي ولا يزال مستمراً حتى الوقت الحاضر.",
    "rule1": [
      "1. Gleichbleibende Zeitform in beiden Sätzen",
      "Meist stehen beide Sätze im Präsens (wenn der Zustand noch andauert): Seitdem ich in Köln wohne, spreche ich jeden Tag Deutsch.",
      "غالباً ما يكون الفعلان في المضارع لأن الحالة مستمرة حتى الآن."
    ],
    "rule2": [
      "2. Vergleich: Subjunktion 'seitdem / seit' vs. Präposition 'seit'",
      "Subjunktion: Seitdem er den neuen Job hat, ist er sehr glücklich. Präposition (+ Dativ): Seit seinem neuen Job ist er sehr glücklich.",
      "كأداة ربط تأتي مع جملة فعلية، وكحرف جر تأتي مع حالة Dativ."
    ],
    "tableHeaders": [
      "Konjunktion",
      "Zeitbezug",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "seitdem / seit",
        "Beginn Vergangenheit → dauert noch an",
        "Seitdem ich bei GoGermany lerne, verstehe ich die Regeln viel besser."
      ]
    ],
    "examples": [
      [
        "<strong>Seitdem</strong> Sara in Deutschland <strong>lebt</strong>, <strong>hat</strong> sie viele neue Freunde gefunden.",
        "منذ أن تعيش سارة في ألمانيا، كوّنت العديد من الأصدقاء الجدد.",
        "Beginn bis heute"
      ],
      [
        "<strong>Seit</strong> wir regelmäßig <strong>üben</strong>, <strong>machen</strong> wir kaum noch Fehler.",
        "منذ أن نتدرب بانتظام، نادراً ما نرتكب أخطاء.",
        "seit als Konjunktion"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Seitdem",
        "ich jeden Morgen Sport mache, fühle ich mich viel fitter. (Seitdem / Bevor)",
        "Beginn bis heute"
      ],
      [
        "2. Seitdem er ein Auto",
        "hat",
        ", fährt er nicht mehr mit dem Bus. (haben)",
        "Verb am Ende"
      ]
    ],
    "mc": [
      "Wann benutzt man 'seitdem'?",
      [
        "Für eine Bedingung",
        "Für einen Zeitraum von einem Beginn in der Vergangenheit bis heute",
        "Für einen Gegengrund"
      ],
      1,
      "'seitdem' verbindet einen Startpunkt in der Vergangenheit mit der Gegenwart.",
      "تُستخدم seitdem للربط بين نقطة بداية في الماضي والحاضر."
    ]
  },
  {
    "id": "b2-temp-sobald",
    "level": "B2",
    "category": "16. Satzlehre • Temporalsätze",
    "title": "sobald",
    "subtitle": "Unmittelbare Aufeinanderfolge: direkt nachdem etwas passiert ist",
    "summaryDe": "Die Subjunktion 'sobald' drückt aus, dass eine Handlung sofort und ohne Verzögerung beginnt, wenn eine andere Handlung abgeschlossen ist.",
    "summaryAr": "تُستخدم أداة الربط sobald (حالما / بمجرد أن) للتعبير عن حدوث فعل مباشرة وفوراً بعد اكتمال فعل آخر.",
    "rule1": [
      "1. Bedeutung: sofort danach",
      "Sobald ich zu Hause ankomme, rufe ich dich an (= sofort bei meiner Ankunft).",
      "تعني مباشرة وفوراً عند حدوث الفعل الأول."
    ],
    "rule2": [
      "2. Verb-Endstellung",
      "Sobald der Unterricht zu Ende ist, gehen wir zusammen in die Mensa.",
      "يوضع الفعل المصرف في نهاية الجملة تماماً."
    ],
    "tableHeaders": [
      "Konjunktion",
      "Bedeutung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "sobald",
        "sofort / unmittelbar danach",
        "Sobald ich die Ergebnisse bekomme, sage ich dir Bescheid."
      ]
    ],
    "examples": [
      [
        "<strong>Sobald</strong> das Wetter besser <strong>wird</strong>, <strong>machen</strong> wir eine Radtour.",
        "بمجرد أن يتحسن الطقس، سنقوم بجولة بالدراجات.",
        "sofort danach"
      ],
      [
        "Schreib mir bitte eine Nachricht, <strong>sobald</strong> du gelandet <strong>bist</strong>!",
        "اكتب لي رسالة من فضلك بمجرد أن تهبط الطائرة!",
        "sobald + Perfekt"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Sobald",
        "der Regen aufhört, gehen wir spazieren. (Sobald / Während)",
        "unmittelbar danach"
      ],
      [
        "2. Ich bezahle die Rechnung, sobald ich mein Gehalt",
        "bekomme",
        ". (bekommen)",
        "Verb am Ende"
      ]
    ],
    "mc": [
      "Was drückt 'sobald' aus?",
      [
        "Gleichzeitigkeit über lange Zeit",
        "Unmittelbare Folge direkt nach Abschluss einer Handlung",
        "Einen Gegengrund"
      ],
      1,
      "'sobald' signalisiert, dass Handlung 2 unmittelbar nach Handlung 1 folgt.",
      "تدل sobald على التتابع الفوري."
    ]
  },
  {
    "id": "b2-temp-solange",
    "level": "B2",
    "category": "16. Satzlehre • Temporalsätze",
    "title": "solange",
    "subtitle": "Identische Zeitdauer zweier Handlungen (während der gesamten Zeit, in der...)",
    "summaryDe": "Mit 'solange' betont man, dass zwei Zustände oder Handlungen genau für dieselbe Zeitspanne gleichzeitig andauern und zusammen enden.",
    "summaryAr": "تُستخدم solange (طالما / ما دام) للتأكيد على أن حالتين أو فعلين يستمران معاً لنفس المدة الزمنية وينتهيان معاً.",
    "rule1": [
      "1. Identische Dauer",
      "Solange du noch Fieber hast, musst du im Bett bleiben (= für die ganze Dauer des Fiebers).",
      "تدل على استمرار الفعل طوال فترة تحقق الشرط الزمني."
    ],
    "rule2": [
      "2. Verb-Endstellung",
      "Wir nutzen den schönen Tag, solange die Sonne scheint.",
      "يوضع الفعل المصرف في نهاية الجملة."
    ],
    "tableHeaders": [
      "Konjunktion",
      "Bedeutung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "solange",
        "für die gesamte Dauer",
        "Solange der Kurs läuft, lernen wir jeden Tag neue Wörter."
      ]
    ],
    "examples": [
      [
        "<strong>Solange</strong> man neugierig <strong>bleibt</strong>, <strong>lernt</strong> man nie aus.",
        "طالما بقي الإنسان فضولياً، فلن يتوقف عن التعلم أبداً.",
        "identische Dauer"
      ],
      [
        "Du kannst gern bei uns wohnen, <strong>solange</strong> du noch keine eigene Wohnung <strong>hast</strong>.",
        "يمكنك السكن عندنا بكل سرور طالما لم تجد شقة خاصة بك بعد.",
        "solange"
      ]
    ],
    "cloze": [
      [
        "1.",
        "Solange",
        "die Ampel rot ist, müssen alle Autos warten. (Solange / Nachdem)",
        "gesamte Dauer"
      ],
      [
        "2. Wir spielen im Garten, solange es noch hell",
        "ist",
        ". (sein)",
        "Verb am Ende"
      ]
    ],
    "mc": [
      "Welche Subjunktion bedeutet 'für die gesamte Zeit, in der...'?",
      [
        "bevor",
        "solange",
        "nachdem"
      ],
      1,
      "'solange' bezeichnet eine deckungsgleiche Zeitdauer.",
      "تُستخدم solange للدلالة على تطابق المدة الزمنية."
    ]
  },
  {
    "id": "b1-temp-bis",
    "level": "B1",
    "category": "16. Satzlehre • Temporalsätze",
    "title": "bis",
    "subtitle": "Zeitlicher Endpunkt einer Handlung (Frage: Wie lange? Bis wann?)",
    "summaryDe": "Die Subjunktion 'bis' nennt den zeitlichen Endpunkt, an dem eine Handlung aufhört. Das konjugierte Verb steht am Satzende.",
    "summaryAr": "تحدد أداة الربط bis (حتى / إلى أن) نقطة النهاية الزمنية التي يتوقف عندها الفعل، ويوضع الفعل في نهاية الجملة.",
    "rule1": [
      "1. Endpunkt einer Dauer",
      "Ich warte am Bahnhof, bis dein Zug ankommt. Wir üben so lange, bis alle Schüler die Regel verstanden haben.",
      "تحدد لحظة انتهاء الفعل المستمر."
    ],
    "rule2": [
      "2. Vergleich: Subjunktion 'bis' vs. Präposition 'bis'",
      "Subjunktion: Bleib hier, bis der Regen aufhört! Präposition: Der Kurs dauert bis 13 Uhr / bis nächsten Freitag.",
      "كأداة ربط تأتي مع جملة فعلية، وكحرف جر تأتي مع اسم أو ظرف زمان."
    ],
    "tableHeaders": [
      "Verwendung",
      "Beispielsatz"
    ],
    "tableRows": [
      [
        "Subjunktion (+ Verb Ende)",
        "Warte bitte hier, bis ich wiederkomme!"
      ],
      [
        "Präposition (+ Zeitangabe)",
        "Das Büro ist bis 17:00 Uhr geöffnet."
      ]
    ],
    "examples": [
      [
        "Wir bleiben im Café sitzen, <strong>bis</strong> der Bus <strong>kommt</strong>.",
        "نبقى جالسين في المقهى حتى تأتي الحافلة.",
        "Endpunkt"
      ],
      [
        "Lies den Text noch einmal, <strong>bis</strong> du jedes Wort <strong>verstehst</strong>!",
        "اقرأ النص مرة أخرى حتى تفهم كل كلمة!",
        "bis + Verb Ende"
      ]
    ],
    "cloze": [
      [
        "1. Ich lerne jeden Abend, ",
        "bis",
        "ich müde bin. (bis / seitdem)",
        "Endpunkt → bis"
      ],
      [
        "2. Warte bitte am Ausgang, bis ich meine Tasche",
        "geholt habe",
        ". (holen + haben)",
        "Perfekt am Ende"
      ]
    ],
    "mc": [
      "Welche Subjunktion markiert den zeitlichen Endpunkt?",
      [
        "seitdem",
        "bis",
        "während"
      ],
      1,
      "'bis' gibt an, wann eine andauernde Handlung endet.",
      "تحدد أداة الربط bis نقطة النهاية الزمنية."
    ]
  }
];

const LEVEL_EXTRA_EXERCISES: Record<
  GrammarLevel,
  { cloze: GrammarClozeItem[]; mc: GrammarMcItem[] }
> = {
  "A1": {
    "cloze": [
      {
        "before": "Ich",
        "answer": "lerne",
        "after": "jeden Tag Deutsch bei GoGermany. (lernen)",
        "hint": "ich + -e"
      },
      {
        "before": "Wie",
        "answer": "heißen",
        "after": "Sie und wo wohnen Sie? (heißen – Sie)",
        "hint": "Sie + -en"
      },
      {
        "before": "Mein Bruder",
        "answer": "ist",
        "after": "22 Jahre alt. (sein)",
        "hint": "er + sein"
      },
      {
        "before": "Wir",
        "answer": "haben",
        "after": "am Montag um 9 Uhr Unterricht. (haben)",
        "hint": "wir + haben"
      },
      {
        "before": "Ich kaufe",
        "answer": "einen",
        "after": "Kugelschreiber und ein Heft. (der Kugelschreiber – Akk.)",
        "hint": "Akkusativ m → einen"
      },
      {
        "before": "Wann",
        "answer": "fährt",
        "after": "der Bus zum Bahnhof ab? (abfahren)",
        "hint": "a → ä: fährt ... ab"
      },
      {
        "before": "Sara",
        "answer": "spricht",
        "after": "Arabisch, Französisch und Deutsch. (sprechen)",
        "hint": "e → i: spricht"
      },
      {
        "before": "Am Wochenende",
        "answer": "besuchen",
        "after": "wir unsere Großeltern. (besuchen)",
        "hint": "wir + -en"
      },
      {
        "before": "Ich habe heute leider",
        "answer": "keine",
        "after": "Zeit. (die Zeit)",
        "hint": "Negation f → keine"
      },
      {
        "before": "Der Unterricht beginnt genau",
        "answer": "um",
        "after": "8:30 Uhr. (um / am / im)",
        "hint": "Uhrzeit → um"
      },
      {
        "before": "Ich komme",
        "answer": "aus",
        "after": "Marokko und wohne jetzt in Köln. (aus / nach)",
        "hint": "Herkunft → aus"
      },
      {
        "before": "Du",
        "answer": "musst",
        "after": "für die Prüfung viel üben. (müssen)",
        "hint": "du + müssen"
      },
      {
        "before": "Können Sie mir bitte",
        "answer": "helfen",
        "after": "? (helfen – Infinitiv am Ende)",
        "hint": "Satzklammer"
      },
      {
        "before": "Das Buch liegt auf",
        "answer": "dem",
        "after": "Tisch. (der Tisch – Wo?)",
        "hint": "Wo? → Dativ dem"
      },
      {
        "before": "Meine Eltern",
        "answer": "wohnen",
        "after": "in einer großen Wohnung. (wohnen)",
        "hint": "Plural → wohnen"
      },
      {
        "before": "Was",
        "answer": "liest",
        "after": "du gerade? (lesen)",
        "hint": "e → ie: liest"
      },
      {
        "before": "Wir gehen heute Abend",
        "answer": "ins",
        "after": "Kino. (in + das Kino)",
        "hint": "Wohin? → ins"
      },
      {
        "before": "Das Geschenk ist für",
        "answer": "meinen",
        "after": "Freund. (mein Freund)",
        "hint": "für + Akk m → meinen"
      }
    ],
    "mc": [
      {
        "question": "Welche Verbposition gilt im deutschen Aussagesatz?",
        "options": [
          "Position 1",
          "Position 2",
          "Ganz am Ende"
        ],
        "correctIndex": 1,
        "explanationDe": "Im Aussagesatz steht das konjugierte Verb immer auf Position 2.",
        "explanationAr": "في الجملة الخبرية يوضع الفعل المصرف دائماً في المركز الثاني."
      },
      {
        "question": "Welcher Artikel steht im Akkusativ Maskulin?",
        "options": [
          "der / ein",
          "den / einen",
          "dem / einem"
        ],
        "correctIndex": 1,
        "explanationDe": "Nur im Maskulinum ändert sich der Artikel im Akkusativ zu 'den / einen'.",
        "explanationAr": "في حالة النصب للمذكر فقط تتغير الأداة إلى den / einen."
      },
      {
        "question": "Wie lautet die richtige Form? 'Ihr ______ sehr fleißige Schüler.'",
        "options": [
          "sind",
          "seid",
          "habt"
        ],
        "correctIndex": 1,
        "explanationDe": "Bei 'ihr' lautet das Verb 'sein' im Präsens 'seid'.",
        "explanationAr": "مع الضمير ihr يكون تصريف الفعل sein هو seid."
      },
      {
        "question": "Welche Frage passt? '______ kommst du? – Aus Fes.'",
        "options": [
          "Wo",
          "Wohin",
          "Woher"
        ],
        "correctIndex": 2,
        "explanationDe": "'Woher?' fragt nach der Herkunft (Antwort mit 'aus').",
        "explanationAr": "تُسأل عن الأصل والمصدر بأداة الاستفهام Woher?."
      }
    ]
  },
  "A2": {
    "cloze": [
      {
        "before": "Gestern",
        "answer": "bin",
        "after": "ich schon um 6:30 Uhr aufgestanden. (sein / haben)",
        "hint": "Zustandsänderung → bin"
      },
      {
        "before": "Wir",
        "answer": "haben",
        "after": "am Samstag unsere Freunde eingeladen. (sein / haben)",
        "hint": "Akkusativobjekt → haben"
      },
      {
        "before": "Ich danke",
        "answer": "Ihnen",
        "after": "herzlich für die schnelle Hilfe. (Sie – Dativ)",
        "hint": "danken + Dativ → Ihnen"
      },
      {
        "before": "Das neue Kleid gefällt",
        "answer": "meiner",
        "after": "Schwester sehr gut. (meine Schwester)",
        "hint": "gefallen + Dativ f → meiner"
      },
      {
        "before": "Ich stelle die Flasche auf",
        "answer": "den",
        "after": "Tisch. (der Tisch – Wohin?)",
        "hint": "Wohin? → Akk den"
      },
      {
        "before": "Jetzt steht die Flasche auf",
        "answer": "dem",
        "after": "Tisch. (der Tisch – Wo?)",
        "hint": "Wo? → Dat dem"
      },
      {
        "before": "Ich lerne Deutsch, weil ich in Deutschland",
        "answer": "arbeiten möchte",
        "after": ". (arbeiten + möchten)",
        "hint": "Nebensatz → Verb am Ende"
      },
      {
        "before": "Sara spricht",
        "answer": "besser",
        "after": "Deutsch als ihr Bruder. (gut – Komparativ)",
        "hint": "gut → besser"
      },
      {
        "before": "Wir beeilen",
        "answer": "uns",
        "after": ", damit wir den Zug nicht verpassen. (wir – reflexiv)",
        "hint": "wir → uns"
      },
      {
        "before": "Er kommt nicht aus Berlin,",
        "answer": "sondern",
        "after": "aus Hamburg. (aber / sondern)",
        "hint": "Korrektur nach Negation → sondern"
      },
      {
        "before": "Meine Tante wohnt",
        "answer": "in der",
        "after": "Schweiz. (die Schweiz – Wo?)",
        "hint": "Land mit Artikel + Wo → in der"
      },
      {
        "before": "Kannst du",
        "answer": "mir",
        "after": "bitte dein Wörterbuch leihen? (ich – Dativ)",
        "hint": "leihen + Dat → mir"
      },
      {
        "before": "Ich interessiere mich sehr",
        "answer": "für",
        "after": "deutsche Geschichte. (sich interessieren ___)",
        "hint": "für + Akk"
      },
      {
        "before": "Gestern",
        "answer": "konnte",
        "after": "ich leider nicht kommen. (können – Präteritum)",
        "hint": "Präteritum → konnte"
      },
      {
        "before": "Das Essen schmeckt",
        "answer": "den",
        "after": "Kindern ausgezeichnet. (die Kinder – Dativ Pl.)",
        "hint": "Dativ Plural → den"
      },
      {
        "before": "Wir lernen schon",
        "answer": "seit",
        "after": "sechs Monaten bei GoGermany. (seit / vor)",
        "hint": "dauert an → seit"
      }
    ],
    "mc": [
      {
        "question": "Welches Hilfsverb braucht 'fahren' im Perfekt?",
        "options": [
          "haben",
          "sein",
          "werden"
        ],
        "correctIndex": 1,
        "explanationDe": "Bewegungsverben mit Ortswechsel bilden das Perfekt mit 'sein'.",
        "explanationAr": "أفعال الحركة والانتقال المكاني تأخذ الفعل المساعد sein في الماضي التام."
      },
      {
        "question": "Welcher Kasus steht nach 'helfen, danken, gefallen, gehören'?",
        "options": [
          "Nominativ",
          "Akkusativ",
          "Dativ"
        ],
        "correctIndex": 2,
        "explanationDe": "Alle diese Verben verlangen eine Dativ-Ergänzung (Wem?).",
        "explanationAr": "تأخذ هذه الأفعال دائماً حالة Dativ."
      },
      {
        "question": "Wie lautet der Komparativ von 'gern'?",
        "options": [
          "gerner",
          "lieber",
          "am liebsten"
        ],
        "correctIndex": 1,
        "explanationDe": "'gern' steigert unregelmäßig: gern – lieber – am liebsten.",
        "explanationAr": "صيغة المقارنة من gern هي lieber."
      },
      {
        "question": "Wo steht das Verb nach 'weil' oder 'dass'?",
        "options": [
          "Auf Position 1",
          "Auf Position 2",
          "Ganz am Satzende"
        ],
        "correctIndex": 2,
        "explanationDe": "Subjunktionen wie 'weil' und 'dass' leiten einen Nebensatz mit Verb-Endstellung ein.",
        "explanationAr": "تُرسل أدوات الربط مثل weil و dass الفعل المصرف إلى نهاية الجملة."
      }
    ]
  },
  "B1": {
    "cloze": [
      {
        "before": "Das ist der Kollege,",
        "answer": "dem",
        "after": "ich gestern geholfen habe. (der Kollege – Dat m)",
        "hint": "helfen + Dat m → dem"
      },
      {
        "before": "Die Frau,",
        "answer": "deren",
        "after": "Auto vor der Tür steht, ist unsere Lehrerin. (die Frau – Gen f)",
        "hint": "Genitiv f → deren"
      },
      {
        "before": "Obwohl es stark",
        "answer": "regnete",
        "after": ", gingen wir im Park spazieren. (regnen – Präteritum)",
        "hint": "obwohl → Verb am Ende"
      },
      {
        "before": "Ich lerne jeden Tag,",
        "answer": "um",
        "after": "die B1-Prüfung zu bestehen. (um / damit)",
        "hint": "gleiches Subjekt → um ... zu"
      },
      {
        "before": "Der Lehrer erklärt die Regel langsam,",
        "answer": "damit",
        "after": "alle sie verstehen. (um / damit)",
        "hint": "verschiedene Subjekte → damit"
      },
      {
        "before": "Nachdem ich gefrühstückt",
        "answer": "hatte",
        "after": ", ging ich zur Arbeit. (Plusquamperfekt)",
        "hint": "nachdem + Prät. im HS → hatte"
      },
      {
        "before": "Als ich ein Kind",
        "answer": "war",
        "after": ", wohnte ich in Marokko. (sein – Präteritum)",
        "hint": "einmalige Vergangenheit → als"
      },
      {
        "before": "Wenn ich mehr Zeit",
        "answer": "hätte",
        "after": ", würde ich noch eine Sprache lernen. (haben – Konj. II)",
        "hint": "Konjunktiv II → hätte"
      },
      {
        "before": "In Deutschland",
        "answer": "wird",
        "after": "viel Mineralwasser getrunken. (Passiv Präsens)",
        "hint": "Passiv Präsens → wird"
      },
      {
        "before": "Der Antrag",
        "answer": "wurde",
        "after": "gestern genehmigt. (Passiv Präteritum)",
        "hint": "Passiv Präteritum → wurde"
      },
      {
        "before": "Ich freue mich",
        "answer": "darauf",
        "after": ", dass wir uns bald wiedersehen. (sich freuen auf)",
        "hint": "da + r + auf → darauf"
      },
      {
        "before": "Vergiss nicht, die Tür",
        "answer": "abzuschließen",
        "after": "! (abschließen + zu)",
        "hint": "trennbar: ab-zu-schließen"
      },
      {
        "before": "Können Sie mir sagen,",
        "answer": "ob",
        "after": "der Zug pünktlich abfährt? (Ja/Nein-Frage)",
        "hint": "indirekte Ja/Nein-Frage → ob"
      },
      {
        "before": "Wegen",
        "answer": "des",
        "after": "schlechten Wetters blieb er zu Hause. (das Wetter – Gen.)",
        "hint": "wegen + Genitiv n → des"
      },
      {
        "before": "Wir gratulieren dem neuen",
        "answer": "Studenten",
        "after": "zur Prüfung. (der Student – n-Dekl.)",
        "hint": "n-Deklination → Studenten"
      },
      {
        "before": "Er hat ein",
        "answer": "neues",
        "after": "Smartphone gekauft. (neu – das Smartphone, Akk.)",
        "hint": "ein + Neutrum → -es"
      }
    ],
    "mc": [
      {
        "question": "Wann verwendet man 'als' statt 'wenn'?",
        "options": [
          "In der Zukunft",
          "Bei einmaligen Ereignissen in der Vergangenheit",
          "Bei regelmäßigen Wiederholungen"
        ],
        "correctIndex": 1,
        "explanationDe": "'als' steht ausschließlich für ein einmaliges Ereignis in der Vergangenheit.",
        "explanationAr": "تُستخدم als حصرياً لحدث وقع مرة واحدة في الماضي."
      },
      {
        "question": "Wie lautet das Relativpronomen im Dativ Plural?",
        "options": [
          "die",
          "den",
          "denen"
        ],
        "correctIndex": 2,
        "explanationDe": "Im Dativ Plural lautet das Relativpronomen 'denen' (z. B. Die Freunde, denen ich helfe).",
        "explanationAr": "ضمير الوصل في حالة Dativ الجمع هو denen."
      },
      {
        "question": "Welche Konjunktion steht bei unterschiedlichen Subjekten für einen Zweck?",
        "options": [
          "um ... zu",
          "damit",
          "obwohl"
        ],
        "correctIndex": 1,
        "explanationDe": "Bei verschiedenen Subjekten muss man 'damit' benutzen.",
        "explanationAr": "عند اختلاف الفاعل في الجملتين نستخدم damit."
      },
      {
        "question": "Welche Zeitform verlangt 'nachdem', wenn der Hauptsatz im Präteritum steht?",
        "options": [
          "Präsens",
          "Plusquamperfekt",
          "Futur I"
        ],
        "correctIndex": 1,
        "explanationDe": "Bei Präteritum im Hauptsatz steht im 'nachdem'-Satz das Plusquamperfekt.",
        "explanationAr": "عندما تكون الجملة الرئيسية في الماضي البسيط تأتي جملة nachdem في زمن Plusquamperfekt."
      }
    ]
  },
  "B2": {
    "cloze": [
      {
        "before": "Der Minister erklärte, die wirtschaftliche Lage",
        "answer": "sei",
        "after": "stabil. (sein – Konjunktiv I)",
        "hint": "Konjunktiv I → sei"
      },
      {
        "before": "Dieses Problem",
        "answer": "lässt",
        "after": "sich leicht lösen. (sich lassen – Passiversatz)",
        "hint": "lässt sich + Infinitiv"
      },
      {
        "before": "Die Hausordnung ist von allen",
        "answer": "einzuhalten",
        "after": ". (einhalten – sein + zu)",
        "hint": "sein + zu = müssen + Passiv"
      },
      {
        "before": "Das",
        "answer": "lachende",
        "after": "Kind spielt im Garten. (lachen – Partizip I)",
        "hint": "Partizip I + -e"
      },
      {
        "before": "Der",
        "answer": "korrigierte",
        "after": "Text liegt auf dem Tisch. (korrigieren – Partizip II)",
        "hint": "Partizip II + -e"
      },
      {
        "before": "Wenn ich gestern früher losgefahren",
        "answer": "wäre",
        "after": ", hätte ich den Zug erreicht. (Konj. II Verg.)",
        "hint": "irreale Vergangenheit → wäre"
      },
      {
        "before": "Er tut so, als",
        "answer": "wüsste",
        "after": "er alles. (wissen – Konjunktiv II nach 'als')",
        "hint": "als + Konj. II → wüsste"
      },
      {
        "before": "Trotz",
        "answer": "seiner",
        "after": "Erkältung nahm er an der Sitzung teil. (seine Erkältung)",
        "hint": "trotz + Genitiv f → seiner"
      },
      {
        "before": "Du kannst deine Aussprache verbessern,",
        "answer": "indem",
        "after": "du laut liest. (indem / während)",
        "hint": "Mittel → indem"
      },
      {
        "before": "Es regnete stark,",
        "answer": "sodass",
        "after": "die Straßen überflutet waren. (sodass / obwohl)",
        "hint": "Folge → sodass"
      },
      {
        "before": "Bis nächste Woche werde ich das Buch",
        "answer": "gelesen haben",
        "after": ". (Futur II)",
        "hint": "werden + Partizip II + haben"
      },
      {
        "before": "Jetzt",
        "answer": "ist",
        "after": "die Tür abgeschlossen. (Zustandspassiv Präsens)",
        "hint": "Zustandspassiv → ist"
      },
      {
        "before": "Ich wünsche dir alles",
        "answer": "Gute",
        "after": "für die Zukunft! (gut – substantiviert)",
        "hint": "alles + -e → Gute"
      },
      {
        "before": "Gibt es etwas",
        "answer": "Neues",
        "after": "zu berichten? (neu – substantiviert)",
        "hint": "etwas + -es → Neues"
      },
      {
        "before": "Die Eltern sind sehr stolz",
        "answer": "auf",
        "after": "ihre Kinder. (stolz ___)",
        "hint": "stolz auf + Akk"
      },
      {
        "before": "Ich bin mit dem Ergebnis sehr",
        "answer": "zufrieden",
        "after": ". (zufrieden mit)",
        "hint": "zufrieden"
      }
    ],
    "mc": [
      {
        "question": "Wodurch ersetzt man 'können + Passiv' häufig im B2-Stil?",
        "options": [
          "sein + zu + Infinitiv",
          "sich lassen + Infinitiv oder Adjektive auf -bar",
          "hatte + Partizip II"
        ],
        "correctIndex": 1,
        "explanationDe": "'sich lassen + Infinitiv' und Adjektive auf '-bar' ersetzen 'können + Passiv'.",
        "explanationAr": "تُستخدم صيغة sich lassen والصفات المنتهية بـ -bar كبديل لـ können + Passiv."
      },
      {
        "question": "Wann verwendet man den Konjunktiv I hauptsächlich?",
        "options": [
          "Für irreale Wünsche",
          "Für die indirekte Rede in Nachrichten und Berichten",
          "Für Befehle"
        ],
        "correctIndex": 1,
        "explanationDe": "Der Konjunktiv I dient der neutralen Wiedergabe fremder Aussagen in Medien und Wissenschaft.",
        "explanationAr": "تُستخدم صيغة Konjunktiv I لنقل الكلام غير المباشر في الأخبار والتقارير."
      },
      {
        "question": "Wofür steht die Reihenfolge 'TeKaMoLo'?",
        "options": [
          "Temporal – Kausal – Modal – Lokal",
          "Tempus – Kasus – Modus – Lokal",
          "Teil – Kapitel – Modul – Lösung"
        ],
        "correctIndex": 0,
        "explanationDe": "TeKaMoLo beschreibt die Standardfolge von Angaben im Mittelfeld.",
        "explanationAr": "تحدد قاعدة TeKaMoLo الترتيب القياسي للمكملات الظرفية: الزمان، السبب، الكيفية، المكان."
      },
      {
        "question": "Welches Verb ist NICHT passivfähig?",
        "options": [
          "untersuchen",
          "bekommen",
          "reparieren"
        ],
        "correctIndex": 1,
        "explanationDe": "'bekommen' (wie haben, besitzen, kosten, wissen) bildet kein Passiv.",
        "explanationAr": "الفعل bekommen غير قابل للبناء للمجهول."
      }
    ]
  }
};

function ensureAtLeast25Exercises(topic: GrammarTopic): GrammarTopic {
  const levelPool = LEVEL_EXTRA_EXERCISES[topic.level] || LEVEL_EXTRA_EXERCISES.A1;
  const clozeItems: GrammarClozeItem[] = [...(topic.clozeExercise?.items || [])];
  const mcItems: GrammarMcItem[] = [...(topic.mcExercise?.items || [])];

  let cIdx = 0;
  while (clozeItems.length < 20 && cIdx < levelPool.cloze.length) {
    const candidate = levelPool.cloze[cIdx++];
    const alreadyExists = clozeItems.some(
      (it) => it.after === candidate.after && it.answer === candidate.answer
    );
    if (!alreadyExists) {
      clozeItems.push({
        before: `${clozeItems.length + 1}. ${candidate.before}`,
        answer: candidate.answer,
        after: candidate.after,
        hint: candidate.hint,
      });
    }
  }

  const fallbackPool: GrammarClozeItem[] = [
    ...LEVEL_EXTRA_EXERCISES.A1.cloze,
    ...LEVEL_EXTRA_EXERCISES.A2.cloze,
    ...LEVEL_EXTRA_EXERCISES.B1.cloze,
  ];
  let fIdx = 0;
  while (clozeItems.length < 20 && fIdx < fallbackPool.length) {
    const candidate = fallbackPool[fIdx++];
    const alreadyExists = clozeItems.some(
      (it) => it.after === candidate.after && it.answer === candidate.answer
    );
    if (!alreadyExists) {
      clozeItems.push({
        before: `${clozeItems.length + 1}. ${candidate.before}`,
        answer: candidate.answer,
        after: candidate.after,
        hint: candidate.hint,
      });
    }
  }

  let mIdx = 0;
  while (mcItems.length < 5 && mIdx < levelPool.mc.length) {
    const candidate = levelPool.mc[mIdx++];
    const alreadyExists = mcItems.some((q) => q.question === candidate.question);
    if (!alreadyExists) {
      mcItems.push({ ...candidate });
    }
  }

  return {
    ...topic,
    clozeExercise: { ...topic.clozeExercise, items: clozeItems },
    mcExercise: { ...topic.mcExercise, items: mcItems },
  };
}

export const DOZENTEN_GRAMMAR_TOPICS: GrammarTopic[] = TOPIC_CATALOG_SPEC.map((entry) => {
  if (entry.ref && DETAILED_TOPICS[entry.ref]) {
    const base = DETAILED_TOPICS[entry.ref];
    const rawCat = entry.subGroup || base.category;
    return ensureAtLeast25Exercises({
      ...base,
      category: CANONICAL_CATEGORY_MAP[rawCat] || rawCat,
    });
  }

  const r1 = entry.rule1 || ["1. Grundregel", "", ""];
  const r2 = entry.rule2 || ["2. Besonderheiten", "", ""];
  const r3 = entry.rule3 || [
    "3. Wortstellung & Signalwörter",
    "Achten Sie im Hauptsatz immer auf das konjugierte Verb auf Position 2 und im Nebensatz auf das Verb ganz am Ende.",
    "انتبه دائماً إلى وضع الفعل المصرف في المركز الثاني في الجملة الرئيسية وفي نهاية الجملة تماماً في الجملة الجانبية.",
  ];
  const r4 = entry.rule4 || [
    "4. Lernstrategie für Prüfung & Alltag (Goethe / telc)",
    "Lernen Sie jedes Grammatikmuster immer anhand eines kompletten Mustersatzes laut auswendig und bilden Sie sofort zwei eigene Sätze aus Ihrem Alltag.",
    "احفظ كل قاعدة نحوية من خلال جملة نموذجية كاملة بصوت عالٍ، ثم كوّن جملتين من حياتك اليومية لتثبيت القاعدة.",
  ];

  const headers = entry.tableHeaders || [];
  const rows = entry.tableRows || [];
  const examples = entry.examples || [];
  const cloze = entry.cloze || [];
  const mc = entry.mc || ["", [], 0, "", ""];
  const mistakes: GrammarMistake[] = entry.mistakes || [
    {
      wrong: "Falscher Satzbau ohne Beachtung der Verbposition / Endung",
      right: examples[0] ? examples[0][0].replace(/<[^>]*>/g, "") : "Korrekter Mustersatz",
      reasonDe:
        "Prüfen Sie zuerst das Subjekt (Wer?), dann den Kasus/Artikel und zuletzt die genaue Verbposition.",
      reasonAr:
        "حدد أولاً الفاعل، ثم الحالة الإعرابية والأداة، وأخيراً موقع الفعل الصحيح في الجملة.",
    },
  ];

  const badges: DafArticleBadge[] = ["art-der", "art-die", "art-das", "art-pl"];
  const rawCat = entry.category || "1. Verben • Konjugation";

  return ensureAtLeast25Exercises({
    id: entry.id || "topic",
    level: entry.level || "A1",
    category: CANONICAL_CATEGORY_MAP[rawCat] || rawCat,
    title: entry.title || "",
    subtitle: entry.subtitle || "",
    summaryDe: entry.summaryDe || "",
    summaryAr: entry.summaryAr || "",
    rules: [
      { headingDe: r1[0], textDe: r1[1], textAr: r1[2] },
      { headingDe: r2[0], textDe: r2[1], textAr: r2[2] },
      { headingDe: r3[0], textDe: r3[1], textAr: r3[2] },
      { headingDe: r4[0], textDe: r4[1], textAr: r4[2] },
    ],
    mistakes,
    table: {
      captionDe: "Systematische Übersicht: " + (entry.title || ""),
      headers,
      rows: rows.map((r, rIdx) => ({
        label: r[0],
        cells: r.slice(1).map((cellText, cIdx) => ({
          text: cellText,
          badge: cIdx === 0 ? badges[rIdx % badges.length] : null,
        })),
      })),
    },
    examples: examples.map((ex) => ({ de: ex[0], ar: ex[1], note: ex[2] })),
    clozeExercise: {
      instructionDe: "Ergänzen Sie die Lücken passend zur Grammatikregel.",
      instructionAr: "أكمل الفراغات بما يناسب القاعدة النحوية.",
      items: cloze.map((c) => ({ before: c[0], answer: c[1], after: c[2], hint: c[3] })),
    },
    mcExercise: {
      instructionDe: "Wählen Sie die grammatisch richtige Lösung aus.",
      items: [
        {
          question: mc[0],
          options: mc[1],
          correctIndex: mc[2],
          explanationDe: mc[3],
          explanationAr: mc[4],
        },
      ],
    },
  });
});

export const DOZENTEN_VERB_LISTS: Record<VerbListTabKey, VerbListTable> = {
  "starkeVerben": {
    "title": "Liste starker und unregelmäßiger Verben (A1–B2)",
    "desc": "Infinitiv – Präsens (er/sie/es) – Präteritum – Perfekt (haben/sein) – Arabisch",
    "headers": [
      "Infinitiv",
      "Präsens (3. Sg.)",
      "Präteritum",
      "Perfekt",
      "Arabisch"
    ],
    "rows": [
      [
        "anfangen",
        "fängt an",
        "fing an",
        "hat angefangen",
        "يبدأ"
      ],
      [
        "anrufen",
        "ruft an",
        "rief an",
        "hat angerufen",
        "يتصل هاتفياً"
      ],
      [
        "aufstehen",
        "steht auf",
        "stand auf",
        "ist aufgestanden",
        "يستيقظ"
      ],
      [
        "beginnen",
        "beginnt",
        "begann",
        "hat begonnen",
        "يبدأ"
      ],
      [
        "bekommen",
        "bekommt",
        "bekam",
        "hat bekommen",
        "يحصل على"
      ],
      [
        "bleiben",
        "bleibt",
        "blieb",
        "ist geblieben",
        "يبقى"
      ],
      [
        "bringen",
        "bringt",
        "brachte",
        "hat gebracht",
        "يحضر"
      ],
      [
        "denken",
        "denkt",
        "dachte",
        "hat gedacht",
        "يفكر / يظن"
      ],
      [
        "einladen",
        "lädt ein",
        "lud ein",
        "hat eingeladen",
        "يدعو"
      ],
      [
        "essen",
        "isst",
        "aß",
        "hat gegessen",
        "يأكل"
      ],
      [
        "fahren",
        "fährt",
        "fuhr",
        "ist gefahren",
        "يسافر / يقود"
      ],
      [
        "finden",
        "findet",
        "fand",
        "hat gefunden",
        "يجد"
      ],
      [
        "fliegen",
        "fliegt",
        "flog",
        "ist geflogen",
        "يطير"
      ],
      [
        "geben",
        "gibt",
        "gab",
        "hat gegeben",
        "يعطي"
      ],
      [
        "gehen",
        "geht",
        "ging",
        "ist gegangen",
        "يذهب"
      ],
      [
        "helfen",
        "hilft",
        "half",
        "hat geholfen",
        "يساعد"
      ],
      [
        "kennen",
        "kennt",
        "kannte",
        "hat gekannt",
        "يعرف"
      ],
      [
        "kommen",
        "kommt",
        "kam",
        "ist gekommen",
        "يأتي"
      ],
      [
        "lassen",
        "lässt",
        "ließ",
        "hat gelassen",
        "يترك / يدع"
      ],
      [
        "laufen",
        "läuft",
        "lief",
        "ist gelaufen",
        "يركض / يمشي"
      ],
      [
        "lesen",
        "liest",
        "las",
        "hat gelesen",
        "يقرأ"
      ],
      [
        "nehmen",
        "nimmt",
        "nahm",
        "hat genommen",
        "يأخذ"
      ],
      [
        "schlafen",
        "schläft",
        "schlief",
        "hat geschlafen",
        "ينام"
      ],
      [
        "schreiben",
        "schreibt",
        "schrieb",
        "hat geschrieben",
        "يكتب"
      ],
      [
        "schwimmen",
        "schwimmt",
        "schwamm",
        "ist geschwommen",
        "يسبح"
      ],
      [
        "sehen",
        "sieht",
        "sah",
        "hat gesehen",
        "يرى"
      ],
      [
        "sein",
        "ist",
        "war",
        "ist gewesen",
        "يكون"
      ],
      [
        "singen",
        "singt",
        "sang",
        "hat gesungen",
        "يغني"
      ],
      [
        "sprechen",
        "spricht",
        "sprach",
        "hat gesprochen",
        "يتحدث"
      ],
      [
        "stehen",
        "steht",
        "stand",
        "hat gestanden",
        "يقف"
      ],
      [
        "treffen",
        "trifft",
        "traf",
        "hat getroffen",
        "يقابل"
      ],
      [
        "trinken",
        "trinkt",
        "trank",
        "hat getrunken",
        "يشرب"
      ],
      [
        "vergessen",
        "vergisst",
        "vergaß",
        "hat vergessen",
        "ينسى"
      ],
      [
        "verstehen",
        "versteht",
        "verstand",
        "hat verstanden",
        "يفهم"
      ],
      [
        "wissen",
        "weiß",
        "wusste",
        "hat gewusst",
        "يعلم"
      ]
    ]
  },
  "verbenMitPraep": {
    "title": "Liste der Verben mit Präpositional-Ergänzung (A2–B2)",
    "desc": "Verb + Präposition + Kasus + Fragewort + Beispielsatz",
    "headers": [
      "Verb + Präposition",
      "Kasus",
      "Fragewort (Sache/Person)",
      "Beispielsatz",
      "Arabisch"
    ],
    "rows": [
      [
        "achten auf",
        "Akkusativ",
        "Worauf? / Auf wen?",
        "Bitte achten Sie auf die Rechtschreibung.",
        "ينتبه إلى"
      ],
      [
        "anfangen mit",
        "Dativ",
        "Womit? / Mit wem?",
        "Wir fangen morgen mit dem neuen Kurs an.",
        "يبدأ بـ"
      ],
      [
        "antworten auf",
        "Akkusativ",
        "Worauf? / Auf wen?",
        "Er antwortet schnell auf meine E-Mail.",
        "يرد على"
      ],
      [
        "sich ärgern über",
        "Akkusativ",
        "Worüber? / Über wen?",
        "Sie ärgert sich über die Verspätung.",
        "يغضب من"
      ],
      [
        "aufhören mit",
        "Dativ",
        "Womit? / Mit wem?",
        "Er hat mit dem Rauchen aufgehört.",
        "يتوقف عن"
      ],
      [
        "sich bedanken bei / für",
        "Dat / Akk",
        "Bei wem? / Wofür?",
        "Ich bedanke mich herzlich für Ihre Hilfe.",
        "يشكر على"
      ],
      [
        "berichten über",
        "Akkusativ",
        "Worüber? / Über wen?",
        "Die Zeitung berichtet über das Projekt.",
        "يقدم تقريراً عن"
      ],
      [
        "sich bewerben um",
        "Akkusativ",
        "Worum?",
        "Sie bewirbt sich um eine Stelle als Ärztin.",
        "يتقدم بطلب لـ"
      ],
      [
        "bitten um",
        "Akkusativ",
        "Worum?",
        "Ich bitte Sie um einen Termin.",
        "يطلب / يلتمس"
      ],
      [
        "danken für",
        "Akkusativ",
        "Wofür?",
        "Wir danken Ihnen für die Einladung.",
        "يشكر على"
      ],
      [
        "denken an",
        "Akkusativ",
        "Woran? / An wen?",
        "Ich denke oft an meine Familie.",
        "يفكر في"
      ],
      [
        "diskutieren über",
        "Akkusativ",
        "Worüber? / Über wen?",
        "Wir diskutieren über die Prüfung.",
        "يناقش حول"
      ],
      [
        "einladen zu",
        "Dativ",
        "Wozu? / Zu wem?",
        "Ich lade dich zu meinem Geburtstag ein.",
        "يدعو إلى"
      ],
      [
        "sich entscheiden für",
        "Akkusativ",
        "Wofür? / Für wen?",
        "Er entscheidet sich für das Studium.",
        "يقرر لصالح"
      ],
      [
        "sich entschuldigen bei / für",
        "Dat / Akk",
        "Bei wem? / Wofür?",
        "Ich entschuldige mich für die Störung.",
        "يعتذر عن"
      ],
      [
        "sich erinnern an",
        "Akkusativ",
        "Woran? / An wen?",
        "Erinnerst du dich an unseren Lehrer?",
        "يتذكر"
      ],
      [
        "fragen nach",
        "Dativ",
        "Wonach? / Nach wem?",
        "Der Tourist fragt nach dem Bahnhof.",
        "يسأل عن"
      ],
      [
        "sich freuen auf",
        "Akkusativ",
        "Worauf? / Auf wen?",
        "Ich freue mich auf den Urlaub (Zukunft).",
        "يتطلع بفرح إلى"
      ],
      [
        "sich freuen über",
        "Akkusativ",
        "Worüber? / Über wen?",
        "Ich freue mich über das Geschenk (Gegenwart).",
        "يفرح بـ"
      ],
      [
        "gehören zu",
        "Dativ",
        "Wozu? / Zu wem?",
        "Das Buch gehört zu den besten Werken.",
        "ينتمي إلى"
      ],
      [
        "glauben an",
        "Akkusativ",
        "Woran? / An wen?",
        "Wir glauben an unseren Erfolg.",
        "يؤمن بـ"
      ],
      [
        "helfen bei",
        "Dativ",
        "Wobei?",
        "Kannst du mir bei den Hausaufgaben helfen?",
        "يساعد في"
      ],
      [
        "hoffen auf",
        "Akkusativ",
        "Worauf?",
        "Alle hoffen auf gutes Wetter.",
        "يأمل في"
      ],
      [
        "sich interessieren für",
        "Akkusativ",
        "Wofür? / Für wen?",
        "Er interessiert sich für deutsche Geschichte.",
        "يهتم بـ"
      ],
      [
        "sich kümmern um",
        "Akkusativ",
        "Worum? / Um wen?",
        "Die Krankenschwester kümmert sich um den Patienten.",
        "يعتني بـ"
      ],
      [
        "lachen über",
        "Akkusativ",
        "Worüber? / Über wen?",
        "Alle lachen über den Witz.",
        "يضحك على"
      ],
      [
        "nachdenken über",
        "Akkusativ",
        "Worüber? / Über wen?",
        "Ich denke über deine Idee nach.",
        "يتمعن / يفكر في"
      ],
      [
        "sprechen mit / über",
        "Dat / Akk",
        "Mit wem? / Worüber?",
        "Wir sprechen mit dem Chef über das Gehalt.",
        "يتحدث مع / عن"
      ],
      [
        "teilnehmen an",
        "Dativ",
        "Woran?",
        "Viele Schüler nehmen an der Prüfung teil.",
        "يشارك في"
      ],
      [
        "träumen von",
        "Dativ",
        "Wovon? / Von wem?",
        "Sie träumt von einer Reise nach Berlin.",
        "يحلم بـ"
      ],
      [
        "sich vorbereiten auf",
        "Akkusativ",
        "Worauf?",
        "Wir bereiten uns auf den B1-Test vor.",
        "يستعد لـ"
      ],
      [
        "warten auf",
        "Akkusativ",
        "Worauf? / Auf wen?",
        "Ich warte seit zehn Minuten auf den Bus.",
        "ينتظر"
      ]
    ]
  },
  "verbenKasus": {
    "title": "Liste der Verben mit Dativ & Dativ + Akkusativ (A1–B1)",
    "desc": "Wichtige Verben, die eine Dativ-Ergänzung (Wem?) verlangen",
    "headers": [
      "Verb",
      "Kasus-Muster",
      "Beispielsatz",
      "Typischer Fehler",
      "Arabisch"
    ],
    "rows": [
      [
        "antworten",
        "Dativ (Person)",
        "Der Schüler antwortet dem Lehrer.",
        "NICHT: den Lehrer",
        "يجيب"
      ],
      [
        "danken",
        "Dativ (Person)",
        "Ich danke Ihnen herzlich.",
        "NICHT: Sie",
        "يشكر"
      ],
      [
        "fehlen",
        "Dativ (Person)",
        "Du fehlst mir sehr.",
        "NICHT: mich",
        "يفتقد / ينقص"
      ],
      [
        "folgen",
        "Dativ (Person/Sache)",
        "Bitte folgen Sie dem Schild.",
        "NICHT: das Schild",
        "يتبع"
      ],
      [
        "gefallen",
        "Dativ (Person)",
        "Die Stadt gefällt mir gut.",
        "NICHT: mich",
        "يعجب"
      ],
      [
        "gehören",
        "Dativ (Person)",
        "Das Handy gehört meiner Schwester.",
        "NICHT: meine Schwester",
        "يخص / ينتمي لـ"
      ],
      [
        "glauben",
        "Dativ (Person)",
        "Ich glaube dir nicht.",
        "NICHT: dich",
        "يصدق"
      ],
      [
        "gratulieren",
        "Dativ (Person)",
        "Wir gratulieren dir zum Geburtstag.",
        "NICHT: dich",
        "يهنئ"
      ],
      [
        "helfen",
        "Dativ (Person)",
        "Kann ich Ihnen helfen?",
        "NICHT: Sie",
        "يساعد"
      ],
      [
        "passen",
        "Dativ (Person)",
        "Die Jacke passt ihm perfekt.",
        "NICHT: ihn",
        "يناسب"
      ],
      [
        "passieren",
        "Dativ (Person)",
        "Was ist dir passiert?",
        "NICHT: dich",
        "يحدث لـ"
      ],
      [
        "schmecken",
        "Dativ (Person)",
        "Das Essen schmeckt den Kindern.",
        "NICHT: die Kinder",
        "يستطيب / يعجب مذاقه"
      ],
      [
        "vertrauen",
        "Dativ (Person)",
        "Er vertraut seinem Freund.",
        "NICHT: seinen Freund",
        "يثق بـ"
      ],
      [
        "wehtun",
        "Dativ (Person)",
        "Mein Kopf tut mir weh.",
        "NICHT: mich",
        "يؤلم"
      ],
      [
        "geben / schenken / zeigen",
        "Dativ + Akkusativ",
        "Ich gebe dem Schüler (Dat) das Buch (Akk).",
        "Person = Dat, Sache = Akk",
        "يعطي / يهدي / يري"
      ]
    ]
  },
  "adjektivePraep": {
    "title": "Liste der Adjektive mit Präpositionen (B1–B2)",
    "desc": "Adjektiv + Präposition + Kasus + Beispielsatz",
    "headers": [
      "Adjektiv + Präposition",
      "Kasus",
      "Beispielsatz",
      "Arabisch"
    ],
    "rows": [
      [
        "abhängig sein von",
        "Dativ",
        "Der Erfolg ist von deiner Arbeit abhängig.",
        "معتمد على"
      ],
      [
        "bekannt sein für",
        "Akkusativ",
        "Deutschland ist für seine Autos bekannt.",
        "مشهور بـ"
      ],
      [
        "beliebt sein bei",
        "Dativ",
        "Der Lehrer ist bei allen Schülern beliebt.",
        "محبوب لدى"
      ],
      [
        "bereit sein zu / für",
        "Dat / Akk",
        "Wir sind bereit für die Prüfung.",
        "مستعد لـ"
      ],
      [
        "böse sein auf",
        "Akkusativ",
        "Bist du noch böse auf mich?",
        "غاضب من"
      ],
      [
        "dankbar sein für",
        "Akkusativ",
        "Ich bin dir für deine Hilfe sehr dankbar.",
        "ممتن لـ"
      ],
      [
        "eifersüchtig sein auf",
        "Akkusativ",
        "Er ist eifersüchtig auf seinen Bruder.",
        "غيور من"
      ],
      [
        "einverstanden sein mit",
        "Dativ",
        "Ich bin mit deinem Vorschlag einverstanden.",
        "موافق على"
      ],
      [
        "enttäuscht sein von",
        "Dativ",
        "Sie war von dem Ergebnis enttäuscht.",
        "خائب الأمل من"
      ],
      [
        "freundlich sein zu",
        "Dativ",
        "Die Verkäuferin ist sehr freundlich zu den Kunden.",
        "ودود مع"
      ],
      [
        "froh sein über",
        "Akkusativ",
        "Wir sind froh über die gute Nachricht.",
        "سعيد بـ"
      ],
      [
        "gespannt sein auf",
        "Akkusativ",
        "Ich bin gespannt auf den neuen Film.",
        "متشوق لـ"
      ],
      [
        "glücklich sein über",
        "Akkusativ",
        "Er ist glücklich über seinen neuen Job.",
        "سعيد بـ"
      ],
      [
        "interessiert sein an",
        "Dativ",
        "Viele Studenten sind an einem Praktikum interessiert.",
        "مهتم بـ"
      ],
      [
        "neidisch sein auf",
        "Akkusativ",
        "Man sollte nicht neidisch auf andere sein.",
        "حاسد لـ"
      ],
      [
        "reich sein an",
        "Dativ",
        "Obst ist reich an Vitaminen.",
        "غني بـ"
      ],
      [
        "schuld sein an",
        "Dativ",
        "Das schlechte Wetter ist schuld an dem Stau.",
        "مذنب / مسؤول عن"
      ],
      [
        "stolz sein auf",
        "Akkusativ",
        "Die Eltern sind stolz auf ihre Tochter.",
        "فخور بـ"
      ],
      [
        "traurig sein über",
        "Akkusativ",
        "Sie ist traurig über den Abschied.",
        "حزين على"
      ],
      [
        "überzeugt sein von",
        "Dativ",
        "Ich bin von dieser Methode überzeugt.",
        "مقتنع بـ"
      ],
      [
        "verliebt sein in",
        "Akkusativ",
        "Er ist unsterblich in sie verliebt.",
        "واقع في حب"
      ],
      [
        "zufrieden sein mit",
        "Dativ",
        "Bist du mit deiner Note zufrieden?",
        "راضٍ عن"
      ]
    ]
  }
};

export const DOZENTEN_C_TESTS: CTestExercise[] = [
  {
    "id": "ctest-ausbildung",
    "level": "B1",
    "title": "C-Test 1: Duale Ausbildung in Deutschland",
    "instructionDe": "Ergänzen Sie die fehlenden zweiten Worthälften im Text.",
    "segments": [
      {
        "text": "In Deutschland entscheiden sich viele junge Menschen nach der Schule für eine duale Aus"
      },
      {
        "answer": "bildung",
        "hint": "Aus..."
      },
      {
        "text": ". Das bedeutet, dass sie an drei bis vier Tagen in der Woche in einem Bet"
      },
      {
        "answer": "rieb",
        "hint": "Bet..."
      },
      {
        "text": " arbeiten und an ein bis zwei Tagen die Berufs"
      },
      {
        "answer": "schule",
        "hint": "Berufs..."
      },
      {
        "text": " besuchen. Dort ler"
      },
      {
        "answer": "nen",
        "hint": "ler..."
      },
      {
        "text": " sie nicht nur die Theorie, sondern verdienen auch schon ihr ers"
      },
      {
        "answer": "tes",
        "hint": "ers..."
      },
      {
        "text": " eigenes Gehalt."
      }
    ]
  },
  {
    "id": "diktat-rechtschreibung",
    "level": "A2",
    "title": "Rechtschreib- & Diktat-Training (Groß-/Kleinschreibung & s / ss / ß)",
    "instructionDe": "Setzen Sie die Wörter in der richtigen deutschen Rechtschreibung ein.",
    "clozeItems": [
      {
        "before": "1. Wie",
        "answer": "heißen",
        "after": "Sie und in welcher Straße wohnen Sie? (heissen / heißen)",
        "hint": "langer Vokal → ß"
      },
      {
        "before": "2. Wir wünschen Ihnen viel Erfolg beim",
        "answer": "Lernen",
        "after": "! (lernen / Lernen)",
        "hint": "beim + Nomen → groß"
      },
      {
        "before": "3. Ich weiß,",
        "answer": "dass",
        "after": "der Kurs morgen pünktlich beginnt. (das / dass)",
        "hint": "Konjunktion → dass"
      },
      {
        "before": "4. Zum Frühstück trinke ich gern",
        "answer": "frischen",
        "after": "Orangensaft. (frischen / Frischen)",
        "hint": "Adjektiv → klein"
      }
    ]
  }
];

export const DOZENTEN_READING_TEXTS: ReadingTextItem[] = [
  {
    "id": "lesen-a1-alltag",
    "level": "A1",
    "title": "Ein Tag im Leben von Youssef in Köln",
    "textDe": "Youssef ist 24 Jahre alt und kommt aus Fes in Marokko. Seit drei Monaten wohnt er in Köln und besucht jeden Vormittag einen Intensiv-Deutschkurs bei GoGermany. Um 7:00 Uhr steht er auf, duscht und frühstückt ein Brötchen mit Käse und einer Tasse Kaffee. Um 8:15 Uhr fährt er mit der Straßenbahn ins Zentrum. Der Unterricht beginnt pünktlich um 9:00 Uhr und dauert bis 13:15 Uhr. In der Pause spricht Youssef mit seinen Mitschülern aus Syrien, Spanien und der Türkei nur auf Deutsch. Am Nachmittag lernt er zwei Stunden in der Bibliothek und kauft danach im Supermarkt frisches Gemüse ein. Abends ruft er seine Familie an.",
    "textAr": "يوسف عمره 24 سنة وهو قادم من فاس في المغرب. منذ ثلاثة أشهر يسكن في مدينة كولن ويحضر كل صباح دورة مكثفة في اللغة الألمانية. يستيقظ الساعة 7:00، يستحم ويتناول الفطور. يذهب بالترام إلى وسط المدينة ويبدأ الدرس الساعة 9:00 تماماً. في الاستراحة يتحدث بالألمانية فقط مع زملائه. بعد الظهر يدرس ساعتين في المكتبة ثم يتسوق في السوبرماركت وفي المساء يتصل بعائلته.",
    "questions": [
      {
        "stmt": "1. Youssef wohnt seit drei Jahren in Köln.",
        "correct": false,
        "explanation": "Falsch – im Text steht: 'Seit drei Monaten wohnt er in Köln.'"
      },
      {
        "stmt": "2. Er fährt morgens mit der Straßenbahn zum Sprachkurs.",
        "correct": true,
        "explanation": "Richtig – 'Um 8:15 Uhr fährt er mit der Straßenbahn ins Zentrum.'"
      },
      {
        "stmt": "3. In der Pause sprechen die Schüler meistens Arabisch.",
        "correct": false,
        "explanation": "Falsch – sie sprechen 'nur auf Deutsch'."
      },
      {
        "stmt": "4. Am Nachmittag lernt er in der Bibliothek und kauft ein.",
        "correct": true,
        "explanation": "Richtig – genau das macht er am Nachmittag."
      }
    ]
  },
  {
    "id": "lesen-a2-wohnung",
    "level": "A2",
    "title": "Die Wohnungssuche in einer deutschen Großstadt",
    "textDe": "Wer in Deutschland studieren oder arbeiten möchte, merkt schnell, dass die Wohnungssuche in Großstädten wie München, Hamburg oder Frankfurt nicht leicht ist. Viele Studenten suchen deshalb zuerst ein Zimmer in einer Wohngemeinschaft, kurz WG genannt. In einer WG hat jeder Bewohner ein eigenes Schlafzimmer, aber die Küche, das Badezimmer und oft auch das Wohnzimmer teilt man zusammen. Das spart nicht nur viel Miete, sondern hilft auch dabei, schnell neue Freunde zu finden und jeden Tag Deutsch zu sprechen. Für einen Besichtigungstermin sollte man immer pünktlich sein und wichtige Unterlagen wie den Ausweis und einen Einkommensnachweis mitbringen.",
    "textAr": "من يريد الدراسة أو العمل في ألمانيا يلاحظ بسرعة أن البحث عن شقة في المدن الكبرى ليس سهلاً. لذلك يبحث الكثير من الطلاب أولاً عن غرفة في سكن مشترك (WG)، حيث يكون لكل شخص غرفة نوم خاصة به بينما يتشارك الجميع المطبخ والحمام. هذا يوفر الإيجار ويساعد على تكوين صداقات وممارسة الألمانية يومياً. وعند موعد المعاينة يجب الحضور في الموعد وإحضار الوثائق المهمة.",
    "questions": [
      {
        "stmt": "1. In einer WG teilen sich alle Bewohner dasselbe Schlafzimmer.",
        "correct": false,
        "explanation": "Falsch – jeder Bewohner hat ein eigenes Schlafzimmer."
      },
      {
        "stmt": "2. Eine WG ist oft günstiger als eine eigene Wohnung.",
        "correct": true,
        "explanation": "Richtig – 'Das spart nicht nur viel Miete...'"
      },
      {
        "stmt": "3. Zur Wohnungsbesichtigung sollte man Ausweis und Einkommensnachweis mitbringen.",
        "correct": true,
        "explanation": "Richtig – das wird am Ende des Textes empfohlen."
      }
    ]
  },
  {
    "id": "lesen-b1-arbeitswelt",
    "level": "B1",
    "title": "Fachkräfteeinwanderung und Anerkennung von Abschlüssen",
    "textDe": "Deutschland sucht aufgrund des demografischen Wandels dringend qualifizierte Fachkräfte in Bereichen wie Pflege, IT, Ingenieurwesen und Handwerk. Wer einen ausländischen Berufs- oder Hochschulabschluss besitzt, sollte vor der Einreise prüfen lassen, ob der Abschluss in Deutschland anerkannt wird. Neben den fachlichen Qualifikationen spielen gute Deutschkenntnisse auf dem Niveau B1 oder B2 eine entscheidende Rolle, weil sie die Kommunikation mit Kollegen, Kunden und Patienten im Berufsalltag sichern. Viele Arbeitgeber unterstützen neue Mitarbeiter inzwischen bereits vor der Ankunft mit Online-Sprachkursen und Hilfe bei Behördengängen.",
    "textAr": "تبحث ألمانيا بشكل ملحّ عن الكفاءات المؤهلة في مجالات التمريض وتقنية المعلومات والهندسة والحرف اليدوية بسبب التغير الديموغرافي. ومن يمتلك شهادة جامعية أو مهنية أجنبية ينبغي له فحص معادلتها قبل السفر. وإلى جانب المؤهلات المهنية، تلعب مهارات اللغة الألمانية بمستوى B1 أو B2 دوراً حاسماً لضمان التواصل في العمل.",
    "questions": [
      {
        "stmt": "1. In Deutschland werden vor allem Fachkräfte in Pflege, IT und Handwerk gesucht.",
        "correct": true,
        "explanation": "Richtig – diese Branchen werden ausdrücklich genannt."
      },
      {
        "stmt": "2. Deutschkenntnisse sind für ausländische Fachkräfte im Beruf unwichtig.",
        "correct": false,
        "explanation": "Falsch – B1- oder B2-Kenntnisse spielen eine entscheidende Rolle."
      },
      {
        "stmt": "3. Manche Arbeitgeber bieten schon vor der Einreise Sprachkursen an.",
        "correct": true,
        "explanation": "Richtig – 'bereits vor der Ankunft mit Online-Sprachkursen'."
      }
    ]
  }
];

export const DOZENTEN_GRAMMAR_GLOSSAR: GlossaryEntry[] = [
  {
    "term": "Adjektiv (Eigenschaftswort)",
    "defDe": "Ein Wort, das beschreibt, wie etwas ist (z. B. groß, neu, fleißig). Vor einem Nomen wird es dekliniert.",
    "defAr": "الصفة: كلمة تصف الاسم وتتغير نهايتها حسب موقعه الإعرابي."
  },
  {
    "term": "Akkusativ (4. Fall)",
    "defDe": "Der Kasus des direkten Objekts (Frage: Wen oder was?). Nur im Maskulinum ändert sich der Artikel zu 'den / einen'.",
    "defAr": "حالة النصب (المفعول به المباشر): تتغير فيها أداة المذكر فقط إلى den / einen."
  },
  {
    "term": "Artikel (Begleiter)",
    "defDe": "Begleiter des Nomens, der Genus, Numerus und Kasus anzeigt (der, die, das / ein, eine, ein).",
    "defAr": "أداة التعريف أو التنكير التي تسبق الاسم وتحدد جنسه وعدده وحالته الإعرابية."
  },
  {
    "term": "Dativ (3. Fall)",
    "defDe": "Der Kasus des indirekten Objekts (Frage: Wem?) sowie nach bestimmten Verben (helfen, danken) und Präpositionen (mit, bei, zu).",
    "defAr": "حالة الجر: تُستخدم للمفعول غير المباشر وبعد أفعال وحروف جر محددة."
  },
  {
    "term": "Finite Verbform",
    "defDe": "Die nach Person, Zahl und Zeit konjugierte Verbform (z. B. ich lerne, er fuhr). Sie steht im Aussagesatz auf Position 2.",
    "defAr": "الفعل المصرف حسب الضمير والزمن، ويقع في المركز الثاني في الجملة الخبرية."
  },
  {
    "term": "Genitiv (2. Fall)",
    "defDe": "Der Kasus der Zugehörigkeit und des Besitzes (Frage: Wessen? – z. B. das Buch des Lehrers).",
    "defAr": "حالة المضاف إليه: تدل على الملكية والانتماء."
  },
  {
    "term": "Genus (Grammatisches Geschlecht)",
    "defDe": "Jedes deutsche Nomen ist maskulin (der), feminin (die) oder neutrum (das).",
    "defAr": "الجنس النحوي للاسم: مذكر (der) أو مؤنث (die) أو محايد (das)."
  },
  {
    "term": "Imperativ (Befehlsform)",
    "defDe": "Modus für Aufforderungen, Bitten und Ratschläge (z. B. Komm bitte! Lernen Sie!).",
    "defAr": "صيغة الأمر والطلب المباشر."
  },
  {
    "term": "Infinitiv (Grundform)",
    "defDe": "Die nicht konjugierte Grundform des Verbs (z. B. lernen, fahren, aufstehen).",
    "defAr": "المصدر: الصيغة الأساسية غير المصرفة للفعل."
  },
  {
    "term": "Kasus (4 Fälle)",
    "defDe": "Die vier grammatischen Fälle im Deutschen: Nominativ, Genitiv, Dativ und Akkusativ.",
    "defAr": "الحالات الإعرابية الأربع في اللغة الألمانية."
  },
  {
    "term": "Konjugation",
    "defDe": "Die Beugung (Veränderung) eines Verbs nach Person, Numerus, Tempus, Modus und Genus Verbi.",
    "defAr": "تصريف الفعل حسب الضمير والزمن والصيغة."
  },
  {
    "term": "Konjunktiv I & II",
    "defDe": "Konjunktiv I dient der indirekten Rede; Konjunktiv II drückt Höflichkeit, Wünsche und irreale Bedingungen aus.",
    "defAr": "صيغتا التمني والاحتمال والكلام غير المباشر."
  },
  {
    "term": "Nebensatz",
    "defDe": "Ein abhängiger Teilsatz (z. B. mit weil, dass, obwohl, wenn), in dem das konjugierte Verb ganz am Satzende steht.",
    "defAr": "الجملة الجانبية التابعة التي يوضع فيها الفعل المصرف في النهاية تماماً."
  },
  {
    "term": "Nomen (Substantiv)",
    "defDe": "Hauptwort für Lebewesen, Dinge oder Begriffe; wird im Deutschen immer großgeschrieben.",
    "defAr": "الاسم: يُكتب دائماً بحرف كبير في بداية الكلمة في الألمانية."
  },
  {
    "term": "Nominativ (1. Fall)",
    "defDe": "Der Grundfall für das Subjekt des Satzes (Frage: Wer oder was?).",
    "defAr": "حالة الرفع: حالة الفاعل في الجملة."
  },
  {
    "term": "Partizip I & Partizip II",
    "defDe": "Partizip I = Infinitiv + -d (lernend); Partizip II = Form für Perfekt und Passiv (gelernt, geschrieben).",
    "defAr": "اسم الفاعل (Partizip I) واسم المفعول (Partizip II)."
  },
  {
    "term": "Passiv (Vorgangs- & Zustandspassiv)",
    "defDe": "Vorgangspassiv = werden + Partizip II; Zustandspassiv = sein + Partizip II.",
    "defAr": "المبني للمجهول للعملية (werden) وللحالة الناتجة (sein)."
  },
  {
    "term": "Präposition (Verhältniswort)",
    "defDe": "Unveränderliches Wort vor einem Nomen/Pronomen, das einen bestimmten Kasus verlangt (mit, für, auf, wegen...).",
    "defAr": "حرف الجر الذي يسبق الاسم ويحدد حالته الإعرابية."
  },
  {
    "term": "Pronomen (Fürwort)",
    "defDe": "Wort, das ein Nomen ersetzt oder begleitet (ich, mir, dieser, welcher, sich, man).",
    "defAr": "الضمير الذي يحل محل الاسم أو يشير إليه."
  },
  {
    "term": "Subjekt (Satzgegenstand)",
    "defDe": "Das handelnde Satzglied im Nominativ, nach dem sich die Endung des konjugierten Verbs richtet.",
    "defAr": "الفاعل المرفوع الذي يتطابق معه تصريف الفعل."
  }
];
