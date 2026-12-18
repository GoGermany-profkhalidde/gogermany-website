import type {
  OralExamLevel,
  OralExamPartId,
  OralExamPartMeta,
  OralExamScenario,
} from '../types/oralExaminer';

export const ORAL_EXAM_PARTS: Record<
  OralExamLevel,
  Record<OralExamPartId, OralExamPartMeta>
> = {
  B1: {
    1: {
      level: 'B1',
      part: 1,
      titleDe: 'Teil 1: Kontaktaufnahme',
      shortTitleDe: 'Kontaktaufnahme',
      durationMinutes: 3,
      maxPoints: 15,
      examinerRoleDe: 'Prüfer / Gesprächspartner (Sie-Form, freundlich & authentisch)',
      candidateTaskDe:
        'Stellen Sie sich kurz vor und beantworten Sie natürliche Rückfragen zu Herkunft, Wohnort, Beruf/Studium, Hobbys und Deutschlernen.',
      titleAr: 'الجزء 1: التعارف والمحادثة التمهيدية (حوالي 3 دقائق)',
    },
    2: {
      level: 'B1',
      part: 2,
      titleDe: 'Teil 2: Gespräch über ein Thema',
      shortTitleDe: 'Gespräch über ein Thema',
      durationMinutes: 6,
      maxPoints: 30,
      examinerRoleDe: 'Prüfer präsentiert ein B1-Thema mit Aussage und fragt nach Erfahrung, Meinung und Heimatland',
      candidateTaskDe:
        'Reagieren Sie auf die Aussage zum Thema, berichten Sie von eigenen Erfahrungen, begründen Sie Ihre Meinung und vergleichen Sie mit Ihrem Heimatland.',
      titleAr: 'الجزء 2: محادثة حول موضوع معين (حوالي 6 دقائق)',
    },
    3: {
      level: 'B1',
      part: 3,
      titleDe: 'Teil 3: Gemeinsam etwas planen',
      shortTitleDe: 'Gemeinsam etwas planen',
      durationMinutes: 6,
      maxPoints: 30,
      examinerRoleDe: 'Gesprächspartner mit eigenen Vorschlägen, Einwänden und Ziel einer konkreten Einigung',
      candidateTaskDe:
        'Planen Sie gemeinsam eine Aufgabe. Machen Sie Vorschläge, reagieren Sie auf Einwände und einigen Sie sich auf Wann, Wo und Wer was macht.',
      titleAr: 'الجزء 3: التخطيط المشترك لمهمة أو نشاط (حوالي 6 دقائق)',
    },
  },
  B2: {
    1: {
      level: 'B2',
      part: 1,
      titleDe: 'Teil 1: Präsentation',
      shortTitleDe: 'Präsentation',
      durationMinutes: 5,
      maxPoints: 25,
      examinerRoleDe: 'Prüfer vergibt ein B2-Präsentationsthema, hört zu und stellt gezielte Rückfragen',
      candidateTaskDe:
        'Halten Sie eine strukturierte freie Präsentation (Einleitung, Hauptteil, Fazit) und beantworten Sie anschließend gezielte Rückfragen.',
      titleAr: 'الجزء 1: عرض تقديمي حر مع أسئلة متابعة (حوالي 5 دقائق)',
    },
    2: {
      level: 'B2',
      part: 2,
      titleDe: 'Teil 2: Diskussion',
      shortTitleDe: 'Diskussion',
      durationMinutes: 5,
      maxPoints: 25,
      examinerRoleDe: 'Diskussionspartner mit klarer Gegenposition für eine echte Pro-und-Contra-Debatte',
      candidateTaskDe:
        'Nehmen Sie klar Stellung zum Pro- & Contra-Impuls, begründen Sie Ihre Argumente und gehen Sie auf Gegenargumente des Prüfers ein.',
      titleAr: 'الجزء 2: نقاش وحوار إقناعي مع آراء متقابلة (حوالي 5 دقائق)',
    },
    3: {
      level: 'B2',
      part: 3,
      titleDe: 'Teil 3: Problemlösung',
      shortTitleDe: 'Problemlösung',
      durationMinutes: 5,
      maxPoints: 25,
      examinerRoleDe: 'Partner mit eigenen Ideen und Rahmenbedingungen bis zur gemeinsamen Lösung',
      candidateTaskDe:
        'Analysieren Sie das Problem gemeinsam, wägen Sie Alternativen ab, reagieren Sie auf Einschränkungen und formulieren Sie eine konkrete Lösung.',
      titleAr: 'الجزء 3: حل مشكلة أو تنظيم مشروع بشكل مشترك (حوالي 5 دقائق)',
    },
  },
};

export const ORAL_EXAM_SCENARIOS: OralExamScenario[] = [
  /* ============================================================================
   * TELC B1 — TEIL 1: KONTAKTAUFNAHME (ca. 3 Min.)
   * ============================================================================ */
  {
    id: 'b1-t1-standard',
    level: 'B1',
    part: 1,
    titleDe: 'Kennenlernen im telc B1 Prüfungsgespräch',
    subtitleDe: 'Name · Herkunft · Wohnort · Beruf/Studium · Hobbys · Deutschlernen',
    impulseTextDe:
      'In Teil 1 lernen wir uns kurz kennen. Sprechen Sie natürlich über sich und stellen Sie bei Gelegenheit auch eine kurze Rückfrage.',
    guidingPointsDe: [
      'Name & Herkunft',
      'Aktueller Wohnort & Familie',
      'Beruf, Ausbildung oder Studium',
      'Hobbys & Freizeit',
      'Warum und wie Sie Deutsch lernen',
    ],
    examinerOpeningDe:
      'Guten Tag und herzlich willkommen zur mündlichen Prüfung telc Deutsch B1! Mein Name ist Prof. Khalid. Fangen wir mit Teil 1, der Kontaktaufnahme, an: Möchten Sie sich bitte kurz vorstellen – wie heißen Sie, woher kommen Sie und wo wohnen Sie aktuell?',
    examinerDirectiveDe:
      'Führe ein natürliches, herzliches, aber realistisches telc-B1-Teil-1-Kennenlerngespräch in der Sie-Form. Greife die Antworten des Prüflings auf und frage Schritt für Schritt nach Beruf/Studium, Hobbys und Erfahrungen beim Deutschlernen. Stelle pro Runde 1–2 präzise Rückfragen in maximal 2–3 Sätzen.',
    hintAr: 'تعارف طبيعي بالصيغة الرسمية (Sie): الاسم، البلد، السكن، العمل أو الدراسة، الهوايات وتعلم الألمانية.',
    redemittelGroups: [
      {
        id: 'b1-t1-vorstellung',
        titleDe: 'Musterantwort: Sich vorstellen & Wohnort (B1 Teil 1)',
        titleAr: 'إجابة نموذجية: التعريف بالنفس ومكان السكن',
        tone: 'solution',
        items: [
          {
            de: 'Guten Tag! Ich heiße …, ich komme ursprünglich aus Marokko und wohne seit zwei Jahren in …',
            ar: 'نهاركم سعيد! اسمي …، أصلي من المغرب وأسكن منذ سنتين في …',
          },
          {
            de: 'Ich arbeite als … / Ich studiere …, weil mir dieser Bereich sehr viel Spaß macht.',
            ar: 'أعمل كـ … / أدرس …، لأن هذا المجال يمتعني كثيراً.',
          },
        ],
      },
      {
        id: 'b1-t1-hobbys-deutsch',
        titleDe: 'Redemittel: Hobbys, Deutschlernen & Rückfragen',
        titleAr: 'عبارات: الهوايات، تعلم الألمانية وطرح سؤال للمقابل',
        tone: 'neutral',
        items: [
          {
            de: 'In meiner Freizeit treibe ich gern Sport, lese deutsche Artikel und treffe mich mit Freunden.',
            ar: 'في وقت فراغي أمارس الرياضة، أقرأ مقالات ألمانية وألتقي بأصدقائي.',
          },
          {
            de: 'Ich lerne Deutsch seit einem Jahr, weil ich in Deutschland eine Ausbildung machen / arbeiten möchte.',
            ar: 'أتعلم الألمانية منذ سنة لأنني أرغب في القيام بتكوين مهني / العمل في ألمانيا.',
          },
          {
            de: 'Darf ich Sie auch fragen, wie lange Sie schon hier arbeiten / Deutsch unterrichten?',
            ar: 'هل لي أن أسألك أيضاً منذ متى تعمل هنا / تدرّس الألمانية؟',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-t1-alltag-zukunft',
    level: 'B1',
    part: 1,
    titleDe: 'Vorstellung, Alltag & Pläne für Deutschland',
    subtitleDe: 'Persönlicher Hintergrund · Sprachweg · Berufliche Ziele',
    impulseTextDe:
      'Erzählen Sie kurz etwas über sich, Ihren Alltag und Ihre Pläne nach der B1-Prüfung.',
    guidingPointsDe: [
      'Name, Alter & Heimatstadt',
      'Alltag & Arbeit / Studium',
      'Sprachen, die Sie sprechen',
      'Freizeitaktivitäten am Wochenende',
      'Ziele mit der deutschen Sprache',
    ],
    examinerOpeningDe:
      'Herzlich willkommen zur mündlichen telc-B1-Prüfung! Ich bin Ihr Prüfer heute. In Teil 1 möchten wir uns zunächst ein wenig kennenlernen. Erzählen Sie mir bitte kurz, wer Sie sind und was Sie beruflich oder im Studium machen.',
    examinerDirectiveDe:
      'Bleibe in der Rolle des freundlichen telc-B1-Prüfers (Sie-Form). Frage nacheinander gezielt nach Herkunft, Hobbys, Deutschlernen und den nächsten Plänen nach der B1-Prüfung. Immer kurz, authentisch, 2–3 Sätze.',
    hintAr: 'التعريف بنفسك، روتينك اليومي، لغاتك وخططك بعد امتحان B1.',
    redemittelGroups: [
      {
        id: 'b1-t1-alltag',
        titleDe: 'Musterantwort: Alltag & Sprachen (B1 Teil 1)',
        titleAr: 'إجابة نموذجية: الروتين اليومي واللغات',
        tone: 'solution',
        items: [
          {
            de: 'Mein Alltag ist ziemlich strukturiert: Morgens lerne ich Deutsch und nachmittags bereite ich mich auf meinen Beruf vor.',
            ar: 'يومي منظم جداً: في الصباح أتعلم الألمانية وفي المساء أستعد لمهنتي.',
          },
          {
            de: 'Ich spreche Arabisch als Muttersprache, Französisch, etwas Englisch und lerne jetzt intensiv Deutsch.',
            ar: 'أتحدث العربية كلغة أم، والفرنسية، وبعض الإنجليزية، وأتعلم الآن الألمانية بشكل مكثف.',
          },
        ],
      },
      {
        id: 'b1-t1-plaene',
        titleDe: 'Redemittel: Pläne nach der B1-Prüfung',
        titleAr: 'عبارات: الخطط بعد امتحان B1',
        tone: 'pro',
        items: [
          {
            de: 'Nach der B1-Prüfung möchte ich direkt den B2-Kurs besuchen, um noch sicherer sprechen zu können.',
            ar: 'بعد امتحان B1 أرغب مباشرة في متابعة دورة B2 لأتمكن من التحدث بثقة أكبر.',
          },
          {
            de: 'Mein Ziel ist es, bald eine Stelle oder einen Ausbildungsplatz in Deutschland zu finden.',
            ar: 'هدفي هو أن أجد قريباً وظيفة أو مقعد تكوين مهني في ألمانيا.',
          },
        ],
      },
    ],
  },

  /* ============================================================================
   * TELC B1 — TEIL 2: GESPRÄCH ÜBER EIN THEMA (ca. 6 Min.)
   * ============================================================================ */
  {
    id: 'b1-t2-wohnen',
    level: 'B1',
    part: 2,
    titleDe: 'Wohnen: In der Großstadt oder auf dem Land?',
    subtitleDe: 'Alltag, Mieten, Ruhe und Infrastruktur',
    impulseTextDe:
      'Aussage (Markus, 31): „Ich wohne am liebsten mitten in der Großstadt. Alles ist in der Nähe: Arbeit, Geschäfte, Ärzte und Kultur. Auf dem Land wäre es mir viel zu ruhig und ohne Auto kommt man kaum weg.“',
    guidingPointsDe: [
      'Wie wohnen Sie selbst zurzeit?',
      'Welche Vor- und Nachteile sehen Sie in der Stadt und auf dem Land?',
      'Was ist Ihre persönliche Meinung zu Markus’ Aussage?',
      'Wie wohnen die meisten Menschen in Ihrem Heimatland?',
    ],
    examinerOpeningDe:
      'Kommen wir nun zu Teil 2, dem Gespräch über ein Thema. Unser Thema ist „Wohnen“. Eine Person sagt: „Ich wohne am liebsten mitten in der Großstadt, weil Arbeit, Geschäfte und Kultur direkt in der Nähe sind – auf dem Land wäre es mir zu ruhig.“ Wie stehen Sie zu dieser Aussage und welche Erfahrungen haben Sie selbst mit dem Wohnen gemacht?',
    examinerDirectiveDe:
      'Führe Teil 2 (telc B1) zum Thema Wohnen in der Sie-Form. Gehe auf die Antwort des Prüflings ein, frage nach eigenen Wohnerfahrungen, begründeter Meinung und gezielt nach der Wohnsituation im Heimatland des Prüflings. Bleibe authentisch in 2–4 Sätzen.',
    hintAr: 'مناقشة السكن في المدينة مقابل الريف، رأيك الشخصي وتجربتك ومقارنة مع بلدك.',
  },
  {
    id: 'b1-t2-handy-internet',
    level: 'B1',
    part: 2,
    titleDe: 'Handy & Internet im Alltag',
    subtitleDe: 'Erreichbarkeit, Kommunikation & Bildschirmzeit',
    impulseTextDe:
      'Aussage (Sarah, 26): „Ohne mein Smartphone kann ich mir den Alltag kaum noch vorstellen. Ich erledige damit Bankgeschäfte, lerne Sprachen und bleibe mit meiner Familie in Kontakt. Manchmal merke ich aber, dass ich viel zu viel Zeit am Bildschirm verbringe.“',
    guidingPointsDe: [
      'Wofür nutzen Sie Handy und Internet am häufigsten?',
      'Welche Gefahren oder Nachteile gibt es?',
      'Könnten Sie eine Woche ohne Internet leben?',
      'Wie nutzen Jugendliche und Familien das Handy in Ihrem Heimatland?',
    ],
    examinerOpeningDe:
      'In Teil 2 sprechen wir über das Thema „Handy und Internet im Alltag“. Eine junge Frau erzählt, dass sie fast alles mit dem Smartphone erledigt – vom Sprachenlernen bis zur Familie – aber manchmal zu viel Zeit am Bildschirm verbringt. Wie ist das bei Ihnen? Welche Rolle spielen Handy und Internet in Ihrem Alltag?',
    examinerDirectiveDe:
      'Führe Teil 2 (telc B1) zum Thema Handy & Internet in der Sie-Form. Frage nach konkreter Nutzung, Vor- und Nachteilen sowie nach der Situation im Heimatland. Reagiere direkt auf das Gesagte in 2–4 Sätzen.',
    hintAr: 'الهاتف والإنترنت في الحياة اليومية: الفوائد، الأضرار وكيف يُستخدمان في بلدك.',
  },
  {
    id: 'b1-t2-urlaub',
    level: 'B1',
    part: 2,
    titleDe: 'Urlaub und Reisen',
    subtitleDe: 'Erholung, neue Kulturen & Reisekosten',
    impulseTextDe:
      'Aussage (Lukas, 38): „Für mich bedeutet ein guter Urlaub vor allem Erholung am Meer. Ich möchte nicht ständig im Stress sein und Sehenswürdigkeiten abhaken, sondern einfach ausschlafen, gut essen und Zeit mit der Familie verbringen.“',
    guidingPointsDe: [
      'Wie verbringen Sie am liebsten Ihren Urlaub?',
      'Reisen Sie lieber allein, mit Freunden oder mit der Familie?',
      'Erinnern Sie sich an eine besonders schöne Reise?',
      'Welche Urlaubsziele sind in Ihrem Heimatland besonders beliebt?',
    ],
    examinerOpeningDe:
      'Für Teil 2 haben wir das Thema „Urlaub und Reisen“. Ein Teilnehmer meint: „Ein guter Urlaub bedeutet für mich reine Erholung am Meer – ohne Stress und ohne Sightseeing-Programm.“ Stimmen Sie dieser Meinung zu oder machen Sie lieber Aktivurlaub? Erzählen Sie mir gern von Ihren eigenen Erfahrungen.',
    examinerDirectiveDe:
      'Führe Teil 2 (telc B1) zum Thema Urlaub & Reisen in der Sie-Form. Frage nach persönlichen Reiseerfahrungen, eigener Meinung zu Erholungs- vs. Kultururlaub und Reisegewohnheiten im Heimatland.',
    hintAr: 'العطلة والسفر: الاسترخاء مقابل استكشاف المدن، تجاربك وعادات السفر في بلدك.',
  },
  {
    id: 'b1-t2-einkaufen',
    level: 'B1',
    part: 2,
    titleDe: 'Einkaufen: Online bestellen oder im Geschäft?',
    subtitleDe: 'Bequemlichkeit, Beratung & Preise',
    impulseTextDe:
      'Aussage (Nadia, 29): „Ich kaufe Kleidung und Technik fast nur noch im Internet. Das spart enorm viel Zeit und ich kann Preise sofort vergleichen. Nur frische Lebensmittel kaufe ich lieber auf dem Markt oder im Supermarkt.“',
    guidingPointsDe: [
      'Wo kaufen Sie normalerweise Kleidung, Technik und Lebensmittel ein?',
      'Welche Vorteile und Risiken hat Online-Shopping?',
      'Haben Sie schon einmal schlechte Erfahrungen beim Einkaufen gemacht?',
      'Wie kaufen die Menschen in Ihrem Heimatland meistens ein?',
    ],
    examinerOpeningDe:
      'Unser Thema in Teil 2 ist „Einkaufen“. Eine Befragte erklärt, dass sie fast alles online bestellt, um Zeit zu sparen und Preise zu vergleichen – nur Lebensmittel kauft sie direkt im Geschäft. Wie kaufen Sie persönlich am liebsten ein und welche Erfahrungen haben Sie mit dem Online-Einkauf gemacht?',
    examinerDirectiveDe:
      'Führe Teil 2 (telc B1) zum Thema Einkaufen in der Sie-Form. Frage gezielt nach Erfahrungen, Meinung zu kleinen Geschäften vs. Online-Handel und Einkaufstraditionen im Heimatland.',
    hintAr: 'التسوق عبر الإنترنت مقابل المحلات التجارية: رأيك، تجاربك والوضع في بلدك.',
  },

  /* ============================================================================
   * TELC B1 — TEIL 3: GEMEINSAM ETWAS PLANEN (ca. 6 Min.)
   * ============================================================================ */
  {
    id: 'b1-t3-abschiedsfeier',
    level: 'B1',
    part: 3,
    titleDe: 'Eine Abschiedsfeier für eine Kurskollegin planen',
    subtitleDe: 'Gemeinsame Organisation nach dem Deutschkurs',
    impulseTextDe:
      'Situation: Ihre gemeinsame Kurskollegin Amina zieht nächste Woche in eine andere Stadt. Sie und Ihr Gesprächspartner möchten eine kleine Abschiedsfeier für sie organisieren.',
    guidingPointsDe: [
      'Wann soll die Feier stattfinden? (Tag & Uhrzeit)',
      'Wo feiern wir? (Café, Park oder Kursraum?)',
      'Essen, Getränke & Musik',
      'Ein kleines Abschiedsgeschenk kaufen',
      'Wer übernimmt welche Aufgabe?',
    ],
    examinerOpeningDe:
      'Nun starten wir Teil 3: Gemeinsam etwas planen. Unsere Kurskollegin Amina zieht nächste Woche um und wir möchten eine Abschiedsfeier für sie organisieren. Ich schlage vor, wir feiern am Freitagabend um 18 Uhr in einem Restaurant. Was meinen Sie dazu?',
    examinerDirectiveDe:
      'Spiele in Teil 3 (telc B1) den aktiven Gesprächspartner in der Sie-Form. Mache eigene Vorschläge, bringe 1–2 realistische Einwände ein (z. B. Restaurant könnte für manche zu teuer sein; Samstagmittag oder Kursraum wäre günstiger), reagiere auf die Ideen des Prüflings und dränge freundlich auf eine konkrete Einigung zu Wann, Wo, Essen/Geschenk und Aufgabenverteilung.',
    hintAr: 'التخطيط لحفلة وداع لزميلة في الصف: متى؟ أين؟ الطعام والهدية؟ ومن يتولى كل مهمة؟',
  },
  {
    id: 'b1-t3-ausflug',
    level: 'B1',
    part: 3,
    titleDe: 'Einen Tagesausflug mit dem Deutschkurs planen',
    subtitleDe: 'Wochenendtrip mit der Gruppe',
    impulseTextDe:
      'Situation: Nach der B1-Prüfung möchten Sie mit Ihrer Kursgruppe (ca. 12 Personen) einen gemeinsamen Tagesausflug am Wochenende organisieren.',
    guidingPointsDe: [
      'Wann fahren wir los? (Samstag oder Sonntag, Uhrzeit)',
      'Wohin geht der Ausflug? (See, historische Stadt oder Berge)',
      'Verkehrsmittel (Zug / Deutschlandticket oder Bus)',
      'Verpflegung (Picknick oder Restaurant)',
      'Wer informiert die Gruppe und reserviert?',
    ],
    examinerOpeningDe:
      'Kommen wir zu Teil 3: Gemeinsam etwas planen. Wir möchten mit unserem Deutschkurs einen Tagesausflug am Wochenende machen. Ich hätte die Idee, am Sonntag mit dem Zug an einen See zu fahren. Wie finden Sie diesen Vorschlag?',
    examinerDirectiveDe:
      'Spiele den Gesprächspartner in Teil 3 (telc B1, Sie-Form). Reagiere auf Vorschläge des Prüflings, bringe freundliche Einwände ein (z. B. Wetterrisiko am See, Kosten fürs Restaurant, pünktlicher Treffpunkt) und steuere auf eine feste Einigung (Wann, Wo, Transport, Wer macht was) hin.',
    hintAr: 'تنظيم رحلة ليوم واحد مع مجموعة الدورة: الموعد، الوجهة، وسيلة النقل وتوزيع المهام.',
  },
  {
    id: 'b1-t3-kursabend',
    level: 'B1',
    part: 3,
    titleDe: 'Einen internationalen Kursabend organisieren',
    subtitleDe: 'Kulturen, Spezialitäten & Programm',
    impulseTextDe:
      'Situation: Ihre Sprachschule plant einen internationalen Abend, bei dem alle Teilnehmenden ihr Land, Musik und Spezialitäten vorstellen. Sie beide organisieren diesen Abend gemeinsam.',
    guidingPointsDe: [
      'Termin & Uhrzeit festlegen',
      'Raum & Dekoration vorbereiten',
      'Wer kocht oder bringt Getränke mit?',
      'Programm (Quiz, Musik, kurze Präsentationen)',
      'Einladungen & Aufräumen danach',
    ],
    examinerOpeningDe:
      'In Teil 3 planen wir zusammen einen internationalen Kursabend an unserer Sprachschule. Ich dachte, wir könnten den kommenden Samstag ab 17 Uhr im großen Gruppenraum nutzen und jeder bringt ein Gericht aus seinem Heimatland mit. Was halten Sie davon?',
    examinerDirectiveDe:
      'Spiele den Partner in Teil 3 (telc B1, Sie-Form). Bringe konstruktive Rückfragen und 1–2 kleine Hindernisse ein (z. B. Getränke fehlen noch, Musikbox organisieren, Aufräumen am Ende) und führe zu einer klaren Abmachung über Wann, Wo und Wer was übernimmt.',
    hintAr: 'تنظيم أمسية ثقافية دولية في مدرسة اللغة: الموعد، الطعام، البرنامج وتوزيع المهام.',
  },

  /* ============================================================================
   * TELC B2 — TEIL 1: PRÄSENTATION (ca. 5 Min.)
   * ============================================================================ */
  {
    id: 'b2-t1-buch-film',
    level: 'B2',
    part: 1,
    titleDe: 'Ein Buch oder ein Film, der mich beeindruckt hat',
    subtitleDe: 'Inhalt · Wirkung · Persönliche Empfehlung',
    impulseTextDe:
      'Präsentationsaufgabe (telc B2 Teil 1): Stellen Sie ein Buch oder einen Film vor, das bzw. der Sie nachhaltig beeindruckt hat. Strukturieren Sie Ihren Vortrag klar (Einleitung, Handlung/Thema, Gründe für den Eindruck, Fazit).',
    guidingPointsDe: [
      'Titel, Genre und kurzer Überblick ohne zu viel zu verraten',
      'Zentrale Figuren oder Hauptbotschaft',
      'Warum hat Sie dieses Werk besonders beeindruckt?',
      'Wem würden Sie es weiterempfehlen und warum?',
    ],
    examinerOpeningDe:
      'Guten Tag und herzlich willkommen zur mündlichen Prüfung telc Deutsch B2! Wir beginnen mit Teil 1, Ihrer Präsentation. Ihr Thema lautet: „Ein Buch oder ein Film, der mich beeindruckt hat.“ Bitte halten Sie nun Ihre freie Präsentation – danach stelle ich Ihnen noch einige Rückfragen.',
    examinerDirectiveDe:
      'Du bist ein authentischer telc-B2-Prüfer (Sie-Form) in Teil 1 (Präsentation). Wenn der Prüfling seine Präsentation gehalten hat, bedanke dich kurz und stelle pro Runde 1–2 gezielte, anspruchsvolle B2-Rückfragen zum Inhalt, zur persönlichen Bedeutung oder zum kulturellen Hintergrund des vorgestellten Buchs/Films. Kurz und präzise (2–3 Sätze).',
    hintAr: 'عرض تقديمي منظم حول كتاب أو فيلم أثر فيك، تليه أسئلة متابعة من الممتحن.',
    redemittelGroups: [
      {
        id: 'b2-t1-buch-struktur',
        titleDe: 'Musterlösung: Einleitung & Hauptteil (B2 Präsentation)',
        titleAr: 'حل نموذجي: المقدمة والعرض (عرض تقديمي B2)',
        tone: 'solution',
        items: [
          {
            de: 'Heute möchte ich Ihnen ein Buch / einen Film vorstellen, das/der mich nachhaltig beeindruckt hat: „…“.',
            ar: 'اليوم أود أن أقدم لكم كتاباً / فيلماً ترك في نفسي أثراً عميقاً وهو «…».',
          },
          {
            de: 'Im Mittelpunkt der Handlung steht …, der/die vor einer großen Herausforderung steht.',
            ar: 'يدور محور القصة حول … الذي يواجه تحدياً كبيراً.',
          },
        ],
      },
      {
        id: 'b2-t1-buch-fazit',
        titleDe: 'Redemittel: Begründung, Fazit & Rückfragen',
        titleAr: 'عبارات: التعليل، الخاتمة والرد على الأسئلة',
        tone: 'pro',
        items: [
          {
            de: 'Besonders fasziniert hat mich die zentrale Botschaft, weil sie zum Nachdenken anregt.',
            ar: 'أكثر ما أثار إعجابي هو الرسالة المركزية لأنها تدفع إلى التفكير.',
          },
          {
            de: 'Zusammenfassend kann ich dieses Werk jedem empfehlen, der sich für … interessiert. Vielen Dank für Ihre Aufmerksamkeit!',
            ar: 'خلاصة القول، أنصح بهذا العمل لكل من يهتم بـ … شكراً جزيلاً على حسن إصغائكم!',
          },
        ],
      },
    ],
  },
  {
    id: 'b2-t1-reise',
    level: 'B2',
    part: 1,
    titleDe: 'Eine besondere Reise, die ich nicht vergesse',
    subtitleDe: 'Reiseziel · Erlebnisse · Kulturelle Eindrücke',
    impulseTextDe:
      'Präsentationsaufgabe (telc B2 Teil 1): Berichten Sie über eine Reise, die für Sie besonders wichtig oder lehrreich war.',
    guidingPointsDe: [
      'Wohin ging die Reise und mit wem waren Sie unterwegs?',
      'Welche Highlights oder unerwarteten Situationen gab es?',
      'Was haben Sie auf dieser Reise gelernt oder mitgenommen?',
      'Würden Sie noch einmal dorthin fahren?',
    ],
    examinerOpeningDe:
      'Herzlich willkommen zur mündlichen telc-B2-Prüfung! In Teil 1 halten Sie eine kurze, strukturierte Präsentation. Ihr Thema ist: „Eine besondere Reise, die ich nicht vergesse.“ Bitte beginnen Sie, sobald Sie bereit sind.',
    examinerDirectiveDe:
      'B2-Prüfer in Teil 1 (Sie-Form). Lasse den Prüfling zuerst präsentieren; stelle danach 2–3 gezielte B2-Nachfragen zu interkulturellen Eindrücken, Organisation oder Lehren aus dieser Reise.',
    hintAr: 'عرض حول رحلة مميزة لا تُنسى، أبرز اللحظات وما تعلمته منها.',
    redemittelGroups: [
      {
        id: 'b2-t1-reise-muster',
        titleDe: 'Musterlösung & Redemittel: Reise präsentieren (B2)',
        titleAr: 'حل نموذجي وعبارات: تقديم عرض حول رحلة',
        tone: 'solution',
        items: [
          {
            de: 'In meiner heutigen Präsentation möchte ich über eine unvergessliche Reise nach … berichten, die ich vor zwei Jahren unternommen habe.',
            ar: 'في عرضي التقديمي اليوم أود أن أتحدث عن رحلة لا تُنسى إلى … قمت بها قبل سنتين.',
          },
          {
            de: 'Am meisten haben mich die Gastfreundschaft der Menschen und die kulturelle Vielfalt beeindruckt.',
            ar: 'أكثر ما أثر فيّ هو كرم ضيافة الناس والتنوع الثقافي.',
          },
          {
            de: 'Durch diese Erfahrung habe ich gelernt, offener auf fremde Kulturen zuzugehen, und ich würde jederzeit wieder dorthin reisen.',
            ar: 'من خلال هذه التجربة تعلمت أن أكون أكثر انفتاحاً على الثقافات الأخرى، وسأسافر إلى هناك مجدداً في أي وقت.',
          },
        ],
      },
    ],
  },
  {
    id: 'b2-t1-arbeit-beruf',
    level: 'B2',
    part: 1,
    titleDe: 'Meine Arbeit oder mein Wunschberuf in Deutschland',
    subtitleDe: 'Aufgaben · Motivation · Herausforderungen',
    impulseTextDe:
      'Präsentationsaufgabe (telc B2 Teil 1): Präsentieren Sie Ihren aktuellen Beruf oder Ihren Wunschberuf und erläutern Sie Ihre Motivation sowie die wichtigsten Anforderungen.',
    guidingPointsDe: [
      'Welchen Beruf üben Sie aus oder streben Sie an?',
      'Welche typischen Aufgaben und Kompetenzen gehören dazu?',
      'Was gefällt Ihnen daran besonders und was ist herausfordernd?',
      'Welche beruflichen Perspektiven sehen Sie in Deutschland?',
    ],
    examinerOpeningDe:
      'Guten Tag und willkommen zu telc B2 Mündlich! Starten wir mit Teil 1, der Präsentation. Bitte stellen Sie uns das Thema „Meine Arbeit oder mein Wunschberuf“ vor. Im Anschluss habe ich ein paar Rückfragen für Sie.',
    examinerDirectiveDe:
      'B2-Prüfer in Teil 1 (Sie-Form). Höre der Berufspräsentation zu und stelle danach gezielte B2-Rückfragen zu Qualifikationen, Arbeitsbedingungen, Sprachanforderungen oder Zukunftsplänen.',
    hintAr: 'تقديم مهنتك الحالية أو مهنة أحلامك في ألمانيا: المهام، الدوافع والتحديات.',
    redemittelGroups: [
      {
        id: 'b2-t1-beruf-muster',
        titleDe: 'Musterlösung & Redemittel: Beruf & Motivation (B2)',
        titleAr: 'حل نموذجي وعبارات: المهنة والدوافع',
        tone: 'solution',
        items: [
          {
            de: 'Ich möchte Ihnen heute meinen Wunschberuf als … vorstellen, da mir sowohl die fachliche Herausforderung als auch der Kontakt zu Menschen wichtig sind.',
            ar: 'أود اليوم أن أقدم لكم مهنة أحلامي كـ …، لأن التحدي المهني والتواصل مع الناس مهمان جداً بالنسبة لي.',
          },
          {
            de: 'Zu den wichtigsten Anforderungen gehören Teamfähigkeit, Zuverlässigkeit und eine klare Kommunikation auf Deutsch.',
            ar: 'من أهم المتطلبات العمل الجماعي، الموثوقية والتواصل الواضح باللغة الألمانية.',
          },
          {
            de: 'Aufgrund des Fachkräftemangels sehe ich in Deutschland hervorragende langfristige Entwicklungschancen.',
            ar: 'بسبب نقص الكفاءات أرى فرص تطور مهني ممتازة على المدى الطويل في ألمانيا.',
          },
        ],
      },
    ],
  },
  {
    id: 'b2-t1-vorbild',
    level: 'B2',
    part: 1,
    titleDe: 'Ein Mensch, der für mich ein Vorbild ist',
    subtitleDe: 'Persönlichkeit · Werte · Einfluss auf mein Leben',
    impulseTextDe:
      'Präsentationsaufgabe (telc B2 Teil 1): Stellen Sie eine Person vor, die Sie bewundern (aus Ihrem persönlichen Umfeld oder dem öffentlichen Leben), und erklären Sie, was Sie von ihr gelernt haben.',
    guidingPointsDe: [
      'Wer ist diese Person und wie haben Sie sie kennengelernt?',
      'Welche Eigenschaften oder Leistungen zeichnen sie aus?',
      'In welchen Situationen orientieren Sie sich an diesem Vorbild?',
      'Warum sind Vorbilder für junge Menschen heute wichtig?',
    ],
    examinerOpeningDe:
      'Herzlich willkommen zu Teil 1 Ihrer telc-B2-Prüfung! Ihr Präsentationsthema heute lautet: „Ein Mensch, der für mich ein Vorbild ist.“ Bitte stellen Sie Ihr Thema strukturiert vor – ich höre Ihnen aufmerksam zu.',
    examinerDirectiveDe:
      'B2-Prüfer in Teil 1 (Sie-Form). Stelle nach dem Vortrag differenzierte Rückfragen zu Werten, persönlichen Erfahrungen und der Rolle von Vorbildern in der modernen Gesellschaft.',
    hintAr: 'عرض حول شخصية تعتبرها قدوة لك ولماذا تؤثر في قراراتك وحياتك.',
    redemittelGroups: [
      {
        id: 'b2-t1-vorbild-muster',
        titleDe: 'Musterlösung & Redemittel: Vorbild vorstellen (B2)',
        titleAr: 'حل نموذجي وعبارات: تقديم شخصية قدوة',
        tone: 'solution',
        items: [
          {
            de: 'Für meine Präsentation habe ich eine Person gewählt, die mein Leben maßgeblich geprägt hat: …',
            ar: 'لعرضي التقديمي اخترت شخصية أثّرت بشكل كبير في حياتي وهي …',
          },
          {
            de: 'Besonders bewundere ich ihre Geduld, Disziplin und Hilfsbereitschaft, selbst in schwierigen Phasen.',
            ar: 'أعجب بشكل خاص بصبرها وانضباطها واستعدادها الدائم للمساعدة حتى في الأوقات الصعبة.',
          },
          {
            de: 'Abschließend lässt sich sagen, dass authentische Vorbilder jungen Menschen Orientierung und Mut geben.',
            ar: 'في الختام يمكن القول إن القدوات الحقيقية تمنح الشباب التوجيه والشجاعة.',
          },
        ],
      },
    ],
  },

  /* ============================================================================
   * TELC B2 — TEIL 2: DISKUSSION (ca. 5 Min.)
   * ============================================================================ */
  {
    id: 'b2-t2-homeoffice',
    level: 'B2',
    part: 2,
    titleDe: 'Homeoffice: Zukunft der Arbeit oder Gefahr für das Team?',
    subtitleDe: 'Pro & Contra flexibler Arbeitsmodelle',
    impulseTextDe:
      'Kurzimpuls: Immer mehr Unternehmen ermöglichen mobiles Arbeiten von zu Hause. Während Beschäftigte die Zeitersparnis beim Pendeln und eine bessere Vereinbarkeit von Familie und Beruf loben, warnen Führungskräfte vor Isolation, weniger Kreativität und schwächerem Teamgeist.',
    proPointsDe: [
      'Kein täglicher Arbeitsweg – spart Zeit, Geld und CO₂',
      'Bessere Vereinbarkeit von Beruf und Familie',
      'Oft ruhigeres, konzentrierteres Arbeiten möglich',
    ],
    contraPointsDe: [
      'Weniger persönlicher Austausch und schwächerer Teamzusammenhalt',
      'Grenzen zwischen Arbeit und Freizeit verschwimmen leicht',
      'Nicht in allen Branchen (z. B. Pflege, Handwerk) umsetzbar',
    ],
    guidingPointsDe: [
      'Kurz den Impuls zusammenfassen & eigene Position klar benennen',
      'Pro- und Contra-Argumente abwägen',
      'Auf Gegenargumente des Prüfers direkt reagieren',
      'Einen realistischen Kompromiss (z. B. Hybridmodell) diskutieren',
    ],
    examinerOpeningDe:
      'Kommen wir nun zu Teil 2, der Diskussion. Unser Thema ist „Homeoffice: Zukunft der Arbeit oder Gefahr für das Team?“. Persönlich bin ich eher skeptisch gegenüber dauerhaftem Homeoffice, weil der persönliche Austausch im Büro verloren geht und neue Kolleginnen und Kollegen kaum richtig eingearbeitet werden können. Wie sehen Sie das?',
    examinerDirectiveDe:
      'Führe eine lebendige, realistische telc-B2-Teil-2-Diskussion in der Sie-Form. Nimm konsequent eine fundierte Gegenposition zur Meinung des Prüflings ein (wenn er Pro-Homeoffice ist, argumentiere kritisch für Präsenzarbeit; wenn er Contra ist, verteidige die Vorteile des Homeoffice), fordere Begründungen und Beispiele heraus. Bleibe höflich, präzise und maximal 3–4 Sätze lang.',
    hintAr: 'نقاش B2 حول العمل عن بُعد (Homeoffice): طرح الحجج والرد على الرأي المخالف للممتحن.',
  },
  {
    id: 'b2-t2-social-media',
    level: 'B2',
    part: 2,
    titleDe: 'Social Media für Jugendliche: Strengere Altersgrenzen?',
    subtitleDe: 'Chancen digitaler Vernetzung vs. Schutz der Jugend',
    impulseTextDe:
      'Kurzimpuls: In vielen Ländern wird diskutiert, soziale Netzwerke erst ab 16 Jahren freizugeben. Befürworter verweisen auf Schlafmangel, Cybermobbing und Suchtgefahr. Kritiker halten Verbote für wirkungslos und plädieren stattdessen für bessere Medienkompetenz in Schule und Elternhaus.',
    proPointsDe: [
      'Schutz vor Cybermobbing, Vergleichsdruck und Schlafmangel',
      'Weniger Zeitverlust für Schule, Sport und echte Freundschaften',
      'Klarer rechtlicher Rahmen unterstützt Eltern bei Regeln',
    ],
    contraPointsDe: [
      'Alterskontrollen lassen sich technisch leicht umgehen',
      'Soziale Medien bieten auch Lerninhalte und Kontaktmöglichkeiten',
      'Aufklärung und Medienbildung sind nachhaltiger als bloße Verbote',
    ],
    guidingPointsDe: [
      'Stellung zur Forderung nach einer Altersgrenze ab 16 beziehen',
      'Konkrete Beispiele aus Alltag oder Schule nennen',
      'Auf die Gegenposition des Prüfers eingehen',
      'Abwägen: Verbot oder Medienbildung?',
    ],
    examinerOpeningDe:
      'Starten wir mit Teil 2, der Diskussion: „Sollten soziale Medien erst ab 16 Jahren erlaubt sein?“ Meiner Ansicht nach ist ein strenges gesetzliches Verbot der einzige Weg, Kinder wirksam vor Sucht und Cybermobbing zu schützen – Appelle allein reichen längst nicht mehr aus. Teilen Sie diese Einschätzung oder sehen Sie das anders?',
    examinerDirectiveDe:
      'Führe eine engagierte B2-Diskussion (Sie-Form) über Social Media & Altersgrenzen. Beziehe stets die Gegenposition zum Prüfling, hake mit konkreten Rückfragen nach („Aber wie wollen Sie verhindern, dass…?“), damit der Prüfling B2-Redemittel der Argumentation nutzt. 2–4 Sätze.',
    hintAr: 'نقاش حول تقييد وسائل التواصل الاجتماعي للمراهقين: الحظر القانوني أم التربية الإعلامية؟',
  },
  {
    id: 'b2-t2-studium-ausbildung',
    level: 'B2',
    part: 2,
    titleDe: 'Studium oder Berufsausbildung: Was bietet bessere Chancen?',
    subtitleDe: 'Akademischer Abschluss vs. duales Ausbildungssystem',
    impulseTextDe:
      'Kurzimpuls: Immer mehr junge Menschen entscheiden sich für ein Universitätsstudium, während im Handwerk, in der Pflege und in technischen Berufen dringend Fachkräfte fehlen. Gleichzeitig verdienen viele Auszubildende früh eigenes Geld und haben hervorragende Übernahmechancen.',
    proPointsDe: [
      'Duale Ausbildung: Praxis ab Tag 1, eigenes Gehalt und hohe Jobgarantie',
      'Starker Fachkräftemangel eröffnet schnelle Aufstiegsmöglichkeiten (Meister/Techniker)',
      'Weniger Theorie-Stress und direkter Berufseinstieg',
    ],
    contraPointsDe: [
      'Studium ermöglicht Zugang zu Führungspositionen und Forschung',
      'Langfristig oft höheres Durchschnittsgehalt und internationale Anerkennung',
      'Breitere theoretische Basis für spätere Berufswechsel',
    ],
    guidingPointsDe: [
      'Vor- und Nachteile von Studium und dualer Ausbildung vergleichen',
      'Persönliche Perspektive und Erfahrungen einbringen',
      'Gegenargumente des Prüfers entkräften oder abwägen',
    ],
    examinerOpeningDe:
      'In Teil 2 diskutieren wir das Thema „Studium vs. Berufsausbildung“. Ich vertrete die Auffassung, dass eine duale Berufsausbildung heute oft die klügere Wahl ist als ein langes Studium, weil man sofort Praxis sammelt, Geld verdient und extrem gute Jobchancen hat. Wie beurteilen Sie das?',
    examinerDirectiveDe:
      'Führe eine B2-Debatte (Sie-Form) zum Thema Studium vs. Ausbildung. Vertritt eine klare Gegenposition zur Sicht des Prüflings, bringe Gegenbeispiele (z. B. Gehaltsentwicklung, Fachkräftemangel, Studienabbrecherquote) ein. Maximal 3–4 Sätze.',
    hintAr: 'نقاش B2 حول الدراسة الجامعية مقابل التكوين المهني المزدوج في ألمانيا.',
  },
  {
    id: 'b2-t2-tempolimit',
    level: 'B2',
    part: 2,
    titleDe: 'Generelles Tempolimit von 130 km/h auf Autobahnen?',
    subtitleDe: 'Klimaschutz, Sicherheit und persönliche Freiheit',
    impulseTextDe:
      'Kurzimpuls: Deutschland ist eines der wenigen Länder ohne generelles Tempolimit auf Autobahnen. Befürworter argumentieren mit weniger Unfällen, ruhigerem Verkehrsfluss und geringerem CO₂-Ausstoß. Gegner betonen Eigenverantwortung, moderne Fahrzeugsicherheit und Zeitgewinn auf langen Strecken.',
    proPointsDe: [
      'Weniger schwere Unfälle und entspannteres Fahren',
      'Spürbare Reduktion von Kraftstoffverbrauch und CO₂',
      'In fast allen europäischen Nachbarländern bewährt',
    ],
    contraPointsDe: [
      'Auf vielen Strecken gelten ohnehin bereits Tempolimits',
      'Zeitverlust für Berufspendler und Geschäftsreisende auf freien Strecken',
      'Elektroautos und moderne Assistenzsysteme senken Risiken auch ohne Verbot',
    ],
    guidingPointsDe: [
      'Eigene Haltung klar begründen',
      'Aspekte Sicherheit, Umwelt und Mobilität einbeziehen',
      'Auf die Einwände des Prüfers argumentativ eingehen',
    ],
    examinerOpeningDe:
      'Unser Diskussionsthema in Teil 2 lautet: „Generelles Tempolimit von 130 km/h auf deutschen Autobahnen – sinnvoll oder unnötig?“ Ich meine, ein allgemeines Tempolimit ist längst überfällig, weil es sofort Leben rettet und das Klima schont. Welche Position vertreten Sie?',
    examinerDirectiveDe:
      'Führe eine lebendige B2-Diskussion (Sie-Form) zum Tempolimit. Übernimm immer die Gegenposition zur Meinung des Prüflings und fordere differenzierte Gegenargumente ein. Kurz und präzise (2–4 Sätze).',
    hintAr: 'نقاش حول تحديد السرعة القصوى بـ 130 كم/ساعة على الطرق السريعة الألمانية.',
  },

  /* ============================================================================
   * TELC B2 — TEIL 3: PROBLEMLÖSUNG (ca. 5 Min.)
   * ============================================================================ */
  {
    id: 'b2-t3-projekt-retten',
    level: 'B2',
    part: 3,
    titleDe: 'Ein wichtiges Projekt im Team trotz Personalausfall retten',
    subtitleDe: 'Prioritäten setzen, Aufgaben verteilen & Kunden informieren',
    impulseTextDe:
      'Problemsituation: In fünf Tagen muss Ihr Team eine wichtige Präsentation für einen Kunden abliefern. Zwei Kolleginnen sind kurzfristig krank geworden, das Budget für externe Hilfe ist knapp und der Zeitplan droht zu scheitern. Entwickeln Sie gemeinsam einen realistischen Lösungsplan.',
    guidingPointsDe: [
      'Kritische Aufgaben priorisieren (Was ist absolut notwendig?)',
      'Interne Aufgaben neu verteilen oder Unterstützung anfragen',
      'Umgang mit dem Kunden (Termin halten oder ehrlich informieren?)',
      'Qualitätssicherung & konkreter Zeitplan für die nächsten 5 Tage',
    ],
    examinerOpeningDe:
      'Kommen wir zu Teil 3, der Problemlösung. Wir stehen vor einer schwierigen Lage: In fünf Tagen müssen wir das Kundenprojekt abliefern, aber zwei Teammitglieder sind krank ausgefallen. Mein erster Gedanke wäre, sofort eine teure externe Agentur zu beauftragen oder den Kunden um zwei Wochen Aufschub zu bitten. Wie schätzen Sie die Situation ein und welchen Vorschlag haben Sie?',
    examinerDirectiveDe:
      'Spiele den gleichberechtigten Kollegen/Partner in Teil 3 (telc B2, Sie-Form). Bringe eigene Ideen und reale Rahmenbedingungen ein (z. B. begrenztes Budget, keine Überstunden am Sonntag, Kunde erwartet pünktliches Zwischenergebnis), verhandle konstruktiv und steuere auf eine konkrete gemeinsame Vereinbarung hin.',
    hintAr: 'حل مشكلة في فريق العمل: إنقاذ مشروع مهم خلال 5 أيام رغم غياب زميلتين ومحدودية الميزانية.',
  },
  {
    id: 'b2-t3-kulturevent',
    level: 'B2',
    part: 3,
    titleDe: 'Ein interkulturelles Stadtfest mit kleinem Budget organisieren',
    subtitleDe: 'Programm, Finanzierung, Ort & Werbung gemeinsam lösen',
    impulseTextDe:
      'Problemsituation: Ihre Initiative möchte nächsten Monat ein interkulturelles Begegnungsfest für 150 Gäste veranstalten. Der ursprünglich geplante Saal wurde abgesagt und das Budget beträgt nur 800 Euro. Erarbeiten Sie gemeinsam eine umsetzbare Lösung.',
    guidingPointsDe: [
      'Neuen geeigneten Veranstaltungsort finden',
      'Kosten senken & Sponsoren / Ehrenamtliche gewinnen',
      'Attraktives Programm (Musik, Essen, Kinderprogramm)',
      'Werbung & verbindliche Aufgabenverteilung',
    ],
    examinerOpeningDe:
      'In Teil 3 lösen wir gemeinsam ein Organisationsproblem: Unser interkulturelles Begegnungsfest für 150 Gäste soll schon nächsten Monat stattfinden, aber der Saal wurde abgesagt und wir haben nur 800 Euro Budget. Ich könnte mir vorstellen, das Fest komplett ins Freie in den Stadtpark zu verlegen – allerdings haben wir dort ein Wetterrisiko. Welche Ideen haben Sie?',
    examinerDirectiveDe:
      'Spiele den Organisationspartner in Teil 3 (telc B2, Sie-Form). Bringe realistische Rahmenbedingungen ein (Genehmigung im Park, Schlechtwetter-Plan B, Budget-Deckel 800 Euro, Helfer-Koordination) und arbeite mit dem Prüfling eine tragfähige gemeinsame Lösung aus.',
    hintAr: 'إيجاد حل مشترك لتنظيم مهرجان ثقافي بميزانية 800 يورو بعد إلغاء القاعة المقررة.',
  },
  {
    id: 'b2-t3-teamkonflikt',
    level: 'B2',
    part: 3,
    titleDe: 'Einen Konflikt im Arbeitsteam konstruktiv lösen',
    subtitleDe: 'Kommunikation, faire Aufgabenverteilung & Spielregeln',
    impulseTextDe:
      'Problemsituation: In Ihrer Abteilung herrscht seit Wochen schlechte Stimmung: Ein Teil des Teams beschwert sich über ungerechte Arbeitsverteilung und kurzfristige Änderungen, während andere sich nicht wertgeschätzt fühlen. Entwickeln Sie gemeinsam Maßnahmen, um die Zusammenarbeit nachhaltig zu verbessern.',
    guidingPointsDe: [
      'Ursachen klären (Einzelgespräche vs. gemeinsamer Workshop)',
      'Transparente Aufgaben- und Zeitplanung einführen',
      'Klare Kommunikationsregeln im Alltag festlegen',
      'Wie überprüfen wir nach einem Monat, ob sich die Lage verbessert hat?',
    ],
    examinerOpeningDe:
      'Starten wir mit Teil 3, der Problemlösung. In unserer Abteilung gibt es seit einigen Wochen deutliche Spannungen wegen ungerechter Aufgabenverteilung und schlechter Kommunikation. Ich überlege, ob wir einfach eine strenge E-Mail mit neuen Regeln verschicken sollten – aber vielleicht verschärft das den Konflikt eher. Wie sollten wir Ihrer Meinung nach vorgehen, und welchen ersten Schritt schlagen Sie vor?',
    examinerDirectiveDe:
      'Spiele den Kollegen/Projektpartner in Teil 3 (telc B2, Sie-Form). Diskutiere Vor- und Nachteile der Vorschläge, bringe Zeitdruck im Arbeitsalltag als Einschränkung ein und einige dich am Ende auf 2–3 konkrete Schritte mit Verantwortlichkeiten.',
    hintAr: 'حل نزاع داخل فريق عمل بسبب سوء توزيع المهام وضعف التواصل ووضع خطة عملية متفق عليها.',
  },
];

export function getScenariosForLevelAndPart(
  level: OralExamLevel,
  part: OralExamPartId
): OralExamScenario[] {
  return ORAL_EXAM_SCENARIOS.filter((s) => s.level === level && s.part === part);
}

export function getDefaultScenarioForLevelAndPart(
  level: OralExamLevel,
  part: OralExamPartId
): OralExamScenario {
  const list = getScenariosForLevelAndPart(level, part);
  return list[0] ?? ORAL_EXAM_SCENARIOS[0];
}
