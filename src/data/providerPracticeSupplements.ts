import type { ExamCenterProvider } from '../types/examCenter';
import type { EntryHubLevel } from '../utils/levelHubCatalog';

export interface SupplementalPracticeItem {
  id: string;
  level: EntryHubLevel;
  provider: ExamCenterProvider;
  skill: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen';
  part: 'teil-1' | 'teil-2' | 'teil-3';
  partLabelDe: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  instructionsDe: string;
  sections: { id: string; heading?: string; sentences: string[] }[];
  audioTranscript?: { speaker: string; line: string }[];
  questions?: {
    id: string;
    number: number;
    prompt: string;
    options: { key: string; label: string }[];
    correctKey: string;
    explanationDe: string;
    explanationAr?: string;
  }[];
  meanings: { term: string; meaningDe: string; meaningAr: string }[];
  writingPrompt?: {
    situation: string;
    bullets: string[];
    minWords: number;
    sampleLetter: string;
    closingReminder: string;
  };
  speakingPrompt?: {
    overview: string;
    tasks: { heading: string; description: string; prompts: string[] }[];
    redemittel: { category: string; phrases: string[] }[];
    sampleDialogue: { speaker: string; text: string }[];
  };
}

/**
 * Curated supplemental practice exercises guaranteeing rich coverage across
 * A1–B2 and all 3 providers (telc, Goethe-Institut, ÖSD) without altering any existing exams.
 */
export const PROVIDER_PRACTICE_SUPPLEMENTS: SupplementalPracticeItem[] = [
  // ================= ÖSD A1 HÖREN & LESEN SUPPLEMENTS =================
  {
    id: 'supp-oesd-a1-hoeren-1',
    level: 'A1',
    provider: 'oesd',
    skill: 'hoeren',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Durchsagen am Bahnhof Wien',
    subtitle: 'ÖSD A1 · Kurze Durchsagen im Alltag verstehen',
    durationMinutes: 10,
    instructionsDe: 'Hören Sie die Durchsagen am Bahnhof und wählen Sie die richtige Antwort.',
    audioTranscript: [
      { speaker: 'Durchsage 1', line: 'Achtung auf Bahnsteig 4: Der Railjet nach Salzburg fährt heute zehn Minuten später ab, um 14:25 Uhr.' },
      { speaker: 'Durchsage 2', line: 'Liebe Fahrgäste, das Bistro im Zug befindet sich in Wagen 22. Dort bekommen Sie warme Getränke und Brötchen.' },
      { speaker: 'Durchsage 3', line: 'Die S-Bahn zum Flughafen fährt heute nicht von Gleis 1, sondern von Gleis 3.' },
    ],
    sections: [
      { id: 's1', heading: 'Durchsage 1', sentences: ['Achtung auf Bahnsteig 4: Der Railjet nach Salzburg fährt heute zehn Minuten später ab, um 14:25 Uhr.'] },
      { id: 's2', heading: 'Durchsage 2', sentences: ['Liebe Fahrgäste, das Bistro im Zug befindet sich in Wagen 22.', 'Dort bekommen Sie warme Getränke und Brötchen.'] },
      { id: 's3', heading: 'Durchsage 3', sentences: ['Die S-Bahn zum Flughafen fährt heute nicht von Gleis 1, sondern von Gleis 3.'] },
    ],
    questions: [
      {
        id: 'q1',
        number: 1,
        prompt: 'Wann fährt der Zug nach Salzburg ab?',
        options: [
          { key: 'a', label: 'Um 14:15 Uhr' },
          { key: 'b', label: 'Um 14:25 Uhr' },
          { key: 'c', label: 'Um 14:35 Uhr' },
        ],
        correctKey: 'b',
        explanationDe: 'Der Railjet fährt zehn Minuten später ab, also um 14:25 Uhr.',
        explanationAr: 'القطار ينطلق متأخراً عشر دقائق، أي في الساعة 14:25.',
      },
      {
        id: 'q2',
        number: 2,
        prompt: 'Wo gibt es im Zug Kaffee und Brötchen?',
        options: [
          { key: 'a', label: 'In Wagen 22' },
          { key: 'b', label: 'Auf Bahnsteig 4' },
          { key: 'c', label: 'Auf Gleis 1' },
        ],
        correctKey: 'a',
        explanationDe: 'Das Bistro ist in Wagen 22.',
        explanationAr: 'المقهى داخل القطار يوجد في العربة 22.',
      },
      {
        id: 'q3',
        number: 3,
        prompt: 'Von welchem Gleis fährt die S-Bahn zum Flughafen ab?',
        options: [
          { key: 'a', label: 'Von Gleis 1' },
          { key: 'b', label: 'Von Gleis 2' },
          { key: 'c', label: 'Von Gleis 3' },
        ],
        correctKey: 'c',
        explanationDe: 'Sie fährt heute nicht von Gleis 1, sondern von Gleis 3.',
        explanationAr: 'اليوم ينطلق القطار من الرصيف 3 وليس 1.',
      },
    ],
    meanings: [
      { term: 'der Bahnsteig', meaningDe: 'Bereich am Bahnhof, wo Züge halten', meaningAr: 'رصيف المحطة' },
      { term: 'abfahren', meaningDe: 'ein Zug oder Bus startet seine Fahrt', meaningAr: 'ينطلق / يغادر' },
      { term: 'der Fahrgast', meaningDe: 'Person, die mit Zug oder Bus fährt', meaningAr: 'الراكب / المسافر' },
      { term: 'das Gleis', meaningDe: 'Schienennummer am Bahnhof', meaningAr: 'السكة / الرصيف' },
    ],
  },
  {
    id: 'supp-oesd-a1-hoeren-2',
    level: 'A1',
    provider: 'oesd',
    skill: 'hoeren',
    part: 'teil-3',
    partLabelDe: 'Teil 3',
    title: 'Anruf beim Zahnarzt in Graz',
    subtitle: 'ÖSD A1 · Telefonnachricht verstehen',
    durationMinutes: 10,
    instructionsDe: 'Hören Sie die Nachricht auf dem Anrufbeantworter und prüfen Sie: Richtig oder Falsch?',
    audioTranscript: [
      { speaker: 'Praxis Dr. Moser', line: 'Grüß Gott, hier ist die Zahnarztpraxis Doktor Moser in Graz.' },
      { speaker: 'Praxis Dr. Moser', line: 'Ihr Termin am Dienstag um 10 Uhr muss leider verschoben werden. Wir können Ihnen Donnerstag um 15:30 Uhr anbieten.' },
      { speaker: 'Praxis Dr. Moser', line: 'Bitte bringen Sie Ihre E-Card mit und rufen Sie uns bis Mittwochmittag kurz zurück.' },
    ],
    sections: [
      { id: 's1', heading: 'Telefonnachricht', sentences: ['Grüß Gott, hier ist die Zahnarztpraxis Doktor Moser in Graz.', 'Ihr Termin am Dienstag um 10 Uhr muss leider verschoben werden.', 'Wir können Ihnen Donnerstag um 15:30 Uhr anbieten.', 'Bitte bringen Sie Ihre E-Card mit und rufen Sie uns bis Mittwochmittag kurz zurück.'] },
    ],
    questions: [
      {
        id: 'q1',
        number: 1,
        prompt: 'Der Termin am Dienstag findet wie geplant statt.',
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'falsch',
        explanationDe: 'Der Termin am Dienstag muss verschoben werden.',
        explanationAr: 'تم تأجيل موعد يوم الثلاثاء.',
      },
      {
        id: 'q2',
        number: 2,
        prompt: 'Der neue Terminvorschlag ist am Donnerstag um 15:30 Uhr.',
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'richtig',
        explanationDe: 'Die Praxis bietet Donnerstag um 15:30 Uhr an.',
        explanationAr: 'الموعد الجديد المقترح هو الخميس الساعة 15:30.',
      },
      {
        id: 'q3',
        number: 3,
        prompt: 'Man soll die E-Card zum Termin mitbringen.',
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'richtig',
        explanationDe: 'Die Praxis bittet ausdrücklich darum, die E-Card mitzubringen.',
        explanationAr: 'طلبت العيادة إحضار بطاقة التأمين E-Card.',
      },
    ],
    meanings: [
      { term: 'verschieben', meaningDe: 'einen Termin auf einen anderen Tag legen', meaningAr: 'يؤجل' },
      { term: 'anbieten', meaningDe: 'einen Vorschlag machen', meaningAr: 'يقترح / يعرض' },
      { term: 'zurückrufen', meaningDe: 'noch einmal anrufen', meaningAr: 'يعاود الاتصال' },
      { term: 'die Praxis', meaningDe: 'Arbeitsort einer Ärztin oder eines Arztes', meaningAr: 'العيادة' },
    ],
  },
  {
    id: 'supp-oesd-a1-lesen-1',
    level: 'A1',
    provider: 'oesd',
    skill: 'lesen',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Hausordnung & Öffnungszeiten',
    subtitle: 'ÖSD A1 · Schilder und Aushänge im Alltag',
    durationMinutes: 12,
    instructionsDe: 'Lesen Sie die beiden Aushänge und entscheiden Sie, welche Aussagen richtig oder falsch sind.',
    sections: [
      { id: 's1', heading: 'Aushang A · Stadtbücherei Linz', sentences: ['Die Stadtbücherei ist von Montag bis Freitag von 9:00 bis 18:00 Uhr geöffnet.', 'Am Samstag können Sie Bücher von 9:00 bis 13:00 Uhr ausleihen.', 'Am Sonntag bleibt die Bücherei geschlossen.'] },
      { id: 's2', heading: 'Aushang B · Hausverwaltung', sentences: ['Am Freitagvormittag zwischen 8:30 und 11:30 Uhr wird der Aufzug repariert.', 'Bitte benutzen Sie in dieser Zeit die Treppe.', 'Vielen Dank für Ihr Verständnis!'] },
    ],
    questions: [
      {
        id: 'q1',
        number: 1,
        prompt: 'Am Samstagvormittag kann man in der Bücherei Bücher ausleihen.',
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'richtig',
        explanationDe: 'Samstags ist von 9:00 bis 13:00 Uhr geöffnet.',
      },
      {
        id: 'q2',
        number: 2,
        prompt: 'Am Sonntag öffnet die Bücherei um 13:00 Uhr.',
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'falsch',
        explanationDe: 'Am Sonntag bleibt die Bücherei geschlossen.',
      },
      {
        id: 'q3',
        number: 3,
        prompt: 'Am Freitag um 10:00 Uhr funktioniert der Aufzug nicht.',
        options: [
          { key: 'richtig', label: 'Richtig' },
          { key: 'falsch', label: 'Falsch' },
        ],
        correctKey: 'richtig',
        explanationDe: 'Zwischen 8:30 und 11:30 Uhr wird der Aufzug repariert.',
      },
    ],
    meanings: [
      { term: 'ausleihen', meaningDe: 'etwas für eine Zeit mitnehmen und zurückgeben', meaningAr: 'يستعير' },
      { term: 'der Aufzug', meaningDe: 'Lift im Gebäude', meaningAr: 'المصعد' },
      { term: 'die Treppe', meaningDe: 'Stufen zwischen den Stockwerken', meaningAr: 'الدرج / السلم' },
      { term: 'das Verständnis', meaningDe: 'freundliches Akzeptieren einer Situation', meaningAr: 'التفهم' },
    ],
  },
  {
    id: 'supp-oesd-a1-lesen-2',
    level: 'A1',
    provider: 'oesd',
    skill: 'lesen',
    part: 'teil-3',
    partLabelDe: 'Teil 3',
    title: 'E-Mail von einer Kurskollegin',
    subtitle: 'ÖSD A1 · Kurze persönliche Nachrichten verstehen',
    durationMinutes: 12,
    instructionsDe: 'Lesen Sie die E-Mail von Hanna und wählen Sie a, b oder c.',
    sections: [
      { id: 's1', heading: 'E-Mail · Deutschkurs am Samstag', sentences: ['Liebe Sara, am Samstag habe ich leider keine Zeit zum Lernen, weil meine Schwester aus Salzburg zu Besuch kommt.', 'Können wir uns stattdessen am Sonntag um 15 Uhr im Café Zentral treffen?', 'Ich bringe mein Grammatikbuch und die Übungsblätter mit.', 'Schreib mir bitte kurz! Liebe Grüße, Hanna'] },
    ],
    questions: [
      {
        id: 'q1',
        number: 1,
        prompt: 'Warum hat Hanna am Samstag keine Zeit?',
        options: [
          { key: 'a', label: 'Sie muss arbeiten.' },
          { key: 'b', label: 'Ihre Schwester kommt zu Besuch.' },
          { key: 'c', label: 'Sie fährt nach Salzburg.' },
        ],
        correctKey: 'b',
        explanationDe: 'Ihre Schwester aus Salzburg kommt am Samstag zu Besuch.',
      },
      {
        id: 'q2',
        number: 2,
        prompt: 'Wann möchte Hanna sich treffen?',
        options: [
          { key: 'a', label: 'Am Sonntag um 15 Uhr' },
          { key: 'b', label: 'Am Samstag um 15 Uhr' },
          { key: 'c', label: 'Am Montagmorgen' },
        ],
        correctKey: 'a',
        explanationDe: 'Sie schlägt Sonntag um 15 Uhr im Café Zentral vor.',
      },
      {
        id: 'q3',
        number: 3,
        prompt: 'Was bringt Hanna mit?',
        options: [
          { key: 'a', label: 'Kuchen und Kaffee' },
          { key: 'b', label: 'Ihr Grammatikbuch und Übungsblätter' },
          { key: 'c', label: 'Einen Laptop' },
        ],
        correctKey: 'b',
        explanationDe: 'Sie schreibt: „Ich bringe mein Grammatikbuch und die Übungsblätter mit.“',
      },
    ],
    meanings: [
      { term: 'stattdessen', meaningDe: 'als Alternative zu etwas anderem', meaningAr: 'بدلاً من ذلك' },
      { term: 'zu Besuch kommen', meaningDe: 'jemanden privat besuchen', meaningAr: 'يأتي للزيارة' },
      { term: 'mitbringen', meaningDe: 'etwas zu einem Treffen mitnehmen', meaningAr: 'يحضر معه' },
      { term: 'die Übungsblätter', meaningDe: 'Arbeitsblätter zum Trainieren', meaningAr: 'أوراق التمارين' },
    ],
  },

  // ================= ÖSD B2 HÖREN & LESEN SUPPLEMENTS =================
  {
    id: 'supp-oesd-b2-hoeren-1',
    level: 'B2',
    provider: 'oesd',
    skill: 'hoeren',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Radiointerview: Viertagewoche in Österreich',
    subtitle: 'ÖSD B2 · Hörverstehen Diskussion & Argumente',
    durationMinutes: 15,
    instructionsDe: 'Hören Sie das Interview über neue Arbeitszeitmodelle und wählen Sie die passende Antwort.',
    audioTranscript: [
      { speaker: 'Moderatorin', line: 'Immer mehr Betriebe testen die Viertagewoche. Herr Dr. Berger, sinkt dabei nicht die Produktivität?' },
      { speaker: 'Dr. Berger', line: 'Unsere Pilotstudie mit vierzig Unternehmen zeigt das Gegenteil: Wenn Abläufe gestrafft und unnötige Besprechungen reduziert werden, bleibt die Leistung stabil – und die Krankenstände sinken um rund zwanzig Prozent.' },
      { speaker: 'Moderatorin', line: 'Gilt das für alle Branchen gleichermaßen?' },
      { speaker: 'Dr. Berger', line: 'Im Büro und in der IT funktioniert es sehr gut. In der Pflege oder im Einzelhandel braucht man jedoch flexible Schichtmodelle statt einer starren Lösung.' },
    ],
    sections: [
      { id: 's1', heading: 'Moderatorin', sentences: ['Immer mehr Betriebe testen die Viertagewoche.', 'Herr Dr. Berger, sinkt dabei nicht die Produktivität?'] },
      { id: 's2', heading: 'Dr. Berger', sentences: ['Unsere Pilotstudie mit vierzig Unternehmen zeigt das Gegenteil: Wenn Abläufe gestrafft und unnötige Besprechungen reduziert werden, bleibt die Leistung stabil – und die Krankenstände sinken um rund zwanzig Prozent.'] },
      { id: 's3', heading: 'Branchenvergleich', sentences: ['Im Büro und in der IT funktioniert es sehr gut.', 'In der Pflege oder im Einzelhandel braucht man jedoch flexible Schichtmodelle statt einer starren Lösung.'] },
    ],
    questions: [
      {
        id: 'q1',
        number: 1,
        prompt: 'Was ergab die Pilotstudie von Dr. Berger?',
        options: [
          { key: 'a', label: 'Die Leistung bleibt stabil und die Krankenstände sinken.' },
          { key: 'b', label: 'Die Produktivität sank um zwanzig Prozent.' },
          { key: 'c', label: 'Es wurden mehr Besprechungen notwendig.' },
        ],
        correctKey: 'a',
        explanationDe: 'Die Leistung blieb stabil und die Krankenstände gingen um etwa 20 % zurück.',
      },
      {
        id: 'q2',
        number: 2,
        prompt: 'Was sagt der Experte über die Pflege und den Einzelhandel?',
        options: [
          { key: 'a', label: 'Dort ist die Viertagewoche am einfachsten umzusetzen.' },
          { key: 'b', label: 'Dort sind flexible Schichtmodelle sinnvoller als eine starre Regelung.' },
          { key: 'c', label: 'Diese Branchen wurden in der Studie nicht erwähnt.' },
        ],
        correctKey: 'b',
        explanationDe: 'Er betont, dass Pflege und Handel flexible Schichtmodelle benötigen.',
      },
    ],
    meanings: [
      { term: 'der Krankenstand', meaningDe: 'Abwesenheit von der Arbeit wegen Krankheit (AT)', meaningAr: 'الإجازة المرضية' },
      { term: 'straffen', meaningDe: 'effizienter und kürzer organisieren', meaningAr: 'يبسط / ينظم بكفاءة' },
      { term: 'das Schichtmodell', meaningDe: 'zeitlich versetzte Arbeitszeiten im Team', meaningAr: 'نظام الورديات' },
      { term: 'starr', meaningDe: 'unflexibel, fest vorgegeben', meaningAr: 'جامد / غير مرن' },
    ],
  },
  {
    id: 'supp-oesd-b2-lesen-1',
    level: 'B2',
    provider: 'oesd',
    skill: 'lesen',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Klimafitte Städte: Begrünte Fassaden & kühle Plätze',
    subtitle: 'ÖSD B2 · Zeitungsartikel detailliert verstehen',
    durationMinutes: 18,
    instructionsDe: 'Lesen Sie den Artikel und wählen Sie die jeweils zutreffende Aussage.',
    sections: [
      { id: 's1', heading: 'Hitzeinseln in Großstädten', sentences: ['Da Asphalt und Beton im Sommer enorme Wärmemengen speichern, liegen die Nachttemperaturen in dicht bebauten Innenstädten oft bis zu sechs Grad über denen im Umland.', 'Stadtplaner in Wien, Graz und Zürich setzen deshalb verstärkt auf begrünte Fassaden, Trinkbrunnen und entsiegelte Plätze.'] },
      { id: 's2', heading: 'Wirkung & Kosten', sentences: ['Untersuchungen belegen, dass eine begrünte Hauswand die Oberflächentemperatur um mehr als zehn Grad senken kann.', 'Zwar verursachen Bewässerung und Pflege laufende Kosten, langfristig sparen Gemeinden jedoch Ausgaben für Klimaanlagen und Hochwasserschutz.'] },
    ],
    questions: [
      {
        id: 'q1',
        number: 1,
        prompt: 'Warum sind Innenstädte nachts deutlich wärmer als das Umland?',
        options: [
          { key: 'a', label: 'Weil Asphalt und Beton tagsüber viel Wärme speichern.' },
          { key: 'b', label: 'Weil es dort zu viele Trinkbrunnen gibt.' },
          { key: 'c', label: 'Weil im Umland mehr Beton verbaut wird.' },
        ],
        correctKey: 'a',
        explanationDe: 'Der erste Absatz nennt die Wärmespeicherung von Asphalt und Beton als Ursache.',
      },
      {
        id: 'q2',
        number: 2,
        prompt: 'Wie bewertet der Text die Finanzierung von Fassadenbegrünung?',
        options: [
          { key: 'a', label: 'Sie verursacht keinerlei laufende Kosten.' },
          { key: 'b', label: 'Sie rechnet sich langfristig durch geringere Energie- und Schutz-Ausgaben.' },
          { key: 'c', label: 'Sie ist für Städte finanziell unmöglich.' },
        ],
        correctKey: 'b',
        explanationDe: 'Trotz laufender Pflegekosten sparen Gemeinden langfristig bei Klimaanlagen und Hochwasserschutz.',
      },
    ],
    meanings: [
      { term: 'entsiegeln', meaningDe: 'Asphalt oder Beton entfernen, damit Wasser versickern kann', meaningAr: 'إزالة الإسفلت لامتصاص الماء' },
      { term: 'das Umland', meaningDe: 'ländliche Region rund um eine Großstadt', meaningAr: 'ضواحي المدينة' },
      { term: 'belegen', meaningDe: 'durch Fakten oder Studien beweisen', meaningAr: 'يثبت بالدليل' },
      { term: 'der Hochwasserschutz', meaningDe: 'Maßnahmen gegen Überschwemmungen', meaningAr: 'الحماية من الفيضانات' },
    ],
  },

  // ================= SCHREIBEN SUPPLEMENTS (A1, A2, B2 ÖSD) =================
  {
    id: 'supp-a1-telc-schreiben-2',
    level: 'A1',
    provider: 'telc',
    skill: 'schreiben',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Kurze E-Mail: Termin verschieben',
    subtitle: 'telc Start Deutsch 1 · Kurze Nachricht schreiben',
    durationMinutes: 15,
    instructionsDe: 'Schreiben Sie eine kurze E-Mail an Ihre Lehrerin Frau Weber (ca. 35 Wörter).',
    sections: [
      { id: 's1', heading: 'Situation', sentences: ['Sie können morgen nicht zum Deutschkurs kommen, weil Sie zum Arzt gehen müssen.', 'Schreiben Sie Ihrer Lehrerin Frau Weber eine kurze E-Mail.'] },
    ],
    meanings: [
      { term: 'entschuldigen', meaningDe: 'höflich sagen, warum man fehlt', meaningAr: 'يعتذر' },
      { term: 'die Hausaufgabe', meaningDe: 'Übung für zu Hause', meaningAr: 'الواجب المنزلي' },
    ],
    writingPrompt: {
      situation: 'Sie müssen morgen zum Arzt und können nicht zum Deutschkurs kommen.',
      bullets: [
        'Warum schreiben Sie?',
        'Wann kommen Sie wieder in den Kurs?',
        'Fragen Sie nach den Hausaufgaben.',
      ],
      minWords: 30,
      sampleLetter: 'Sehr geehrte Frau Weber,\n\nich kann morgen leider nicht zum Deutschkurs kommen, weil ich einen Arzttermin habe. Am Donnerstag bin ich wieder im Unterricht. Können Sie mir bitte die Hausaufgaben schicken?\n\nVielen Dank und freundliche Grüße\nKarim',
      closingReminder: 'Vergessen Sie Anrede und Gruß nicht.',
    },
  },
  {
    id: 'supp-a1-goethe-schreiben-2',
    level: 'A1',
    provider: 'goethe',
    skill: 'schreiben',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Formular & E-Mail an ein Hotel',
    subtitle: 'Goethe-Zertifikat A1 · Zimmer reservieren',
    durationMinutes: 15,
    instructionsDe: 'Schreiben Sie eine kurze E-Mail an das Hotel „Sonne“ in München (ca. 35 Wörter).',
    sections: [
      { id: 's1', heading: 'Situation', sentences: ['Sie möchten im August für drei Nächte nach München fahren.', 'Schreiben Sie an das Hotel „Sonne“ und fragen Sie nach einem Zimmer.'] },
    ],
    meanings: [
      { term: 'das Einzelzimmer', meaningDe: 'Hotelzimmer für eine Person', meaningAr: 'غرفة فردية' },
      { term: 'übernachten', meaningDe: 'eine Nacht im Hotel schlafen', meaningAr: 'يقضي الليلة' },
    ],
    writingPrompt: {
      situation: 'Sie möchten ein Zimmer im Hotel „Sonne“ reservieren.',
      bullets: [
        'Wann kommen Sie und wie lange bleiben Sie?',
        'Welches Zimmer möchten Sie (mit Frühstück)?',
        'Fragen Sie nach dem Preis.',
      ],
      minWords: 30,
      sampleLetter: 'Sehr geehrte Damen und Herren,\n\nich möchte vom 10. bis 13. August ein Einzelzimmer mit Frühstück in Ihrem Hotel reservieren. Wie viel kostet das Zimmer pro Nacht?\n\nVielen Dank und mit freundlichen Grüßen\nNadia',
      closingReminder: 'Schreiben Sie zu allen drei Punkten mindestens einen Satz.',
    },
  },
  {
    id: 'supp-a1-oesd-schreiben-2',
    level: 'A1',
    provider: 'oesd',
    skill: 'schreiben',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Antwort auf eine Einladung zum Geburtstag',
    subtitle: 'ÖSD A1 · Persönliche E-Mail schreiben',
    durationMinutes: 15,
    instructionsDe: 'Ihr Freund Lukas feiert am Samstag Geburtstag. Schreiben Sie eine kurze Antwort.',
    sections: [
      { id: 's1', heading: 'Einladung von Lukas', sentences: ['Hallo! Am Samstag um 18 Uhr feiere ich meinen Geburtstag bei mir zu Hause.', 'Kommst du auch? Schreib mir bitte kurz!'] },
    ],
    meanings: [
      { term: 'die Einladung', meaningDe: 'Bitte, zu einer Feier zu kommen', meaningAr: 'الدعوة' },
      { term: 'mitbringen', meaningDe: 'etwas zur Party mitnehmen', meaningAr: 'يحضر معه' },
    ],
    writingPrompt: {
      situation: 'Lukas hat Sie zu seiner Geburtstagsfeier eingeladen.',
      bullets: [
        'Bedanken Sie sich für die Einladung.',
        'Sagen Sie, dass Sie gern kommen.',
        'Fragen Sie, was Sie mitbringen sollen.',
      ],
      minWords: 30,
      sampleLetter: 'Lieber Lukas,\n\nvielen Dank für deine Einladung! Ich komme am Samstag um 18 Uhr sehr gern zu deiner Party. Soll ich einen Kuchen oder Getränke mitbringen?\n\nBis Samstag! Liebe Grüße\nYoussef',
      closingReminder: 'Verwenden Sie eine passende lockere Anrede.',
    },
  },
  {
    id: 'supp-a2-telc-schreiben-2',
    level: 'A2',
    provider: 'telc',
    skill: 'schreiben',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'E-Mail an die Hausverwaltung: Heizung defekt',
    subtitle: 'telc Deutsch A2 · Halbformelle E-Mail',
    durationMinutes: 20,
    instructionsDe: 'In Ihrer Wohnung funktioniert die Heizung nicht. Schreiben Sie an Ihre Hausverwaltung.',
    sections: [
      { id: 's1', heading: 'Situation', sentences: ['Seit gestern Abend ist die Heizung im Wohnzimmer kalt.', 'Schreiben Sie eine höfliche E-Mail an Herrn Braun von der Hausverwaltung.'] },
    ],
    meanings: [
      { term: 'die Hausverwaltung', meaningDe: 'Büro, das sich um ein Wohnhaus kümmert', meaningAr: 'إدارة العمارة' },
      { term: 'der Techniker', meaningDe: 'Handwerker für Reparaturen', meaningAr: 'التقني / المصلح' },
    ],
    writingPrompt: {
      situation: 'Die Heizung in Ihrer Wohnung ist defekt.',
      bullets: [
        'Erklären Sie das Problem (seit wann, welches Zimmer).',
        'Bitten Sie um einen schnellen Termin mit dem Techniker.',
        'Nennen Sie, wann Sie zu Hause erreichbar sind.',
      ],
      minWords: 50,
      sampleLetter: 'Sehr geehrter Herr Braun,\n\nseit gestern Abend funktioniert die Heizung in meinem Wohnzimmer leider nicht mehr. Es ist sehr kalt in der Wohnung. Können Sie bitte so schnell wie möglich einen Techniker schicken? Ich bin Montag bis Freitag ab 16:00 Uhr zu Hause und telefonisch erreichbar.\n\nVielen Dank im Voraus und freundliche Grüße\nSalma Haddad',
      closingReminder: 'Achten Sie auf höfliche „Sie“-Formen.',
    },
  },
  {
    id: 'supp-a2-goethe-schreiben-2',
    level: 'A2',
    provider: 'goethe',
    skill: 'schreiben',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'E-Mail an den Chef: Urlaubsantrag',
    subtitle: 'Goethe-Zertifikat A2 · Berufliche E-Mail',
    durationMinutes: 20,
    instructionsDe: 'Sie möchten im nächsten Monat fünf Tage Urlaub nehmen. Schreiben Sie an Ihre Chefin Frau Klein.',
    sections: [
      { id: 's1', heading: 'Situation', sentences: ['Ihre Familie feiert nächsten Monat ein großes Fest.', 'Bitten Sie Ihre Chefin Frau Klein per E-Mail um Urlaub.'] },
    ],
    meanings: [
      { term: 'die Vertretung', meaningDe: 'Kollege, der während des Urlaubs hilft', meaningAr: 'النائب / البديل في العمل' },
      { term: 'beantragen', meaningDe: 'offiziell um etwas bitten', meaningAr: 'يقدم طلباً رسمياً' },
    ],
    writingPrompt: {
      situation: 'Sie möchten fünf Tage Urlaub beantragen.',
      bullets: [
        'Nennen Sie das genaue Datum für den Urlaub.',
        'Erklären Sie kurz den Grund.',
        'Schreiben Sie, wer Ihre Aufgaben übernimmt.',
      ],
      minWords: 50,
      sampleLetter: 'Sehr geehrte Frau Klein,\n\nich möchte gerne vom 12. bis 16. Mai Urlaub nehmen, weil meine Schwester heiratet und meine Familie zusammen feiert. Mein Kollege Herr Weber kann in dieser Woche meine Aufgaben übernehmen. Ist das für Sie in Ordnung?\n\nVielen Dank und mit freundlichen Grüßen\nOmar Benali',
      closingReminder: 'Alle drei Punkte klar und höflich beantworten.',
    },
  },
  {
    id: 'supp-a2-oesd-schreiben-2',
    level: 'A2',
    provider: 'oesd',
    skill: 'schreiben',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Anfrage an eine Sprachschule in Wien',
    subtitle: 'ÖSD A2 · Informationen zu einem Abendkurs',
    durationMinutes: 20,
    instructionsDe: 'Sie möchten einen B1-Abendkurs besuchen. Schreiben Sie eine E-Mail an die Sprachschule.',
    sections: [
      { id: 's1', heading: 'Situation', sentences: ['Sie haben bald die A2-Prüfung bestanden und möchten abends weiter Deutsch lernen.', 'Schreiben Sie an die Sprachschule „Deutsch Aktiv Wien“.'] },
    ],
    meanings: [
      { term: 'die Kursgebühr', meaningDe: 'Preis für einen Sprachkurs', meaningAr: 'رسوم الدورة' },
      { term: 'der Abendkurs', meaningDe: 'Unterricht nach der Arbeit', meaningAr: 'دورة مسائية' },
    ],
    writingPrompt: {
      situation: 'Sie interessieren sich für einen B1-Abendkurs.',
      bullets: [
        'Warum schreiben Sie und welches Niveau haben Sie jetzt?',
        'Fragen Sie nach Kurszeiten und Kosten.',
        'Fragen Sie, wie man sich anmelden kann.',
      ],
      minWords: 50,
      sampleLetter: 'Sehr geehrte Damen und Herren,\n\nich lerne gerade Deutsch auf Niveau A2 und möchte ab nächstem Monat einen B1-Abendkurs bei Ihnen besuchen. Wann findet der Kurs genau statt und wie hoch ist die Kursgebühr? Können Sie mir bitte auch sagen, wie ich mich anmelden kann?\n\nVielen Dank und freundliche Grüße\nAmina',
      closingReminder: 'Vergessen Sie nicht, nach Zeiten, Preis und Anmeldung zu fragen.',
    },
  },
  {
    id: 'supp-b2-oesd-schreiben-2',
    level: 'B2',
    provider: 'oesd',
    skill: 'schreiben',
    part: 'teil-2',
    partLabelDe: 'Teil 2',
    title: 'Formelle Beschwerde: Sprachreise nach Salzburg',
    subtitle: 'ÖSD B2 · Beschwerdebrief & Entschädigung',
    durationMinutes: 30,
    instructionsDe: 'Sie haben eine zweiwöchige Sprachreise gebucht, doch Unterkunft und Kurs entsprachen nicht dem Angebot. Schreiben Sie eine formelle Beschwerde (ca. 150 Wörter).',
    sections: [
      { id: 's1', heading: 'Versprechen im Prospekt', sentences: ['Kleine Gruppen mit maximal 8 Teilnehmenden, Einzelzimmer im Stadtzentrum und kostenloses Freizeitprogramm am Nachmittag.', 'In der Realität waren 18 Personen im Kurs, das Zimmer lag 40 Minuten außerhalb und das Freizeitprogramm fiel aus.'] },
    ],
    meanings: [
      { term: 'die Entschädigung', meaningDe: 'finanzieller Ausgleich für Mängel', meaningAr: 'التعويض المالي' },
      { term: 'abweichen von', meaningDe: 'anders sein als vereinbart', meaningAr: 'يختلف عن المتفق عليه' },
    ],
    writingPrompt: {
      situation: 'Beschwerdebrief an den Reiseveranstalter „Alpen-Sprachreisen“.',
      bullets: [
        'Schildern Sie sachlich die drei Abweichungen vom Prospekt.',
        'Erklären Sie, welche Folgen dies für Ihren Lernerfolg hatte.',
        'Fordern Sie eine konkrete anteilige Rückerstattung mit Frist.',
      ],
      minWords: 140,
      sampleLetter: 'Sehr geehrte Damen und Herren,\n\nim Juli habe ich über Ihren Veranstalter eine zweiwöchige B2-Sprachreise nach Salzburg gebucht. Leider entsprachen die Leistungen vor Ort in mehreren Punkten nicht Ihrer Ausschreibung.\n\nErstens bestand meine Kursgruppe aus achtzehn statt maximal acht Teilnehmenden, wodurch kaum Zeit für individuelles Sprechtraining blieb. Zweitens befand sich meine Unterkunft vierzig Minuten außerhalb des Zentrums statt wie vereinbart in der Innenstadt. Drittens wurde das angekündigte Nachmittagsprogramm ersatzlos gestrichen.\n\nDa der Lernerfolg dadurch erheblich beeinträchtigt war, erwarte ich eine angemessene Rückerstattung von 30 Prozent des Reisepreises innerhalb von vierzehn Tagen auf mein Konto. Andernfalls behalte ich mir vor, mich an den Konsumentenschutz zu wenden.\n\nMit freundlichen Grüßen\nMehdi El Mansouri',
      closingReminder: 'Sachlicher, formeller Ton und klare Konnektoren (erstens, zweitens, da, wodurch).',
    },
  },
];
