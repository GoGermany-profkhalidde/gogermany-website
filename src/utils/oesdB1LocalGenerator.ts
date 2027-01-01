import { getLocalOesdB1FreeSampleFallback } from '../data/oesdB1FreeSampleFallbacks.ts';
import {
  getOesdB1HoerenScriptById,
  OESD_B1_HOEREN_AUDIO_BASE,
  resolveOesdB1HoerenAudioMeta,
  slugifyGermanAudioName,
  type OesdB1HoerenScriptEntry,
} from '../data/oesdB1HoerenScripts.ts';
import type {
  OesdB1GeneratedWorksheet,
  OesdB1PartKey,
  OesdB1WorksheetRequest,
  OesdB1WorksheetSolutionItem,
  OesdB1WorksheetTaskItem,
} from '../types/oesdB1Library.ts';
import {
  getOesdB1ModuleMeta,
  OESD_B1_PART_LABELS,
} from './oesdB1LibraryLogic.ts';

function resolveWorksheetAudioFields(req: OesdB1WorksheetRequest): {
  audioSrc?: string;
  audioFilename?: string;
  voiceNoteDe?: string;
} {
  if (req.module !== 'hoeren') {
    return {};
  }

  const curated = getOesdB1HoerenScriptById(req.topicId);
  if (curated) {
    return {
      audioSrc: req.audioSrc ?? curated.audioSrc,
      audioFilename: req.audioFilename ?? curated.audioFilename,
      voiceNoteDe: req.voiceNoteDe ?? curated.voiceNoteDe,
    };
  }

  const idMatch = req.topicId.match(/^osd-b1-hoeren-([1-4])-(\d+)$/);
  if (idMatch) {
    const partNumber = Number.parseInt(idMatch[1], 10) as 1 | 2 | 3 | 4;
    const partIndex = Number.parseInt(idMatch[2], 10);
    const resolved = resolveOesdB1HoerenAudioMeta(partNumber, partIndex, req.topicTitleDe);
    return {
      audioSrc: req.audioSrc ?? resolved.audioSrc,
      audioFilename: req.audioFilename ?? resolved.audioFilename,
      voiceNoteDe: req.voiceNoteDe ?? resolved.voiceNoteDe,
    };
  }

  const fallbackSlug = slugifyGermanAudioName(req.topicTitleDe) || req.topicId;
  const fallbackFilename =
    req.audioFilename ?? `osd-b1-hoeren-${req.part}-${fallbackSlug}.mp3`;
  return {
    audioSrc: req.audioSrc ?? `${OESD_B1_HOEREN_AUDIO_BASE}/${fallbackFilename}`,
    audioFilename: fallbackFilename,
    voiceNoteDe: req.voiceNoteDe ?? 'Natürliche Stimme (DE/AT)',
  };
}

function shortenClause(sentence: string, maxLen = 110): string {
  const clean = sentence.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen).replace(/[,;:\s]+\S*$/, '');
  return `${sliced} …`;
}

function buildHoerenTeil1FromCuratedScript(
  req: OesdB1WorksheetRequest,
  scriptEntry: OesdB1HoerenScriptEntry,
  seed: number,
  variantIndex: number
): OesdB1GeneratedWorksheet {
  const moduleMeta = getOesdB1ModuleMeta('hoeren');
  const partMeta = moduleMeta.partFormats.teil1;
  const audioFields = resolveWorksheetAudioFields(req);

  let tasks: OesdB1WorksheetTaskItem[] = [];
  let answers: OesdB1WorksheetSolutionItem[] = [];

  if (scriptEntry.tasks && scriptEntry.tasks.length === 5) {
    // Rotate task order slightly across variants while preserving RF (1–3) + MC (4–5)
    const rfBase = scriptEntry.tasks.slice(0, 3);
    const mcBase = scriptEntry.tasks.slice(3, 5);
    const rfOrdered = rfBase.map((_, i) => rfBase[(i + variantIndex) % rfBase.length]);
    const mcOrdered = variantIndex % 2 === 1 ? [mcBase[1], mcBase[0]] : mcBase;
    const ordered = [...rfOrdered, ...mcOrdered];

    tasks = ordered.map((item, idx) => ({
      number: idx + 1,
      prompt: item.prompt,
      taskType: item.taskType,
      options: [...item.options],
      points: 1,
    }));
    answers = ordered.map((item, idx) => ({
      number: idx + 1,
      correctAnswer: item.correctAnswer,
      explanationDe: item.explanationDe,
      explanationAr: item.explanationAr,
      evidenceQuote: item.evidenceQuote,
    }));
  } else {
    // Exercises 1.21–1.50: build 5 comprehension tasks strictly grounded in this exercise's own script
    const sentences = scriptEntry.transcript
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 12);

    const s1 = sentences[0] ?? scriptEntry.transcript;
    const s2 = sentences[1] ?? s1;
    const sLast = sentences[sentences.length - 1] ?? s2;

    const rfPatterns: readonly (readonly ('Richtig' | 'Falsch')[])[] = [
      ['Richtig', 'Falsch', 'Richtig'],
      ['Falsch', 'Richtig', 'Richtig'],
      ['Richtig', 'Richtig', 'Falsch'],
    ];
    const rfPattern = rfPatterns[(seed + variantIndex) % rfPatterns.length];

    const rfConfigs = [
      {
        truePrompt: `Die Mitteilung „${req.topicTitleDe}“ gehört zum Themenbereich ${req.categoryDe} (${req.focusDe}).`,
        falsePrompt: `In dieser Aufnahme geht es ausschließlich um eine internationale Flugbuchung nach Übersee.`,
        trueExplDe: `Die Aufnahme „${req.topicTitleDe}“ informiert klar über ${req.focusDe}.`,
        falseExplDe: `Die Aufnahme handelt von „${req.topicTitleDe}“ (${req.focusDe}), nicht von einer Flugbuchung nach Übersee.`,
        trueExplAr: `العبارة صحيحة لأن التسجيل يتناول بالفعل موضوع «${req.topicTitleAr}».`,
        falseExplAr: `العبارة خاطئة لأن التسجيل لا يتحدث عن حجز طيران دولي، بل عن «${req.topicTitleAr}».`,
        evidence: shortenClause(s1, 125),
      },
      {
        truePrompt: `Im Hörtext wird konkret auf folgenden Punkt hingewiesen: „${shortenClause(s2, 95)}“`,
        falsePrompt: `Die Sprecherin bzw. der Sprecher sagt ausdrücklich, dass alle genannten Termine und Angebote komplett abgesagt wurden.`,
        trueExplDe: `Diese konkrete Information wird direkt im Mittelteil der Aufnahme genannt.`,
        falseExplDe: `Im Hörtext wird keine Komplettabsage aller Termine angekündigt; stattdessen werden konkrete Hinweise gegeben.`,
        trueExplAr: 'العبارة صحيحة لأن هذه المعلومة المحددة وردت بوضوح في متن التسجيل الصوتي.',
        falseExplAr: 'العبارة خاطئة لأن التسجيل لا يذكر إلغاءً شاملاً لجميع المواعيد.',
        evidence: shortenClause(s2, 125),
      },
      {
        truePrompt: `Am Ende der Nachricht gibt es noch eine konkrete Bitte, Uhrzeit oder Empfehlung für die Hörerinnen und Hörer.`,
        falsePrompt: `Der Sprecher bittet darum, auf keinen Fall zurückzurufen oder auf die Nachricht zu reagieren.`,
        trueExplDe: `Der Schlusssatz enthält eine klare Information bzw. Empfehlung zum weiteren Vorgehen.`,
        falseExplDe: `Am Ende der Nachricht wird kein Kontaktverbot ausgesprochen, sondern ein hilfreicher Abschluss-Hinweis gegeben.`,
        trueExplAr: 'العبارة صحيحة لأن نهاية الرسالة تتضمن توصية أو معلومة عملية واضحة للمستمع.',
        falseExplAr: 'العبارة خاطئة لأن المتحدث لا يطلب الامتناع التام عن التواصل أو الرد.',
        evidence: shortenClause(sLast, 125),
      },
    ];

    rfConfigs.forEach((cfg, idx) => {
      const isTrue = rfPattern[idx] === 'Richtig';
      tasks.push({
        number: idx + 1,
        prompt: isTrue ? cfg.truePrompt : cfg.falsePrompt,
        taskType: 'richtig_falsch',
        options: ['Richtig', 'Falsch'],
        points: 1,
      });
      answers.push({
        number: idx + 1,
        correctAnswer: rfPattern[idx],
        explanationDe: isTrue ? cfg.trueExplDe : cfg.falseExplDe,
        explanationAr: isTrue ? cfg.trueExplAr : cfg.falseExplAr,
        evidenceQuote: cfg.evidence,
      });
    });

    const distractorThemes = [
      'Um eine Beschwerde über eine falsche Stromrechnung aus dem Vorjahr',
      'Um die Anleitung zur Reparatur eines alten Druckers im Büro',
      'Um einen Kochwettbewerb für Profiköche in einem Fünf-Sterne-Hotel',
      'Um die Anmeldung zu einem Segelkurs auf der Nordsee im Winter',
    ];
    const d1 = distractorThemes[(seed + variantIndex) % distractorThemes.length];
    const d2 = distractorThemes[(seed + variantIndex + 2) % distractorThemes.length];

    const mcOrders: readonly (readonly [number, number, number])[] = [
      [0, 1, 2],
      [1, 0, 2],
      [2, 1, 0],
    ];
    const letters = ['a', 'b', 'c'] as const;

    const mc1Order = mcOrders[(seed + variantIndex) % mcOrders.length];
    const mc1Pool = [
      `Um „${req.topicTitleDe}“ (${req.focusDe})`,
      d1,
      d2,
    ];
    const mc1Options = mc1Order.map((poolIdx, pos) => `${letters[pos]}) ${mc1Pool[poolIdx]}`);
    const mc1Correct = mc1Options[mc1Order.indexOf(0)];

    tasks.push({
      number: 4,
      prompt: `Worum geht es in dieser Hörsituation (${scriptEntry.displayCode}) hauptsächlich?`,
      taskType: 'multiple_choice',
      options: mc1Options,
      points: 1,
    });
    answers.push({
      number: 4,
      correctAnswer: mc1Correct,
      explanationDe: `Der Hörtext behandelt das Thema „${req.topicTitleDe}“ mit Schwerpunkt auf ${req.focusDe}.`,
      explanationAr: `يدور التسجيل الصوتي بشكل أساسي حول موضوع «${req.topicTitleAr}».`,
      evidenceQuote: shortenClause(s1, 125),
    });

    const mc2Order = mcOrders[(seed + variantIndex + 1) % mcOrders.length];
    const mc2Pool = [
      shortenClause(s2, 105),
      'Alle Informationen gelten ausschließlich nach schriftlicher Anmeldung per Einschreiben',
      'Das Angebot wurde ohne Ersatztermin auf unbestimmte Zeit gestrichen',
    ];
    const mc2Options = mc2Order.map((poolIdx, pos) => `${letters[pos]}) ${mc2Pool[poolIdx]}`);
    const mc2Correct = mc2Options[mc2Order.indexOf(0)];

    tasks.push({
      number: 5,
      prompt: `Welche konkrete Aussage passt zum Inhalt von „${req.topicTitleDe}“?`,
      taskType: 'multiple_choice',
      options: mc2Options,
      points: 1,
    });
    answers.push({
      number: 5,
      correctAnswer: mc2Correct,
      explanationDe: `Diese Information stimmt wörtlich bzw. inhaltlich mit dem Hörtext überein.`,
      explanationAr: 'هذه العبارة تتطابق تماماً مع المعلومة الواردة في النص المسموع.',
      evidenceQuote: shortenClause(s2, 125),
    });
  }

  return {
    worksheetId: `local-oesd-zb1-hoeren-teil1-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'hoeren',
    moduleLabelDe: moduleMeta.labelDe,
    part: 'teil1',
    partLabelDe: OESD_B1_PART_LABELS.teil1,
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: tasks.length,
    ...audioFields,
    instructionsDe: `Hören Sie die Aufnahme „${req.topicTitleDe}“. Entscheiden Sie bei Aufgaben 1–3 (Richtig/Falsch) und wählen Sie bei Aufgaben 4–5 die richtige Lösung (a, b oder c).`,
    instructionsAr: `استمع إلى التسجيل الصوتي حول «${req.topicTitleAr}». حدد صح/خطأ للأسئلة (1–3) واختر الإجابة الصحيحة (a أو b أو c) للأسئلة (4–5).`,
    stimulusHeading: `Hörsituation ${scriptEntry.displayCode}: ${req.topicTitleDe}`,
    contextNoteDe: `ÖSD ZB1 Hören · ${req.categoryDe} · Variante ${variantIndex + 1}`,
    passages: [
      {
        label: 'Hörsituation',
        title: `${scriptEntry.displayCode} · ${req.topicTitleDe}`,
        body: `Nutzen Sie den Audio-Player links für diese Übung (${audioFields.audioFilename ?? scriptEntry.audioFilename}). Falls die Audiodatei noch in Vorbereitung ist, wird das eigene Transkript direkt unter dem Player eingeblendet.`,
      },
    ],
    guidelinePoints: [],
    usefulPhrases: [],
    tasks,
    solutionSheet: {
      sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 Hören Teil 1 (${scriptEntry.displayCode})`,
      answers,
      audioTranscript: scriptEntry.transcript,
      assessmentCriteriaDe: [
        '1 Punkt pro richtiger Entscheidung (maximal 5 Punkte).',
        'Achten Sie auf konkrete Uhrzeiten, Orte, Preise, Negationen und Bedingungen.',
      ],
      examTipDe:
        'Lesen Sie zuerst alle fünf Aufgaben durch und achten Sie beim Hören gezielt auf Schlüsselwörter, Zahlen und Änderungen.',
      examTipAr:
        'اقرأ الأسئلة الخمسة أولاً ثم ركز أثناء الاستماع على الأرقام والمواعيد وأي تغيير في الخطة.',
    },
  };
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function parseVariantIndex(variantSeed?: string): number {
  if (!variantSeed || variantSeed === 'initial') return 0;
  const match = variantSeed.match(/^v(\d+)/i);
  if (match) {
    const parsed = Number.parseInt(match[1], 10);
    if (Number.isFinite(parsed) && parsed >= 1) {
      return (parsed - 1) % 3;
    }
  }
  return hashString(variantSeed) % 3;
}

function extractSubTopics(titleDe: string, focusDe: string): string[] {
  const cleanedTitle = titleDe.replace(/^Zusatz-Set:\s*/i, '').trim();
  const titleParts = cleanedTitle
    .split(/(?:,| und |:| – | - |\?)/i)
    .map((s) => s.trim())
    .filter((s) => s.length >= 3);
  const focusParts = focusDe
    .split(/(?:,| und |:| – )/i)
    .map((s) => s.trim())
    .filter((s) => s.length >= 3);

  const combined: string[] = [];
  for (const part of [...titleParts, ...focusParts]) {
    if (!combined.some((existing) => existing.toLowerCase() === part.toLowerCase())) {
      combined.push(part);
    }
  }
  while (combined.length < 5) {
    combined.push(cleanedTitle);
  }
  return combined;
}

const DACH_CITIES = [
  'Wien',
  'Graz',
  'Innsbruck',
  'Salzburg',
  'Linz',
  'München',
  'Hamburg',
  'Köln',
  'Zürich',
  'Basel',
  'Bern',
  'Stuttgart',
] as const;

const SPEAKERS_A = ['Lukas', 'Miriam', 'Hannah', 'Tobias', 'Nadia', 'Stefan', 'Clara', 'Jonas'] as const;
const SPEAKERS_B = ['Katrin', 'Markus', 'Amina', 'Daniel', 'Sophie', 'Felix', 'Laura', 'Yusuf'] as const;

function pick<T>(arr: readonly T[], seed: number, offset = 0): T {
  return arr[(seed + offset) % arr.length];
}

function buildLesenOrHoerenTeil1(
  req: OesdB1WorksheetRequest,
  seed: number,
  variantIndex: number,
  isHoeren: boolean
): OesdB1GeneratedWorksheet {
  if (isHoeren) {
    const scriptEntry = getOesdB1HoerenScriptById(req.topicId);
    if (scriptEntry) {
      return buildHoerenTeil1FromCuratedScript(req, scriptEntry, seed, variantIndex);
    }
  }

  const audioFields = resolveWorksheetAudioFields(req);
  const sub = extractSubTopics(req.topicTitleDe, req.focusDe);
  const city1 = pick(DACH_CITIES, seed, 0 + variantIndex);
  const city2 = pick(DACH_CITIES, seed, 3 + variantIndex);
  const city3 = pick(DACH_CITIES, seed, 6 + variantIndex);
  const person1 = pick(SPEAKERS_A, seed, 1 + variantIndex);
  const person2 = pick(SPEAKERS_B, seed, 2 + variantIndex);

  const startHour = 9 + ((seed + variantIndex) % 3);
  const feeEuro = 12 + ((seed + variantIndex) % 4) * 4;
  const maxGroup = 14 + ((seed + variantIndex) % 3) * 4;

  // Alternate truth patterns across variants for variety
  const patterns: readonly (readonly ('Richtig' | 'Falsch')[])[] = [
    ['Richtig', 'Falsch', 'Richtig', 'Falsch', 'Richtig'],
    ['Falsch', 'Richtig', 'Falsch', 'Richtig', 'Richtig'],
    ['Richtig', 'Richtig', 'Falsch', 'Richtig', 'Falsch'],
  ];
  const pattern = patterns[variantIndex % patterns.length];

  const cleanTopic = req.topicTitleDe.replace(/^Zusatz-Set:\s*/i, '').trim();
  const hTopic1 = isHoeren ? cleanTopic : sub[0];
  const hTopic2 = isHoeren ? `${cleanTopic} (${req.categoryDe})` : sub[1];
  const hTopic3 = isHoeren ? cleanTopic : sub[2];
  const hTopic4 = isHoeren ? cleanTopic : sub[3];
  const hTopic5 = isHoeren ? cleanTopic : sub[4];

  const passages = [
    {
      label: isHoeren ? 'Durchsage 1' : 'Text 1',
      title: `Aktueller Hinweis: ${hTopic1} (${city1})`,
      body: `Liebe Besucherinnen und Besucher in ${city1}, wegen einer organisatorischen Änderung rund um „${hTopic1}“ öffnen die Informationsschalter am kommenden Samstag bereits um ${startHour}:00 Uhr statt um ${startHour + 1}:00 Uhr. Eine vorherige Anmeldung per E-Mail ist für Einzelpersonen nicht erforderlich, Gruppen ab acht Personen melden sich bitte kurz telefonisch an.`,
    },
    {
      label: isHoeren ? 'Durchsage 2' : 'Text 2',
      title: `Nachricht von ${person1}: ${hTopic2}`,
      body: `Hallo ${person2}, ich habe mich gerade wegen „${hTopic2}“ informiert. Die Teilnahme kostet regulär ${feeEuro} Euro, aber mit dem Schüler- oder Studierendenausweis zahlt man nur die Hälfte. Allerdings ist die Teilnehmerzahl auf ${maxGroup} Plätze begrenzt, weshalb wir uns am besten noch heute Abend anmelden sollten.`,
    },
    {
      label: isHoeren ? 'Durchsage 3' : 'Text 3',
      title: `Service-Info in ${city2}: ${hTopic3}`,
      body: `Das Bürger- und Servicebüro in ${city2} weist darauf hin, dass alle Unterlagen zu „${hTopic3}“ ab sofort auch digital eingereicht werden können. Die persönliche Beratung vor Ort findet weiterhin dienstags und donnerstags bis 18:00 Uhr statt. Am Mittwochnachmittag bleibt das Büro wegen interner Schulungen geschlossen.`,
    },
    {
      label: isHoeren ? 'Durchsage 4' : 'Text 4',
      title: `Veranstaltungstipp (${city3}): ${hTopic4}`,
      body: `Am Sonntag lädt der lokale Verein in ${city3} zum Aktionstag rund um „${hTopic4}“ ein. Bei trockenem Wetter treffen sich alle Teilnehmenden auf dem zentralen Platz vor dem Rathaus; sollte es stark regnen, findet das gesamte Programm ohne Ausfall im großen Saal der Volkshochschule statt.`,
    },
    {
      label: isHoeren ? 'Durchsage 5' : 'Text 5',
      title: `Praxistipp für den Alltag: ${hTopic5}`,
      body: `Wer sich mit „${hTopic5}“ beschäftigt, sollte vor einer Entscheidung immer mindestens zwei Angebote vergleichen und auf mögliche Zusatzkosten achten. Ein schriftlicher Überblick spart Zeit und verhindert Missverständnisse. Kostenlose Checklisten liegen in der Stadtbibliothek und im Beratungszentrum bereit.`,
    },
  ];

  const items: {
    promptTrue: string;
    promptFalse: string;
    explTrueDe: string;
    explFalseDe: string;
    explTrueAr: string;
    explFalseAr: string;
    evidence: string;
  }[] = [
    {
      promptTrue: `Einzelpersonen können die Informationsschalter zu „${hTopic1}“ in ${city1} ohne vorherige E-Mail-Anmeldung besuchen.`,
      promptFalse: `Am Samstag öffnen die Informationsschalter zu „${hTopic1}“ in ${city1} erst später als üblich.`,
      explTrueDe: 'Im Text steht ausdrücklich, dass für Einzelpersonen keine vorherige Anmeldung per E-Mail erforderlich ist.',
      explFalseDe: `Die Schalter öffnen bereits um ${startHour}:00 Uhr statt um ${startHour + 1}:00 Uhr – also eine Stunde früher, nicht später.`,
      explTrueAr: 'العبارة صحيحة لأن النص يوضح أن الأفراد لا يحتاجون إلى تسجيل مسبق عبر البريد الإلكتروني.',
      explFalseAr: 'العبارة خاطئة لأن المكاتب تفتح مبكراً بساعة عن المعتاد وليس متأخراً.',
      evidence: `öffnen die Informationsschalter am kommenden Samstag bereits um ${startHour}:00 Uhr · Eine vorherige Anmeldung per E-Mail ist für Einzelpersonen nicht erforderlich`,
    },
    {
      promptTrue: `Mit einem Studierendenausweis bezahlt man für „${hTopic2}“ nur 50 Prozent des regulären Preises.`,
      promptFalse: `Für das Angebot zu „${hTopic2}“ gibt es unbegrenzt viele freie Plätze.`,
      explTrueDe: 'Mit Schüler- oder Studierendenausweis zahlt man nur die Hälfte des regulären Betrags.',
      explFalseDe: `Die Teilnehmerzahl ist ausdrücklich auf ${maxGroup} Plätze begrenzt.`,
      explTrueAr: 'العبارة صحيحة لأن حامل بطاقة الطالب يدفع نصف السعر فقط.',
      explFalseAr: `العبارة خاطئة لأن عدد الأماكن محدود بـ ${maxGroup} مكاناً فقط.`,
      evidence: `mit dem Schüler- oder Studierendenausweis zahlt man nur die Hälfte · auf ${maxGroup} Plätze begrenzt`,
    },
    {
      promptTrue: `Am Mittwochnachmittag ist eine persönliche Beratung im Servicebüro in ${city2} nicht möglich.`,
      promptFalse: `Unterlagen zu „${hTopic3}“ dürfen in ${city2} ausschließlich persönlich auf Papier abgegeben werden.`,
      explTrueDe: 'Am Mittwochnachmittag bleibt das Büro wegen interner Schulungen geschlossen.',
      explFalseDe: 'Laut Text können alle Unterlagen ab sofort auch digital eingereicht werden.',
      explTrueAr: 'العبارة صحيحة لأن المكتب يغلق بعد ظهر الأربعاء بسبب التدريبات الداخلية.',
      explFalseAr: 'العبارة خاطئة لأنه يمكن الآن تقديم جميع الأوراق إلكترونياً أيضاً.',
      evidence: 'ab sofort auch digital eingereicht werden · Am Mittwochnachmittag bleibt das Büro wegen interner Schulungen geschlossen.',
    },
    {
      promptTrue: `Wenn es am Sonntag in ${city3} stark regnet, wird der Aktionstag in die Volkshochschule verlegt.`,
      promptFalse: `Bei schlechtem Wetter muss das gesamte Programm am Sonntag in ${city3} abgesagt werden.`,
      explTrueDe: 'Bei starkem Regen findet das Programm ohne Ausfall im großen Saal der Volkshochschule statt.',
      explFalseDe: 'Das Programm fällt bei Regen nicht aus, sondern findet in der Volkshochschule statt.',
      explTrueAr: 'العبارة صحيحة لأن الفعالية تُنقل عند المطر الشديد إلى قاعة مركز التعليم الشعبي دون إلغاء.',
      explFalseAr: 'العبارة خاطئة لأن البرنامج لا يُلغى بل يُقام داخل القاعة الكبيرة.',
      evidence: 'findet das gesamte Programm ohne Ausfall im großen Saal der Volkshochschule statt.',
    },
    {
      promptTrue: `In der Stadtbibliothek erhält man kostenlose Checklisten zum Thema „${hTopic5}“.`,
      promptFalse: `Für die Checklisten aus dem Beratungszentrum muss man eine kleine Gebühr bezahlen.`,
      explTrueDe: 'Im letzten Satz steht, dass kostenlose Checklisten in der Stadtbibliothek und im Beratungszentrum ausliegen.',
      explFalseDe: 'Die Checklisten sind ausdrücklich kostenlos.',
      explTrueAr: 'العبارة صحيحة لأن القوائم الإرشادية المجانية متوفرة في مكتبة المدينة ومركز الاستشارات.',
      explFalseAr: 'العبارة خاطئة لأن القوائم الإرشادية مجانية تماماً.',
      evidence: 'Kostenlose Checklisten liegen in der Stadtbibliothek und im Beratungszentrum bereit.',
    },
  ];

  const tasks: OesdB1WorksheetTaskItem[] = [];
  const answers: OesdB1WorksheetSolutionItem[] = [];

  items.forEach((item, idx) => {
    // In ÖSD B1 Hören Teil 1, combine Richtig/Falsch (1–3) with Multiple Choice a/b/c (4–5)
    if (isHoeren && idx === 3) {
      const options = [
        `a) Im großen Saal der Volkshochschule in ${city3}`,
        `b) Der Aktionstag wird komplett abgesagt`,
        `c) Direkt vor dem Rathaus ohne Überdachung`,
      ];
      tasks.push({
        number: idx + 1,
        prompt: `Wo findet das Programm zu „${hTopic4}“ am Sonntag in ${city3} bei starkem Regen statt?`,
        taskType: 'multiple_choice',
        options,
        points: 1,
      });
      answers.push({
        number: idx + 1,
        correctAnswer: options[0],
        explanationDe:
          'Bei starkem Regen findet das gesamte Programm ohne Ausfall im großen Saal der Volkshochschule statt.',
        explanationAr:
          'عند هطول المطر الغزير يُقام البرنامج بالكامل دون إلغاء في القاعة الكبيرة لمركز التعليم الشعبي.',
        evidenceQuote: item.evidence,
      });
      return;
    }

    if (isHoeren && idx === 4) {
      const options = [
        `a) Nur gegen eine kleine Gebühr im Rathaus`,
        `b) Kostenlos in der Stadtbibliothek und im Beratungszentrum`,
        `c) Ausschließlich telefonisch nach Anmeldung`,
      ];
      tasks.push({
        number: idx + 1,
        prompt: `Wo erhält man Checklisten zum Thema „${hTopic5}“?`,
        taskType: 'multiple_choice',
        options,
        points: 1,
      });
      answers.push({
        number: idx + 1,
        correctAnswer: options[1],
        explanationDe:
          'Im letzten Satz der Durchsage heißt es, dass kostenlose Checklisten in der Stadtbibliothek und im Beratungszentrum bereitliegen.',
        explanationAr:
          'توضح الجملة الأخيرة أن القوائم الإرشادية المجانية متوفرة في مكتبة المدينة ومركز الاستشارات.',
        evidenceQuote: item.evidence,
      });
      return;
    }

    const isTrue = pattern[idx] === 'Richtig';
    tasks.push({
      number: idx + 1,
      prompt: isTrue ? item.promptTrue : item.promptFalse,
      taskType: 'richtig_falsch',
      options: ['Richtig', 'Falsch'],
      points: 1,
    });
    answers.push({
      number: idx + 1,
      correctAnswer: pattern[idx],
      explanationDe: isTrue ? item.explTrueDe : item.explFalseDe,
      explanationAr: isTrue ? item.explTrueAr : item.explFalseAr,
      evidenceQuote: item.evidence,
    });
  });

  const moduleMeta = getOesdB1ModuleMeta(req.module);
  const partMeta = moduleMeta.partFormats[req.part] ?? moduleMeta.partFormats.teil1;

  return {
    worksheetId: `local-oesd-zb1-${req.module}-${req.part}-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: req.module,
    moduleLabelDe: moduleMeta.labelDe,
    part: req.part,
    partLabelDe: OESD_B1_PART_LABELS[req.part],
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: 5,
    ...audioFields,
    instructionsDe: isHoeren
      ? `Hören Sie fünf kurze Nachrichten und Durchsagen zum Thema „${req.topicTitleDe}“. Entscheiden Sie bei Aufgaben 1–3 (Richtig/Falsch) und wählen Sie bei Aufgaben 4–5 die richtige Lösung (a, b oder c).`
      : `Lesen Sie die fünf kurzen Alltagstexte zum Thema „${req.topicTitleDe}“ und entscheiden Sie für jede Aufgabe (1–5), ob die Aussage richtig oder falsch ist.`,
    instructionsAr: isHoeren
      ? `استمع إلى خمس رسائل وإعلانات قصيرة حول «${req.topicTitleAr}». حدد صح/خطأ للأسئلة (1–3) واختر الإجابة الصحيحة (a أو b أو c) للأسئلة (4–5).`
      : `اقرأ النصوص اليومية الخمسة القصيرة حول «${req.topicTitleAr}» وحدد لكل عبارة (1–5) ما إذا كانت صحيحة (Richtig) أم خاطئة (Falsch).`,
    stimulusHeading: isHoeren
      ? `Hörsituationen: ${req.topicTitleDe}`
      : `Alltagstexte: ${req.topicTitleDe}`,
    contextNoteDe: `ÖSD ZB1 · ${req.categoryDe} · Variante ${variantIndex + 1}`,
    passages: isHoeren
      ? [
          {
            label: 'Hörsituation',
            title: req.topicTitleDe,
            body: `Sie hören fünf kurze Nachrichten und Durchsagen rund um „${req.topicTitleDe}“. Nutzen Sie den Audio-Player links; falls die Audiodatei noch in Vorbereitung ist, wird das eigene Transkript direkt darunter eingeblendet.`,
          },
        ]
      : passages,
    guidelinePoints: [],
    usefulPhrases: [],
    tasks,
    solutionSheet: {
      sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 ${moduleMeta.labelDe} Teil 1`,
      answers,
      audioTranscript: isHoeren
        ? passages.map((p) => `${p.label} — ${p.title}:\n${p.body}`).join('\n\n')
        : undefined,
      assessmentCriteriaDe: [
        '1 Punkt pro richtiger Entscheidung (maximal 5 Punkte).',
        'Achten Sie auf Zeitangaben, Preise, Negationen („nicht“, „kein“) und Ausnahmen.',
      ],
      examTipDe:
        'Lesen Sie zuerst alle fünf Aussagen und markieren Sie Signalwörter wie „nur“, „immer“, „kostenlos“ oder Uhrzeiten.',
      examTipAr:
        'اقرأ العبارات الخمس أولاً وحدد الكلمات الدالة مثل الأوقات والأسعار والنفي قبل التحقق من النص.',
    },
  };
}

function buildLesenOrHoerenTeil2(
  req: OesdB1WorksheetRequest,
  seed: number,
  variantIndex: number,
  isHoeren: boolean
): OesdB1GeneratedWorksheet {
  const city = pick(DACH_CITIES, seed, 2 + variantIndex);
  const guide = pick(SPEAKERS_A, seed, 4 + variantIndex);
  const durationMin = 60 + ((seed + variantIndex) % 3) * 15;
  const maxPeople = 16 + ((seed + variantIndex) % 3) * 4;
  const minAge = 6 + ((seed + variantIndex) % 3) * 2;
  const startTime = 10 + ((seed + variantIndex) % 2);
  const advanceDays = 7 + ((seed + variantIndex) % 2) * 7;

  const cleanTitle = req.topicTitleDe.replace(/^Zusatz-Set:\s*/i, '').trim();

  const body = [
    `In der Region rund um ${city} zieht das Angebot „${cleanTitle}“ jedes Jahr zahlreiche Besucherinnen, Familien und Reisegruppen an. Der Schwerpunkt liegt auf dem Thema ${req.focusDe.toLowerCase()}. Weil es vor Ort sehr viele Stationen und Programmpunkte gibt, lässt sich meist nur ein ausgewählter Teil an einem einzigen Tag intensiv entdecken.`,
    `Besonders gefragt ist der ${durationMin}-minütige geführte Rundgang mit ${guide}. Er startet täglich um ${startTime}:00 Uhr am Haupteingang und ist im normalen Eintritt bereits enthalten. Allerdings benötigen alle Teilnehmenden vorab eine kostenlose Zeitkarte von der Information. Damit alle Fragen in Ruhe beantwortet werden können, dürfen höchstens ${maxPeople} Personen pro Gruppe teilnehmen.`,
    `Während des Programms erhalten die Gäste nicht nur spannende Hintergrundinformationen zur Geschichte und Gegenwart, sondern können an interaktiven Stationen selbst aktiv werden. Für Kinder unter ${minAge} Jahren ist der letzte Programmpunkt wegen der anspruchsvollen Inhalte und der längeren Dauer allerdings nicht geeignet; für sie gibt es stattdessen einen eigenen Erlebnisbereich im Erdgeschoss.`,
    `Im Anschluss empfiehlt sich eine Pause im lichtdurchfluteten Café mit Blick auf den Innenhof. Wer mit einer größeren Gruppe oder einer Schulklasse anreist, sollte mindestens ${advanceDays} Tage im Voraus online einen festen Termin reservieren, um längere Wartezeiten am Eingang zu vermeiden.`,
  ].join('\n\n');

  const rawQuestions: {
    prompt: string;
    correctText: string;
    distractor1: string;
    distractor2: string;
    explDe: string;
    explAr: string;
    evidence: string;
  }[] = [
    {
      prompt: `Was erfährt man im ersten Abschnitt über „${cleanTitle}“?`,
      correctText: 'Das Angebot ist so umfangreich, dass man an einem Tag meist nur einen Teil genau kennenlernt.',
      distractor1: 'Das Programm richtet sich ausschließlich an Fachleute aus dem Ausland.',
      distractor2: 'Alle Stationen können problemlos in weniger als einer halben Stunde besucht werden.',
      explDe: 'Im ersten Absatz steht, dass es sehr viele Programmpunkte gibt und man an einem Tag meist nur einen ausgewählten Teil intensiv entdecken kann.',
      explAr: 'تذكر الفقرة الأولى أن البرنامج واسع جداً ولا يمكن استكشاف سوى جزء مختار منه في يوم واحد.',
      evidence: 'lässt sich meist nur ein ausgewählter Teil an einem einzigen Tag intensiv entdecken.',
    },
    {
      prompt: `Welche Bedingung gilt für den täglichen Rundgang um ${startTime}:00 Uhr?`,
      correctText: 'Man holt sich vorher eine kostenlose Zeitkarte an der Information.',
      distractor1: 'Man muss neben dem regulären Eintritt eine zusätzliche Führungsgebühr zahlen.',
      distractor2: 'Der Rundgang findet ausschließlich an Sonn- und Feiertagen statt.',
      explDe: 'Der Rundgang ist im regulären Eintritt enthalten, erfordert aber vorab eine kostenlose Zeitkarte von der Information.',
      explAr: 'الجولة مشمولة في سعر التذكرة، ولكن يجب الحصول مسبقاً على بطاقة وقت مجانية من الاستعلامات.',
      evidence: 'benötigen alle Teilnehmenden vorab eine kostenlose Zeitkarte von der Information.',
    },
    {
      prompt: `Warum ist die Gruppengröße auf ${maxPeople} Personen begrenzt?`,
      correctText: 'Damit alle Fragen der Gäste in Ruhe beantwortet werden können.',
      distractor1: 'Weil die Zugangswege am Haupteingang zu schmal sind.',
      distractor2: 'Weil der Rundgang sonst länger als drei Stunden dauern würde.',
      explDe: 'Die Begrenzung sorgt dafür, dass alle Fragen in Ruhe beantwortet werden können.',
      explAr: 'الهدف من تحديد العدد هو إتاحة الوقت الكافي للإجابة عن أسئلة جميع الضيوف بهدوء.',
      evidence: `Damit alle Fragen in Ruhe beantwortet werden können, dürfen höchstens ${maxPeople} Personen pro Gruppe teilnehmen.`,
    },
    {
      prompt: `Was gilt für Kinder unter ${minAge} Jahren während des letzten Programmpunkts?`,
      correctText: 'Für sie gibt es stattdessen einen eigenen Erlebnisbereich im Erdgeschoss.',
      distractor1: 'Sie müssen währenddessen vor dem Haupteingang auf ihre Eltern warten.',
      distractor2: 'Sie dürfen nur in Begleitung einer Lehrkraft an dem letzten Teil teilnehmen.',
      explDe: `Für Kinder unter ${minAge} Jahren ist der letzte Programmpunkt nicht geeignet; sie können stattdessen den eigenen Erlebnisbereich im Erdgeschoss nutzen.`,
      explAr: `الجزء الأخير غير مناسب للأطفال دون سن ${minAge}، لذلك خُصص لهم ركن تجارب خاص في الطابق الأرضي.`,
      evidence: 'für sie gibt es stattdessen einen eigenen Erlebnisbereich im Erdgeschoss.',
    },
    {
      prompt: 'Welchen Rat gibt der Text größeren Gruppen und Schulklassen?',
      correctText: `Mindestens ${advanceDays} Tage vor dem Besuch online einen festen Termin reservieren.`,
      distractor1: 'Erst kurz vor Feierabend ohne Anmeldung vorbeikommen.',
      distractor2: 'Den Besuch direkt im Café im Innenhof beginnen.',
      explDe: `Größere Gruppen sollten mindestens ${advanceDays} Tage im Voraus online reservieren, um Wartezeiten zu vermeiden.`,
      explAr: `ينصح النص المجموعات الكبيرة بالحجز المسبق عبر الإنترنت قبل ${advanceDays} يوماً على الأقل لتجنب الانتظار.`,
      evidence: `sollte mindestens ${advanceDays} Tage im Voraus online einen festen Termin reservieren`,
    },
  ];

  // Rotate correct answer letter positions across tasks & variants
  const letterOrders: readonly (readonly [number, number, number])[] = [
    [0, 1, 2],
    [1, 0, 2],
    [2, 1, 0],
  ];

  const tasks: OesdB1WorksheetTaskItem[] = [];
  const answers: OesdB1WorksheetSolutionItem[] = [];

  rawQuestions.forEach((q, idx) => {
    const order = letterOrders[(idx + variantIndex + seed) % letterOrders.length];
    const pool = [q.correctText, q.distractor1, q.distractor2];
    const letters = ['a', 'b', 'c'] as const;
    const options = order.map((poolIdx, optPos) => `${letters[optPos]}) ${pool[poolIdx]}`);
    const correctPos = order.indexOf(0);
    const correctOption = options[correctPos];

    tasks.push({
      number: idx + 1,
      prompt: q.prompt,
      taskType: 'multiple_choice',
      options,
      points: 2,
    });
    answers.push({
      number: idx + 1,
      correctAnswer: correctOption,
      explanationDe: q.explDe,
      explanationAr: q.explAr,
      evidenceQuote: q.evidence,
    });
  });

  const moduleMeta = getOesdB1ModuleMeta(req.module);
  const partMeta = moduleMeta.partFormats[req.part] ?? moduleMeta.partFormats.teil2;
  const audioFields = resolveWorksheetAudioFields(req);

  return {
    worksheetId: `local-oesd-zb1-${req.module}-${req.part}-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: req.module,
    moduleLabelDe: moduleMeta.labelDe,
    part: req.part,
    partLabelDe: OESD_B1_PART_LABELS[req.part],
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: 10,
    ...audioFields,
    instructionsDe: isHoeren
      ? `Hören Sie den Beitrag zum Thema „${cleanTitle}“ und wählen Sie für jede Aufgabe (1–5) die richtige Lösung (a, b oder c).`
      : `Lesen Sie den Informationstext zum Thema „${cleanTitle}“ und wählen Sie für jede Aufgabe (1–5) die richtige Lösung (a, b oder c).`,
    instructionsAr: isHoeren
      ? `استمع إلى التقرير الصوتي حول «${req.topicTitleAr}» واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال من 1 إلى 5.`
      : `اقرأ النص التعريفي حول «${req.topicTitleAr}» واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال من 1 إلى 5.`,
    stimulusHeading: cleanTitle,
    contextNoteDe: `ÖSD ZB1 · ${req.categoryDe} · Variante ${variantIndex + 1}`,
    passages: isHoeren
      ? [
          {
            label: 'Hörsituation',
            title: cleanTitle,
            body: `Sie hören eine Führung, einen Ausflugshinweis oder Infoabend zum Thema „${cleanTitle}“. Nutzen Sie den Audio-Player links; falls die Audiodatei noch in Vorbereitung ist, wird das eigene Transkript direkt darunter eingeblendet.`,
          },
        ]
      : [
          {
            label: 'Informationstext',
            title: cleanTitle,
            body,
          },
        ],
    guidelinePoints: [],
    usefulPhrases: [],
    tasks,
    solutionSheet: {
      sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 ${moduleMeta.labelDe} Teil 2`,
      answers,
      audioTranscript: isHoeren ? `${cleanTitle} (Führung / Radiobeitrag):\n\n${body}` : undefined,
      assessmentCriteriaDe: [
        '2 Punkte pro richtiger Multiple-Choice-Antwort (maximal 10 Punkte).',
        'Falsche Optionen enthalten häufig Übertreibungen wie „ausschließlich“ oder vertauschte Zahlen.',
      ],
      examTipDe:
        'Die fünf Fragen folgen in Teil 2 genau der Reihenfolge der Absätze. Streichen Sie zuerst klar falsche Optionen aus.',
      examTipAr:
        'تتبع الأسئلة الخمسة ترتيب فقرات النص بدقة. استبعد أولاً الخيارات التي تحتوي على مبالغات أو معلومات غير مذكورة.',
    },
  };
}

function buildLesenTeil3(
  req: OesdB1WorksheetRequest,
  seed: number,
  variantIndex: number
): OesdB1GeneratedWorksheet {
  const city = pick(DACH_CITIES, seed, 1 + variantIndex);
  const p1 = pick(SPEAKERS_A, seed, 0 + variantIndex);
  const p2 = pick(SPEAKERS_B, seed, 1 + variantIndex);
  const p3 = pick(SPEAKERS_A, seed, 3 + variantIndex);
  const p4 = pick(SPEAKERS_B, seed, 4 + variantIndex);
  const cleanTitle = req.topicTitleDe.replace(/^Zusatz-Set:\s*/i, '').trim();

  const ads = [
    {
      letter: 'A',
      title: `Praxis-Workshop: ${cleanTitle} für Einsteiger`,
      body: `Kompakter Wochenendkurs am Samstag und Sonntag in ${city}. Keine Vorkenntnisse nötig! Kleine Gruppen bis 10 Personen, alle Materialien sind im Preis von 28 Euro enthalten.`,
    },
    {
      letter: 'B',
      title: `Online-Treff & Austausch-Plattform (${req.categoryDe})`,
      body: `Du suchst regelmäßigen Austausch von zu Hause aus? In unserer kostenlosen, moderierten Online-Gruppe triffst du zweimal pro Woche Gleichgesinnte per Video und Chat.`,
    },
    {
      letter: 'C',
      title: 'Fachseminar für Berufserfahrene (nur werktags)',
      body: `Intensiv-Fortbildung für Personen mit mindestens drei Jahren Berufspraxis. Montag bis Freitag ganztägig im Konferenzzentrum ${city}, inklusive Abschlusszertifikat.`,
    },
    {
      letter: 'D',
      title: `Beratung & individuelles Einzelcoaching`,
      body: `Du möchtest deine eigenen Fragen zu „${cleanTitle}“ in Ruhe klären? Unsere Expertinnen bieten flexible 45-Minuten-Einzeltermine am späten Nachmittag – persönlich oder telefonisch.`,
    },
    {
      letter: 'E',
      title: `Projektgruppe & Gemeinschaftsaktion in ${city}`,
      body: `Gemeinsam statt allein! Jeden Donnerstagabend treffen sich Jugendliche und junge Erwachsene im Stadtteilzentrum, um eigene Ideen rund um „${cleanTitle}“ praktisch umzusetzen.`,
    },
    {
      letter: 'F',
      title: 'Ferienbetreuung für Grundschulkinder (6–10 Jahre)',
      body: `Buntes Spiel- und Bastelprogramm während der Schulferien von 8:00 bis 15:00 Uhr inklusive warmem Mittagessen. Anmeldung durch die Eltern erforderlich.`,
    },
  ];

  // Rotate which 4 ads match by shifting indices deterministically if desired,
  // while keeping A, B, D, E matched and C, F as clean distractors
  const matchConfigs = [
    {
      prompt: `${p1} hat noch keine Erfahrung mit „${cleanTitle}“ und sucht einen kurzen Kurs am Wochenende, bei dem das Material schon im Preis dabei ist.`,
      answer: 'A',
      explDe: 'Anzeige A bietet einen Wochenendkurs für Einsteiger ohne Vorkenntnisse inklusive aller Materialien.',
      explAr: 'الإعلان (A) مناسب لأنه دورة نهاية أسبوع للمبتدئين دون خبرة مسبقة مع شمول المواد في السعر.',
      evidence: 'Kompakter Wochenendkurs · Keine Vorkenntnisse nötig · alle Materialien sind im Preis enthalten',
    },
    {
      prompt: `${p2} wohnt außerhalb der Stadt und möchte sich kostenlos von zu Hause aus regelmäßig online mit anderen austauschen.`,
      answer: 'B',
      explDe: 'Anzeige B beschreibt eine kostenlose, moderierte Online-Gruppe für regelmäßigen Austausch von zu Hause.',
      explAr: 'الإعلان (B) مناسب لأنه مجموعة مجانية عبر الإنترنت للتواصل المنتظم من المنزل.',
      evidence: 'kostenlosen, moderierten Online-Gruppe · von zu Hause aus',
    },
    {
      prompt: `${p3} hat ganz konkrete persönliche Fragen zu „${cleanTitle}“ und möchte am späten Nachmittag ein individuelles Gespräch mit einer Fachperson.`,
      answer: 'D',
      explDe: 'Anzeige D bietet flexible Einzeltermine zur individuellen Beratung am späten Nachmittag.',
      explAr: 'الإعلان (D) مناسب لأنه يوفر جلسات استشارة فردية مرنة في فترة ما بعد الظهر.',
      evidence: 'flexible 45-Minuten-Einzeltermine am späten Nachmittag',
    },
    {
      prompt: `${p4} möchte abends unter der Woche im Team praktische Projekte zu „${cleanTitle}“ im Stadtteilzentrum umsetzen.`,
      answer: 'E',
      explDe: 'Anzeige E lädt jeden Donnerstagabend im Stadtteilzentrum zu praktischen Gemeinschaftsprojekten ein.',
      explAr: 'الإعلان (E) مناسب لأنه يجمع المشاركين مساء كل خميس لتنفيذ مشاريع عملية مشتركة.',
      evidence: 'Jeden Donnerstagabend · im Stadtteilzentrum · praktisch umzusetzen',
    },
  ];

  // Rotate order of the 4 tasks per variant
  const rotated = matchConfigs.map(
    (_, i) => matchConfigs[(i + variantIndex) % matchConfigs.length]
  );

  const moduleMeta = getOesdB1ModuleMeta('lesen');
  const partMeta = moduleMeta.partFormats.teil3;

  return {
    worksheetId: `local-oesd-zb1-lesen-teil3-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'lesen',
    moduleLabelDe: moduleMeta.labelDe,
    part: 'teil3',
    partLabelDe: 'Teil 3',
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: 8,
    instructionsDe: `Lesen Sie die 4 Situationen (1–4) und die 6 Anzeigen (A–F) zum Thema „${cleanTitle}“. Welche Anzeige passt zu welcher Situation? Zwei Anzeigen bleiben übrig.`,
    instructionsAr: `اقرأ المواقف الأربعة (1–4) والإعلانات الستة (A–F) حول «${req.topicTitleAr}». اختر الإعلان المناسب لكل موقف، علماً أن إعلانين لن يُستخدما.`,
    stimulusHeading: `Anzeigen & Angebote: ${cleanTitle}`,
    contextNoteDe: `ÖSD ZB1 · ${req.categoryDe} · 4 + 2 übrig · Variante ${variantIndex + 1}`,
    passages: ads.map((ad) => ({
      label: `Anzeige ${ad.letter}`,
      title: ad.title,
      body: ad.body,
    })),
    guidelinePoints: [],
    usefulPhrases: [],
    tasks: rotated.map((cfg, idx) => ({
      number: idx + 1,
      prompt: cfg.prompt,
      taskType: 'zuordnung',
      options: ['A', 'B', 'C', 'D', 'E', 'F'],
      points: 2,
    })),
    solutionSheet: {
      sheetTitleDe: 'Separates Lösungsblatt · ÖSD ZB1 Lesen Teil 3',
      answers: rotated.map((cfg, idx) => ({
        number: idx + 1,
        correctAnswer: cfg.answer,
        explanationDe: cfg.explDe,
        explanationAr: cfg.explAr,
        evidenceQuote: cfg.evidence,
      })),
      assessmentCriteriaDe: [
        '2 Punkte pro richtiger Zuordnung (maximal 8 Punkte).',
        'Die Anzeigen C (Fachseminar mit Berufspraxis) und F (Ferienbetreuung) bleiben als Distraktoren übrig.',
      ],
      examTipDe:
        'Unterstreichen Sie in jeder Situation die zwei wichtigsten Kriterien (z. B. Zeitpunkt, Kosten, Zielgruppe) und schließen Sie unpassende Anzeigen direkt aus.',
      examTipAr:
        'حدد الشرطين الأهم في كل موقف (الوقت، التكلفة، الفئة العمرية) ثم استبعد الإعلانين غير المطابقين بسرعة.',
    },
  };
}

function buildHoerenTeil3(
  req: OesdB1WorksheetRequest,
  seed: number,
  variantIndex: number
): OesdB1GeneratedWorksheet {
  const p1 = pick(SPEAKERS_A, seed, 0 + variantIndex);
  const p2 = pick(SPEAKERS_B, seed, 2 + variantIndex);
  const city = pick(DACH_CITIES, seed, 3 + variantIndex);
  const cleanTitle = req.topicTitleDe.replace(/^Zusatz-Set:\s*/i, '').trim();

  const transcript = [
    `${p1}: Hallo ${p2}! Gut, dass ich dich treffe. Hast du schon überlegt, wie wir das Thema „${cleanTitle}“ am Wochenende organisieren?`,
    `${p2}: Ja, ich habe mir gestern Abend ein paar Notizen gemacht. Am Samstagvormittag habe ich zwar bis elf Uhr noch einen Termin in ${city}, aber danach bin ich komplett frei.`,
    `${p1}: Perfekt, dann treffen wir uns am besten um halb eins direkt am Bahnhof. Von dort sind wir mit der Straßenbahn in zehn Minuten am Ziel.`,
    `${p2}: Gute Idee! Sollen wir die Unterlagen und etwas Verpflegung schon vorher besorgen oder erst vor Ort kaufen?`,
    `${p1}: Ich bringe die Unterlagen ausgedruckt mit, weil mein Drucker zu Hause wieder funktioniert. Snacks und Getränke können wir unterwegs in der kleinen Bäckerei kaufen – dort ist es deutlich günstiger als am Eingang.`,
    `${p2}: Super! Und was machen wir, wenn noch jemand aus unserer Gruppe kurzfristig mitkommen möchte?`,
    `${p1}: Kein Problem, ich habe gestern nachgefragt: Bis Freitagabend um 18 Uhr können wir ohne Aufpreis noch zwei weitere Personen nachmelden.`,
  ].join('\n');

  const items: {
    prompt: string;
    answer: 'Richtig' | 'Falsch';
    explDe: string;
    explAr: string;
    evidence: string;
  }[] = [
    {
      prompt: `${p2} hat am Samstag den ganzen Vormittag frei.`,
      answer: 'Falsch',
      explDe: `${p2} sagt ausdrücklich, dass bis elf Uhr noch ein Termin in ${city} stattfindet.`,
      explAr: `العبارة خاطئة لأن ${p2} لديه موعد حتى الساعة الحادية عشرة صباحاً.`,
      evidence: `Am Samstagvormittag habe ich zwar bis elf Uhr noch einen Termin in ${city}`,
    },
    {
      prompt: `Die beiden wollen sich um 12:30 Uhr am Bahnhof treffen.`,
      answer: 'Richtig',
      explDe: `${p1} schlägt vor, sich um halb eins (12:30 Uhr) direkt am Bahnhof zu treffen.`,
      explAr: 'العبارة صحيحة لأن الموعد المقترح هو الساعة الثانية عشرة والنصف (halb eins) عند المحطة.',
      evidence: 'treffen wir uns am besten um halb eins direkt am Bahnhof.',
    },
    {
      prompt: `${p1} bringt die benötigten Unterlagen bereits ausgedruckt mit.`,
      answer: 'Richtig',
      explDe: `${p1} erklärt, dass der Drucker wieder funktioniert und die Unterlagen ausgedruckt mitgebracht werden.`,
      explAr: `العبارة صحيحة لأن ${p1} سيحضر الأوراق مطبوعة معه.`,
      evidence: 'Ich bringe die Unterlagen ausgedruckt mit',
    },
    {
      prompt: 'Die beiden möchten ihre Getränke direkt am Eingang kaufen, weil es dort am billigsten ist.',
      answer: 'Falsch',
      explDe: 'Sie wollen Snacks und Getränke in der Bäckerei kaufen, da es dort günstiger ist als am Eingang.',
      explAr: 'العبارة خاطئة لأنهما يشتريان الطعام من المخبز لأنه أرخص من المدخل.',
      evidence: 'in der kleinen Bäckerei kaufen – dort ist es deutlich günstiger als am Eingang.',
    },
    {
      prompt: 'Bis Freitagabend um 18 Uhr können noch zwei zusätzliche Personen kostenlos nachgemeldet werden.',
      answer: 'Richtig',
      explDe: 'Eine Nachmeldung von zwei weiteren Personen ist bis Freitag 18 Uhr ohne Aufpreis möglich.',
      explAr: 'العبارة صحيحة لأنه يمكن إضافة شخصين آخرين دون رسوم إضافية حتى السادسة مساء الجمعة.',
      evidence: 'Bis Freitagabend um 18 Uhr können wir ohne Aufpreis noch zwei weitere Personen nachmelden.',
    },
  ];

  const moduleMeta = getOesdB1ModuleMeta('hoeren');
  const partMeta = moduleMeta.partFormats.teil3;
  const audioFields = resolveWorksheetAudioFields(req);

  return {
    worksheetId: `local-oesd-zb1-hoeren-teil3-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'hoeren',
    moduleLabelDe: moduleMeta.labelDe,
    part: 'teil3',
    partLabelDe: 'Teil 3',
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: 5,
    ...audioFields,
    instructionsDe: `Hören Sie das Alltagsgespräch zwischen ${p1} und ${p2} zum Thema „${cleanTitle}“ und entscheiden Sie, ob die Aussagen (1–5) richtig oder falsch sind.`,
    instructionsAr: `استمع إلى المحادثة اليومية حول «${req.topicTitleAr}» وحدد ما إذا كانت العبارات (1–5) صحيحة (Richtig) أم خاطئة (Falsch).`,
    stimulusHeading: `Alltagsgespräch: ${cleanTitle}`,
    contextNoteDe: `ÖSD ZB1 Hören · ${req.categoryDe} · Variante ${variantIndex + 1}`,
    passages: [
      {
        label: 'Hörsituation',
        title: `Gespräch zwischen ${p1} und ${p2}`,
        body: `Sie hören ein Alltagsgespräch rund um „${cleanTitle}“. Nutzen Sie den Audio-Player links; falls die Audiodatei noch in Vorbereitung ist, wird das eigene Transkript direkt darunter eingeblendet.`,
      },
    ],
    guidelinePoints: [],
    usefulPhrases: [],
    tasks: items.map((it, idx) => ({
      number: idx + 1,
      prompt: it.prompt,
      taskType: 'richtig_falsch',
      options: ['Richtig', 'Falsch'],
      points: 1,
    })),
    solutionSheet: {
      sheetTitleDe: 'Separates Lösungsblatt · ÖSD ZB1 Hören Teil 3',
      answers: items.map((it, idx) => ({
        number: idx + 1,
        correctAnswer: it.answer,
        explanationDe: it.explDe,
        explanationAr: it.explAr,
        evidenceQuote: it.evidence,
      })),
      audioTranscript: transcript,
      assessmentCriteriaDe: [
        '1 Punkt pro richtiger Entscheidung (maximal 5 Punkte).',
        'Achten Sie bei Gesprächen besonders auf Uhrzeiten („halb eins“ = 12:30) und Bedingungen.',
      ],
      examTipDe:
        'Achten Sie im Dialog darauf, worauf sich beide Gesprächspartner am Ende wirklich einigen – frühere Vorschläge werden oft geändert.',
      examTipAr:
        'انتبه في المحادثات إلى الاتفاق النهائي بين المتحدثين، لأن الاقتراح الأول غالباً ما يتغير أثناء الحديث.',
    },
  };
}

function buildLesenOrHoerenTeil4(
  req: OesdB1WorksheetRequest,
  seed: number,
  variantIndex: number,
  isHoeren: boolean
): OesdB1GeneratedWorksheet {
  const cleanTitle = req.topicTitleDe.replace(/^Zusatz-Set:\s*/i, '').trim();
  const names = [
    `${pick(SPEAKERS_A, seed, 0 + variantIndex)}, ${pick(DACH_CITIES, seed, 0)}`,
    `${pick(SPEAKERS_B, seed, 1 + variantIndex)}, ${pick(DACH_CITIES, seed, 2)}`,
    `${pick(SPEAKERS_A, seed, 3 + variantIndex)}, ${pick(DACH_CITIES, seed, 4)}`,
    `${pick(SPEAKERS_B, seed, 5 + variantIndex)}, ${pick(DACH_CITIES, seed, 6)}`,
  ];
  const shortNames = names.map((n) => n.split(',')[0]);

  const patterns: readonly (readonly ('Ja' | 'Nein')[])[] = [
    ['Ja', 'Nein', 'Ja', 'Nein'],
    ['Nein', 'Ja', 'Nein', 'Ja'],
    ['Ja', 'Ja', 'Nein', 'Nein'],
  ];
  const pattern = patterns[variantIndex % patterns.length];

  const opinionBank = {
    pro1: {
      title: 'Eine echte Bereicherung im Alltag',
      body: `Ich beschäftige mich schon länger mit „${cleanTitle}“ und habe damit bisher sehr gute Erfahrungen gemacht. Klar braucht man am Anfang etwas Geduld, aber der Nutzen überwiegt für mich ganz deutlich. Ich bin auf jeden Fall dafür, dass mehr Menschen dieses Angebot nutzen.`,
      explDe: 'Die Person schildert positive Erfahrungen und spricht sich am Ende klar dafür aus.',
      explAr: 'نعم (Ja)، لأن المتحدث يصف تجربته بإيجابية ويؤيد الفكرة بوضوح في ختام رأيه.',
      evidence: 'Ich bin auf jeden Fall dafür, dass mehr Menschen dieses Angebot nutzen.',
    },
    pro2: {
      title: 'Chancen überwiegen die Nachteile',
      body: `Viele Leute sind anfangs skeptisch, wenn es um „${cleanTitle}“ geht. Trotz kleiner Schwierigkeiten finde ich jedoch, dass wir damit wichtige Fortschritte erreichen und im Alltag flexibler werden. Deshalb unterstütze ich diese Entwicklung voll und ganz.`,
      explDe: 'Trotz kleiner Einwände unterstützt die Person die Entwicklung ausdrücklich.',
      explAr: 'نعم (Ja)، فرغم ذكر بعض الصعوبات الصغيرة إلا أن المتحدث يدعم هذا التوجه بشكل كامل.',
      evidence: 'Deshalb unterstütze ich diese Entwicklung voll und ganz.',
    },
    con1: {
      title: 'In der Praxis zu kompliziert',
      body: `Auf den ersten Blick klingt das Thema „${cleanTitle}“ zwar interessant, aber im normalen Alltag kostet es einfach zu viel Zeit und Geld. Für mich überwiegen die Nachteile deutlich, weshalb ich persönlich dagegen bin.`,
      explDe: 'Die Person betont Zeit- und Kostenaufwand und lehnt das Konzept klar ab.',
      explAr: 'لا (Nein)، لأن المتحدث يرى أن العيوب والتكاليف أكبر من الفوائد ويرفض الفكرة.',
      evidence: 'überwiegen die Nachteile deutlich, weshalb ich persönlich dagegen bin.',
    },
    con2: {
      title: 'Lieber bei bewährten Lösungen bleiben',
      body: `Ich verstehe, warum manche von „${cleanTitle}“ begeistert sind, doch mich überzeugt das Ganze nicht. Oft fehlen klare Regeln und langfristige Verlässlichkeit. Meiner Meinung nach sollten wir lieber bei erprobten Alternativen bleiben.`,
      explDe: 'Die Person ist nicht überzeugt und empfiehlt stattdessen bewährte Alternativen.',
      explAr: 'لا (Nein)، لأن المتحدث غير مقتنع ويفضل الالتزام بالبدائل المجربة.',
      evidence: 'mich überzeugt das Ganze nicht · lieber bei erprobten Alternativen bleiben.',
    },
  };

  let proIdx = 0;
  let conIdx = 0;
  const passages = pattern.map((stance, idx) => {
    const src =
      stance === 'Ja'
        ? proIdx++ % 2 === 0
          ? opinionBank.pro1
          : opinionBank.pro2
        : conIdx++ % 2 === 0
          ? opinionBank.con1
          : opinionBank.con2;
    return {
      label: `Person ${idx + 1} (${names[idx]})`,
      title: src.title,
      body: src.body,
      meta: src,
      stance,
    };
  });

  const moduleMeta = getOesdB1ModuleMeta(req.module);
  const partMeta = moduleMeta.partFormats[req.part] ?? moduleMeta.partFormats.teil4;
  const audioFields = resolveWorksheetAudioFields(req);

  return {
    worksheetId: `local-oesd-zb1-${req.module}-${req.part}-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: req.module,
    moduleLabelDe: moduleMeta.labelDe,
    part: req.part,
    partLabelDe: 'Teil 4',
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: 8,
    ...audioFields,
    instructionsDe: isHoeren
      ? `Hören Sie vier Meinungsbeiträge aus einer Radio-Diskussion zum Thema „${cleanTitle}“. Entscheiden Sie für jede Person (1–4): Ist die Person dafür (Ja) oder dagegen (Nein)?`
      : `Lesen Sie die vier Lesermeinungen zum Thema „${cleanTitle}“. Entscheiden Sie für jede Person (1–4): Ist die Person dafür (Ja) oder dagegen (Nein)?`,
    instructionsAr: isHoeren
      ? `استمع إلى أربعة آراء في نقاش إذاعي حول «${req.topicTitleAr}» وحدد لكل شخص (1–4) ما إذا كان مؤيداً (Ja) أم معارضاً (Nein).`
      : `اقرأ آراء القراء الأربعة حول «${req.topicTitleAr}» وحدد لكل شخص (1–4) ما إذا كان مؤيداً (Ja) أم معارضاً (Nein).`,
    stimulusHeading: isHoeren
      ? `Radio-Diskussion: ${cleanTitle}`
      : `Leserforum: ${cleanTitle}`,
    contextNoteDe: `ÖSD ZB1 · ${req.categoryDe} · 4 Aussagen · Variante ${variantIndex + 1}`,
    passages: isHoeren
      ? [
          {
            label: 'Hörsituation',
            title: `Radio-Diskussion: ${cleanTitle}`,
            body: `Vier Hörerinnen und Hörer äußern ihre persönliche Meinung zum Thema „${cleanTitle}“. Nutzen Sie den Audio-Player links; falls die Audiodatei noch in Vorbereitung ist, wird das eigene Transkript direkt darunter eingeblendet.`,
          },
        ]
      : passages.map((p) => ({ label: p.label, title: p.title, body: p.body })),
    guidelinePoints: [],
    usefulPhrases: [],
    tasks: passages.map((p, idx) => ({
      number: idx + 1,
      prompt: `Ist ${shortNames[idx]} für den Vorschlag bzw. das Konzept rund um „${cleanTitle}“?`,
      taskType: 'ja_nein',
      options: ['Ja', 'Nein'],
      points: 2,
    })),
    solutionSheet: {
      sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 ${moduleMeta.labelDe} Teil 4`,
      answers: passages.map((p, idx) => ({
        number: idx + 1,
        correctAnswer: p.stance,
        explanationDe: p.meta.explDe,
        explanationAr: p.meta.explAr,
        evidenceQuote: p.meta.evidence,
      })),
      audioTranscript: isHoeren
        ? passages.map((p) => `${p.label} — ${p.title}:\n${p.body}`).join('\n\n')
        : undefined,
      assessmentCriteriaDe: [
        '2 Punkte pro richtiger Zuordnung (maximal 8 Punkte).',
        'Entscheidend ist immer das Gesamtfazit der Person, besonders nach Konjunktionen wie „aber“, „jedoch“ oder „trotzdem“.',
      ],
      examTipDe:
        'Achten Sie genau auf Wendepunkte im Text („zwar … aber“, „trotz … finde ich“): Die eigentliche Haltung steht meist im zweiten Teil.',
      examTipAr:
        'انتبه للتحول في الرأي بعد كلمات مثل (aber / jedoch)، فالموقف النهائي للمتحدث يظهر غالباً في الجملة الأخيرة.',
    },
  };
}

function buildSchreibenWorksheet(
  req: OesdB1WorksheetRequest,
  seed: number,
  variantIndex: number
): OesdB1GeneratedWorksheet {
  const friend = pick(SPEAKERS_A, seed, variantIndex);
  const cleanTitle = req.topicTitleDe.replace(/^Zusatz-Set:\s*/i, '').trim();
  const moduleMeta = getOesdB1ModuleMeta('schreiben');
  const partMeta = moduleMeta.partFormats[req.part] ?? moduleMeta.partFormats.teil1;

  const isFormal = req.part === 'teil3';
  const wordTarget = isFormal ? 45 : 85;

  const modelAnswerDe = isFormal
    ? `Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen bezüglich des Themas „${cleanTitle}“. Leider kann ich den vereinbarten Termin in dieser Woche aus beruflichen Gründen nicht wahrnehmen. Deshalb möchte ich Sie höflich bitten, mir einen neuen Termin für die kommende Woche vorzuschlagen. Über eine kurze Rückmeldung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\n${friend} Weber`
    : `Hallo ${friend},\n\nwie geht es dir? Ich schreibe dir heute wegen unseres Themas „${cleanTitle}“. Letzte Woche habe ich mich ausführlich damit beschäftigt und viele nützliche Informationen gesammelt. Besonders gut finde ich, dass man dabei neue Erfahrungen sammelt, obwohl die Vorbereitung am Anfang etwas Zeit kostet. Meiner Meinung nach sollten wir das bald gemeinsam ausprobieren. Hast du am nächsten Samstag Zeit für ein Treffen?\n\nLiebe Grüße\nDein/e Lernpartner/in`;

  return {
    worksheetId: `local-oesd-zb1-schreiben-${req.part}-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'schreiben',
    moduleLabelDe: moduleMeta.labelDe,
    part: req.part,
    partLabelDe: OESD_B1_PART_LABELS[req.part],
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: 15,
    instructionsDe: `Verfassen Sie einen klaren B1-Text (ca. ${wordTarget} Wörter) zum Thema „${cleanTitle}“ und bearbeiten Sie alle Leitpunkte vollständig.`,
    instructionsAr: `اكتب نصاً مترابطاً بمستوى B1 (حوالي ${wordTarget} كلمة) حول موضوع «${req.topicTitleAr}» مع تغطية جميع النقاط الأساسية.`,
    stimulusHeading: `Schreibauftrag: ${cleanTitle}`,
    contextNoteDe: `ÖSD ZB1 Schreiben · ${req.categoryDe} · Variante ${variantIndex + 1}`,
    passages: [
      {
        label: 'Ausgangssituation',
        title: cleanTitle,
        body: isFormal
          ? `Sie haben einen Termin bzw. eine Anfrage zum Thema „${cleanTitle}“ (${req.focusDe}). Verfassen Sie eine höfliche, formelle Mitteilung und gehen Sie auf alle Leitpunkte ein.`
          : `Im Alltag oder im Diskussionsforum tauschen Sie sich mit ${friend} über „${cleanTitle}“ (${req.focusDe}) aus. Schreiben Sie eine verständliche B1-Nachricht mit eigener Meinung und konkretem Vorschlag.`,
      },
    ],
    guidelinePoints: isFormal
      ? [
          'Nennen Sie klar den Anlass Ihres Schreibens.',
          'Entschuldigen Sie sich höflich bzw. nennen Sie den Grund.',
          'Bitten Sie um eine konkrete Lösung oder einen neuen Termin.',
        ]
      : [
          `Schildern Sie kurz Ihre eigene Erfahrung zum Thema „${cleanTitle}“.`,
          'Nennen Sie mindestens zwei Gründe oder wichtige Aspekte aus Ihrem Alltag.',
          'Machen Sie einen konkreten Vorschlag oder stellen Sie eine passende Frage.',
        ],
    usefulPhrases: isFormal
      ? [
          'Sehr geehrte Damen und Herren, …',
          'Ich schreibe Ihnen bezüglich …',
          'Leider ist es mir nicht möglich, …',
          'Ich möchte Sie höflich bitten, …',
          'Vielen Dank im Voraus für Ihr Verständnis.',
        ]
      : [
          `Hallo ${friend}, ich schreibe dir heute, weil …`,
          'Besonders wichtig finde ich, dass …',
          'Ein großer Vorteil ist …, obwohl …',
          'Meiner Meinung nach wäre es sinnvoll, …',
          'Was meinst du dazu? Schreib mir bald!',
        ],
    tasks: [
      {
        number: 1,
        prompt: 'Passende Anrede, Register (Sie / Du) und klaren Schreibanlass formulieren',
        taskType: 'schreibauftrag',
        options: [],
        points: 3,
      },
      {
        number: 2,
        prompt: 'Alle Leitpunkte inhaltlich vollständig und nachvollziehbar ausführen',
        taskType: 'schreibauftrag',
        options: [],
        points: 6,
      },
      {
        number: 3,
        prompt: 'Sätze mit B1-Konnektoren (weil, obwohl, deshalb, damit) sauber verbinden',
        taskType: 'schreibauftrag',
        options: [],
        points: 3,
      },
      {
        number: 4,
        prompt: 'Rechtschreibung, Verbposition und passende Grußformel am Schluss prüfen',
        taskType: 'schreibauftrag',
        options: [],
        points: 3,
      },
    ],
    solutionSheet: {
      sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 Schreiben ${OESD_B1_PART_LABELS[req.part]}`,
      answers: [
        {
          number: 1,
          correctAnswer: isFormal ? 'Formelle Anrede & klarer Anlass' : 'Persönliche Anrede & Anlass',
          explanationDe: 'Das Register (formell „Sie“ oder informell „Du“) muss im gesamten Text einheitlich bleiben.',
          explanationAr: 'يجب الالتزام بأسلوب مخاطبة موحد (رسمي أو غير رسمي) من بداية النص حتى نهايته.',
        },
        {
          number: 2,
          correctAnswer: 'Alle 3 Leitpunkte vollständig bearbeitet',
          explanationDe: 'Jeder Leitpunkt sollte mindestens 1–2 ganze Sätze mit einem konkreten Detail enthalten.',
          explanationAr: 'تأكد من تخصيص جملة أو جملتين واضحتين لكل نقطة من النقاط التوجيهية الثلاث.',
        },
        {
          number: 3,
          correctAnswer: 'B1-Nebensätze & Konnektoren',
          explanationDe: 'Verwenden Sie Nebensätze mit „weil“, „obwohl“ oder „dass“ und achten Sie auf das Verb am Ende.',
          explanationAr: 'استخدم الروابط المناسبة لمستوى B1 مع الانتباه إلى وضع الفعل المصرف في نهاية الجملة الفرعية.',
        },
        {
          number: 4,
          correctAnswer: 'Passender Schluss & Grußformel',
          explanationDe: 'Beenden Sie den Text mit einer höflichen Abschlusszeile und Grußformel.',
          explanationAr: 'اختم الرسالة بجملة ختامية مهذبة وتحية مناسبة لنوع الرسالة.',
        },
      ],
      modelAnswerDe,
      assessmentCriteriaDe: [
        'Aufgabenbewältigung: Alle Leitpunkte vollständig und adressatengerecht abgedeckt.',
        'Kommunikative Gestaltung: Logischer Aufbau mit Einleitung, Hauptteil und Schluss.',
        'Korrektheit & Wortschatz: Sichere Satzklammern, Konnektoren und passender B1-Wortschatz.',
      ],
      examTipDe:
        'Planen Sie vor dem Schreiben 2 Minuten für Stichpunkte zu jedem Leitpunkt und zählen Sie am Ende kurz die Wörter.',
      examTipAr:
        'خصص دقيقتين قبل الكتابة لوضع ملاحظات سريعة لكل نقطة، ثم راجع ترتيب الأفعال في الجمل الفرعية.',
    },
  };
}

function buildSprechenWorksheet(
  req: OesdB1WorksheetRequest,
  seed: number,
  variantIndex: number
): OesdB1GeneratedWorksheet {
  const cleanTitle = req.topicTitleDe.replace(/^Zusatz-Set:\s*/i, '').trim();
  const city = pick(DACH_CITIES, seed, variantIndex);
  const moduleMeta = getOesdB1ModuleMeta('sprechen');
  const partMeta = moduleMeta.partFormats[req.part] ?? moduleMeta.partFormats.teil1;

  const modelAnswerDe = [
    `Prüfling A: Hallo! Lass uns heute über das Thema „${cleanTitle}“ sprechen. Ich finde das sehr aktuell, weil wir im Alltag in ${city} ständig damit zu tun haben.`,
    `Prüfling B: Ja, das stimmt! Welche Erfahrungen hast du persönlich damit gemacht?`,
    `Prüfling A: Letzten Monat habe ich mich intensiv damit beschäftigt. Ein großer Vorteil ist, dass man viel flexibler wird. Allerdings muss man gut planen, damit es nicht zu stressig wird.`,
    `Prüfling B: Das sehe ich ähnlich. Ich schlage vor, dass wir beim nächsten Mal zuerst die wichtigsten Punkte aufschreiben und dann Schritt für Schritt vorgehen.`,
    `Prüfling A: Einverstanden, das ist eine super Lösung! Dann machen wir es genau so.`,
  ].join('\n');

  return {
    worksheetId: `local-oesd-zb1-sprechen-${req.part}-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: 'sprechen',
    moduleLabelDe: moduleMeta.labelDe,
    part: req.part,
    partLabelDe: OESD_B1_PART_LABELS[req.part],
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: 16,
    instructionsDe: `Bereiten Sie ein strukturiertes B1-Prüfungsgespräch zum Thema „${cleanTitle}“ vor und nutzen Sie alle Leitpunkte sowie die Redemittel.`,
    instructionsAr: `حضّر محادثة أو عرضاً منظماً بمستوى B1 حول موضوع «${req.topicTitleAr}» بالاستعانة بالنقاط التوجيهية والعبارات المساعدة.`,
    stimulusHeading: `Sprechauftrag: ${cleanTitle}`,
    contextNoteDe: `ÖSD ZB1 Sprechen · ${req.categoryDe} · Variante ${variantIndex + 1}`,
    passages: [
      {
        label: 'Gesprächsauftrag',
        title: cleanTitle,
        body: `In der mündlichen ÖSD-B1-Prüfung sprechen Sie gemeinsam mit Ihrer Partnerin / Ihrem Partner über „${cleanTitle}“ (${req.focusDe}). Stellen Sie Ihre Sichtweise dar, reagieren Sie auf Vorschläge und finden Sie eine gemeinsame Lösung.`,
      },
    ],
    guidelinePoints: [
      `Das Thema „${cleanTitle}“ kurz vorstellen und persönliche Erfahrungen nennen`,
      'Mindestens einen Vorteil und einen möglichen Nachteil vergleichen',
      'Aktiv auf Vorschläge und Rückfragen der Gesprächspartnerin / des Gesprächspartners eingehen',
      'Gemeinsam eine klare Entscheidung oder ein Fazit formulieren',
    ],
    usefulPhrases: [
      'Ich möchte heute kurz über … sprechen.',
      'Aus meiner eigenen Erfahrung weiß ich, dass …',
      'Einerseits ist es praktisch, andererseits …',
      'Wie siehst du das? Hast du noch eine andere Idee?',
      'Einverstanden! Dann machen wir es genau so.',
    ],
    tasks: [
      {
        number: 1,
        prompt: 'Gespräch freundlich eröffnen und das Thema klar einführen',
        taskType: 'sprechauftrag',
        options: [],
        points: 4,
      },
      {
        number: 2,
        prompt: 'Eigene Meinung mit Beispielen und Begründungen ausführen',
        taskType: 'sprechauftrag',
        options: [],
        points: 4,
      },
      {
        number: 3,
        prompt: 'Auf Nachfragen spontan reagieren und Rückfragen stellen',
        taskType: 'sprechauftrag',
        options: [],
        points: 4,
      },
      {
        number: 4,
        prompt: 'Gemeinsames Ergebnis zusammenfassen und Gespräch abrunden',
        taskType: 'sprechauftrag',
        options: [],
        points: 4,
      },
    ],
    solutionSheet: {
      sheetTitleDe: `Separates Lösungsblatt · ÖSD ZB1 Sprechen ${OESD_B1_PART_LABELS[req.part]}`,
      answers: [
        {
          number: 1,
          correctAnswer: 'Klare Einleitung & Themenbezug',
          explanationDe: 'Beginnen Sie mit einer freundlichen Begrüßung und benennen Sie das Thema direkt im ersten Satz.',
          explanationAr: 'ابدأ بتحية لطيفة وحدد موضوع الحديث بوضوح في الجملة الأولى.',
        },
        {
          number: 2,
          correctAnswer: 'Begründung mit Beispiel',
          explanationDe: 'Verbinden Sie Ihre Meinung mit „weil“ oder „deshalb“ und nennen Sie ein konkretes Alltagsbeispiel.',
          explanationAr: 'ادعم رأيك بمثال واقعي من الحياة اليومية مع استخدام أدوات الربط السببية.',
        },
        {
          number: 3,
          correctAnswer: 'Aktive Interaktion & Rückfragen',
          explanationDe: 'Reagieren Sie direkt auf die Aussagen Ihres Gegenübers, statt nur auswendig gelernte Sätze vorzutragen.',
          explanationAr: 'تفاعل مباشرة مع كلام شريكك واطرح عليه سؤالاً متابعاً لإظهار طلاقة التواصل.',
        },
        {
          number: 4,
          correctAnswer: 'Gemeinsamer Abschluss',
          explanationDe: 'Fassen Sie die gemeinsame Einigung am Ende in einem klaren Satz zusammen.',
          explanationAr: 'لخّص الاتفاق النهائي في جملة واضحة ومهذبة في نهاية المحادثة.',
        },
      ],
      modelAnswerDe,
      assessmentCriteriaDe: [
        'Interaktion: Aktiv zuhören, nachfragen und auf Vorschläge eingehen.',
        'Ausdruck & Flüssigkeit: Verständliches Sprechtempo mit passenden B1-Redemitteln.',
        'Aussprache & Korrektheit: Deutliche Artikulation und klare Satzstruktur.',
      ],
      examTipDe:
        'Sprechen Sie in ganzen, ruhigen Sätzen und binden Sie Ihre Gesprächspartnerin aktiv mit Fragen wie „Was meinst du dazu?“ ein.',
      examTipAr:
        'تحدث بجمل هادئة وكاملة وأشرك زميلك في الحديث بأسئلة قصيرة مثل (ما رأيك في ذلك؟).',
    },
  };
}

function buildLesenTeil5(
  req: OesdB1WorksheetRequest,
  seed: number,
  variantIndex: number
): OesdB1GeneratedWorksheet {
  const city = pick(DACH_CITIES, seed, 2 + variantIndex);
  const openHour = 7 + ((seed + variantIndex) % 3);
  const closeHour = 20 + ((seed + variantIndex) % 3);
  const cancelDays = 3 + ((seed + variantIndex) % 4);
  const depositEuro = 10 + ((seed + variantIndex) % 4) * 5;
  const quietHour = 21 + ((seed + variantIndex) % 2);
  const maxDays = 14 + ((seed + variantIndex) % 3) * 7;

  const isGameRule = req.topicTitleDe.toLowerCase().includes('spielanleitung');
  const titleClean = req.topicTitleDe;

  const passages = isGameRule
    ? [
        {
          label: 'Abschnitt 1 · Spielziel & Vorbereitung',
          title: `${titleClean} — Grundregeln`,
          body: `Das Gesellschaftsspiel „${titleClean}“ eignet sich für 2 bis 5 Personen ab 10 Jahren. Vor Beginn erhält jede Person fünf Handkarten; die übrigen Karten bilden einen verdeckten Nachziehstapel in der Tischmitte. Wer zuletzt ein Buch zu Ende gelesen hat, beginnt die erste Runde.`,
        },
        {
          label: 'Abschnitt 2 · Spielzug & Sonderkarten',
          title: 'Ablauf pro Runde',
          body: `Wer am Zug ist, legt genau eine passende Karte offen ab und zieht anschließend eine neue Karte vom Stapel nach. Sonderkarten dürfen erst ab der zweiten Runde ausgespielt werden und verändern entweder die Spielrichtung oder ermöglichen einen Kartentausch mit dem linken Nachbarn.`,
        },
        {
          label: 'Abschnitt 3 · Zeitlimit & Punktewertung',
          title: 'Rundenende und Sieg',
          body: `Jede Runde dauert höchstens ${cancelDays * 3} Minuten. Sobald der Nachziehstapel aufgebraucht ist, zählt jede Person ihre gesammelten Punktepaare. Bei Gleichstand gewinnt die Person, die weniger Strafkarten auf der Hand behalten hat.`,
        },
        {
          label: 'Abschnitt 4 · Wichtige Hinweise',
          title: 'Fairness & Spielmaterial',
          body: `Während eines Zuges dürfen keine Karten heimlich getauscht oder vorgezeigt werden. Wenn eine Spielkarte beschädigt ist oder verloren geht, kann beim Verlag kostenlos eine Ersatzkarte nachbestellt werden.`,
        },
      ]
    : [
        {
          label: '§ 1 · Öffnungszeiten & Zugang',
          title: `${titleClean} (${city})`,
          body: `Die Einrichtung in ${city} ist von Montag bis Samstag jeweils von ${openHour}:00 bis ${closeHour}:00 Uhr zugänglich. Der letzte Einlass bzw. die letzte Annahme erfolgt stets 30 Minuten vor Schließung. An gesetzlichen Feiertagen gelten verkürzte Zeiten, die vorab am Eingang und online veröffentlicht werden.`,
        },
        {
          label: '§ 2 · Anmeldung, Gebühren & Kaution',
          title: 'Nutzungsbedingungen',
          body: `Für die Nutzung rund um „${titleClean}“ ist ein gültiger Lichtbildausweis oder Mitgliedsausweis vorzulegen. Bei bestimmten Angeboten fällt ein rückzahlbares Pfand von ${depositEuro} Euro an, das bei ordnungsgemäßer Rückgabe sofort erstattet wird. Eine kostenlose Stornierung ist bis spätestens ${cancelDays} Tage vor dem Termin schriftlich oder online möglich.`,
        },
        {
          label: '§ 3 · Sicherheit, Ordnung & Rücksichtnahme',
          title: 'Verhaltensregeln vor Ort',
          body: `Alle Besucherinnen und Nutzer werden gebeten, die bereitgestellten Einrichtungen sorgfältig zu behandeln und nach der Nutzung sauber zu hinterlassen. Ab ${quietHour}:00 Uhr gilt besondere Rücksichtnahme auf die Ruhezeit. Offenes Feuer, laute Musikboxen sowie das Abstellen von Gegenständen auf Fluchtwegen sind aus Sicherheitsgründen streng untersagt.`,
        },
        {
          label: '§ 4 · Fristen, Fundbüro & Haftung',
          title: 'Schlussbestimmungen',
          body: `Ausgeliehene Materialien, Schlüssel oder reservierte Plätze dürfen höchstens ${maxDays} Tage bzw. für die gebuchte Dauer genutzt werden und sind nicht auf andere Personen übertragbar. Für vergessene Wertsachen übernimmt die Verwaltung keine Haftung; gefundene Gegenstände werden jedoch vier Wochen lang an der Information aufbewahrt.`,
        },
      ];

  const tasks: OesdB1WorksheetTaskItem[] = isGameRule
    ? [
        {
          number: 1,
          prompt: `Wie viele Karten bekommt jede Person zu Beginn von „${titleClean}“?`,
          taskType: 'multiple_choice',
          options: [
            'a) Genau drei offene Karten',
            'b) Fünf Handkarten vor dem ersten Zug',
            'c) Alle Karten werden gleichmäßig verteilt',
          ],
          points: 1,
        },
        {
          number: 2,
          prompt: 'Ab wann dürfen Sonderkarten eingesetzt werden?',
          taskType: 'multiple_choice',
          options: [
            'a) Erst ab der zweiten Spielrunde',
            'b) Nur am Ende des gesamten Spiels',
            'c) Ausschließlich von der jüngsten Person',
          ],
          points: 1,
        },
        {
          number: 3,
          prompt: 'Wer gewinnt, wenn zwei Personen am Ende gleich viele Punkte haben?',
          taskType: 'multiple_choice',
          options: [
            'a) Die Person, die das Spiel begonnen hat',
            'b) Beide müssen eine komplett neue Partie spielen',
            'c) Die Person mit weniger Strafkarten auf der Hand',
          ],
          points: 1,
        },
        {
          number: 4,
          prompt: 'Was kann man tun, wenn eine Spielkarte verloren geht?',
          taskType: 'multiple_choice',
          options: [
            'a) Man kann kostenlos eine Ersatzkarte beim Verlag bestellen',
            'b) Man muss immer ein ganz neues Spiel kaufen',
            'c) Das Spiel darf dann nur noch zu zweit gespielt werden',
          ],
          points: 1,
        },
      ]
    : [
        {
          number: 1,
          prompt: `Wann ist bei „${titleClean}“ der letzte Einlass bzw. die letzte Annahme?`,
          taskType: 'multiple_choice',
          options: [
            `a) Genau um ${closeHour}:00 Uhr`,
            'b) 30 Minuten vor Schließung',
            'c) Nur am Vormittag nach telefonischer Anmeldung',
          ],
          points: 1,
        },
        {
          number: 2,
          prompt: 'Bis wann ist eine kostenlose Stornierung möglich?',
          taskType: 'multiple_choice',
          options: [
            `a) Bis spätestens ${cancelDays} Tage vor dem Termin`,
            'b) Noch zehn Minuten vor Beginn vor Ort',
            'c) Eine Stornierung ist grundsätzlich kostenpflichtig',
          ],
          points: 1,
        },
        {
          number: 3,
          prompt: 'Was ist laut § 3 aus Sicherheitsgründen streng verboten?',
          taskType: 'multiple_choice',
          options: [
            'a) Das Mitbringen eines gültigen Ausweises',
            'b) Das Abstellen von Gegenständen auf Fluchtwegen',
            'c) Die Nutzung der Einrichtung am Samstag',
          ],
          points: 1,
        },
        {
          number: 4,
          prompt: 'Was passiert mit Gegenständen, die vor Ort vergessen wurden?',
          taskType: 'multiple_choice',
          options: [
            'a) Die Verwaltung ersetzt den vollen Kaufpreis',
            'b) Sie werden noch am selben Abend entsorgt',
            'c) Sie werden vier Wochen lang an der Information aufbewahrt',
          ],
          points: 1,
        },
      ];

  const answers: OesdB1WorksheetSolutionItem[] = isGameRule
    ? [
        {
          number: 1,
          correctAnswer: 'b) Fünf Handkarten vor dem ersten Zug',
          explanationDe: 'In Abschnitt 1 steht ausdrücklich, dass jede Person zu Beginn fünf Handkarten erhält.',
          explanationAr: 'الإجابة b صحيحة لأن الفقرة الأولى توضح أن كل لاعب يحصل في البداية على خمس بطاقات.',
          evidenceQuote: 'Vor Beginn erhält jede Person fünf Handkarten',
        },
        {
          number: 2,
          correctAnswer: 'a) Erst ab der zweiten Spielrunde',
          explanationDe: 'Laut Abschnitt 2 dürfen Sonderkarten erst ab der zweiten Runde ausgespielt werden.',
          explanationAr: 'الإجابة a صحيحة لأن البطاقات الخاصة لا تُستخدم إلا ابتداءً من الجولة الثانية.',
          evidenceQuote: 'Sonderkarten dürfen erst ab der zweiten Runde ausgespielt werden',
        },
        {
          number: 3,
          correctAnswer: 'c) Die Person mit weniger Strafkarten auf der Hand',
          explanationDe: 'In Abschnitt 3 wird erklärt, dass bei Gleichstand weniger Strafkarten entscheiden.',
          explanationAr: 'الإجابة c صحيحة لأنه عند التعادل يفوز من لديه عدد أقل من بطاقات العقوبة.',
          evidenceQuote: 'Bei Gleichstand gewinnt die Person, die weniger Strafkarten auf der Hand behalten hat.',
        },
        {
          number: 4,
          correctAnswer: 'a) Man kann kostenlos eine Ersatzkarte beim Verlag bestellen',
          explanationDe: 'Abschnitt 4 weist darauf hin, dass Ersatzkarten beim Verlag kostenlos nachbestellt werden können.',
          explanationAr: 'الإجابة a صحيحة لأن دار النشر توفر بطاقة بديلة مجاناً عند الضياع أو التلف.',
          evidenceQuote: 'kann beim Verlag kostenlos eine Ersatzkarte nachbestellt werden.',
        },
      ]
    : [
        {
          number: 1,
          correctAnswer: 'b) 30 Minuten vor Schließung',
          explanationDe: 'In § 1 steht, dass der letzte Einlass bzw. die letzte Annahme stets 30 Minuten vor Schließung erfolgt.',
          explanationAr: 'الإجابة b صحيحة لأن آخر موعد للدخول أو الاستلام هو دائماً قبل الإغلاق بـ 30 دقيقة.',
          evidenceQuote: 'Der letzte Einlass bzw. die letzte Annahme erfolgt stets 30 Minuten vor Schließung.',
        },
        {
          number: 2,
          correctAnswer: `a) Bis spätestens ${cancelDays} Tage vor dem Termin`,
          explanationDe: `Laut § 2 ist eine kostenlose Stornierung schriftlich oder online bis spätestens ${cancelDays} Tage vor dem Termin möglich.`,
          explanationAr: `الإجابة a صحيحة لأن الإلغاء المجاني متاح حتى ${cancelDays} أيام قبل الموعد.`,
          evidenceQuote: `Eine kostenlose Stornierung ist bis spätestens ${cancelDays} Tage vor dem Termin schriftlich oder online möglich.`,
        },
        {
          number: 3,
          correctAnswer: 'b) Das Abstellen von Gegenständen auf Fluchtwegen',
          explanationDe: 'In § 3 werden offenes Feuer, laute Musikboxen und Gegenstände auf Fluchtwegen ausdrücklich untersagt.',
          explanationAr: 'الإجابة b صحيحة لأن وضع الأغراض في ممرات الطوارئ ممنوع لأسباب تتعلق بالسلامة.',
          evidenceQuote: 'das Abstellen von Gegenständen auf Fluchtwegen sind aus Sicherheitsgründen streng untersagt.',
        },
        {
          number: 4,
          correctAnswer: 'c) Sie werden vier Wochen lang an der Information aufbewahrt',
          explanationDe: 'In § 4 steht, dass gefundene Gegenstände vier Wochen lang an der Information aufbewahrt werden.',
          explanationAr: 'الإجابة c صحيحة لأن المفقودات تُحفظ لمدة أربعة أسابيع في مكتب الاستعلامات.',
          evidenceQuote: 'gefundene Gegenstände werden jedoch vier Wochen lang an der Information aufbewahrt.',
        },
      ];

  const moduleMeta = getOesdB1ModuleMeta(req.module);
  const partMeta = moduleMeta.partFormats.teil5 ?? moduleMeta.partFormats.teil2;

  return {
    worksheetId: `local-oesd-zb1-${req.module}-${req.part}-${req.topicId}-v${variantIndex + 1}`,
    generatedAtIso: new Date().toISOString(),
    examStandard: 'ÖSD Zertifikat B1 (ZB1)',
    module: req.module,
    moduleLabelDe: moduleMeta.labelDe,
    part: req.part,
    partLabelDe: OESD_B1_PART_LABELS.teil5,
    topicId: req.topicId,
    topicTitleDe: req.topicTitleDe,
    topicTitleAr: req.topicTitleAr,
    formatLabelDe: partMeta.labelDe,
    durationMinutes: partMeta.durationHintMin,
    maxPoints: tasks.length,
    instructionsDe: `Lesen Sie das Infoblatt / die Ordnung „${req.topicTitleDe}“ sorgfältig und wählen Sie für jede Aufgabe (1–4) die richtige Lösung (a, b oder c).`,
    instructionsAr: `اقرأ النشرة الإرشادية أو النظام الداخلي «${req.topicTitleAr}» بدقة ثم اختر الإجابة الصحيحة (a أو b أو c) لكل سؤال (1–4).`,
    stimulusHeading: `Infoblatt & Regeln: ${req.topicTitleDe}`,
    contextNoteDe: `Prüfungsnahes Trainings-Set im Stil des ÖSD-Zertifikats B1 · ${req.categoryDe} · Variante ${variantIndex + 1}`,
    passages,
    guidelinePoints: [],
    usefulPhrases: [],
    tasks,
    solutionSheet: {
      sheetTitleDe: `Separates Lösungsblatt · Trainings-Set ÖSD B1 Lesen Teil 5`,
      answers,
      assessmentCriteriaDe: [
        '1 Punkt pro richtiger Multiple-Choice-Antwort (maximal 4 Punkte).',
        'Achten Sie bei Ordnungen und Infoblättern gezielt auf Fristen, Verbote („untersagt“, „nicht übertragbar“) und Ausnahmen.',
      ],
      examTipDe:
        'Suchen Sie in Regeltexten zuerst die passende Überschrift (§ 1–§ 4) zum Schlüsselwort der Frage – so finden Sie die genaue Textstelle in wenigen Sekunden.',
      examTipAr:
        'في نصوص القواعد والأنظمة الداخلية، ابحث أولاً عن عنوان الفقرة المطابق للكلمة المفتاحية في السؤال لتجد الإجابة الدقيقة بسرعة.',
    },
  };
}

/**
 * Generates a complete, deterministic, 100% local exam-like ÖSD Zertifikat B1 training worksheet
 * for EVERY single one of the 154 Lesen sets (Teil 1–5) and 82 Hören/Schreiben/Sprechen sets
 * with zero network dependency.
 */
export function buildLocalOesdB1Worksheet(
  request: OesdB1WorksheetRequest
): OesdB1GeneratedWorksheet {
  const variantIndex = parseVariantIndex(request.variantSeed);

  // Use the handcrafted starter sets for variant 0 of the legacy starter topics
  if (variantIndex === 0) {
    const starter = getLocalOesdB1FreeSampleFallback(
      request.module,
      request.part,
      request.topicId
    );
    if (starter) {
      if (request.module === 'hoeren') {
        return {
          ...starter,
          ...resolveWorksheetAudioFields(request),
        };
      }
      return starter;
    }
  }

  const seed = hashString(`${request.topicId}:${request.module}:${request.part}`);

  if (request.module === 'schreiben') {
    return buildSchreibenWorksheet(request, seed, variantIndex);
  }
  if (request.module === 'sprechen') {
    return buildSprechenWorksheet(request, seed, variantIndex);
  }

  const isHoeren = request.module === 'hoeren';
  const part: OesdB1PartKey = request.part;

  if (part === 'teil1') {
    return buildLesenOrHoerenTeil1(request, seed, variantIndex, isHoeren);
  }
  if (part === 'teil2') {
    return buildLesenOrHoerenTeil2(request, seed, variantIndex, isHoeren);
  }
  if (part === 'teil3') {
    return isHoeren
      ? buildHoerenTeil3(request, seed, variantIndex)
      : buildLesenTeil3(request, seed, variantIndex);
  }
  if (part === 'teil5') {
    return buildLesenTeil5(request, seed, variantIndex);
  }
  return buildLesenOrHoerenTeil4(request, seed, variantIndex, isHoeren);
}
