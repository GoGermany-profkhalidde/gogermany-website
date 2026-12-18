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
 * Generates a concise, pedagogically accurate German explanation (`Begründung`)
 * for each answer on the separate printable solution sheet.
 */
export function buildTaskSolutionExplanation(
  task: Pick<WorksheetTaskItem, 'prompt' | 'solution' | 'explanation' | 'categoryTag'>,
  context: {
    topicId?: string;
    caseScope?: string;
    format?: WorksheetExerciseFormatType;
    topicTitle?: string;
  }
): string {
  if (task.explanation && task.explanation.trim().length >= 8) {
    return task.explanation.trim();
  }

  const prompt = task.prompt;
  const sol = task.solution.replace(/^[A-C]\)\s*/, '').trim();
  const topicId = context.topicId ?? '';
  const format = context.format ?? 'cloze';

  // Format-specific concise header
  if (format === 'sentence-order') {
    if (/\b(?:weil|dass|obwohl|wenn|bevor|nachdem|damit|während|ob)\b/i.test(sol)) {
      return 'Korrekte Satzklammer & Verb-Endstellung im Nebensatz.';
    }
    return 'Korrekte deutsche Wortstellung (konjugiertes Verb auf Position 2, Verbklammer am Satzende).';
  }

  if (format === 'error-correction') {
    if (topicId === 'futur-1' || /\b(?:werde|wirst|wird|werden|werdet)\b/i.test(sol)) {
      return 'Korrektur im Futur I: passende Personalform von „werden“ + Infinitiv am Satzende.';
    }
    if (context.caseScope === 'akkusativ') {
      return 'Korrektur im Akkusativ (Wen/Was?): korrekte Artikel-/Pronomenform.';
    }
    if (context.caseScope === 'dativ') {
      return 'Korrektur im Dativ (Wem?): korrekte Dativform nach Verb/Präposition.';
    }
    return 'Grammatikalisch korrigierte Form nach Standard-Schulgrammatik.';
  }

  // Topic-specific explanations
  if (topicId === 'futur-1') {
    if (/^Vermutung:/i.test(prompt) || /\b(?:wohl|sicher|bestimmt|wahrscheinlich|vermutlich)\b/i.test(prompt)) {
      return 'Futur I (Vermutung über die Gegenwart): konjugiertes „werden“ (Pos. 2) + Infinitiv am Ende.';
    }
    if (/^Versprechen:/i.test(prompt)) {
      return 'Futur I (Versprechen): konjugiertes „werden“ (Pos. 2) + Infinitiv am Ende.';
    }
    return 'Futur I (Zukunft / Plan): konjugiertes „werden“ (Pos. 2) + Infinitiv am Satzende.';
  }

  if (topicId === 'trennbare-verben') {
    if (/\b(?:weil|dass|obwohl|wenn|bevor|nachdem|damit|während|ob)\b/i.test(prompt)) {
      return 'Nebensatz-Regel: Das trennbare Verb bleibt am Satzende fest zusammen.';
    }
    if (sol.includes('...')) {
      return 'Hauptsatz-Regel: Konjugierter Stamm auf Position 2, betontes Präfix am Satzende.';
    }
    return 'Untrennbares Präfix (be-, ver-, ent-, er- …) oder Nebensatz: Verb bleibt zusammen.';
  }

  if (topicId === 'modalverben') {
    if (/\b(?:habe|hast|hat|haben|habt)\b.*\b(?:müssen|können|dürfen|wollen|sollen)\b/i.test(`${prompt} ${sol}`)) {
      return 'Ersatzinfinitiv im Perfekt: „haben“ + Vollverb-Infinitiv + Modalverb-Infinitiv (nie „gemusst“/„gekonnt“).';
    }
    if (/^Präteritum:/i.test(prompt)) {
      return 'Präteritum des Modalverbs ohne Umlaut (konnte, musste, durfte, wollte, sollte).';
    }
    return 'Modalverb im Präsens auf Position 2, Vollverb im Infinitiv am Satzende.';
  }

  if (context.caseScope === 'akkusativ' || topicId === 'akkusativ') {
    if (/\b(?:für|durch|gegen|ohne|um)\b/i.test(prompt)) {
      return 'Akkusativ nach fester Akkusativ-Präposition (für/durch/gegen/ohne/um).';
    }
    return 'Reines Akkusativ-Verb (Wen oder was?): maskulin „den/einen“, sonst unverändert.';
  }

  if (context.caseScope === 'dativ' || topicId === 'dativ') {
    if (/\b(?:aus|bei|mit|nach|seit|von|zu|gegenüber)\b/i.test(prompt)) {
      return 'Dativ nach fester Dativ-Präposition (aus/bei/mit/nach/seit/von/zu).';
    }
    return 'Reines Dativ-Verb (Wem?): mask./neutr. „dem“, fem. „der“, Plural „den + -n“.';
  }

  if (context.caseScope === 'zwei-ergaenzungen' || topicId === 'verben-zwei-ergaenzungen') {
    return 'Verb mit 2 Ergänzungen: Person im Dativ (Wem?) + Sache im Akkusativ (Was?).';
  }

  if (context.caseScope === 'akkusativ-dativ' || topicId === 'akkusativ-und-dativ') {
    if (/\b(?:dem|einem|meinem|deinem|seinem|ihrem|unserem|mir|dir|ihm|ihr|ihnen)\b/i.test(sol)) {
      return 'Dativ (Wem?) nach Dativ-Verb oder Dativ-Präposition.';
    }
    return 'Akkusativ (Wen/Was?) nach Akkusativ-Verb oder Akkusativ-Präposition.';
  }

  if (topicId === 'wechselpraepositionen') {
    if (/\b(?:dem|der|im|am|einem|einer|meinem|meiner)\b/i.test(sol)) {
      return 'Wechselpräposition mit Dativ (Frage: Wo? – Position/Ruhe).';
    }
    return 'Wechselpräposition mit Akkusativ (Frage: Wohin? – Richtung/Bewegung).';
  }

  if (topicId === 'perfekt-haben-sein') {
    if (/^(?:bin|bist|ist|sind|seid)\b/i.test(sol)) {
      return 'Perfekt mit „sein“ (Orts- oder Zustandswechsel) + Partizip II am Ende.';
    }
    return 'Perfekt mit „haben“ + Partizip II am Satzende.';
  }

  if (topicId === 'passiv-zeiten') {
    return 'Vorgangspassiv: passende Form von „werden“ + Partizip II am Satzende.';
  }

  if (topicId === 'konjunktiv-2-gegenwart' || topicId === 'konjunktiv-2-vergangenheit') {
    return 'Konjunktiv II für Höflichkeit, Ratschlag oder irreale Bedingung.';
  }

  if (topicId === 'nebensaetze-weil-dass' || topicId.includes('nebensaetze')) {
    return 'Nebensatz-Konnektor verlangt Verb-Endstellung nach dem Komma.';
  }

  const label = context.topicTitle ? ` (${context.topicTitle})` : '';
  return `Grammatikalisch eindeutige Standardform${label}.`;
}
