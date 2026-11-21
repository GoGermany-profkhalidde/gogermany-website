import type { Exercise } from '../types/exam';

export const B1_EXERCISES: Exercise[] = [
  {
    id: 'b1-schreiben-einladung',
    level: 'B1',
    category: 'schreiben',
    title: 'Einladung zur Geburtstagsfeier — E-Mail',
    taskType: 'Schreiben B1: Halbformelle / Persönliche E-Mail',
    durationMinutes: 30,
    minWords: 120,
    flyerTitle: 'Aufgabe: Antwort auf eine Einladung',
    flyerParagraphs: [
      'Ihre frühere Nachbarin Frau Keller feiert nächste Woche ihren 60. Geburtstag und hat Sie zu einem gemütlichen Kaffeetrinken am Samstagnachmittag eingeladen.',
      'Sie freuen sich über die Einladung, können aber erst etwas später kommen, weil Sie vormittags noch arbeiten müssen.',
    ],
    flyerContact: 'Empfängerin: Frau Monika Keller · E-Mail: m.keller@beispiel.de',
    promptIntro: 'Schreiben Sie Frau Keller eine freundliche Antwort-E-Mail.',
    bulletInstruction: 'Gehen Sie auf alle vier folgenden Punkte ein:',
    bullets: [
      'Bedanken Sie sich für die Einladung.',
      'Erklären Sie, warum Sie erst etwas später kommen können.',
      'Fragen Sie, ob Sie etwas zum Kaffeetrinken mitbringen sollen.',
      'Bitten Sie um eine kurze Bestätigung der genauen Adresse.',
    ],
    closingReminder:
      'Achten Sie auf eine passende Anrede, Einleitung, alle vier Leitpunkte und eine Grußformel. Schreiben Sie mindestens 120 Wörter.',
    expectedKeywords: ['Einladung', 'Geburtstag', 'später', 'arbeiten', 'mitbringen', 'Adresse'],
    sampleLetter: `Betreff: Ihre Einladung zum 60. Geburtstag

Liebe Frau Keller,

vielen herzlichen Dank für Ihre liebe Einladung zu Ihrem 60. Geburtstag am kommenden Samstag! Ich habe mich wirklich sehr darüber gefreut und komme sehr gern zu Ihrem Kaffeetrinken.

Leider muss ich am Samstagvormittag noch bis 14:30 Uhr arbeiten, sodass ich nicht ganz pünktlich um 15:00 Uhr bei Ihnen sein kann. Ich beeile mich aber sehr und denke, dass ich gegen 15:45 Uhr eintreffen werde. Hoffentlich ist das für Sie in Ordnung.

Gern möchte ich etwas für das Kaffeetrinken vorbereiten. Soll ich vielleicht einen selbstgebackenen Apfelkuchen oder frisches Obst mitbringen? Geben Sie mir bitte einfach kurz Bescheid, was noch gebraucht wird.

Da Sie vor Kurzem umgezogen sind, möchte ich Sie außerdem bitten, mir noch einmal Ihre neue Hausnummer mitzuteilen, damit ich mich nicht verfahre.

Ich freue mich schon sehr auf einen schönen Nachmittag mit Ihnen!

Herzliche Grüße
Ihr Daniel Kurz`,
  },
  {
    id: 'b1-sprechen-alltag',
    level: 'B1',
    category: 'sprechen',
    title: 'Sprechen B1 — Kontaktaufnahme, Thema & Planung',
    partLabel: 'Mündliche Prüfung B1 · ca. 15 Min.',
    durationMinutes: 15,
    overview:
      'In der TELC B1-Prüfung sprechen Sie über Ihre Person (Teil 1), berichten über eigene Erfahrungen zu einem Alltagsthema (Teil 2) und planen gemeinsam mit Ihrem Partner eine kleine Aktivität (Teil 3).',
    tasks: [
      {
        heading: 'Teil 1: Einander kennenlernen',
        description: 'Stellen Sie sich kurz vor und stellen Sie Ihrem Partner zwei bis drei Nachfragen.',
        prompts: ['Name, Herkunft, Wohnort', 'Beruf / Deutschkurs / Alltag', 'Hobbys und Familie'],
      },
      {
        heading: 'Teil 2: Über ein Thema sprechen',
        description: 'Schildern Sie eigene Erfahrungen und vergleichen Sie die Situation in Ihrem Heimatland.',
        prompts: ['Einkaufen im Internet oder im Geschäft?', 'Wie verbringen Sie am liebsten Ihren Urlaub?'],
      },
      {
        heading: 'Teil 3: Gemeinsam etwas planen',
        description: 'Planen Sie zusammen ein gemeinsames Wochenende oder ein Kursfest.',
        prompts: ['Wann treffen wir uns? Wie fahren wir dorthin? Wer kauft Getränke ein?'],
      },
    ],
    redemittel: [
      {
        category: 'Meinung & Erfahrung (Teil 2)',
        phrases: [
          'Ich persönlich finde das sehr praktisch, weil ...',
          'In meinem Heimatland ist das etwas anders: Dort ...',
        ],
      },
      {
        category: 'Planung (Teil 3)',
        phrases: [
          'Hast du am Samstagvormittag Zeit?',
          'Ich schlage vor, dass wir zusammen einkaufen gehen.',
          'Einverstanden! Dann machen wir das genau so.',
        ],
      },
    ],
  },
];
