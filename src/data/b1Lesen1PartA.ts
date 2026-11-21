import type { Lesen1Exercise } from '../types/exam';
import { makeB1Lesen1 } from './b1LesenHelpers';

export const B1_LESEN1_PART_A: Lesen1Exercise[] = [
  makeB1Lesen1('b1-l1-petra-jennifer', 'PETRA/JENNIFER', {
    texts: [
      {
        content:
          'Wenn Familien größer werden oder Rentnerinnen und Rentner nach dem Auszug der Kinder eine kleinere Wohnung suchen, finden sie auf dem klassischen Wohnungsmarkt oft nur schwer ein passendes Angebot zu bezahlbaren Preisen. Viele bleiben deshalb notgedrungen in einer Wohnung, die längst nicht mehr zu ihrer Lebenssituation passt.\n\nEine neue städtische Online-Tauschbörse bringt nun genau diese Mieterinnen und Mieter direkt miteinander ins Gespräch. Wer eine Vierzimmerwohnung gegen zwei Zimmer im Erdgeschoss tauschen möchte, erstellt ein kurzes Profil mit Lage, Zimmerzahl und Miete. Mit Unterstützung kommunaler Wohnungsbaugesellschaften haben bereits über zweihundert Haushalte unkompliziert getauscht.',
        correct: 'Neues Online-Portal hilft beim schnellen Wohnungstausch',
        explanation: 'Text 1 beschreibt eine digitale Börse für direkten Wohnungstausch.',
      },
      {
        content:
          'Wer eine neue Sprache lernt, kennt die Grammatikregeln oft schon gut, fühlt sich im freien Gespräch aber noch unsicher. Im Stadtteilzentrum öffnet deshalb jeden Mittwochnachmittag ab sechzehn Uhr ein offenes Sprachcafé für alle Nachbarinnen und Nachbarn aus der Umgebung.\n\nBei frisch aufgebrühtem Tee, Kaffee und Gebäck sprechen Deutschlernende und Muttersprachler an kleinen Tischen ganz ungezwungen über Alltagsthemen wie Kochen, Arbeit oder Ausflüge in der Region. Niemand verteilt Noten oder unterbricht jeden kleinen Fehler sofort. Eine Anmeldung im Voraus ist nicht erforderlich, und der Besuch kostet nichts.',
        correct: 'Sprachcafé im Bürgerhaus lädt jeden Mittwoch zum Üben ein',
        explanation: 'Text 2 beschreibt ein offenes, kostenloses Sprachcafé.',
      },
      {
        content:
          'Wenn der Toaster morgens nicht mehr warm wird oder die Kaffeemaschine plötzlich tropft, landet das Gerät aus Bequemlichkeit häufig direkt auf dem Wertstoffhof. Dabei steckt hinter dem Defekt oft nur ein lockeres Kabel, eine durchgebrannte Sicherung oder eine verschlissene Dichtung für wenige Cent.\n\nJeden ersten Samstag im Monat öffnen deshalb ehrenamtliche Elektriker und geschickte Rentner im Gemeindehaus ihre Werkzeugkisten. Gemeinsam mit den Besucherinnen suchen sie nach dem Fehler und erklären jeden Handgriff genau. Über siebzig Prozent der mitgebrachten Küchengeräte funktionieren nach einer halben Stunde wieder einwandfrei und ersparen viel Elektroschrott.',
        correct: 'Reparatur-Treff rettet alte Küchengeräte vor dem Müll',
        explanation: 'Text 3 handelt von der gemeinsamen Reparatur defekter Haushaltsgeräte.',
      },
      {
        content:
          'In vielen Ausstellungen mussten Besucherinnen früher an der Kasse ein schweres Leihgerät abholen, einen Ausweis als Pfand hinterlegen und Nummern auf kleinen Tasten eintippen. Im neu gestalteten Heimatmuseum liegen solche Kunststoffgeräte seit diesem Monat jedoch nicht mehr aus.\n\nStattdessen scannen Gäste einfach direkt am Eingang oder vor den einzelnen Vitrinen einen kleinen Code mit der Kamera ihres eigenen Smartphones. Sofort starten verständliche Hörbeiträge auf Deutsch, Englisch oder in leichter Sprache, ergänzt durch historische Fotos und kurze Interviews mit Zeitzeugen. Für Menschen ohne eigenes Handy liegen an der Information weiterhin einige Leihgeräte bereit.',
        correct: 'Museum bietet kostenlosen Audioguide auf dem eigenen Smartphone',
        explanation: 'Text 4 erklärt die Nutzung des eigenen Smartphones als Audioguide.',
      },
      {
        content:
          'Für Krankenschwestern, Busfahrer und Bäckerinnen beginnt die Frühschicht häufig schon vor sechs Uhr morgens, während herkömmliche Kindertagesstätten erst um sieben oder acht Uhr ihre Türen öffnen. Viele Familien standen deshalb jahrelang vor großen organisatorischen Problemen im Berufsalltag.\n\nDie städtische Kita „Sonnenschein“ reagiert nun auf diese Rückmeldungen und erweitert ab Herbst ihr Betreuungsangebot deutlich: Bereits ab 5:30 Uhr nehmen zwei Erzieherinnen erste Kinder in einer ruhigen Frühstücksgruppe auf, und abends schließt die Einrichtung erst um 19:00 Uhr. Dank zusätzlicher Stellen bleibt die gewohnte Gruppengröße dabei unverändert klein.',
        correct: 'Kindergarten verlängert Öffnungszeiten für Schichtarbeiter',
        explanation: 'Text 5 beschreibt frühere und längere Betreuungszeiten für Berufstätige.',
      },
    ],
    distractors: [
      'Bäckereien schließen am Sonntag für immer',
      'Schüler pflanzen über fünfhundert Obstbäume am Stadtrand',
      'Straßenbahnen fahren nachts im Fünf-Minuten-Takt',
      'Hunde dürfen in Zügen ab sofort kostenlos fahren',
      'Wochenmarkt akzeptiert nur noch Münzgeld',
    ],
  }),
  makeB1Lesen1('b1-l1-eva-iris', 'EVA/IRIS', {
    texts: [
      {
        content:
          'Wer acht Stunden täglich konzentriert vor dem Bildschirm sitzt, merkt am Nachmittag oft ein unangenehmes Ziehen im Nacken und im unteren Rücken. Viele Angestellte glauben, ein besonders teurer Bürostuhl allein könne diese Beschwerden verhindern – doch die einseitige Haltung bleibt das Hauptproblem.\n\nPhysiotherapeutinnen raten deshalb zu einer simplen Routine: Ein kleiner Wecker erinnert jede Stunde daran, für drei Minuten aufzustehen, die Schultern zu kreisen und beim Telefonieren ein paar Schritte durch den Flur zu gehen. Schon diese kurzen Unterbrechungen fördern die Durchblutung und beugen schmerzhaften Verspannungen zuverlässig vor.',
        correct: 'Kurze Bewegungspausen im Büro beugen Rückenschmerzen vor',
        explanation: 'Text 1 empfiehlt regelmäßige Bewegungspausen bei Büroarbeit.',
      },
      {
        content:
          'Viele Erwachsene haben als Kind nie richtig schwimmen gelernt oder meiden bis heute jedes Becken, in dem sie nicht sofort mit den Füßen den Boden berühren können. Aus Scham wagen sich Betroffene im Sommer oft kaum ins Freibad oder bleiben am Rand stehen.\n\nIn einem neuen Kursangebot des Stadtbades üben erwachsene Anfängerinnen und Anfänger in geschützter Atmosphäre mit maximal sechs Personen. Ohne Zuschauer lernen sie im brusttiefen Wasser zunächst ruhiges Ausatmen, sicheres Gleiten und erste Schwimmzüge. Nach zehn Abenden trauen sich die meisten Teilnehmerinnen endlich entspannt ins tiefere Becken.',
        correct: 'Schwimmkurse für Erwachsene helfen gegen Angst vor tiefem Wasser',
        explanation: 'Text 2 stellt Schwimmkurse speziell für erwachsene Anfänger vor.',
      },
      {
        content:
          'Nicht jeder Mensch möchte für regelmäßiges Training sofort einen teuren Jahresvertrag in einem Fitnessstudio unterschreiben. Im weitläufigen Stadtpark entlang des Seewegs stehen seit Anfang Mai zehn robuste, wetterfeste Trainingsgeräte aus Edelstahl für alle Generationen bereit.\n\nAn den Stationen lassen sich Beine, Rücken, Arme und Gleichgewicht allein mit dem eigenen Körpergewicht kräftigen. Große Tafeln mit leicht verständlichen Zeichnungen erklären jede Übung für Anfänger und Geübte. Ob frühmorgens vor der Arbeit oder beim Nachmittagsspaziergang – jeder Parkbesucher kann die Anlagen völlig kostenlos und ohne Mitgliedschaft nutzen.',
        correct: 'Stadtpark eröffnet kostenlose Fitnessgeräte unter freiem Himmel',
        explanation: 'Text 3 beschreibt frei zugängliche Outdoor-Trainingsgeräte.',
      },
      {
        content:
          'Wer sich abends lange im Bett hin und her wälzt, sucht den Grund häufig bei beruflichem Stress oder einem zu späten Abendessen. Dabei spielen Temperatur und Helligkeit im eigenen Schlafzimmer für eine erholsame Nachtruhe eine überraschend große Rolle.\n\nSchlafmediziner empfehlen, den Raum tagsüber nicht zu stark aufzuheizen und abends vor dem Zubettgehen zehn Minuten lang kräftig querzulüften, idealerweise auf angenehme sechzehn bis achtzehn Grad. Zudem sollten grelle Straßenlaternen mit dichten Vorhängen abgeschirmt und blinkende Ladegeräte ausgesteckt werden, damit der Körper ungestört in den Tiefschlaf findet.',
        correct: 'Schlafexperten empfehlen dunkle und kühle Schlafzimmer',
        explanation: 'Text 4 gibt Tipps für besseres Schlafen durch Kühle und Dunkelheit.',
      },
      {
        content:
          'Viele Seniorinnen und Senioren möchten auch nach dem Berufsleben regelmäßig aktiv bleiben, scheuen aber weite Spaziergänge allein auf einsamen Waldwegen. Eine neue Initiative des Wandervereins schafft dafür alle vierzehn Tage eine unkomplizierte Gelegenheit zum gemeinsamen Draußensein.\n\nTreffpunkt ist jeden zweiten Sonntagmorgen um neun Uhr vor dem Hauptbahnhof, von wo aus eine kurze Busfahrt direkt an den Waldrand führt. Die rund acht Kilometer langen Routen verlaufen überwiegend flach ohne steile Anstiege und enden stets in einem gemütlichen Café zur gemeinsamen Kaffeepause am Nachmittag.',
        correct: 'Wandergruppen für Senioren starten sonntags am Hauptbahnhof',
        explanation: 'Text 5 beschreibt regelmäßige Waldspaziergänge für Seniorinnen.',
      },
    ],
    distractors: [
      'Apotheken verkaufen keine Schmerzmittel mehr',
      'Fußballstadien verbieten Getränke auf den Tribünen',
      'Ärzte verschreiben Spaziergänge statt Medikamente',
      'Turnhallen bleiben das ganze Jahr geschlossen',
      'Radfahrer müssen künftig eine jährliche Steuer zahlen',
    ],
  }),
  makeB1Lesen1('b1-l1-sophie-andreas2', 'SOPHIE/ANDREAS2', {
    texts: [
      {
        content:
          'Jahrelang lag eine kleine Grünfläche zwischen zwei Mehrfamilienhäusern ungenutzt brach, bis eine Anwohnerin die Initiative ergriff und bei der Stadt nachfragte. Inzwischen stehen dort zwölf gezimmerte Hochbeete aus unbehandeltem Lärchenholz, in denen Tomaten, Zucchini und duftende Kräuter wachsen.\n\nDas Besondere an dem Projekt ist die bunte Mischung der Helferinnen und Helfer: Zweimal pro Woche treffen sich pensionierte Hobbygärtner gemeinsam mit Grundschülern und Familien zum Gießen, Unkrautzupfen und Ernten. Während die Älteren ihre Erfahrungen weitergeben, bringen die Kinder frische Energie mit und probieren stolz ihr selbst gezogenes Gemüse.',
        correct: 'Nachbarschaftsgarten bringt Jung und Alt zusammen',
        explanation: 'Text 1 zeigt gemeinschaftliches Gärtnern im Stadtteil.',
      },
      {
        content:
          'Viele Menschen denken bei einer Stadtteilbibliothek sofort an lange Regale voller Romane, Sachbücher und Tageszeitungen. Wer heute jedoch durch den Eingang der Zentralbücherei tritt, entdeckt im Erdgeschoss direkt neben der Ausleihtheke ein ungewöhnliches Angebot mit Alltagsgegenständen.\n\nMit einem regulären Bibliotheksausweis lassen sich hier ab sofort auch Bohrmaschinen für das nächste Regal, Nähmaschinen, Wanderstöcke und über zweihundert verschiedene Brettspiele für zwei Wochen ausleihen. Die Leiterin freut sich über großen Zuspruch: Viele Dinge brauche man eben nur zweimal im Jahr, sodass sich ein teurer eigener Kauf für viele Haushalte gar nicht lohne.',
        correct: 'Bücherei verleiht neben Romanen auch Werkzeuge und Spiele',
        explanation: 'Text 2 beschreibt die sogenannte „Bibliothek der Dinge“.',
      },
      {
        content:
          'Nach einem achtstündigen Arbeitstag fehlt vielen Berufstätigen am Abend schlicht die Kraft, um ein kompliziertes Gericht mit zehn verschiedenen Töpfen zuzubereiten. Aus Bequemlichkeit greifen sie dann doch häufiger zu fertigen Tiefkühlgerichten, obwohl sie eigentlich lieber frisch und abwechslungsreich essen würden.\n\nIn einem neuen Abendkurs der Volkshochschule zeigt Profikoch Stefan Meyer deshalb, wie sich mit guter Vorbereitung und wenigen frischen Zutaten schmackhafte Pfannen- und Ofengerichte in höchstens zwanzig Minuten kochen lassen. Alle fünf Rezepte aus dem Kurs werden gemeinsam getestet und lassen sich am nächsten Tag mühelos nachkochen.',
        correct: 'Kochkurs für Berufstätige setzt auf schnelle 20-Minuten-Gerichte',
        explanation: 'Text 3 richtet sich an Berufstätige mit wenig Zeit zum Kochen.',
      },
      {
        content:
          'Auf den weitläufigen Wiesen rund um den großen Ententeich im Stadtpark brüten im späten Frühjahr zahlreiche seltene Wasservögel unmittelbar am Ufer zwischen hohem Schilf und Sträuchern. Gerade wenn Jungtiere schlüpfen, reagieren die Elterntiere auf jede unruhige Störung äußerst empfindlich.\n\nDeshalb erinnert das Grünflächenamt ab dem 1. Mai mit deutlich sichtbaren Hinweisschildern an den Parkeingängen an die jährliche Schutzzeit. Bis Ende Juli müssen sämtliche Hunde im gesamten Parkbereich konsequent an der Leine geführt werden. Wer ohne Leine unterwegs ist, riskiert nicht nur erschrockene Vögel, sondern auch ein spürbares Verwarnungsgeld durch das Ordnungsamt.',
        correct: 'Hundebesitzer müssen Leinenpflicht im Stadtpark beachten',
        explanation: 'Text 4 informiert über die Leinenpflicht zum Schutz der Vögel.',
      },
      {
        content:
          'Wenn auf dem täglichen Weg zur Arbeit plötzlich die Fahrradkette abspringt, die Bremse laut quietscht oder das Rücklicht ausfällt, bedeutet das in regulären Werkstätten im Frühjahr oft mehrere Tage Wartezeit. Dabei lassen sich kleinere Mängel häufig rasch beheben, wenn das passende Werkzeug vorhanden ist.\n\nJeden Samstagvormittag zwischen zehn und vierzehn Uhr helfen engagierte Technikstudentinnen und -studenten deshalb im Hinterhof der Volkshochschule weiter. Schraubenschlüssel, Flickzeug und gängige Ersatzteile liegen bereit, und die Helfer zeigen geduldig, wie man Schaltung oder Licht selbst einstellt. Bezahlt wird nichts – nur für Materialkosten steht eine kleine Spendenkasse bereit.',
        correct: 'Ehrenamtliche Helfer reparieren defekte Fahrräder kostenlos',
        explanation: 'Text 5 beschreibt eine kostenlose Fahrrad-Selbsthilfewerkstatt.',
      },
    ],
    distractors: [
      'Neues Schwimmbad schließt bereits nach einem Monat',
      'Jugendherbergen verbieten Übernachtungen am Wochenende',
      'Bahn erhöht Ticketpreise für den Nahverkehr',
      'Flohmarkt wird wegen Dauerregen abgesagt',
      'Sportverein sucht Trainer für Kindermannschaften',
    ],
  }),
  makeB1Lesen1('b1-l1-nadja-claudia', 'NADJA/CLAUDIA', {
    texts: [
      {
        content:
          'Viele Fahrgäste in der Innenstadt ärgern sich darüber, für nur drei oder vier Haltestellen mit dem Bus denselben hohen Fahrpreis zahlen zu müssen wie für eine lange Fahrt durch die ganze Stadt. Besonders beim schnellen Erledigen von Einkäufen oder beim Arztbesuch greifen deshalb noch viele lieber zum eigenen Auto.\n\nEin halbjähriges Pilotprojekt der Verkehrsbetriebe testet ab Montag ein neues Kurzzeit-Ticket in der digitalen Fahrplan-App sowie an allen Automaten. Die Fahrkarte gilt exakt dreißig Minuten lang für beliebig viele Umstiege im inneren Stadtbereich und kostet genau die Hälfte des normalen Einzelfahrscheins.',
        correct: 'Neues Kurzzeit-Ticket verbilligt Fahrten im Stadtzentrum',
        explanation: 'Text 1 beschreibt einen günstigeren 30-Minuten-Tarif.',
      },
      {
        content:
          'Kurz vor Ladenschluss liegen in vielen Bäckereien noch knackige Brötchen, Brezeln und ein paar Stücke Obstkuchen in der Auslage, die am nächsten Tag nicht mehr als ofenfrisch verkauft werden dürfen. Lange Zeit landeten diese einwandfreien Backwaren am Abend oft im Abfall oder gingen nur in kleinen Mengen zurück.\n\nImmer mehr Bäckereifilialen in der Region machen jetzt bei einer Initiative gegen Lebensmittelverschwendung mit: In der letzten halben Stunde vor Feierabend packen Mitarbeiterinnen gemischte Überraschungstüten und verkaufen sie zum halben Preis. Kunden sparen dabei spürbar Geld und freuen sich am nächsten Morgen über ein abwechslungsreiches Frühstück.',
        correct: 'Bäcker reduzieren Lebensmittelabfälle mit günstigen Abendtüten',
        explanation: 'Text 2 zeigt eine Maßnahme gegen Lebensmittelverschwendung.',
      },
      {
        content:
          'Wer in den Sommerferien nicht verreist, sucht für Kinder und Jugendliche oft nach einer spannenden Beschäftigung abseits von Handy und Spielkonsole. Im hellen Sitzungssaal des historischen Rathauses verwandeln sich die großen Tische während der gesamten sechs Ferienwochen deshalb immer dienstags und donnerstags in ein ruhiges Turnierzentrum.\n\nErfahrene Vereinsmitglieder und ehemalige Meisterschaftsspieler erklären Schülerinnen und Schülern ab acht Jahren geduldig die Namen der Figuren, grundlegende Eröffnungen und kluge Verteidigungszüge. Vorkenntnisse sind überhaupt nicht nötig, alle Schachbretter werden gestellt, und die Teilnahme am Ferienangebot ist völlig gebührenfrei.',
        correct: 'Ferienprogramm im Rathaus bietet kostenlosen Schachunterricht',
        explanation: 'Text 3 wirbt für einen kostenlosen Schachkurs in den Ferien.',
      },
      {
        content:
          'In unzähligen Kleiderschränken hängen warme Wintermäntel, gestrickte Pullover und feste Stiefel, die seit Jahren nicht mehr getragen wurden, obwohl sie sauber und völlig intakt sind. Gleichzeitig fehlen in kalten Nächten vielen wohnungslosen oder finanziell stark belasteten Menschen genau solche wärmenden Kleidungsstücke.\n\nBis Ende November nimmt das Jugendzentrum an der Bahnhofstraße deshalb jeden Nachmittag gut erhaltene Winterkleidung sowie Handschuhe und Wolldecken entgegen. Ehrenamtliche Helferinnen sortieren sämtliche Spenden sorgfältig nach Größen und geben sie direkt und unbürokratisch über soziale Beratungsstellen an Bedürftige im Stadtgebiet weiter.',
        correct: 'Kleidersammlung unterstützt Menschen vor dem Winter',
        explanation: 'Text 4 beschreibt eine gemeinnützige Winterkleidersammlung.',
      },
      {
        content:
          'Während der Ausbildung im Handwerk oder im kaufmännischen Bereich stehen neben der praktischen Arbeit im Betrieb auch anspruchsvolle Fächer wie Fachrechnen, Buchführung und Wirtschaftskunde auf dem Berufsschulplan. Wer allein am Küchentisch über schwierigen Aufgaben brütet, verliert beim ersten Hindernis manchmal schnell den Mut.\n\nJeden Dienstag zwischen siebzehn und neunzehn Uhr treffen sich Auszubildende aller Fachrichtungen deshalb im ruhigen Lesesaal der Stadtbibliothek. Eine pensionierte Mathematiklehrerin sowie zwei ältere Ingenieure unterstützen kostenfrei bei Hausaufgaben, erklären Rechenwege Schritt für Schritt und geben hilfreiche Tipps für die bevorstehende Zwischenprüfung.',
        correct: 'Lernhilfe in der Stadtbibliothek unterstützt Auszubildende',
        explanation: 'Text 5 beschreibt kostenlose Hausaufgabenhilfe in der Bibliothek.',
      },
    ],
    distractors: [
      'Alle Parkhäuser in der Altstadt bleiben dauerhaft geschlossen',
      'Kinos zeigen ab Herbst nur noch Dokumentarfilme',
      'Postfilialen öffnen künftig auch sonntags bis Mitternacht',
      'Supermärkte schaffen Einkaufswagen komplett ab',
      'Stadt verbietet Fahrräder auf öffentlichen Plätzen',
    ],
  }),
  makeB1Lesen1('b1-l1-nicole', 'NICOLE', {
    texts: [
      {
        content:
          'Im städtischen Tierheim warten derzeit über vierzig Hunde unterschiedlicher Größen und Charaktere auf ein dauerhaftes neues Zuhause. Obwohl sich die angestellten Pflegerinnen liebevoll um Fütterung und Reinigung kümmern, bleibt im hektischen Arbeitsalltag oft zu wenig Zeit für ausgedehnte Streifzüge durch die Natur.\n\nDeshalb freut sich das Tierheim sehr über zuverlässige freiwillige Helferinnen und Helfer, die mindestens achtzehn Jahre alt sind. Nach einer kurzen praktischen Einweisung durch das Fachpersonal können sie am Wochenende oder am späten Nachmittag feste einstündige Spaziergänge durch den angrenzenden Stadtwald übernehmen und den Tieren wichtige Abwechslung schenken.',
        correct: 'Tierheim sucht ehrenamtliche Gassigeher für Hunde',
        explanation: 'Text 1 sucht Freiwillige für Hundespaziergänge.',
      },
      {
        content:
          'Jahrzehntelang blieb das Wasser im beliebten Freibad am Stadtrand im Mai und an windigen Tagen im September empfindlich kühl, sodass selbst treue Badegäste nur für wenige Minuten ins Schwimmerbecken sprangen. Die alte Gasheizung verbrauchte zudem enorme Mengen Energie und verursachte hohe kommunale Kosten.\n\nNach einer umfassenden Modernisierung glänzen auf dem weitläufigen Dach des Umkleidegebäudes nun moderne Solarabsorber. Die Sonnenstrahlung erwärmt das durchfließende Badewasser umweltfreundlich auf angenehme vierundzwanzig Grad – ganz ohne zusätzliche fossile Brennstoffe. Badegäste können die Sommersaison dadurch künftig deutlich früher eröffnen und länger genießen.',
        correct: 'Sonnenenergie erwärmt künftig das Becken im Freibad',
        explanation: 'Text 2 berichtet über eine neue Solarheizung für das Freibad.',
      },
      {
        content:
          'Nach jedem großen Wocheneinkauf im klassischen Supermarkt quillt der gelbe Müllsack meist binnen weniger Tage vor Plastikschalen, dünnen Tüten und eingeschweißten Verpackungen über. Viele Kundinnen wünschen sich schon lange eine alltagstaugliche Möglichkeit, Grundnahrungsmittel ohne unnötigen Verpackungsmüll einzukaufen.\n\nIn der Marktstraße hat nun ein heller Nachbarschaftsladen eröffnet, der vollständig auf Einwegplastik verzichtet. Aus großen Glasbehältern und Holzspendern zapfen Kundinnen genau die gewünschte Menge Nudeln, Linsen, Haferflocken, Nüsse oder Gewürze direkt in ihre selbst mitgebrachten Dosen und Stoffbeutel – an der Kasse wird das vorher gewogene Leergewicht sauber abgezogen.',
        correct: 'Unverpackt-Laden verzichtet konsequent auf Einwegplastik',
        explanation: 'Text 3 erklärt das Einkaufen mit eigenen Behältern ohne Verpackung.',
      },
      {
        content:
          'Wenn im Hochsommer tagelang Temperaturen über dreißig Grad herrschen, leiden besonders ältere Menschen, die allein in oberen Stockwerken leben, stark unter Kreislaufproblemen und Einsamkeit. Oft trauen sie sich bei großer Hitze nicht vor die Tür und vergessen im Alltag ausreichend zu trinken.\n\nEin örtlicher Nachbarschaftsverein hat deshalb einen kostenlosen Sommerservice ins Leben gerufen: Jeden Vormittag gegen zehn Uhr rufen geschulte Ehrenamtliche bei angemeldeten Seniorinnen und Senioren an, fragen freundlich nach dem Befinden und erinnern ans Trinken und Lüften. Sollte jemand unerwartet nicht abnehmen, schaut eine Nachbarin nach Vereinbarung persönlich vorbei.',
        correct: 'Telefondienst kümmert sich im Sommer um ältere Nachbarn',
        explanation: 'Text 4 beschreibt einen ehrenamtlichen Anrufdienst für Senioren.',
      },
      {
        content:
          'Zum zehnten Jubiläum des beliebten Stadtfests hat das Kulturamt das Musikprogramm in diesem Jahr bewusst neu ausgerichtet. Statt eine einzelne teure Popband aus Übersee einzufliegen, stehen am kommenden Samstagabend ausschließlich junge Musikgruppen und Chöre aus der eigenen Region im Mittelpunkt.\n\nAuf drei Bühnen rund um den historischen Marktplatz spielen von achtzehn Uhr bis Mitternacht abwechselnd Rock-, Jazz-, Folk- und Akustik-Ensembles aus örtlichen Musikschulen und Proberäumen. Dank lokaler Sponsoren ist der Eintritt auf dem gesamten Festgelände für alle Besucherinnen und Besucher völlig frei.',
        correct: 'Regionale Bands sorgen beim Stadtfest für kostenlose Konzerte',
        explanation: 'Text 5 kündigt kostenfreie Auftritte lokaler Bands an.',
      },
    ],
    distractors: [
      'Zoos schließen alle Gehege wegen Umbauarbeiten',
      'Schwimmbäder erhöhen Eintrittspreise für Kinder um das Dreifache',
      'Supermärkte verkaufen ab sofort nur noch Tiefkühlkost',
      'Ärzte arbeiten im August nur noch nachts',
      'Museen verbieten Fotografieren mit dem Handy im Park',
    ],
  }),
  makeB1Lesen1('b1-l1-andreas', 'ANDREAS', {
    texts: [
      {
        content:
          'Restaurantbesuche sind in den letzten Jahren spürbar teurer geworden, sodass sich viele junge Berufstätige und Studierende einen gemeinsamen Abend im Lokal nur noch selten leisten können. Auf den gemütlichen Austausch am großen Esstisch wollte ein Freundeskreis in Hannover dennoch keinesfalls verzichten.\n\nSeit einem halben Jahr kochen die sechs Bekannten deshalb jeden zweiten Freitag reihum in einer der Wohnungen neue Rezepte aus aller Welt. Jeder bringt eine Zutat mit und übernimmt eine feste Aufgabe vom Gemüseschneiden bis zum Tischdecken. Am Ende zahlen alle nur wenige Euro und verbringen viel entspanntere Abende miteinander.',
        correct: 'Gemeinsames Kochen verbindet Freunde und spart Geld',
        explanation: 'Text 1 zeigt gemeinsame Kochabende im Freundeskreis.',
      },
      {
        content:
          'Jeden Werktagmorgen zwischen sieben und neun Uhr stehen auf den Einfallstraßen ins Stadtzentrum unzählige Berufspendler im zähfließenden Stau und suchen anschließend oft zwanzig Minuten lang vergeblich nach einem Parkplatz. Gleichzeitig fahren die Vorortzüge oft fast genau parallel zu den überfüllten Straßen.\n\nImmer mehr Autofahrerinnen aus den umliegenden Dörfern steigen deshalb auf die gut ausgebauten Park-and-Ride-Anlagen direkt neben den Stadtrand-Bahnhöfen um. Dort stellen sie ihren Wagen mit der Monatskarte kostenlos ab und legen die letzten drei Stationen bis ins Büroviertel entspannt, pünktlich und ohne Parkplatzsorgen in der S-Bahn zurück.',
        correct: 'Park-and-Ride-Angebote entlasten morgens den Berufsverkehr',
        explanation: 'Text 2 beschreibt die Kombination aus Auto am Stadtrand und S-Bahn.',
      },
      {
        content:
          'Viele Stadtbewohnerinnen träumen von sonnengereiften Tomaten, knackigem Pflücksalat und duftendem Basilikum direkt vor der Küchentür, glauben aber fälschlich, ohne eigenen Garten sei ein eigener Anbau unmöglich. Dabei reichen oft schon zwei Quadratmeter auf einem hellen Balkon oder einer kleinen Loggia völlig aus.\n\nEine erfahrene Stadtgärtnerei lädt am kommenden Samstagvormittag zu einem praktischen dreistündigen Einsteiger-Workshop ein. Teilnehmerinnen erfahren dort genau, welche Gemüsesorten wenig Platz brauchen, wie man leichte Balkonkästen sicher befestigt und mit welcher nährstoffreichen Erde sowie einfachen Gießtricks die Ernte den ganzen Sommer über gelingt.',
        correct: 'Workshop erklärt Gemüseanbau auf kleinen Balkonen',
        explanation: 'Text 3 lädt zu einem Seminar rund ums Gärtnern auf dem Balkon ein.',
      },
      {
        content:
          'In den engen, teils jahrhundertealten Gassen der historischen Altstadt steckten Lieferwagen morgens oft hinter Polleranlagen oder entgegenkommenden Fahrzeugen fest. Gleichzeitig fühlten sich Fußgänger und Familien durch laufende Dieselmotoren vor Bäckereien und Buchläden zunehmend gestört.\n\nSeit zwei Monaten geht eine regionale Zeitungs- und Paketdruckerei deshalb einen neuen Weg: Sämtliche Abonnements und Bürosendungen innerhalb der Innenstadt werden nun mit modernen, elektrisch unterstützten Lastenfahrrädern ausgeliefert. Die Fahrer nutzen direkte Abkürzungen durch die Fußgängerzone, finden überall problemlos Platz und erreichen ihre Empfänger meist sogar schneller als früher per Transporter.',
        correct: 'Lastenfahrräder ersetzen Lieferwagen in engen Altstadtgassen',
        explanation: 'Text 4 schildert den Umstieg auf elektrische Lastenräder.',
      },
      {
        content:
          'Ausgediente rote oder gelbe Telefonzellen stehen vielerorts leer, seit fast jeder Mensch ein eigenes Mobiltelefon in der Tasche trägt. Statt die stabilen Häuschen abzubauen, hat eine Bürgerinitiative an jeder zweiten Bushaltestelle im Stadtgebiet nun wetterfeste Holzregale darin eingebaut.\n\nDie umgebauten Kästen funktionieren rund um die Uhr als offene Bücherschränke für alle Generationen. Wer einen Krimi, ein Kochbuch oder ein Kinderbuch ausgelesen hat, stellt es ordentlich ins Regal und nimmt bei Interesse kostenfrei neuen Lesestoff für die Busfahrt mit – ganz ohne Ausweis, Öffnungszeiten oder Leihfristen.',
        correct: 'Offene Bücherschränke laden zum kostenlosen Lesetausch ein',
        explanation: 'Text 5 beschreibt öffentliche Bücherschränke zum Tauschen.',
      },
    ],
    distractors: [
      'Restaurants öffnen montags nur noch für Reisegruppen',
      'Autobahnen werden sonntags für Fahrräder gesperrt',
      'Gärtnereien verkaufen ab Mai keine Blumen mehr',
      'Druckereien stellen alle Tageszeitungen sofort ein',
      'Bibliotheken verlangen ab sofort Kaution für Zeitschriften',
    ],
  }),
  makeB1Lesen1('b1-l1-annika1', 'ANNIKA1', {
    texts: [
      {
        content:
          'Für tausende junge Menschen beginnt im Oktober ein völlig neuer Lebensabschnitt in einer oft noch völlig fremden Universitätsstadt. In den großen Einführungsvorlesungen mit hunderten Zuhörern fällt es vielen schüchternen Studienanfängerinnen schwer, über oberflächliche kurze Gespräche hinaus echte neue Freundschaften zu schließen.\n\nDas Studentenwerk organisiert in den ersten drei Semesterwochen deshalb zweimal wöchentlich lockere Kennenlern-Abende in der zentralen Mensa. Bei bekannten Brettspielen, kurzen Quizrunden und kostenlosen Getränken kommen Studierende verschiedener Fächer spielerisch ins Gespräch und verabreden oft schon gleich gemeinsame Lerngruppen oder WG-Kochabende.',
        correct: 'Spieleabende erleichtern Erstsemestern den Start am neuen Wohnort',
        explanation: 'Text 1 zeigt Kennenlern-Treffen für neue Studierende.',
      },
      {
        content:
          'Wer nach der Ausbildung oder dem Studium seine ersten Bewerbungen verschickt, weiß oft gar nicht genau, worauf Personalabteilungen heute besonders achten. Veraltete Vorlagen aus dem Internet oder unklare Formulierungen im Anschreiben führen leider häufig dazu, dass geeignete Bewerberinnen unnötig früh aussortiert werden.\n\nIn einem kompakten Wochenendtraining zeigt eine erfahrene Berufsberaterin Schritt für Schritt, wie man einen übersichtlichen Lebenslauf ohne Lücken aufbaut und eigene Stärken glaubwürdig beschreibt. Zudem üben die Teilnehmenden in kurzen Rollenspielen sichere Antworten auf knifflige Fragen im Vorstellungsgespräch und nehmen Tipps für natürliche Bewerbungsfotos mit.',
        correct: 'Bewerbungstraining bereitet gezielt auf den Berufseinstieg vor',
        explanation: 'Text 2 beschreibt praktische Hilfe für Lebenslauf und Bewerbung.',
      },
      {
        content:
          'Viele Berufstätige möchten sich nach einem langen Tag am Schreibtisch gern dehnen und den Rücken lockern, scheuen jedoch volle Kursräume oder teure Monatsbeiträge. Auf der großen Liegewiese direkt am ruhigen Flussufer findet von Mai bis September deshalb zweimal wöchentlich um achtzehn Uhr ein öffentlicher Yoga-Treff statt.\n\nEine zertifizierte Trainerin leitet einstündige Atem- und Bewegungsübungen an, die sowohl für sportliche Anfänger als auch für ältere Menschen problemlos machbar sind. Eine vorherige Anmeldung über eine Internetseite ist nicht nötig: Wer Lust hat, legt einfach seine eigene Matte oder ein großes Handtuch ins Gras.',
        correct: 'Offener Yoga-Treff im Grünen braucht keine Anmeldung',
        explanation: 'Text 3 beschreibt kostenlose Yoga-Stunden unter freiem Himmel.',
      },
      {
        content:
          'In den Tagen unmittelbar vor wichtigen Abschlussprüfungen sitzen viele Schülerinnen und Studierende bis weit nach Mitternacht über dicken Ordnern und Karteikarten. Am nächsten Morgen fühlen sie sich dann oft völlig erschöpft und können selbst sicher geglaubte Inhalte im Prüfungsraum plötzlich nicht mehr abrufen.\n\nEine erfahrene Schulpsychologin rät daher dringend zu einer klaren Abendgrenze: Spätestens um zwanzig Uhr sollten alle Lehrbücher geschlossen werden. Ein ruhiger Spaziergang, leise Instrumentalmusik und acht Stunden ungestörter Schlaf helfen dem Gehirn dabei, das Gelernte sauber zu sortieren und am Prüfungstag konzentriert abzuliefern.',
        correct: 'Erholungsphasen am Abend stärken Konzentration vor Klausuren',
        explanation: 'Text 4 empfiehlt Ruhe vor Prüfungen statt spätem Lernen.',
      },
      {
        content:
          'Fast in jeder zweiten Wohnung liegen teure Schlagbohrmaschinen, elektrische Schleifer oder hohe Aluminiumleitern jahrelang ungenutzt im Keller, obwohl man sie höchstens beim Einzug oder für einen einzelnen Nachmittag benötigt. Gleichzeitig zahlen Nachbarn im selben Hausflur genau für solche Geräte wieder hundert Euro im Baumarkt.\n\nÜber eine neue kostenfreie Nachbarschafts-App tragen Bewohnerinnen eines Viertels einfach ein, welche Werkzeuge oder Gartengeräte sie bei Bedarf kurzfristig verleihen würden. Wer ein Bild aufhängen oder eine Hecke schneiden möchte, fragt per Nachricht an und holt sich das passende Gerät unkompliziert zwei Türen weiter ab.',
        correct: 'Nachbarschafts-App fördert Teilen statt Kaufen von Werkzeug',
        explanation: 'Text 5 erklärt das gegenseitige Ausleihen von Haushaltsgeräten.',
      },
    ],
    distractors: [
      'Universitäten schaffen alle schriftlichen Prüfungen ab',
      'Sportvereine verbieten Matten in Turnhallen',
      'Studentenwohnheime erhöhen Mieten um die Hälfte',
      'Baumärkte schließen samstags bereits am Mittag',
      'Hotels bieten keine Einzelzimmer mehr für Gäste an',
    ],
  }),
  makeB1Lesen1('b1-l1-annika2-sonja-corina', 'ANNIKA2/SONJA CORINA', {
    texts: [
      {
        content:
          'In vielen Kinderzimmern stapeln sich gut erhaltene Brettspiele, Bauklötze, Comics und Kinderbücher, aus denen die jungen Besitzer längst herausgewachsen sind. Auf regulären Trödelmärkten sind Standgebühren für Familien jedoch oft so hoch, dass sich der Aufwand für ein paar Euro kaum lohnt.\n\nJeden ersten Samstag im Monat öffnet das große Hafengelände deshalb eine eigene bunte Wiese exklusiv für junge Verkäuferinnen bis zwölf Jahre. Auf mitgebrachten Picknickdecken dürfen Kinder völlig ohne Standgebühr ihre alten Schätze anbieten, selbst verhandeln und ihr Taschengeld aufbessern. Erwachsene bleiben im Hintergrund und helfen höchstens beim richtigen Herausgeben von Wechselgeld.',
        correct: 'Kostenloser Kinderflohmarkt am Hafen fördert Taschengeld-Handel',
        explanation: 'Text 1 beschreibt einen gebührenfreien Kinderflohmarkt.',
      },
      {
        content:
          'Lange Zeit galt das Flugzeug bei Städtereisen durch Europa fast automatisch als schnellste Wahl. Doch frühes Aufstehen um vier Uhr morgens, strenge Sicherheitskontrollen und lange Busfahrten von abgelegenen Flughäfen ins Zentrum lassen viele Urlauberinnen heute wieder über entspanntere Alternativen nachdenken.\n\nImmer mehr Berufstätige und Familien buchen deshalb wieder einen Platz im modernen Nachtzug. Man steigt am späten Abend bequem mitten in der Heimatstadt ein, schläft im ruhigen Liege- oder Schlafabteil durch die Nacht und wacht am nächsten Morgen erholt im Zentrum der Zielstadt auf – ganz ohne teure Hotelrechnung für die Anreisenacht.',
        correct: 'Nachtzüge gewinnen als bequeme Urlaubsanreise an Beliebtheit',
        explanation: 'Text 2 erklärt die Vorteile von Nachtzugreisen.',
      },
      {
        content:
          'Wenn um zwölf Uhr mittags der Magen knurrt, greifen viele Büroangestellte mangels Alternativen oft zu fettem Gebäck aus dem Automaten oder einer schweren Mahlzeit in der Kantine. Danach fällt die Konzentration am Nachmittag spürbar ab, und abends fehlt dennoch frisches Gemüse auf dem Speiseplan.\n\nIm neuen Praxiskurs der Volkshochschule üben Teilnehmerinnen und Teilnehmer, wie sich mit regionalen Äpfeln, gebackenem Kürbis, Linsen und Vollkornbrot abwechslungsreiche Pausensnacks vorbereiten lassen. Alle fünf Gerichte benötigen am Abend zuvor kaum zwanzig Minuten, bleiben in Schraubgläsern bis zum Mittag knackig und schmecken kalt wie warm.',
        correct: 'Kochkurs zeigt gesunde Gerichte für die Mittagspause im Büro',
        explanation: 'Text 3 fokussiert sich auf mitnehmbare gesunde Mahlzeiten.',
      },
      {
        content:
          'Viele ältere Menschen lieben gute Spielfilme auf der großen Leinwand, meiden große moderne Multiplex-Kinos am Abend jedoch wegen sehr später Anfangszeiten, greller Effekte und lauter Werbeblöcke. In einem kleinen Traditionskino im Westviertel hat der Betreiber daher ein eigenes Programmformat entwickelt.\n\nJeden Donnerstagmorgen ab zehn Uhr laufen dort sorgfältig ausgewählte Filmklassiker, europäische Komödien und preisgekrönte Literaturverfilmungen. Der Saal bleibt während des Einlasses hell beleuchtet, die Lautstärke ist angenehm klar eingestellt, und im Eintrittspreis sind bereits eine Tasse frischer Filterkaffee und ein Stück Kuchen für das gemeinsame Gespräch nach dem Abspann enthalten.',
        correct: 'Vormittagskino richtet Programm gezielt an Seniorinnen und Senioren',
        explanation: 'Text 4 beschreibt ein seniorengerechtes Kinoangebot.',
      },
      {
        content:
          'Sobald die Tage im Oktober spürbar kürzer werden und morgens dichter Nebel oder nasses Laub auf den Radwegen liegen, steigen die Unfallzahlen mit schlecht beleuchteten Fahrrädern leider deutlich an. Abgefahrene Bremsbeläge oder ein lockeres Rücklicht bleiben im Sommer oft monatelang unbemerkt.\n\nEine Fahrradwerkstatt in der Bahnhofsvorstadt lädt Radfahrerinnen deshalb den ganzen Oktober über zu einem preiswerten Herbst-Check ein. Innerhalb von dreißig Minuten prüfen Zweiradmechaniker Bremszüge, Reifenprofil, Kette und Lichtanlage gründlich und tauschen defekte Birnen sofort aus, damit Pendlerinnen sicher und gut sichtbar durch die dunkle Jahreszeit kommen.',
        correct: 'Herbst-Check macht Fahrräder rechtzeitig fit für dunkle Tage',
        explanation: 'Text 5 wirbt für eine Sicherheitsprüfung am Fahrrad vor dem Winter.',
      },
    ],
    distractors: [
      'Flughäfen streichen alle Verbindungen ans Mittelmeer',
      'Kinos schließen donnerstags wegen Reinigung',
      'Flohmärkte verlangen hohe Eintrittspreise für Kinder',
      'Fahrradhändler verkaufen im Herbst keine Lichter mehr',
      'Bäckereien backen künftig nur noch montags',
    ],
  }),
  makeB1Lesen1('b1-l1-carolina-alicia', 'CAROLINA/ALICIA', {
    texts: [
      {
        content:
          'Wer mit einem Säugling oder Kleinkind in den Urlaub fährt, kennt das Packproblem vor der Abfahrt: Neben Kleidung und Spielsachen müssen oft Kinderwagen, Hochstuhl, Reisebett und Fläschchenwärmer irgendwie im Kofferraum untergebracht werden, was schon vor Beginn der Erholung für erheblichen Stress sorgt.\n\nImmer mehr spezialisierte Familienhotels in den Bergen und an der Küste lösen dieses Problem mit einem kostenlosen Leihservice vor Ort. Bereits bei der Zimmerbuchung kreuzen Eltern einfach an, welche Ausstattung sie benötigen – vom Rausfallschutz über das Babyphone bis zur Rückentrage steht bei Ankunft alles sauber bereit.',
        correct: 'Familienhotels erleichtern Reisen durch kostenlose Baby-Ausstattung',
        explanation: 'Text 1 beschreibt familienfreundlichen Service im Hotel.',
      },
      {
        content:
          'Wer unter einer Nuss-, Gluten- oder Laktoseunverträglichkeit leidet, steht im Restaurant oft vor Unsicherheiten und muss beim Servicepersonal umständlich nach einzelnen Zutaten fragen. Gleichzeitig wächst bei vielen Gästen der Wunsch nach klaren Angaben, woher Milch, Mehl und Kaffeebohnen eigentlich stammen.\n\nEin neu eröffnetes Café in der Innenstadt verzichtet deshalb komplett auf unübersichtliche Papierkarten. Auf jedem Holztisch liegt ein kleiner beschrifteter Informationswürfel zu den jeweiligen Tageskuchen und Getränken, über den Allergene sowie die Namen der regionalen Bauernhöfe und Bäckereien sofort auf einen Blick sichtbar werden.',
        correct: 'Café informiert transparent über Inhaltsstoffe und Herkunft',
        explanation: 'Text 2 behandelt Allergen- und Herkunftsinfos im Café.',
      },
      {
        content:
          'Direkt vor der Haustür auf Waldwiesen und entlang schattiger Bachläufe wachsen im Frühjahr und Sommer zahllose schmackhafte Pflanzen wie Bärlauch, Löwenzahn oder Brennnessel, die in der Küche Salate und Suppen bereichern können. Da einige essbare Arten jedoch giftigen Doppelgängern ähneln, wagen sich Laien selten allein ans Sammeln.\n\nJeden Samstagmorgen um neun Uhr führt ein erfahrener Botaniker kleine Gruppen durch den Stadtwald. An realen Beispielen direkt am Wegesrand zeigt er, woran man Blattadern, Geruch und Stängel eindeutig erkennt und wie man Kräuter schonend schneidet, damit im nächsten Jahr genug nachwächst.',
        correct: 'Naturführung vermittelt sicheres Wissen über essbare Wildkräuter',
        explanation: 'Text 3 stellt eine geführte Kräuterwanderung vor.',
      },
      {
        content:
          'Oft genügt ein abgebrochener Knopf, ein eingerissener Saum oder ein klemmender Reißverschluss an der geliebten Winterjacke – und schon wandert das eigentlich noch neuwertige Kleidungsstück ganz nach hinten in den Schrank oder sogar in den Müll, weil vermeintlich die Zeit oder eine günstige Werkstatt fehlt.\n\nEine kleine Änderungsschneiderei in der Altstadt möchte genau diesem Trend entgegenwirken und bietet ab sofort unkomplizierte Express-Reparaturen zum transparenten Festpreis an. Kleinere Näharbeiten erledigt das Team innerhalb von achtundvierzig Stunden, sodass Lieblingshosen und Mäntel viele Jahre länger getragen werden können.',
        correct: 'Schneiderei verlängert durch günstige Reparaturen das Leben von Kleidung',
        explanation: 'Text 4 zeigt den Wert kleiner Kleidungsreparaturen.',
      },
      {
        content:
          'An verregneten Sonntagnachmittagen wird die Zeit in der Wohnung für neugierige Grundschulkinder manchmal schnell lang. Im klassischen Museum hingegen fühlen sich junge Besucherinnen oft unwohl, wenn überall Schilder das Berühren verbieten und lange Schautafeln nur abstrakte Texte zeigen.\n\nDas städtische Technikmuseum lockt Familien daher mit einem neu gestalteten Mitmach-Bereich auf zwei Etagen. An über dreißig stabilen Experimentiertischen konstruieren Kinder selbst belastbare Brücken aus Holzklötzen, testen mit Kurbeln einfache Stromkreise für kleine Lampen und erleben ganz praktisch, wie Hebelgesetze und Wasserpumpen im Alltag funktionieren.',
        correct: 'Interaktive Ausstellungen machen Physik für Kinder erlebbar',
        explanation: 'Text 5 beschreibt praktische Experimente im Museum.',
      },
    ],
    distractors: [
      'Hotels verbieten Koffer mit Rollen in den Fluren',
      'Museen lassen am Wochenende keine Schulklassen mehr ein',
      'Cafés schließen im Sommer alle Außenplätze',
      'Stadtwälder dürfen nicht mehr betreten werden',
      'Modegeschäfte verkaufen Kleidung nur noch online',
    ],
  }),
  makeB1Lesen1('b1-l1-vera', 'VERA', {
    texts: [
      {
        content:
          'Wer beruflich den ganzen Tag im Kundenservice telefoniert, Schulklassen unterrichtet oder lange Beratungsgespräche führt, merkt gegen Feierabend häufig, dass die Stimme müde, leise oder kratzig wird. Viele Betroffene greifen dann reflexartig nur zu Halspastillen, ohne die eigentliche Ursache – falsches Atmen und verspannte Schultern – zu verändern.\n\nEin praxisnahes Wochenendseminar einer erfahrenen Logopädin vermittelt daher leichte Atem- und Lockerungsübungen für den Berufsalltag. Bereits nach wenigen Stunden üben die Teilnehmenden, wie sie mit ruhiger Bauchstütze deutlich klarer, angenehmer und völlig ohne Heiserkeit durch achtstündige Gesprächstage kommen.',
        correct: 'Stimmtraining hilft Berufstätigen bei vielen Gesprächen im Alltag',
        explanation: 'Text 1 behandelt Stimm- und Atemtraining für den Beruf.',
      },
      {
        content:
          'Hoch über dem dichten Straßenverkehr mitten in der Innenstadt lag die große graue Betonfläche auf dem Dach eines Einkaufszentrums jahrzehntelang völlig brach. Seit diesem Frühjahr verwandelt sich das zweitausend Quadratmeter große Flachdach nun Schritt für Schritt in eine grüne Nutzfläche voller Bienen und Schmetterlinge.\n\nIn zwanzig langen Hochbeeten wachsen knackige Blattsalate, Radieschen, Mangold und frische Küchenkräuter unter optimaler Sonneneinstrahlung. Besonders kurz ist der Transportweg: Was die angestellten Gärtner morgens ernten, wird zwei Stunden später im Aufzug nach unten gebracht und frisch im Restaurant des Einkaufszentrums serviert.',
        correct: 'Dachgarten versorgt Einkaufszentrum mit frischem Gemüse',
        explanation: 'Text 2 berichtet über Urban Gardening auf einem Kaufhausdach.',
      },
      {
        content:
          'Viele Menschen ab fünfundsechzig Jahren besitzen seit über vierzig Jahren ihren Führerschein und fühlen sich auf gewohnten Strecken sicher. Doch im Laufe der Jahrzehnte haben sich nicht nur neue Verkehrsschilder für Fahrradstraßen und Kreisverkehre verändert, sondern auch moderne Fahrzeuge bieten immer mehr elektronische Assistenzsysteme.\n\nZahlreiche örtliche Fahrschulen laden ältere Autofahrerinnen und Autofahrer im Winterhalbjahr deshalb zu kostenlosen, zwanglosen Informationsabenden ein. Ohne Angst vor einer Prüfung oder dem Verlust des Führerscheins erklären geduldige Fahrlehrer aktuelle Regeln, sichere Schulterblicke und die richtige Nutzung moderner Einpark- und Bremsassistenten.',
        correct: 'Auffrischungskurse informieren Senioren über aktuelle Verkehrsregeln',
        explanation: 'Text 3 beschreibt freiwillige Infokurse für erfahrene Fahrer.',
      },
      {
        content:
          'Gerade am Sonntagmorgen empfinden viele Alleinstehende oder neu in die Stadt gezogene Menschen die Ruhe in ihrer Wohnung als etwas einsam, während Cafés oft teuer und schnell überfüllt sind. Im hellen Saal des Stadtteiltreffs öffnet deshalb jeden Sonntag von zehn bis zwölf Uhr ein großer, einladender Gemeinschaftstisch.\n\nDas Prinzip funktioniert ganz einfach: Frischer Kaffee und warmer Tee stehen bereits kostenlos bereit, und jeder Gast bringt einfach zwei Brötchen, etwas Käse, Marmelade oder Obst für das gemeinsame Buffet mit. So ergeben sich am langen Tisch ohne jeden Zwang rasch freundliche Gespräche und neue Kontakte im Viertel.',
        correct: 'Sonntagsfrühstück im Viertel schafft neue Nachbarschaftskontakte',
        explanation: 'Text 4 stellt einen offenen Frühstückstreff vor.',
      },
      {
        content:
          'Wer heute kurzfristig ein Geburtstagsgeschenk oder ein bestimmtes Fachbuch benötigt, klickt aus Gewohnheit manchmal auf große Online-Versandhäuser, obwohl der kleine Laden an der Ecke dieselbe Ausgabe ebenfalls über Nacht bestellen kann. Eine unabhängige Buchhandlung in der Altstadt verbindet diese persönliche Beratung nun mit besonderem Tempo.\n\nAlle Bücher, die vormittags vor zwölf Uhr telefonisch oder über die Internetseite des Ladens bestellt werden, treffen noch am selben Nachmittag im Geschäft ein – und studentische Kurierfahrer liefern sie zwischen siebzehn und zwanzig Uhr völlig kostenfrei per Lastenfahrrad im gesamten Stadtgebiet bis direkt vor die Wohnungstür.',
        correct: 'Lokaler Buchhandel punktet mit schneller Fahrradlieferung',
        explanation: 'Text 5 beschreibt den schnellen Lieferservice einer Buchhandlung.',
      },
    ],
    distractors: [
      'Einkaufszentren schließen alle Restaurants dauerhaft',
      'Fahrschulen erhöhen Gebühren für Führerscheinprüfungen',
      'Buchhandlungen verkaufen keine gedruckten Romane mehr',
      'Bäckereien öffnen sonntags erst ab vierzehn Uhr',
      'Verkehrsregeln gelten künftig nur noch für LKWs',
    ],
  }),
];
