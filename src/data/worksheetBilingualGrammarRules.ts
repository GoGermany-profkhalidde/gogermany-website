import type {
  WorksheetBilingualRule,
  WorksheetExerciseFormatType,
  WorksheetTaskItem,
} from '../types/worksheetPrint';
import { getGrammarCatalogTopicById } from './worksheetGrammarCatalog';

const DEDICATED_BILINGUAL_RULES: Record<string, WorksheetBilingualRule> = {
  'futur-1': {
    topicTitle: 'Futur I – Zukunft / Plan / Versprechen vs. Vermutung',
    germanSummary:
      'Das Futur I besteht aus der konjugierten Form von „werden“ (Position 2) und dem Infinitiv am Satzende. Im Deutschen trennen wir klar zwischen (a) Plänen, Absichten und Versprechen für die Zukunft sowie (b) Vermutungen über die Gegenwart (oft mit wohl, sicher, bestimmt, wahrscheinlich).',
    arabicDarijaSummary:
      'المستقبل الأول (Futur I) كيتكون من الفعل „werden“ مصرف فالموقع الثاني + الفعل الأصلي (Infinitiv) في آخر الجملة. كنستعملوه فجوج حالات واضحة: (1) خطة، نية أو وعد للمستقبل، و(2) تخمين أو افتراض على الحاضر (غالباً مع wohl / bestimmt / sicher). ماتجمعش جوج عبارات ديال الوقت فنفس الجملة!',
    keyFormula: 'Position 2: werde / wirst / wird / werden / werdet + … + Satzende: Infinitiv',
    tipsDe: [
      'Maximal eine klare Zeitangabe pro Satz (nie „Morgen … bald“ oder „Nächste Woche … im Sommer“).',
      'Vermutungen nutzen natürliche Wörter wie „wohl“, „sicher“, „bestimmt“ oder „wahrscheinlich“.',
      'Im Nebensatz wandert „werden“ ganz ans Ende hinter den Infinitiv (… weil ich bald umziehen werde).',
    ],
    table: {
      title: 'Farbige Übersicht: Futur I (Zukunft vs. Vermutung)',
      headers: ['Funktion', 'Konjugation „werden“', 'Beispielsatz', 'Signalwörter'],
      accent: 'gold',
      rows: [
        ['Zukunft / Plan', 'ich werde / wir werden', 'Ich werde nächstes Jahr in Köln studieren.', 'nächste Woche, im Mai, 2027'],
        ['Versprechen', 'ich werde / du wirst', 'Ich werde dir heute Abend pünktlich schreiben.', 'versprochen, bestimmt, gern'],
        ['Vermutung (Gegenwart)', 'er/sie/es wird / sie werden', 'Das Licht ist aus – er wird wohl schon schlafen.', 'wohl, sicher, bestimmt, wahrscheinlich'],
        ['Höfliche Frage / Prognose', 'werden Sie / ihr werdet', 'Werden Sie morgen an der Sitzung teilnehmen?', 'voraussichtlich, vermutlich'],
      ],
    },
  },
  'trennbare-verben': {
    topicTitle: 'Trennbare & untrennbare Verben (Hauptsatz vs. Nebensatz)',
    germanSummary:
      'Trennbare Präfixe (ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-) sind betont: Im Hauptsatz wandert das Präfix ganz ans Satzende. Im Nebensatz (nach weil, dass, obwohl, wenn …) und nach Modalverben bleibt das Verb zusammen!',
    arabicDarijaSummary:
      'الأفعال المنفصلة (Trennbare Verben) كيتقسمو فالجملة الرئيسية (Hauptsatz): البادئة (بحال auf-, ab-, ein-, an-) كتمشي لآخر الجملة. ولكن فالجملة الثانوية (Nebensatz بعد weil / dass / obwohl / wenn) كيرجع الفعل مجموع فالأخير ومكيتفرقش!',
    keyFormula: 'Hauptsatz: Ich stehe um 7 Uhr auf.  |  Nebensatz: …, weil ich um 7 Uhr aufstehe.',
    tipsDe: [
      'Untrennbare Präfixe (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) trennen sich NIE (er bezahlt, sie versteht).',
      'Im Nebensatz bleibt das trennbare Verb fest zusammen am Ende (… obwohl der Zug pünktlich abfährt).',
      'Im Perfekt steht „-ge-“ bei trennbaren Verben zwischen Präfix und Stamm (aufgestanden, eingekauft).',
    ],
    table: {
      title: 'Farbige Übersicht: Hauptsatz vs. Nebensatz',
      headers: ['Satztyp', 'Regel', 'Beispiel (trennbar)', 'Beispiel (untrennbar)'],
      accent: 'red',
      rows: [
        ['Hauptsatz (Präsens)', 'Präfix ans Satzende', 'Der Zug fährt um 8 Uhr ab.', 'Ich bezahle die Rechnung.'],
        ['Nebensatz (weil/dass)', 'Verb zusammen am Ende', '…, weil der Zug um 8 Uhr abfährt.', '…, weil ich die Rechnung bezahle.'],
        ['Mit Modalverb', 'Infinitiv zusammen am Ende', 'Wir müssen früh aufstehen.', 'Du musst den Text verstehen.'],
        ['Perfekt', 'Präfix + ge + Stamm / ohne ge-', 'Er hat das Fenster aufgemacht.', 'Sie hat den Brief verstanden.'],
      ],
    },
  },
  modalverben: {
    topicTitle: 'Modalverben & Ersatzinfinitiv (Präsens, Präteritum, Perfekt)',
    germanSummary:
      'Modalverben (können, müssen, dürfen, wollen, sollen, mögen) stehen im Hauptsatz auf Position 2 und schicken das Vollverb im Infinitiv ans Ende. Im Perfekt mit Vollverb gilt strikt der Ersatzinfinitiv: „haben + Vollverb-Infinitiv + Modalverb-Infinitiv“ (nie „gemusst“/„gekonnt“!).',
    arabicDarijaSummary:
      'الأفعال المساعدة (Modalverben) كتجي فالموقع الثاني والفعل الرئيسي كيمشي بصيغة المصدر (Infinitiv) لآخر الجملة. فـ Perfekt مع فعل ثاني كنستعملو ضروري قاعدة Ersatzinfinitiv: haben + الفعل الأصلي + الفعل المساعد فالمصدر (مثلاً: hat arbeiten müssen ماشي hat arbeiten gemusst!).',
    keyFormula: 'Ersatzinfinitiv: Ich habe gestern lange arbeiten müssen. (Nebensatz: …, weil ich habe arbeiten müssen.)',
    tipsDe: [
      'Im Präsens haben 1. und 3. Person Singular keine Endung (ich kann / er kann, ich muss / sie muss).',
      'Ersatzinfinitiv im Hauptsatz: „Er hat das Problem lösen können.“ (kein Partizip II „gekonnt“!).',
      'Ersatzinfinitiv im Nebensatz: Das konjugierte „haben“ steht VOR dem doppelten Infinitiv („…, weil er hat kommen können“).',
    ],
    table: {
      title: 'Farbige Übersicht: Modalverben & Ersatzinfinitiv',
      headers: ['Zeitform', 'Struktur', 'Korrektes Beispiel', 'Typischer Fehler (vermeiden!)'],
      accent: 'blue',
      rows: [
        ['Präsens', 'Modalverb (Pos. 2) + Infinitiv', 'Ich muss heute den Antrag abgeben.', 'Ich musse heute abgeben.'],
        ['Präteritum', 'konnte / musste / durfte / wollte', 'Wir konnten den Termin verschieben.', 'Wir könneten verschieben.'],
        ['Perfekt (Ersatzinfinitiv)', 'haben + Vollverb + Modalverb', 'Sie hat das Projekt abschließen können.', 'Sie hat abschließen gekonnt.'],
        ['Nebensatz (Ersatzinfinitiv)', '…, weil + Subj. + hat + Inf. + Modal', '…, weil er gestern hat arbeiten müssen.', '…, weil er arbeiten müssen hat.'],
      ],
    },
  },
  akkusativ: {
    topicTitle: 'Der Akkusativ (Wen oder was?)',
    germanSummary:
      'Im Akkusativ ändert sich nur der maskuline Artikel (der → den, ein → einen, mein → meinen) sowie die Pronomen (mich, dich, ihn). Reine Akkusativ-Verben (besuchen, brauchen, suchen, fragen, anrufen, lesen, kaufen, treffen, kennen, nehmen) und Präpositionen (für, durch, gegen, ohne, um) verlangen immer den Akkusativ.',
    arabicDarijaSummary:
      'حالة المفعول به (Akkusativ – كنجاوبو بيها على Wen/Was): التغيير الوحيد فالآرتيكل كيكون فالمذكر فقط (der كتولي den، و ein كتولي einen). استعملها دائماً مع أفعال Akkusativ بحال besuchen / brauchen / suchen وحروف الجر für / durch / gegen / ohne / um.',
    keyFormula: 'Maskulin: der → den | ein → einen | mein → meinen · Feminin/Neutrum/Plural bleiben unverändert',
    tipsDe: [
      'Kontrollfrage: Wen oder was? (Ich besuche wen? → meinen Onkel).',
      'Feste Akkusativ-Präpositionen: durch, für, gegen, ohne, um (Eselsbrücke: „durch-für-gegen-ohne-um“).',
      'N-Deklination beachten: den Studenten, den Kollegen, den Nachbarn.',
    ],
    table: {
      title: 'Farbige Übersicht: Artikel & Pronomen im Akkusativ',
      headers: ['Genus', 'Bestimmt', 'Unbestimmt / Possessiv', 'Personalpronomen'],
      accent: 'blue',
      rows: [
        ['Maskulin (ändert sich!)', 'den', 'einen / meinen / keinen', 'ihn (ich → mich, du → dich)'],
        ['Feminin', 'die', 'eine / meine / keine', 'sie'],
        ['Neutrum', 'das', 'ein / mein / kein', 'es'],
        ['Plural', 'die', '– / meine / keine', 'sie (wir → uns, ihr → euch)'],
      ],
    },
  },
  dativ: {
    topicTitle: 'Der Dativ (Wem?)',
    germanSummary:
      'Im Dativ ändern sich alle Artikel (der/das → dem, die → der, Plural → den + -n am Nomen). Reine Dativ-Verben (helfen, danken, gefallen, gehören, schmecken, folgen, passen, gratulieren, antworten, vertrauen, zuhören) und Präpositionen (aus, bei, mit, nach, seit, von, zu) verlangen immer den Dativ.',
    arabicDarijaSummary:
      'حالة الجر (Dativ – كنجاوبو بيها على Wem): كتتبدل فيها جميع الأدوات (der/das كتولي dem، و die كتولي der، والجمع كيولي den + حرف n فآخر الاسم). كتجي مع أفعال Dativ بحال helfen / danken / gefallen وحروف الجر aus / bei / mit / nach / seit / von / zu.',
    keyFormula: 'Mask./Neutr.: dem / einem | Feminin: der / einer | Plural: den + Nomen-n',
    tipsDe: [
      'Kontrollfrage: Wem? (Ich helfe wem? → meinem Vater).',
      'Plural-Regel nicht vergessen: den Kindern, den Kollegen, den Freunden (-n am Nomen!).',
      'Feste Dativ-Präpositionen: aus, außer, bei, mit, nach, seit, von, zu, gegenüber.',
    ],
    table: {
      title: 'Farbige Übersicht: Artikel & Pronomen im Dativ',
      headers: ['Genus', 'Bestimmt', 'Unbestimmt / Possessiv', 'Personalpronomen'],
      accent: 'emerald',
      rows: [
        ['Maskulin', 'dem', 'einem / meinem / keinem', 'ihm (ich → mir, du → dir)'],
        ['Feminin', 'der', 'einer / meiner / keiner', 'ihr'],
        ['Neutrum', 'dem', 'einem / meinem / keinem', 'ihm'],
        ['Plural (+ -n)', 'den (+ -n)', '– / meinen (+ -n)', 'ihnen (wir → uns, ihr → euch)'],
      ],
    },
  },
  'akkusativ-und-dativ': {
    topicTitle: 'Akkusativ vs. Dativ sicher unterscheiden',
    germanSummary:
      'Entscheidend ist das Verb oder die Präposition im Satz: Frage „Wen oder was?“ für den Akkusativ (den/einen) und „Wem?“ für den Dativ (dem/der/den + -n).',
    arabicDarijaSummary:
      'باش تفرق بين Akkusativ و Dativ شوف ديما الفعل أو حرف الجر: إلا كان السؤال Wen/Was (شكون/شنو) استعمل Akkusativ، وإلا كان السؤال Wem (لمن) استعمل Dativ.',
    keyFormula: 'Akkusativ = Wen/Was? (den/einen)  |  Dativ = Wem? (dem/der/den + -n)',
    tipsDe: [
      'Akkusativ-Verben: besuchen, brauchen, suchen, fragen, anrufen, kaufen, treffen, verstehen.',
      'Dativ-Verben: helfen, danken, gefallen, gehören, schmecken, folgen, passen, gratulieren, antworten.',
      'Achte besonders auf maskuline Nomen: „den Lehrer“ (Akk.) vs. „dem Lehrer“ (Dat.).',
    ],
    table: {
      title: 'Farbige Übersicht: Direktvergleich Akkusativ vs. Dativ',
      headers: ['Genus', 'Akkusativ (Wen/Was?)', 'Dativ (Wem?)', 'Signalverben'],
      accent: 'gold',
      rows: [
        ['Maskulin', 'den / einen', 'dem / einem', 'Akk: besuchen, suchen, fragen'],
        ['Feminin', 'die / eine', 'der / einer', 'Dat: helfen, danken, gefallen'],
        ['Neutrum', 'das / ein', 'dem / einem', 'Akk-Präp: für, ohne, gegen, um'],
        ['Plural', 'die / meine', 'den / meinen (+ -n)', 'Dat-Präp: mit, bei, von, zu, aus'],
      ],
    },
  },
  'verben-zwei-ergaenzungen': {
    topicTitle: 'Verben mit zwei Ergänzungen (Dativ = Person + Akkusativ = Sache)',
    germanSummary:
      'Viele Verben des Gebens, Zeigens und Mitteilens (geben, schenken, zeigen, erklären, schicken, leihen, empfehlen, bringen, kaufen) haben zwei Objekte: Die Person steht im Dativ (Wem?), die Sache im Akkusativ (Was?).',
    arabicDarijaSummary:
      'الأفعال اللي عندها جوج مفاعيل بحال geben / schenken / erklären / zeigen: الشخص (لمن؟) كيجي دائماً فـ Dativ، والشيء (شنو؟) كيجي دائماً فـ Akkusativ.',
    keyFormula: 'Subjekt + Verb + PERSON (Dativ: dem/der/mir) + SACHE (Akkusativ: den/die/das)',
    tipsDe: [
      'Bei zwei Nomen steht Dativ vor Akkusativ: „Ich gebe dem Freund (Dat.) den Schlüssel (Akk.).“',
      'Ist der Akkusativ ein Pronomen (ihn/sie/es), steht er vor dem Dativ: „Ich gebe ihn dem Freund.“',
      'Prüfe immer beide Lücken getrennt: Person = Dativ, Sache = Akkusativ.',
    ],
    table: {
      title: 'Farbige Übersicht: Satzstellung bei 2 Ergänzungen',
      headers: ['Wortstellung', 'Dativ (Person)', 'Akkusativ (Sache)', 'Beispielsatz'],
      accent: 'emerald',
      rows: [
        ['2 Nomen', 'zuerst (Wem?)', 'danach (Was?)', 'Der Dozent erklärt dem Schüler die Regel.'],
        ['Dativ-Pronomen + Nomen', 'mir / dir / ihm / ihr', 'den / die / das …', 'Er leiht mir sein Wörterbuch.'],
        ['Akkusativ-Pronomen + Dativ', 'danach (dem/mir)', 'zuerst (ihn/sie/es)', 'Sie schickt es dem Kunden sofort.'],
      ],
    },
  },
  wechselpraepositionen: {
    topicTitle: 'Wechselpräpositionen (Wo? = Dativ vs. Wohin? = Akkusativ)',
    germanSummary:
      'Die 9 Wechselpräpositionen (an, auf, hinter, in, neben, über, unter, vor, zwischen) stehen mit Dativ bei Ort/Position (Wo? – liegen, stehen, sitzen, hängen) und mit Akkusativ bei Bewegung/Richtung (Wohin? – legen, stellen, setzen, hängen).',
    arabicDarijaSummary:
      'حروف الجر التسعة المتغيرة (in, auf, an, unter, über, vor, hinter, neben, zwischen): إلا كان السكون والمكان (Wo? فين؟) كتستعمل Dativ، وإلا كانت الحركة والاتجاه (Wohin? لفين؟) كتستعمل Akkusativ.',
    keyFormula: 'Wo? (Ruhe / Zustand) → Dativ (dem/der)  |  Wohin? (Bewegung / Richtung) → Akkusativ (den/die/das)',
    tipsDe: [
      'Positionsverben (Dativ): stehen, liegen, sitzen, hängen, stecken, sein, bleiben.',
      'Richtungsverben (Akkusativ): stellen, legen, setzen, hängen, stecken, gehen, fahren.',
      'Kurzformen: in + dem = im, an + dem = am, in + das = ins, an + das = ans.',
    ],
    table: {
      title: 'Farbige Übersicht: Wo? (Dativ) vs. Wohin? (Akkusativ)',
      headers: ['Frage', 'Kasus', 'Typische Verben', 'Beispiel'],
      accent: 'gold',
      rows: [
        ['Wo? (Position)', 'Dativ (dem / der / den)', 'stehen, liegen, sitzen, hängen', 'Das Buch liegt auf dem Tisch.'],
        ['Wohin? (Richtung)', 'Akkusativ (den / die / das)', 'stellen, legen, setzen, gehen', 'Ich lege das Buch auf den Tisch.'],
      ],
    },
  },
  'perfekt-haben-sein': {
    topicTitle: 'Perfekt mit „haben“ oder „sein“',
    germanSummary:
      'Das Perfekt bildet die gesprochene Vergangenheit aus „haben“ oder „sein“ (Position 2) + Partizip II am Satzende. „Sein“ steht bei Ortswechsel (gehen, fahren, fliegen), Zustandswechsel (aufwachen, einschlafen, wachsen) sowie sein, werden, bleiben und passieren.',
    arabicDarijaSummary:
      'الماضي القريب (Perfekt) كيتكون من haben أو sein فالموقع الثاني + Partizip II فآخر الجملة. كنستعملو sein مع أفعال الحركة وتغيير المكان (gehen / fahren / fliegen) وتغيير الحالة (aufwachen / einschlafen) + sein / bleiben / werden / passieren.',
    keyFormula: 'Position 2: haben / sein + … + Satzende: Partizip II (ge-…-t / ge-…-en)',
    tipsDe: [
      'Verben auf -ieren (studieren, organisieren) und untrennbare Verben (besuchen, verstehen) haben KEIN „ge-“.',
      'Bei trennbaren Verben steht „ge“ dazwischen: aufgestanden, eingekauft, angerufen.',
      'Alle reflexiven Verben und Verben mit Akkusativobjekt bilden das Perfekt mit „haben“.',
    ],
    table: {
      title: 'Farbige Übersicht: Perfekt-Hilfsverb & Partizip II',
      headers: ['Hilfsverb', 'Wann verwenden?', 'Beispiele (Partizip II)', 'Mustersatz'],
      accent: 'emerald',
      rows: [
        ['haben (ca. 80 %)', 'Aktionen, Akkusativobjekt, reflexiv', 'gelernt, geschrieben, besucht', 'Ich habe den Brief geschrieben.'],
        ['sein (ca. 20 %)', 'Ortswechsel, Zustandswechsel, bleiben', 'gefahren, aufgestanden, geblieben', 'Wir sind pünktlich angekommen.'],
      ],
    },
  },
  praeteritum: {
    topicTitle: 'Präteritum (Schriftliche Vergangenheit)',
    germanSummary:
      'Das Präteritum wird besonders in Berichten, Nachrichten und Geschichten sowie bei sein (war), haben (hatte), werden (wurde) und Modalverben (konnte, musste, wollte) genutzt.',
    arabicDarijaSummary:
      'الماضي البسيط (Präteritum) كنستعملوه فالتقارير والقصص، وكنستعملوه ديما حتى فالكلام مع sein (war) و haben (hatte) و Modalverben (konnte / musste / wollte).',
    keyFormula: 'Regelmäßig: Stamm + -te/-test/-te/-ten  |  Unregelmäßig: Vokalwechsel (ging, schrieb, fand)',
    tipsDe: [
      '1. und 3. Person Singular sind im Präteritum immer gleich (ich arbeitete / er arbeitete; ich ging / sie ging).',
      'Stämme auf -d/-t erhalten ein -e- vor -te: arbeitete, antwortete, wartete.',
    ],
    table: {
      title: 'Farbige Übersicht: Regelmäßiges vs. unregelmäßiges Präteritum',
      headers: ['Typ', 'Endungen (ich/er/wir)', 'Beispiele', 'Mustersatz'],
      accent: 'slate',
      rows: [
        ['Regelmäßig', '-te / -te / -ten', 'lernte, arbeitete, kaufte', 'Er arbeitete den ganzen Tag im Büro.'],
        ['Unregelmäßig', '– / – / -en (Vokalwechsel)', 'ging, fand, schrieb, kam', 'Sie fand sofort eine gute Lösung.'],
        ['Hilfs- & Modalverben', 'war, hatte, konnte, musste', 'war, hatte, wollte, durfte', 'Wir hatten gestern viel Zeit.'],
      ],
    },
  },
  'nebensaetze-weil-dass': {
    topicTitle: 'Nebensätze (weil, dass, obwohl, wenn) – Verb am Ende',
    germanSummary:
      'Subjunktionen (weil, dass, obwohl, wenn, bevor, nachdem, damit) leiten einen Nebensatz ein: Das konjugierte Verb steht ganz am Satzende. Steht der Nebensatz vorn, folgt nach dem Komma sofort das Verb des Hauptsatzes (Verb-Komma-Verb).',
    arabicDarijaSummary:
      'فالجملة الثانوية (بعد weil / dass / obwohl / wenn) الفعل المصرف كيمشي ديما لآخر الجملة! وإلا بديتي الجملة بالـ Nebensatz، كيجي الفعل ديال الجملة الرئيسية مباشرة بعد الفاصلة (فعل – فاصلة – فعل).',
    keyFormula: 'Hauptsatz, weil + Subjekt + … + konjugiertes Verb.  |  Weil …, + Verb + Subjekt …',
    tipsDe: [
      'Immer ein Komma zwischen Hauptsatz und Nebensatz setzen.',
      'Trennbare Verben bleiben im Nebensatz zusammen (…, weil ich früh aufstehe).',
    ],
    table: {
      title: 'Farbige Übersicht: Wichtige Nebensatz-Konnektoren',
      headers: ['Konnektor', 'Bedeutung', 'Satzstellung', 'Beispiel'],
      accent: 'red',
      rows: [
        ['weil / da', 'Grund (Kausal)', 'Verb am Ende', 'Ich bleibe zu Hause, weil ich krank bin.'],
        ['dass', 'Aussage / Inhalt', 'Verb am Ende', 'Ich hoffe, dass du die Prüfung bestehst.'],
        ['obwohl', 'Gegensatz (Konzessiv)', 'Verb am Ende', 'Er geht spazieren, obwohl es regnet.'],
        ['wenn', 'Bedingung / Zeit', 'Verb am Ende', 'Wenn ich Zeit habe, besuche ich dich.'],
      ],
    },
  },
  'konjunktiv-2-gegenwart': {
    topicTitle: 'Konjunktiv II (Wünsche, Höflichkeit & irreale Bedingungen)',
    germanSummary:
      'Der Konjunktiv II drückt höfliche Bitten, Ratschläge und irreale Wünsche aus. Bei sein (wäre), haben (hätte), werden (würde) und Modalverben (könnte, müsste, sollte) nutzt man die direkte Form; bei den meisten anderen Verben „würde + Infinitiv“.',
    arabicDarijaSummary:
      'صيغة Konjunktiv II كنستعملوها للأدب فالكلام، النصائح، والأمنيات الغير واقعية. مع sein/haben/Modalverben كنستعملو الصيغة المباشرة (wäre, hätte, könnte, sollte) ومع باقي الأفعال كنستعملو würde + Infinitiv.',
    keyFormula: 'wäre / hätte / könnte / sollte  |  würde + … + Infinitiv',
    tipsDe: [
      'Höfliche Bitte: „Könnten Sie mir bitte helfen?“ / „Hätten Sie kurz Zeit?“',
      'Irrealer Bedingungssatz: „Wenn ich mehr Zeit hätte, würde ich noch eine Sprache lernen.“',
    ],
    table: {
      title: 'Farbige Übersicht: Kernformen des Konjunktiv II',
      headers: ['Funktion', 'Kernformen', 'Beispielsatz'],
      accent: 'gold',
      rows: [
        ['Höfliche Bitte', 'könnten, würden, hätten', 'Würden Sie das bitte noch einmal erklären?'],
        ['Ratschlag', 'solltest, solltest … + Inf.', 'Du solltest vor der Prüfung gut schlafen.'],
        ['Irrealer Wunsch', 'wäre, hätte, würde + Inf.', 'Wenn ich in Berlin wohnte, wäre ich oft im Museum.'],
      ],
    },
  },
  'passiv-zeiten': {
    topicTitle: 'Vorgangspassiv (werden + Partizip II)',
    germanSummary:
      'Im Vorgangspassiv steht die Handlung im Vordergrund, nicht die handelnde Person. Es wird mit „werden“ + Partizip II gebildet (Präsens: wird gebaut; Präteritum: wurde gebaut; Perfekt: ist gebaut worden).',
    arabicDarijaSummary:
      'المبني للمجهول (Passiv) كيركز على الحدث ماشي على الفاعل. كيتكون من الفعل werden + Partizip II (الحاضر: wird gemacht، الماضي: wurde gemacht، البيرفيكت: ist gemacht worden).',
    keyFormula: 'Präsens: wird + Partizip II  |  Präteritum: wurde + Partizip II  |  Perfekt: ist + Partizip II + worden',
    tipsDe: [
      'Die handelnde Person wird bei Bedarf mit „von + Dativ“ genannt (vom Arzt, von der Firma).',
      'Im Perfekt Passiv heißt es immer „worden“ (ohne „ge-“!), nie „geworden“.',
    ],
    table: {
      title: 'Farbige Übersicht: Passiv in den wichtigsten Zeitformen',
      headers: ['Zeitform', 'Formel', 'Beispiel'],
      accent: 'blue',
      rows: [
        ['Präsens Passiv', 'wird / werden + Partizip II', 'Der Antrag wird heute geprüft.'],
        ['Präteritum Passiv', 'wurde / wurden + Partizip II', 'Das Gebäude wurde 2022 renoviert.'],
        ['Perfekt Passiv', 'ist / sind + Partizip II + worden', 'Die E-Mail ist bereits verschickt worden.'],
        ['Passiv mit Modalverb', 'muss/kann + Partizip II + werden', 'Das Formular muss unterschrieben werden.'],
      ],
    },
  },
};

const GROUP_FALLBACK_RULES: Record<string, (topicTitle: string) => WorksheetBilingualRule> = {
  verben: (topicTitle) => ({
    topicTitle,
    germanSummary:
      'Achte bei Verben und Zeitformen immer auf drei Punkte: korrekte Personalendung zum Subjekt, genaue Verbklammer (Position 2 + Satzende) und saubere Unterscheidung zwischen Hauptsatz und Nebensatz.',
    arabicDarijaSummary:
      'فالأفعال والأزمنة ركز ديما على ثلاثة قواعد: تصريف الفعل حسب الفاعل (Subjekt)، موقع الفعل الثاني والجزء الثاني فآخر الجملة (Satzklammer)، والفرق بين Hauptsatz و Nebensatz.',
    keyFormula: 'Subjekt ↔ konjugiertes Verb (Position 2) + Verbteil am Satzende',
    tipsDe: [
      'Prüfe zuerst das Subjekt (Singular vs. Plural, 1./2./3. Person).',
      'Setze höchstens eine klare Zeitangabe pro Satz und achte auf die Verbklammer.',
    ],
    table: {
      title: `Farbige Kurzübersicht: ${topicTitle}`,
      headers: ['Prüfpunkt', 'Grammatikregel', 'Kontrolle vor Abgabe'],
      accent: 'gold',
      rows: [
        ['Kongruenz', 'Verb passt zum Subjekt (ich/du/er/wir/ihr/sie)', 'Stimmt die Personalendung?'],
        ['Satzklammer', 'Finites Verb Pos. 2, Infinitiv/Partizip/Präfix am Ende', 'Steht der zweite Verbteil ganz hinten?'],
        ['Nebensatz', 'Konjugiertes Verb steht nach weil/dass/obwohl am Ende', 'Bleibt ein trennbares Verb zusammen?'],
      ],
    },
  }),
  nomen: (topicTitle) => ({
    topicTitle,
    germanSummary:
      'Bestimme bei Nomen, Artikeln und Pronomen zuerst Genus (der/die/das), Numerus (Singular/Plural) und den geforderten Kasus (Nominativ, Akkusativ, Dativ, Genitiv) anhand von Verb oder Präposition.',
    arabicDarijaSummary:
      'مع الأسماء والأدوات والضمائر حدد ديما الجنس (der/die/das)، العدد (مفرد/جمع)، والحالة الإعرابية (Nominativ / Akkusativ / Dativ / Genitiv) انطلاقاً من الفعل أو حرف الجر.',
    keyFormula: 'Verb / Präposition → Kasus bestimmen → Artikel / Pronomen / Endung anpassen',
    tipsDe: [
      'Nomen im Deutschen immer großschreiben!',
      'Bei Dativ Plural das „-n“ am Nomen nicht vergessen (den Kindern, den Kollegen).',
    ],
    table: {
      title: `Farbige Kasus-Übersicht: ${topicTitle}`,
      headers: ['Kasus', 'Frage', 'Mask. / Fem. / Neutr. / Pl.'],
      accent: 'blue',
      rows: [
        ['Nominativ', 'Wer / Was?', 'der / die / das / die'],
        ['Akkusativ', 'Wen / Was?', 'den / die / das / die'],
        ['Dativ', 'Wem?', 'dem / der / dem / den (+ -n)'],
        ['Genitiv', 'Wessen?', 'des (+s) / der / des (+s) / der'],
      ],
    },
  }),
  satzbau: (topicTitle) => ({
    topicTitle,
    germanSummary:
      'Im deutschen Aussagesatz steht das konjugierte Verb fest auf Position 2 (Inversion, wenn eine Zeit- oder Ortsangabe auf Position 1 steht). Im Nebensatz wandert das konjugierte Verb ans Ende.',
    arabicDarijaSummary:
      'فالجملة الألمانية العادية الفعل المصرف كيجي دائماً فالموقع الثاني (وإلا بديتي بالوقت أو المكان كيتقلب الفاعل مور الفعل). أما فـ Nebensatz فالفعل كيمشي للآخر.',
    keyFormula: 'Hauptsatz: Pos. 1 + Verb (Pos. 2) + Mittelfeld (TeKaMoLo) + Satzende',
    tipsDe: [
      'Standard-Reihenfolge im Mittelfeld: Temporal – Kausal – Modal – Lokal (TeKaMoLo).',
      'Komma vor Nebensätzen (weil, dass, obwohl, wenn, damit, während) nie vergessen.',
    ],
    table: {
      title: `Farbige Satzbau-Übersicht: ${topicTitle}`,
      headers: ['Satztyp', 'Position des finiten Verbs', 'Typische Signalwörter'],
      accent: 'red',
      rows: [
        ['Hauptsatz (Position 0)', 'Position 2', 'und, aber, oder, denn, sondern'],
        ['Hauptsatz (Position 1)', 'Position 2 (Inversion!)', 'deshalb, trotzdem, dann, außerdem'],
        ['Nebensatz', 'Ganz am Satzende', 'weil, dass, obwohl, wenn, damit, bevor'],
      ],
    },
  }),
};

export function getBilingualGrammarRule(
  topicId: string | undefined,
  fallbackTopicTitle: string
): WorksheetBilingualRule {
  if (topicId && DEDICATED_BILINGUAL_RULES[topicId]) {
    return DEDICATED_BILINGUAL_RULES[topicId];
  }
  const catalogTopic = topicId ? getGrammarCatalogTopicById(topicId) : undefined;
  const title = catalogTopic?.shortLabel || fallbackTopicTitle || 'Deutsche Grammatik';
  const groupId = catalogTopic?.groupId;

  if (
    groupId === 'verben-zeiten' ||
    /futur|perfekt|präteritum|präsens|modal|trennbar|passiv|konjunktiv|verb/i.test(title)
  ) {
    return GROUP_FALLBACK_RULES.verben(title);
  }
  if (
    groupId === 'satzbau-konnektoren-praepositionen' ||
    /satz|konnektor|nebensatz|tekamolo|relativ|infinitiv/i.test(title)
  ) {
    return GROUP_FALLBACK_RULES.satzbau(title);
  }
  return GROUP_FALLBACK_RULES.nomen(title);
}

/**
 * Returns ONE crisp, single German task instruction displayed ONCE above the exercise
 * (never repeated before individual task numbers 1., 2., 3., ...).
 */
export function buildSingleWorksheetInstruction(context: {
  format?: WorksheetExerciseFormatType;
  topicId?: string;
  caseScope?: string;
  topicTitle?: string;
}): string {
  const format = context.format ?? 'cloze';
  const topicId = context.topicId ?? '';
  const caseScope = context.caseScope ?? 'general';

  if (format === 'error-correction') {
    return 'Korrigiere den Fehler im Satz und schreibe die richtige Form bzw. den korrigierten Satz auf die Linie.';
  }
  if (format === 'sentence-order') {
    return 'Ordne die Satzteile zu einem grammatikalisch korrekten deutschen Satz.';
  }
  if (format === 'multiple-choice') {
    return 'Wähle die passende Lösung (A, B oder C) und ergänze den Satz.';
  }

  // Cloze (Lückentext) tailored to topic/scope
  if (topicId === 'futur-1') {
    return 'Setze die passende Form von „werden“ und den Infinitiv im Futur I ein.';
  }
  if (topicId === 'futur-2') {
    return 'Ergänze die richtige Verbform im Futur II (werden + Partizip II + haben/sein).';
  }
  if (topicId === 'trennbare-verben') {
    return 'Setze das Verb richtig ein (achte auf Hauptsatz-Verbklammer vs. Nebensatz).';
  }
  if (topicId === 'modalverben' || topicId === 'modalverben-subjektiv') {
    return 'Setze das passende Modalverb in der richtigen Zeitform ein (beachte ggf. den Ersatzinfinitiv).';
  }
  if (caseScope === 'akkusativ' || topicId === 'akkusativ') {
    return 'Ergänze die richtige Form im Akkusativ (Wen oder was?).';
  }
  if (caseScope === 'dativ' || topicId === 'dativ') {
    return 'Ergänze die richtige Form im Dativ (Wem?).';
  }
  if (caseScope === 'zwei-ergaenzungen' || topicId === 'verben-zwei-ergaenzungen') {
    return 'Ergänze beide Objekte im richtigen Kasus (Person im Dativ, Sache im Akkusativ).';
  }
  if (caseScope === 'akkusativ-dativ' || topicId === 'akkusativ-und-dativ') {
    return 'Entscheide zwischen Akkusativ und Dativ und ergänze die passende Form.';
  }
  if (topicId === 'wechselpraepositionen') {
    return 'Ergänze den richtigen Kasus nach der Wechselpräposition (Wo? = Dativ, Wohin? = Akkusativ).';
  }
  if (topicId === 'es-als-platzhalter') {
    return 'Ergänze „es“ oder „kein es“ passend zur Satzstruktur.';
  }
  if (
    topicId === 'praesens' ||
    topicId === 'perfekt-haben-sein' ||
    topicId === 'praeteritum' ||
    topicId === 'plusquamperfekt' ||
    topicId === 'passiv-zeiten' ||
    topicId === 'konjunktiv-2-gegenwart' ||
    topicId === 'konjunktiv-1'
  ) {
    return 'Setze das richtige Verb in der passenden Form ein.';
  }
  return 'Ergänze die passende grammatikalische Form auf der Linie.';
}

/**
 * Extracts the grammatical subject / person hint from a German sentence so every
 * explanation explicitly references THAT concrete sentence (zero generic boilerplate!).
 */
function extractSentenceContextTokens(prompt: string, solution: string): {
  subjectLabel: string;
  subjectLabelAr: string;
  personLabel: string;
  verbOrFocus: string;
  subordinator: string | null;
  timeOrSignal: string | null;
} {
  const cleanPrompt = prompt
    .replace(/\[[^\]]*\]/g, '')
    .replace(/^[A-ZÄÖÜa-zäöüß0-9+/\s()-]{2,32}:\s+/, '')
    .replace(/\s*→\s*.*$/, '')
    .trim();

  const cleanSol = solution.replace(/^[A-C]\)\s*/, '').trim();

  // Isolate the exact clause where the target verb/blank lives (e.g. after "–" or ";" in compound sentences)
  const clauseParts = cleanPrompt.split(/\s*[–—;]\s*/).map((c) => c.trim()).filter(Boolean);
  const targetClause =
    clauseParts.find((c) => /_{3,}/.test(c)) ??
    clauseParts[clauseParts.length - 1] ??
    cleanPrompt;

  // If the target clause itself has a subordinate clause containing the blank, prefer that sub-clause
  const commaParts = targetClause.split(/,\s*/).map((c) => c.trim()).filter(Boolean);
  const activeClause =
    commaParts.length > 1 && commaParts.some((c) => /_{3,}/.test(c))
      ? commaParts.find((c) => /_{3,}/.test(c)) ?? targetClause
      : targetClause;

  // Extract verb in parentheses if present, e.g. "(ablegen)" or "(mein Onkel)"
  const parenMatch = cleanPrompt.match(/\(([^)]{2,36})\)/);
  const hintWord = parenMatch ? parenMatch[1].replace(/,\s*Futur I|–\s*untrennbar/gi, '').trim() : '';

  // Detect explicit subject / person strictly inside `activeClause`
  let subjectLabel = '';
  let personLabel = '';

  const firstSolWord = cleanSol.split(/\s+/)[0]?.toLowerCase() ?? '';
  const isPluralSol =
    /^(?:werden|haben|sind|waren|müssen|können|dürfen|wollen|sollen|möchten|würden|hätten|wären)$/.test(
      firstSolWord
    );

  if (/\bsie\s*\(höflichkeitsform\)|\bsie\s*\(höflich\)|bitte\s+.*\bsie\b/i.test(activeClause)) {
    subjectLabel = '„Sie“ (Höflichkeitsform)';
    personLabel = 'Höflichkeitsform';
  } else if (/\bSie\b/.test(activeClause) && isPluralSol && !/\b(?:wir|alle|viele|die\s+[A-ZÄÖÜ])\b/i.test(activeClause)) {
    subjectLabel = '„Sie“ (Höflichkeitsform)';
    personLabel = 'Höflichkeitsform';
  } else if (/\bich\b/i.test(activeClause)) {
    subjectLabel = '„ich“';
    personLabel = '1. Pers. Sg.';
  } else if (/\bdu\b/i.test(activeClause)) {
    subjectLabel = '„du“';
    personLabel = '2. Pers. Sg.';
  } else if (/\bwir\b/i.test(activeClause)) {
    subjectLabel = '„wir“';
    personLabel = '1. Pers. Pl.';
  } else if (/\bihr\b/i.test(activeClause) && /^(?:werdet|habt|seid|wart|müsst|könnt|dürft|wollt|sollt|.*t)$/.test(firstSolWord)) {
    subjectLabel = '„ihr“';
    personLabel = '2. Pers. Pl.';
  } else {
    // Capture concrete nominal subject in activeClause (supporting adjectives like "die frischen Brötchen", "viele Pendler", "der Vortrag", "Herr Alami")
    const clauseWithoutLeadingAdv = activeClause.replace(
      /^(?:In Zukunft|Morgen(?:\s+früh)?|Heute(?:\s+Abend)?|Gestern|Nächste\s+Woche|Nächsten\s+Monat|Nächstes\s+Jahr|Am\s+\w+|Im\s+\w+|Bis\s+\w+(?:\s+\w+)?|Nach\s+\w+(?:\s+\w+)?|Vor\s+\w+(?:\s+\w+)?|Seit\s+\w+(?:\s+\w+)?|Bei\s+\w+(?:\s+\w+)?|Wegen\s+\w+(?:\s+\w+)?|Während\s+\w+(?:\s+\w+)?|In\s+\w+(?:\s+\w+)?|Auf\s+\w+(?:\s+\w+)?|Hier|Dort|Dann|Danach|Deshalb|Trotzdem|Vielleicht|Sicher|Wohl)\s+/i,
      ''
    );
    const subjMatch = clauseWithoutLeadingAdv.match(
      /\b((?:Herr|Frau|Der|Die|Das|Ein|Eine|Mein|Meine|Dein|Deine|Sein|Seine|Unser|Unsere|Alle|Viele|Einige|Beide|Mehrere|Diese|Dieser|Dieses|Jeder|Jede|Niemand|Jemand)\s+(?:[a-zäöüß-]+\s+)?[A-ZÄÖÜ][a-zäöüß-]+|Niemand|Jemand|(?:Herr|Frau)\s+[A-ZÄÖÜ][a-zäöüß-]+|[A-ZÄÖÜ][a-zäöüß-]{2,})/i
    );
    const pronomMatch = activeClause.match(/\b(er|sie|es|man)\b/i);

    if (pronomMatch && (!subjMatch || activeClause.toLowerCase().indexOf(pronomMatch[0].toLowerCase()) < activeClause.toLowerCase().indexOf(subjMatch[0].toLowerCase()))) {
      subjectLabel = `„${pronomMatch[1].toLowerCase()}“`;
    } else if (subjMatch && !/^(?:weil|dass|obwohl|wenn|bevor|nachdem|sobald|damit|während|ob|und|oder|aber|denn)$/i.test(subjMatch[1])) {
      subjectLabel = `„${subjMatch[1]}“`;
    } else if (pronomMatch) {
      subjectLabel = `„${pronomMatch[1].toLowerCase()}“`;
    }

    if (isPluralSol || (/en$/.test(firstSolWord) && !/\bich\b/i.test(subjectLabel))) {
      personLabel = '3. Pers. Pl.';
    } else if (subjectLabel) {
      personLabel = '3. Pers. Sg.';
    }
  }

  const subMatch = cleanPrompt.match(/\b(weil|dass|obwohl|wenn|bevor|nachdem|sobald|damit|während|ob)\b/i);
  const subordinator = subMatch ? subMatch[1].toLowerCase() : null;

  const signalMatch = cleanPrompt.match(
    /\b(wohl|sicher|bestimmt|wahrscheinlich|vermutlich|kaum|gerade|morgen früh|morgen|nächsten Monat|nächste Woche|im Herbst|im Sommer|im nächsten Frühling|im kommenden Jahr|am Wochenende|am Montag|am Dienstag|am Donnerstag|am Freitag|in diesem Jahr|in Zukunft|bis morgen Abend|bis nächste Woche|bis zum Jahresende|bis fünf Uhr|bis Montag|bis Freitag|bis Ende des Monats|bis 2030|gestern|früher|jeden Morgen)\b/i
  );
  const timeOrSignal = signalMatch ? signalMatch[1] : null;

  // Pick a distinct sentence-specific anchor word (verb or noun) so no two explanations collide
  const cleanWords = activeClause
    .replace(/_{3,}/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^A-Za-zÄÖÜäöüß0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !/^(?:Plan|Zukunft|Vermutung|Versprechen|Nebensatz|Perfekt|Präteritum|Präsens|Modalverb|Ersatzinfinitiv|werden|wird|werde|wirst|werdet|haben|sein|nicht|eine|einen|einem|einer|diese|dieser|dieses|heute|morgen|wohl|sicher|bestimmt|wahrscheinlich)$/i.test(w));

  const verbOrFocus = hintWord || cleanWords[cleanWords.length - 1] || cleanSol;

  return {
    subjectLabel: subjectLabel || 'dem Subjekt',
    subjectLabelAr: subjectLabel || 'الفاعل فالجملة',
    personLabel,
    verbOrFocus,
    subordinator,
    timeOrSignal,
  };
}

/**
 * Classifies what exact mistake was injected in a Fehlerkorrektur task (wrong -> right).
 */
function classifyErrorCorrectionDiff(
  wrong: string,
  right: string,
  subjectLabel: string,
  subjectLabelAr: string,
  personLabel: string,
  contextPrompt: string
): { reasonDe: string; helpAr: string } {
  const w = wrong.trim();
  const r = right.trim();
  const wFirst = w.split(/\s+/)[0]?.toLowerCase() ?? '';
  const rFirst = r.split(/\s+/)[0]?.toLowerCase() ?? '';

  // 1. Futur I / Futur II auxiliary person/number mismatch ("werden ... anbieten" -> "wird ... anbieten")
  const werdenForms = ['werde', 'wirst', 'wird', 'werden', 'werdet'];
  if (werdenForms.includes(wFirst) && werdenForms.includes(rFirst)) {
    const infPart = r.includes('...') ? r.split('...')[1]?.trim() : '';
    const isFutur2 = /\b(?:haben|sein)$/.test(infPart) && infPart.split(/\s+/).length >= 2;
    const isVersprechen = /^Versprechen:/i.test(contextPrompt);
    const isVermutung =
      !isVersprechen &&
      (/^Vermutung:/i.test(contextPrompt) ||
        /\b(?:wohl|bestimmt|wahrscheinlich|vermutlich|kaum)\b/i.test(contextPrompt) ||
        (/[–—]/.test(contextPrompt) && /\bgerade\b/i.test(contextPrompt)));
    const tenseLabel = isFutur2
      ? isVermutung
        ? 'Futur II · Vermutung über Vergangenheit'
        : 'Futur II · abgeschlossene Zukunft'
      : isVersprechen
        ? 'Futur I · Versprechen'
        : isVermutung
          ? 'Futur I · Vermutung'
          : 'Futur I · Zukunft/Plan';
    const tenseAr = isFutur2
      ? 'Futur II'
      : isVersprechen
        ? 'وعد Futur I'
        : isVermutung
          ? 'تخمين Futur I'
          : 'مستقبل Futur I';
    return {
      reasonDe: `Falsch war „${wFirst}“ (Person/Numerus passt nicht zu ${subjectLabel}${personLabel ? `, ${personLabel}` : ''}). Richtig ist „${rFirst}${infPart ? ` … ${infPart}` : ''}“ (${tenseLabel}).`,
      helpAr: `خطأ فالتصريف: «${wFirst}» ماكتناسبش ${subjectLabelAr} ← الصحيح «${rFirst}» (${tenseAr}).`,
    };
  }

  // 2. Perfekt auxiliary haben vs. sein or person mismatch
  const auxForms = ['habe', 'hast', 'hat', 'haben', 'habt', 'bin', 'bist', 'ist', 'sind', 'seid', 'war', 'hatte'];
  if (auxForms.includes(wFirst) && auxForms.includes(rFirst)) {
    const isHabenSeinSwap =
      (['habe', 'hast', 'hat', 'haben', 'habt', 'hatte'].includes(wFirst) &&
        ['bin', 'bist', 'ist', 'sind', 'seid', 'war'].includes(rFirst)) ||
      (['bin', 'bist', 'ist', 'sind', 'seid', 'war'].includes(wFirst) &&
        ['habe', 'hast', 'hat', 'haben', 'habt', 'hatte'].includes(rFirst));
    if (isHabenSeinSwap) {
      return {
        reasonDe: `Falsches Hilfsverb „${wFirst}“ im Perfekt. Mit „${r}“ verlangt die Verbbedeutung zwingend „${rFirst}“ (Orts-/Zustandswechsel mit „sein“, sonst „haben“).`,
        helpAr: `فعل مساعد خاطئ («${wFirst}») ← الصحيح «${rFirst}» حسب نوع الفعل (حركة/تغيير حالة بـ sein وإلا بـ haben).`,
      };
    }
    return {
      reasonDe: `Falsche Personalform „${wFirst}“ für ${subjectLabel}${personLabel ? ` (${personLabel})` : ''}. Korrekt konjugiert lautet die Form „${r}“.`,
      helpAr: `خطأ في تصريف الفعل المساعد مع ${subjectLabelAr} ← الصحيح «${rFirst}».`,
    };
  }

  // 3. Case / Article / Pronoun mismatch (den/dem/der/einen/einem/mich/mir/dich/dir...)
  const akkMarkers = /^(?:den|einen|meinen|deinen|seinen|ihren|unseren|keinen|diesen|jeden|mich|dich|ihn)$/i;
  const datMarkers = /^(?:dem|der|einem|einer|meinem|meiner|deinem|deiner|seinem|seiner|ihrem|ihrer|unserem|unserer|keinem|keiner|diesem|dieser|jedem|jeder|mir|dir|ihm|ihr|ihnen)$/i;
  if ((akkMarkers.test(wFirst) && datMarkers.test(rFirst)) || (datMarkers.test(wFirst) && akkMarkers.test(rFirst))) {
    const targetCase = akkMarkers.test(rFirst) ? 'Akkusativ (Wen/Was?)' : 'Dativ (Wem?)';
    const wrongCase = akkMarkers.test(wFirst) ? 'Akkusativ' : 'Dativ';
    return {
      reasonDe: `Falscher Kasus: „${w}“ (${wrongCase}) ist hier ungrammatisch. Verb bzw. Präposition im Satz verlangt zwingend den ${targetCase} → „${r}“.`,
      helpAr: `خطأ فالحالة الإعرابية: «${w}» (${wrongCase}) خطأ ← الفعل/حرف الجر كيطلب ${akkMarkers.test(rFirst) ? 'Akkusativ' : 'Dativ'}: «${r}».`,
    };
  }

  // 4. Preposition / Connector swap
  const preps = ['für', 'durch', 'gegen', 'ohne', 'um', 'aus', 'bei', 'mit', 'nach', 'seit', 'von', 'zu', 'in', 'an', 'auf', 'unter', 'über', 'vor', 'hinter', 'neben', 'zwischen', 'im', 'am', 'ins', 'ans', 'zum', 'zur', 'vom', 'beim'];
  if (preps.includes(wFirst) && preps.includes(rFirst)) {
    return {
      reasonDe: `Falsche Präposition „${w}“. In diesem Satzkontext ist ausschließlich „${r}“ korrekt.`,
      helpAr: `حرف الجر «${w}» غير مناسب هنا ← الصحيح «${r}».`,
    };
  }

  const connectors = ['weil', 'obwohl', 'dass', 'wenn', 'damit', 'bevor', 'nachdem', 'während', 'deshalb', 'trotzdem', 'außerdem', 'danach'];
  if (connectors.includes(wFirst) && connectors.includes(rFirst)) {
    return {
      reasonDe: `Falscher Konnektor „${w}“ passt logisch/syntaktisch nicht. Richtig verknüpft „${r}“ den Satz korrekt.`,
      helpAr: `الرابط «${w}» ماكيناسبش المعنى ← الصحيح «${r}».`,
    };
  }

  // 5. General concrete diff (verb form / modal / separable / declension)
  return {
    reasonDe: `Falsch war „${w}“ (passt nicht zu ${subjectLabel} bzw. zur Satzstruktur). Richtig ist „${r}“.`,
    helpAr: `الخطأ كان «${w}» ← التصحيح الصحيح هو «${r}».`,
  };
}

/**
 * Generates an individualized, sentence-specific German explanation (`explanation`)
 * PLUS optional concise Arabic/Darija help (`explanationAr`) for the separate solution sheet.
 * Strictly forbids repeating identical generic boilerplate across tasks!
 */
export function buildSentenceSpecificExplanation(
  task: Pick<WorksheetTaskItem, 'prompt' | 'solution' | 'explanation' | 'explanationAr' | 'categoryTag' | 'errorDiff'>,
  context: {
    topicId?: string;
    caseScope?: string;
    format?: WorksheetExerciseFormatType;
    topicTitle?: string;
    originalPrompt?: string;
    originalSolution?: string;
  }
): { explanation: string; explanationAr?: string } {
  const prompt = task.prompt;
  const sol = task.solution.replace(/^[A-C]\)\s*/, '').trim();
  const topicId = context.topicId ?? '';
  const format = context.format ?? 'cloze';
  const analysisPrompt = context.originalPrompt || prompt;
  const analysisSol = context.originalSolution || sol;

  const { subjectLabel, subjectLabelAr, personLabel, verbOrFocus, subordinator, timeOrSignal } =
    extractSentenceContextTokens(analysisPrompt, analysisSol);

  // 1. FEHLERKORREKTUR: Always name the exact error -> exact fix!
  if (format === 'error-correction' && task.errorDiff) {
    const diffInfo = classifyErrorCorrectionDiff(
      task.errorDiff.wrong,
      task.errorDiff.right,
      subjectLabel,
      subjectLabelAr,
      personLabel,
      analysisPrompt
    );
    return {
      explanation: diffInfo.reasonDe,
      explanationAr: diffInfo.helpAr,
    };
  }

  // 2. SATZBAU (Sentence Order): Explain exact word-order rule for THIS specific sentence
  if (format === 'sentence-order') {
    const words = sol.replace(/[.!?]+$/, '').split(/\s+/);
    const firstWord = words[0] ?? '';
    const secondWord = words[1] ?? '';
    const lastWord = words[words.length - 1] ?? '';
    const isQuestion = sol.trim().endsWith('?');

    if (subordinator) {
      return {
        explanation: `Hauptsatz mit Verb auf Pos. 2, danach Nebensatz mit „${subordinator}“ → konjugiertes Verb „${lastWord}“ steht ganz am Satzende.`,
        explanationAr: `جملة ثانوية بعد «${subordinator}» ← الفعل المصرف «${lastWord}» كيمشي لآخر الجملة.`,
      };
    }
    if (isQuestion) {
      return {
        explanation: `Fragesatz: „${firstWord} ${secondWord} …“ (konjugiertes Verb direkt vorn, zweiter Verbteil „${lastWord}“ am Ende).`,
        explanationAr: `سؤال: الفعل المصرف كيجي فالبداية مع «${firstWord}» وباقي الجملة بالترتيب.`,
      };
    }
    const startsWithNonSubject = /^(?:Morgen|Heute|Gestern|Am|Im|Nach|Vor|Bis|In|Mit|Bei|Seit|Ab|Ohne|Auf|Hier|Dort|Früher|Später|Plötzlich|Leider|Deshalb|Trotzdem|Dann)$/i.test(
      firstWord
    );
    if (startsWithNonSubject) {
      return {
        explanation: `Inversion nach Satzanfang „${firstWord} …“: Das konjugierte Verb steht fest auf Position 2 vor dem Subjekt, Satzklammer endet mit „${lastWord}“.`,
        explanationAr: `بدينا الجملة بـ «${firstWord}» ← الفعل كيبقى فالموقع 2 والفاعل كيجي موراه (Inversion).`,
      };
    }
    return {
      explanation: `Aussagesatz mit Subjekt „${firstWord}“ (Pos. 1), konjugiertem Verb auf Pos. 2 und Satzklammer/Abschluss „${lastWord}“ am Ende.`,
      explanationAr: `جملة خبرية عادية: الفاعل «${firstWord}» فالموقع 1، الفعل المصرف فالموقع 2، ونهاية الجملة بـ «${lastWord}».`,
    };
  }

  // 3. FUTUR I (strict distinction: Zukunft/Plan vs. Versprechen vs. Vermutung)
  if (topicId === 'futur-1') {
    const [auxPart, infPart] = sol.includes('...')
      ? sol.split(/\s*\.\.\.\s*/)
      : [sol, verbOrFocus];
    const isVersprechen = /^Versprechen:/i.test(analysisPrompt);
    const isVermutung =
      !isVersprechen &&
      (/^Vermutung:/i.test(analysisPrompt) ||
        /\b(?:wohl|bestimmt|wahrscheinlich|vermutlich|kaum)\b/i.test(analysisPrompt) ||
        (/[–—]/.test(analysisPrompt) && /\bgerade\b/i.test(analysisPrompt)));

    if (isVersprechen) {
      return {
        explanation: `Futur I · Versprechen: ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} verlangt „${auxPart}“ auf Pos. 2 + Infinitiv „${infPart}“ am Ende${timeOrSignal ? ` (${timeOrSignal})` : ''}.`,
        explanationAr: `وعد للمستقبل مع ${subjectLabelAr} ← «${auxPart}» + المصدر «${infPart}» فآخر الجملة.`,
      };
    }
    if (isVermutung) {
      const sig = timeOrSignal ? `Das Signalwort „${timeOrSignal}“ zeigt` : 'Der Kontext zeigt';
      return {
        explanation: `Futur I · Vermutung über die Gegenwart: ${sig} eine Annahme; ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} verlangt „${auxPart}“ (Pos. 2) + Infinitiv „${infPart}“ am Satzende.`,
        explanationAr: `تخمين فالحاضر (Futur I Vermutung) مع ${subjectLabelAr} ← «${auxPart}» فالموقع 2 + «${infPart}» فالأخير.`,
      };
    }
    return {
      explanation: `Futur I · Zukunft/Plan${timeOrSignal ? ` (${timeOrSignal})` : ''}: ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} verlangt „${auxPart}“ (Pos. 2) + Infinitiv „${infPart}“ am Satzende.`,
      explanationAr: `خطة للمستقبل مع ${subjectLabelAr} ← «${auxPart}» فالموقع 2 + المصدر «${infPart}» فالأخير.`,
    };
  }

  // 4. FUTUR II (Vermutung über Vergangenheit vs. Abgeschlossene Zukunft)
  if (topicId === 'futur-2') {
    const isCompletedFuture = /\b(?:Bis|In\s+(?:zwei|einer)\s+Stunde)/i.test(analysisPrompt);
    const [auxPart, endPart] = sol.includes('...') ? sol.split(/\s*\.\.\.\s*/) : [sol, ''];
    if (isCompletedFuture) {
      return {
        explanation: `Futur II (abgeschlossene Zukunft${timeOrSignal ? ` – ${timeOrSignal}` : ''}): ${subjectLabel} verlangt „${auxPart}“ + „${endPart}“ (Partizip II + haben/sein).`,
        explanationAr: `حدث غيكون كمل قبل الوقت (${timeOrSignal || 'Futur II'}) ← «${auxPart} … ${endPart}».`,
      };
    }
    return {
      explanation: `Futur II (Vermutung über die Vergangenheit): ${subjectLabel} verlangt „${auxPart}“ + „${endPart}“ für eine vermutete abgeschlossene Handlung.`,
      explanationAr: `تخمين على الماضي (Futur II Vermutung) ← «${auxPart} … ${endPart}».`,
    };
  }

  // 5. TRENNBARE & UNTRENNBARE VERBEN (Hauptsatz vs. Nebensatz vs. Perfekt)
  if (topicId === 'trennbare-verben') {
    if (subordinator) {
      return {
        explanation: `Nebensatz nach „${subordinator}“: Das trennbare Verb „${sol}“ (${subjectLabel}${personLabel ? `, ${personLabel}` : ''}) bleibt am Satzende ungetrennt zusammen.`,
        explanationAr: `فـ Nebensatz بعد «${subordinator}» الفعل «${sol}» كيبقى مجموع ومكيتفرقش.`,
      };
    }
    if (/^Perfekt:/i.test(analysisPrompt)) {
      const isUntrennbar = /untrennbar/i.test(analysisPrompt);
      return {
        explanation: isUntrennbar
          ? `Perfekt eines untrennbaren Verbs („${verbOrFocus}“): Partizip II „${sol}“ steht ohne „ge-“ am Satzende.`
          : `Perfekt eines trennbaren Verbs („${verbOrFocus}“): „-ge-“ steht zwischen Präfix und Stamm → „${sol}“.`,
        explanationAr: isUntrennbar
          ? `فعل غير منفصل ← Partizip II «${sol}» بلا «ge-».`
          : `فعل منفصل فـ Perfekt ← «ge» كتجي فالوسط: «${sol}».`,
      };
    }
    if (sol.includes('...')) {
      const [stem, pref] = sol.split(/\s*\.\.\.\s*/);
      return {
        explanation: `Hauptsatz-Verbklammer mit ${subjectLabel} (${verbOrFocus}): Konjugierter Stamm „${stem}“ auf Pos. 2, betontes Präfix „${pref}“ ganz am Satzende.`,
        explanationAr: `جملة رئيسية: «${stem}» فالموقع 2 والبادئة «${pref}» كتمشي لآخر الجملة.`,
      };
    }
    return {
      explanation: `Untrennbares Verb („${verbOrFocus}“): Das unbetonte Präfix trennt sich im Hauptsatz nicht → „${sol}“ (${subjectLabel}).`,
      explanationAr: `فعل غير منفصل («${verbOrFocus}») ← كيبقى مجموع فالموقع 2: «${sol}».`,
    };
  }

  // 6. MODALVERBEN & ERSATZINFINITIV
  if (topicId === 'modalverben' || topicId === 'modalverben-subjektiv') {
    if (/Ersatzinfinitiv/i.test(analysisPrompt)) {
      if (subordinator) {
        return {
          explanation: `Ersatzinfinitiv im Nebensatz nach „${subordinator}“: Das finite Hilfsverb steht zwingend VOR dem doppelten Infinitiv → „${sol}“ (nie „gemusst“/„gekonnt“).`,
          explanationAr: `قاعدة Ersatzinfinitiv فـ Nebensatz: الفعل المساعد كيسبق جوج أفعال فالمصدر: «${sol}».`,
        };
      }
      return {
        explanation: `Ersatzinfinitiv im Perfekt mit ${subjectLabel}: „${sol}“ nutzt den Infinitiv des Modalverbs statt eines Partizips II.`,
        explanationAr: `قاعدة Ersatzinfinitiv مع فعلين: كنستعملو المصدر فـ «${sol}» ماشي gemusst/gekonnt.`,
      };
    }
    if (/^Präteritum:/i.test(analysisPrompt)) {
      return {
        explanation: `Präteritum des Modalverbs „${verbOrFocus}“ ohne Umlaut für ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} → „${sol}“.`,
        explanationAr: `الماضي Präteritum للفعل «${verbOrFocus}» مع ${subjectLabelAr} ← «${sol}» (بلا Umlaut).`,
      };
    }
    return {
      explanation: `Modalverb „${verbOrFocus}“ auf Pos. 2 für ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} → „${sol}“; das Vollverb steht im Infinitiv am Ende.`,
      explanationAr: `تصريف «${verbOrFocus}» مع ${subjectLabelAr} ← «${sol}» والفعل الرئيسي فالمصدر فالأخير.`,
    };
  }

  // 7. STRICT CASE SCOPES (Akkusativ / Dativ / Mixed / 2 Ergänzungen / Wechselpräpositionen)
  if (context.caseScope === 'akkusativ' || topicId === 'akkusativ') {
    const prepMatch = analysisPrompt.match(/\b(für|durch|gegen|ohne|um)\b/i);
    if (prepMatch) {
      return {
        explanation: `Feste Akkusativ-Präposition „${prepMatch[1].toLowerCase()}“ verlangt für „${verbOrFocus}“ die Akkusativform „${sol}“.`,
        explanationAr: `حرف الجر «${prepMatch[1].toLowerCase()}» كيطلب ديما Akkusativ ← «${sol}».`,
      };
    }
    return {
      explanation: `Reines Akkusativ-Verb im Satz (Frage: Wen/Was?): Aus „${verbOrFocus}“ wird im Akkusativ „${sol}“.`,
      explanationAr: `فعل Akkusativ (السؤال Wen/Was؟) ← الصيغة الصحيحة هي «${sol}».`,
    };
  }

  if (context.caseScope === 'dativ' || topicId === 'dativ') {
    const prepMatch = analysisPrompt.match(/\b(aus|bei|mit|nach|seit|von|zu|gegenüber)\b/i);
    if (prepMatch) {
      return {
        explanation: `Feste Dativ-Präposition „${prepMatch[1].toLowerCase()}“ verlangt für „${verbOrFocus}“ die Dativform „${sol}“.`,
        explanationAr: `حرف الجر «${prepMatch[1].toLowerCase()}» كيطلب ديما Dativ ← «${sol}».`,
      };
    }
    return {
      explanation: `Reines Dativ-Verb im Satz (Frage: Wem?): Aus „${verbOrFocus}“ wird im Dativ „${sol}“.`,
      explanationAr: `فعل Dativ (السؤال Wem؟) ← الصيغة الصحيحة هي «${sol}».`,
    };
  }

  if (context.caseScope === 'zwei-ergaenzungen' || topicId === 'verben-zwei-ergaenzungen') {
    return {
      explanation: `Verb mit 2 Ergänzungen: „${sol}“ setzt die Person in den Dativ (Wem?) und die Sache in den Akkusativ (Was?) – passend zu „${verbOrFocus}“.`,
      explanationAr: `فعل بجوج مفاعيل: الشخص فـ Dativ والشيء فـ Akkusativ ← «${sol}».`,
    };
  }

  if (context.caseScope === 'akkusativ-dativ' || topicId === 'akkusativ-und-dativ') {
    const isDat = /\b(?:dem|einem|meinem|deinem|seinem|ihrem|unserem|mir|dir|ihm|ihr|ihnen|der\s+[A-ZÄÖÜ])\b/i.test(sol);
    return {
      explanation: isDat
        ? `Dativ (Wem?) erforderlich: Aus „${verbOrFocus}“ wird nach dem Dativ-Auslöser im Satz „${sol}“.`
        : `Akkusativ (Wen/Was?) erforderlich: Aus „${verbOrFocus}“ wird nach dem Akkusativ-Auslöser im Satz „${sol}“.`,
      explanationAr: isDat
        ? `هنا كنستعملو Dativ (لمن؟) ← «${sol}».`
        : `هنا كنستعملو Akkusativ (شكون/شنو؟) ← «${sol}».`,
    };
  }

  if (topicId === 'wechselpraepositionen') {
    const isDat = /\b(?:dem|der|im|am|einem|einer|meinem|meiner)\b/i.test(sol);
    return {
      explanation: isDat
        ? `Wechselpräposition mit Dativ (Wo? – Ruhe/Position bei „${verbOrFocus}“) → „${sol}“.`
        : `Wechselpräposition mit Akkusativ (Wohin? – Richtung/Bewegung bei „${verbOrFocus}“) → „${sol}“.`,
      explanationAr: isDat
        ? `المكان والسكون (Wo؟) ← Dativ: «${sol}».`
        : `الحركة والاتجاه (Wohin؟) ← Akkusativ: «${sol}».`,
    };
  }

  // 8. PERFEKT / PRÄTERITUM / PASSIV / KONJUNKTIV / NEBENSÄTZE / GENERAL (always sentence-specific!)
  if (topicId === 'perfekt-haben-sein') {
    const usesSein = /^(?:bin|bist|ist|sind|seid)\b/i.test(sol);
    return {
      explanation: usesSein
        ? `Perfekt mit „sein“ (${subjectLabel}, Orts-/Zustandswechsel bei „${verbOrFocus}“) → „${sol}“.`
        : `Perfekt mit „haben“ (${subjectLabel}, Handlung bei „${verbOrFocus}“) → „${sol}“.`,
      explanationAr: usesSein
        ? `فعل حركة/تغيير حالة مع ${subjectLabelAr} ← كنستعملو sein: «${sol}».`
        : `الماضي Perfekt مع ${subjectLabelAr} ← كنستعملو haben: «${sol}».`,
    };
  }

  if (topicId === 'praeteritum') {
    return {
      explanation: `Präteritum von „${verbOrFocus}“ für ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} → „${sol}“.`,
      explanationAr: `الماضي Präteritum للفعل «${verbOrFocus}» مع ${subjectLabelAr} ← «${sol}».`,
    };
  }

  if (topicId === 'passiv-zeiten') {
    return {
      explanation: `Vorgangspassiv für ${subjectLabel} („${verbOrFocus}“): passende Form von „werden“ + Partizip II → „${sol}“.`,
      explanationAr: `المبني للمجهول (Passiv) مع ${subjectLabelAr} ← «${sol}».`,
    };
  }

  if (topicId === 'konjunktiv-2-gegenwart' || topicId === 'konjunktiv-2-vergangenheit') {
    return {
      explanation: `Konjunktiv II für ${subjectLabel} („${verbOrFocus}“): drückt Höflichkeit, Ratschlag oder irreale Bedingung aus → „${sol}“.`,
      explanationAr: `صيغة Konjunktiv II مع ${subjectLabelAr} ← «${sol}».`,
    };
  }

  if (subordinator) {
    return {
      explanation: `Nebensatz mit „${subordinator}“ (${subjectLabel}): verlangt Verb-Endstellung → korrekte Form „${sol}“ für „${verbOrFocus}“.`,
      explanationAr: `جملة ثانوية مع «${subordinator}» ← الصحيح «${sol}».`,
    };
  }

  // Fallback for all other 66 catalog topics & custom themes: ALWAYS concrete & sentence-specific!
  const topicNote = context.topicTitle ? ` (${context.topicTitle})` : '';
  return {
    explanation: `Konkrete Regel${topicNote}: Für ${subjectLabel} und „${verbOrFocus}“ ist im Satzkontext eindeutig „${sol}“ korrekt.`,
    explanationAr: `القاعدة فهاد الجملة مع ${subjectLabelAr} ← الصيغة الصحيحة هي «${sol}».`,
  };
}

/**
 * Backwards-compatible wrapper returning the individualized German explanation string.
 */
export function buildTaskSolutionExplanation(
  task: Pick<WorksheetTaskItem, 'prompt' | 'solution' | 'explanation' | 'explanationAr' | 'categoryTag' | 'errorDiff'>,
  context: {
    topicId?: string;
    caseScope?: string;
    format?: WorksheetExerciseFormatType;
    topicTitle?: string;
    originalPrompt?: string;
    originalSolution?: string;
  }
): string {
  if (task.explanation && task.explanation.trim().length >= 16) {
    return task.explanation.trim();
  }
  return buildSentenceSpecificExplanation(task, context).explanation;
}
