import {
  TelcSpeakingPart1Card,
  TelcSpeakingPart2Topic,
  TelcSpeakingPart3Task,
  TelcSpeakingRedemittelGroup,
} from '../../types/telcSimulator';

// ======================== TEIL 1: PRÄSENTATION (8 Karten, je ca. 220–250 Wörter Muster-Präsentation) ========================
export const TELC_SPEAKING_PART1_CARDS: TelcSpeakingPart1Card[] = [
  {
    id: 'sp1-buch-film',
    level: 'B2',
    title: 'Ein Buch oder Film, der mich beeindruckt hat',
    subtitle: 'Klassisches telc B2 Thema · Kultur & persönliche Eindrücke',
    bulletPoints: [
      'Nennen Sie den Titel, das Genre und worum es kurz geht.',
      'Beschreiben Sie eine Figur oder Szene, die Ihnen besonders in Erinnerung geblieben ist.',
      'Erklären Sie, warum das Buch bzw. der Film Sie so stark beeindruckt hat.',
      'Sagen Sie, wem Sie das Werk weiterempfehlen würden.',
    ],
    samplePresentation: `Heute möchte ich Ihnen gerne einen Film vorstellen, der mich nachhaltig beeindruckt hat. Es handelt sich um die französische Tragikomödie „Ziemlich beste Freunde“, die auf einer wahren Begebenheit beruht.

Im Mittelpunkt der Handlung stehen zwei völlig unterschiedliche Männer: Philippe, ein wohlhabender Aristokrat, der seit einem Unfall vom Hals abwärts gelähmt ist, und Driss, ein junger Mann aus schwierigen sozialen Verhältnissen, der eigentlich nur eine Unterschrift für das Arbeitsamt braucht. Überraschenderweise stellt Philippe ausgerechnet Driss als seinen persönlichen Pfleger ein. Gerade weil Driss ihn nicht voller Mitleid behandelt, sondern mit Humor, Ehrlichkeit und Lebensfreude begegnet, entsteht zwischen den beiden eine tiefe, außergewöhnliche Freundschaft.

Besonders eine Szene ist mir stark in Erinnerung geblieben: Als Driss Philippe gegen alle strengen Regeln mit zu einem spontanen Ausflug und sogar zum Gleitschirmfliegen nimmt, spürt man als Zuschauer förmlich, wie Philippe seine Lebenslust zurückgewinnt. Diese Mischung aus Ernsthaftigkeit und feinem Humor macht den Film für mich einzigartig.

Beeindruckt hat mich vor allem die klare Botschaft, dass echte Freundschaft weder vom sozialen Status noch von körperlichen Einschränkungen abhängt. Außerdem zeigen die beiden Hauptdarsteller eine unglaublich authentische schauspielerische Leistung.

Ich würde diesen Film wirklich jedem empfehlen – besonders Menschen, die nachdenkliche Geschichten mögen, die gleichzeitig Mut machen und ein Lächeln ins Gesicht zaubern. Vielen Dank für Ihre Aufmerksamkeit. Haben Sie noch Fragen dazu?`,
  },
  {
    id: 'sp1-reise',
    level: 'B2',
    title: 'Eine Reise, die ich nicht vergesse',
    subtitle: 'Erfahrungen austauschen · Reisen & Kultur',
    bulletPoints: [
      'Wohin sind Sie gereist, wann war das und mit wem waren Sie unterwegs?',
      'Was haben Sie dort erlebt und gesehen?',
      'Gab es ein unerwartetes oder besonders schönes Erlebnis?',
      'Warum bleibt Ihnen diese Reise bis heute unvergesslich?',
    ],
    samplePresentation: `Ich möchte Ihnen heute von einer Reise berichten, die mir bis heute unvergesslich geblieben ist. Vor zwei Jahren im Herbst bin ich gemeinsam mit zwei engen Freunden für zehn Tage durch den Süden Marokkos bis an den Rand der Sahara gereist.

Unsere Route begann in Marrakesch, wo uns sofort die lebendigen Märkte, die intensiven Gewürzdüfte und die beeindruckende Architektur fasziniert haben. Anschließend fuhren wir mit einem kleinen Mietwagen über die kurvenreichen Straßen des Hohen Atlas bis nach Merzouga. Schon die Fahrt durch die wechselnden Landschaften – von grünen Tälern über schneebedeckte Gipfel bis hin zu weiten Steinwüsten – war atemberaubend.

Das mit Abstand schönste Erlebnis war unsere Übernachtung in einem einfachen Camp mitten in den goldenen Sanddünen. Am Abend saßen wir gemeinsam mit einheimischen Gastgebern am Lagerfeuer, tranken frischen Minztee und hörten traditionelle Musik. Als später alle Lichter ausgingen, habe ich zum ersten Mal in meinem Leben einen so klaren Sternenhimmel gesehen – man konnte sogar die Milchstraße mit bloßem Auge erkennen.

Am nächsten Morgen sind wir noch vor Sonnenaufgang auf eine hohe Düne gestiegen, um den Sonnenaufgang über der stillen Wüste zu beobachten. Diese absolute Ruhe hat mich tief bewegt und mir gezeigt, wie wertvoll es ist, im hektischen Alltag bewusst abzuschalten.

Diese Reise hat nicht nur unsere Freundschaft noch weiter gestärkt, sondern mir auch unvergessliche Eindrücke von Gastfreundschaft und Natur geschenkt. Herzlichen Dank fürs Zuhören!`,
  },
  {
    id: 'sp1-ehrenamt',
    level: 'B2',
    title: 'Ehrenamtliche Arbeit',
    subtitle: 'Gesellschaft & soziales Engagement',
    bulletPoints: [
      'Welche Formen von ehrenamtlicher Arbeit kennen Sie oder haben Sie selbst erlebt?',
      'Warum engagieren sich Menschen freiwillig ohne Bezahlung?',
      'Welche Vorteile bringt ein Ehrenamt für die Gesellschaft und für die Helfer selbst?',
      'Wie könnte man mehr junge Menschen für ein Ehrenamt begeistern?',
    ],
    samplePresentation: `In meiner kurzen Präsentation möchte ich über das Thema „Ehrenamtliche Arbeit“ sprechen, da freiwilliges Engagement meiner Meinung nach eine tragende Säule jeder modernen Gesellschaft ist.

Unter Ehrenamt versteht man Tätigkeiten, die Menschen freiwillig und unentgeltlich in ihrer Freizeit übernehmen – zum Beispiel bei der freiwilligen Feuerwehr, im Sportverein, bei der Tafel oder in der Hausaufgabenhilfe für Kinder. Ich selbst habe während meines Studiums ein Jahr lang bei einem lokalen Sprachcafé mitgeholfen und neu angekommene Studierende bei Behördengängen und den ersten Schritten im Alltag unterstützt.

Viele Menschen fragen sich, warum man seine knappe Freizeit ohne finanzielle Gegenleistung investiert. Aus meiner eigenen Erfahrung kann ich sagen: Man bekommt unglaublich viel zurück. Einerseits entsteht ein starkes Gefühl von Sinn und Zusammenhalt, andererseits lernt man Menschen aus völlig unterschiedlichen Lebenswelten kennen. Zudem stärkt ein Ehrenamt wichtige Kompetenzen wie Teamfähigkeit, Organisationstalent und Empathie, was übrigens auch bei Arbeitgebern sehr geschätzt wird.

Damit sich noch mehr junge Menschen engagieren, sollten Schulen und Universitäten soziale Projekte stärker anerkennen und flexible Einsatzzeiten anbieten. Nicht jeder kann jede Woche zehn Stunden helfen, aber schon zwei Stunden im Monat bewirken Großes.

Zusammenfassend glaube ich, dass unsere Gesellschaft ohne ehrenamtliche Helferinnen und Helfer deutlich kälter und ärmer wäre. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich auf Ihre Fragen!`,
  },
  {
    id: 'sp1-soziale-medien',
    level: 'B2',
    title: 'Vor- und Nachteile von sozialen Medien',
    subtitle: 'Digitalisierung & Alltagskommunikation',
    bulletPoints: [
      'Welche sozialen Netzwerke nutzen Sie selbst und wofür?',
      'Welche wichtigen Vorteile bieten soziale Medien im Alltag und beim Lernen?',
      'Welche Risiken und Nachteile sehen Sie (z. B. Zeitverlust, Datenschutz, Falschmeldungen)?',
      'Wie kann man einen gesunden Umgang damit finden?',
    ],
    samplePresentation: `Heute möchte ich mich dem Thema „Vor- und Nachteile von sozialen Medien“ widmen, weil Plattformen wie Instagram, YouTube oder LinkedIn unseren Alltag inzwischen stark prägen.

Ich selbst nutze soziale Medien vor allem, um mit meiner Familie und Freunden im Ausland in Kontakt zu bleiben, aber auch zum Deutschlernen. Gerade beim Sprachenlernen bieten kurze Videos, Lerngruppen und authentische Beiträge einen enormen Vorteil: Man kann kostenlos und überall mit Muttersprachlern in Kontakt treten und aktuelle Nachrichten verfolgen. Auch beruflich öffnen Netzwerke wertvolle Türen, etwa bei der Jobsuche oder beim fachlichen Austausch.

Auf der anderen Seite dürfen wir die Schattenseiten nicht unterschätzen. Ein großes Problem ist der enorme Zeitverlust: Oft öffnet man eine App nur für fünf Minuten und verliert plötzlich eine ganze Stunde durch endloses Scrollen. Darüber hinaus verbreiten sich Falschmeldungen extrem schnell, und der ständige Vergleich mit perfekt bearbeiteten Fotos kann besonders bei Jugendlichen zu Unzufriedenheit und Leistungsdruck führen. Auch der Schutz persönlicher Daten bleibt ein kritisches Thema.

Für mich persönlich liegt die Lösung in einem bewussten, kontrollierten Umgang. Ich habe zum Beispiel alle unnötigen Benachrichtigungen deaktiviert und mir am Smartphone ein tägliches Zeitlimit eingestellt. Abends lege ich das Handy eine Stunde vor dem Schlafen bewusst weg.

Abschließend lässt sich sagen: Soziale Medien sind ein großartiges Werkzeug, solange wir sie aktiv steuern – und nicht umgekehrt. Vielen Dank fürs Zuhören!`,
  },
  {
    id: 'sp1-ereignis',
    level: 'B1',
    title: 'Ein besonderes Ereignis in meinem Leben',
    subtitle: 'Biografie · Prüfungen, Umzug oder Familienfest',
    bulletPoints: [
      'Was war das für ein Ereignis und wann hat es stattgefunden?',
      'Wie haben Sie sich darauf vorbereitet?',
      'Wie haben Sie den Tag selbst erlebt?',
      'Was hat sich danach für Sie verändert?',
    ],
    samplePresentation: `Ich möchte heute von einem ganz besonderen Ereignis in meinem Leben erzählen, nämlich dem Tag meiner Abschlussprüfung an der Universität. Dieser Tag fand im Juni vor zwei Jahren statt und bedeutet mir bis heute sehr viel, weil ich mehrere Jahre hart darauf hingearbeitet hatte.

Die Wochen vor der Prüfung waren wirklich anstrengend. Ich habe fast jeden Tag in der Bibliothek verbracht, meine Abschlussarbeit immer wieder überarbeitet und die mündliche Präsentation vor Freunden geübt. Am Abend vor dem Termin war ich so nervös, dass ich kaum schlafen konnte und ständig Angst hatte, wichtige Details zu vergessen.

Am Prüfungstag selbst habe ich morgens jedoch tief durchgeatmet und mir gesagt, dass ich mein Bestes gegeben habe. Im Prüfungsraum waren die Professorinnen und Professoren sehr freundlich und stellten faire, interessierte Fragen. Nach zwanzig Minuten Präsentation und einer kurzen Diskussion musste ich kurz draußen warten. Als die Kommission mich wieder hereinrief und mir mit einem Lächeln gratulierte, fiel eine riesige Last von meinen Schultern.

Am Abend habe ich diesen Erfolg gemeinsam mit meiner Familie und meinen engsten Freunden bei einem festlichen Abendessen gefeiert. Durch dieses Erlebnis habe ich viel mehr Selbstvertrauen gewonnen und gelernt, dass sich Ausdauer und Disziplin am Ende wirklich auszahlen. Heute blicke ich mit großem Stolz auf diesen Tag zurück. Vielen Dank für Ihre Aufmerksamkeit!`,
  },
  {
    id: 'sp1-sport-gesundheit',
    level: 'B1',
    title: 'Sport und Gesundheit im Alltag',
    subtitle: 'Lebensstil · Bewegung & Ausgleich',
    bulletPoints: [
      'Welche Sportart machen Sie gerne oder würden Sie gerne ausprobieren?',
      'Warum fällt es vielen Berufstätigen schwer, regelmäßig Sport zu treiben?',
      'Wie wirkt sich Bewegung auf Körper und Geist aus?',
      'Welche kleinen Tipps helfen für mehr Bewegung im Alltag?',
    ],
    samplePresentation: `In meinem kurzen Vortrag geht es um das Thema „Sport und Gesundheit im Alltag“, das für mich persönlich in den letzten Jahren immer wichtiger geworden ist.

Da ich unter der Woche viel Zeit am Schreibtisch und vor dem Computer verbringe, habe ich vor etwa zwei Jahren angefangen, dreimal pro Woche im Park joggen zu gehen. Anfangs fiel es mir schwer, nach einem langen Arbeitstag die Laufschuhe anzuziehen, doch schon nach wenigen Wochen habe ich gemerkt, wie gut mir die frische Luft tut.

Viele Menschen sagen, sie hätten im hektischen Berufsalltag einfach keine Zeit für Sport. Das kann ich gut verstehen, denn nach acht Stunden Arbeit, Einkaufen und Haushalt möchte man sich am liebsten auf dem Sofa ausruhen. Gleichzeitig ist genau dieser Bewegungsmangel oft der Grund für Rückenschmerzen, Müdigkeit und Stress.

Regelmäßige Bewegung stärkt nicht nur Herz und Muskeln, sondern hilft auch enorm dabei, den Kopf freizubekommen. Nach dreißig Minuten Laufen oder Schwimmen fühle ich mich deutlich ausgeglichener und schlafe nachts viel besser.

Man muss dafür gar keinen teuren Fitnessvertrag abschließen. Schon kleine Gewohnheiten machen einen großen Unterschied: die Treppe statt des Aufzugs nehmen, kurze Strecken mit dem Fahrrad fahren oder in der Mittagspause eine Viertelstunde spazieren gehen. Für mich ist Bewegung heute die beste Medizin gegen Alltagsstress. Vielen Dank fürs Zuhören!`,
  },
  {
    id: 'sp1-musik-hobby',
    level: 'B2',
    title: 'Ein Musikinstrument oder eine Sportart, die mich fasziniert',
    subtitle: 'Freizeit · Kreativität & Disziplin',
    bulletPoints: [
      'Welche Sportart oder welches Instrument möchten Sie vorstellen?',
      'Seit wann interessieren Sie sich dafür und wie haben Sie damit begonnen?',
      'Was macht diese Aktivität besonders herausfordernd und zugleich schön?',
      'Welche Rolle spielt sie heute in Ihrem Leben?',
    ],
    samplePresentation: `Heute möchte ich Ihnen gerne ein Musikinstrument vorstellen, das mich schon seit meiner Kindheit fasziniert: die akustische Gitarre.

Mein Interesse begann, als ich ungefähr vierzehn Jahre alt war und einen älteren Cousin bei einem Familienfest spielen hörte. Mich hat sofort begeistert, wie warm der Klang ist und wie man mit einem einzigen tragbaren Instrument fast jedes Lied begleiten kann – egal ob ruhige Balladen, Popmusik oder traditionelle Melodien. Ein Jahr später habe ich mir von meinem ersten gesparten Geld eine einfache gebrauchte Gitarre gekauft und zunächst mit kostenlosen Online-Videos geübt.

Ehrlich gesagt waren die ersten Monate gar nicht so leicht. Die Fingerkuppen taten anfangs weh und der schnelle Wechsel zwischen verschiedenen Akkorden erforderte sehr viel Geduld. Doch genau diese Herausforderung macht für mich den Reiz aus: Sobald man ein schwieriges Stück nach wochenlangem Üben endlich flüssig spielen kann, ist das Erfolgsgefühl unbeschreiblich.

Heute spiele ich zwar nicht professionell, aber das Gitarrespielen ist für mich der perfekte Ausgleich zu Arbeit und Lernen. Wenn ich abends zwanzig Minuten spiele, kann ich vollständig abschalten und neue Energie tanken. Außerdem verbindet Musik Menschen auf der ganzen Welt – selbst wenn man nicht dieselbe Sprache spricht, versteht man sich über eine gemeinsame Melodie sofort.

Deshalb kann ich jedem nur empfehlen, einmal ein Instrument auszuprobieren, egal in welchem Alter. Vielen Dank für Ihre Aufmerksamkeit!`,
  },
  {
    id: 'sp1-fremdsprachen',
    level: 'B2',
    title: 'Fremdsprachen lernen in einer globalisierten Welt',
    subtitle: 'Bildung · Beruf & interkulturelle Kompetenz',
    bulletPoints: [
      'Welche Sprachen sprechen Sie und wie lernen Sie aktuell Deutsch?',
      'Warum sind Fremdsprachen heute beruflich und privat so wichtig?',
      'Welche Lernmethoden funktionieren Ihrer Erfahrung nach am besten?',
      'Werden Übersetzungs-Apps das Sprachenlernen in Zukunft ersetzen?',
    ],
    samplePresentation: `Mein Thema heute lautet „Fremdsprachen lernen in einer globalisierten Welt“ – ein Thema, das uns alle hier im Prüfungsraum direkt betrifft.

Ich selbst bin zweisprachig mit Arabisch und Französisch aufgewachsen, habe in der Schule Englisch gelernt und beschäftige mich nun seit anderthalb Jahren intensiv mit der deutschen Sprache. Für mich ist Deutsch nicht nur ein Schlüssel für Studium und Beruf in Deutschland, sondern auch eine spannende Möglichkeit, eine neue Kultur, Geschichte und Denkweise aus erster Hand zu verstehen.

In einer vernetzten Arbeitswelt öffnen Fremdsprachen enorme Chancen. Internationale Unternehmen suchen gezielt Fachkräfte, die sicher mit Kunden und Partnern aus verschiedenen Ländern kommunizieren können. Doch auch im privaten Alltag bereichert jede neue Sprache unser Leben: Auf Reisen kommt man viel leichter mit Einheimischen ins Gespräch, und man kann Bücher oder Filme im Original genießen.

Aus meiner Erfahrung lernt man eine Sprache nicht nur durch Grammatiktabellen, sondern vor allem durch tägliche Praxis: Podcasts hören, regelmäßig kurze Texte schreiben, laut mitsprechen und keine Angst vor Fehlern haben.

Oft wird gefragt, ob moderne Übersetzungs-Apps das Lernen bald überflüssig machen. Ich glaube das nicht. Technik kann im Notfall helfen, aber echtes Vertrauen, Humor und menschliche Nähe entstehen nur, wenn man direkt in der Sprache seines Gegenübers spricht. Vielen Dank fürs Zuhören!`,
  },
];

// ======================== TEIL 2: DISKUSSION (6 Themen + Redemittel-Box) ========================
export const TELC_SPEAKING_PART2_TOPICS: TelcSpeakingPart2Topic[] = [
  {
    id: 'sp2-studium-kostenlos',
    level: 'B2',
    title: 'Soll das Studium kostenlos bleiben?',
    impulseText:
      'In Deutschland ist ein Erststudium an staatlichen Universitäten derzeit weitgehend gebührenfrei. Kritiker argumentieren, dass Hochschulen dringend mehr Geld für moderne Labore, kleinere Seminare und bessere Betreuung bräuchten – und schlagen moderate Studiengebühren vor. Befürworter der Gebührenfreiheit warnen hingegen, dass Studiengebühren junge Menschen aus einkommensschwächeren Familien vom Studium abhalten würden.',
    proArguments: [
      'Chancengleichheit: Bildung darf nicht vom Einkommen der Eltern abhängen.',
      'Gut ausgebildete Fachkräfte zahlen später höhere Steuern und stärken die Wirtschaft.',
      'Studierende können sich auf ihr Studium konzentrieren statt hohe Kreditschulden anzuhäufen.',
    ],
    contraArguments: [
      'Viele Universitäten sind unterfinanziert, Hörsäle sind voll und Gebäude sanierungsbedürftig.',
      'Studiengebühren könnten zu schnellerem, zielgerichteterem Studieren motivieren.',
      'Sozial verträgliche Modelle mit Stipendien und Rückzahlung erst nach Berufseinstieg sind denkbar.',
    ],
  },
  {
    id: 'sp2-autofreie-innenstadt',
    level: 'B2',
    title: 'Verbot von Autos in Innenstädten?',
    impulseText:
      'Immer mehr europäische Metropolen sperren ihre historischen Stadtzentren für private Pkw. Ziel ist es, Luftverschmutzung, Verkehrslärm und Staus drastisch zu reduzieren und mehr Platz für Cafés, Bäume, Fußgänger und Radwege zu schaffen. Einzelhändler und Pendler aus dem Umland befürchten jedoch Umsatzverluste und lange Anfahrtswege.',
    proArguments: [
      'Deutlich bessere Luftqualität, weniger Lärm und höhere Sicherheit für Kinder und Radfahrer.',
      'Mehr Lebensqualität: Parkplätze können in Grünflächen, Spielplätze und Außengastronomie verwandelt werden.',
      'Stärkt den Ausbau von Bussen, Bahnen und Carsharing.',
    ],
    contraArguments: [
      'Handwerker, Lieferdienste sowie ältere oder mobilitätseingeschränkte Menschen sind oft auf ein Fahrzeug angewiesen.',
      'Ohne günstigen und pünktlichen Nahverkehr im Umland werden Pendler benachteiligt.',
      'Geschäfte in der Innenstadt befürchten Kundenverlust an Einkaufszentren am Stadtrand.',
    ],
  },
  {
    id: 'sp2-homeoffice',
    level: 'B2',
    title: 'Homeoffice als dauerhaftes Arbeitsmodell?',
    impulseText:
      'Seit einigen Jahren arbeiten Millionen Beschäftigte regelmäßig von zu Hause aus. Während viele Arbeitnehmer die eingesparte Pendelzeit und ruhige Arbeitsatmosphäre schätzen, fordern einige große Unternehmen wieder mehr Präsenzpflicht im Büro, um Teamgeist, Kreativität und die Einarbeitung neuer Kolleginnen und Kollegen zu sichern.',
    proArguments: [
      'Spart täglich viel Pendelzeit, Fahrtkosten und CO₂-Emissionen.',
      'Bessere Vereinbarkeit von Familie, Pflegeaufgaben und Beruf.',
      'Ungestörtes, konzentriertes Arbeiten ohne Großraumbüro-Lärm.',
    ],
    contraArguments: [
      'Der persönliche Austausch und der Zusammenhalt im Team leiden langfristig.',
      'Grenzen zwischen Arbeitszeit und Freizeit verschwimmen leichter (ständige Erreichbarkeit).',
      'Nicht jeder hat zu Hause einen ruhigen, ergonomischen Arbeitsplatz.',
    ],
  },
  {
    id: 'sp2-handyverbot-schule',
    level: 'B1',
    title: 'Handyverbot an Schulen?',
    impulseText:
      'An vielen Schulen wird heftig darüber diskutiert, ob Smartphones auf dem gesamten Schulgelände verboten werden sollten. Lehrkräfte beobachten, dass Kinder in den Pausen kaum noch miteinander reden und im Unterricht häufig abgelenkt sind. Andere betonen hingegen, dass Schüler den verantwortungsvollen Umgang mit digitalen Geräten gerade in der Schule lernen müssten.',
    proArguments: [
      'Weniger Ablenkung im Unterricht und höhere Konzentrationsfähigkeit.',
      'Mehr echte Gespräche, Bewegung und gemeinsames Spielen auf dem Schulhof.',
      'Reduziert Cybermobbing und heimliche Fotoaufnahmen während der Schulzeit.',
    ],
    contraArguments: [
      'Ein striktes Verbot bringt Kindern keinen sinnvollen, kritischen Umgang mit Medien bei.',
      'Smartphones können gezielt für Recherchen, Lern-Apps oder Wörterbücher eingesetzt werden.',
      'Eltern möchten im Notfall oder bei Ausfall des Schulbusses erreichbar bleiben.',
    ],
  },
  {
    id: 'sp2-sonntags-oeffnung',
    level: 'B1',
    title: 'Sollen Geschäfte auch sonntags geöffnet sein?',
    impulseText:
      'In Deutschland bleiben Supermärkte und Kaufhäuser sonntags grundsätzlich geschlossen. Viele Berufstätige wünschen sich mehr Flexibilität beim Einkaufen am Wochenende, so wie es in vielen anderen Ländern üblich ist. Gewerkschaften und Familienverbände verteidigen den freien Sonntag jedoch als wichtigen gemeinsamen Ruhetag für alle.',
    proArguments: [
      'Berufstätige mit langen Arbeitszeiten könnten entspannter einkaufen statt samstags im Gedränge.',
      'Stärkt den lokalen Einzelhandel gegenüber dem rund um die Uhr offenen Online-Handel.',
      'Schafft zusätzliche bezahlte Arbeitsmöglichkeiten, z. B. für Studierende mit Sonntagszuschlag.',
    ],
    contraArguments: [
      'Verkaufspersonal hat weniger gemeinsame freie Zeit mit Familie und Freunden.',
      'Der Sonntag als ruhiger Erholungstag ohne Konsumdruck ist ein wertvolles Kulturgut.',
      'Kleine Familienbetriebe könnten sich zusätzliche Personalkosten kaum leisten.',
    ],
  },
  {
    id: 'sp2-soziales-jahr',
    level: 'B2',
    title: 'Ein verpflichtendes soziales Jahr nach der Schule?',
    impulseText:
      'Angesichts des Personalmangels in Krankenhäusern, Pflegeheimen und sozialen Einrichtungen schlagen einige Politiker vor, ein verpflichtendes soziales Jahr für alle Schulabgänger einzuführen. Befürworter sehen darin eine große Chance für gesellschaftlichen Zusammenhalt, während Kritiker vor einem Zwangseingriff in die persönliche Lebensplanung warnen.',
    proArguments: [
      'Junge Menschen sammeln wertvolle Lebenserfahrung und lernen Empathie und Verantwortung.',
      'Hilft bei der Berufsorientierung vor Studium oder Ausbildung.',
      'Stärkt den Zusammenhalt zwischen verschiedenen Generationen und sozialen Gruppen.',
    ],
    contraArguments: [
      'Pflichtdienste greifen stark in die persönliche Freiheit junger Erwachsener ein.',
      'Verzögert den Einstieg in Ausbildung oder Studium um ein ganzes Jahr.',
      'Professioneller Fachkräftemangel in der Pflege lässt sich nicht durch ungelernte Pflichtkräfte lösen.',
    ],
  },
];

export const TELC_SPEAKING_REDEMITTEL: TelcSpeakingRedemittelGroup[] = [
  {
    id: 'rm-meinung',
    title: 'Eigene Meinung äußern',
    phrases: [
      'Meiner Meinung / Ansicht nach sollte man …',
      'Ich bin fest davon überzeugt, dass …',
      'Auf der einen Seite sehe ich …, auf der anderen Seite darf man nicht vergessen, dass …',
      'Aus meiner persönlichen Erfahrung kann ich sagen, dass …',
    ],
  },
  {
    id: 'rm-zustimmen',
    title: 'Zustimmen & Bestärken',
    phrases: [
      'Da stimme ich dir vollkommen zu!',
      'Das ist ein wirklich wichtiges Argument, das ich genauso sehe.',
      'Genau diesen Punkt halte ich auch für entscheidend, denn …',
      'Du hast absolut recht – außerdem könnte man noch ergänzen, dass …',
    ],
  },
  {
    id: 'rm-widersprechen',
    title: 'Höflich widersprechen',
    phrases: [
      'Ich verstehe deinen Standpunkt gut, aber ich sehe das etwas anders.',
      'Da bin ich anderer Meinung, weil …',
      'Das mag zwar stimmen, jedoch sollten wir auch bedenken, dass …',
      'Einerseits hast du recht, andererseits gibt es dabei das Problem, dass …',
    ],
  },
  {
    id: 'rm-nachfragen',
    title: 'Nachfragen, Abwägen & Kompromiss finden',
    phrases: [
      'Wie siehst du das? Welche Erfahrungen hast du damit gemacht?',
      'Könnten wir nicht einen Mittelweg finden, zum Beispiel …?',
      'Wenn man alle Vor- und Nachteile abwägt, komme ich zu dem Schluss, dass …',
      'Darf ich kurz nachfragen, was du genau mit … meinst?',
    ],
  },
];

// ======================== TEIL 3: GEMEINSAM ETWAS PLANEN (6 Aufgaben + Dialogbeispiele) ========================
export const TELC_SPEAKING_PART3_TASKS: TelcSpeakingPart3Task[] = [
  {
    id: 'sp3-abschiedsfest',
    level: 'B2',
    title: 'Abschiedsfest für den Deutschkurs organisieren',
    scenario:
      'Ihr intensiver Deutschkurs geht nach sechs Monaten erfolgreich zu Ende. Gemeinsam mit Ihrer Gesprächspartnerin / Ihrem Gesprächspartner planen Sie ein schönes Abschiedsfest für die ganze Gruppe (16 Teilnehmende) und Ihre Kursleiterin.',
    guideQuestions: [
      'Wann und wo soll das Fest stattfinden (Kursraum, Park, Restaurant)?',
      'Was gibt es zu essen und zu trinken (internationales Buffet, Einkauf, Kosten)?',
      'Welches kleine Programm oder Abschiedsgeschenk für die Lehrerin planen Sie?',
      'Wer übernimmt welche Aufgaben bei Einladung, Musik und Aufräumen?',
    ],
    sampleDialogue: [
      {
        speaker: 'A',
        name: 'Prüfling A (Salma)',
        text: 'Hallo Amir! Schön, dass wir kurz Zeit haben, unser Abschiedsfest für den Deutschkurs zu planen. Unser letzter Unterrichtstag ist ja schon am nächsten Freitag. Was meinst du: Sollen wir direkt am Freitagabend feiern oder lieber am Samstag?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Amir)',
        text: 'Ich finde Freitagabend ab 18 Uhr eigentlich am besten, weil viele am Samstag schon Familienpläne haben oder verreisen. Wo könnten wir denn feiern? Im Restaurant wird es für sechzehn Personen vielleicht etwas teuer, oder?',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Salma)',
        text: 'Da hast du völlig recht. Ich habe gestern schon im Sekretariat gefragt: Wir dürfen den großen Aufenthaltsraum mit der kleinen Terrasse an der Sprachschule kostenlos nutzen, wenn wir danach ordentlich aufräumen. Wie klingt das für dich?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Amir)',
        text: 'Das ist eine großartige Idee! Dann könnten wir ein internationales Buffet machen, bei dem jeder eine Spezialität aus seinem Heimatland mitbringt. Ich kümmere mich gerne um die Getränke, Becher und Servietten – wir könnten einfach von jedem drei Euro einsammeln.',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Salma)',
        text: 'Perfekt! Und was schenken wir unserer Lehrerin Frau Klein als Dankeschön? Ich dachte an einen schönen Blumenstrauß und ein Fotoalbum mit Bildern aus unserem Kurs, in das jeder ein paar persönliche Zeilen auf Deutsch schreibt.',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Amir)',
        text: 'Die Idee mit dem Fotoalbum finde ich wunderbar! Ich kann eine kleine Musik-Playlist vorbereiten und morgen in der Kursgruppe eine Liste herumgeben, damit wir wissen, wer welches Gericht mitbringt. Und nach dem Fest helfen wir alle zwanzig Minuten beim Aufräumen. Abgemacht?',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Salma)',
        text: 'Abgemacht! Dann besorge ich heute Nachmittag das Album und schreibe allen heute Abend in unserer Chatgruppe. Das wird bestimmt ein toller Abend!',
      },
    ],
  },
  {
    id: 'sp3-ausflug-besuch',
    level: 'B2',
    title: 'Ausflug für Besuch aus Deutschland planen',
    scenario:
      'Eine Gruppe von fünf Freunden aus einer deutschen Partnerstadt besucht Sie am kommenden Wochenende zum ersten Mal. Planen Sie gemeinsam einen abwechslungsreichen Tagesausflug für den Samstag.',
    guideQuestions: [
      'Wann treffen Sie die Gäste und welches Verkehrsmittel nutzen Sie?',
      'Welche kulturellen Sehenswürdigkeiten oder Naturziele möchten Sie zeigen?',
      'Wo essen Sie gemeinsam zu Mittag und abends (Budget, vegetarische Optionen)?',
      'Welche Schlechtwetter-Alternative halten Sie bereit?',
    ],
    sampleDialogue: [
      {
        speaker: 'A',
        name: 'Prüfling A (Youssef)',
        text: 'Hallo Lina, am Samstag kommen endlich unsere fünf Freunde aus Köln zu Besuch! Lass uns schnell einen schönen Tagesausflug planen, damit sie möglichst viel von unserer Stadt und Umgebung sehen. Um wie viel Uhr sollten wir starten?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Lina)',
        text: 'Ich schlage vor, wir treffen uns um 9:30 Uhr nach dem Frühstück am zentralen Platz. Dann sind alle ausgeschlafen und wir haben den ganzen Tag vor uns. Sollen wir mit öffentlichen Verkehrsmitteln fahren oder einen kleinen Kleinbus mieten?',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Youssef)',
        text: 'Innerhalb der Altstadt sind wir zu Fuß und mit der Straßenbahn am flexibelsten, und für den Nachmittagsausflug an die Küste könnten wir zusammen zwei Taxis teilen – das ist günstig und unkompliziert. Vormittags könnten wir zuerst die historische Altstadt und das Stadtmuseum besuchen.',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Lina)',
        text: 'Super Vorschlag! Gegen 13 Uhr haben sicher alle Hunger. Ich kenne ein gemütliches traditionelles Restaurant in der Nähe des Marktes, das sowohl lokale Spezialitäten als auch leckere vegetarische Gerichte anbietet – schließlich isst Lukas kein Fleisch. Ich kann dort gerne einen Tisch für sieben Personen reservieren.',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Youssef)',
        text: 'Sehr aufmerksam von dir! Nach dem Mittagessen fahren wir dann an die Promenade für einen Spaziergang am Meer und trinken gemeinsam Kaffee. Falls es wider Erwarten regnen sollte, könnten wir stattdessen die große Markthalle und eine traditionelle Kunstgalerie besuchen.',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Lina)',
        text: 'Das klingt nach einem rundum gelungenen Plan mit perfekter Schlechtwetter-Alternative. Ich reserviere heute das Restaurant und du schickst unseren Gästen das kleine Tagesprogramm per WhatsApp – einverstanden?',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Youssef)',
        text: 'Einverstanden, das mache ich direkt heute Abend!',
      },
    ],
  },
  {
    id: 'sp3-kochabend',
    level: 'B1',
    title: 'Gemeinsamen internationalen Kochabend organisieren',
    scenario:
      'Sie möchten am kommenden Wochenende mit sechs Freundinnen und Freunden einen internationalen Kochabend veranstalten, bei dem zusammen ein Drei-Gänge-Menü gekocht wird.',
    guideQuestions: [
      'Bei wem kochen Sie und wann geht es los?',
      'Welche Vorspeise, welches Hauptgericht und welches Dessert stehen auf dem Plan?',
      'Wer kauft die Zutaten ein und wie teilen Sie die Kosten fair auf?',
      'Welche Musik oder Aktivität sorgt für gute Stimmung?',
    ],
    sampleDialogue: [
      {
        speaker: 'A',
        name: 'Prüfling A (Nadia)',
        text: 'Hey Karim, hast du schon Ideen für unseren internationalen Kochabend am Samstag? Wir sind insgesamt acht Personen – meine Küche ist leider ziemlich klein. Könnten wir vielleicht bei dir kochen?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Karim)',
        text: 'Klar, sehr gerne! Meine Küche hat eine große Arbeitsplatte und einen langen Esstisch im Wohnzimmer. Wollen wir um 17 Uhr anfangen, damit wir ganz entspannt gegen 19:30 Uhr essen können?',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Nadia)',
        text: '17 Uhr ist perfekt! Was sollen wir denn kochen? Als Vorspeise könnten wir eine frische marokkanische Gemüsesuppe machen, als Hauptgericht eine große Gemüse-Lasagne – dann können auch unsere vegetarischen Freunde problemlos mitessen – und zum Nachtisch Tiramisu.',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Karim)',
        text: 'Das klingt köstlich! Ich übernehme am Samstagvormittag den Großeinkauf im Supermarkt und auf dem Wochenmarkt. Wenn ich den Kassenbon aufhebe, können wir den Gesamtbetrag am Abend einfach durch acht teilen.',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Nadia)',
        text: 'Super fair! Dann kümmere ich mich um die Getränke und bringe eine bunte Musik-Playlist mit. Sollen wir am Freitagabend noch kurz die Einkaufsliste abgleichen?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Karim)',
        text: 'Ja, unbedingt! Ich rufe dich morgen um 18 Uhr kurz an. Ich freue mich schon riesig auf Samstag!',
      },
    ],
  },
  {
    id: 'sp3-infotag-studierende',
    level: 'B2',
    title: 'Infotag für neue internationale Studierende planen',
    scenario:
      'Ihre Hochschule hat Sie gebeten, einen halbtägigen Willkommens- und Infotag für 30 neue internationale Studienanfänger zu organisieren, damit diese sich schnell zurechtfinden.',
    guideQuestions: [
      'Welche wichtigen Themen müssen unbedingt erklärt werden (Anmeldung, Wohnen, Bibliothek)?',
      'Wie gestalten Sie die Campusführung und das gegenseitige Kennenlernen?',
      'Wie organisieren Sie Verpflegung und Informationsmaterialien?',
      'Wie verteilen Sie die Aufgaben im Organisationsteam?',
    ],
    sampleDialogue: [
      {
        speaker: 'A',
        name: 'Prüfling A (Hana)',
        text: 'Hallo Tariq, wir sollen ja den Willkommenstag für die dreißig neuen internationalen Studierenden am Montag organisieren. Was denkst du, was am Anfang am wichtigsten für sie ist?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Tariq)',
        text: 'Aus meiner eigenen Erfahrung brauchen die Neuen vor allem praktische Orientierung: Wie funktioniert die Anmeldung beim Bürgeramt, wo bekommt man den Bibliotheksausweis und wie erstellt man seinen Stundenplan im Online-Portal?',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Hana)',
        text: 'Absolut! Wir könnten um 10 Uhr im Hörsaal mit einer kompakten 45-minütigen Einführung beginnen und danach eine geführte Campus-Tour in drei kleinen Zehnergruppen machen. So traut sich jeder, Fragen zu stellen.',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Tariq)',
        text: 'Gute Idee! Im Anschluss um 12:30 Uhr könnten wir in der Cafeteria ein kleines Kennenlern-Picknick mit Brezeln, Obst und Kaffee anbieten. Das Studentenwerk hat uns dafür sogar ein kleines Budget zugesagt.',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Hana)',
        text: 'Perfekt! Dann gestalte ich eine übersichtliche Checkliste mit allen wichtigen Adressen und QR-Codes zum Ausdrucken, und du organisierst die beiden weiteren Helfer für die Gruppenführungen sowie die Verpflegung. Passt das?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Tariq)',
        text: 'Passt hervorragend! Lass uns am Freitag um 14 Uhr noch eine kurze Generalprobe machen, damit am Montag alles reibungslos läuft.',
      },
    ],
  },
  {
    id: 'sp3-kollegen-ausflug',
    level: 'B2',
    title: 'Wochenendausflug mit Arbeitskollegen planen',
    scenario:
      'Ihre Abteilung (12 Personen) möchte einen gemeinsamen Betriebsausflug am Samstag unternehmen, um den Teamzusammenhalt zu stärken. Planen Sie gemeinsam den Ablauf.',
    guideQuestions: [
      'Welches Ziel passt für Kolleginnen und Kollegen jeden Alters (sportlich vs. entspannt)?',
      'Wie organisieren Sie die gemeinsame An- und Rückreise?',
      'Welche gemeinsame Aktivität fördert den Teamgeist?',
      'Wie halten Sie das Budget der Firma ein?',
    ],
    sampleDialogue: [
      {
        speaker: 'A',
        name: 'Prüfling A (Mehdi)',
        text: 'Hallo Sandra, wir haben ja die Aufgabe bekommen, den Betriebsausflug unserer Abteilung zu organisieren. Da bei uns sowohl sehr sportliche als auch ältere Kolleginnen dabei sind, sollten wir ein Ziel wählen, das allen Spaß macht. Hast du eine Idee?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Sandra)',
        text: 'Wie wäre es mit einer gemütlichen Schifffahrt auf dem Rhein bis zu einem schönen Weingut oder einem Ausflug an den großen See mit einem leichten Spaziergang und gemeinsamem Picknick? Eine schwere Bergwanderung wäre für manche sicher zu anstrengend.',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Mehdi)',
        text: 'Die Schifffahrt finde ich genial! Auf dem Deck kann man sich entspannt unterhalten, und am Zielort könnten wir eine kleine Stadtrallye in gemischten Dreierteams machen – das stärkt den Teamgeist enorm und ist für alle machbar.',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Sandra)',
        text: 'Das gefällt mir richtig gut! Für die Anfahrt zum Schiffsanleger können wir einfach Gruppentickets für die Regionalbahn buchen. Mit dem Firmenbudget von 50 Euro pro Person decken wir sowohl Zug, Schiff als auch das gemeinsame Mittagessen locker ab.',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Mehdi)',
        text: 'Wunderbar. Dann prüfe ich heute die genauen Abfahrtszeiten und Gruppenpreise der Reederei, und du schickst eine kurze Umfrage wegen Allergien und Essenswünschen ans Team. Deal?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Sandra)',
        text: 'Deal! Am Mittwoch vergleichen wir kurz die Rückmeldungen und machen alles fest.',
      },
    ],
  },
  {
    id: 'sp3-nachbarschaftsfest',
    level: 'B1',
    title: 'Nachbarschaftsfest im Wohnviertel organisieren',
    scenario:
      'In Ihrem Wohnhaus wohnen viele neue Familien, Studierende und ältere Menschen, die sich kaum kennen. Sie möchten gemeinsam ein kleines Sommerfest im Innenhof organisieren.',
    guideQuestions: [
      'Wie informieren und laden Sie alle Nachbarinnen und Nachbarn ein?',
      'Was brauchen Sie an Tischen, Stühlen, Essen und Getränken?',
      'Welche Angebote gibt es für Kinder und ältere Bewohner?',
      'Wie stellen Sie sicher, dass die Hausordnung (Ruhezeiten) eingehalten wird?',
    ],
    sampleDialogue: [
      {
        speaker: 'A',
        name: 'Prüfling A (Amina)',
        text: 'Hallo Lukas, ich finde es eine super Idee, im Juli ein kleines Nachbarschaftsfest im Innenhof zu machen! Zuerst sollten wir aber die Hausverwaltung fragen, ob das in Ordnung ist, oder?',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Lukas)',
        text: 'Auf jeden Fall! Wenn wir das Fest am Samstagnachmittag von 15 bis 21 Uhr planen, halten wir die Nachtruhe ab 22 Uhr problemlos ein. Ich rufe morgen früh direkt bei der Verwaltung an.',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Amina)',
        text: 'Prima! Dann gestalte ich einen freundlichen Aushang für das Treppenhaus – vielleicht sogar kurz auf Deutsch, Englisch und Arabisch, damit sich wirklich alle im Haus willkommen fühlen. Jeder könnte einen kleinen Salat, Kuchen oder Getränke mitbringen.',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Lukas)',
        text: 'Sehr schöne Idee! Ich habe noch zwei Klapptische im Keller, und einige Nachbarn können bestimmt Gartenstühle für die älteren Bewohner mitbringen. Für die Kinder könnten wir Straßenkreide und ein paar Ballspiele bereitlegen.',
      },
      {
        speaker: 'A',
        name: 'Prüfling A (Amina)',
        text: 'Perfekt! Und um 21 Uhr räumen wir gemeinsam auf, damit der Hof wieder sauber ist. Lass uns den Zettel direkt nach dem OK der Verwaltung am Freitag aufhängen.',
      },
      {
        speaker: 'B',
        name: 'Prüfling B (Lukas)',
        text: 'Genau so machen wir es! Das wird die Stimmung im Haus bestimmt total verbessern.',
      },
    ],
  },
];
