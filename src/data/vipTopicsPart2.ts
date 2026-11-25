import type { VipTopicData } from '../types/vip';

export const VIP_TOPICS_PART_2: VipTopicData[] = [
  // =========================================================================
  // 6. BILDUNG, SCHULE, AUSBILDUNG, STUDIUM & LEBENSLANGES LERNEN
  // =========================================================================
  {
    id: 'bildung',
    order: 6,
    titleDe: 'Bildung, Schule, Ausbildung, Studium & lebenslanges Lernen',
    shortTitle: 'Bildung & Studium',
    subtitleDe: 'Duale Ausbildung, Studium in Deutschland, Sprachenlernen & lebenslanges Lernen',
    keyVocab: [
      'die duale Ausbildung',
      'die Berufsschule',
      'der Studienabschluss',
      'das Stipendium',
      'die Chancengleichheit',
      'das Fremdsprachenlernen',
      'die Prüfungsangst',
      'praxisorientiert lernen',
    ],
    providerFocusNote: {
      telc: 'Sehr beliebt in B1/B2 für Bitte um Informationen (Sprachkurs/Ausbildung) sowie Lesetexte zum deutschen Bildungssystem.',
      goethe: 'Häufige Themen in Sprechen Teil 1 (Online-Unterricht vs. Präsenz, Studium vs. Ausbildung) und Schreiben.',
      oesd: 'Regelmäßig im Fokus rund um Lehre, Hochschulen im DACH-Raum und Weiterbildung.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Duale Ausbildung in Deutschland: Theorie und Praxis Hand in Hand',
        readingSourceLabel: 'Prüfungstext B1 · Bildung & Karriere',
        readingPassage:
          'Das duale Ausbildungssystem in Deutschland ist weltweit bekannt und bietet jungen Menschen einen direkten Einstieg in den Beruf. Anders als bei einem reinen Studium verbringen Auszubildende den größten Teil ihrer Woche direkt in einem Betrieb, wo sie unter Anleitung erfahrener Fachkräfte praktische Aufgaben übernehmen. An ein bis zwei Tagen pro Woche – oder in mehrwöchigen Blöcken – besuchen sie die Berufsschule, um das notwendige Fachwissen zu lernen. Ein großer Vorteil besteht darin, dass Auszubildende vom ersten Monat an eine feste Ausbildungsvergütung erhalten und finanziell unabhängiger werden. Eine Ausbildung dauert in der Regel zwischen zwei und dreieinhalb Jahren und endet mit einer offiziellen Prüfung vor der zuständigen Kammer. Viele Betriebe übernehmen ihre Auszubildenden anschließend direkt in ein festes Arbeitsverhältnis.',
        readingQuestions: [
          {
            id: 'bil-b1-r1',
            prompt: 'Was kennzeichnet die duale Ausbildung in Deutschland?',
            options: [
              'Man lernt ausschließlich theoretisch an einer Universität.',
              'Man kombiniert praktische Arbeit im Betrieb mit Unterricht in der Berufsschule.',
              'Sie dauert immer genau ein Jahr.',
            ],
            correctIndex: 1,
            explanation:
              '„Dual“ bedeutet zwei Lernorte: praktische Arbeit im Betrieb und theoretischer Unterricht in der Berufsschule.',
          },
          {
            id: 'bil-b1-r2',
            prompt: 'Welcher finanzielle Vorteil wird im Text genannt?',
            options: [
              'Auszubildende bekommen ab dem ersten Monat eine Ausbildungsvergütung.',
              'Die Wohnung wird immer vom Staat bezahlt.',
              'Man muss erst nach fünf Jahren Steuern zahlen.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text steht: „dass Auszubildende vom ersten Monat an eine feste Ausbildungsvergütung erhalten“.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie die Anfrage an eine Sprachschule (B1).',
        sprachbausteine: [
          {
            id: 'bil-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Ich interessiere mich sehr ',
            sentenceAfter: ' Ihren Intensivkurs zur B1-Prüfungsvorbereitung.',
            options: ['für', 'über', 'an'],
            correctIndex: 0,
            explanation: 'Feste Verbverbindung: „sich interessieren für + Akkusativ“.',
          },
          {
            id: 'bil-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Könnten Sie mir bitte mitteilen, ',
            sentenceAfter: ' der nächste Kurs beginnt und wie hoch die Gebühren sind?',
            options: ['wann', 'wenn', 'ob'],
            correctIndex: 0,
            explanation:
              'Für den konkreten Zeitpunkt in einer indirekten Frage steht das Fragewort „wann“.',
          },
          {
            id: 'bil-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Außerdem würde ich gern wissen, ob die Lehrbücher im Preis ',
            sentenceAfter: ' sind.',
            options: ['enthalten', 'enthielten', 'enthaltenen'],
            correctIndex: 0,
            explanation: 'Zustandspassiv / Adjektivprädikat: „im Preis enthalten sein“.',
          },
        ],
        writing: {
          taskType: 'Bitte um Informationen (telc B1/B2 Standardformat)',
          title: 'Anfrage zu einem Vorbereitungskurs für die Deutschprüfung',
          situation:
            'Sie möchten bald eine offizielle Deutschprüfung ablegen und haben eine Anzeige einer Sprachschule gelesen. Schreiben Sie eine formelle E-Mail und bitten Sie um genauere Informationen.',
          points: [
            'Erklären Sie Ihr aktuelles Sprachniveau und Ihr Prüfungsziel',
            'Fragen Sie nach Kursterminen, Gruppengröße und Unterrichtsform (Online/Präsenz)',
            'Fragen Sie nach den Kosten und Prüfungsgebühren',
            'Bitten Sie um Informationsmaterial und ein Beratungsgespräch',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Anrede & Anlass', detail: 'Sehr geehrte Damen und Herren, ich interessiere mich für Ihren Kurs.' },
            { step: '2. Eigene Situation', detail: 'Aktuelles Niveau + gewünschte Prüfung (telc/Goethe/ÖSD).' },
            { step: '3. Konkrete Fragen', detail: 'Startdatum, Teilnehmerzahl, Online/Präsenz, Gesamtkosten.' },
            { step: '4. Schluss & Gruß', detail: 'Bitte um Rückmeldung/Beratungstermin + Mit freundlichen Grüßen.' },
          ],
          redemittel: [
            'Sehr geehrte Damen und Herren',
            'mit großem Interesse habe ich',
            'Könnten Sie mir bitte mitteilen',
            'Darüber hinaus würde ich gern wissen',
            'Vielen Dank im Voraus',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['kurs', 'prüfung', 'kosten', 'termin', 'beratung'],
          modelSolution:
            'Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige über die Vorbereitungskurse für die B1- und B2-Deutschprüfung gelesen. Derzeit habe ich das Niveau A2 abgeschlossen und möchte in drei Monaten die offizielle B1-Prüfung ablegen.\n\nKönnten Sie mir bitte mitteilen, wann der nächste Kurs startet und wie viele Teilnehmer in einer Gruppe lernen? Darüber hinaus würde ich gern wissen, ob der Unterricht abends online stattfinden kann, da ich tagsüber arbeite. Außerdem interessiere ich mich für die genauen Kurskosten und ob die Prüfungsgebühr bereits enthalten ist.\n\nÜber eine kurze Rückmeldung sowie ein persönliches Beratungsgespräch würde ich mich sehr freuen. Vielen Dank im Voraus!\n\nMit freundlichen Grüßen\nAmina Benjelloun',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Online-Unterricht oder Präsenzunterricht im Klassenzimmer?',
            prompt: 'Vergleichen Sie beide Lernformen, nennen Sie Ihre Erfahrungen und sagen Sie, was Sie bevorzugen.',
            structure: ['Einleitung', 'Eigene Erfahrungen', 'Vorteile & Nachteile Online vs. Präsenz', 'Fazit'],
            samplePresentation:
              'Heute spreche ich über Online- und Präsenzunterricht. Während meiner Deutschvorbereitung habe ich beide Formen ausprobiert. Online-Kurse sind sehr flexibel, weil man von überall teilnehmen kann und keine Fahrtzeit hat. Im Klassenzimmer hingegen fällt es vielen leichter, sich zu konzentrieren und in den Pausen mit anderen Schülern Deutsch zu sprechen. Persönlich finde ich eine Kombination aus Live-Online-Unterricht und klaren Übungsmaterialien am effektivsten.',
            examinerTip: 'Begründen Sie Ihre persönliche Vorliebe mit einem konkreten Lernerlebnis.',
          },
          teil2: {
            title: 'Diskussion B1: Sollte man heute lieber studieren oder eine Ausbildung machen?',
            statement: '„Eine praktische Ausbildung bietet oft bessere Chancen als ein langes Studium.“',
            proArguments: ['Man verdient sofort eigenes Geld und sammelt Praxiserfahrung.', 'Handwerks- und Pflegefachkräfte werden dringend gesucht.'],
            contraArguments: ['Für Berufe wie Arzt, Lehrer oder Ingenieur ist ein Studium zwingend nötig.', 'Akademiker erzielen statistisch oft höhere Einkommen.'],
            redemittel: ['Das hängt stark vom Berufswunsch ab …', 'Auf jeden Fall sollte man berücksichtigen …'],
            examinerTip: 'Vermeiden Sie Schwarz-Weiß-Antworten; zeigen Sie Verständnis für beide Wege.',
          },
          teil3: {
            title: 'Gemeinsam planen: Lerngruppe für die Deutschprüfung',
            scenario: 'In vier Wochen schreiben Sie Ihre Prüfung. Planen Sie gemeinsam eine feste Lerngruppe.',
            planningPoints: ['Wie oft und wann treffen wir uns?', 'Welche Fertigkeiten üben wir?', 'Wo lernen wir?', 'Wer bringt Modelltests mit?'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Sollen wir uns bis zur Prüfung zweimal pro Woche dienstags und donnerstags um 18 Uhr treffen?' },
              { speaker: 'Kandidat B', line: 'Ja, das passt super! Dienstags könnten wir Lesen und Schreiben üben, und donnerstags trainieren wir gezielt Sprechen und Hören.' },
              { speaker: 'Kandidat A', line: 'Perfekt, wir können den ruhigen Gruppenraum in der Stadtbibliothek reservieren. Ich bringe zwei aktuelle Modelltests mit.' },
            ],
            examinerTip: 'Verteilen Sie klare Aufgaben und bestätigen Sie den Plan am Ende.',
          },
        },
        listening: {
          title: 'Beratungsgespräch: Studienkolleg und Sprachnachweis',
          context: 'Sie hören eine kurze Information einer Studienberatung für internationale Bewerber.',
          durationHint: 'ca. 1:10 Min. · Deutsch (de-DE)',
          transcript:
            'Herzlich willkommen bei der internationalen Studienberatung! Wer mit einem ausländischen Schulabschluss in Deutschland studieren möchte, sollte zunächst über das Portal „anabin“ prüfen, ob der Abschluss direkt anerkannt wird. Falls noch ein Übergangsjahr nötig ist, besucht man ein zweisemestriges Studienkolleg. Für die Aufnahme am Studienkolleg wird in der Regel mindestens das Sprachniveau B1 oder B2 verlangt, für den direkten Studienbeginn an der Universität meistens C1. Beachten Sie bitte unbedingt die Bewerbungsfristen: Für das Wintersemester endet die Frist an vielen Hochschulen bereits am 15. Juli.',
          questions: [
            {
              id: 'bil-b1-h1',
              prompt: 'Welches Sprachniveau braucht man normalerweise für den direkten Start an einer deutschen Universität?',
              options: ['A2', 'B1', 'Meistens C1'],
              correctIndex: 2,
              explanation:
                'Im Hörtext steht klar: „für den direkten Studienbeginn an der Universität meistens C1“.',
            },
            {
              id: 'bil-b1-h2',
              prompt: 'Wann endet an vielen Hochschulen die Bewerbungsfrist für das Wintersemester?',
              options: ['Am 15. Juli', 'Am 15. Oktober', 'Am 31. Dezember'],
              correctIndex: 0,
              explanation: 'Der letzte Satz nennt ausdrücklich den 15. Juli.',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Bildungsgerechtigkeit im digitalen Zeitalter: Warum Ausstattung allein nicht genügt',
        readingSourceLabel: 'Prüfungstext B2 · Bildungspolitik',
        readingPassage:
          'Seit Jahren investieren Bund und Länder Milliarden in die digitale Ausstattung von Schulen: Interaktive Tafeln, schnelles WLAN und Leihgeräte sollen den Unterricht moderner und gerechter gestalten. Aktuelle Bildungsstudien zeigen jedoch ernüchternde Ergebnisse. Zwar verfügen die meisten Schulen heute über deutlich mehr Technik als noch vor fünf Jahren, doch die Leistungsunterschiede zwischen Kindern aus akademischen und nicht-akademischen Haushalten haben sich kaum verringert. Bildungsforscher führen dies darauf zurück, dass digitale Werkzeuge ohne durchdachte pädagogische Konzepte und fortlaufende Lehrerfortbildungen ihr Potenzial nicht entfalten können. Zudem fehlen vielen Schülerinnen und Schülern zu Hause ruhige Lernplätze oder gezielte Unterstützung bei schwierigen Aufgaben. Wirksame Bildungsgerechtigkeit erfordert daher vor allem kleinere Klassen, verlässliche Ganztagsangebote mit individueller Sprachförderung sowie mehr qualifiziertes Fachpersonal.',
        readingQuestions: [
          {
            id: 'bil-b2-r1',
            prompt: 'Was kritisieren Bildungsforscher an den bisherigen Digitalisierungsinvestitionen?',
            options: [
              'Dass Schulen überhaupt keine Tablets bekommen haben.',
              'Dass Technik ohne pädagogische Konzepte und Fortbildungen die Leistungsunterschiede kaum abbaut.',
              'Dass Schüler im Unterricht keine Bücher mehr lesen dürfen.',
            ],
            correctIndex: 1,
            explanation:
              'Im Text heißt es, dass digitale Werkzeuge ohne pädagogische Konzepte und Lehrerfortbildungen ihr Potenzial nicht entfalten und die Leistungsunterschiede kaum geringer wurden.',
          },
          {
            id: 'bil-b2-r2',
            prompt: 'Welche Maßnahmen halten die Experten für besonders wirksam?',
            options: [
              'Kleinere Klassen, gute Ganztagsangebote mit Sprachförderung und mehr Fachpersonal.',
              'Die vollständige Abschaffung von Hausaufgaben und Prüfungen.',
              'Längere Sommerferien.',
            ],
            correctIndex: 0,
            explanation:
              'Der Schlusssatz nennt explizit kleinere Klassen, verlässliche Ganztagsangebote mit Sprachförderung sowie mehr qualifiziertes Fachpersonal.',
          },
        ],
        sprachbausteineIntro: 'Wählen Sie die passende B2-Struktur zum Thema Hochschulbildung.',
        sprachbausteine: [
          {
            id: 'bil-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Immer mehr Studierende müssen neben dem Studium jobben, ',
            sentenceAfter: ' sich häufig die Studiendauer verlängert.',
            options: ['weshalb', 'obwohl', 'sobald'],
            correctIndex: 0,
            explanation:
              '„weshalb“ leitet einen konsekutiven Nebensatz (Folge) ein.',
          },
          {
            id: 'bil-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Ein Auslandssemester bietet die Chance, nicht nur eine Sprache zu vertiefen, ',
            sentenceAfter: ' auch interkulturelle Kompetenzen zu erwerben.',
            options: ['sondern', 'aber', 'jedoch'],
            correctIndex: 0,
            explanation:
              'Die feste zweiteilige Konjunktion lautet „nicht nur …, sondern auch …“.',
          },
          {
            id: 'bil-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Aufgrund ',
            sentenceAfter: ' Bewerberzahlen werden viele Studiengänge durch einen Numerus clausus begrenzt.',
            options: ['hoher', 'hohe', 'hohem'],
            correctIndex: 0,
            explanation: '„aufgrund“ verlangt den Genitiv (Plural ohne Artikel): „aufgrund hoher Bewerberzahlen“.',
          },
        ],
        writing: {
          taskType: 'Bitte um Informationen & formelle Bewerbung (telc B2)',
          title: 'Bewerbung um ein Stipendium für eine berufliche Weiterbildung',
          situation:
            'Eine gemeinnützige Stiftung vergibt Stipendien für internationale Fachkräfte, die eine B2/C1-Fachsprachprüfung oder berufliche Qualifizierung absolvieren möchten. Schreiben Sie ein überzeugendes Motivations- und Informationsschreiben.',
          points: [
            'Stellen Sie Ihren bisherigen Bildungs- und Berufsweg kurz vor',
            'Erklären Sie, warum das Stipendium für Ihr Ziel entscheidend ist',
            'Fragen Sie nach den genauen Auswahlkriterien und erforderlichen Nachweisen',
            'Bitten Sie um ein persönliches Auswahlgespräch',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Betreff & Anrede', detail: 'Bewerbung um das Förderstipendium + Sehr geehrte Damen und Herren,' },
            { step: '2. Werdegang & Motivation', detail: 'Abschluss, Sprachfortschritt und konkretes Berufsziel in Deutschland.' },
            { step: '3. Bedarf & Nutzen', detail: 'Finanzielle Entlastung ermöglicht volle Konzentration auf die Prüfung.' },
            { step: '4. Rückfragen & Schluss', detail: 'Frage nach Unterlagen/Fristen + Bitte um Gespräch.' },
          ],
          redemittel: [
            'Sehr geehrte Damen und Herren',
            'mit diesem Schreiben bewerbe ich mich um',
            'Mein langfristiges berufliches Ziel ist es',
            'Eine Förderung durch Ihre Stiftung würde es mir ermöglichen',
            'Könnten Sie mir darüber hinaus mitteilen',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['stipendium', 'weiterbildung', 'ziel', 'unterlagen', 'gespräch'],
          modelSolution:
            'Betreff: Bewerbung und Anfrage zum Förderstipendium für internationale Fachkräfte\n\nSehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich mich über Ihr Stipendienprogramm informiert und möchte mich hiermit um eine Förderung für meine bevorstehende B2-Fachsprachprüfung bewerben.\n\nIn meinem Heimatland habe ich erfolgreich ein Studium der Krankenpflege abgeschlossen und bereits zwei Jahre Berufserfahrung gesammelt. Mein langfristiges berufliches Ziel ist es, in einer deutschen Klinik als anerkannte Pflegefachkraft tätig zu werden. Eine Förderung durch Ihre Stiftung würde es mir ermöglichen, den intensiven Vorbereitungskurs ohne zusätzliche finanzielle Belastung abzuschließen und meine Prüfung zügig zu bestehen.\n\nKönnten Sie mir darüber hinaus mitteilen, welche beglaubigten Unterlagen neben meinem Lebenslauf und den Sprachzertifikaten eingereicht werden müssen und bis wann die Bewerbungsfrist läuft?\n\nÜber die Gelegenheit, mich Ihnen in einem persönlichen Gespräch vorzustellen, würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nTariq Al-Hassan',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Noten in der Schule – sinnvolle Motivation oder unnötiger Druck?',
            prompt: 'Diskutieren Sie Vor- und Nachteile von Schulnoten, stellen Sie Alternativen (Wortgutachten) vor und ziehen Sie ein Fazit.',
            structure: ['Einleitung', 'Funktion von Noten', 'Kritikpunkte', 'Alternative Bewertungsformen & Fazit'],
            samplePresentation:
              'Schulnoten sollen Leistungen objektiv vergleichbar machen und Schülern eine klare Rückmeldung geben. Allerdings zeigen pädagogische Studien, dass Ziffernnoten oft Prüfungsangst verstärken und individuelle Fortschritte kaum abbilden. Ausführliche Lernentwicklungsberichte bieten wertvolles Feedback, sind für Lehrkräfte jedoch extrem zeitaufwendig. Ich halte ein gestuftes System für sinnvoll: verbal beschreibendes Feedback in der Grundschule und transparente Noten in höheren Klassen.',
            examinerTip: 'Zeigen Sie differenzierte Alters- oder Kontextunterscheidungen.',
          },
          teil2: {
            title: 'Diskussion B2: Sollte ein Auslandsjahr während des Studiums verpflichtend sein?',
            statement: '„Jeder Studierende sollte mindestens ein Semester im Ausland verbringen.“',
            proArguments: ['Fördert Sprachkompetenz, Selbstständigkeit und Offenheit.', 'Erhöht die Chancen auf dem internationalen Arbeitsmarkt.'],
            contraArguments: ['Nicht alle Studierenden können sich die Mehrkosten leisten.', 'Für Studierende mit Kindern oder Pflegeaufgaben ist eine Pflicht unrealistisch.'],
            redemittel: ['So wertvoll ein Auslandsaufenthalt auch ist, eine Pflicht …', 'Statt Zwang sollten mehr Stipendien …'],
            examinerTip: 'Verweisen Sie auf soziale Chancengleichheit.',
          },
          teil3: {
            title: 'Planung B2: Infotag „Wege nach dem B2-Zertifikat“',
            scenario: 'Ihre Sprachschule plant eine Informationsveranstaltung für B2-Absolventen zu Ausbildung, Studium und Berufseinstieg.',
            planningPoints: ['Eingeladene Gastredner', 'Bewerbungsmappen-Check', 'Zeitlicher Ablauf', 'Nachbetreuung'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Wir sollten je eine Referentin der Industrie- und Handelskammer sowie der Studienberatung einladen, damit beide Wege abgedeckt sind.' },
              { speaker: 'Kandidat B', line: 'Hervorragende Idee! Nach den Kurzvorträgen könnten wir zwei Stationen für einen schnellen Lebenslauf-Check anbieten.' },
              { speaker: 'Kandidat A', line: 'Und alle Teilnehmer erhalten am Ende eine Checkliste mit wichtigen Fristen und Ansprechpartnern.' },
            ],
            examinerTip: 'Nutzen Sie klare Moderations- und Strukturierungssignale.',
          },
        },
        listening: {
          title: 'Bildungsmagazin: Mehrsprachigkeit im Kindesalter',
          context: 'Sie hören einen kurzen Auszug aus einem Fachgespräch mit einer Sprachwissenschaftlerin.',
          durationHint: 'ca. 1:15 Min. · Deutsch (de-DE)',
          transcript:
            'Lange Zeit hielt sich das Vorurteil, dass Kinder überfordert seien, wenn sie gleichzeitig mit zwei oder drei Sprachen aufwachsen. Die moderne Sprachforschung widerlegt diese Annahme eindeutig. Mehrsprachige Kinder entwickeln oft schon früh eine hohe geistige Flexibilität und lernen später weitere Fremdsprachen spürbar leichter. Entscheidend für den Erfolg ist jedoch eine liebevolle und konsequente Sprachumgebung: Eltern sollten mit ihren Kindern in der Sprache sprechen, die sie selbst am besten und sichersten beherrschen. Eine starke Erstsprache bildet nämlich das stabilste Fundament für das Erlernen der deutschen Sprache in Kita und Schule.',
          questions: [
            {
              id: 'bil-b2-h1',
              prompt: 'Was rät die Sprachwissenschaftlerin mehrsprachigen Eltern?',
              options: [
                'Zu Hause ausschließlich gebrochenes Deutsch zu sprechen.',
                'Mit ihren Kindern die Sprache zu sprechen, die sie selbst am sichersten beherrschen.',
                'Fremdsprachen erst ab dem zwölften Lebensjahr einzuführen.',
              ],
              correctIndex: 1,
              explanation:
                'Sie empfiehlt ausdrücklich, dass Eltern die Sprache sprechen, die sie selbst am besten beherrschen, da eine starke Erstsprache das Fundament für Deutsch bildet.',
            },
            {
              id: 'bil-b2-h2',
              prompt: 'Welchen Vorteil mehrsprachiger Kinder nennt der Beitrag?',
              options: [
                'Sie brauchen keinen Schulunterricht.',
                'Sie entwickeln hohe geistige Flexibilität und lernen später weitere Sprachen leichter.',
                'Sie machen niemals Grammatikfehler.',
              ],
              correctIndex: 1,
              explanation:
                'Im Hörtext steht wörtlich: „eine hohe geistige Flexibilität und lernen später weitere Fremdsprachen spürbar leichter.“',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // 7. REISEN, VERKEHR, MOBILITÄT & TOURISMUS
  // =========================================================================
  {
    id: 'reisen',
    order: 7,
    titleDe: 'Reisen, Verkehr, Mobilität & Tourismus',
    shortTitle: 'Reisen & Mobilität',
    subtitleDe: 'Öffentlicher Nahverkehr, Deutschlandticket, Urlaubsbeschwerde & nachhaltiger Tourismus',
    keyVocab: [
      'der öffentliche Nahverkehr (ÖPNV)',
      'die Verspätung',
      'der Massentourismus',
      'die Pauschalreise',
      'autofreie Innenstädte',
      'das Deutschlandticket',
      'die Unterkunft',
      'umweltfreundlich reisen',
    ],
    providerFocusNote: {
      telc: 'Klassiker für telc B1/B2 Beschwerdebrief (Hotel/Reise entsprach nicht der Beschreibung) und Durchsagen am Bahnhof.',
      goethe: 'Sehr häufig im Modul Sprechen (Autofreie Innenstadt, Urlaub in der Heimat vs. Ausland) und Hören.',
      oesd: 'Häufige Texte zu Bahnreisen, nachhaltigem Tourismus in Österreich/Deutschland und Reiseplanung.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Mit dem Nachtzug durch Europa: Das Comeback des entspannten Reisens',
        readingSourceLabel: 'Prüfungstext B1 · Reisen & Verkehr',
        readingPassage:
          'Lange galten Nachtzüge als altmodisch, doch seit einigen Jahren erleben sie in ganz Europa eine bemerkenswerte Rückkehr. Immer mehr Reisende entscheiden sich bewusst gegen kurze Flüge und steigen abends in Wien, München oder Berlin in den Schlaf- oder Liegewagen. Am nächsten Morgen wachen sie ausgeruht mitten im Zentrum von Paris, Venedig oder Amsterdam auf – ohne lange Sicherheitskontrollen am Flughafen und ohne teure Transfers aus den Vororten. Ein weiterer Pluspunkt ist die deutlich bessere Klimabilanz im Vergleich zum Flugzeug. Allerdings sind die beliebten Schlafwagenabteile in der Ferienzeit oft schon Monate im Voraus ausgebucht, und die Tickets kosten manchmal mehr als ein günstiger Billigflug. Dennoch planen mehrere europäische Bahngesellschaften, in den kommenden Jahren Dutzende neue Nachtzüge anzuschaffen.',
        readingQuestions: [
          {
            id: 'rei-b1-r1',
            prompt: 'Welcher praktische Vorteil von Nachtzügen wird im Text genannt?',
            options: [
              'Man kommt morgens direkt im Stadtzentrum an und spart Flughafentransfers.',
              'Nachtzüge sind immer billiger als jedes Flugticket.',
              'Man muss Tickets erst fünf Minuten vor Abfahrt kaufen.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text steht: „wachen sie ausgeruht mitten im Zentrum … auf – ohne lange Sicherheitskontrollen und ohne teure Transfers.“',
          },
          {
            id: 'rei-b1-r2',
            prompt: 'Welcher Nachteil besteht vor allem in der Ferienzeit?',
            options: [
              'Die Züge fahren im Sommer nicht.',
              'Schlafwagenabteile sind oft früh ausgebucht und manchmal teurer als Billigflüge.',
              'Man darf nur ein kleines Handgepäckstück mitnehmen.',
            ],
            correctIndex: 1,
            explanation:
              'Der Text nennt wörtlich frühes Ausgebuchtsein und teilweise höhere Preise im Vergleich zu Billigflügen.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den Reisebericht grammatikalisch korrekt (B1).',
        sprachbausteine: [
          {
            id: 'rei-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Letzten Sommer sind wir mit dem Zug ',
            sentenceAfter: ' die Schweiz gefahren.',
            options: ['in', 'nach', 'zu'],
            correctIndex: 0,
            explanation:
              'Länder mit Artikel („die Schweiz“, „die Türkei“) stehen bei Richtungsangaben mit „in + Akkusativ“: „in die Schweiz“.',
          },
          {
            id: 'rei-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Wegen ',
            sentenceAfter: ' starken Gewitters hatte unser Zug eine Stunde Verspätung.',
            options: ['des', 'dem', 'den'],
            correctIndex: 0,
            explanation: '„wegen“ steht in der Standardsprache mit Genitiv: „wegen des starken Gewitters“.',
          },
          {
            id: 'rei-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Trotzdem hat uns der Urlaub wunderbar ',
            sentenceAfter: '.',
            options: ['gefallen', 'gefällt', 'gefallt'],
            correctIndex: 0,
            explanation: 'Perfekt von „gefallen“: „hat … gefallen“.',
          },
        ],
        writing: {
          taskType: 'Formelle Beschwerde an ein Reisebüro / Hotel (B1)',
          title: 'Beschwerde über ein gebuchtes Hotelzimmer',
          situation:
            'Sie haben ein Wochenende in einem Hotel gebucht, aber das Zimmer war laut, das WLAN funktionierte nicht und das Frühstücksbuffet war bereits um 8:30 Uhr fast leer. Schreiben Sie an die Hotelleitung.',
          points: [
            'Nennen Sie Ihren Aufenthaltszeitraum und den Grund Ihres Schreibens',
            'Beschreiben Sie die drei Probleme konkret',
            'Erklären Sie, wie das Personal vor Ort reagiert hat',
            'Bitten Sie um eine faire Entschuldigung oder teilweise Erstattung',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Anrede & Buchungsdaten', detail: 'Sehr geehrte Damen und Herren, Aufenthalt vom … bis …' },
            { step: '2. Mängel', detail: 'Straßenlärm, kein WLAN, leeres Frühstücksbuffet.' },
            { step: '3. Reaktion vor Ort', detail: 'Rezeption konnte leider kein ruhigeres Zimmer anbieten.' },
            { step: '4. Erwartung & Gruß', detail: 'Bitte um Stellungnahme und Preisnachlass + Mit freundlichen Grüßen.' },
          ],
          redemittel: [
            'Sehr geehrte Damen und Herren',
            'vom … bis … war ich Gast in Ihrem Hotel',
            'Leider war ich mit dem Aufenthalt nicht zufrieden',
            'Außerdem funktionierte … nicht',
            'Deshalb bitte ich Sie um',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['hotel', 'zimmer', 'wlan', 'frühstück', 'erstattung'],
          modelSolution:
            'Sehr geehrte Damen und Herren,\n\nvom 12. bis 14. Mai war ich Gast in Ihrem Hotel und hatte ein ruhiges Doppelzimmer mit WLAN und Frühstück gebucht. Leider war ich mit meinem Aufenthalt überhaupt nicht zufrieden.\n\nMein Zimmer lag direkt an einer lauten Baustelle, sodass ich kaum schlafen konnte. Außerdem funktionierte das versprochene WLAN das gesamte Wochenende nicht, und beim Frühstück um 8:30 Uhr gab es weder Brötchen noch Kaffee. Als ich an der Rezeption nachfragte, teilte man mir leider mit, dass kein anderes Zimmer frei sei.\n\nDa der Service nicht Ihrer Beschreibung entsprach, bitte ich Sie um eine Stellungnahme und eine teilweise Erstattung des Übernachtungspreises.\n\nMit freundlichen Grüßen\nOmar Khelifi',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Braucht man in der Stadt noch ein eigenes Auto?',
            prompt: 'Sprechen Sie über Mobilität in Städten, Bus/Bahn/Fahrrad vs. Auto, Ihre Erfahrungen und Ihre Meinung.',
            structure: ['Einleitung', 'Wie sind Sie unterwegs?', 'Vor- und Nachteile des eigenen Autos', 'Fazit'],
            samplePresentation:
              'Heute spreche ich darüber, ob man in der Stadt ein eigenes Auto braucht. Ich selbst fahre täglich mit dem Deutschlandticket zur Arbeit und spare dadurch viel Geld für Benzin, Versicherung und Parkgebühren. Ein Auto ist natürlich bequem, wenn man schwere Einkäufe transportiert oder kleine Kinder hat. Andererseits steht man in Großstädten oft im Stau und belastet die Luft. Meiner Meinung nach reichen in der Stadt Bus, Bahn und Carsharing meistens völlig aus.',
            examinerTip: 'Nennen Sie konkrete Kostenfaktoren (Benzin, Parkplatz, Versicherung).',
          },
          teil2: {
            title: 'Diskussion B1: Urlaub am Strand oder Städtereise?',
            statement: '„Im Urlaub möchte man sich vor allem ausruhen, nicht den ganzen Tag Museen besichtigen.“',
            proArguments: ['Nach einem anstrengenden Arbeitsjahr braucht man Erholung.', 'Am Meer kann man Stress wirklich abbauen.'],
            contraArguments: ['Städtereisen bieten spannende Kultur, Geschichte und neues Essen.', 'Aktiver Urlaub bleibt länger in Erinnerung.'],
            redemittel: ['Mir persönlich gefällt … besser, weil …', 'Man könnte ja beides verbinden …'],
            examinerTip: 'Halten Sie das Gespräch lebhaft mit kurzen Reaktionen.',
          },
          teil3: {
            title: 'Gemeinsam planen: Tagesausflug der Kursgruppe',
            scenario: 'Ihre Deutschklasse möchte am Samstag einen gemeinsamen Ausflug machen. Planen Sie Ziel, Anreise und Programm.',
            planningPoints: ['Ausflugsziel', 'Verkehrsmittel & Tickets', 'Essen/Picknick', 'Rückkehrzeit'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Wohin sollen wir am Samstag fahren? Ich schlage einen Ausflug an den See oder in die historische Altstadt von Heidelberg vor.' },
              { speaker: 'Kandidat B', line: 'Heidelberg klingt toll! Mit dem Regionalzug dauert es nur eine Stunde, und fast alle haben das Deutschlandticket.' },
              { speaker: 'Kandidat A', line: 'Prima! Wir fahren um 9 Uhr los, besichtigen das Schloss, machen mittags ein Picknick am Fluss und fahren gegen 18 Uhr zurück.' },
            ],
            examinerTip: 'Achten Sie auf realistische Zeitplanung und Kosten.',
          },
        },
        listening: {
          title: 'Bahnhofsdurchsage: Zugverspätung und Gleisänderung',
          context: 'Sie hören eine wichtige Durchsage am Hauptbahnhof.',
          durationHint: 'ca. 0:55 Min. · Deutsch (de-DE)',
          transcript:
            'Achtung am Gleis 7! Der Intercity-Express ICE 624 nach Köln Hauptbahnhof, planmäßige Abfahrt 14 Uhr 18, hat heute voraussichtlich 25 Minuten Verspätung. Grund dafür ist eine technische Störung an einem vorausfahrenden Zug. Bitte beachten Sie außerdem eine Gleisänderung: Der Zug fährt heute nicht von Gleis 7, sondern von Gleis 11 ab. Reisende mit Anschluss in Frankfurt wenden sich bitte im Zug an das Zugpersonal. Wir bitten um Entschuldigung für die Unannehmlichkeiten.',
          questions: [
            {
              id: 'rei-b1-h1',
              prompt: 'Von welchem Gleis fährt der ICE 624 heute ab?',
              options: ['Von Gleis 7', 'Von Gleis 11', 'Von Gleis 14'],
              correctIndex: 1,
              explanation: 'In der Durchsage heißt es: „fährt heute nicht von Gleis 7, sondern von Gleis 11 ab.“',
            },
            {
              id: 'rei-b1-h2',
              prompt: 'Warum hat der Zug Verspätung?',
              options: [
                'Wegen schlechten Wetters.',
                'Wegen einer technischen Störung an einem vorausfahrenden Zug.',
                'Wegen Bauarbeiten im Bahnhof.',
              ],
              correctIndex: 1,
              explanation: 'Der Grund wird wörtlich genannt: „eine technische Störung an einem vorausfahrenden Zug.“',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Übertourismus in Europa: Wenn Beliebtheit Städte an ihre Grenzen bringt',
        readingSourceLabel: 'Prüfungstext B2 · Tourismus & Stadtentwicklung',
        readingPassage:
          'Historische Städte wie Venedig, Barcelona oder Dubrovnik ziehen Jahr für Jahr Millionen Besucher aus aller Welt an. Zwar sichert der Tourismus unzählige Arbeitsplätze in Hotellerie, Gastronomie und Einzelhandel, doch die Schattenseiten des sogenannten Overtourism sind unübersehbar geworden. Überfüllte Gassen, explodierende Mieten infolge von Ferienapartments und die Verdrängung traditioneller Handwerksbetriebe durch Souvenirläden verändern ganze Stadtviertel tiefgreifend. Um die Lebensqualität der Einheimischen zu schützen, testen immer mehr Kommunen neue Steuerungsmaßnahmen: Venedig erhebt an Spitzentagen eine Eintrittsgebühr für Tagesgäste, während andere Städte die Zahl großer Kreuzfahrtschiffe drastisch begrenzen. Tourismusforscher betonen indes, dass Gebühren allein kaum abschrecken, wenn sie zu niedrig angesetzt sind. Nachhaltiger sei es, Besucherströme zeitlich über die Nebensaison zu verteilen und weniger bekannte Regionen gezielt zu fördern.',
        readingQuestions: [
          {
            id: 'rei-b2-r1',
            prompt: 'Welche Folgen des Übertourismus für die lokale Bevölkerung beschreibt der Text?',
            options: [
              'Sinkende Preise in Restaurants und leere Straßen.',
              'Steigende Mieten, überfüllte Viertel und das Verschwinden traditioneller Läden.',
              'Weniger Arbeitsplätze in der Gastronomie.',
            ],
            correctIndex: 1,
            explanation:
              'Genannt werden überfüllte Gassen, explodierende Mieten und die Verdrängung traditioneller Handwerksbetriebe durch Souvenirläden.',
          },
          {
            id: 'rei-b2-r2',
            prompt: 'Wie beurteilen Tourismusforscher Eintrittsgebühren für Tagesgäste?',
            options: [
              'Niedrige Gebühren allein schrecken kaum ab; wichtiger ist eine bessere zeitliche und regionale Verteilung.',
              'Sie lösen das Problem innerhalb eines Monats vollständig.',
              'Sie sind in Europa rechtlich verboten.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text heißt es, Gebühren allein schrecken kaum ab, wenn sie zu niedrig sind; nachhaltiger sei die Verteilung auf Nebensaison und weniger bekannte Regionen.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den B2-Text zur urbanen Verkehrswende.',
        sprachbausteine: [
          {
            id: 'rei-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Immer mehr europäische Großstädte setzen Maßnahmen um, ',
            sentenceAfter: ' den Autoverkehr in den Zentren spürbar zu beruhigen.',
            options: ['um', 'damit', 'indem'],
            correctIndex: 0,
            explanation:
              'Bei gleichem Subjekt folgt ein Finalsatz mit „um … zu + Infinitiv“.',
          },
          {
            id: 'rei-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Ungeachtet ',
            sentenceAfter: ' Kritik vieler Einzelhändler stieg die Besucherzahl in der neuen Fußgängerzone deutlich an.',
            options: ['der anfänglichen', 'die anfängliche', 'den anfänglichen'],
            correctIndex: 0,
            explanation: '„ungeachtet“ regiert den Genitiv: „ungeachtet der anfänglichen Kritik“.',
          },
          {
            id: 'rei-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Vorausgesetzt, ',
            sentenceAfter: ' der Nahverkehr zuverlässig ausgebaut wird, steigen viele Pendler gern um.',
            options: ['dass', 'ob', 'weil'],
            correctIndex: 0,
            explanation: 'Die Konditionalkonjunktion lautet „vorausgesetzt, dass …“.',
          },
        ],
        writing: {
          taskType: 'Formelle Beschwerde (telc B2 Originalstil)',
          title: 'Beschwerde über mangelhafte Pauschalreise bei einem Reiseveranstalter',
          situation:
            'Sie haben eine einwöchige geführte Kulturreise gebucht. Statt des versprochenen 4-Sterne-Hotels im Zentrum wurden Sie weit außerhalb untergebracht, zwei geplante Stadtführungen fielen ersatzlos aus und die deutschsprachige Reiseleitung war kaum anwesend. Schreiben Sie eine formelle Beschwerde.',
          points: [
            'Legen Sie die Abweichungen vom gebuchten Reisevertrag sachlich dar',
            'Erklären Sie, dass Sie den Mangel bereits vor Ort gemeldet haben',
            'Fordern Sie eine angemessene Reisepreisminderung (mit konkreter Prozentangabe)',
            'Setzen Sie eine Frist für die Regulierung',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Betreff & Buchungsnummer', detail: 'Reklamation zur Pauschalreise (Buchungs-Nr. …) + Anrede.' },
            { step: '2. Vertragsabweichungen', detail: 'Lage des Hotels, ausgefallene Führungen, fehlende Reiseleitung.' },
            { step: '3. Mängelanzeige vor Ort', detail: 'Dokumentierte Reklamation beim örtlichen Vertreter ohne Abhilfe.' },
            { step: '4. Forderung & Frist', detail: '25 % Reisepreisminderung + 14-Tage-Frist.' },
          ],
          redemittel: [
            'Sehr geehrte Damen und Herren',
            'hiermit reklamiere ich die erheblichen Mängel',
            'Abweichend von der Buchungsbestätigung',
            'Obwohl ich diese Missstände umgehend vor Ort gemeldet habe',
            'Ich mache daher eine Reisepreisminderung in Höhe von',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['pauschalreise', 'hotel', 'führungen', 'reisepreisminderung', 'frist'],
          modelSolution:
            'Betreff: Beschwerde und Reisepreisminderung – Kulturreise (Buchungsnummer KR-7842)\n\nSehr geehrte Damen und Herren,\n\nhiermit reklamiere ich die erheblichen Mängel meiner oben genannten Pauschalreise vom 5. bis 12. Juni.\n\nAbweichend von Ihrer schriftlichen Buchungsbestätigung befand sich das Hotel nicht im historischen Zentrum, sondern acht Kilometer außerhalb ohne direkte Busverbindung. Dadurch entstanden tägliche Mehrkosten für Taxifahrten. Darüber hinaus fielen zwei ausdrücklich beworbene Stadtführungen ersatzlos aus, und die zugesagte deutschsprachige Reiseleitung war ab dem dritten Tag nicht mehr erreichbar. Obwohl ich diese Missstände umgehend telefonisch bei Ihrer Servicehotline gemeldet habe, erfolgte keinerlei Abhilfe.\n\nAufgrund dieser deutlichen Leistungsabweichungen mache ich eine Reisepreisminderung in Höhe von 25 Prozent des Gesamtpreises geltend und bitte um Überweisung des Betrags bis spätestens zum 30. dieses Monats.\n\nMit freundlichen Grüßen\nLeila Bouzid',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Autofreie Innenstädte – Lebensqualität oder Belastung?',
            prompt: 'Präsentieren Sie das Konzept autofreier Zentren, wägen Sie Interessen von Anwohnern, Pendlern und Handel ab und beziehen Sie Stellung.',
            structure: ['Einleitung', 'Vorteile (Luftqualität, Sicherheit, Aufenthaltsqualität)', 'Bedenken (Lieferverkehr, Pendler, mobilitätseingeschränkte Menschen)', 'Ausgewogenes Fazit'],
            samplePresentation:
              'Zahlreiche Großstädte diskutieren derzeit über weitgehend autofreie Innenstädte. Weniger Lärm, sauberere Luft und mehr Platz für Außengastronomie sowie Radwege steigern die Lebensqualität enorm. Dennoch müssen berechtigte Sorgen ernst genommen werden: Handwerker, Lieferdienste und Menschen mit Gehbehinderung bleiben auf Ausnahmeregelungen angewiesen. Entscheidend für den Erfolg sind günstige Park-and-Ride-Plätze am Stadtrand und ein dichter Takt bei Bussen und Bahnen.',
            examinerTip: 'Berücksichtigen Sie verschiedene Interessengruppen (Handel, Familien, Senioren).',
          },
          teil2: {
            title: 'Diskussion B2: Sollte der öffentliche Nahverkehr kostenlos sein?',
            statement: '„Ein kostenloser ÖPNV ist der beste Weg zur Verkehrswende.“',
            proArguments: ['Entlastet Familien und Geringverdiener spürbar.', 'Senkt die Hemmschwelle, das Auto stehen zu lassen.'],
            contraArguments: ['Die Finanzierung über Steuern ist enorm teuer und fehlt womöglich für neue Strecken.', 'Qualität, Pünktlichkeit und dichtes Netz sind wichtiger als ein Nulltarif.'],
            redemittel: ['Ein günstiges Flatrate-Ticket erscheint mir realistischer als …', 'Finanzierung und Qualität dürfen nicht gegeneinander ausgespielt werden …'],
            examinerTip: 'Vergleichen Sie den Nulltarif mit dem bestehenden Deutschlandticket-Modell.',
          },
          teil3: {
            title: 'Planung B2: Mobilitätskonzept für Pendler eines mittelständischen Betriebs',
            scenario: 'Der Firmenparkplatz ist täglich überfüllt. Entwickeln Sie gemeinsam Anreize, damit Mitarbeitende umsteigen.',
            planningPoints: ['Jobticket-Zuschuss', 'Sichere Fahrradstellplätze & E-Bike-Leasing', 'Fahrgemeinschafts-App', 'Homeoffice-Tage'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Am wirksamsten wäre ein steuerfreier Zuschuss zum Deutschlandticket kombiniert mit überdachten Fahrradständern.' },
              { speaker: 'Kandidat B', line: 'Für Kolleginnen aus dem ländlichen Umland ohne Bahnanschluss könnten wir zusätzlich eine interne Fahrgemeinschafts-Plattform einrichten und reservierte Parkplätze für volle Autos anbieten.' },
              { speaker: 'Kandidat A', line: 'Geniale Idee – so werden alle Mitarbeiter fair einbezogen.' },
            ],
            examinerTip: 'Denken Sie auch an Pendler außerhalb der Großstadt.',
          },
        },
        listening: {
          title: 'Verkehrsreportage: Carsharing in deutschen Städten',
          context: 'Sie hören einen kurzen Radiobeitrag über geteilte Autos in Ballungsräumen.',
          durationHint: 'ca. 1:10 Min. · Deutsch (de-DE)',
          transcript:
            'Ein privater Pkw steht statistisch gesehen rund 23 Stunden am Tag ungenutzt am Straßenrand. Carsharing-Anbieter setzen genau hier an: Nach einmaliger Registrierung lassen sich Fahrzeuge per App minuten- oder tageweise buchen. Verkehrsstudien zeigen, dass ein einziges stationsbasiertes Carsharing-Auto je nach Stadtteil bis zu zwanzig private Fahrzeuge ersetzen kann. Dadurch werden knappe Parkflächen frei, die wieder für Bäume oder sichere Radwege genutzt werden können. Für Berufspendler mit täglichen langen Strecken bleibt das eigene Auto jedoch meist wirtschaftlicher.',
          questions: [
            {
              id: 'rei-b2-h1',
              prompt: 'Wie viele private Autos kann ein stationsbasiertes Carsharing-Auto laut Studien ersetzen?',
              options: ['Bis zu fünf.', 'Bis zu zwanzig.', 'Über hundert.'],
              correctIndex: 1,
              explanation: 'Im Beitrag heißt es wörtlich: „bis zu zwanzig private Fahrzeuge ersetzen kann.“',
            },
            {
              id: 'rei-b2-h2',
              prompt: 'Für wen lohnt sich Carsharing laut Bericht weniger?',
              options: [
                'Für Stadtbewohner, die selten ein Auto brauchen.',
                'Für Pendler mit täglichen langen Fahrtstrecken.',
                'Für Studierende.',
              ],
              correctIndex: 1,
              explanation: 'Am Ende wird gesagt: „Für Berufspendler mit täglichen langen Strecken bleibt das eigene Auto jedoch meist wirtschaftlicher.“',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // 8. KONSUM, EINKAUFEN, WERBUNG, GELD & REKLAMATION
  // =========================================================================
  {
    id: 'konsum',
    order: 8,
    titleDe: 'Konsum, Einkaufen, Werbung, Geld & Reklamation',
    shortTitle: 'Konsum & Geld',
    subtitleDe: 'Online-Shopping, Verbraucherrechte, Reklamation, Bargeld vs. Karte & Werbung',
    keyVocab: [
      'das Widerrufsrecht',
      'die Reklamation',
      'die Gewährleistung',
      'der Einzelhandel',
      'bargeldlos bezahlen',
      'die Kaufentscheidung',
      'die Retoure',
      'der Verbraucherschutz',
    ],
    providerFocusNote: {
      telc: 'Dauerbrenner bei telc B1/B2 Schreiben (Reklamation defekter Ware / falsche Rechnung) und Sprachbausteinen.',
      goethe: 'Häufige Diskussionsthemen: Online-Shopping vs. Innenstadt, Influencer-Werbung und Abschaffung von Bargeld.',
      oesd: 'Sehr relevant für praxisnahe Beschwerden, Bank-/Verbraucherthemen und kritische Werbetexte.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Online-Bestellung defekt? Diese Rechte haben Verbraucher in Deutschland',
        readingSourceLabel: 'Prüfungstext B1 · Verbraucherschutz',
        readingPassage:
          'Immer mehr Menschen kaufen Kleidung, Bücher oder Elektronik bequem im Internet. Doch was tun, wenn das bestellte Produkt nicht passt oder beschädigt ankommt? In Deutschland und der gesamten Europäischen Union schützt das gesetzliche Widerrufsrecht die Käufer: Bei fast allen Online-Bestellungen darf man die Ware innerhalb von vierzehn Tagen ohne Angabe von Gründen zurücksenden und erhält sein Geld zurück. Ausnahmen gelten jedoch für schnell verderbliche Lebensmittel oder individuell angefertigte Produkte. Ist ein Gerät wie ein Laptop oder eine Kaffeemaschine technisch defekt, greift zusätzlich die zweijährige gesetzliche Gewährleistung. In diesem Fall muss der Händler das Produkt kostenlos reparieren oder gegen ein neues austauschen. Verbraucherschützer raten, Bestellbestätigungen und Rechnungen immer sorgfältig aufzubewahren.',
        readingQuestions: [
          {
            id: 'kon-b1-r1',
            prompt: 'Wie lange gilt das gesetzliche Widerrufsrecht bei regulären Online-Käufen?',
            options: ['Sieben Tage.', 'Vierzehn Tage.', 'Zwei Jahre.'],
            correctIndex: 1,
            explanation:
              'Im Text steht: „innerhalb von vierzehn Tagen ohne Angabe von Gründen zurücksenden“ (zwei Jahre gelten für die Gewährleistung bei Defekten).',
          },
          {
            id: 'kon-b1-r2',
            prompt: 'Für welche Produkte gilt das normale Widerrufsrecht NICHT?',
            options: [
              'Für Schuhe und Jacken.',
              'Für Bücher und Elektrogeräte.',
              'Für verderbliche Lebensmittel und individuell angefertigte Artikel.',
            ],
            correctIndex: 2,
            explanation:
              '„Ausnahmen gelten jedoch für schnell verderbliche Lebensmittel oder individuell angefertigte Produkte.“',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie die Reklamations-E-Mail an einen Online-Shop (B1).',
        sprachbausteine: [
          {
            id: 'kon-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Am 5. Mai habe ich bei Ihnen eine Kaffeemaschine bestellt, ',
            sentenceAfter: ' gestern geliefert wurde.',
            options: ['die', 'der', 'das'],
            correctIndex: 0,
            explanation: 'Relativpronomen Nominativ feminin („die Kaffeemaschine“): „die“.',
          },
          {
            id: 'kon-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Leider habe ich beim Auspacken festgestellt, ',
            sentenceAfter: ' der Wassertank einen Riss hat.',
            options: ['dass', 'ob', 'weil'],
            correctIndex: 0,
            explanation: 'Nach „feststellen“ folgt ein Inhaltssatz mit „dass“.',
          },
          {
            id: 'kon-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Bitte schicken Sie mir ein kostenloses Rücksendeetikett, ',
            sentenceAfter: ' ich das Gerät umtauschen kann.',
            options: ['damit', 'um', 'weil'],
            correctIndex: 0,
            explanation:
              'Unterschiedliche Subjekte („Sie“ vs. „ich“) in einem Finalsatz verlangen „damit“.',
          },
        ],
        writing: {
          taskType: 'Reklamation an einen Online-Shop (telc / Goethe B1)',
          title: 'Reklamation: Falsches und beschädigtes Paket erhalten',
          situation:
            'Sie haben online einen Rucksack für Ihren Deutschkurs bestellt. Geliefert wurde jedoch die falsche Farbe und der Reißverschluss ist kaputt. Schreiben Sie an den Kundenservice.',
          points: [
            'Nennen Sie Bestellnummer und Lieferdatum',
            'Beschreiben Sie genau, was falsch bzw. defekt ist',
            'Teilen Sie mit, ob Sie Umtausch oder Geld zurück möchten',
            'Fragen Sie nach dem Ablauf der kostenlosen Rücksendung',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Anrede & Bestellnummer', detail: 'Sehr geehrte Damen und Herren, Bestellung Nr. 90412.' },
            { step: '2. Problembeschreibung', detail: 'Statt Schwarz wurde Rot geliefert + defekter Reißverschluss.' },
            { step: '3. Wunsch', detail: 'Kostenloser Umtausch gegen den bestellten schwarzen Rucksack.' },
            { step: '4. Rücksendung & Gruß', detail: 'Bitte um Retourenschein + Mit freundlichen Grüßen.' },
          ],
          redemittel: [
            'Sehr geehrte Damen und Herren',
            'am … habe ich bei Ihnen … bestellt',
            'Leider musste ich feststellen, dass',
            'Ich möchte den Artikel gern umtauschen',
            'Bitte senden Sie mir ein Rücksendeetikett',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['bestellnummer', 'defekt', 'umtauschen', 'rücksendung', 'kundenservice'],
          modelSolution:
            'Sehr geehrte Damen und Herren,\n\nam 3. April habe ich in Ihrem Online-Shop unter der Bestellnummer 90412 einen schwarzen Rucksack bestellt. Gestern ist das Paket angekommen, aber leider musste ich zwei Fehler feststellen.\n\nErstens haben Sie mir statt der bestellten schwarzen Farbe einen roten Rucksack geschickt. Zweitens ist der Hauptreißverschluss bereits defekt und lässt sich nicht schließen. Da ich den Rucksack dringend für meinen Unterricht brauche, möchte ich den Artikel gern kostenlos gegen den richtigen schwarzen Rucksack umtauschen.\n\nBitte senden Sie mir per E-Mail ein kostenloses Rücksendeetikett zu und teilen Sie mir mit, wie die Rücksendung abläuft. Vielen Dank im Voraus für Ihre schnelle Hilfe.\n\nMit freundlichen Grüßen\nHicham Tazi',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Online einkaufen oder im Geschäft vor Ort?',
            prompt: 'Vergleichen Sie Online-Shopping mit dem Einkauf im Laden, nennen Sie Vor- und Nachteile und Ihre Gewohnheiten.',
            structure: ['Einleitung', 'Eigene Kaufgewohnheiten', 'Vorteile/Nachteile Online vs. Geschäft', 'Fazit'],
            samplePresentation:
              'Ich möchte heute über das Einkaufen im Internet und im Geschäft sprechen. Bücher und Elektronik bestelle ich häufig online, weil man Preise leicht vergleichen kann und rund um die Uhr Zugriff hat. Kleidung und Schuhe kaufe ich jedoch lieber im Laden, da ich sie sofort anprobieren kann und keine Pakete zurückschicken muss. Außerdem möchte ich die kleinen Geschäfte in unserer Innenstadt unterstützen.',
            examinerTip: 'Geben Sie konkrete Produktbeispiele für beide Einkaufswege.',
          },
          teil2: {
            title: 'Diskussion B1: Bargeld oder Kartenzahlung – was ist besser?',
            statement: '„Mit Karte oder Smartphone zu bezahlen ist viel praktischer als mit Bargeld.“',
            proArguments: ['Schneller an der Kasse und kein schweres Kleingeld.', 'Man hat den Überblick auf dem Kontoauszug.'],
            contraArguments: ['Mit Bargeld gibt man oft bewusster Geld aus.', 'Bargeld schützt die Privatsphäre und funktioniert auch bei Stromausfall.'],
            redemittel: ['Einerseits ist Kartenzahlung bequem, andererseits …', 'Ich habe die Erfahrung gemacht, dass …'],
            examinerTip: 'Nennen Sie den typischen Unterschied zwischen Alltag in Deutschland (viel Bargeld) und anderen Ländern.',
          },
          teil3: {
            title: 'Gemeinsam planen: Flohmarktstand am Wochenende',
            scenario: 'Sie und Ihr Partner möchten gebrauchte Kleidung, Bücher und Haushaltsgeräte auf einem Flohmarkt verkaufen.',
            planningPoints: ['Standplatz reservieren', 'Preise festlegen', 'Tisch, Wechselgeld & Taschen', 'Treffpunkt am Morgen'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Am Sonntag ist großer Flohmarkt im Park. Sollen wir einen Drei-Meter-Stand zusammen reservieren?' },
              { speaker: 'Kandidat B', line: 'Super Idee! Ich melde uns online an und bringe meinen Klapptisch mit.' },
              { speaker: 'Kandidat A', line: 'Dann besorge ich ausreichend Wechselgeld bei der Bank und schreibe kleine Preisschilder für unsere Bücher.' },
            ],
            examinerTip: 'Achten Sie auf klare Aufgabenteilung.',
          },
        },
        listening: {
          title: 'Verbraucherradio: Rabattfallen im Supermarkt erkennen',
          context: 'Sie hören einen kurzen Beitrag über Tricks bei Sonderangeboten.',
          durationHint: 'ca. 1:05 Min. · Deutsch (de-DE)',
          transcript:
            'Große rote Schilder mit „Sonderangebot“ oder „XXL-Packung“ locken Kunden im Supermarkt fast automatisch an. Doch Verbraucherschützer zeigen in Tests, dass größere Packungen nicht immer günstiger sind als normale Größen. Der sicherste Weg für einen echten Preisvergleich ist der Blick auf das Kleingedruckte am Regal: den sogenannten Grundpreis pro Kilogramm oder pro Liter. Zudem liegen teure Markenprodukte meist genau auf Augenhöhe, während günstige Eigenmarken in den untersten Regalen stehen. Wer mit einem festen Einkaufszettel und nicht hungrig einkauft, spart im Monat leicht fünfzig Euro und mehr.',
          questions: [
            {
              id: 'kon-b1-h1',
              prompt: 'Woran erkennt man im Supermarkt wirklich das günstigste Angebot?',
              options: [
                'An großen roten Rabattschildern.',
                'Am Grundpreis pro Kilogramm oder Liter am Preisschild.',
                'Daran, dass das Produkt auf Augenhöhe steht.',
              ],
              correctIndex: 1,
              explanation:
                'Im Hörtext wird ausdrücklich der Grundpreis pro Kilogramm oder Liter als sicherster Vergleich genannt.',
            },
            {
              id: 'kon-b1-h2',
              prompt: 'Wo stehen günstige Eigenmarken meistens im Regal?',
              options: ['Auf Augenhöhe.', 'Ganz unten im Regal.', 'Direkt an der Kasse.'],
              correctIndex: 1,
              explanation: '„während günstige Eigenmarken in den untersten Regalen stehen.“',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Retourenflut im Onlinehandel: Die versteckten Kosten des kostenlosen Rückversands',
        readingSourceLabel: 'Prüfungstext B2 · Wirtschaft & Konsum',
        readingPassage:
          'Deutschland gilt europaweit als Spitzenreiter bei Rücksendungen im Onlinehandel: Schätzungen zufolge wird nahezu jedes zweite bestellte Kleidungsstück wieder zurückgeschickt. Viele Kunden nutzen das heimische Wohnzimmer als Umkleidekabine und bestellen denselben Artikel routinemäßig in drei Größen oder Farben. Für die Umwelt hat diese Bequemlichkeit gravierende Folgen, da Millionen zusätzlicher Paketfahrten enorme CO2-Emissionen verursachen und Verpackungsmaterialien verbrauchen. Zudem ist die Aufbereitung zurückgesendeter Ware – prüfen, reinigen, neu verpacken – für Händler so personalintensiv, dass einzelne Anbieter bereits Gebühren für Retouren einführen. Während Verbraucherschützer befürchten, dass kostenpflichtige Rücksendungen das gesetzliche Widerrufsrecht faktisch einschränken könnten, argumentieren Wirtschaftsexperten, dass moderate Retourengebühren zu überlegteren Kaufentscheidungen führen und zugleich den lokalen Einzelhandel stärken.',
        readingQuestions: [
          {
            id: 'kon-b2-r1',
            prompt: 'Warum führen einige Onlinehändler inzwischen Gebühren für Rücksendungen ein?',
            options: [
              'Weil die Prüfung, Reinigung und Neuverpackung extrem arbeits- und kostenintensiv ist.',
              'Weil der Gesetzgeber kostenlose Retouren verboten hat.',
              'Weil Kunden kaum noch online bestellen.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text heißt es, die Aufbereitung (prüfen, reinigen, neu verpacken) sei für Händler sehr personalintensiv.',
          },
          {
            id: 'kon-b2-r2',
            prompt: 'Welches Argument führen Wirtschaftsexperten für moderate Retourengebühren an?',
            options: [
              'Kunden treffen bewusstere Kaufentscheidungen und der lokale Handel profitiert.',
              'Die Paketdienste müssen weniger Löhne zahlen.',
              'Die Preise für Kleidung steigen dadurch automatisch.',
            ],
            correctIndex: 0,
            explanation:
              'Sie argumentieren, dass Gebühren zu überlegteren Kaufentscheidungen führen und den lokalen Einzelhandel stärken.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den B2-Text zum Thema Influencer-Marketing.',
        sprachbausteine: [
          {
            id: 'kon-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Bezahlte Produktempfehlungen müssen in sozialen Medien eindeutig als Werbung ',
            sentenceAfter: ' werden.',
            options: ['gekennzeichnet', 'kennzeichnen', 'gekennzeichneten'],
            correctIndex: 0,
            explanation: 'Passiv mit Modalverb: „müssen … gekennzeichnet werden“.',
          },
          {
            id: 'kon-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Viele Jugendliche lassen sich von Influencern beeinflussen, ',
            sentenceAfter: ' die kommerziellen Interessen dahinter zu durchschauen.',
            options: ['ohne', 'statt', 'um'],
            correctIndex: 0,
            explanation: '„ohne … zu + Infinitiv“ drückt aus, dass etwas dabei nicht geschieht.',
          },
          {
            id: 'kon-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Wirtschaftsverbände weisen darauf hin, dass transparente Regeln das Vertrauen der Verbraucher ',
            sentenceAfter: '.',
            options: ['stärken', 'gestärkt', 'stärkend'],
            correctIndex: 0,
            explanation: 'Verb im Plural passend zum Subjekt „transparente Regeln“: „stärken“.',
          },
        ],
        writing: {
          taskType: 'Formelle Beschwerde / Rechnungswiderspruch (telc B2)',
          title: 'Widerspruch gegen eine unberechtigte Mahnung und doppelte Abbuchung',
          situation:
            'Ein Mobilfunkanbieter hat Ihnen diesen Monat zweimal die Grundgebühr abgebucht und trotzdem eine Mahnung mit Mahngebühren geschickt. Telefonisch wurden Sie dreimal vertröstet. Schreiben Sie eine formelle Beschwerde.',
          points: [
            'Schildern Sie den Sachverhalt mit Kundennummer und konkreten Daten',
            'Widersprechen Sie den Mahngebühren ausdrücklich',
            'Fordern Sie die umgehende Rückerstattung des zu viel abgebuchten Betrags',
            'Setzen Sie eine verbindliche Frist und kündigen Sie ggf. die Einschaltung der Verbraucherzentrale an',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Betreff & Kundennummer', detail: 'Widerspruch gegen Mahnung / Doppelabbuchung (Kunden-Nr. …).' },
            { step: '2. Sachverhalt', detail: 'Zwei Abbuchungen am 2. und 5. des Monats + ungerechtfertigte Mahnung.' },
            { step: '3. Bisheriger Kontakt', detail: 'Drei erfolglose Anrufe beim Kundenservice.' },
            { step: '4. Forderung & Frist', detail: 'Stornierung der Mahngebühr + Rücküberweisung binnen 10 Tagen.' },
          ],
          redemittel: [
            'Sehr geehrte Damen und Herren',
            'hiermit widerspreche ich ausdrücklich',
            'Wie aus meinen Kontoauszügen eindeutig hervorgeht',
            'Trotz mehrfacher telefonischer Rückfragen',
            'Ich fordere Sie daher auf, den zu viel eingezogenen Betrag',
            'Sollte bis zum … keine Klärung erfolgen',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['widerspruch', 'mahnung', 'abbuchung', 'rückerstattung', 'frist'],
          modelSolution:
            'Betreff: Widerspruch gegen Ihre Mahnung vom 14. Mai und Rückforderung einer Doppelabbuchung (Kundennummer 551092)\n\nSehr geehrte Damen und Herren,\n\nhiermit widerspreche ich ausdrücklich Ihrer Mahnung vom 14. Mai sowie den darin berechneten Mahngebühren in Höhe von 9,50 Euro.\n\nWie aus meinen Kontoauszügen eindeutig hervorgeht, wurde der monatliche Vertragsbetrag von 29,99 Euro in diesem Monat bereits zweimal – nämlich am 2. Mai und erneut am 5. Mai – von meinem Konto abgebucht. Es besteht somit keinerlei Zahlungsrückstand, sondern vielmehr ein Guthaben zu meinen Gunsten. Trotz dreier telefonischer Rückfragen bei Ihrer Hotline wurde der Fehler bislang weder korrigiert noch das Geld zurücküberwiesen.\n\nIch fordere Sie daher auf, die ungerechtfertigte Mahnung umgehend zu stornieren und den zu viel eingezogenen Betrag von 29,99 Euro innerhalb von zehn Tagen auf mein Konto zurückzuerstatten. Sollte bis zum 28. Mai keine schriftliche Klärung erfolgen, werde ich die Verbraucherzentrale einschalten.\n\nMit freundlichen Grüßen\nRania Choukri',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Beeinflussung durch Werbung und Influencer',
            prompt: 'Analysieren Sie moderne Werbeformen im Internet, deren Wirkung auf Konsumenten und wirksame Schutzmaßnahmen.',
            structure: ['Einleitung', 'Wie funktioniert personalisierte Werbung?', 'Chancen & Risiken (Impulskäufe, Verschuldung)', 'Fazit'],
            samplePresentation:
              'Während klassische Fernsehwerbung leicht erkennbar war, verschwimmt im Zeitalter sozialer Medien oft die Grenze zwischen persönlicher Empfehlung und bezahlter Anzeige. Personalisierte Algorithmen zeigen Nutzern genau im passenden Moment Angebote, was spontane Impulskäufe stark fördert. Besonders junge Menschen geraten durch Ratenkauf-Optionen („Buy now, pay later“) zunehmend in Schulden. Klare Werbekennzeichnungen und Finanzbildung in der Schule sind daher dringend erforderlich.',
            examinerTip: 'Verweisen Sie auf aktuelle Phänomene wie personalisierte Algorithmen oder Ratenkauf-Apps.',
          },
          teil2: {
            title: 'Diskussion B2: Sollte Bargeld schrittweise abgeschafft werden?',
            statement: '„Eine rein digitale Zahlungsgesellschaft ist moderner und sicherer.“',
            proArguments: ['Erschwert Steuerhinterziehung und Geldwäsche.', 'Spart Kosten für Druck, Transport und Lagerung von Scheinen.'],
            contraArguments: ['Vollständige Überwachung jeder einzelnen Kaufentscheidung droht.', 'Bei technischen Störungen oder Cyberangriffen bricht der Zahlungsverkehr zusammen.'],
            redemittel: ['Ein vollständiger Verzicht auf Bargeld birgt erhebliche Risiken …', 'Die Wahlfreiheit der Bürger sollte erhalten bleiben …'],
            examinerTip: 'Betonen Sie Datenschutz und Ausfallsicherheit.',
          },
          teil3: {
            title: 'Planung B2: Aktionstag „Reparieren statt Wegwerfen“ (Repair-Café)',
            scenario: 'Ihre Gemeinde möchte ein monatliches Repair-Café gründen, um Elektromüll zu reduzieren. Planen Sie den Start.',
            planningPoints: ['Ehrenamtliche Techniker finden', 'Raum & Werkzeug', 'Haftung und kleine Spendenkasse', 'Öffentlichkeitsarbeit'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Um erfahrene Helfer für Elektronik und Textilien zu gewinnen, könnten wir Rentner-Netzwerke und lokale Handwerksbetriebe ansprechen.' },
              { speaker: 'Kandidat B', line: 'Gute Strategie! Der Eintritt sollte kostenlos bleiben, aber eine Spendenkasse für Kaffee und Ersatzteile deckt die laufenden Kosten.' },
              { speaker: 'Kandidat A', line: 'Einverstanden – und wir klären vorher mit der Gemeinde eine kleine Haftpflichtversicherung ab.' },
            ],
            examinerTip: 'Organisatorische Weitsicht (Finanzierung, Versicherung) überzeugt auf B2-Niveau.',
          },
        },
        listening: {
          title: 'Wirtschaftsbeitrag: Das Recht auf Reparatur in der EU',
          context: 'Sie hören eine Nachrichtensendung über neue Verbraucherrechte bei Elektrogeräten.',
          durationHint: 'ca. 1:10 Min. · Deutsch (de-DE)',
          transcript:
            'Wenn die Waschmaschine oder das Smartphone nach wenigen Jahren streikt, ist eine Reparatur oft fast so teuer wie ein Neugerät. Mit dem neuen EU-weiten „Recht auf Reparatur“ soll sich das ändern. Hersteller werden verpflichtet, Ersatzteile für gängige Haushaltsgeräte bis zu zehn Jahre lang zu fairen Preisen vorzuhalten und Reparaturanleitungen zugänglich zu machen. Wer sein Gerät innerhalb der Gewährleistungsfrist reparieren statt austauschen lässt, erhält zudem ein zusätzliches Jahr Garantie. Umweltverbände begrüßen die Reform, fordern aber noch strengere Vorgaben gegen fest verklebte Akkus.',
          questions: [
            {
              id: 'kon-b2-h1',
              prompt: 'Welchen Anreiz erhalten Kunden, wenn sie ein Gerät reparieren statt umtauschen lassen?',
              options: [
                'Einen Einkaufsgutschein über 100 Euro.',
                'Ein zusätzliches Jahr Garantie.',
                'Kostenlosen Strom für ein Jahr.',
              ],
              correctIndex: 1,
              explanation:
                'Im Beitrag heißt es wörtlich: „erhält zudem ein zusätzliches Jahr Garantie.“',
            },
            {
              id: 'kon-b2-h2',
              prompt: 'Was fordern Umweltverbände darüber hinaus?',
              options: [
                'Strengere Regeln gegen fest verklebte Akkus.',
                'Ein Verbot von Waschmaschinen.',
                'Kürzere Garantiezeiten.',
              ],
              correctIndex: 0,
              explanation: 'Am Ende steht: „fordern aber noch strengere Vorgaben gegen fest verklebte Akkus.“',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // 9. GESELLSCHAFT, EHRENAMT, ZUSAMMENLEBEN & KULTUR
  // =========================================================================
  {
    id: 'gesellschaft',
    order: 9,
    titleDe: 'Gesellschaft, Ehrenamt, Zusammenleben & Kultur',
    shortTitle: 'Gesellschaft & Kultur',
    subtitleDe: 'Ehrenamt, Integration, Generationen, Vielfalt, Toleranz & Zusammenleben',
    keyVocab: [
      'das Ehrenamt',
      'das gesellschaftliche Engagement',
      'die Integration',
      'die Vielfalt',
      'der demografische Wandel',
      'die Chancengleichheit',
      'Vorurteile abbauen',
      'der Zusammenhalt',
    ],
    providerFocusNote: {
      telc: 'Sehr beliebt in B1/B2 für Diskussionen über Ehrenamt, Integration und Generationenkonflikte.',
      goethe: 'Stark vertreten in B2 Forumsbeiträgen (Soziales Pflichtjahr, Vereinsleben, Zusammenleben der Kulturen).',
      oesd: 'Wichtiges Thema in Österreich/DACH rund um Zivilgesellschaft, Freiwilligenarbeit und kulturelle Vielfalt.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Ehrenamt in Deutschland: Warum Millionen Menschen freiwillig helfen',
        readingSourceLabel: 'Prüfungstext B1 · Gesellschaft',
        readingPassage:
          'Fast jeder dritte Mensch in Deutschland engagiert sich freiwillig und ohne Bezahlung in einem Verein oder einer sozialen Initiative. Ob als Trainer im Fußballverein, bei der Freiwilligen Feuerwehr, in der Hausaufgabenhilfe für Kinder oder bei der Lebensmittelausgabe für Bedürftige – ohne Ehrenamtliche würden viele Angebote im Alltag gar nicht funktionieren. Neben dem Wunsch, anderen zu helfen, nennen Freiwillige noch weitere Gründe für ihr Engagement: Man lernt neue Menschen aus verschiedenen Altersgruppen kennen, sammelt praktische Erfahrungen und fühlt sich als aktiver Teil der Gemeinschaft. Gerade für Menschen, die neu nach Deutschland gezogen sind, bietet ein Ehrenamt eine hervorragende Möglichkeit, schnell Kontakte zu knüpfen und die deutsche Sprache im echten Leben zu üben.',
        readingQuestions: [
          {
            id: 'gesell-b1-r1',
            prompt: 'Welcher besondere Vorteil des Ehrenamts wird für Neuzugewanderte genannt?',
            options: [
              'Sie erhalten automatisch ein hohes Gehalt.',
              'Sie finden leicht soziale Kontakte und können im Alltag Deutsch sprechen.',
              'Sie müssen keine Deutschprüfung mehr ablegen.',
            ],
            correctIndex: 1,
            explanation:
              'Im letzten Satz steht, dass Neuzugewanderte dadurch schnell Kontakte knüpfen und Deutsch im echten Leben üben können.',
          },
          {
            id: 'gesell-b1-r2',
            prompt: 'Etwa wie viele Menschen in Deutschland engagieren sich ehrenamtlich?',
            options: ['Fast jeder Dritte.', 'Nur jeder Zwanzigste.', 'Fast alle Einwohner.'],
            correctIndex: 0,
            explanation: 'Im ersten Satz steht: „Fast jeder dritte Mensch in Deutschland engagiert sich freiwillig“.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den Brief an einen Kulturverein (B1).',
        sprachbausteine: [
          {
            id: 'gesell-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Ich wohne seit sechs Monaten in dieser Stadt und würde mich gern ehrenamtlich ',
            sentenceAfter: '.',
            options: ['engagieren', 'engagiert', 'zu engagieren'],
            correctIndex: 0,
            explanation: 'Nach dem Modalverb „würde … gern“ steht der reine Infinitiv ohne „zu“: „engagieren“.',
          },
          {
            id: 'gesell-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Besonders gern helfe ich Kindern ',
            sentenceAfter: ' den Hausaufgaben.',
            options: ['bei', 'an', 'über'],
            correctIndex: 0,
            explanation: 'Feste Verbindung: „jemandem helfen bei + Dativ“.',
          },
          {
            id: 'gesell-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Wann könnte ich einmal vorbeikommen, ',
            sentenceAfter: ' Ihr Team persönlich kennenzulernen?',
            options: ['um', 'damit', 'weil'],
            correctIndex: 0,
            explanation: 'Finalsatz mit identischem Subjekt: „um … kennenzulernen“.',
          },
        ],
        writing: {
          taskType: 'Halbformelle E-Mail an einen Verein (B1)',
          title: 'Anmeldung als ehrenamtliche Helferin / ehrenamtlicher Helfer',
          situation:
            'Ein lokaler Verein sucht Freiwillige für ein interkulturelles Begegnungscafé am Wochenende. Sie möchten mithelfen und schreiben der Leiterin Frau Sommer.',
          points: [
            'Stellen Sie sich kurz vor und erklären Sie Ihr Interesse',
            'Nennen Sie Fähigkeiten oder Sprachen, die Sie einbringen können',
            'Schreiben Sie, wann Sie Zeit haben',
            'Fragen Sie nach einem ersten Kennenlerntreffen',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Anrede & Anlass', detail: 'Sehr geehrte Frau Sommer, ich habe Ihren Aufruf gelesen.' },
            { step: '2. Persönliche Vorstellung', detail: 'Seit wann in Deutschland, Sprachen, Freude am Austausch.' },
            { step: '3. Konkrete Hilfe & Zeiten', detail: 'Samstagsnachmittags, Hilfe bei Übersetzung/Organisation.' },
            { step: '4. Treffen & Gruß', detail: 'Wann kann ich vorbeikommen? + Mit freundlichen Grüßen.' },
          ],
          redemittel: [
            'Sehr geehrte Frau Sommer',
            'mit großer Freude habe ich gelesen',
            'Ich möchte mich gern ehrenamtlich engagieren',
            'Besonders gut kann ich',
            'Zeitlich passt es mir am besten',
            'Mit freundlichen Grüßen',
          ],
          requiredKeywords: ['ehrenamtlich', 'verein', 'sprachen', 'samstag', 'treffen'],
          modelSolution:
            'Sehr geehrte Frau Sommer,\n\nmit großer Freude habe ich auf Ihrem Plakat gelesen, dass Sie Freiwillige für das interkulturelle Begegnungscafé suchen. Ich wohne seit einem Jahr hier in der Stadt und möchte mich gern ehrenamtlich engagieren.\n\nDa ich Arabisch, Französisch und Deutsch spreche, kann ich neuen Gästen leicht beim Übersetzen helfen und beim Organisieren von Kaffee, Kuchen und Gesprächsrunden unterstützen. Zeitlich passt es mir am besten samstags zwischen 13 und 18 Uhr.\n\nWann könnte ich einmal bei Ihnen im Verein vorbeikommen, um Sie und das Team persönlich kennenzulernen? Über eine kurze Rückmeldung freue ich mich sehr.\n\nMit freundlichen Grüßen\nMeryem Alaoui',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Zusammenleben verschiedener Generationen',
            prompt: 'Sprechen Sie darüber, wie Jung und Alt in Deutschland und in Ihrem Heimatland zusammenleben.',
            structure: ['Einleitung', 'Situation in der eigenen Familie', 'Unterschiede Heimatland vs. Deutschland', 'Was beide Generationen voneinander lernen'],
            samplePresentation:
              'Heute spreche ich über das Zusammenleben der Generationen. In meinem Heimatland wohnen Großeltern sehr oft mit ihren Kindern und Enkeln unter einem Dach oder direkt in derselben Straße. In Deutschland leben viele ältere Menschen selbstständiger allein, wünschen sich aber dennoch mehr Kontakt zu jungen Leuten. Ich finde, beide Generationen können viel voneinander lernen: Junge helfen bei moderner Technik, während Ältere Lebenserfahrung und Geduld weitergeben.',
            examinerTip: 'Vermeiden Sie Bewertungen wie „besser/schlechter“ – beschreiben Sie kulturelle Unterschiede respektvoll.',
          },
          teil2: {
            title: 'Diskussion B1: Braucht man Feste und Traditionen in einer modernen Gesellschaft?',
            statement: '„Gemeinsame Feste stärken den Zusammenhalt zwischen Menschen.“',
            proArguments: ['Sie schaffen schöne Erinnerungen und bringen Nachbarn zusammen.', 'Man lernt andere Kulturen auf offene Weise kennen.'],
            contraArguments: ['Manche Feste sind heute sehr kommerziell geworden.', 'Nicht jeder möchte an traditionellen Bräuchen teilnehmen.'],
            redemittel: ['Traditionen sind wichtig, solange sie offen bleiben …', 'Aus meiner Sicht …'],
            examinerTip: 'Nennen Sie ein konkretes Fest als Beispiel.',
          },
          teil3: {
            title: 'Gemeinsam planen: Internationales Kulturfest im Stadtteil',
            scenario: 'Sie planen gemeinsam ein Nachbarschaftsfest mit Musik und Essen aus verschiedenen Ländern.',
            planningPoints: ['Ort & Datum', 'Speisen & Musikprogramm', 'Kinderprogramm', 'Auf- und Abbau'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Für unser Kulturfest könnten wir den Platz vor dem Kulturhaus am ersten Sonntag im Juni anfragen.' },
              { speaker: 'Kandidat B', line: 'Super! Jede Familie bringt ein typisches Gericht mit, und wir beschriften alle Speisen mit den Zutaten.' },
              { speaker: 'Kandidat A', line: 'Das ist sehr wichtig wegen Allergien. Außerdem organisiere ich eine kleine Spielecke für Kinder.' },
            ],
            examinerTip: 'Denken Sie an praktische Details (Allergiehinweise, Wetteralternative).',
          },
        },
        listening: {
          title: 'Lokalnachrichten: Sprachpaten-Projekt in der Stadtbibliothek',
          context: 'Sie hören eine kurze Meldung aus dem Lokalradio.',
          durationHint: 'ca. 1:00 Min. · Deutsch (de-DE)',
          transcript:
            'Die Stadtbibliothek sucht ab sofort neue Ehrenamtliche für das beliebte Sprachpaten-Programm. Einmal pro Woche treffen sich Freiwillige mit neu zugezogenen Erwachsenen zu einem lockeren Gespräch auf Deutsch – ganz ohne Prüfungsdruck und ohne Lehrbuch. Im Mittelpunkt stehen Alltagsthemen wie Arztbesuche, Behördenbriefe oder Tipps für Freizeitangebote in der Region. Wer mitmachen möchte, braucht keine pädagogische Ausbildung, sondern nur Offenheit und etwa zwei Stunden Zeit pro Woche. Das nächste unverbindliche Infotreffen findet am Donnerstag um 17 Uhr im Lesesaal statt.',
          questions: [
            {
              id: 'gesell-b1-h1',
              prompt: 'Was ist das Ziel des Sprachpaten-Programms?',
              options: [
                'Strenge Grammatiktests zu schreiben.',
                'Lockere Alltagsgespräche auf Deutsch ohne Prüfungsdruck zu führen.',
                'Kostenlose Computer zu verteilen.',
              ],
              correctIndex: 1,
              explanation:
                'Im Beitrag heißt es: „zu einem lockeren Gespräch auf Deutsch – ganz ohne Prüfungsdruck und ohne Lehrbuch.“',
            },
            {
              id: 'gesell-b1-h2',
              prompt: 'Welche Voraussetzung brauchen Freiwillige?',
              options: [
                'Ein abgeschlossenes Lehramtsstudium.',
                'Offenheit und etwa zwei Stunden Zeit pro Woche.',
                'Mindestens fünf Jahre Berufserfahrung.',
              ],
              correctIndex: 1,
              explanation:
                '„braucht keine pädagogische Ausbildung, sondern nur Offenheit und etwa zwei Stunden Zeit pro Woche.“',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Ein soziales Pflichtjahr für alle? Debatte um Zusammenhalt und Freiheit',
        readingSourceLabel: 'Prüfungstext B2 · Politik & Gesellschaft',
        readingPassage:
          'Vor dem Hintergrund eines wachsenden Personalmangels in sozialen Einrichtungen sowie einer spürbaren gesellschaftlichen Polarisierung flammt in Deutschland immer wieder die Diskussion über ein verpflichtendes Gesellschaftsjahr für junge Erwachsene auf. Befürworter argumentieren, ein solches Jahr in Pflegeheimen, Kitas, beim Katastrophenschutz oder im Umweltschutz stärke das Verantwortungsbewusstsein und bringe Menschen aus unterschiedlichen sozialen Milieus miteinander ins Gespräch. Gegner hingegen verweisen auf verfassungsrechtliche Hürden und betonen, dass Zwangsdienste die persönliche Berufsfreiheit einschränken und den Berufseinstieg weiter verzögern. Zudem warnen Sozialverbände davor, strukturelle Personalengpässe in der Pflege durch unausgebildete junge Hilfskräfte überdecken zu wollen. Als mehrheitsfähiger Kompromiss gilt vielerorts der massive Ausbau bestehender Freiwilligendienste (FSJ/BFD) durch deutlich höhere Vergütung, kostenlose Nahverkehrstickets und bessere Anrechnung auf Studienplätze.',
        readingQuestions: [
          {
            id: 'gesell-b2-r1',
            prompt: 'Welches zentrale Argument bringen Befürworter eines Gesellschaftsjahres vor?',
            options: [
              'Dass es das Verantwortungsbewusstsein stärkt und Menschen verschiedener Hintergründe zusammenbringt.',
              'Dass dadurch alle Steuern gesenkt werden können.',
              'Dass junge Menschen keinen Schulabschluss mehr brauchen.',
            ],
            correctIndex: 0,
            explanation:
              'Im Text steht: „stärke das Verantwortungsbewusstsein und bringe Menschen aus unterschiedlichen sozialen Milieus miteinander ins Gespräch.“',
          },
          {
            id: 'gesell-b2-r2',
            prompt: 'Welchen Kompromiss schlagen viele Beteiligte statt einer Pflicht vor?',
            options: [
              'Die Abschaffung aller Freiwilligendienste.',
              'Die Attraktivität freiwilliger Dienste durch bessere Bezahlung und Vorteile deutlich zu erhöhen.',
              'Nur Senioren für soziale Arbeit zu verpflichten.',
            ],
            correctIndex: 1,
            explanation:
              'Am Textende wird der Ausbau von FSJ/BFD durch höhere Vergütung, kostenlose Tickets und Anrechnung auf Studienplätze genannt.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den B2-Text zum gesellschaftlichen Zusammenhalt.',
        sprachbausteine: [
          {
            id: 'gesell-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Gelungene Integration setzt voraus, ',
            sentenceAfter: ' sowohl Zugewanderte als auch die Aufnahmegesellschaft aufeinander zugehen.',
            options: ['dass', 'ob', 'weil'],
            correctIndex: 0,
            explanation: 'Nach „voraussetzen“ folgt ein „dass“-Satz.',
          },
          {
            id: 'gesell-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Vereine leisten einen unverzichtbaren Beitrag ',
            sentenceAfter: ' Stärkung des demokratischen Miteinanders.',
            options: ['zur', 'für', 'bei'],
            correctIndex: 0,
            explanation: 'Feste Nomen-Präposition-Verbindung: „ein Beitrag zu + Dativ“ -> „zur Stärkung“.',
          },
          {
            id: 'gesell-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Je früher Kinder Toleranz erleben, ',
            sentenceAfter: ' seltener entstehen später feste Vorurteile.',
            options: ['desto', 'als', 'sodass'],
            correctIndex: 0,
            explanation: 'Proportionalvergleich: „Je …, desto …“.',
          },
        ],
        writing: {
          taskType: 'Erörterung / Forumsbeitrag (Goethe & ÖSD B2)',
          title: 'Sollte ein soziales Pflichtjahr nach der Schule eingeführt werden?',
          situation:
            'In einem Politikforum wird heftig darüber gestritten, ob junge Erwachsene nach dem Schulabschluss ein verpflichtendes soziales Jahr leisten sollten. Verfassen Sie eine ausgewogene Stellungnahme.',
          points: [
            'Formulieren Sie Ihre klare Position',
            'Diskutieren Sie gesellschaftliche Vorteile eines solchen Jahres',
            'Gehen Sie auf kritische Gegenargumente ein',
            'Stellen Sie attraktive freiwillige Alternativen vor',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Einstieg & These', detail: 'Soziales Engagement ist unverzichtbar, aber Freiwilligkeit ist besser als Zwang.' },
            { step: '2. Pro-Argumente', detail: 'Empathie, Berufsorientierung, Begegnung verschiedener Gruppen.' },
            { step: '3. Contra-Argumente', detail: 'Eingriff in die Freiheit, ersetzt keine Fachkräfte, verzögerter Berufsstart.' },
            { step: '4. Alternative & Fazit', detail: 'FSJ/BFD finanziell aufwerten und anerkennen.' },
          ],
          redemittel: [
            'Die Frage nach einem verpflichtenden Gesellschaftsjahr',
            'Befürworter führen zu Recht an, dass',
            'Dem lässt sich jedoch entgegenhalten, dass',
            'Meiner Auffassung nach wäre es sinnvoller',
            'Zusammenfassend bin ich überzeugt',
          ],
          requiredKeywords: ['pflichtjahr', 'freiwillig', 'engagement', 'fachkräfte', 'vergütung'],
          modelSolution:
            'Die Frage nach einem verpflichtenden Gesellschaftsjahr berührt ein wichtiges Anliegen: den sozialen Zusammenhalt. Dennoch halte ich eine allgemeine Pflicht nicht für den richtigen Weg.\n\nBefürworter führen zu Recht an, dass ein Jahr im sozialen oder ökologischen Bereich junge Menschen persönlich reifen lässt, Empathie fördert und Menschen aus ganz unterschiedlichen Lebenswelten zusammenbringt. Auch bei der Berufsorientierung kann eine solche Erfahrung äußerst wertvoll sein.\n\nDem lässt sich jedoch entgegenhalten, dass erzwungenes Engagement selten nachhaltig motiviert und zudem die individuelle Lebensplanung verzögert. Vor allem aber darf ein Pflichtdienst nicht dazu missbraucht werden, den akuten Mangel an gut bezahlten Fachkräften in Pflege und Bildung billig auszugleichen.\n\nMeiner Auffassung nach wäre es deutlich sinnvoller, bestehende freiwillige Angebote wie das FSJ massiv aufzuwerten – durch eine faire Vergütung, kostenlose Mobilität und klare Vorteile bei der Studienplatzvergabe. Zusammenfassend bin ich überzeugt, dass Anerkennung und Anreize wirksamer sind als Zwang.',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Kulturelle Vielfalt als Chance für Wirtschaft und Gesellschaft',
            prompt: 'Stellen Sie Chancen und Herausforderungen einer vielfältigen Gesellschaft dar und nennen Sie Erfolgsfaktoren für das Zusammenleben.',
            structure: ['Einleitung', 'Chancen (Innovation, Fachkräfte, Kultur)', 'Herausforderungen (Sprachbarrieren, Vorurteile)', 'Erfolgsfaktoren & Fazit'],
            samplePresentation:
              'Kulturelle Vielfalt prägt heute nahezu jede europäische Großstadt. Für Unternehmen eröffnen internationale Teams neue Perspektiven, Sprachkompetenzen und Innovationskraft. Gleichzeitig entstehen im Alltag mitunter Missverständnisse, wenn Sprachbarrieren oder Vorurteile den Austausch behindern. Entscheidend für ein harmonisches Zusammenleben sind frühzeitige Sprachförderung, gleiche Bildungschancen sowie Begegnungsorte im Stadtteil, an denen Menschen einander als Individuen begegnen.',
            examinerTip: 'Halten Sie einen sachlichen, lösungsorientierten Ton.',
          },
          teil2: {
            title: 'Diskussion B2: Wie lässt sich Vereinsamung in Großstädten bekämpfen?',
            statement: '„Einsamkeit ist nicht nur ein Problem älterer Menschen, sondern betrifft die gesamte Gesellschaft.“',
            proArguments: ['Auch junge Erwachsene und Zugezogene fühlen sich nach Umzügen oft isoliert.', 'Offene Nachbarschaftszentren und Vereine helfen allen Altersgruppen.'],
            contraArguments: ['Staatliche Programme allein reichen nicht; jeder Einzelne muss auch selbst aktiv werden.', 'Digitale Kontakte ersetzen keine echten Begegnungen.'],
            redemittel: ['Ein oft unterschätzter Aspekt ist …', 'Kommunen können Rahmenbedingungen schaffen, indem …'],
            examinerTip: 'Verknüpfen Sie gesellschaftliche Strukturen mit Eigeninitiative.',
          },
          teil3: {
            title: 'Planung B2: Willkommensprogramm einer Gemeinde für neu zugezogene Familien',
            scenario: 'Ihre Stadt möchte den Start für neu zugezogene internationale Familien erleichtern. Entwickeln Sie ein Willkommenspaket.',
            planningPoints: ['Mehrsprachiger Wegweiser (Behörden, Ärzte, Schulen)', 'Patenschaft mit Einheimischen', 'Regelmäßiger Willkommensabend', 'Information über Sprachkurse & Vereine'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Am hilfreichsten für die ersten Wochen wäre eine kompakte Broschüre auf Deutsch, Arabisch, Englisch und Französisch mit allen wichtigen Adressen.' },
              { speaker: 'Kandidat B', line: 'Unbedingt! Und wenn die Stadt alle zwei Monate einen lockeren Willkommensabend im Rathaus organisiert, finden neue Familien sofort direkte Ansprechpartner.' },
              { speaker: 'Kandidat A', line: 'Perfekt – dort könnten sich auch direkt Sport- und Musikvereine vorstellen.' },
            ],
            examinerTip: 'Schlagen Sie praxisnahe, niedrigschwellige Maßnahmen vor.',
          },
        },
        listening: {
          title: 'Kulturmagazin: Einsamkeit als gesellschaftliche Herausforderung',
          context: 'Sie hören einen kurzen Auszug aus einer Radiosendung über soziale Projekte gegen Einsamkeit.',
          durationHint: 'ca. 1:10 Min. · Deutsch (de-DE)',
          transcript:
            'Einsamkeit gilt längst nicht mehr nur als privates Schicksal, sondern als ernstes Gesundheitsrisiko. Um ihr entgegenzuwirken, testen mehrere Städte sogenannte „Plauderbänke“ in Parks sowie offene Stadtteilwohnzimmer ohne Konsumzwang. Wer sich auf eine gekennzeichnete Bank setzt, signalisiert damit freundlich, dass er Lust auf ein kurzes Gespräch hat. Studien zeigen, dass bereits kleine alltägliche Begegnungen in der Nachbarschaft das Zugehörigkeitsgefühl spürbar erhöhen. Wichtig sei allerdings, das Thema aus der Tabuzone zu holen, denn viele Betroffene schämen sich noch immer, offen über ihre Einsamkeit zu sprechen.',
          questions: [
            {
              id: 'gesell-b2-h1',
              prompt: 'Was signalisiert jemand, der sich auf eine „Plauderbank“ setzt?',
              options: [
                'Dass er in Ruhe gelassen werden möchte.',
                'Dass er offen für ein freundliches Gespräch ist.',
                'Dass er auf einen Bus wartet.',
              ],
              correctIndex: 1,
              explanation:
                'Im Beitrag steht: „signalisiert damit freundlich, dass er Lust auf ein kurzes Gespräch hat.“',
            },
            {
              id: 'gesell-b2-h2',
              prompt: 'Warum suchen viele einsame Menschen laut Bericht selten Hilfe?',
              options: [
                'Weil es keine Parks gibt.',
                'Weil das Thema noch immer ein Tabu ist und sie sich oft schämen.',
                'Weil Gespräche kostenpflichtig sind.',
              ],
              correctIndex: 1,
              explanation:
                'Am Ende heißt es: „denn viele Betroffene schämen sich noch immer, offen über ihre Einsamkeit zu sprechen.“',
            },
          ],
        },
      },
    },
  },

  // =========================================================================
  // 10. FREIZEIT, SPORT, KUNST & VERANSTALTUNGEN
  // =========================================================================
  {
    id: 'freizeit',
    order: 10,
    titleDe: 'Freizeit, Sport, Kunst & Veranstaltungen',
    shortTitle: 'Freizeit & Sport',
    subtitleDe: 'Vereinsleben, Sportarten, Konzerte, Museen, Freizeitstress & Kulturevents',
    keyVocab: [
      'der Sportverein',
      'die Veranstaltung',
      'der Eintrittspreis',
      'der Freizeitstress',
      'die Ausstellung',
      'der Ausgleich zum Beruf',
      'die Mannschaftssportart',
      'Kulturangebote',
    ],
    providerFocusNote: {
      telc: 'Sehr beliebt in B1/B2 für Einladungen, Veranstaltungs-Anfragen, Freizeitangebote (Lesen Teil 3) und Sprechen Teil 3.',
      goethe: 'Häufige Aufgaben zu Sportvereinen, Extremsport, Freizeitgestaltung von Jugendlichen und Museumsbesuchen.',
      oesd: 'Regelmäßig in Hörtexten (Veranstaltungstipps, Kulturprogramm) und Meinungsäußerungen zu Kunst & Sport.',
    },
    levels: {
      B1: {
        level: 'B1',
        readingTitle: 'Lange Nacht der Museen: Kultur erleben bis nach Mitternacht',
        readingSourceLabel: 'Prüfungstext B1 · Kultur & Veranstaltungen',
        readingPassage:
          'Einmal im Jahr öffnen in vielen deutschen Städten über fünfzig Museen, Galerien und Kulturhäuser ihre Türen von achtzehn Uhr bis zwei Uhr morgens. Bei der „Langen Nacht der Museen“ reicht eine einzige Eintrittskarte für alle teilnehmenden Häuser sowie für die speziellen Shuttlebusse zwischen den Stationen. Neben klassischen Kunst- und Geschichtsausstellungen bieten die Veranstalter Live-Musik, kurze Führungen, Theaterstücke und kreative Workshops für Kinder und Erwachsene an. Gerade Menschen, die im Alltag selten ein Museum besuchen, schätzen die entspannte und festliche Atmosphäre. Wer Geld sparen möchte, sollte sein Ticket schon im Vorverkauf online sichern – für Schüler, Studierende und Auszubildende gibt es zudem stark ermäßigte Preise.',
        readingQuestions: [
          {
            id: 'frei-b1-r1',
            prompt: 'Was ist in der Eintrittskarte für die „Lange Nacht der Museen“ enthalten?',
            options: [
              'Nur der Eintritt für ein einziges Museum.',
              'Der Eintritt für alle teilnehmenden Häuser und die Shuttlebusse dazwischen.',
              'Ein kostenloses Abendessen in einem Restaurant.',
            ],
            correctIndex: 1,
            explanation:
              'Im Text steht: „reicht eine einzige Eintrittskarte für alle teilnehmenden Häuser sowie für die speziellen Shuttlebusse zwischen den Stationen.“',
          },
          {
            id: 'frei-b1-r2',
            prompt: 'Wer erhält laut Text besonders günstige Tickets?',
            options: [
              'Nur Touristen aus dem Ausland.',
              'Schüler, Studierende und Auszubildende sowie Frühbucher im Vorverkauf.',
              'Niemand, es gibt nur einen Einheitspreis.',
            ],
            correctIndex: 1,
            explanation:
              'Im letzten Satz werden der Online-Vorverkauf sowie stark ermäßigte Preise für Schüler, Studierende und Auszubildende genannt.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie die Einladung zu einem Sportturnier (B1).',
        sprachbausteine: [
          {
            id: 'frei-b1-s1',
            gapNumber: 1,
            sentenceBefore: 'Am kommenden Samstag findet unser jährliches Fußballturnier statt, ',
            sentenceAfter: ' wir euch alle herzlich einladen.',
            options: ['zu dem', 'auf das', 'über das'],
            correctIndex: 0,
            explanation: '„einladen zu + Dativ“ -> Relativpronomen Neutrum Dativ („das Turnier“): „zu dem“.',
          },
          {
            id: 'frei-b1-s2',
            gapNumber: 2,
            sentenceBefore: 'Falls es stark regnen sollte, ',
            sentenceAfter: ' wir in die große Sporthalle aus.',
            options: ['weichen', 'gewichen', 'wichen'],
            correctIndex: 0,
            explanation: 'Hauptsatz im Präsens: „weichen wir … aus“ (trennbares Verb „ausweichen“).',
          },
          {
            id: 'frei-b1-s3',
            gapNumber: 3,
            sentenceBefore: 'Bitte sagt uns bis Mittwoch Bescheid, ',
            sentenceAfter: ' wir ausreichend Getränke einkaufen können.',
            options: ['damit', 'obwohl', 'während'],
            correctIndex: 0,
            explanation: 'Zweck/Ziel mit unterschiedlichen Subjekten („ihr“ vs. „wir“): „damit“.',
          },
        ],
        writing: {
          taskType: 'Persönliche Einladung / Nachricht (B1)',
          title: 'Einladung zu einem Konzert oder Kulturabend am Wochenende',
          situation:
            'Sie haben zwei Karten für eine tolle Veranstaltung (Konzert oder Museumsnacht) in Ihrer Stadt und möchten Ihre Freundin / Ihren Freund dazu einladen.',
          points: [
            'Erklären Sie, um welche Veranstaltung es geht und warum sie spannend ist',
            'Nennen Sie Datum, Uhrzeit und Treffpunkt',
            'Schlagen Sie vor, vorher oder nachher etwas essen zu gehen',
            'Bitten Sie um eine baldige Zu- oder Absage',
          ],
          minWords: 85,
          maxWords: 145,
          structureOutline: [
            { step: '1. Anrede & tolle Neuigkeit', detail: 'Liebe Sarah, ich habe zwei Karten für die Lange Nacht der Museen!' },
            { step: '2. Programm & Highlights', detail: 'Fotoausstellung, Live-Musik, entspannte Atmosphäre.' },
            { step: '3. Treffpunkt & Essen', detail: 'Samstag 17:30 Uhr am Hauptbahnhof, vorher kurz etwas essen.' },
            { step: '4. Bitte um Antwort & Gruß', detail: 'Sag mir bis Donnerstag Bescheid + Liebe Grüße.' },
          ],
          redemittel: [
            'Liebe',
            'ich habe eine tolle Idee für das Wochenende',
            'Hast du Lust, mitzukommen',
            'Wir könnten uns um … treffen',
            'Danach oder vorher könnten wir',
            'Gib mir bitte bis … Bescheid',
          ],
          requiredKeywords: ['veranstaltung', 'samstag', 'treffpunkt', 'essen', 'bescheid'],
          modelSolution:
            'Liebe Sarah,\n\nich habe eine tolle Idee für das kommende Wochenende! Ich habe zwei Karten für die „Lange Nacht der Museen“ in unserer Stadt gewonnen und wollte dich fragen, ob du Lust hast, mitzukommen.\n\nEs gibt eine spannende Fotoausstellung, kurze Führungen und abends sogar Live-Musik im Museumshof – genau die Art von Veranstaltung, die dir immer so gut gefällt. Wir könnten uns am Samstag um 17:30 Uhr am Hauptbahnhof treffen und vorher noch gemütlich zusammen etwas essen gehen, bevor die Museen um 18:30 Uhr öffnen.\n\nGib mir bitte bis Donnerstag kurz Bescheid, ob du Zeit hast. Ich würde mich riesig freuen!\n\nLiebe Grüße\nYasmine',
        },
        speaking: {
          teil1: {
            title: 'Vortrag B1: Mannschaftssport oder Einzelsport – was ist besser?',
            prompt: 'Sprechen Sie über Sport in Ihrer Freizeit, vergleichen Sie Team- und Einzelsport und nennen Sie Ihre Favoriten.',
            structure: ['Einleitung', 'Eigene sportliche Aktivitäten', 'Vorteile Teamsport (Gemeinschaft, Spaß)', 'Vorteile Einzelsport (Flexibilität) & Fazit'],
            samplePresentation:
              'Heute spreche ich über Mannschaftssport und Einzelsport. Ich spiele seit zwei Jahren in einem kleinen Verein Fußball und gehe zusätzlich am Wochenende joggen. Beim Mannschaftssport lernt man schnell neue Freunde kennen und motiviert sich gegenseitig. Einzelsport wie Schwimmen oder Laufen hat dagegen den Vorteil, dass man völlig unabhängig von festen Trainingszeiten ist. Ich finde, jede Art von Sport ist wertvoll – Hauptsache, man hat Freude daran.',
            examinerTip: 'Verbinden Sie persönliche Beispiele mit klaren Vor- und Nachteilen.',
          },
          teil2: {
            title: 'Diskussion B1: Brauchen Kinder heute zu viele organisierte Freizeitkurse?',
            statement: '„Kinder sollten am Nachmittag lieber frei spielen statt jeden Tag einen Kurs zu besuchen.“',
            proArguments: ['Freies Spielen fördert Kreativität und verhindert Freizeitstress.', 'Kinder brauchen nach der Schule auch einfach Zeit zum Ausruhen.'],
            contraArguments: ['Musik- oder Sportvereine fördern Talente und Teamgeist.', 'Ein bis zwei feste Hobbys pro Woche geben gute Struktur.'],
            redemittel: ['Ein gesundes Maß ist entscheidend …', 'Ich stimme dir zu, dass zu viele Termine schaden …'],
            examinerTip: 'Finden Sie am Ende eine ausgewogene Mitte.',
          },
          teil3: {
            title: 'Gemeinsam planen: Abschlussabend nach der Deutschprüfung',
            scenario: 'Ihr Deutschkurs hat die Prüfung bestanden. Planen Sie gemeinsam einen schönen Abschlussabend.',
            planningPoints: ['Restaurant oder eigener Raum?', 'Musik & Fotos', 'Kleine Überraschung für die Lehrkraft', 'Budget pro Person'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Nach der Prüfung müssen wir unbedingt zusammen feiern! Sollen wir einen Tisch im Restaurant reservieren oder einen Raum mieten?' },
              { speaker: 'Kandidat B', line: 'Ein gemütliches Restaurant mit internationaler Küche ist am einfachsten, und jeder zahlt nur sein eigenes Essen.' },
              { speaker: 'Kandidat A', line: 'Einverstanden! Außerdem könnten wir alle gemeinsam eine Dankeskarte unterschreiben und Prof. Khalid ein kleines Geschenk überreichen.' },
            ],
            examinerTip: 'Bleiben Sie freundlich, kooperativ und konkret bei Budget & Organisation.',
          },
        },
        listening: {
          title: 'Veranstaltungstipp im Radio: Kostenloses Open-Air-Konzert im Park',
          context: 'Sie hören eine Ankündigung für eine Wochenendveranstaltung.',
          durationHint: 'ca. 1:00 Min. · Deutsch (de-DE)',
          transcript:
            'Und hier noch ein Tipp für alle Musikfans am Sonntag: Im Stadtpark findet ab 15 Uhr das jährliche „Sommer-Open-Air“ statt. Vier regionale Bands spielen Jazz, Pop und akustische Weltmusik unter freiem Himmel. Der Eintritt ist für alle Besucher komplett frei; Picknickdecken und eigene Getränke in wiederverwendbaren Flaschen dürfen gern mitgebracht werden – Glasflaschen sind aus Sicherheitsgründen allerdings nicht erlaubt. Da rund um den Park nur sehr wenige Parkplätze zur Verfügung stehen, empfehlen die Veranstalter die Anreise mit der Straßenbahnlinie 4 bis zur Haltestelle Rosengarten.',
          questions: [
            {
              id: 'frei-b1-h1',
              prompt: 'Was darf man NICHT auf das Konzertgelände mitbringen?',
              options: ['Picknickdecken.', 'Wiederverwendbare Trinkflaschen.', 'Glasflaschen.'],
              correctIndex: 2,
              explanation: 'In der Durchsage steht klar: „Glasflaschen sind aus Sicherheitsgründen allerdings nicht erlaubt.“',
            },
            {
              id: 'frei-b1-h2',
              prompt: 'Wie sollte man am besten zum Stadtpark anreisen?',
              options: [
                'Mit dem eigenen Auto.',
                'Mit der Straßenbahnlinie 4 bis Rosengarten.',
                'Mit dem Fernzug.',
              ],
              correctIndex: 1,
              explanation: 'Wegen fehlender Parkplätze wird die Straßenbahnlinie 4 bis Haltestelle Rosengarten empfohlen.',
            },
          ],
        },
      },
      B2: {
        level: 'B2',
        readingTitle: 'Kultur für alle? Warum kostenlose Museumstage allein nicht ausreichen',
        readingSourceLabel: 'Prüfungstext B2 · Kulturpolitik & Gesellschaft',
        readingPassage:
          'Um möglichst breiten Bevölkerungsschichten Zugang zu Kunst und Geschichte zu ermöglichen, führen immer mehr Großstädte einen eintrittsfreien Sonntag pro Monat in öffentlichen Museen ein. Die Besucherzahlen an diesen Tagen steigen tatsächlich sprunghaft an. Eine sozialwissenschaftliche Evaluation aus Berlin zeigt jedoch, dass vorwiegend Menschen profitieren, die ohnehin regelmäßig kulturelle Einrichtungen besuchen, sowie Touristen. Familien aus einkommensschwachen Stadtteilen oder Menschen ohne akademischen Hintergrund bleiben oft weiterhin fern – nicht allein wegen des Preises, sondern wegen einer unsichtbaren kulturellen Schwelle. Viele empfinden klassische Ausstellungen als elitär oder wenig alltagsnah. Kulturexperten plädieren daher dafür, Museen stärker in die Stadtteile zu öffnen: mit mehrsprachigen Audioguides, interaktiven Familienprogrammen, Kooperationen mit Schulen und Themen, die an die Lebenswirklichkeit einer vielfältigen Gesellschaft anknüpfen.',
        readingQuestions: [
          {
            id: 'frei-b2-r1',
            prompt: 'Was ergab die Berliner Evaluation zum eintrittsfreien Museumssonntag?',
            options: [
              'Dass fast niemand mehr ins Museum geht.',
              'Dass vor allem regelmäßige Kulturgänger und Touristen das Angebot nutzen, während andere Gruppen fernbleiben.',
              'Dass Museen dadurch hohe Gewinne erzielen.',
            ],
            correctIndex: 1,
            explanation:
              'Im Text steht, dass vorwiegend regelmäßige Museumsbesucher und Touristen profitieren, während Menschen ohne akademischen Hintergrund oft weiterhin fernbleiben.',
          },
          {
            id: 'frei-b2-r2',
            prompt: 'Wie sollen Museen laut Kulturexperten neue Zielgruppen erreichen?',
            options: [
              'Durch höhere Eintrittspreise an Werktagen.',
              'Durch mehrsprachige Angebote, interaktive Programme, Schulkooperationen und alltagsnahe Themen.',
              'Indem nur noch digitale Ausstellungen angeboten werden.',
            ],
            correctIndex: 1,
            explanation:
              'Der letzte Satz zählt genau diese Maßnahmen auf: mehrsprachige Audioguides, interaktive Familienprogramme, Schulkooperationen und alltagsnahe Themen.',
          },
        ],
        sprachbausteineIntro: 'Ergänzen Sie den B2-Text zum Thema Freizeit und Erholung.',
        sprachbausteine: [
          {
            id: 'frei-b2-s1',
            gapNumber: 1,
            sentenceBefore: 'Immer mehr Berufstätige klagen darüber, selbst in ihrer Freizeit unter Leistungsdruck zu ',
            sentenceAfter: '.',
            options: ['stehen', 'stellen', 'gestanden'],
            correctIndex: 0,
            explanation: 'Feste Nomen-Verb-Verbindung: „unter (Leistungs-)Druck stehen“.',
          },
          {
            id: 'frei-b2-s2',
            gapNumber: 2,
            sentenceBefore: 'Anstelle eines vollgepackten Wochenendprogramms empfehlen Psychologen, bewusst Zeit zum Nichtstun ',
            sentenceAfter: '.',
            options: ['einzuplanen', 'einplanen', 'eingeplant'],
            correctIndex: 0,
            explanation: 'Nach „empfehlen“ folgt ein Infinitivsatz mit „zu“ (trennbares Verb: „ein-zu-planen“).',
          },
          {
            id: 'frei-b2-s3',
            gapNumber: 3,
            sentenceBefore: 'Sportvereine fördern nicht allein die körperliche Fitness, ',
            sentenceAfter: ' vermitteln auch Fairness und Teamgeist.',
            options: ['sondern', 'aber', 'dennoch'],
            correctIndex: 0,
            explanation: 'Zweiteilige Konjunktion: „nicht allein / nicht nur …, sondern (auch) …“.',
          },
        ],
        writing: {
          taskType: 'Stellungnahme / Forumsbeitrag (Goethe & ÖSD B2)',
          title: 'Sollte der Staat Kulturangebote und Sportvereine stärker finanziell fördern?',
          situation:
            'Wegen knapper kommunaler Kassen diskutieren viele Städte darüber, Zuschüsse für Theater, Bibliotheken und Sportvereine zu kürzen. Schreiben Sie einen begründeten Forumsbeitrag.',
          points: [
            'Nehmen Sie eindeutig Stellung gegen oder für Kürzungen',
            'Zeigen Sie die gesellschaftliche Bedeutung von Sport und Kultur auf',
            'Gehen Sie auf die angespannte Finanzlage der Städte ein',
            'Schlagen Sie faire Lösungen vor (z. B. gestaffelte Preise, Sponsoring)',
          ],
          minWords: 150,
          maxWords: 220,
          structureOutline: [
            { step: '1. Einstieg & Position', detail: 'Kultur und Sport sind keine Luxusgüter, sondern gesellschaftliche Infrastruktur.' },
            { step: '2. Gesellschaftlicher Nutzen', detail: 'Gesundheitsprävention, Integration, demokratische Bildung.' },
            { step: '3. Finanzielle Realität', detail: 'Knappe Budgets anerkennen, aber Folgekosten von Kürzungen betonen.' },
            { step: '4. Konstruktive Lösungen & Fazit', detail: 'Sozial gestaffelte Beiträge, Kooperation mit lokalen Unternehmen.' },
          ],
          redemittel: [
            'In Zeiten knapper öffentlicher Haushalte',
            'Wer bei Kultur und Sport spart, spart am falschen Ende',
            'Zwar müssen Kommunen verantwortungsvoll wirtschaften, jedoch',
            'Eine tragfähige Lösung könnte darin bestehen',
            'Abschließend lässt sich betonen',
          ],
          requiredKeywords: ['kultur', 'sportvereine', 'förderung', 'gesellschaft', 'finanzierung'],
          modelSolution:
            'In Zeiten knapper öffentlicher Haushalte geraten Zuschüsse für Bibliotheken, Theater und Sportvereine häufig als Erstes unter Druck. Meiner Überzeugung nach spart eine Stadt jedoch am völlig falschen Ende, wenn sie ausgerechnet in diesen Bereichen kürzt.\n\nSportvereine und öffentliche Kultureinrichtungen sind weit mehr als bloße Freizeitangebote: Sie fördern die Gesundheit, integrieren neu zugezogene Familien und schaffen Orte der demokratischen Begegnung für alle Einkommensgruppen. Fallen günstige Angebote weg, steigen langfristig die gesellschaftlichen Folgekosten durch Bewegungsmangel und soziale Isolation.\n\nZwar müssen Kommunen verantwortungsvoll wirtschaften und Prioritäten setzen, dennoch lassen sich Einsparungen klüger gestalten. Eine tragfähige Lösung könnte darin bestehen, sozial gestaffelte Eintrittspreise einzuführen, Räume gemeinsam zu nutzen und transparente Partnerschaften mit regionalen Unternehmen einzugehen.\n\nAbschließend lässt sich betonen, dass öffentliche Förderung von Kultur und Sport eine unverzichtbare Investition in eine lebendige und solidarische Gesellschaft bleibt.',
        },
        speaking: {
          teil1: {
            title: 'Präsentation B2: Freizeitstress und Selbstoptimierung',
            prompt: 'Erklären Sie das Phänomen „Freizeitstress“, beleuchten Sie Ursachen (z. B. soziale Medien) und zeigen Sie Wege zu echter Erholung.',
            structure: ['Einleitung', 'Ursachen (Leistungsdenken, Vergleich auf Social Media)', 'Folgen für Gesundheit & Beziehungen', 'Gegenstrategien & Fazit'],
            samplePresentation:
              'Eigentlich soll Freizeit der Entspannung dienen, doch viele Menschen planen ihre freien Tage heute genauso streng durch wie ihren Arbeitsalltag. Marathon-Training, perfekte Wochenendtrips und ständiges Posten in sozialen Medien erzeugen einen subtilen Selbstoptimierungsdruck. Echte Erholung entsteht erst dann, wenn wir uns bewusst freie Zeitfenster ohne Leistungsziel gönnen und auch einmal eine Einladung freundlich ablehnen können.',
            examinerTip: 'Nutzen Sie ausdrucksstarke Begriffe wie „Selbstoptimierungsdruck“ und „bewusste Entschleunigung“.',
          },
          teil2: {
            title: 'Diskussion B2: Sollten gefährliche Extremsportarten stärker reglementiert werden?',
            statement: '„Wer ein hohes Risiko im Extremsport eingeht, sollte Rettungskosten selbst tragen.“',
            proArguments: ['Rettungseinsätze in den Bergen bringen auch Helfer in Lebensgefahr.', 'Eigenverantwortung wird durch spezielle Zusatzversicherungen gestärkt.'],
            contraArguments: ['Die Grenze zwischen normalem Sport und Risiko ist schwer zu definieren.', 'Solidarische Kranken- und Rettungssysteme dürfen niemanden im Notfall im Stich lassen.'],
            redemittel: ['Einerseits ist Eigenverantwortung wichtig, andererseits …', 'Eine verpflichtende Zusatzversicherung wäre ein fairer Mittelweg …'],
            examinerTip: 'Wägen Sie Solidaritätsprinzip und Eigenverantwortung sauber ab.',
          },
          teil3: {
            title: 'Planung B2: Interkulturelles Kultur- und Sportwochenende der Stadt',
            scenario: 'Sie organisieren im Auftrag eines Jugend- und Kulturbeirats ein zweitägiges Festival für Sport, Musik und Kunst.',
            planningPoints: ['Programmmix für alle Altersgruppen', 'Barrierefreiheit & günstige Preise', 'Nachhaltiges Catering (Mehrweg)', 'Werbekonzept'],
            dialogueTemplate: [
              { speaker: 'Kandidat A', line: 'Samstags könnten wir Sportturniere wie Tischtennis und Volleyball im Park veranstalten, und sonntags stehen Konzerte sowie offene Kunstworkshops im Mittelpunkt.' },
              { speaker: 'Kandidat B', line: 'Ausgezeichnet! Wichtig ist mir, dass alle Zugänge barrierefrei sind und Speisen ausschließlich in Mehrweggeschirr ausgegeben werden.' },
              { speaker: 'Kandidat A', line: 'Unbedingt – für die Werbung kombinieren wir lokale Social-Media-Kanäle mit Plakaten in Schulen und Vereinen.' },
            ],
            examinerTip: 'Binden Sie Inklusion und Nachhaltigkeit natürlich in die Planung ein.',
          },
        },
        listening: {
          title: 'Feuilleton-Beitrag: Kommerzielle Großevents vs. kleine Kulturclubs',
          context: 'Sie hören einen kurzen Kulturbericht über steigende Konzertpreise und kleine Musikbühnen.',
          durationHint: 'ca. 1:10 Min. · Deutsch (de-DE)',
          transcript:
            'Für Tickets großer internationaler Popstars zahlen Fans inzwischen nicht selten mehrere Hundert Euro – und trotzdem sind Stadien binnen Minuten ausverkauft. Ganz anders stellt sich die Lage für kleine Musikclubs und unabhängige Theater dar. Steigende Energiekosten, höhere Mieten und vorsichtiges Ausgabeverhalten des Publikums bringen viele kleine Bühnen in wirtschaftliche Not. Kulturpolitiker warnen, dass gerade diese kleinen Clubs unverzichtbare Nachwuchsbühnen sind, auf denen junge Künstler erste Erfahrungen sammeln. Förderprogramme wie der Jugend-Kulturpass sollen daher gezielt Lust auf kleinere Veranstaltungen vor Ort machen.',
          questions: [
            {
              id: 'frei-b2-h1',
              prompt: 'Warum sind kleine Musikclubs laut Kulturpolitikern so wichtig?',
              options: [
                'Weil dort nur weltberühmte Stars auftreten.',
                'Weil sie als wichtige Nachwuchsbühnen für junge Künstler dienen.',
                'Weil sie keine Miete zahlen müssen.',
              ],
              correctIndex: 1,
              explanation:
                'Im Hörtext heißt es: „dass gerade diese kleinen Clubs unverzichtbare Nachwuchsbühnen sind, auf denen junge Künstler erste Erfahrungen sammeln.“',
            },
            {
              id: 'frei-b2-h2',
              prompt: 'Welche Probleme belasten kleine Kulturbetriebe aktuell besonders?',
              options: [
                'Steigende Energiekosten, höhere Mieten und geringere Ausgaben des Publikums.',
                'Zu viele gesetzliche Feiertage.',
                'Fehlende Instrumente.',
              ],
              correctIndex: 0,
              explanation:
                'Genannt werden wörtlich steigende Energiekosten, höhere Mieten und vorsichtiges Ausgabeverhalten.',
            },
          ],
        },
      },
    },
  },
];
