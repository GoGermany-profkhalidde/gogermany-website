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
  'futur-2': {
    topicTitle: 'Futur II – Abgeschlossene Zukunft vs. Vermutung (Vergangenheit)',
    germanSummary:
      'Das Futur II besteht aus der konjugierten Form von „werden“ (Pos. 2) + Partizip II + Infinitiv „haben“ oder „sein“ am Satzende. Wir trennen sauber zwischen (a) abgeschlossener Zukunft mit Zeitmarker (bis …, in …) und (b) Vermutung über die Vergangenheit. Für „haben“ vs. „sein“ gilt dieselbe Regel wie im Perfekt: Orts-/Zustandswechsel + „sein/bleiben/werden“ → sein, sonst haben.',
    arabicDarijaSummary:
      'المستقبل الثاني (Futur II) كيتكون من «werden» مصرف فالموقع 2 + Partizip II + المصدر «haben» أو «sein» فآخر الجملة. كنفرقو بوضوح بين: (1) حدث غيكون كمل قبل وقت محدد فالمستقبل (مع bis / in)، و(2) تخمين على شي حاجة وقعات فالماضي. قاعدة haben ضد sein نفسها ديال Perfekt: حركة أو تغيير حالة ← sein، وباقي الأفعال ← haben.',
    keyFormula: 'Position 2: werde / wirst / wird / werden / werdet + … + Satzende: Partizip II + haben / sein',
    tipsDe: [
      '(a) Abgeschlossene Zukunft: Zeitmarker wie „bis morgen“, „bis Freitag“ oder „in zwei Stunden“ zeigen den Abschluss in der Zukunft an.',
      '(b) Vermutung über die Vergangenheit: Häufig mit „wohl“, „sicher“, „bestimmt“ oder sichtbarem Ergebnis („Die Straße ist trocken …“).',
      'Hilfsverb-Check: Orts-/Zustandswechsel (abreisen, landen, schmelzen, einschlafen, sein) → „sein“; Handlungen & reflexive Verben → „haben“.',
    ],
    table: {
      title: 'Farbige Übersicht: Futur II (Abgeschlossene Zukunft vs. Vermutung + haben/sein)',
      headers: ['Verwendung', 'Merkmal / Zeitmarker', 'Beispielsatz', 'Hilfsverb'],
      accent: 'gold',
      rows: [
        ['(a) Abgeschlossene Zukunft', 'bis morgen, bis Freitag, in zwei Stunden', 'Bis zum Abend werden die Handwerker die Heizung repariert haben.', 'haben (Handlung)'],
        ['(a) Abgeschlossene Zukunft', 'bis fünf Uhr, in zwei Stunden, bis Sonntag', 'In zwei Stunden wird das Flugzeug in Casablanca gelandet sein.', 'sein (Ortswechsel)'],
        ['(b) Vermutung (Vergangenheit)', 'wohl, sicher, bestimmt, Kontext-Hinweis', 'Die Pflanzen sind welk – niemand wird sie gegossen haben.', 'haben (Handlung)'],
        ['(b) Vermutung (Vergangenheit)', 'sichtbares Ergebnis, wohl, bestimmt', 'Er humpelt – er wird beim Fußball wohl gestürzt sein.', 'sein (Bewegung/Zustand)'],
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

const LEADING_NON_SUBJECT_VORFELD_REGEX =
  /^(?:Bis|In|Am|Im|An|Auf|Nach|Vor|Seit|Bei|Mit|Ab|Während|Wegen|Ohne|Für|Durch|Gegen|Um|Über|Unter|Zu|Zum|Zur|Von|Vom|Beim|Morgen|Heute|Gestern|Übermorgen|Vorgestern|Nächste|Nächsten|Nächstes|Nächster|Letzte|Letzten|Letztes|Diese|Diesen|Dieses|Kommende|Kommenden|Früher|Später|Plötzlich|Leider|Hoffentlich|Vielleicht|Sicher|Wohl|Hier|Dort|Dann|Danach|Deshalb|Trotzdem|Außerdem|Wann|Wo|Woher|Wohin|Warum|Wie|Was|Wen|Wem|Bitte)\b/i;

const BANNED_SUBJECT_TOKENS_REGEX =
  /^(?:bis|in|am|im|an|auf|nach|vor|seit|bei|mit|ab|während|wegen|ohne|für|durch|gegen|um|über|unter|zu|zum|zur|von|vom|beim|weil|dass|obwohl|wenn|bevor|nachdem|sobald|damit|ob|und|oder|aber|denn|morgen|heute|gestern|übermorgen|ende|anfang|mitte|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|abend|mittag|nachmittag|woche|monat|monats|jahr|jahres|jahresende|stunde|stunden|sommer|winter|frühling|herbst|uhr|sitzung|kursende|semesterbeginn|urlaub|fußball|bahnhof|hause|dahin|sich|wohl|sicher|bestimmt|wahrscheinlich|vermutlich|nicht|noch|schon|bald|hier|dort|dann|danach|deshalb|trotzdem)$/i;

const DANGLING_TRAILING_WORD_REGEX =
  /\b(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|mein|meine|meinen|meinem|dein|deine|sein|seine|ihr|ihre|unser|unsere|alle|viele|einige|beide|kein|keine|keinen|sich|mich|dich|uns|euch|wohl|sicher|bestimmt|wahrscheinlich|vermutlich|nicht|noch|schon|sehr|ganz|gut|gern|hier|dort|bis|in|am|im|mit|für|von|zu)$/i;

function isCleanGermanSubjectPhrase(candidate: string): boolean {
  const trimmed = candidate.trim();
  if (!trimmed) return false;
  const words = trimmed.split(/\s+/);
  if (words.length === 1) {
    if (BANNED_SUBJECT_TOKENS_REGEX.test(trimmed)) return false;
    return /^(?:[A-ZÄÖÜ][a-zäöüß-]{2,}|niemand|jemand|alle|man|ich|du|er|sie|es|wir|ihr)$/i.test(
      trimmed
    );
  }
  const first = words[0];
  const last = words[words.length - 1];
  if (BANNED_SUBJECT_TOKENS_REGEX.test(first)) return false;
  if (DANGLING_TRAILING_WORD_REGEX.test(last)) return false;
  // Multi-word nominal subject in German MUST end with a capitalized noun / proper name
  if (!/^[A-ZÄÖÜ][a-zäöüß-]+$/.test(last)) return false;
  return true;
}

const FUTUR2_TIME_MARKER_REGEX =
  /\b((?:bis\s+(?:zum\s+(?:Ende\s+der\s+Woche|Beginn\s+der\s+Sitzung|[A-ZÄÖÜ][a-zäöüß-]+)|zur\s+[A-ZÄÖÜ][a-zäöüß-]+|Ende\s+des\s+(?:Monats|Jahres|Semesters|Kurses)|Anfang\s+des\s+(?:Monats|Jahres)|Mitte\s+des\s+(?:Monats|Jahres)|morgen\s+(?:früh|Mittag|Abend|Nachmittag)|heute\s+(?:Abend|Mittag|Nachmittag)|nächste(?:n|s)?\s+(?:Woche|Monat|Jahr|Freitag|Montag|Sonntag|Sommer|Winter)|übermorgen|morgen|dahin|(?:fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|\d{1,2}(?::\d{2})?)\s+Uhr|\d{4}|(?:Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag|Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember))|in\s+(?:ein(?:er|em|en)?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwanzig|\d+)\s+(?:Minuten?|Stunden?|Tagen?|Wochen?|Monaten?|Jahren?)))\b/i;

const FUTUR2_STATE_CHANGE_PARTICIPLES =
  /^(?:geschmolzen|eingeschlafen|aufgewacht|gestiegen|gesunken|verlaufen|gestorben|gewachsen|verdorben|erkrankt|entstanden|vergangen|geworden)$/i;

const FUTUR2_EXCEPTION_SEIN_PARTICIPLES =
  /^(?:gewesen|geblieben|passiert|geschehen|gelungen|misslungen)$/i;

function extractFutur2TimeMarker(text: string): string | null {
  const m = text.match(FUTUR2_TIME_MARKER_REGEX);
  if (m) return m[1].trim();
  const fallback = text.match(
    /\b((?:bis\s+(?:zum|zur)?\s*[A-ZÄÖÜ][a-zäöüß-]+|in\s+(?:ein(?:er|em)?|\d+|zwei|drei|vier|fünf)\s+(?:Minuten?|Stunden?|Tagen?|Wochen?|Monaten?|Jahren?)))\b/i
  );
  return fallback ? fallback[1].trim() : null;
}

function analyzeFutur2Details(
  analysisPrompt: string,
  endPartOrSentence: string,
  verbHint?: string
): {
  isCompletedFuture: boolean;
  timeMarker: string | null;
  vermutungSignal: string | null;
  auxInf: 'haben' | 'sein';
  participle: string;
  habenSeinNoteDe: string;
  habenSeinNoteAr: string;
} {
  const timeMarker = extractFutur2TimeMarker(analysisPrompt);
  const isCompletedFuture = Boolean(timeMarker);

  const vermutungSigMatch = analysisPrompt.match(
    /\b(wohl|sicher|bestimmt|wahrscheinlich|vermutlich|kaum)\b/i
  );
  const vermutungSignal = vermutungSigMatch ? vermutungSigMatch[1].toLowerCase() : null;

  // Detect whether Futur II ends with "sein" or "haben" (works for both "abgereist sein" and full sentences)
  const cleanEnd = endPartOrSentence.replace(/[.!?]+$/, '').trim();
  const endWords = cleanEnd.split(/\s+/).filter(Boolean);
  const lastWord = (endWords[endWords.length - 1] ?? '').toLowerCase();
  const prevWord = endWords[endWords.length - 2] ?? '';

  const auxInf: 'haben' | 'sein' =
    lastWord === 'sein' || /\bsein\b(?:\s*,|\s*$)/i.test(cleanEnd) ? 'sein' : 'haben';
  const participle =
    lastWord === 'sein' || lastWord === 'haben'
      ? prevWord
      : endWords.find((w) => /^(?:ge|[a-zäöüß]+(?:iert|en|t))$/.test(w)) ?? '';

  const verbLabel =
    verbHint && /^[a-zäöüß-]+$/i.test(verbHint) ? verbHint.toLowerCase() : participle;

  const isReflexive = /\b(?:sich|mich|dich|uns|euch)\b/i.test(analysisPrompt);

  let habenSeinNoteDe: string;
  let habenSeinNoteAr: string;

  if (auxInf === 'sein') {
    if (FUTUR2_EXCEPTION_SEIN_PARTICIPLES.test(participle) || verbLabel === 'sein' || verbLabel === 'bleiben') {
      habenSeinNoteDe = `Hilfsverb „sein“ (Verb „${verbLabel || 'sein'}“ bildet Perfekt/Futur II immer mit „sein“)`;
      habenSeinNoteAr = `الفعل المساعد «sein» (الفعل كيتصرف ديما مع sein)`;
    } else if (FUTUR2_STATE_CHANGE_PARTICIPLES.test(participle)) {
      habenSeinNoteDe = `Hilfsverb „sein“ (Zustandswechsel/Verlauf bei „${verbLabel || participle}“)`;
      habenSeinNoteAr = `الفعل المساعد «sein» (تغيير حالة/مسار)`;
    } else {
      habenSeinNoteDe = `Hilfsverb „sein“ (Ortswechsel/Bewegung bei „${verbLabel || participle}“)`;
      habenSeinNoteAr = `الفعل المساعد «sein» (حركة/تغيير مكان)`;
    }
  } else if (isReflexive) {
    habenSeinNoteDe = `Hilfsverb „haben“ (reflexive Verben stehen im Perfekt/Futur II immer mit „haben“)`;
    habenSeinNoteAr = `الفعل المساعد «haben» (الأفعال الانعكاسية كتجي ديما مع haben)`;
  } else {
    habenSeinNoteDe = `Hilfsverb „haben“ (Handlung ohne Orts-/Zustandswechsel bei „${verbLabel || participle}“)`;
    habenSeinNoteAr = `الفعل المساعد «haben» (فعل عادي بلا تغيير مكان أو حالة)`;
  }

  return {
    isCompletedFuture,
    timeMarker,
    vermutungSignal,
    auxInf,
    participle,
    habenSeinNoteDe,
    habenSeinNoteAr,
  };
}

/**
 * Extracts the grammatical subject / person hint from a German sentence so every
 * explanation explicitly references THAT concrete sentence (zero generic boilerplate,
 * zero truncated sentence fragments!).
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
  const hintWord = parenMatch
    ? parenMatch[1].replace(/,\s*Futur I|–\s*untrennbar/gi, '').trim()
    : '';

  // Remove parenthetical hints before scanning for grammatical subject
  const clauseNoParens = activeClause.replace(/\([^)]*\)/g, ' ').replace(/\s{2,}/g, ' ').trim();

  // Use German V2 syntax to isolate the exact syntactic slot where the subject sits:
  // - If clause has a blank `___`:
  //   * If pre-blank starts with a preposition/time/interrogative Vorfeld (e.g. "Bis Ende des Monats ___ die Firma ..."),
  //     the subject is strictly AFTER the first blank (postBlank, skipping optional reflexive "sich").
  //   * Otherwise, the subject is strictly BEFORE the first blank (preBlank).
  const firstBlankIdx = clauseNoParens.search(/_{3,}/);
  let subjectSearchZone = clauseNoParens;
  if (firstBlankIdx >= 0) {
    const preBlank = clauseNoParens.slice(0, firstBlankIdx).trim();
    const postBlank = clauseNoParens
      .slice(firstBlankIdx)
      .replace(/^_{3,}\s*/, '')
      .replace(/^(?:sich|mich|dich|uns|euch)\s+/i, '')
      .trim();

    const subPrefixMatch = preBlank.match(
      /^(?:weil|dass|obwohl|wenn|bevor|nachdem|sobald|damit|während|ob)\s+(.+)$/i
    );
    if (subPrefixMatch) {
      subjectSearchZone = subPrefixMatch[1].trim();
    } else if (!preBlank || LEADING_NON_SUBJECT_VORFELD_REGEX.test(preBlank)) {
      subjectSearchZone = postBlank || clauseNoParens;
    } else {
      subjectSearchZone = preBlank;
    }
  } else {
    // Full sentence without blanks: strip leading non-subject Vorfeld if present
    subjectSearchZone = clauseNoParens
      .replace(
        /^(?:Bis\s+(?:zum\s+(?:Ende\s+der\s+Woche|Beginn\s+der\s+Sitzung|[A-ZÄÖÜ][a-zäöüß-]+)|Ende\s+des\s+\w+|morgen\s+\w+|heute\s+\w+|nächste[nr]?\s+\w+|\S+(?:\s+Uhr)?)|In\s+(?:Zukunft|(?:ein(?:er|em)?|zwei|drei|vier|fünf|\d+)\s+\w+)|Am\s+\w+|Im\s+(?:nächsten\s+|kommenden\s+)?\w+|Nach\s+(?:dem|der)\s+\w+|Vor\s+(?:dem|der)\s+\w+|Morgen(?:\s+früh)?|Heute(?:\s+Abend)?|Gestern|Nächste\s+Woche|Nächsten\s+Monat|Nächstes\s+Jahr)\s+(?:werde|wirst|wird|werden|werdet|habe|hast|hat|haben|habt|bin|bist|ist|sind|seid|[a-zäöüß]+)\s+(?:sich\s+)?/i,
        ''
      )
      .trim();
  }

  let subjectLabel = '';
  let personLabel = '';

  const firstSolWord = cleanSol.split(/\s+/)[0]?.toLowerCase() ?? '';
  const isPluralSol =
    /^(?:werden|haben|sind|waren|müssen|können|dürfen|wollen|sollen|möchten|würden|hätten|wären)$/.test(
      firstSolWord
    );
  const isIhrSol =
    /^(?:werdet|habt|seid|wart|müsst|könnt|dürft|wollt|sollt|mögt|würdet|hättet|wäret)$/.test(
      firstSolWord
    );

  if (/\bsie\s*\(höflichkeitsform\)|\bsie\s*\(höflich\)|bitte\s+.*\bsie\b/i.test(activeClause)) {
    subjectLabel = '„Sie“ (Höflichkeitsform)';
    personLabel = 'Höflichkeitsform';
  } else if (
    /\bSie\b/.test(subjectSearchZone) &&
    isPluralSol &&
    !/\b(?:wir|alle|viele|die\s+[A-ZÄÖÜ])\b/i.test(subjectSearchZone)
  ) {
    subjectLabel = '„Sie“ (Höflichkeitsform)';
    personLabel = 'Höflichkeitsform';
  } else if (/^(?:ich)\b/i.test(subjectSearchZone) || (/\bich\b/i.test(activeClause) && /^(?:werde|habe|bin|war|kann|muss|darf|will|soll|möchte|würde|hätte|wäre|.*e)$/.test(firstSolWord))) {
    subjectLabel = '„ich“';
    personLabel = '1. Pers. Sg.';
  } else if (/^(?:du)\b/i.test(subjectSearchZone) || (/\bdu\b/i.test(activeClause) && /^(?:wirst|hast|bist|warst|kannst|musst|darfst|willst|sollst|möchtest|würdest|hättest|wärest|.*st)$/.test(firstSolWord))) {
    subjectLabel = '„du“';
    personLabel = '2. Pers. Sg.';
  } else if (/^(?:wir)\b/i.test(subjectSearchZone) || (/\bwir\b/i.test(activeClause) && isPluralSol)) {
    subjectLabel = '„wir“';
    personLabel = '1. Pers. Pl.';
  } else if (
    /^(?:ihr)\b/i.test(subjectSearchZone) &&
    !/^ihr\s+(?:[a-zäöüß]+\s+)?[A-ZÄÖÜ]/i.test(subjectSearchZone) &&
    (isIhrSol || /t$/.test(firstSolWord))
  ) {
    subjectLabel = '„ihr“';
    personLabel = '2. Pers. Pl.';
  } else {
    // STRICT CASE-SENSITIVE nominal subject matchers (NO `/i` flag on noun capture!)
    // Priority 1: Leading personal/indefinite pronoun at start of subjectSearchZone
    const leadingPronoun = subjectSearchZone.match(/^(Er|er|Sie|sie|Es|es|Man|man|Niemand|niemand|Jemand|jemand)\b/);
    // Priority 2: "Herr/Frau Nachname"
    const titleNameMatch = subjectSearchZone.match(/\b((?:Herr|Frau)\s+[A-ZÄÖÜ][a-zäöüß-]+)\b/);
    // Priority 3: Determiner + optional lowercase adjective (NOT determiner/pronoun/preposition) + STRICT Uppercase Noun
    const detNounMatch = subjectSearchZone.match(
      /\b((?:[Dd]er|[Dd]ie|[Dd]as|[Ee]in|[Ee]ine|[Mm]ein|[Mm]eine|[Dd]ein|[Dd]eine|[Ss]ein|[Ss]eine|[Uu]nser|[Uu]nsere|[Aa]lle|[Vv]iele|[Ee]inige|[Bb]eide|[Mm]ehrere|[Dd]iese|[Dd]ieser|[Dd]ieses|[Jj]eder|[Jj]ede)\s+(?:(?!(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|alle|viele|einige|sich|wohl|sicher|bestimmt|noch|schon|nicht|hier|dort|bis|in|am|im|mit|für|von|zu)\b)[a-zäöüß-]{3,}\s+)?[A-ZÄÖÜ][a-zäöüß-]+)\b/
    );
    // Priority 4: Standalone indefinite pronoun or capitalized proper name
    const singleSubjMatch = subjectSearchZone.match(/\b([Nn]iemand|[Jj]emand|[A-ZÄÖÜ][a-zäöüß-]{2,})\b/);

    let chosen = '';
    if (leadingPronoun) {
      chosen = leadingPronoun[1].toLowerCase();
    } else if (
      titleNameMatch &&
      (!detNounMatch || (titleNameMatch.index ?? 999) <= (detNounMatch.index ?? 999)) &&
      isCleanGermanSubjectPhrase(titleNameMatch[1])
    ) {
      chosen = titleNameMatch[1];
    } else if (detNounMatch && isCleanGermanSubjectPhrase(detNounMatch[1])) {
      chosen = detNounMatch[1];
    } else if (titleNameMatch && isCleanGermanSubjectPhrase(titleNameMatch[1])) {
      chosen = titleNameMatch[1];
    } else if (singleSubjMatch && isCleanGermanSubjectPhrase(singleSubjMatch[1])) {
      chosen =
        /^(?:niemand|jemand)$/i.test(singleSubjMatch[1])
          ? singleSubjMatch[1].toLowerCase()
          : singleSubjMatch[1];
    }

    if (chosen) {
      subjectLabel = `„${chosen}“`;
    }

    if (isPluralSol || (/en$/.test(firstSolWord) && !/\bich\b/i.test(subjectLabel))) {
      personLabel = '3. Pers. Pl.';
    } else if (subjectLabel) {
      personLabel = '3. Pers. Sg.';
    }
  }

  const subMatch = cleanPrompt.match(/\b(weil|dass|obwohl|wenn|bevor|nachdem|sobald|damit|während|ob)\b/i);
  const subordinator = subMatch ? subMatch[1].toLowerCase() : null;

  const futur2Marker = extractFutur2TimeMarker(cleanPrompt);
  const signalMatch = cleanPrompt.match(
    /\b(wohl|sicher|bestimmt|wahrscheinlich|vermutlich|kaum|gerade|morgen früh|morgen|nächsten Monat|nächste Woche|im Herbst|im Sommer|im nächsten Frühling|im kommenden Jahr|am Wochenende|am Montag|am Dienstag|am Donnerstag|am Freitag|in diesem Jahr|in Zukunft|gestern|früher|jeden Morgen)\b/i
  );
  const timeOrSignal = futur2Marker || (signalMatch ? signalMatch[1] : null);

  // Pick a distinct sentence-specific anchor word (verb or noun) so no two explanations collide
  const cleanWords = activeClause
    .replace(/_{3,}/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^A-Za-zÄÖÜäöüß0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(
      (w) =>
        w.length >= 4 &&
        !/^(?:Plan|Zukunft|Vermutung|Versprechen|Nebensatz|Perfekt|Präteritum|Präsens|Modalverb|Ersatzinfinitiv|werden|wird|werde|wirst|werdet|haben|sein|nicht|eine|einen|einem|einer|diese|dieser|dieses|heute|morgen|wohl|sicher|bestimmt|wahrscheinlich)$/i.test(
          w
        )
    );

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
  contextPrompt: string,
  verbHint?: string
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

    if (isFutur2) {
      const f2 = analyzeFutur2Details(contextPrompt, infPart, verbHint);
      const usageDe = f2.isCompletedFuture
        ? `Futur II · abgeschlossene Zukunft (Zeitmarker „${f2.timeMarker}“)`
        : `Futur II · Vermutung über die Vergangenheit${f2.vermutungSignal ? ` (Signalwort „${f2.vermutungSignal}“)` : ''}`;
      const usageAr = f2.isCompletedFuture
        ? `مستقبل منجز قبل الوقت (${f2.timeMarker})`
        : 'تخمين على الماضي (Futur II Vermutung)';
      return {
        reasonDe: `Falsch war „${wFirst}“ (passt nicht zu ${subjectLabel}${personLabel ? `, ${personLabel}` : ''}). Richtig ist „${rFirst} … ${infPart}“ (${usageDe}; ${f2.habenSeinNoteDe}).`,
        helpAr: `خطأ فالتصريف: «${wFirst}» ماكتناسبش ${subjectLabelAr} ← الصحيح «${rFirst} … ${infPart}» (${usageAr} · ${f2.habenSeinNoteAr}).`,
      };
    }

    const isVersprechen = /^Versprechen:/i.test(contextPrompt);
    const isVermutung =
      !isVersprechen &&
      (/^Vermutung:/i.test(contextPrompt) ||
        /\b(?:wohl|bestimmt|wahrscheinlich|vermutlich|kaum)\b/i.test(contextPrompt) ||
        (/[–—]/.test(contextPrompt) && /\bgerade\b/i.test(contextPrompt)));
    const tenseLabel = isVersprechen
      ? 'Futur I · Versprechen'
      : isVermutung
        ? 'Futur I · Vermutung'
        : 'Futur I · Zukunft/Plan';
    const tenseAr = isVersprechen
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
        reasonDe: `Falsches Hilfsverb „${wFirst}“ im Perfekt. Bei „${r}“ ist „${rFirst}“ korrekt (Orts-/Zustandswechsel mit „sein“, sonst „haben“).`,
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
 * Strictly forbids generic boilerplate, truncated fragments, and false causal assertions!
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
      analysisPrompt,
      verbOrFocus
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

    // For Futur II Satzbau, always include clean (a)/(b) distinction + haben/sein note!
    if (topicId === 'futur-2') {
      const f2End = analysisSol.includes('...') ? analysisSol.split(/\s*\.\.\.\s*/)[1] ?? sol : sol;
      const f2 = analyzeFutur2Details(analysisPrompt, f2End, verbOrFocus);
      const modeDe = f2.isCompletedFuture
        ? `Futur II · abgeschlossene Zukunft (Zeitmarker „${f2.timeMarker}“)`
        : `Futur II · Vermutung über die Vergangenheit${f2.vermutungSignal ? ` (Signalwort „${f2.vermutungSignal}“)` : ''}`;
      const modeAr = f2.isCompletedFuture
        ? `مستقبل منجز (${f2.timeMarker})`
        : 'تخمين على الماضي (Futur II)';
      const startsWithNonSubject = /^(?:Bis|In|Morgen|Heute|Gestern|Am|Im|Nach|Vor)\b/i.test(firstWord);
      const orderDe = startsWithNonSubject
        ? `Inversion nach „${firstWord} …“: konjugiertes „werden“ auf Pos. 2 vor ${subjectLabel}, „${f2.participle} ${f2.auxInf}“ am Satzende`
        : `Hauptsatz mit ${subjectLabel} auf Pos. 1, konjugiertem „werden“ auf Pos. 2 und „${f2.participle} ${f2.auxInf}“ am Satzende`;
      return {
        explanation: `${modeDe}: ${orderDe}; ${f2.habenSeinNoteDe}.`,
        explanationAr: `${modeAr}: الفعل المصرف فالموقع 2 مع ${subjectLabelAr} و«${f2.participle} ${f2.auxInf}» فالأخير (${f2.habenSeinNoteAr}).`,
      };
    }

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
        explanation: `Inversion nach Satzanfang „${firstWord} …“: Das konjugierte Verb steht fest auf Position 2 vor ${subjectLabel}, Satzklammer endet mit „${lastWord}“.`,
        explanationAr: `بدينا الجملة بـ «${firstWord}» ← الفعل كيبقى فالموقع 2 والفاعل كيجي موراه (Inversion).`,
      };
    }
    return {
      explanation: `Aussagesatz mit Subjekt ${subjectLabel} (Pos. 1), konjugiertem Verb auf Pos. 2 und Satzklammer/Abschluss „${lastWord}“ am Ende.`,
      explanationAr: `جملة خبرية عادية: الفاعل ${subjectLabelAr} فالموقع 1، الفعل المصرف فالموقع 2، ونهاية الجملة بـ «${lastWord}».`,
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
        explanation: `Futur I · Versprechen: Zu ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} passt die Personalform „${auxPart}“ auf Pos. 2 + Infinitiv „${infPart}“ am Ende${timeOrSignal ? ` (${timeOrSignal})` : ''}.`,
        explanationAr: `وعد للمستقبل مع ${subjectLabelAr} ← «${auxPart}» + المصدر «${infPart}» فآخر الجملة.`,
      };
    }
    if (isVermutung) {
      const sig = timeOrSignal ? `Das Signalwort „${timeOrSignal}“ zeigt` : 'Der Kontext zeigt';
      return {
        explanation: `Futur I · Vermutung über die Gegenwart: ${sig} eine Annahme; zu ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} passt „${auxPart}“ (Pos. 2) + Infinitiv „${infPart}“ am Satzende.`,
        explanationAr: `تخمين فالحاضر (Futur I Vermutung) مع ${subjectLabelAr} ← «${auxPart}» فالموقع 2 + «${infPart}» فالأخير.`,
      };
    }
    return {
      explanation: `Futur I · Zukunft/Plan${timeOrSignal ? ` (${timeOrSignal})` : ''}: Zu ${subjectLabel}${personLabel ? ` (${personLabel})` : ''} passt „${auxPart}“ (Pos. 2) + Infinitiv „${infPart}“ am Satzende.`,
      explanationAr: `خطة للمستقبل مع ${subjectLabelAr} ← «${auxPart}» فالموقع 2 + المصدر «${infPart}» فالأخير.`,
    };
  }

  // 4. FUTUR II: Always cleanly separate (a) abgeschlossene Zukunft mit Zeitmarker (bis/in)
  // vs. (b) Vermutung über die Vergangenheit + explicit short note on haben vs. sein!
  if (topicId === 'futur-2') {
    const [auxPart, endPart] = sol.includes('...') ? sol.split(/\s*\.\.\.\s*/) : [sol, ''];
    const f2 = analyzeFutur2Details(analysisPrompt, endPart || sol, verbOrFocus);
    const subjWithPerson = `${subjectLabel}${personLabel ? ` (${personLabel})` : ''}`;

    if (f2.isCompletedFuture) {
      return {
        explanation: `Futur II · abgeschlossene Zukunft (Zeitmarker „${f2.timeMarker}“ zeigt den Abschluss in der Zukunft): Bei ${subjWithPerson} steht „${auxPart}“ (Pos. 2) + „${endPart}“ – ${f2.habenSeinNoteDe}.`,
        explanationAr: `مستقبل منجز قبل الوقت («${f2.timeMarker}») مع ${subjectLabelAr} ← «${auxPart} … ${endPart}» (${f2.habenSeinNoteAr}).`,
      };
    }
    return {
      explanation: `Futur II · Vermutung über die Vergangenheit${f2.vermutungSignal ? ` (Signalwort „${f2.vermutungSignal}“)` : ''}: Bei ${subjWithPerson} steht „${auxPart}“ (Pos. 2) + „${endPart}“ – ${f2.habenSeinNoteDe}.`,
      explanationAr: `تخمين على الماضي (Futur II Vermutung) مع ${subjectLabelAr} ← «${auxPart} … ${endPart}» (${f2.habenSeinNoteAr}).`,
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
      explanation: `Nebensatz mit „${subordinator}“ (${subjectLabel}): Das konjugierte Verb steht am Satzende → korrekte Form „${sol}“ („${verbOrFocus}“).`,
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
