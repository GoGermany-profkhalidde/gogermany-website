import type {
  SavedVocabItem,
  UnifiedExamLevel,
  UnifiedExamProvider,
  UnifiedExamThemeSet,
} from '../types/unifiedExamTraining';

const LS_CUSTOM_SETS_KEY = 'gg_unified_exam_custom_sets_v1';
const LS_VOCAB_LIST_KEY = 'gg_unified_exam_vocab_list_v1';
const LS_BOOKMARKS_KEY = 'gg_unified_exam_set_bookmarks_v1';
const LS_THEME_KEY = 'gg_unified_exam_dark_mode_v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadCustomUnifiedExamSets(): UnifiedExamThemeSet[] {
  if (typeof window === 'undefined') return [];
  const parsed = safeParse<UnifiedExamThemeSet[]>(
    window.localStorage.getItem(LS_CUSTOM_SETS_KEY),
    []
  );
  return Array.isArray(parsed) ? parsed : [];
}

export function saveCustomUnifiedExamSet(
  newSet: UnifiedExamThemeSet
): UnifiedExamThemeSet[] {
  const existing = loadCustomUnifiedExamSets();
  const normalized: UnifiedExamThemeSet = { ...newSet, isCustomAdmin: true };
  const next = [
    normalized,
    ...existing.filter((item) => item.id !== normalized.id),
  ];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LS_CUSTOM_SETS_KEY, JSON.stringify(next));
  }
  return next;
}

export function deleteCustomUnifiedExamSet(id: string): UnifiedExamThemeSet[] {
  const next = loadCustomUnifiedExamSets().filter((item) => item.id !== id);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LS_CUSTOM_SETS_KEY, JSON.stringify(next));
  }
  return next;
}

export function loadSavedExamVocab(): SavedVocabItem[] {
  if (typeof window === 'undefined') return [];
  const parsed = safeParse<SavedVocabItem[]>(
    window.localStorage.getItem(LS_VOCAB_LIST_KEY),
    []
  );
  return Array.isArray(parsed) ? parsed : [];
}

export function saveExamVocabItem(item: SavedVocabItem): SavedVocabItem[] {
  const existing = loadSavedExamVocab();
  const key = item.word.trim().toLowerCase();
  const filtered = existing.filter(
    (entry) => entry.word.trim().toLowerCase() !== key
  );
  const next = [item, ...filtered].slice(0, 200);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LS_VOCAB_LIST_KEY, JSON.stringify(next));
  }
  return next;
}

export function removeExamVocabItem(id: string): SavedVocabItem[] {
  const next = loadSavedExamVocab().filter((entry) => entry.id !== id);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LS_VOCAB_LIST_KEY, JSON.stringify(next));
  }
  return next;
}

export function loadBookmarkedSetIds(): string[] {
  if (typeof window === 'undefined') return [];
  const parsed = safeParse<string[]>(
    window.localStorage.getItem(LS_BOOKMARKS_KEY),
    []
  );
  return Array.isArray(parsed) ? parsed : [];
}

export function toggleBookmarkedSetId(setId: string): string[] {
  const current = loadBookmarkedSetIds();
  const next = current.includes(setId)
    ? current.filter((id) => id !== setId)
    : [...current, setId];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LS_BOOKMARKS_KEY, JSON.stringify(next));
  }
  return next;
}

export function loadExamDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(LS_THEME_KEY) === 'dark';
}

export function saveExamDarkMode(isDark: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(LS_THEME_KEY, isDark ? 'dark' : 'light');
}

export interface JsonValidationResult {
  valid: boolean;
  errors: string[];
  parsed?: UnifiedExamThemeSet;
}

export function validateUnifiedExamSetJson(rawJson: string): JsonValidationResult {
  const errors: string[] = [];
  let data: unknown;
  try {
    data = JSON.parse(rawJson);
  } catch (err) {
    return {
      valid: false,
      errors: [
        `Ungültiges JSON-Format: ${err instanceof Error ? err.message : 'Syntaxfehler'}`,
      ],
    };
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, errors: ['Das JSON muss ein Objekt ({ ... }) sein.'] };
  }

  const obj = data as Record<string, unknown>;
  const provider = obj.provider;
  const level = obj.level;

  if (provider !== 'telc' && provider !== 'goethe' && provider !== 'oesd') {
    errors.push('Feld "provider" muss "telc", "goethe" oder "oesd" sein.');
  }
  if (level !== 'A1' && level !== 'A2' && level !== 'B1' && level !== 'B2') {
    errors.push('Feld "level" muss "A1", "A2", "B1" oder "B2" sein.');
  }
  if (typeof obj.title !== 'string' || obj.title.trim().length < 3) {
    errors.push('Feld "title" muss mindestens 3 Zeichen lang sein.');
  }

  const lesen = obj.lesen as Record<string, unknown> | undefined;
  if (!lesen || !Array.isArray(lesen.texts) || lesen.texts.length === 0) {
    errors.push('Abschnitt "lesen.texts" benötigt mindestens 1 Text-Karte.');
  }
  if (!lesen || !Array.isArray(lesen.questions) || lesen.questions.length === 0) {
    errors.push('Abschnitt "lesen.questions" benötigt mindestens 1 Aufgabe.');
  }

  const hoeren = obj.hoeren as Record<string, unknown> | undefined;
  if (!hoeren || !Array.isArray(hoeren.transcript) || hoeren.transcript.length === 0) {
    errors.push('Abschnitt "hoeren.transcript" benötigt mindestens 1 Sprecherzeile.');
  }
  if (!hoeren || !Array.isArray(hoeren.questions) || hoeren.questions.length === 0) {
    errors.push('Abschnitt "hoeren.questions" benötigt mindestens 1 Höraufgabe.');
  }

  const schreiben = obj.schreiben as Record<string, unknown> | undefined;
  if (
    !schreiben ||
    typeof schreiben.title !== 'string' ||
    !Array.isArray(schreiben.contentPoints) ||
    schreiben.contentPoints.length < 2
  ) {
    errors.push(
      'Abschnitt "schreiben" benötigt "title" und mindestens 2 "contentPoints".'
    );
  }

  const sprechen = obj.sprechen as Record<string, unknown> | undefined;
  if (!sprechen || !Array.isArray(sprechen.parts) || sprechen.parts.length !== 3) {
    errors.push(
      'Abschnitt "sprechen.parts" benötigt genau 3 Teile (Teil 1, Teil 2, Teil 3).'
    );
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const safeId =
    typeof obj.id === 'string' && obj.id.trim().length > 0
      ? obj.id.trim()
      : `custom_${provider}_${level}_${Date.now()}`;

  const parsed: UnifiedExamThemeSet = {
    ...(obj as unknown as UnifiedExamThemeSet),
    id: safeId,
    setNumber: Number(obj.setNumber) || 16,
    domain:
      obj.domain === 'gesundheit' ||
      obj.domain === 'arbeit' ||
      obj.domain === 'wohnen' ||
      obj.domain === 'umwelt' ||
      obj.domain === 'digitalisierung' ||
      obj.domain === 'bildung'
        ? obj.domain
        : 'arbeit',
    domainLabelDe:
      typeof obj.domainLabelDe === 'string' && obj.domainLabelDe.trim()
        ? obj.domainLabelDe.trim()
        : 'Eigenes Themen-Set',
    subtitleDe:
      typeof obj.subtitleDe === 'string' && obj.subtitleDe.trim()
        ? obj.subtitleDe.trim()
        : `${String(provider).toUpperCase()} ${String(level)} · Dozenten-Set`,
    officialDurationMinutes: Math.max(15, Number(obj.officialDurationMinutes) || 90),
    isCustomAdmin: true,
  };

  return { valid: true, errors: [], parsed };
}

export function getUnifiedExamJsonTemplate(
  provider: UnifiedExamProvider,
  level: UnifiedExamLevel
): string {
  const template: UnifiedExamThemeSet = {
    id: `custom_${provider}_${level}_${Date.now()}`,
    setNumber: 16,
    provider,
    level,
    domain: 'gesundheit',
    domainLabelDe: 'Gesundheit, Medizin & Pflege',
    title: 'Neues Prüfungsthema (z. B. Telemedizin im Alltag)',
    subtitleDe: `${provider.toUpperCase()} ${level} · Eigenes Themen-Set`,
    officialDurationMinutes: level === 'B2' ? 90 : level === 'B1' ? 90 : 60,
    isCustomAdmin: true,
    lesen: {
      instructionsDe: 'Lesen Sie die Texte sorgfältig und wählen Sie die richtige Lösung.',
      texts: [
        {
          id: 't1',
          label: 'Text 1',
          title: 'Videosprechstunde in der Hausarztpraxis',
          body: 'Immer mehr Praxen in Deutschland bieten neben dem persönlichen Termin auch digitale Videosprechstunden an. Besonders für Berufstätige und Patienten auf dem Land spart dieses Angebot wertvolle Zeit, da lange Anfahrtswege entfallen.',
        },
        {
          id: 't2',
          label: 'Text 2',
          title: 'Grenzen der digitalen Behandlung',
          body: 'Ärzte betonen jedoch, dass eine gründliche körperliche Untersuchung nicht vollständig ersetzt werden kann. Bei akuten Schmerzen bleibt der direkte Besuch in der Praxis oder Klinik weiterhin unverzichtbar.',
        },
      ],
      questions: [
        {
          id: 'q1',
          number: 1,
          targetTextId: 't1',
          targetTextLabel: 'Text 1',
          prompt: 'Welcher Vorteil der Videosprechstunde wird in Text 1 genannt?',
          options: [
            { key: 'a', label: 'Sie spart Zeit durch kürzere oder entfallende Anfahrtswege.' },
            { key: 'b', label: 'Sie ersetzt alle Krankenhäuser in ländlichen Regionen.' },
            { key: 'c', label: 'Sie ist nur am Wochenende verfügbar.' },
          ],
          correctKey: 'a',
          explanationDe: 'In Text 1 steht ausdrücklich, dass lange Anfahrtswege entfallen und Zeit gespart wird.',
          explanationAr: 'يذكر النص 1 بوضوح أن الاستشارة المرئية توفر الوقت وتغني عن المسافات الطويلة.',
          evidenceQuote: 'spart dieses Angebot wertvolle Zeit, da lange Anfahrtswege entfallen',
        },
        {
          id: 'q2',
          number: 2,
          targetTextId: 't2',
          targetTextLabel: 'Text 2',
          prompt: 'Was empfehlen Ärzte bei akuten Beschwerden laut Text 2?',
          options: [
            { key: 'a', label: 'Einen direkten Termin in der Praxis oder Klinik.' },
            { key: 'b', label: 'Eine kurze Nachricht per sozialem Netzwerk.' },
            { key: 'c', label: 'Eine Woche abzuwarten.' },
          ],
          correctKey: 'a',
          explanationDe: 'Laut Text 2 bleibt bei akuten Schmerzen der persönliche Besuch unverzichtbar.',
          explanationAr: 'وفقاً للنص 2، تبقى الزيارة المباشرة للعيادة أو المستشفى ضرورية عند الآلام الحادة.',
          evidenceQuote: 'Bei akuten Schmerzen bleibt der direkte Besuch in der Praxis oder Klinik weiterhin unverzichtbar.',
        },
      ],
    },
    ...(provider === 'telc'
      ? {
          sprachbausteine: {
            instructionsDe: 'Ergänzen Sie die Lücken [1] und [2] grammatikalisch korrekt.',
            texts: [
              {
                id: 'sb1',
                label: 'Text 1',
                title: 'Nachfrage zur Videosprechstunde',
                body: 'Sehr geehrtes Praxisteam, ich würde gerne wissen, [1] ich meinen nächsten Kontrolltermin online wahrnehmen kann. [2] meiner Arbeitszeiten ist ein Besuch am Vormittag leider schwierig.',
              },
            ],
            questions: [
              {
                id: 'sbq1',
                number: 1,
                targetTextId: 'sb1',
                targetTextLabel: 'Text 1',
                prompt: 'Lücke [1]: „... ich würde gerne wissen, [1] ich meinen Termin online wahrnehmen kann.“',
                options: [
                  { key: 'a', label: 'ob' },
                  { key: 'b', label: 'weil' },
                  { key: 'c', label: 'trotzdem' },
                ],
                correctKey: 'a',
                explanationDe: 'Indirekte Ja/Nein-Frage nach „wissen“ erfordert die Konjunktion „ob“.',
                explanationAr: 'السؤال غير المباشر بعد الفعل wissen يتطلب الأداة ob.',
              },
              {
                id: 'sbq2',
                number: 2,
                targetTextId: 'sb1',
                targetTextLabel: 'Text 1',
                prompt: 'Lücke [2]: „[2] meiner Arbeitszeiten ist ein Besuch am Vormittag schwierig.“',
                options: [
                  { key: 'a', label: 'Wegen' },
                  { key: 'b', label: 'Während' },
                  { key: 'c', label: 'Gegen' },
                ],
                correctKey: 'a',
                explanationDe: 'Kausale Präposition mit Genitiv: „Wegen meiner Arbeitszeiten“.',
                explanationAr: 'حرف الجر السببي Wegen يُستخدم مع حالة المضاف إليه (Genitiv).',
              },
            ],
          },
        }
      : {}),
    hoeren: {
      instructionsDe: 'Hören Sie den Dialog und entscheiden Sie, ob die Aussagen richtig oder falsch sind.',
      audioTitle: 'Gespräch an der Praxisrezeption',
      audioDurationLabel: '01:30',
      transcript: [
        {
          id: 'h1',
          speaker: 'Rezeption',
          text: 'Guten Tag, Praxis Dr. Weber. Wie kann ich Ihnen helfen?',
        },
        {
          id: 'h2',
          speaker: 'Patient',
          text: 'Guten Tag! Ich möchte gern meine Laborwerte besprechen. Ist dafür eine Videosprechstunde möglich?',
        },
        {
          id: 'h3',
          speaker: 'Rezeption',
          text: 'Ja, sehr gerne. Am Donnerstag um 17 Uhr haben wir noch einen freien Online-Termin. Den Zugangslink erhalten Sie vorab per E-Mail.',
        },
      ],
      questions: [
        {
          id: 'hq1',
          number: 1,
          prompt: 'Der Patient möchte seine Laborwerte in einer Videosprechstunde besprechen.',
          options: [
            { key: 'richtig', label: 'Richtig' },
            { key: 'falsch', label: 'Falsch' },
          ],
          correctKey: 'richtig',
          explanationDe: 'Der Patient fragt direkt nach einer Videosprechstunde zur Besprechung seiner Laborwerte.',
          explanationAr: 'يطلب المريض مباشرة استشارة مرئية لمناقشة نتائج المختبر.',
        },
        {
          id: 'hq2',
          number: 2,
          prompt: 'Der Online-Termin findet am Freitagvormittag statt.',
          options: [
            { key: 'richtig', label: 'Richtig' },
            { key: 'falsch', label: 'Falsch' },
          ],
          correctKey: 'falsch',
          explanationDe: 'Die Rezeption nennt Donnerstag um 17 Uhr, nicht Freitagvormittag.',
          explanationAr: 'الموعد يوم الخميس الساعة 17:00 وليس صباح الجمعة.',
        },
      ],
    },
    schreiben: {
      taskType: 'Formelle E-Mail',
      title: 'Terminanfrage für eine Videosprechstunde',
      situation: 'Sie möchten einen Folgetermin in Ihrer Hausarztpraxis online vereinbaren.',
      instructionsDe: 'Schreiben Sie eine höfliche E-Mail und gehen Sie auf alle drei Inhaltspunkte ein.',
      register: 'formell',
      minWords: level === 'A1' ? 40 : level === 'A2' ? 70 : level === 'B1' ? 110 : 150,
      contentPoints: [
        'Grund Ihres Schreibens (Besprechung der Untersuchungsergebnisse)',
        'Warum ein persönlicher Termin diese Woche schwierig ist',
        'Bitte um zwei Terminvorschläge am späten Nachmittag',
      ],
      redemittel: [
        {
          category: 'Einleitung',
          phrases: [
            'Sehr geehrtes Praxisteam,',
            'ich wende mich heute mit einer kurzen Terminanfrage an Sie.',
          ],
        },
        {
          category: 'Hauptteil & Schluss',
          phrases: [
            'Aus beruflichen Gründen ist es mir leider nicht möglich, vormittags persönlich vorbeizukommen.',
            'Über eine kurze Rückmeldung mit passenden Terminvorschlägen würde ich mich sehr freuen.',
          ],
        },
      ],
      modelSolution:
        'Sehr geehrtes Praxisteam,\n\nich wende mich heute an Sie, weil ich gerne meine aktuellen Untersuchungsergebnisse besprechen möchte. Da ich in dieser Woche ganztägig arbeite, ist ein persönlicher Termin am Vormittag für mich leider schwer zu organisieren.\n\nDeshalb möchte ich freundlich fragen, ob wir das Gespräch als Videosprechstunde durchführen könnten. Könnten Sie mir bitte ein bis zwei freie Termine am späten Nachmittag ab 17:00 Uhr vorschlagen?\n\nFür Ihre Mühe und eine kurze Rückmeldung danke ich Ihnen im Voraus.\n\nMit freundlichen Grüßen\nYoussef Amrani',
      modelSolutionNotesDe: 'Klare Struktur, alle drei Leitpunkte vollständig abgedeckt, höfliches Register.',
    },
    sprechen: {
      instructionsDe: 'Bereiten Sie alle drei Prüfungsteile systematisch mit den Leitfragen und Redemitteln vor.',
      parts: [
        {
          partNumber: 1,
          title: 'Teil 1: Präsentation / Kontaktaufnahme',
          subtitle: 'Erfahrungen mit digitalen Gesundheitsangeboten vorstellen',
          taskDescription: 'Berichten Sie kurz über Ihre Erfahrungen mit Arztterminen oder digitalen Gesundheits-Apps.',
          exampleTopics: ['Online-Terminbuchung', 'Gesundheits-Apps im Alltag'],
          guidingQuestions: [
            'Welche digitalen Angebote im Gesundheitsbereich kennen Sie?',
            'Welche Vorteile sehen Sie im Alltag?',
          ],
          redemittel: [
            {
              de: 'Ich möchte heute kurz über meine Erfahrungen mit digitalen Arztterminen sprechen.',
              ar: 'أود اليوم التحدث باختصار عن تجربتي مع المواعيد الطبية الرقمية.',
            },
          ],
          sampleDialogue: [
            {
              speaker: 'Prüfling',
              text: 'Ich buche meine Arzttermine meistens online, weil man sofort alle freien Zeiten sieht und nicht lange in der Warteschleife hängt.',
            },
            {
              speaker: 'Prüfer/in',
              text: 'Vielen Dank! Und wie finden Sie Videosprechstunden?',
            },
          ],
        },
        {
          partNumber: 2,
          title: 'Teil 2: Diskussion / Meinungsaustausch',
          subtitle: 'Telemedizin – Chancen und Grenzen',
          taskDescription: 'Tauschen Sie Argumente für und gegen Online-Arztgespräche aus.',
          exampleTopics: ['Zeitersparnis vs. persönliche Untersuchung', 'Datenschutz bei Gesundheitsdaten'],
          guidingQuestions: [
            'Wann ist eine Videosprechstunde sinnvoll?',
            'Welche Risiken sollten beachtet werden?',
          ],
          redemittel: [
            {
              de: 'Einerseits spart man viel Zeit, andererseits ist der persönliche Kontakt oft unverzichtbar.',
              ar: 'من ناحية يوفر ذلك الكثير من الوقت، ومن ناحية أخرى يبقى التواصل الشخصي ضرورياً غالباً.',
            },
          ],
          sampleDialogue: [
            {
              speaker: 'Partner A',
              text: 'Für Befundbesprechungen finde ich Online-Termine ideal, besonders wenn man weit entfernt wohnt.',
            },
            {
              speaker: 'Partner B',
              text: 'Da stimme ich dir zu, aber bei neuen Beschwerden möchte ich lieber persönlich untersucht werden.',
            },
          ],
        },
        {
          partNumber: 3,
          title: 'Teil 3: Gemeinsam etwas planen',
          subtitle: 'Gesundheitstag an der Sprachschule organisieren',
          taskDescription: 'Planen Sie gemeinsam einen kurzen Informationsabend zum Thema Gesundheit.',
          exampleTopics: ['Termin & Raum', 'Referenten einladen', 'Werbung & Verpflegung'],
          guidingQuestions: [
            'Wann soll der Informationsabend stattfinden?',
            'Wer übernimmt welche Aufgabe?',
          ],
          redemittel: [
            {
              de: 'Wie wäre es, wenn wir den Abend am Freitag um 18 Uhr organisieren?',
              ar: 'ما رأيك لو ننظم الأمسية يوم الجمعة الساعة السادسة مساءً؟',
            },
          ],
          sampleDialogue: [
            {
              speaker: 'Partner A',
              text: 'Sollen wir eine Pflegekraft einladen, die Tipps gegen Stress im Alltag gibt?',
            },
            {
              speaker: 'Partner B',
              text: 'Das ist eine großartige Idee! Ich kann mich um die Einladungen und den Raum kümmern.',
            },
          ],
        },
      ],
    },
  };

  return JSON.stringify(template, null, 2);
}
