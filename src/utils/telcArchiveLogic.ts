import type { DozentenExamPaper } from '../types/dozentenExam';
import type {
  PublishToArchiveOptions,
  TelcArchiveEvaluationItem,
  TelcArchiveEvaluationResult,
  TelcArchiveFilterState,
  TelcArchivePartId,
  TelcArchiveTopicCard,
  TelcArchiveVersion,
} from '../types/telcArchive';

export interface TelcArchivePartMeta {
  id: TelcArchivePartId;
  labelDe: string;
  shortLabelDe: string;
  labelAr: string;
  badgeLabel: string;
}

export const TELC_ARCHIVE_PARTS: TelcArchivePartMeta[] = [
  {
    id: 'lesen-1',
    labelDe: 'Lesen Teil 1',
    shortLabelDe: 'Lesen 1',
    labelAr: 'القراءة – الجزء 1',
    badgeLabel: 'Teil 1',
  },
  {
    id: 'lesen-2',
    labelDe: 'Lesen Teil 2',
    shortLabelDe: 'Lesen 2',
    labelAr: 'القراءة – الجزء 2',
    badgeLabel: 'Teil 2',
  },
  {
    id: 'lesen-3',
    labelDe: 'Lesen Teil 3',
    shortLabelDe: 'Lesen 3',
    labelAr: 'القراءة – الجزء 3',
    badgeLabel: 'Teil 3',
  },
  {
    id: 'sprachbausteine-1',
    labelDe: 'Sprachbausteine 1',
    shortLabelDe: 'Sprachb. 1',
    labelAr: 'القواعد – الجزء 1',
    badgeLabel: 'Sprachb. 1',
  },
  {
    id: 'sprachbausteine-2',
    labelDe: 'Sprachbausteine 2',
    shortLabelDe: 'Sprachb. 2',
    labelAr: 'القواعد – الجزء 2',
    badgeLabel: 'Sprachb. 2',
  },
  {
    id: 'hoeren-schreiben',
    labelDe: 'Hören & Schreiben',
    shortLabelDe: 'Hören & Schr.',
    labelAr: 'الاستماع والكتابة',
    badgeLabel: 'Hören & Schr.',
  },
];

export function getArchivePartMeta(part: TelcArchivePartId): TelcArchivePartMeta {
  return TELC_ARCHIVE_PARTS.find((p) => p.id === part) ?? TELC_ARCHIVE_PARTS[0];
}

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

export function filterArchiveTopics(
  topics: TelcArchiveTopicCard[],
  filters: TelcArchiveFilterState
): TelcArchiveTopicCard[] {
  const normalizedQuery = normalizeSearchText(filters.query);

  return topics.filter((topic) => {
    if (topic.level !== filters.level) return false;
    if (topic.part !== filters.part) return false;
    if (filters.variantsOnly && topic.versions.length < 2) return false;

    if (!normalizedQuery) return true;

    const haystack = [
      topic.titleDe,
      topic.titleAr,
      topic.subtitleDe ?? '',
      ...(topic.tags ?? []),
    ]
      .map(normalizeSearchText)
      .join(' ');

    return haystack.includes(normalizedQuery);
  });
}

export function mergeArchiveTopics(
  builtIn: TelcArchiveTopicCard[],
  custom: TelcArchiveTopicCard[]
): TelcArchiveTopicCard[] {
  const map = new Map<string, TelcArchiveTopicCard>();

  for (const card of builtIn) {
    map.set(card.id, {
      ...card,
      versions: [...card.versions].sort((a, b) => a.versionNumber - b.versionNumber),
    });
  }

  for (const customCard of custom) {
    if (customCard.targetTopicId && map.has(customCard.targetTopicId)) {
      const target = map.get(customCard.targetTopicId)!;
      const mergedVersions: TelcArchiveVersion[] = [...target.versions];
      for (const incomingVersion of customCard.versions) {
        const nextNum = Math.min(3, mergedVersions.length + 1) as 1 | 2 | 3;
        const exists = mergedVersions.some(
          (v) =>
            v.versionNumber === incomingVersion.versionNumber &&
            v.createdAt &&
            v.createdAt === incomingVersion.createdAt
        );
        if (!exists && mergedVersions.length < 3) {
          mergedVersions.push({
            ...incomingVersion,
            versionNumber: nextNum,
            versionLabel: `Version ${nextNum}`,
          });
        }
      }
      map.set(customCard.targetTopicId, {
        ...target,
        versions: mergedVersions.sort((a, b) => a.versionNumber - b.versionNumber),
      });
      continue;
    }

    map.set(customCard.id, {
      ...customCard,
      isCustom: true,
      versions: [...customCard.versions].sort((a, b) => a.versionNumber - b.versionNumber),
    });
  }

  // Custom cards first when newly added, followed by built-in order
  const customCards: TelcArchiveTopicCard[] = [];
  const builtInCards: TelcArchiveTopicCard[] = [];
  for (const card of map.values()) {
    if (card.isCustom) {
      customCards.push(card);
    } else {
      builtInCards.push(card);
    }
  }

  customCards.sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
  return [...customCards, ...builtInCards];
}

export function evaluateArchiveVersion(
  version: TelcArchiveVersion,
  answers: Record<string, string>
): TelcArchiveEvaluationResult {
  const payload = version.payload;
  const items: TelcArchiveEvaluationItem[] = [];

  if (payload.kind === 'lesen-1') {
    const headlineMap = new Map(payload.headlines.map((h) => [h.key.toLowerCase(), h.text]));
    for (const item of payload.texts) {
      const userAnswer = (answers[item.id] ?? '').trim().toLowerCase();
      const correct = item.correctHeadline.trim().toLowerCase();
      const headlineText = headlineMap.get(correct) ?? '';
      items.push({
        id: item.id,
        number: item.number,
        userAnswer,
        correctAnswer: correct,
        correctDisplay: headlineText ? `${correct.toUpperCase()} – ${headlineText}` : correct.toUpperCase(),
        isCorrect: userAnswer !== '' && userAnswer === correct,
        isUnanswered: userAnswer === '',
        explanationDe: item.explanationDe,
        explanationAr: item.explanationAr,
      });
    }
  } else if (payload.kind === 'lesen-2') {
    for (const q of payload.questions) {
      const userAnswer = (answers[q.id] ?? '').trim().toLowerCase();
      const correct = q.correctKey.trim().toLowerCase() as 'a' | 'b' | 'c';
      items.push({
        id: q.id,
        number: q.number,
        userAnswer,
        correctAnswer: correct,
        correctDisplay: `${correct.toUpperCase()} – ${q.options[correct]}`,
        isCorrect: userAnswer !== '' && userAnswer === correct,
        isUnanswered: userAnswer === '',
        explanationDe: q.explanationDe,
        explanationAr: q.explanationAr,
      });
    }
  } else if (payload.kind === 'lesen-3') {
    const adMap = new Map(payload.ads.map((ad) => [ad.key.toLowerCase(), ad.title]));
    for (const sit of payload.situations) {
      const userAnswer = (answers[sit.id] ?? '').trim().toLowerCase();
      const correct = sit.correctAd.trim().toLowerCase();
      const adTitle =
        correct === 'x'
          ? 'Keine Anzeige passt (Negativ-Falle)'
          : adMap.get(correct) ?? '';
      items.push({
        id: sit.id,
        number: sit.number,
        userAnswer,
        correctAnswer: correct,
        correctDisplay:
          correct === 'x'
            ? `X – ${adTitle}`
            : adTitle
            ? `${correct.toUpperCase()} – ${adTitle}`
            : correct.toUpperCase(),
        isCorrect: userAnswer !== '' && userAnswer === correct,
        isUnanswered: userAnswer === '',
        explanationDe: sit.explanationDe,
        explanationAr: sit.explanationAr,
      });
    }
  } else if (payload.kind === 'sprachbausteine-1') {
    for (const item of payload.items) {
      const userAnswer = (answers[item.id] ?? '').trim().toLowerCase();
      const correct = item.correctKey.trim().toLowerCase() as 'a' | 'b' | 'c';
      items.push({
        id: item.id,
        number: item.number,
        userAnswer,
        correctAnswer: correct,
        correctDisplay: `${correct.toUpperCase()} – ${item.options[correct]}`,
        isCorrect: userAnswer !== '' && userAnswer === correct,
        isUnanswered: userAnswer === '',
        explanationDe: item.explanationDe,
        explanationAr: item.explanationAr,
      });
    }
  } else if (payload.kind === 'sprachbausteine-2') {
    const bankMap = new Map(payload.wordBank.map((w) => [w.key.toLowerCase(), w.word]));
    for (const item of payload.items) {
      const userAnswer = (answers[item.id] ?? '').trim().toLowerCase();
      const correct = item.correctKey.trim().toLowerCase();
      const word = bankMap.get(correct) ?? '';
      items.push({
        id: item.id,
        number: item.number,
        userAnswer,
        correctAnswer: correct,
        correctDisplay: word ? `${correct.toUpperCase()} – ${word}` : correct.toUpperCase(),
        isCorrect: userAnswer !== '' && userAnswer === correct,
        isUnanswered: userAnswer === '',
        explanationDe: item.explanationDe,
        explanationAr: item.explanationAr,
      });
    }
  } else if (payload.kind === 'hoeren-schreiben') {
    for (const item of payload.listeningItems) {
      const userAnswer = (answers[item.id] ?? '').trim().toLowerCase();
      const correct = item.isTrue ? 'richtig' : 'falsch';
      items.push({
        id: item.id,
        number: item.number,
        userAnswer,
        correctAnswer: correct,
        correctDisplay: item.isTrue ? 'Richtig (صحيح)' : 'Falsch (خطأ)',
        isCorrect: userAnswer !== '' && userAnswer === correct,
        isUnanswered: userAnswer === '',
        explanationDe: item.explanationDe,
        explanationAr: item.explanationAr,
      });
    }
  }

  const totalCount = items.length;
  const correctCount = items.filter((item) => item.isCorrect).length;
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return {
    correctCount,
    totalCount,
    percentage,
    passed: percentage >= 60,
    items,
  };
}

function sanitizeArchiveId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
  return cleaned || `archive-${Date.now()}`;
}

export function convertDozentenExamToArchiveTopics(
  exam: DozentenExamPaper,
  options: PublishToArchiveOptions
): TelcArchiveTopicCard[] {
  const nowIso = new Date().toISOString();
  const baseSlug = sanitizeArchiveId(`${options.level}-${options.titleDe}-${Date.now().toString(36)}`);
  const cards: TelcArchiveTopicCard[] = [];

  for (const part of options.partsToPublish) {
    let version: TelcArchiveVersion | null = null;

    if (part === 'lesen-1' && exam.leseverstehen?.teil1?.texts?.length) {
      const t1 = exam.leseverstehen.teil1;
      const headlineLookup = new Map(t1.headlines.map((h) => [h.key.toLowerCase(), h.text]));
      version = {
        versionNumber: options.mode === 'append-version' ? 2 : 1,
        versionLabel: options.mode === 'append-version' ? 'Version 2' : 'Version 1',
        estimatedMinutes: 15,
        source: 'dozenten-studio',
        createdAt: nowIso,
        payload: {
          kind: 'lesen-1',
          instructionDe:
            t1.instruction ||
            'Lesen Sie zuerst die zehn Überschriften (a–j). Lesen Sie dann die fünf Texte (1–5) und entscheiden Sie, welche Überschrift am besten zu welchem Text passt.',
          instructionAr:
            'اقرأ العناوين العشرة (a–j) أولاً، ثم اقرأ النصوص الخمسة (1–5) واختر العنوان الأنسب لكل نص.',
          headlines: t1.headlines.map((h) => ({ key: h.key.toLowerCase(), text: h.text })),
          texts: t1.texts.map((txt) => {
            const key = txt.correctHeadline.toLowerCase();
            const matchedTitle = headlineLookup.get(key) ?? '';
            return {
              id: `l1-${txt.number}`,
              number: txt.number,
              text: txt.text,
              correctHeadline: key,
              explanationDe: matchedTitle
                ? `Die Kernaussage von Text ${txt.number} entspricht der Überschrift ${key.toUpperCase()} („${matchedTitle}“).`
                : `Überschrift ${key.toUpperCase()} fasst die Hauptaussage von Text ${txt.number} am genauesten zusammen.`,
              explanationAr: `الفكرة الأساسية للنص ${txt.number} تطابق العنوان (${key.toUpperCase()}) بشكل دقيق.`,
            };
          }),
        },
      };
    } else if (part === 'lesen-2' && exam.leseverstehen?.teil2?.questions?.length) {
      const t2 = exam.leseverstehen.teil2;
      version = {
        versionNumber: options.mode === 'append-version' ? 2 : 1,
        versionLabel: options.mode === 'append-version' ? 'Version 2' : 'Version 1',
        estimatedMinutes: 20,
        source: 'dozenten-studio',
        createdAt: nowIso,
        payload: {
          kind: 'lesen-2',
          instructionDe:
            t2.instruction ||
            'Lesen Sie den folgenden Artikel sorgfältig und entscheiden Sie bei jeder Aufgabe, welche Lösung (a, b oder c) richtig ist.',
          instructionAr:
            'اقرأ المقال التالي بعناية واختر الإجابة الصحيحة (a أو b أو c) لكل سؤال.',
          articleTitle: t2.articleTitle || options.titleDe,
          articleSubtitle: t2.articleSubtitle,
          articleParagraphs: t2.articleParagraphs,
          questions: t2.questions.map((q) => ({
            id: `l2-${q.number}`,
            number: q.number,
            question: q.question,
            options: q.options,
            correctKey: q.correctKey,
            explanationDe: `Im Text wird Option ${q.correctKey.toUpperCase()} („${q.options[q.correctKey]}“) inhaltlich direkt bestätigt.`,
            explanationAr: `النص يؤكد بوضوح الخيار (${q.correctKey.toUpperCase()}) كإجابة صحيحة لهذا السؤال.`,
          })),
        },
      };
    } else if (part === 'lesen-3' && exam.leseverstehen?.teil3?.situations?.length) {
      const t3 = exam.leseverstehen.teil3;
      const adLookup = new Map(t3.ads.map((a) => [a.key.toLowerCase(), a.title]));
      version = {
        versionNumber: options.mode === 'append-version' ? 2 : 1,
        versionLabel: options.mode === 'append-version' ? 'Version 2' : 'Version 1',
        estimatedMinutes: 15,
        source: 'dozenten-studio',
        createdAt: nowIso,
        payload: {
          kind: 'lesen-3',
          instructionDe:
            t3.instruction ||
            'Lesen Sie die zehn Situationen (11–20) und die zwölf Anzeigen (a–l). Welche Anzeige passt zu welcher Situation? Wenn keine Anzeige passt, wählen Sie X.',
          instructionAr:
            'اقرأ المواقف العشرة (11–20) والإعلانات الاثني عشر (a–l)، ثم اختر الإعلان المناسب لكل موقف أو (X) إذا لم يناسب أي إعلان.',
          ads: t3.ads.map((a) => ({ key: a.key.toLowerCase(), title: a.title, text: a.text })),
          situations: t3.situations.map((s) => {
            const key = s.correctAd.toLowerCase();
            const adTitle = adLookup.get(key);
            return {
              id: `l3-${s.number}`,
              number: s.number,
              text: s.text,
              correctAd: key,
              explanationDe:
                key === 'x'
                  ? 'Keine der Anzeigen a–l erfüllt alle Bedingungen dieser Situation (richtige Lösung: X).'
                  : `Anzeige ${key.toUpperCase()}${adTitle ? ` („${adTitle}“)` : ''} erfüllt genau die gesuchten Kriterien.`,
              explanationAr:
                key === 'x'
                  ? 'لا يوجد أي إعلان يلبي جميع شروط هذا الموقف، لذلك الإجابة الصحيحة هي (X).'
                  : `الإعلان (${key.toUpperCase()}) يطابق تماماً متطلبات هذا الموقف.`,
            };
          }),
        },
      };
    } else if (part === 'sprachbausteine-1' && exam.sprachbausteine?.teil1?.items?.length) {
      const s1 = exam.sprachbausteine.teil1;
      version = {
        versionNumber: options.mode === 'append-version' ? 2 : 1,
        versionLabel: options.mode === 'append-version' ? 'Version 2' : 'Version 1',
        estimatedMinutes: 10,
        source: 'dozenten-studio',
        createdAt: nowIso,
        payload: {
          kind: 'sprachbausteine-1',
          instructionDe:
            s1.instruction ||
            'Lesen Sie den folgenden Text und entscheiden Sie, welches Wort (a, b oder c) in die jeweilige Lücke passt.',
          instructionAr:
            'اقرأ النص التالي واختر الكلمة أو التركيب النحوي الصحيح (a أو b أو c) لكل فراغ.',
          textTitle: s1.textTitle || options.titleDe,
          textWithGaps: s1.textWithGaps,
          items: s1.items.map((item) => ({
            id: `sb1-${item.number}`,
            number: item.number,
            options: item.options,
            correctKey: item.correctKey,
            explanationDe: `Grammatikalisch und kontextuell passt hier nur „${item.options[item.correctKey]}“ (Option ${item.correctKey.toUpperCase()}).`,
            explanationAr: `من حيث القواعد والسياق، الخيار الصحيح هو (${item.correctKey.toUpperCase()}): „${item.options[item.correctKey]}“.`,
          })),
        },
      };
    } else if (part === 'sprachbausteine-2' && exam.sprachbausteine?.teil2?.items?.length) {
      const s2 = exam.sprachbausteine.teil2;
      const bankLookup = new Map(s2.wordBank.map((w) => [w.key.toLowerCase(), w.word]));
      version = {
        versionNumber: options.mode === 'append-version' ? 2 : 1,
        versionLabel: options.mode === 'append-version' ? 'Version 2' : 'Version 1',
        estimatedMinutes: 10,
        source: 'dozenten-studio',
        createdAt: nowIso,
        payload: {
          kind: 'sprachbausteine-2',
          instructionDe:
            s2.instruction ||
            'Lesen Sie den folgenden Text und wählen Sie aus dem Wortkasten (a–o) das passende Wort für jede Lücke. Jedes Wort kann nur einmal verwendet werden.',
          instructionAr:
            'اقرأ النص التالي واختر الكلمة المناسبة من قائمة الكلمات (a–o) لكل فراغ. كل كلمة تُستخدم مرة واحدة فقط.',
          textTitle: s2.textTitle || options.titleDe,
          textWithGaps: s2.textWithGaps,
          wordBank: s2.wordBank.map((w) => ({ key: w.key.toLowerCase(), word: w.word })),
          items: s2.items.map((item) => {
            const key = item.correctKey.toLowerCase();
            const word = bankLookup.get(key) ?? '';
            return {
              id: `sb2-${item.number}`,
              number: item.number,
              correctKey: key,
              explanationDe: word
                ? `In Lücke ${item.number} verlangt der Satzbau den Ausdruck „${word}“ (${key.toUpperCase()}).`
                : `Für Lücke ${item.number} ist Option ${key.toUpperCase()} grammatikalisch richtig.`,
              explanationAr: word
                ? `في الفراغ ${item.number} تتطلب الجملة الكلمة „${word}“ (${key.toUpperCase()}).`
                : `في الفراغ ${item.number} الخيار الصحيح هو (${key.toUpperCase()}).`,
            };
          }),
        },
      };
    } else if (part === 'hoeren-schreiben' && exam.hoerverstehen && exam.schreiben) {
      const listeningLines =
        exam.hoerverstehen.teil2?.dialogue?.length
          ? exam.hoerverstehen.teil2.dialogue
          : exam.hoerverstehen.teil1.items.map((it) => ({
              speaker: it.label,
              text: it.transcript,
            }));

      const listeningStatements =
        exam.hoerverstehen.teil2?.statements?.length
          ? exam.hoerverstehen.teil2.statements.slice(0, 6).map((st) => ({
              id: `hs-${st.number}`,
              number: st.number,
              statement: st.statement,
              isTrue: st.isTrue,
              explanationDe: st.isTrue
                ? 'Diese Aussage wird im Hörtext ausdrücklich bestätigt (Richtig).'
                : 'Diese Aussage widerspricht den Informationen im Hörtext (Falsch).',
              explanationAr: st.isTrue
                ? 'هذه الجملة مؤكدة بوضوح في النص المسموع (صحيح).'
                : 'هذه الجملة تتعارض مع ما ورد في النص المسموع (خطأ).',
            }))
          : exam.hoerverstehen.teil1.items.map((it) => ({
              id: `hs-${it.number}`,
              number: it.number,
              statement: it.statement,
              isTrue: it.isTrue,
              explanationDe: it.isTrue
                ? 'Die Aussage stimmt mit der Meldung überein (Richtig).'
                : 'Die Meldung nennt andere Fakten (Falsch).',
              explanationAr: it.isTrue
                ? 'الجملة تطابق ما جاء في الخبر المسموع (صحيح).'
                : 'الخبر المسموع يذكر معلومات مختلفة (خطأ).',
            }));

      const modelText = [
        exam.schreiben.modelAnswer.subject ? `Betreff: ${exam.schreiben.modelAnswer.subject}` : '',
        exam.schreiben.modelAnswer.salutation,
        ...exam.schreiben.modelAnswer.paragraphs,
        exam.schreiben.modelAnswer.closing,
      ]
        .filter(Boolean)
        .join('\n\n');

      version = {
        versionNumber: options.mode === 'append-version' ? 2 : 1,
        versionLabel: options.mode === 'append-version' ? 'Version 2' : 'Version 1',
        estimatedMinutes: 30,
        source: 'dozenten-studio',
        createdAt: nowIso,
        payload: {
          kind: 'hoeren-schreiben',
          instructionDe:
            'Hören Sie den Beitrag ab und bewerten Sie die Aussagen (Richtig/Falsch). Bearbeiten Sie anschließend die Schreibaufgabe mit Checkliste und Musterlösung.',
          instructionAr:
            'استمع إلى التسجيل الصوتي وحدد هل الجمل صحيحة أم خاطئة، ثم تدرب على مهمة الكتابة مع قائمة التحقق والنموذج.',
          listeningTitle: exam.hoerverstehen.teil2?.interviewTitle || options.titleDe,
          listeningContextDe:
            exam.hoerverstehen.teil2?.contextNote ||
            `Hörverstehen zum Thema „${options.titleDe}“ (${options.level}).`,
          listeningContextAr: `تمرين الاستماع حول موضوع „${options.titleAr || options.titleDe}“ لمستوى ${options.level}.`,
          listeningTranscript: listeningLines,
          listeningItems: listeningStatements,
          writingTask: {
            titleDe: exam.schreiben.title || `Schreibaufgabe: ${options.titleDe}`,
            titleAr: `مهمة الكتابة: ${options.titleAr || options.titleDe}`,
            situationDe: `${exam.schreiben.situation} ${exam.schreiben.promptText}`.trim(),
            promptPointsDe: exam.schreiben.contentPoints,
            promptPointsAr: exam.schreiben.contentPoints.map(
              (_, idx) => `النقطة ${idx + 1}: عالج هذا المحور بوضوح في رسالتك.`
            ),
            minWords: exam.schreiben.minWords || (options.level === 'B2' ? 150 : 120),
            modelAnswer: modelText,
            checklistDe: [
              'Passende Anrede und Betreffzeile formuliert',
              'Alle geforderten Leitpunkte vollständig abgedeckt',
              'Mindestwortzahl erreicht und Absätze klar gegliedert',
              'Höflicher Schlussgruß passend zur Textsorte',
            ],
          },
        },
      };
    }

    if (!version) continue;

    cards.push({
      id: `telc-arch-${part}-${baseSlug}`.slice(0, 120),
      level: options.level,
      part,
      titleDe: options.titleDe.trim(),
      titleAr: options.titleAr.trim() || options.titleDe.trim(),
      subtitleDe: `Dozenten-Studio · ${exam.institute} ${options.level}`,
      tags: [options.level, exam.institute, 'Dozenten-Studio'],
      versions: [version],
      isCustom: true,
      targetTopicId:
        options.mode === 'append-version' && options.partsToPublish.length === 1
          ? options.targetTopicId
          : undefined,
      publishedAt: nowIso,
    });
  }

  return cards;
}
