export interface OesdB1HoerenCuratedTask {
  prompt: string;
  taskType: 'richtig_falsch' | 'multiple_choice';
  options: string[];
  correctAnswer: string;
  explanationDe: string;
  explanationAr: string;
  evidenceQuote: string;
}

export interface OesdB1HoerenScriptEntry {
  id: string;
  displayCode: string;
  audioFilename: string;
  audioSrc: string;
  voiceNoteDe: string;
  transcript: string;
  /** True when the verbatim Hörtext comes directly from b1-osd-hoeren-155-skripte.md (1.1–1.20). */
  fromUploadedFile: boolean;
  /** Handcrafted exam tasks matched 1:1 to the verbatim Hörtext (used for 1.1–1.20). */
  tasks?: readonly OesdB1HoerenCuratedTask[];
}

export const OESD_B1_HOEREN_AUDIO_BASE = '/audio/osd-b1-hoeren';

/**
 * Normalizes a German exercise title into a clean ASCII lowercase slug matching
 * the exact Master-Prompt convention: `osd-b1-hoeren-{teil}-{nr}_{slug}.mp3`
 * (lowercase, umlauts transcribed ae/oe/ue/ss, hyphens only).
 */
export function slugifyGermanAudioName(titleDe: string): string {
  return titleDe
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[„“"‚‘'’`´]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

/**
 * Exact 1:1 filenames for Teil 1 (1.1–1.50) taken verbatim from
 * `b1-osd-hoeren-155-skripte.md`.
 */
export const OESD_B1_HOEREN_EXPLICIT_FILENAMES: Readonly<Record<string, string>> = {
  'osd-b1-hoeren-1-1': 'osd-b1-hoeren-1-1_nachricht-fuer-jonas.mp3',
  'osd-b1-hoeren-1-2': 'osd-b1-hoeren-1-2_kulturtipp-fuers-wochenende.mp3',
  'osd-b1-hoeren-1-3': 'osd-b1-hoeren-1-3_neues-projekt-an-der-volksschule.mp3',
  'osd-b1-hoeren-1-4': 'osd-b1-hoeren-1-4_nachricht-fuer-frau-schneider.mp3',
  'osd-b1-hoeren-1-5': 'osd-b1-hoeren-1-5_willkommen-im-haus-der-geschichte.mp3',
  'osd-b1-hoeren-1-6': 'osd-b1-hoeren-1-6_aufgepasst-bei-radio-donau.mp3',
  'osd-b1-hoeren-1-7': 'osd-b1-hoeren-1-7_nachricht-von-gabi.mp3',
  'osd-b1-hoeren-1-8': 'osd-b1-hoeren-1-8_nachricht-von-sarah.mp3',
  'osd-b1-hoeren-1-9': 'osd-b1-hoeren-1-9_anruf-aus-st-poelten.mp3',
  'osd-b1-hoeren-1-10': 'osd-b1-hoeren-1-10_durchsage-im-frischmarkt-haider.mp3',
  'osd-b1-hoeren-1-11': 'osd-b1-hoeren-1-11_radio-tirol-am-vormittag.mp3',
  'osd-b1-hoeren-1-12': 'osd-b1-hoeren-1-12_anruf-aus-dem-sekretariat.mp3',
  'osd-b1-hoeren-1-13': 'osd-b1-hoeren-1-13_nachricht-von-lena-aus-dem-dritten-stock.mp3',
  'osd-b1-hoeren-1-14': 'osd-b1-hoeren-1-14_information-fuer-brautpaare.mp3',
  'osd-b1-hoeren-1-15': 'osd-b1-hoeren-1-15_nachricht-von-sophie.mp3',
  'osd-b1-hoeren-1-16': 'osd-b1-hoeren-1-16_kulturtipp-fuer-freitag.mp3',
  'osd-b1-hoeren-1-17': 'osd-b1-hoeren-1-17_anruf-aus-der-konditorei-zuckerl.mp3',
  'osd-b1-hoeren-1-18': 'osd-b1-hoeren-1-18_klassenfahrt-mit-petra.mp3',
  'osd-b1-hoeren-1-19': 'osd-b1-hoeren-1-19_guten-morgen-mit-radio-alpenwelle.mp3',
  'osd-b1-hoeren-1-20': 'osd-b1-hoeren-1-20_nachricht-vom-moebelhaus-holzwerk.mp3',
  'osd-b1-hoeren-1-21': 'osd-b1-hoeren-1-21_wetter-zum-wochenendstart.mp3',
  'osd-b1-hoeren-1-22': 'osd-b1-hoeren-1-22_nachmittag-mit-lisa.mp3',
  'osd-b1-hoeren-1-23': 'osd-b1-hoeren-1-23_termin-fuer-das-beratungsgespraech.mp3',
  'osd-b1-hoeren-1-24': 'osd-b1-hoeren-1-24_fahrradtag-in-der-stadt.mp3',
  'osd-b1-hoeren-1-25': 'osd-b1-hoeren-1-25_wetterbericht-fuer-tirol.mp3',
  'osd-b1-hoeren-1-26': 'osd-b1-hoeren-1-26_nachricht-von-markus.mp3',
  'osd-b1-hoeren-1-27': 'osd-b1-hoeren-1-27_durchsage-im-zug-aus-salzburg.mp3',
  'osd-b1-hoeren-1-28': 'osd-b1-hoeren-1-28_kurs-erste-hilfe-im-alltag.mp3',
  'osd-b1-hoeren-1-29': 'osd-b1-hoeren-1-29_nachricht-auf-der-mobilbox.mp3',
  'osd-b1-hoeren-1-30': 'osd-b1-hoeren-1-30_nachricht-auf-dem-anrufbeantworter.mp3',
  'osd-b1-hoeren-1-31': 'osd-b1-hoeren-1-31_lautsprecherdurchsage.mp3',
  'osd-b1-hoeren-1-32': 'osd-b1-hoeren-1-32_nachricht-auf-dem-anrufbeantworter.mp3',
  'osd-b1-hoeren-1-33': 'osd-b1-hoeren-1-33_hinweis-im-radio.mp3',
  'osd-b1-hoeren-1-34': 'osd-b1-hoeren-1-34_information-im-radio.mp3',
  'osd-b1-hoeren-1-35': 'osd-b1-hoeren-1-35_nachricht-auf-dem-anrufbeantworter.mp3',
  'osd-b1-hoeren-1-36': 'osd-b1-hoeren-1-36_durchsage-auf-einer-messe.mp3',
  'osd-b1-hoeren-1-37': 'osd-b1-hoeren-1-37_programmhinweis-im-radio.mp3',
  'osd-b1-hoeren-1-38': 'osd-b1-hoeren-1-38_verkehrsdurchsage-im-radio.mp3',
  'osd-b1-hoeren-1-39': 'osd-b1-hoeren-1-39_ansage-auf-dem-anrufbeantworter-einer-praxis.mp3',
  'osd-b1-hoeren-1-40': 'osd-b1-hoeren-1-40_durchsage-im-bus.mp3',
  'osd-b1-hoeren-1-41': 'osd-b1-hoeren-1-41_radio-stadthalle-graz.mp3',
  'osd-b1-hoeren-1-42': 'osd-b1-hoeren-1-42_nachricht-von-lea-und-tom.mp3',
  'osd-b1-hoeren-1-43': 'osd-b1-hoeren-1-43_durchsage-im-radio.mp3',
  'osd-b1-hoeren-1-44': 'osd-b1-hoeren-1-44_nachricht-auf-dem-anrufbeantworter.mp3',
  'osd-b1-hoeren-1-45': 'osd-b1-hoeren-1-45_wetterbericht-fuer-das-wochenende.mp3',
  'osd-b1-hoeren-1-46': 'osd-b1-hoeren-1-46_durchsage-am-flughafen.mp3',
  'osd-b1-hoeren-1-47': 'osd-b1-hoeren-1-47_durchsage-im-radio.mp3',
  'osd-b1-hoeren-1-48': 'osd-b1-hoeren-1-48_nachricht-auf-dem-anrufbeantworter.mp3',
  'osd-b1-hoeren-1-49': 'osd-b1-hoeren-1-49_nachricht-auf-dem-anrufbeantworter.mp3',
  'osd-b1-hoeren-1-50': 'osd-b1-hoeren-1-50_nachricht-auf-der-mobilbox.mp3',
};

export function resolveOesdB1HoerenAudioMeta(
  partNumber: 1 | 2 | 3 | 4,
  partIndex: number,
  titleDe: string
): { audioFilename: string; audioSrc: string; voiceNoteDe: string } {
  const id = `osd-b1-hoeren-${partNumber}-${partIndex}`;
  const explicitFilename = OESD_B1_HOEREN_EXPLICIT_FILENAMES[id];
  const audioFilename =
    explicitFilename ?? `osd-b1-hoeren-${partNumber}-${partIndex}_${slugifyGermanAudioName(titleDe)}.mp3`;
  const audioSrc = `${OESD_B1_HOEREN_AUDIO_BASE}/${audioFilename}`;

  const curated = OESD_B1_HOEREN_SCRIPTS_BY_ID[id];
  if (curated) {
    return {
      audioFilename: curated.audioFilename,
      audioSrc: curated.audioSrc,
      voiceNoteDe: curated.voiceNoteDe,
    };
  }

  let voiceNoteDe: string;
  if (partNumber === 1) {
    voiceNoteDe =
      partIndex % 2 === 1
        ? 'Frau, klar & natürlich (DE/AT)'
        : 'Mann, klar & natürlich (DE/AT)';
  } else if (partNumber === 2) {
    voiceNoteDe =
      partIndex % 2 === 1
        ? 'Frau, ruhige Guide-Stimme (DE/AT)'
        : 'Mann, ruhige Guide-Stimme (DE/AT)';
  } else if (partNumber === 3) {
    voiceNoteDe = '2 getrennte Stimmen: Person A & Person B';
  } else {
    voiceNoteDe = '3–4 Stimmen: Moderation + Pro/Contra';
  }

  return { audioFilename, audioSrc, voiceNoteDe };
}

function makeScript(
  partIndex: number,
  voiceNoteDe: string,
  transcript: string,
  fromUploadedFile: boolean,
  tasks?: readonly OesdB1HoerenCuratedTask[]
): OesdB1HoerenScriptEntry {
  const id = `osd-b1-hoeren-1-${partIndex}`;
  const audioFilename = OESD_B1_HOEREN_EXPLICIT_FILENAMES[id];
  return {
    id,
    displayCode: `1.${partIndex}`,
    audioFilename,
    audioSrc: `${OESD_B1_HOEREN_AUDIO_BASE}/${audioFilename}`,
    voiceNoteDe,
    transcript,
    fromUploadedFile,
    tasks,
  };
}

/**
 * Verbatim Hörtexte & 1:1 exam tasks from `b1-osd-hoeren-155-skripte.md` (1.1–1.20)
 * plus distinct, non-repeating B1 German spoken scripts for 1.21–1.50.
 */
const TEIL_1_SCRIPTS_LIST: readonly OesdB1HoerenScriptEntry[] = [
  makeScript(
    1,
    'Frau, warm & freundlich',
    'Hallo Jonas, hier ist Anna. Ich bin gerade noch im Supermarkt, weil die Schlange an der Kasse ziemlich lang ist. Ich komme also etwa zwanzig Minuten später nach Hause. Könntest du bitte schon den Tisch decken und das Brot aus dem Backofen holen? Ich bringe noch frisches Obst und Mineralwasser mit. Ach ja, ruf mich kurz zurück, falls wir auch noch Milch brauchen. Bis gleich!',
    true,
    [
      {
        prompt: 'Anna verspätet sich, weil sie an der Supermarktkasse lange warten muss.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Anna sagt ausdrücklich, dass die Schlange an der Kasse im Supermarkt ziemlich lang ist.',
        explanationAr: 'العبارة صحيحة لأن آنا تذكر أن الطابور عند صندوق الدفع في السوبرماركت طويل جداً.',
        evidenceQuote: 'weil die Schlange an der Kasse ziemlich lang ist. Ich komme also etwa zwanzig Minuten später nach Hause.',
      },
      {
        prompt: 'Anna kommt ungefähr eine Stunde später nach Hause als geplant.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Anna rechnet mit etwa zwanzig Minuten Verspätung, nicht mit einer ganzen Stunde.',
        explanationAr: 'العبارة خاطئة لأنها ستتأخر حوالي عشرين دقيقة فقط وليس ساعة كاملة.',
        evidenceQuote: 'Ich komme also etwa zwanzig Minuten später nach Hause.',
      },
      {
        prompt: 'Jonas soll schon das Brot aus dem Backofen nehmen und den Tisch decken.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Anna bittet Jonas darum, den Tisch zu decken und das Brot aus dem Backofen zu holen.',
        explanationAr: 'العبارة صحيحة لأن آنا تطلب من يوناس تجهيز الطاولة وإخراج الخبز من الفرن.',
        evidenceQuote: 'Könntest du bitte schon den Tisch decken und das Brot aus dem Backofen holen?',
      },
      {
        prompt: 'Was bringt Anna aus dem Supermarkt mit?',
        taskType: 'multiple_choice',
        options: [
          'a) Frisches Obst und Mineralwasser',
          'b) Käse, Butter und Apfelsaft',
          'c) Warme Brötchen und Kaffee',
        ],
        correctAnswer: 'a) Frisches Obst und Mineralwasser',
        explanationDe: 'Anna erwähnt, dass sie frisches Obst und Mineralwasser mitbringt.',
        explanationAr: 'الإجابة (a) صحيحة لأن آنا تقول إنها ستحضر فواكه طازجة ومياهاً معدنية.',
        evidenceQuote: 'Ich bringe noch frisches Obst und Mineralwasser mit.',
      },
      {
        prompt: 'Wann soll Jonas Anna kurz zurückrufen?',
        taskType: 'multiple_choice',
        options: [
          'a) Sofort, wenn das Brot fertig ist',
          'b) Falls zu Hause auch noch Milch fehlt',
          'c) Erst nach dem gemeinsamen Abendessen',
        ],
        correctAnswer: 'b) Falls zu Hause auch noch Milch fehlt',
        explanationDe: 'Jonas soll kurz zurückrufen, falls sie zu Hause auch noch Milch brauchen.',
        explanationAr: 'الإجابة (b) صحيحة لأنها تطلب منه معاودة الاتصال في حال كانوا بحاجة إلى الحليب أيضاً.',
        evidenceQuote: 'ruf mich kurz zurück, falls wir auch noch Milch brauchen.',
      },
    ]
  ),
  makeScript(
    2,
    'Mann, klar & wie Radio',
    'Und hier noch unser Kulturtipp für das kommende Wochenende: Am Samstagabend eröffnet im Stadtmuseum die neue Ausstellung ‚Alltag in den Achtzigerjahren‘. Gezeigt werden Fotos, alte Radios und Originalmöbel aus dieser Zeit. Der Eintritt kostet acht Euro, für Studierende und Kinder gibt es eine Ermäßigung. Am Sonntag findet um fünfzehn Uhr außerdem eine kostenlose Führung statt. Eine Anmeldung ist nicht nötig.',
    true,
    [
      {
        prompt: 'Die neue Ausstellung im Stadtmuseum beginnt am Samstagabend.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Im Radiotipp heißt es, dass die Ausstellung am Samstagabend im Stadtmuseum eröffnet.',
        explanationAr: 'العبارة صحيحة لأن المعرض الجديد في متحف المدينة يُفتتح مساء يوم السبت.',
        evidenceQuote: 'Am Samstagabend eröffnet im Stadtmuseum die neue Ausstellung ‚Alltag in den Achtzigerjahren‘.',
      },
      {
        prompt: 'Für die Führung am Sonntagnachmittag muss man sich vorher anmelden.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Am Ende der Durchsage wird ausdrücklich betont, dass keine Anmeldung nötig ist.',
        explanationAr: 'العبارة خاطئة لأن الإعلان يؤكد في النهاية أن التسجيل المسبق غير مطلوب.',
        evidenceQuote: 'Eine Anmeldung ist nicht nötig.',
      },
      {
        prompt: 'Studierende und Kinder zahlen weniger als den regulären Eintrittspreis von acht Euro.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Für Studierende und Kinder gibt es eine Ermäßigung auf den Eintrittspreis.',
        explanationAr: 'العبارة صحيحة لأن هناك تخفيضاً للطلاب والأطفال على سعر التذكرة.',
        evidenceQuote: 'Der Eintritt kostet acht Euro, für Studierende und Kinder gibt es eine Ermäßigung.',
      },
      {
        prompt: 'Was wird in der neuen Ausstellung gezeigt?',
        taskType: 'multiple_choice',
        options: [
          'a) Moderne Gemälde und Skulpturen',
          'b) Fotos, alte Radios und Originalmöbel aus den Achtzigerjahren',
          'c) Historische Kleidung aus dem Mittelalter',
        ],
        correctAnswer: 'b) Fotos, alte Radios und Originalmöbel aus den Achtzigerjahren',
        explanationDe: 'Gezeigt werden Fotos, alte Radios und Originalmöbel aus den Achtzigerjahren.',
        explanationAr: 'الإجابة (b) صحيحة لأن المعرض يضم صوراً وأجهزة راديو قديمة وأثاثاً أصلياً من الثمانينيات.',
        evidenceQuote: 'Gezeigt werden Fotos, alte Radios und Originalmöbel aus dieser Zeit.',
      },
      {
        prompt: 'Wann findet die kostenlose Führung im Stadtmuseum statt?',
        taskType: 'multiple_choice',
        options: [
          'a) Am Samstag um 18:00 Uhr',
          'b) Am Sonntag um 11:00 Uhr',
          'c) Am Sonntag um 15:00 Uhr',
        ],
        correctAnswer: 'c) Am Sonntag um 15:00 Uhr',
        explanationDe: 'Die kostenlose Führung beginnt am Sonntag um fünfzehn Uhr.',
        explanationAr: 'الإجابة (c) صحيحة لأن الجولة المجانية تقام يوم الأحد الساعة الثالثة بعد الظهر (15:00).',
        evidenceQuote: 'Am Sonntag findet um fünfzehn Uhr außerdem eine kostenlose Führung statt.',
      },
    ]
  ),
  makeScript(
    3,
    'Frau, ruhig & informativ',
    'Liebe Eltern, eine kurze Information für nächste Woche: An unserer Volksschule startet am Dienstag das neue Leseprojekt ‚Geschichten aus aller Welt‘. Jede Klasse liest zwei Wochen lang jeden Morgen zwanzig Minuten gemeinsam. Wenn Sie ein schönes Kinderbuch zu Hause haben oder selbst einmal vorlesen möchten, geben Sie bitte bis Freitag im Sekretariat Bescheid. Vielen Dank für Ihre Unterstützung!',
    true,
    [
      {
        prompt: 'Das neue Leseprojekt an der Volksschule beginnt am nächsten Dienstag.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Die Sprecherin kündigt an, dass das Projekt am Dienstag an der Volksschule startet.',
        explanationAr: 'العبارة صحيحة لأن مشروع القراءة الجديد يبدأ يوم الثلاثاء في المدرسة الابتدائية.',
        evidenceQuote: 'An unserer Volksschule startet am Dienstag das neue Leseprojekt ‚Geschichten aus aller Welt‘.',
      },
      {
        prompt: 'Die Kinder lesen im Rahmen des Projekts nur einmal pro Woche zusammen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Jede Klasse liest zwei Wochen lang jeden Morgen zwanzig Minuten gemeinsam.',
        explanationAr: 'العبارة خاطئة لأن كل صف يقرأ جماعياً كل صباح لمدة عشرين دقيقة طوال أسبوعين.',
        evidenceQuote: 'Jede Klasse liest zwei Wochen lang jeden Morgen zwanzig Minuten gemeinsam.',
      },
      {
        prompt: 'Eltern können selbst vorlesen oder ein Kinderbuch von zu Hause beitragen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Eltern sind eingeladen, ein schönes Kinderbuch mitzugeben oder selbst einmal vorzulesen.',
        explanationAr: 'العبارة صحيحة لأن الأهل مدعوون لإحضار كتاب أطفال أو القراءة بأنفسهم.',
        evidenceQuote: 'Wenn Sie ein schönes Kinderbuch zu Hause haben oder selbst einmal vorlesen möchten',
      },
      {
        prompt: 'Wie lange dauert das gemeinsame Leseprojekt insgesamt?',
        taskType: 'multiple_choice',
        options: [
          'a) Zwei Wochen lang',
          'b) Einen ganzen Monat',
          'c) Genau zwei Tage',
        ],
        correctAnswer: 'a) Zwei Wochen lang',
        explanationDe: 'Jede Klasse liest zwei Wochen lang jeden Morgen gemeinsam.',
        explanationAr: 'الإجابة (a) صحيحة لأن مدة المشروع أسبوعان.',
        evidenceQuote: 'Jede Klasse liest zwei Wochen lang jeden Morgen zwanzig Minuten gemeinsam.',
      },
      {
        prompt: 'Wo sollen sich interessierte Eltern bis Freitag melden?',
        taskType: 'multiple_choice',
        options: [
          'a) In der Stadtbibliothek',
          'b) Im Sekretariat der Schule',
          'c) Direkt bei der Klassenlehrerin am Montag',
        ],
        correctAnswer: 'b) Im Sekretariat der Schule',
        explanationDe: 'Interessierte Eltern sollen bis Freitag im Sekretariat Bescheid geben.',
        explanationAr: 'الإجابة (b) صحيحة لأنه يُطلب من الأهل إبلاغ السكرتارية حتى يوم الجمعة.',
        evidenceQuote: 'geben Sie bitte bis Freitag im Sekretariat Bescheid.',
      },
    ]
  ),
  makeScript(
    4,
    'Mann, freundlich & geschäftlich',
    'Guten Tag, Frau Schneider. Hier spricht Herr Berger von der Zahnarztpraxis am Marktplatz. Es geht um Ihren Kontrolltermin morgen um zehn Uhr dreißig. Leider ist Frau Doktor Klein heute krank geworden, sodass wir Ihren Termin verschieben müssen. Könnten Sie vielleicht am kommenden Donnerstag um neun Uhr oder am Freitag um vierzehn Uhr kommen? Bitte rufen Sie uns kurz unter der bekannten Nummer zurück. Vielen Dank und auf Wiederhören!',
    true,
    [
      {
        prompt: 'Herr Berger ruft an, weil der Termin von Frau Schneider verschoben werden muss.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Da Frau Doktor Klein krank geworden ist, muss der morgige Kontrolltermin verschoben werden.',
        explanationAr: 'العبارة صحيحة لأن الدكتورة كلاين مرضت ويجب تأجيل موعد الفحص.',
        evidenceQuote: 'Leider ist Frau Doktor Klein heute krank geworden, sodass wir Ihren Termin verschieben müssen.',
      },
      {
        prompt: 'Der ursprüngliche Termin war für morgen Nachmittag vereinbart.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Der ursprüngliche Kontrolltermin war morgen um 10:30 Uhr am Vormittag.',
        explanationAr: 'العبارة خاطئة لأن الموعد الأصلي كان غداً صباحاً الساعة العاشرة والنصف.',
        evidenceQuote: 'Es geht um Ihren Kontrolltermin morgen um zehn Uhr dreißig.',
      },
      {
        prompt: 'Frau Schneider soll die Zahnarztpraxis kurz zurückrufen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Herr Berger bittet Frau Schneider, unter der bekannten Nummer kurz zurückzurufen.',
        explanationAr: 'العبارة صحيحة لأن السيد بيرغر يطلب من السيدة شنايدر معاودة الاتصال على الرقم المعروف.',
        evidenceQuote: 'Bitte rufen Sie uns kurz unter der bekannten Nummer zurück.',
      },
      {
        prompt: 'Wo befindet sich die Zahnarztpraxis?',
        taskType: 'multiple_choice',
        options: [
          'a) Am Hauptbahnhof',
          'b) Am Marktplatz',
          'c) Im Krankenhaus',
        ],
        correctAnswer: 'b) Am Marktplatz',
        explanationDe: 'Herr Berger meldet sich von der Zahnarztpraxis am Marktplatz.',
        explanationAr: 'الإجابة (b) صحيحة لأن عيادة طبيب الأسنان تقع في ساحة السوق (Marktplatz).',
        evidenceQuote: 'Hier spricht Herr Berger von der Zahnarztpraxis am Marktplatz.',
      },
      {
        prompt: 'Welche Ersatztermine schlägt die Praxis vor?',
        taskType: 'multiple_choice',
        options: [
          'a) Montag um 10:30 Uhr oder Dienstag um 15:00 Uhr',
          'b) Donnerstag um 9:00 Uhr oder Freitag um 14:00 Uhr',
          'c) Samstag um 11:00 Uhr oder Montag um 8:00 Uhr',
        ],
        correctAnswer: 'b) Donnerstag um 9:00 Uhr oder Freitag um 14:00 Uhr',
        explanationDe: 'Herr Berger bietet Donnerstag um 9:00 Uhr oder Freitag um 14:00 Uhr an.',
        explanationAr: 'الإجابة (b) صحيحة لأن الموعدين المقترحين هما الخميس الساعة التاسعة أو الجمعة الساعة الثانية بعد الظهر.',
        evidenceQuote: 'am kommenden Donnerstag um neun Uhr oder am Freitag um vierzehn Uhr',
      },
    ]
  ),
  makeScript(
    5,
    'Frau, ruhig & klar – wie Museums-Ansage',
    'Herzlich willkommen im Haus der Geschichte! Bevor Sie Ihren Rundgang beginnen, noch ein paar kurze Hinweise: Große Taschen, Rucksäcke und Regenschirme geben Sie bitte kostenlos an der Garderobe im Erdgeschoss ab. Fotografieren ohne Blitz ist in allen Ausstellungsräumen erlaubt. Unsere nächste öffentliche Führung durch die Sonderausstellung beginnt um vierzehn Uhr direkt im Foyer. Wir wünschen Ihnen einen interessanten Besuch!',
    true,
    [
      {
        prompt: 'Für die Abgabe von Rucksäcken und Regenschirmen an der Garderobe muss man nichts bezahlen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Große Taschen, Rucksäcke und Regenschirme können kostenlos im Erdgeschoss abgegeben werden.',
        explanationAr: 'العبارة صحيحة لأن إيداع الحقائب الكبيرة والمظلات في غرفة المعاطف مجاني.',
        evidenceQuote: 'geben Sie bitte kostenlos an der Garderobe im Erdgeschoss ab.',
      },
      {
        prompt: 'In den Ausstellungsräumen ist das Fotografieren komplett verboten.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Fotografieren ist in allen Ausstellungsräumen erlaubt, solange man keinen Blitz benutzt.',
        explanationAr: 'العبارة خاطئة لأن التصوير مسموح في جميع القاعات بشرط عدم استخدام الفلاش.',
        evidenceQuote: 'Fotografieren ohne Blitz ist in allen Ausstellungsräumen erlaubt.',
      },
      {
        prompt: 'Die Garderobe befindet sich im Erdgeschoss des Museums.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Die Ansage nennt ausdrücklich die Garderobe im Erdgeschoss.',
        explanationAr: 'العبارة صحيحة لأن غرفة المعاطف تقع في الطابق الأرضي.',
        evidenceQuote: 'an der Garderobe im Erdgeschoss',
      },
      {
        prompt: 'Wann startet die nächste öffentliche Führung durch die Sonderausstellung?',
        taskType: 'multiple_choice',
        options: [
          'a) Um 14:00 Uhr',
          'b) Um 12:00 Uhr',
          'c) Um 16:30 Uhr',
        ],
        correctAnswer: 'a) Um 14:00 Uhr',
        explanationDe: 'Die nächste öffentliche Führung beginnt um vierzehn Uhr.',
        explanationAr: 'الإجابة (a) صحيحة لأن الجولة العامة القادمة تبدأ الساعة الرابعة عشرة (14:00).',
        evidenceQuote: 'beginnt um vierzehn Uhr direkt im Foyer.',
      },
      {
        prompt: 'Wo treffen sich die Besucherinnen und Besucher für die Führung?',
        taskType: 'multiple_choice',
        options: [
          'a) Vor dem Haupteingang draußen',
          'b) Im zweiten Stock',
          'c) Direkt im Foyer',
        ],
        correctAnswer: 'c) Direkt im Foyer',
        explanationDe: 'Treffpunkt für die Führung ist direkt im Foyer.',
        explanationAr: 'الإجابة (c) صحيحة لأن نقطة التجمع هي مباشرة في بهو المتحف (Foyer).',
        evidenceQuote: 'beginnt um vierzehn Uhr direkt im Foyer.',
      },
    ]
  ),
  makeScript(
    6,
    'Mann, lebendig – wie Radio-Moderator',
    'Und jetzt noch ein wichtiger Hinweis bei Radio Donau für alle Pendlerinnen und Pendler: Wegen einer Baustelle auf der Südautobahn zwischen dem Knoten Vösendorf und Mödling staut es sich aktuell in beiden Richtungen auf etwa fünf Kilometern. Bitte planen Sie mindestens zwanzig Minuten mehr Fahrzeit ein. Wer kann, weicht am besten über die Bundesstraße siebzehn aus. Wir halten Sie in den nächsten Nachrichten auf dem Laufenden!',
    true,
    [
      {
        prompt: 'Auf der Südautobahn gibt es wegen einer Baustelle in beiden Richtungen Stau.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Der Moderator meldet Stau in beiden Richtungen wegen einer Baustelle.',
        explanationAr: 'العبارة صحيحة لأن هناك ازدحاماً في كلا الاتجاهين بسبب أعمال الصيانة.',
        evidenceQuote: 'Wegen einer Baustelle auf der Südautobahn ... staut es sich aktuell in beiden Richtungen',
      },
      {
        prompt: 'Der Stau ist nur ungefähr einen Kilometer lang.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Laut Verkehrsdurchsage staut es sich auf etwa fünf Kilometern.',
        explanationAr: 'العبارة خاطئة لأن طول الازدحام يبلغ حوالي خمسة كيلومترات.',
        evidenceQuote: 'auf etwa fünf Kilometern.',
      },
      {
        prompt: 'Autofahrer sollten mindestens zwanzig Minuten zusätzliche Fahrzeit einplanen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Radio Donau empfiehlt, mindestens zwanzig Minuten mehr Fahrzeit einzuplanen.',
        explanationAr: 'العبارة صحيحة لأن الإذاعة تنصح بحساب عشرين دقيقة إضافية على الأقل.',
        evidenceQuote: 'Bitte planen Sie mindestens zwanzig Minuten mehr Fahrzeit ein.',
      },
      {
        prompt: 'Auf welchem Abschnitt der Südautobahn befindet sich die Baustelle?',
        taskType: 'multiple_choice',
        options: [
          'a) Zwischen dem Knoten Vösendorf und Mödling',
          'b) Zwischen Graz und Klagenfurt',
          'c) Direkt an der Grenze bei Salzburg',
        ],
        correctAnswer: 'a) Zwischen dem Knoten Vösendorf und Mödling',
        explanationDe: 'Die Baustelle liegt zwischen dem Knoten Vösendorf und Mödling.',
        explanationAr: 'الإجابة (a) صحيحة لأن أعمال الطريق تقع بين تقاطع فوزندورف ومودلينغ.',
        evidenceQuote: 'auf der Südautobahn zwischen dem Knoten Vösendorf und Mödling',
      },
      {
        prompt: 'Welche Ausweichstrecke empfiehlt der Moderator?',
        taskType: 'multiple_choice',
        options: [
          'a) Die Westautobahn',
          'b) Die Bundesstraße 17',
          'c) Den Regionalzug ab Hauptbahnhof',
        ],
        correctAnswer: 'b) Die Bundesstraße 17',
        explanationDe: 'Wer kann, soll über die Bundesstraße siebzehn ausweichen.',
        explanationAr: 'الإجابة (b) صحيحة لأن المذيع ينصح بالتحويل عبر الطريق الاتحادي رقم 17.',
        evidenceQuote: 'weicht am besten über die Bundesstraße siebzehn aus.',
      },
    ]
  ),
  makeScript(
    7,
    'Frau, locker & privat',
    'Hi, hier ist Gabi! Du, ich wollte dir nur kurz wegen heute Abend Bescheid sagen. Das Kino fängt doch schon um neunzehn Uhr dreißig an und nicht erst um zwanzig Uhr, wie ich gestern dachte. Ich habe die Karten schon online reserviert, wir müssen sie aber zwanzig Minuten vorher an der Kasse abholen. Treffen wir uns also einfach um neunzehn Uhr direkt vor dem Eingang? Schreib mir kurz, ob das bei dir klappt. Bis nachher!',
    true,
    [
      {
        prompt: 'Der Film im Kino beginnt heute Abend schon um 19:30 Uhr.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Gabi korrigiert die Uhrzeit: Das Kino fängt schon um 19:30 Uhr an, nicht erst um 20:00 Uhr.',
        explanationAr: 'العبارة صحيحة لأن الفيلم يبدأ الساعة السابعة والنصف مساءً وليس الثامنة.',
        evidenceQuote: 'Das Kino fängt doch schon um neunzehn Uhr dreißig an und nicht erst um zwanzig Uhr',
      },
      {
        prompt: 'Gabi hat die Kinokarten noch nicht reserviert.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Gabi hat die Karten bereits online reserviert.',
        explanationAr: 'العبارة خاطئة لأن غابي حجزت التذاكر بالفعل عبر الإنترنت.',
        evidenceQuote: 'Ich habe die Karten schon online reserviert',
      },
      {
        prompt: 'Gabi schlägt vor, sich um 19:00 Uhr vor dem Kinoeingang zu treffen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Sie fragt, ob sie sich um 19:00 Uhr direkt vor dem Eingang treffen können.',
        explanationAr: 'العبارة صحيحة لأنها تقترح اللقاء الساعة السابعة أمام مدخل السينما مباشرة.',
        evidenceQuote: 'Treffen wir uns also einfach um neunzehn Uhr direkt vor dem Eingang?',
      },
      {
        prompt: 'Wann müssen die reservierten Karten an der Kasse abgeholt werden?',
        taskType: 'multiple_choice',
        options: [
          'a) Zwanzig Minuten vor Beginn',
          'b) Eine Stunde vor Beginn',
          'c) Direkt nach dem Film',
        ],
        correctAnswer: 'a) Zwanzig Minuten vor Beginn',
        explanationDe: 'Die online reservierten Karten müssen zwanzig Minuten vorher an der Kasse abgeholt werden.',
        explanationAr: 'الإجابة (a) صحيحة لأنه يجب استلام التذاكر المحجوزة قبل بدء الفيلم بعشرين دقيقة.',
        evidenceQuote: 'wir müssen sie aber zwanzig Minuten vorher an der Kasse abholen.',
      },
      {
        prompt: 'Worum bittet Gabi am Ende ihrer Nachricht?',
        taskType: 'multiple_choice',
        options: [
          'a) Um ein kurzes Telefonat mit dem Kino',
          'b) Um eine kurze Nachricht, ob der Treffpunkt klappt',
          'c) Darum, Getränke von zu Hause mitzubringen',
        ],
        correctAnswer: 'b) Um eine kurze Nachricht, ob der Treffpunkt klappt',
        explanationDe: 'Gabi bittet um eine kurze Rückmeldung per Nachricht, ob es um 19 Uhr klappt.',
        explanationAr: 'الإجابة (b) صحيحة لأنها تطلب رسالة قصيرة لتأكيد مناسبة الموعد.',
        evidenceQuote: 'Schreib mir kurz, ob das bei dir klappt.',
      },
    ]
  ),
  makeScript(
    8,
    'junge Frau, herzlich & leicht in Eile',
    'Hallo, hier spricht Sarah. Ich habe gerade versucht, dich auf dem Handy zu erreichen, aber du bist leider nicht rangegangen. Es geht um das Geburtstagsgeschenk für Lukas am Samstag. Ich war heute in der Stadt und habe das Buch, das er sich gewünscht hat, schon gefunden und gekauft. Es kostet vierundzwanzig Euro. Das heißt, du brauchst nichts mehr zu besorgen, und wir teilen uns den Preis einfach bei der Party. Bis Samstag!',
    true,
    [
      {
        prompt: 'Sarah hat das gewünschte Geburtstagsgeschenk für Lukas bereits gekauft.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Sarah hat das gewünschte Buch heute in der Stadt gefunden und schon gekauft.',
        explanationAr: 'العبارة صحيحة لأن سارة وجدت الكتاب الذي أراده لوكاس واشترته بالفعل.',
        evidenceQuote: 'habe das Buch, das er sich gewünscht hat, schon gefunden und gekauft.',
      },
      {
        prompt: 'Die angesprochene Person soll zusätzlich noch ein zweites Geschenk besorgen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Sarah sagt ausdrücklich: „du brauchst nichts mehr zu besorgen“.',
        explanationAr: 'العبارة خاطئة لأن سارة تقول بوضوح إنه لا داعي لشراء أي شيء آخر.',
        evidenceQuote: 'Das heißt, du brauchst nichts mehr zu besorgen',
      },
      {
        prompt: 'Lukas feiert seinen Geburtstag am kommenden Samstag.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Es geht um das Geburtstagsgeschenk für Lukas am Samstag.',
        explanationAr: 'العبارة صحيحة لأن حفلة عيد ميلاد لوكاس ستكون يوم السبت.',
        evidenceQuote: 'Es geht um das Geburtstagsgeschenk für Lukas am Samstag.',
      },
      {
        prompt: 'Wie viel hat das Geschenk insgesamt gekostet?',
        taskType: 'multiple_choice',
        options: [
          'a) 14 Euro',
          'b) 24 Euro',
          'c) 42 Euro',
        ],
        correctAnswer: 'b) 24 Euro',
        explanationDe: 'Das Buch kostet vierundzwanzig Euro.',
        explanationAr: 'الإجابة (b) صحيحة لأن سعر الكتاب أربعة وعشرون يورو.',
        evidenceQuote: 'Es kostet vierundzwanzig Euro.',
      },
      {
        prompt: 'Wie wollen sie die Kosten für das Buch aufteilen?',
        taskType: 'multiple_choice',
        options: [
          'a) Per Banküberweisung noch heute Abend',
          'b) Einfach direkt bei der Party am Samstag',
          'c) Sarah möchte das Buch alleine bezahlen',
        ],
        correctAnswer: 'b) Einfach direkt bei der Party am Samstag',
        explanationDe: 'Sarah schlägt vor, den Preis einfach bei der Party zu teilen.',
        explanationAr: 'الإجابة (b) صحيحة لأنها تقترح تقاسم السعر ببساطة في الحفلة يوم السبت.',
        evidenceQuote: 'und wir teilen uns den Preis einfach bei der Party.',
      },
    ]
  ),
  makeScript(
    9,
    'Mann, sachlich & freundlich',
    'Grüß Gott, hier ist das Kundenservice-Center der Möbelspedition Alpenland in St. Pölten. Wir rufen wegen Ihrer Lieferung am Dienstag an. Ihre bestellte Couch ist bereits bei uns im Lager angekommen. Der Lieferwagen wird voraussichtlich zwischen acht Uhr und zwölf Uhr bei Ihnen eintreffen. Unser Fahrer ruft Sie ungefähr eine halbe Stunde vorher noch einmal an. Falls niemand zu Hause ist, melden Sie sich bitte bis Montagmittag bei uns. Schönen Tag noch!',
    true,
    [
      {
        prompt: 'Die bestellte Couch soll am Dienstagvormittag geliefert werden.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Die Lieferung erfolgt am Dienstag voraussichtlich zwischen 8:00 und 12:00 Uhr.',
        explanationAr: 'العبارة صحيحة لأن التوصيل مقرر صباح الثلاثاء بين الساعة الثامنة والثانية عشرة.',
        evidenceQuote: 'wegen Ihrer Lieferung am Dienstag an ... voraussichtlich zwischen acht Uhr und zwölf Uhr',
      },
      {
        prompt: 'Die Couch befindet sich noch nicht im Lager der Spedition.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Die bestellte Couch ist bereits im Lager in St. Pölten angekommen.',
        explanationAr: 'العبارة خاطئة لأن الأريكة وصلت بالفعل إلى المستودع.',
        evidenceQuote: 'Ihre bestellte Couch ist bereits bei uns im Lager angekommen.',
      },
      {
        prompt: 'Der Fahrer meldet sich kurz vor der Ankunft noch einmal telefonisch.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Der Fahrer ruft etwa eine halbe Stunde vorher noch einmal an.',
        explanationAr: 'العبارة صحيحة لأن السائق سيتصل قبل الوصول بنحو نصف ساعة.',
        evidenceQuote: 'Unser Fahrer ruft Sie ungefähr eine halbe Stunde vorher noch einmal an.',
      },
      {
        prompt: 'Bis wann soll man sich melden, falls am Dienstag niemand zu Hause ist?',
        taskType: 'multiple_choice',
        options: [
          'a) Bis Montagmittag',
          'b) Am Dienstag um 12:00 Uhr',
          'c) Erst am Mittwochmorgen',
        ],
        correctAnswer: 'a) Bis Montagmittag',
        explanationDe: 'Falls niemand zu Hause ist, soll man sich bis Montagmittag bei der Spedition melden.',
        explanationAr: 'الإجابة (a) صحيحة لأنه يجب التواصل مع الشركة حتى ظهر يوم الإثنين.',
        evidenceQuote: 'Falls niemand zu Hause ist, melden Sie sich bitte bis Montagmittag bei uns.',
      },
      {
        prompt: 'Welche Firma ruft aus St. Pölten an?',
        taskType: 'multiple_choice',
        options: [
          'a) Ein Umzugsverein',
          'b) Die Möbelspedition Alpenland',
          'c) Ein Elektrogeschäft',
        ],
        correctAnswer: 'b) Die Möbelspedition Alpenland',
        explanationDe: 'Es meldet sich das Kundenservice-Center der Möbelspedition Alpenland.',
        explanationAr: 'الإجابة (b) صحيحة لأن المتصل هو مركز خدمة عملاء شركة نقل الأثاث ألبنلاند.',
        evidenceQuote: 'hier ist das Kundenservice-Center der Möbelspedition Alpenland in St. Pölten.',
      },
    ]
  ),
  makeScript(
    10,
    'Frau, klar & leicht fröhlich – wie Supermarkt-Durchsage',
    'Liebe Kundinnen und Kunden, herzlich willkommen im Frischmarkt Haider! Heute haben wir an unserer Frischetheke ein ganz besonderes Wochenendangebot für Sie: Österreichische Bergkäse aus der Region kosten heute statt zwei Euro neunzig nur ein Euro neunundneunzig pro hundert Gramm. Außerdem finden Sie in der Obstabteilung ab sofort frische Erdbeeren aus der Steiermark. Wir danken für Ihren Einkauf und wünschen Ihnen ein schönes Wochenende!',
    true,
    [
      {
        prompt: 'An der Frischetheke gibt es heute regionalen Bergkäse zu einem reduzierten Preis.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Österreichischer Bergkäse aus der Region kostet heute 1,99 Euro statt 2,90 Euro pro 100 Gramm.',
        explanationAr: 'العبارة صحيحة لأن الجبن الجبلي الإقليمي معروض اليوم بسعر مخفض.',
        evidenceQuote: 'Österreichische Bergkäse aus der Region kosten heute statt zwei Euro neunzig nur ein Euro neunundneunzig pro hundert Gramm.',
      },
      {
        prompt: 'Der Preis für den Bergkäse bezieht sich auf ein ganzes Kilogramm.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Der Angebotspreis gilt pro hundert Gramm, nicht pro Kilogramm.',
        explanationAr: 'العبارة خاطئة لأن السعر لكل مئة غرام وليس لكل كيلوغرام.',
        evidenceQuote: 'nur ein Euro neunundneunzig pro hundert Gramm.',
      },
      {
        prompt: 'In der Obstabteilung werden frische Erdbeeren aus der Steiermark angeboten.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Ab sofort gibt es frische Erdbeeren aus der Steiermark in der Obstabteilung.',
        explanationAr: 'العبارة صحيحة لأن الفراولة الطازجة من شتايرمارك متوفرة في قسم الفواكه.',
        evidenceQuote: 'Außerdem finden Sie in der Obstabteilung ab sofort frische Erdbeeren aus der Steiermark.',
      },
      {
        prompt: 'Wie viel kosten 100 Gramm Bergkäse heute im Angebot?',
        taskType: 'multiple_choice',
        options: [
          'a) 1,99 Euro',
          'b) 2,90 Euro',
          'c) 0,99 Euro',
        ],
        correctAnswer: 'a) 1,99 Euro',
        explanationDe: 'Statt 2,90 Euro zahlt man heute nur 1,99 Euro pro 100 Gramm.',
        explanationAr: 'الإجابة (a) صحيحة لأن سعر العرض هو 1.99 يورو لكل 100 غرام.',
        evidenceQuote: 'statt zwei Euro neunzig nur ein Euro neunundneunzig pro hundert Gramm.',
      },
      {
        prompt: 'Wo hört man diese Durchsage?',
        taskType: 'multiple_choice',
        options: [
          'a) In einem Restaurant',
          'b) Im Frischmarkt Haider',
          'c) Auf einem Bauernhof',
        ],
        correctAnswer: 'b) Im Frischmarkt Haider',
        explanationDe: 'Die Sprecherin begrüßt die Kundinnen und Kunden im Frischmarkt Haider.',
        explanationAr: 'الإجابة (b) صحيحة لأن الإعلان يُذاع داخل متجر Frischmarkt Haider.',
        evidenceQuote: 'herzlich willkommen im Frischmarkt Haider!',
      },
    ]
  ),
  makeScript(
    11,
    'Frau, freundlich & wie Radio-Moderatorin',
    'Schönen guten Vormittag bei Radio Tirol! Bevor die Musik weitergeht, noch ein Tipp für alle Gartenfreunde: Auf dem Marktplatz in Innsbruck findet heute bis siebzehn Uhr die große Frühlingsbörse statt. Dort können Sie regionale Pflanzen, Kräuter und altes Saatgut tauschen oder günstig kaufen. Der Eintritt ist frei, und für Kinder gibt es eine kleine Bastelstation. Schauen Sie einfach vorbei!',
    true,
    [
      {
        prompt: 'Die Frühlingsbörse in Innsbruck ist heute bis 17:00 Uhr geöffnet.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Die Veranstaltung auf dem Marktplatz findet heute bis siebzehn Uhr statt.',
        explanationAr: 'العبارة صحيحة لأن معرض الربيع مفتوح اليوم حتى الساعة الخامسة مساءً.',
        evidenceQuote: 'Auf dem Marktplatz in Innsbruck findet heute bis siebzehn Uhr die große Frühlingsbörse statt.',
      },
      {
        prompt: 'Besucherinnen und Besucher müssen für den Eintritt ein Ticket kaufen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Der Eintritt zur Frühlingsbörse ist ausdrücklich frei.',
        explanationAr: 'العبارة خاطئة لأن الدخول مجاني بالكامل.',
        evidenceQuote: 'Der Eintritt ist frei',
      },
      {
        prompt: 'Man kann auf der Börse Pflanzen und Saatgut nicht nur kaufen, sondern auch tauschen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Man kann dort regionale Pflanzen, Kräuter und altes Saatgut tauschen oder günstig kaufen.',
        explanationAr: 'العبارة صحيحة لأنه يمكن تبادل النباتات والأعشاب والبذور أو شراؤها بسعر مناسب.',
        evidenceQuote: 'regionale Pflanzen, Kräuter und altes Saatgut tauschen oder günstig kaufen.',
      },
      {
        prompt: 'Wo findet die Frühlingsbörse statt?',
        taskType: 'multiple_choice',
        options: [
          'a) Im Botanischen Garten von Graz',
          'b) Auf dem Marktplatz in Innsbruck',
          'c) In der Stadthalle Wien',
        ],
        correctAnswer: 'b) Auf dem Marktplatz in Innsbruck',
        explanationDe: 'Die große Frühlingsbörse findet auf dem Marktplatz in Innsbruck statt.',
        explanationAr: 'الإجابة (b) صحيحة لأن الفعالية تقام في ساحة السوق بمدينة إنسبروك.',
        evidenceQuote: 'Auf dem Marktplatz in Innsbruck findet heute bis siebzehn Uhr die große Frühlingsbörse statt.',
      },
      {
        prompt: 'Welches Angebot gibt es speziell für Kinder?',
        taskType: 'multiple_choice',
        options: [
          'a) Einen kostenlosen Gartenkurs',
          'b) Eine kleine Bastelstation',
          'c) Ein Puppentheater',
        ],
        correctAnswer: 'b) Eine kleine Bastelstation',
        explanationDe: 'Für Kinder gibt es eine kleine Bastelstation.',
        explanationAr: 'الإجابة (b) صحيحة لأن هناك ركناً صغيراً للأشغال اليدوية مخصصاً للأطفال.',
        evidenceQuote: 'und für Kinder gibt es eine kleine Bastelstation.',
      },
    ]
  ),
  makeScript(
    12,
    'Frau, sachlich & höflich',
    'Guten Tag, hier spricht Frau Huber vom Sekretariat der Sprachschule. Ich rufe wegen Ihres B1-Intensivkurses an, der nächsten Montag beginnt. Der Unterricht findet nicht wie ursprünglich geplant in Raum zweihundertvier statt, sondern im Erdgeschoss in Raum zwölf. Die Uhrzeit bleibt gleich: täglich von neun bis zwölf Uhr dreißig. Ihre Kursbücher liegen am ersten Tag direkt im Raum für Sie bereit. Vielen Dank und bis Montag!',
    true,
    [
      {
        prompt: 'Der B1-Intensivkurs findet in einem anderen Raum statt als ursprünglich geplant.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Statt in Raum 204 findet der Unterricht nun im Erdgeschoss in Raum 12 statt.',
        explanationAr: 'العبارة صحيحة لأن الدورة نُقلت من القاعة 204 إلى القاعة 12 في الطابق الأرضي.',
        evidenceQuote: 'nicht wie ursprünglich geplant in Raum zweihundertvier statt, sondern im Erdgeschoss in Raum zwölf.',
      },
      {
        prompt: 'Auch die Unterrichtszeit wurde auf den Nachmittag verschoben.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Die Uhrzeit bleibt unverändert täglich von 9:00 bis 12:30 Uhr.',
        explanationAr: 'العبارة خاطئة لأن وقت الدرس لم يتغير ويبقى يومياً من 9:00 حتى 12:30.',
        evidenceQuote: 'Die Uhrzeit bleibt gleich: täglich von neun bis zwölf Uhr dreißig.',
      },
      {
        prompt: 'Die Teilnehmenden müssen ihre Kursbücher nicht selbst im Buchladen kaufen, sie liegen im Kursraum bereit.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Am ersten Tag liegen die Kursbücher direkt im Raum bereit.',
        explanationAr: 'العبارة صحيحة لأن كتب الدورة ستكون جاهزة في القاعة منذ اليوم الأول.',
        evidenceQuote: 'Ihre Kursbücher liegen am ersten Tag direkt im Raum für Sie bereit.',
      },
      {
        prompt: 'In welchem Raum findet der B1-Intensivkurs statt?',
        taskType: 'multiple_choice',
        options: [
          'a) In Raum 204 im zweiten Stock',
          'b) In Raum 12 im Erdgeschoss',
          'c) Im Sekretariat der Sprachschule',
        ],
        correctAnswer: 'b) In Raum 12 im Erdgeschoss',
        explanationDe: 'Der Unterricht findet im Erdgeschoss in Raum zwölf statt.',
        explanationAr: 'الإجابة (b) صحيحة لأن الدروس ستُعقد في القاعة رقم 12 بالطابق الأرضي.',
        evidenceQuote: 'sondern im Erdgeschoss in Raum zwölf.',
      },
      {
        prompt: 'Wann beginnt der B1-Intensivkurs?',
        taskType: 'multiple_choice',
        options: [
          'a) Am nächsten Montag',
          'b) Morgen früh',
          'c) Erst nächsten Monat',
        ],
        correctAnswer: 'a) Am nächsten Montag',
        explanationDe: 'Frau Huber ruft wegen des Kurses an, der nächsten Montag beginnt.',
        explanationAr: 'الإجابة (a) صحيحة لأن الدورة المكثفة تبدأ يوم الإثنين القادم.',
        evidenceQuote: 'wegen Ihres B1-Intensivkurses an, der nächsten Montag beginnt.',
      },
    ]
  ),
  makeScript(
    13,
    'junge Frau, freundlich & nachbarschaftlich',
    'Hallo, hier ist Lena aus dem dritten Stock! Du, ich wollte dich nur kurz fragen, ob du am Samstagabend daheim bist. Meine Eltern kommen nämlich zu Besuch, und da wir zusammen kochen, könnte es bis ungefähr elf Uhr ein bisschen lauter werden als sonst. Ich hoffe, das stört dich nicht. Falls doch, klopf einfach kurz an! Ich wünsche dir noch eine schöne Woche.',
    true,
    [
      {
        prompt: 'Lena wohnt im dritten Stock desselben Hauses.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Sie stellt sich direkt als „Lena aus dem dritten Stock“ vor.',
        explanationAr: 'العبارة صحيحة لأنها تعرّف بنفسها على أنها لينا من الطابق الثالث.',
        evidenceQuote: 'Hallo, hier ist Lena aus dem dritten Stock!',
      },
      {
        prompt: 'Lena möchte am Samstagabend eine große Party bis spät nach Mitternacht feiern.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Es kommen ihre Eltern zu Besuch, sie kochen zusammen und es könnte bis etwa 23 Uhr etwas lauter sein.',
        explanationAr: 'العبارة خاطئة لأن والديها سيأتيان للزيارة وسيطبخون معاً حتى نحو الساعة الحادية عشرة.',
        evidenceQuote: 'Meine Eltern kommen nämlich zu Besuch, und da wir zusammen kochen, könnte es bis ungefähr elf Uhr ein bisschen lauter werden',
      },
      {
        prompt: 'Wenn der Lärm stört, kann die Nachbarin oder der Nachbar einfach kurz anklopfen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Lena sagt freundlich: „Falls doch, klopf einfach kurz an!“',
        explanationAr: 'العبارة صحيحة لأن لينا تقول بوضوح إنه يمكن طرق الباب إذا كان الصوت مزعجاً.',
        evidenceQuote: 'Falls doch, klopf einfach kurz an!',
      },
      {
        prompt: 'Wer besucht Lena am Samstagabend?',
        taskType: 'multiple_choice',
        options: [
          'a) Ihre Eltern',
          'b) Ihre Arbeitskollegen',
          'c) Ihre alte Schulklasse',
        ],
        correctAnswer: 'a) Ihre Eltern',
        explanationDe: 'Lenas Eltern kommen am Samstagabend zu Besuch.',
        explanationAr: 'الإجابة (a) صحيحة لأن والدي لينا سيزورانها مساء السبت.',
        evidenceQuote: 'Meine Eltern kommen nämlich zu Besuch',
      },
      {
        prompt: 'Bis wann könnte es bei Lena etwas lauter sein?',
        taskType: 'multiple_choice',
        options: [
          'a) Bis ungefähr 20:00 Uhr',
          'b) Bis ungefähr 23:00 Uhr',
          'c) Bis 2:00 Uhr nachts',
        ],
        correctAnswer: 'b) Bis ungefähr 23:00 Uhr',
        explanationDe: 'Lena rechnet damit, dass es bis ungefähr elf Uhr abends etwas lauter sein könnte.',
        explanationAr: 'الإجابة (b) صحيحة لأنها تتوقع أن يكون الصوت أعلى قليلاً حتى نحو الساعة الحادية عشرة مساءً.',
        evidenceQuote: 'könnte es bis ungefähr elf Uhr ein bisschen lauter werden als sonst.',
      },
    ]
  ),
  makeScript(
    14,
    'Mann, ruhig & feierlich',
    'Herzlich willkommen bei der telefonischen Auskunft des Standesamtes. Für die Anmeldung einer Eheschließung vereinbaren Sie bitte mindestens acht Wochen vor Ihrem Wunschtermin ein persönliches Gespräch. Bringen Sie dazu bitte Ihre Reisepässe, die Meldezettel sowie aktuelle Geburtsurkunden mit. Unsere Trauungssäle sind freitags von neun bis sechzehn Uhr und samstags von zehn bis dreizehn Uhr geöffnet. Auf Wiederhören!',
    true,
    [
      {
        prompt: 'Um eine Eheschließung anzumelden, braucht man ein persönliches Gespräch beim Standesamt.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Für die Anmeldung soll man mindestens acht Wochen vor dem Wunschtermin ein persönliches Gespräch vereinbaren.',
        explanationAr: 'العبارة صحيحة لأنه يجب حجز موعد لمقابلة شخصية قبل الموعد المرغوب بثمانية أسابيع على الأقل.',
        evidenceQuote: 'vereinbaren Sie bitte mindestens acht Wochen vor Ihrem Wunschtermin ein persönliches Gespräch.',
      },
      {
        prompt: 'Die Trauungssäle sind am Samstag bis sechzehn Uhr geöffnet.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Samstags sind die Trauungssäle nur von zehn bis dreizehn Uhr geöffnet (bis 16 Uhr gilt freitags).',
        explanationAr: 'العبارة خاطئة لأن قاعات الزواج تفتح يوم السبت من الساعة العاشرة حتى الواحدة ظهراً فقط.',
        evidenceQuote: 'freitags von neun bis sechzehn Uhr und samstags von zehn bis dreizehn Uhr geöffnet.',
      },
      {
        prompt: 'Zum Anmeldegespräch muss man unter anderem Reisepässe und Geburtsurkunden mitbringen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Benötigt werden Reisepässe, Meldezettel sowie aktuelle Geburtsurkunden.',
        explanationAr: 'العبارة صحيحة لأنه يجب إحضار جوازات السفر ووثائق التسجيل وشهادات الميلاد الحديثة.',
        evidenceQuote: 'Bringen Sie dazu bitte Ihre Reisepässe, die Meldezettel sowie aktuelle Geburtsurkunden mit.',
      },
      {
        prompt: 'Wie lange vor dem Wunschtermin sollte man das Gespräch spätestens vereinbaren?',
        taskType: 'multiple_choice',
        options: [
          'a) Mindestens zwei Wochen vorher',
          'b) Mindestens acht Wochen vorher',
          'c) Genau sechs Monate vorher',
        ],
        correctAnswer: 'b) Mindestens acht Wochen vorher',
        explanationDe: 'Das Standesamt bittet um eine Terminvereinbarung mindestens acht Wochen vor dem Wunschtermin.',
        explanationAr: 'الإجابة (b) صحيحة لأن الحد الأدنى المطلوب هو ثمانية أسابيع قبل الموعد المرغوب.',
        evidenceQuote: 'mindestens acht Wochen vor Ihrem Wunschtermin',
      },
      {
        prompt: 'Wann sind die Trauungssäle freitags geöffnet?',
        taskType: 'multiple_choice',
        options: [
          'a) Von 9:00 bis 16:00 Uhr',
          'b) Von 10:00 bis 13:00 Uhr',
          'c) Von 8:00 bis 12:00 Uhr',
        ],
        correctAnswer: 'a) Von 9:00 bis 16:00 Uhr',
        explanationDe: 'Freitags sind die Trauungssäle von neun bis sechzehn Uhr geöffnet.',
        explanationAr: 'الإجابة (a) صحيحة لأن أوقات الدوام يوم الجمعة هي من التاسعة صباحاً حتى الرابعة عصراً.',
        evidenceQuote: 'Unsere Trauungssäle sind freitags von neun bis sechzehn Uhr',
      },
    ]
  ),
  makeScript(
    15,
    'Frau, locker & leicht in Eile',
    'Hi, hier ist Sophie! Sag mal, hast du schon den Zug für Sonntag nach Graz gebucht? Ich habe gerade geschaut: Der um neun Uhr fünfzehn ist schon fast voll und ziemlich teuer. Aber um zehn Uhr fünfunddreißig gibt es noch günstige Tickets mit Sitzplatzreservierung. Wollen wir den nehmen? Schreib mir bitte bis heute Abend eine kurze Nachricht, dann buche ich direkt für uns beide mit. Bis dann!',
    true,
    [
      {
        prompt: 'Sophie möchte am Sonntag mit dem Zug nach Graz fahren.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Sophie fragt nach der Zugbuchung für Sonntag nach Graz.',
        explanationAr: 'العبارة صحيحة لأن صوفي تتحدث عن رحلة القطار يوم الأحد إلى غراتس.',
        evidenceQuote: 'hast du schon den Zug für Sonntag nach Graz gebucht?',
      },
      {
        prompt: 'Der Zug um 9:15 Uhr ist besonders günstig und hat noch viele freie Plätze.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Der Zug um 9:15 Uhr ist schon fast voll und ziemlich teuer.',
        explanationAr: 'العبارة خاطئة لأن قطار الساعة 9:15 شبه ممتلئ ومرتفع السعر.',
        evidenceQuote: 'Der um neun Uhr fünfzehn ist schon fast voll und ziemlich teuer.',
      },
      {
        prompt: 'Sophie bietet an, die Fahrkarten für beide gemeinsam zu buchen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Wenn sie bis heute Abend eine Nachricht bekommt, bucht sie direkt für beide mit.',
        explanationAr: 'العبارة صحيحة لأن صوفي تعرض حجز التذكرتين معاً إذا تلقت رداً حتى المساء.',
        evidenceQuote: 'dann buche ich direkt für uns beide mit.',
      },
      {
        prompt: 'Welchen Zug schlägt Sophie für die Fahrt nach Graz vor?',
        taskType: 'multiple_choice',
        options: [
          'a) Den Zug um 9:15 Uhr',
          'b) Den Zug um 10:35 Uhr',
          'c) Den Abendzug um 18:00 Uhr',
        ],
        correctAnswer: 'b) Den Zug um 10:35 Uhr',
        explanationDe: 'Um 10:35 Uhr gibt es noch günstige Tickets mit Sitzplatzreservierung.',
        explanationAr: 'الإجابة (b) صحيحة لأن قطار الساعة 10:35 لا يزال يوفر تذاكر رخيصة مع حجز مقعد.',
        evidenceQuote: 'Aber um zehn Uhr fünfunddreißig gibt es noch günstige Tickets mit Sitzplatzreservierung.',
      },
      {
        prompt: 'Bis wann soll die Freundin oder der Freund Sophie antworten?',
        taskType: 'multiple_choice',
        options: [
          'a) Bis heute Abend',
          'b) Bis Sonntagmorgen am Bahnhof',
          'c) Bis nächste Woche',
        ],
        correctAnswer: 'a) Bis heute Abend',
        explanationDe: 'Sophie bittet um eine kurze Nachricht bis heute Abend.',
        explanationAr: 'الإجابة (a) صحيحة لأن صوفي تطلب إرسال رسالة قصيرة حتى مساء اليوم.',
        evidenceQuote: 'Schreib mir bitte bis heute Abend eine kurze Nachricht',
      },
    ]
  ),
  makeScript(
    16,
    'Mann, klar & lebendig',
    'Und hier unser Kulturtipp für Freitagabend: Im Kleinen Theater in der Altstadt läuft um zwanzig Uhr die neue Komödie ‚Chaos im Treppenhaus‘. Es gibt noch wenige Restkarten an der Abendkasse ab neunzehn Uhr. Wer es lieber musikalisch mag, kann um dieselbe Uhrzeit im Stadtpark ein kostenloses Open-Air-Jazzkonzert besuchen. Bei Regen wird das Konzert in die Kulturhalle verlegt. Viel Spaß!',
    true,
    [
      {
        prompt: 'Im Kleinen Theater wird am Freitagabend eine neue Komödie gespielt.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Um 20 Uhr läuft im Kleinen Theater die neue Komödie „Chaos im Treppenhaus“.',
        explanationAr: 'العبارة صحيحة لأن المسرح الصغير يعرض مساء الجمعة مسرحية كوميدية جديدة.',
        evidenceQuote: 'Im Kleinen Theater in der Altstadt läuft um zwanzig Uhr die neue Komödie ‚Chaos im Treppenhaus‘.',
      },
      {
        prompt: 'Bei schlechtem Wetter muss das Jazzkonzert leider ausfallen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Bei Regen fällt das Konzert nicht aus, sondern wird in die Kulturhalle verlegt.',
        explanationAr: 'العبارة خاطئة لأن الحفل لا يُلغى بل يُنقل عند المطر إلى قاعة الثقافة.',
        evidenceQuote: 'Bei Regen wird das Konzert in die Kulturhalle verlegt.',
      },
      {
        prompt: 'Der Eintritt zum Open-Air-Jazzkonzert im Stadtpark ist kostenlos.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Im Stadtpark findet ein kostenloses Open-Air-Jazzkonzert statt.',
        explanationAr: 'العبارة صحيحة لأن حفل الجاز في حديقة المدينة مجاني.',
        evidenceQuote: 'im Stadtpark ein kostenloses Open-Air-Jazzkonzert besuchen.',
      },
      {
        prompt: 'Ab wann öffnet die Abendkasse im Kleinen Theater für die Restkarten?',
        taskType: 'multiple_choice',
        options: [
          'a) Ab 19:00 Uhr',
          'b) Ab 18:00 Uhr',
          'c) Erst ab 20:00 Uhr',
        ],
        correctAnswer: 'a) Ab 19:00 Uhr',
        explanationDe: 'Restkarten gibt es an der Abendkasse ab neunzehn Uhr.',
        explanationAr: 'الإجابة (a) صحيحة لأن شباك التذاكر المسائي يفتح ابتداءً من الساعة السابعة مساءً.',
        evidenceQuote: 'Es gibt noch wenige Restkarten an der Abendkasse ab neunzehn Uhr.',
      },
      {
        prompt: 'Wo findet das Jazzkonzert statt, wenn es am Freitag regnet?',
        taskType: 'multiple_choice',
        options: [
          'a) Im Kleinen Theater',
          'b) In der Kulturhalle',
          'c) Auf dem Marktplatz',
        ],
        correctAnswer: 'b) In der Kulturhalle',
        explanationDe: 'Bei Regen wird das Konzert in die Kulturhalle verlegt.',
        explanationAr: 'الإجابة (b) صحيحة لأن الحفل ينتقل إلى قاعة الثقافة (Kulturhalle) في حال هطول المطر.',
        evidenceQuote: 'Bei Regen wird das Konzert in die Kulturhalle verlegt.',
      },
    ]
  ),
  makeScript(
    17,
    'Frau, warm & kundenorientiert',
    'Grüß Gott, hier ist die Konditorei Zuckerl. Sie hatten bei uns für Samstag eine Sachertorte mit Schokoladenschrift bestellt. Die Torte ist wie besprochen fertig dekoriert und steht ab acht Uhr dreißig bei uns in der Filiale zur Abholung bereit. Bitte denken Sie daran, dass wir am Samstag schon um vierzehn Uhr schließen. Falls Sie es erst nachmittags schaffen, geben Sie uns bitte heute noch kurz Bescheid. Vielen Dank!',
    true,
    [
      {
        prompt: 'Die bestellte Sachertorte ist bereits fertig dekoriert.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Die Konditorei meldet, dass die Torte wie besprochen fertig dekoriert ist.',
        explanationAr: 'العبارة صحيحة لأن تورتة زاخر أصبحت مزينة وجاهزة كما تم الاتفاق.',
        evidenceQuote: 'Die Torte ist wie besprochen fertig dekoriert',
      },
      {
        prompt: 'Die Konditorei Zuckerl hat am Samstag bis achtzehn Uhr geöffnet.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Am Samstag schließt die Konditorei bereits um vierzehn Uhr.',
        explanationAr: 'العبارة خاطئة لأن محل الحلويات يغلق يوم السبت الساعة الثانية بعد الظهر (14:00).',
        evidenceQuote: 'dass wir am Samstag schon um vierzehn Uhr schließen.',
      },
      {
        prompt: 'Wenn man die Torte erst am Nachmittag abholen kann, soll man sich schon heute melden.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Falls man es erst nachmittags schafft, bittet die Konditorei noch heute um eine kurze Nachricht.',
        explanationAr: 'العبارة صحيحة لأنه يجب إبلاغ المحل اليوم إذا كان الاستلام ممكناً بعد الظهر فقط.',
        evidenceQuote: 'Falls Sie es erst nachmittags schaffen, geben Sie uns bitte heute noch kurz Bescheid.',
      },
      {
        prompt: 'Ab wie viel Uhr kann die Torte am Samstag abgeholt werden?',
        taskType: 'multiple_choice',
        options: [
          'a) Ab 8:30 Uhr',
          'b) Ab 10:00 Uhr',
          'c) Ab 14:00 Uhr',
        ],
        correctAnswer: 'a) Ab 8:30 Uhr',
        explanationDe: 'Die Torte steht ab acht Uhr dreißig zur Abholung bereit.',
        explanationAr: 'الإجابة (a) صحيحة لأن التورتة جاهزة للاستلام ابتداءً من الساعة الثامنة والنصف صباحاً.',
        evidenceQuote: 'steht ab acht Uhr dreißig bei uns in der Filiale zur Abholung bereit.',
      },
      {
        prompt: 'Welche Besonderheit hat die bestellte Sachertorte?',
        taskType: 'multiple_choice',
        options: [
          'a) Eine Schokoladenschrift',
          'b) Frische Erdbeeren obendrauf',
          'c) Eine Marzipanfigur',
        ],
        correctAnswer: 'a) Eine Schokoladenschrift',
        explanationDe: 'Bestellt wurde eine Sachertorte mit Schokoladenschrift.',
        explanationAr: 'الإجابة (a) صحيحة لأن التورتة المطلوبة تحتوي على كتابة بالشوكولاتة.',
        evidenceQuote: 'eine Sachertorte mit Schokoladenschrift bestellt.',
      },
    ]
  ),
  makeScript(
    18,
    'Frau, organisiert & freundlich',
    'Hallo liebe Eltern, hier ist Petra. Ein kurzer Nachtrag zur Klassenfahrt nächste Woche: Der Bus fährt am Montag pünktlich um sieben Uhr dreißig vor dem Schulhof ab. Bitte achten Sie darauf, dass alle Kinder feste Wanderschuhe, eine Regenjacke und ein Lunchpaket für die Hinfahrt dabeihaben. Das Taschengeld sollte zwanzig Euro nicht überschreiten. Bei Fragen erreichen Sie mich noch bis Freitagabend unter dieser Nummer.',
    true,
    [
      {
        prompt: 'Der Bus für die Klassenfahrt fährt am Montag um 7:30 Uhr vor dem Schulhof ab.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Petra nennt Montag, pünktlich 7:30 Uhr vor dem Schulhof als Abfahrt.',
        explanationAr: 'العبارة صحيحة لأن الحافلة تنطلق يوم الإثنين الساعة السابعة والنصف أمام ساحة المدرسة.',
        evidenceQuote: 'Der Bus fährt am Montag pünktlich um sieben Uhr dreißig vor dem Schulhof ab.',
      },
      {
        prompt: 'Jedes Kind soll mindestens fünfzig Euro Taschengeld mitnehmen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Das Taschengeld sollte zwanzig Euro nicht überschreiten.',
        explanationAr: 'العبارة خاطئة لأن مصروف الجيب يجب ألا يتجاوز عشرين يورو.',
        evidenceQuote: 'Das Taschengeld sollte zwanzig Euro nicht überschreiten.',
      },
      {
        prompt: 'Eltern können Petra bei Fragen bis Freitagabend telefonisch erreichen.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Petra ist bei Fragen noch bis Freitagabend unter dieser Nummer erreichbar.',
        explanationAr: 'العبارة صحيحة لأن بيترا متاحة للاستفسارات على هذا الرقم حتى مساء الجمعة.',
        evidenceQuote: 'Bei Fragen erreichen Sie mich noch bis Freitagabend unter dieser Nummer.',
      },
      {
        prompt: 'Welche drei Dinge sollen die Kinder laut Petra unbedingt dabei haben?',
        taskType: 'multiple_choice',
        options: [
          'a) Feste Wanderschuhe, eine Regenjacke und ein Lunchpaket',
          'b) Badesachen, ein Fahrrad und eine Kamera',
          'c) Schulbücher, ein Musikinstrument und einen Regenschirm',
        ],
        correctAnswer: 'a) Feste Wanderschuhe, eine Regenjacke und ein Lunchpaket',
        explanationDe: 'Alle Kinder brauchen feste Wanderschuhe, eine Regenjacke und ein Lunchpaket für die Hinfahrt.',
        explanationAr: 'الإجابة (a) صحيحة لأن الأشياء المطلوبة هي حذاء مشي متين وسترة مطر ووجبة خفيفة للرحلة.',
        evidenceQuote: 'feste Wanderschuhe, eine Regenjacke und ein Lunchpaket für die Hinfahrt',
      },
      {
        prompt: 'Wie hoch darf das Taschengeld höchstens sein?',
        taskType: 'multiple_choice',
        options: [
          'a) 10 Euro',
          'b) 20 Euro',
          'c) 35 Euro',
        ],
        correctAnswer: 'b) 20 Euro',
        explanationDe: 'Das Taschengeld sollte zwanzig Euro nicht überschreiten.',
        explanationAr: 'الإجابة (b) صحيحة لأن الحد الأقصى لمصروف الجيب هو عشرون يورو.',
        evidenceQuote: 'Das Taschengeld sollte zwanzig Euro nicht überschreiten.',
      },
    ]
  ),
  makeScript(
    19,
    'Mann, energiegeladen',
    'Guten Morgen und herzlich willkommen bei Radio Alpenwelle! Es ist sieben Uhr zwanzig, die Straßen sind im ganzen Tal frei und trocken. Nur auf den Bergpässen über eintausendfünfhundert Meter sollten Sie vorsichtig fahren, dort hat es in der Früh noch leicht gefroren. Ab Mittag klettern die Temperaturen dann auf angenehme zwölf Grad. Perfektes Wetter also für einen Spaziergang in der Sonne!',
    true,
    [
      {
        prompt: 'Die Straßen im Tal sind am Morgen frei und trocken.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Laut Radio Alpenwelle sind die Straßen im ganzen Tal frei und trocken.',
        explanationAr: 'العبارة صحيحة لأن الطرق في الوادي مفتوحة وجافة في الصباح.',
        evidenceQuote: 'die Straßen sind im ganzen Tal frei und trocken.',
      },
      {
        prompt: 'Auch auf den hohen Bergpässen über 1500 Metern ist die Fahrbahn völlig eisfrei.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Auf den Bergpässen über 1500 Metern hat es in der Früh leicht gefroren, man soll vorsichtig fahren.',
        explanationAr: 'العبارة خاطئة لأن الممرات الجبلية فوق 1500 متر شهدت تجمداً خفيفاً ويجب القيادة بحذر.',
        evidenceQuote: 'Nur auf den Bergpässen über eintausendfünfhundert Meter sollten Sie vorsichtig fahren, dort hat es in der Früh noch leicht gefroren.',
      },
      {
        prompt: 'Ab Mittag wird es sonnig und bis zu zwölf Grad warm.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Ab Mittag steigen die Temperaturen auf zwölf Grad bei sonnigem Wetter.',
        explanationAr: 'العبارة صحيحة لأن درجات الحرارة ترتفع اعتباراً من الظهر إلى 12 درجة مع طقس مشمس.',
        evidenceQuote: 'Ab Mittag klettern die Temperaturen dann auf angenehme zwölf Grad. Perfektes Wetter also für einen Spaziergang in der Sonne!',
      },
      {
        prompt: 'Wie spät ist es bei dieser Durchsage von Radio Alpenwelle?',
        taskType: 'multiple_choice',
        options: [
          'a) 7:20 Uhr',
          'b) 8:45 Uhr',
          'c) 12:00 Uhr',
        ],
        correctAnswer: 'a) 7:20 Uhr',
        explanationDe: 'Der Moderator nennt die Uhrzeit sieben Uhr zwanzig.',
        explanationAr: 'الإجابة (a) صحيحة لأن الوقت المذكور في البث هو السابعة وعشرون دقيقة صباحاً.',
        evidenceQuote: 'Es ist sieben Uhr zwanzig',
      },
      {
        prompt: 'Ab welcher Höhe sollte man auf den Bergpässen besonders vorsichtig fahren?',
        taskType: 'multiple_choice',
        options: [
          'a) Über 800 Meter',
          'b) Über 1.500 Meter',
          'c) Über 2.500 Meter',
        ],
        correctAnswer: 'b) Über 1.500 Meter',
        explanationDe: 'Die Warnung gilt für Bergpässe über eintausendfünfhundert Meter.',
        explanationAr: 'الإجابة (b) صحيحة لأن التحذير يخص الممرات الجبلية فوق ارتفاع 1500 متر.',
        evidenceQuote: 'auf den Bergpässen über eintausendfünfhundert Meter',
      },
    ]
  ),
  makeScript(
    20,
    'Mann, professionell & freundlich',
    'Guten Tag, hier spricht der Kundenservice vom Möbelhaus Holzwerk. Ihre bestellte Schreibtischlampe und der Bürostuhl sind soeben in unserer Abholstation eingetroffen. Sie können die Ware Montag bis Freitag von neun bis achtzehn Uhr und Samstag bis siebzehn Uhr mit Ihrer Bestellnummer abholen. Bitte fahren Sie dafür direkt zum Seiteneingang auf der Rückseite des Gebäudes. Wir freuen uns auf Ihren Besuch!',
    true,
    [
      {
        prompt: 'Sowohl die Schreibtischlampe als auch der Bürostuhl können ab sofort abgeholt werden.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Beide bestellten Artikel sind in der Abholstation eingetroffen.',
        explanationAr: 'العبارة صحيحة لأن مصباح المكتب وكرسي المكتب وصلا إلى محطة الاستلام.',
        evidenceQuote: 'Ihre bestellte Schreibtischlampe und der Bürostuhl sind soeben in unserer Abholstation eingetroffen.',
      },
      {
        prompt: 'Am Samstag schließt die Abholstation bereits um vierzehn Uhr.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Falsch',
        explanationDe: 'Am Samstag kann man die Ware bis siebzehn Uhr abholen.',
        explanationAr: 'العبارة خاطئة لأن محطة الاستلام تفتح يوم السبت حتى الساعة الخامسة مساءً (17:00).',
        evidenceQuote: 'und Samstag bis siebzehn Uhr mit Ihrer Bestellnummer abholen.',
      },
      {
        prompt: 'Für die Abholung braucht man seine Bestellnummer.',
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        correctAnswer: 'Richtig',
        explanationDe: 'Die Ware kann mit der Bestellnummer abgeholt werden.',
        explanationAr: 'العبارة صحيحة لأنه يجب إحضار رقم الطلب عند الاستلام.',
        evidenceQuote: 'mit Ihrer Bestellnummer abholen.',
      },
      {
        prompt: 'Wo befindet sich die Abholstation beim Möbelhaus Holzwerk?',
        taskType: 'multiple_choice',
        options: [
          'a) Direkt am Haupteingang im ersten Stock',
          'b) Am Seiteneingang auf der Rückseite des Gebäudes',
          'c) In einer separaten Filiale am Bahnhof',
        ],
        correctAnswer: 'b) Am Seiteneingang auf der Rückseite des Gebäudes',
        explanationDe: 'Kundinnen und Kunden sollen direkt zum Seiteneingang auf der Rückseite des Gebäudes fahren.',
        explanationAr: 'الإجابة (b) صحيحة لأن محطة الاستلام تقع عند المدخل الجانبي في الجهة الخلفية للمبنى.',
        evidenceQuote: 'direkt zum Seiteneingang auf der Rückseite des Gebäudes.',
      },
      {
        prompt: 'Wann kann man die Bestellung von Montag bis Freitag abholen?',
        taskType: 'multiple_choice',
        options: [
          'a) Von 9:00 bis 18:00 Uhr',
          'b) Von 10:00 bis 16:00 Uhr',
          'c) Von 8:00 bis 20:00 Uhr',
        ],
        correctAnswer: 'a) Von 9:00 bis 18:00 Uhr',
        explanationDe: 'Montag bis Freitag ist die Abholung von neun bis achtzehn Uhr möglich.',
        explanationAr: 'الإجابة (a) صحيحة لأن أوقات الاستلام من الإثنين إلى الجمعة هي من التاسعة حتى السادسة مساءً.',
        evidenceQuote: 'Montag bis Freitag von neun bis achtzehn Uhr',
      },
    ]
  ),

  // ===================== TEIL 1 (1.21–1.50): Eigenständige, individuelle B1-Hörtexte =====================
  makeScript(
    21,
    'Frau, freundlich & klar – Wetteransage',
    'Hier ist der Wetterbericht zum Wochenendstart: Am Freitagabend ziehen im Westen noch einzelne Wolkenfelder durch, es bleibt aber fast überall trocken. Am Samstag setzt sich landesweit freundliches Frühlingswetter durch, bei Höchstwerten um achtzehn Grad. Erst am Sonntagabend frischt der Wind auf und bringt vereinzelte Regenschauer. Für Ausflüge eignet sich also besonders der Samstag.',
    false
  ),
  makeScript(
    22,
    'Frau, locker & privat',
    'Hallo, hier ist Lisa! Ich wollte nur kurz wegen unseres Nachmittags Bescheid sagen. Meine Straßenbahn hat gerade Verspätung, deshalb bin ich erst gegen halb vier im kleinen Café am Stadtpark. Wenn du schon früher da bist, bestell dir ruhig schon einen Kaffee und such uns einen Platz draußen in der Sonne. Ich bringe auch die Fotos von unserem Ausflug mit. Bis gleich!',
    false
  ),
  makeScript(
    23,
    'Mann, sachlich & freundlich',
    'Guten Tag, hier spricht das Beratungszentrum für Beruf und Weiterbildung. Wir rufen wegen Ihres vereinbarten Beratungsgesprächs am Mittwoch um elf Uhr an. Bitte bringen Sie zum Termin Ihren aktuellen Lebenslauf sowie Kopien Ihrer letzten Zeugnisse mit. Unser Büro befindet sich im zweiten Stock, Zimmer zweihundertzehn. Sollten Sie den Termin nicht wahrnehmen können, rufen Sie uns bitte spätestens am Dienstag an.',
    false
  ),
  makeScript(
    24,
    'Frau, lebendig – Lokalradio',
    'Ein Tipp für alle Radfahrerinnen und Radfahrer: Morgen findet von zehn bis siebzehn Uhr der große Fahrradtag in der Innenstadt statt. Auf dem Rathausplatz gibt es einen kostenlosen Sicherheitscheck für Bremsen und Licht sowie einen kleinen Gebrauchtmarkt für Kinderfahrräder. Außerdem bleiben mehrere Straßen im Zentrum den ganzen Tag für Autos gesperrt. Kommen Sie am besten direkt mit dem Rad vorbei!',
    false
  ),
  makeScript(
    25,
    'Mann, klar & informativ – Wetterbericht',
    'Und nun zum Wetterbericht für Tirol: Im Inntal hält sich am Vormittag noch leichter Nebel, der sich aber bis elf Uhr auflöst. Auf den Bergen über zweitausend Meter scheint schon ab der Früh die Sonne bei milden sechs Grad. Am Nachmittag ziehen aus Süden harmlose Schleierwolken auf, Niederschlag ist aber bis in die Nacht hinein nicht zu erwarten. Beste Bedingungen also für eine Bergtour.',
    false
  ),
  makeScript(
    26,
    'Mann, locker & privat',
    'Hi, hier ist Markus! Ich bin gerade aus dem Training gekommen und habe gesehen, dass du angerufen hast. Wegen unserer Fahrgemeinschaft am Freitag: Mein Auto ist rechtzeitig aus der Werkstatt zurück, wir können also wie geplant um sieben Uhr fünfzehn bei mir starten. Nimm dir am besten eine warme Jacke mit, im Bürogebäude funktioniert die Heizung momentan noch nicht richtig. Bis morgen!',
    false
  ),
  makeScript(
    27,
    'Frau, klar – Zugdurchsage',
    'Sehr geehrte Fahrgäste, herzlich willkommen im Railjet aus Salzburg Richtung Wien Hauptbahnhof. Wegen einer kurzfristigen Baustelle zwischen Linz und St. Pölten erreichen wir unseren Zielbahnhof heute voraussichtlich zwölf Minuten später. Alle wichtigen Anschlusszüge Richtung Graz und Flughafen werden jedoch erreicht. Unser Bordbistro in Wagen fünfundzwanzig ist weiterhin für Sie geöffnet. Wir danken für Ihr Verständnis.',
    false
  ),
  makeScript(
    28,
    'Mann, ruhig & deutlich',
    'Guten Tag, hier informiert das Rote Kreuz über den Kurs ‚Erste Hilfe im Alltag‘. Der nächste Wochenendkurs findet am Samstag und Sonntag jeweils von neun bis sechzehn Uhr in unserem Ausbildungszentrum statt. Vorkenntnisse sind nicht erforderlich, die Kursgebühr beträgt fünfundvierzig Euro inklusive Übungsmaterial und Teilnahmebestätigung. Es sind noch vier freie Plätze verfügbar – melden Sie sich gerne telefonisch oder online an.',
    false
  ),
  makeScript(
    29,
    'Frau, freundlich & geschäftlich – Mobilbox',
    'Hallo, hier ist Kathrin aus der Personalabteilung. Ich spreche dir kurz auf die Mobilbox wegen unserer Teambesprechung morgen. Da unser Projektleiter erst um zehn Uhr aus Linz ankommt, verschieben wir das Treffen von neun Uhr auf zehn Uhr dreißig in Besprechungsraum B. Bring bitte die aktuelle Monatsübersicht mit. Falls du da einen anderen Termin hast, schreib mir kurz eine E-Mail. Danke!',
    false
  ),
  makeScript(
    30,
    'Mann, ruhig & sachlich – Anrufbeantworter',
    'Guten Tag, hier spricht Herr Novak von der Hausverwaltung. Am kommenden Donnerstag zwischen acht Uhr und elf Uhr überprüft ein Techniker in allen Wohnungen unseres Hauses die Heizungsventile und Wasserzähler. Bitte stellen Sie sicher, dass jemand in Ihrer Wohnung ist oder hinterlegen Sie einen Ersatzschlüssel bei einer Vertrauensperson im Haus. Bei Rückfragen erreichen Sie unser Büro werktags bis sechzehn Uhr.',
    false
  ),
  makeScript(
    31,
    'Frau, klar & deutlich – Lautsprecherdurchsage',
    'Achtung, eine wichtige Lautsprecherdurchsage im Einkaufszentrum: Ein kleiner blauer Kinderrucksack mit einem gelben Schlüsselanhänger wurde vor wenigen Minuten im ersten Obergeschoss in der Nähe der Buchhandlung gefunden. Der Rucksack kann ab sofort an der Information im Erdgeschoss beim Haupteingang abgeholt werden. Außerdem weisen wir darauf hin, dass unsere Geschäfte heute bis zwanzig Uhr für Sie geöffnet sind.',
    false
  ),
  makeScript(
    32,
    'Mann, direkt & freundlich – Anrufbeantworter',
    'Grüß Gott, hier ist die Kfz-Werkstatt Sommer. Wir rufen wegen Ihres Wagens an: Die jährliche Inspektion und der Wechsel auf Winterreifen sind bereits abgeschlossen, die Bremsen sind in einwandfreiem Zustand. Sie können das Auto heute bis achtzehn Uhr oder morgen ab sieben Uhr dreißig abholen. Die Rechnung liegt an der Kasse bereit und kann bar oder mit Karte bezahlt werden.',
    false
  ),
  makeScript(
    33,
    'Frau, lebhaft – Radiohinweis',
    'Hier noch ein wichtiger Hinweis im Radio für alle Besucherinnen und Besucher des Stadtbades: Wegen Wartungsarbeiten an der Wassertechnik bleibt das große Sportbecken am morgigen Dienstag ganztägig geschlossen. Der Saunabereich sowie das kleine Kinderbecken sind davon nicht betroffen und öffnen wie gewohnt um neun Uhr. Ab Mittwochmorgen steht das gesamte Hallenbad wieder ohne Einschränkungen zur Verfügung.',
    false
  ),
  makeScript(
    34,
    'Mann, sachlich – Radioinformation',
    'Eine kurze Information im Radio für alle Bibliotheksnutzerinnen und -nutzer: Die Stadtbibliothek verlängert ab dieser Woche ihre Öffnungszeiten am Donnerstag bis einundzwanzig Uhr. Neu ist außerdem ein kostenfreier Ausleihservice für digitale E-Books und Hörbücher über den regulären Bibliotheksausweis. Am kommenden Samstag findet um elf Uhr eine kurze Einführung für alle Interessierten statt.',
    false
  ),
  makeScript(
    35,
    'Frau, warm & organisiert – Anrufbeantworter',
    'Guten Tag, hier spricht das Büro der Volkshochschule. Vielen Dank für Ihre Anmeldung zum Deutsch-Konversationskurs am Abend. Die Mindestteilnehmerzahl wurde erreicht, der Kurs startet also wie geplant nächsten Dienstag um achtzehn Uhr fünfzehn. Bitte bringen Sie zum ersten Abend nur Schreibzeug mit; die Arbeitsblätter werden im Kurs kostenlos verteilt. Wir freuen uns auf Sie!',
    false
  ),
  makeScript(
    36,
    'Mann, klar & einladend – Messedurchsage',
    'Liebe Messebesucherinnen und -besucher, willkommen auf der Berufsinformationsmesse in Halle drei! In zehn Minuten beginnt auf der Hauptbühne im Bereich B ein Vortrag zum Thema ‚Duale Ausbildung und Pflegeberufe in Österreich und Deutschland‘. Im Anschluss stehen Beraterinnen und Berater an Stand zwölf für persönliche Fragen zur Verfügung. Alle Infobroschüren erhalten Sie dort kostenfrei.',
    false
  ),
  makeScript(
    37,
    'Frau, freundlich – Radioprogramm',
    'Und jetzt noch ein Programmhinweis im Radio für heute Abend: Um zwanzig Uhr fünfzehn senden wir eine spannende Reportage über junge Menschen, die nach einer Ausbildung einen eigenen Handwerksbetrieb gegründet haben. Direkt danach um einundzwanzig Uhr können Sie live im Studio anrufen und unsere Studiogäste nach ihren Erfahrungen fragen. Einschalten lohnt sich!',
    false
  ),
  makeScript(
    38,
    'Mann, schnell & präzise – Verkehrsdurchsage',
    'Achtung, eine aktuelle Verkehrsdurchsage im Radio: Auf der Westautobahn Richtung Salzburg ist nach einem kleinen Auffahrunfall bei St. Valentin derzeit nur die linke Fahrspur frei. Es hat sich bereits ein Rückstau von rund vier Kilometern gebildet. Der Abschleppdienst ist schon vor Ort, die Sperre dürfte in etwa dreißig Minuten aufgehoben sein. Bitte bilden Sie eine Rettungsgasse!',
    false
  ),
  makeScript(
    39,
    'Frau, ruhig & klar – Praxis-Anrufbeantworter',
    'Sie sind verbunden mit der Gemeinschaftspraxis Doktor Lindner und Doktor Baumgartner. Unsere Praxis ist derzeit wegen Fortbildung bis einschließlich Donnerstag geschlossen. Ab Freitagmorgen um acht Uhr sind wir wieder wie gewohnt für Sie da. In dringenden medizinischen Fällen wenden Sie sich bitte an die Vertretungspraxis Doktor Hofer in der Bahnhofstraße vierzehn oder rufen Sie den ärztlichen Bereitschaftsdienst.',
    false
  ),
  makeScript(
    40,
    'Mann, deutlich – Busdurchsage',
    'Liebe Fahrgäste der Buslinie vierzehn, bitte beachten Sie eine kurze Änderung auf unserer Strecke: Wegen einer Baustelle in der Gartenstraße kann die Haltestelle Stadtmuseum heute nicht angefahren werden. Unser Bus hält stattdessen an der Ersatzhaltestelle vor der Apotheke am Südplatz, etwa zweihundert Meter weiter. Alle folgenden Haltestellen bis zum Hauptbahnhof werden wieder planmäßig bedient.',
    false
  ),
  makeScript(
    41,
    'Frau, lebendig – Radio Graz',
    'Und hier noch eine wichtige Radio-Information für alle Besucherinnen und Besucher des Konzerts heute Abend in der Stadthalle Graz: Der Einlass beginnt bereits um achtzehn Uhr dreißig, das Konzert startet pünktlich um zwanzig Uhr. Da rund um die Halle nur wenige Parkplätze frei sind, gilt Ihre Eintrittskarte ab siebzehn Uhr kostenlos als Fahrschein für Straßenbahn und Bus im gesamten Stadtgebiet.',
    false
  ),
  makeScript(
    42,
    'Mann, herzlich & privat',
    'Hey, hier sind Tom und Lea! Wir stehen gerade vor dem neuen Möbelhaus und wollten kurz fragen, ob wir dir die versprochenen Umzugskartons gleich heute Abend um neunzehn Uhr vorbeibringen können. Wir haben zwölf stabile Kartons und Klebeband besorgt. Morgen Vormittag sind wir leider unterwegs, deshalb wäre uns heute Abend am liebsten. Gib uns kurz Bescheid, ob du da bist!',
    false
  ),
  makeScript(
    43,
    'Frau, freundlich – Radiodurchsage',
    'Liebe Hörerinnen und Hörer, noch eine kurze Durchsage im Radio für alle Naturfreunde: Am kommenden Sonntag lädt die Stadtgärtnerei zum großen Pflanzentag im Botanischen Park ein. Zwischen zehn und sechzehn Uhr gibt es kostenlose Vorträge über Balkongemüse und wassersparendes Gießen. Außerdem können alte Blumentöpfe gegen frische Kräuterpflanzen eingetauscht werden.',
    false
  ),
  makeScript(
    44,
    'Mann, sachlich – Anrufbeantworter Post/Paket',
    'Guten Tag, hier spricht Ihr Paketshop in der Hauptstraße sieben. Für Sie wurde heute Vormittag ein versichertes Paket aus München bei uns abgegeben, da Sie zu Hause nicht angetroffen wurden. Sie können die Sendung innerhalb von sieben Werktagen mit Ihrem Lichtbildausweis abholen. Wir haben Montag bis Freitag von acht bis achtzehn Uhr und Samstag bis dreizehn Uhr geöffnet.',
    false
  ),
  makeScript(
    45,
    'Frau, klar & fröhlich – Wetterbericht',
    'Hier kommt der Wetterbericht für das Wochenende: Am Samstag erwartet uns wechselhaftes Wetter mit Wolken, kurzen sonnigen Phasen und leichten Schauern am Nachmittag bei rund fünfzehn Grad. Am Sonntag dreht der Wind auf Süd, es wird deutlich wärmer und weitgehend sonnig mit bis zu einundzwanzig Grad. Die richtige Wahl für eine Wanderung ist dieses Mal also eindeutig der Sonntag.',
    false
  ),
  makeScript(
    46,
    'Frau, ruhig & international – Flughafendurchsage',
    'Achtung, eine wichtige Durchsage am Flughafen für alle Passagiere des Fluges LH zweihundertzehn nach Frankfurt: Bitte beachten Sie eine Gate-Änderung. Ihr Flug startet heute nicht von Gate B vierzehn, sondern von Gate C sieben. Das Boarding beginnt in zwanzig Minuten um elf Uhr fünfundvierzig. Bitte halten Sie Ihren Reisepass und Ihre Bordkarte bereit. Wir wünschen Ihnen einen angenehmen Flug!',
    false
  ),
  makeScript(
    47,
    'Mann, lebhaft – Radiodurchsage Kultur',
    'Noch eine Durchsage im Radio zum Abschluss dieser Stunde: Das Sommerfest in der Altstadt geht heute Abend in die zweite Runde. Auf dem Hauptplatz spielen ab neunzehn Uhr regionale Bands bei freiem Eintritt. Damit alle entspannt nach Hause kommen, fahren die städtischen Nachtbusse heute ausnahmsweise im halbstündigen Takt bis zwei Uhr morgens.',
    false
  ),
  makeScript(
    48,
    'Frau, warm & höflich – Restaurant-Anrufbeantworter',
    'Grüß Gott, hier spricht das Gasthaus Lindenhof. Wir rufen wegen Ihrer Tischreservierung für sechs Personen am Freitagabend um neunzehn Uhr an. Da für Freitagabend Regen angekündigt ist, haben wir für Sie statt auf der Terrasse vorsorglich einen schönen Tisch in unserem Wintergarten reserviert. Bitte rufen Sie uns kurz an, falls sich die Personenanzahl noch ändert. Wir freuen uns auf Sie!',
    false
  ),
  makeScript(
    49,
    'Mann, professionell & freundlich – Bewerbungs-Anrufbeantworter',
    'Guten Tag, hier spricht Herr Seidl von der Firma GrünTech in Linz. Vielen Dank für Ihre Bewerbung und Ihre vollständigen Unterlagen. Wir möchten Sie gerne nächste Woche Dienstag um vierzehn Uhr zu einem persönlichen Vorstellungsgespräch in unser Haus einladen. Bitte melden Sie sich am Empfang im Erdgeschoss und fragen Sie nach Frau Reiner. Bestätigen Sie den Termin bitte kurz per E-Mail oder Telefon.',
    false
  ),
  makeScript(
    50,
    'Frau, locker & fröhlich – Mobilbox',
    'Hallo, ich bin es noch mal auf deiner Mobilbox wegen unserer Wanderung am Sonntag! Ich habe gerade den Fahrplan geprüft: Der Regionalzug Richtung Semmering fährt schon um acht Uhr zwanzig von Gleis fünf ab. Treffen wir uns am besten um acht Uhr vor der Bäckerei in der Bahnhofshalle, dann können wir noch schnell etwas Proviant kaufen. Ruf mich heute Abend kurz an, bis bald!',
    false
  ),
];

export const OESD_B1_HOEREN_SCRIPTS_BY_ID: Readonly<Record<string, OesdB1HoerenScriptEntry>> =
  Object.fromEntries(TEIL_1_SCRIPTS_LIST.map((entry) => [entry.id, entry]));

export function getOesdB1HoerenScriptById(topicId: string): OesdB1HoerenScriptEntry | null {
  return OESD_B1_HOEREN_SCRIPTS_BY_ID[topicId] ?? null;
}
