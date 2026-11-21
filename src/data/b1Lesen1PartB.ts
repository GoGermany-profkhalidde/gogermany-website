import type { Lesen1Exercise } from '../types/exam';
import { makeB1Lesen1 } from './b1LesenHelpers';

export const B1_LESEN1_PART_B: Lesen1Exercise[] = [
  makeB1Lesen1('b1-l1-thomas', 'THOMAS', {
    texts: [
      {
        content:
          'Steigende Versicherungsbeiträge, teure Werkstattrechnungen und die lange tägliche Suche nach einem freien Parkplatz am Straßenrand lassen immer mehr junge Familien in großen und mittelgroßen Städten über die Abschaffung des eigenen Autos nachdenken. Im Alltag legen viele ihre Wege ohnehin bereits überwiegend mit dem Fahrrad oder der Straßenbahn zurück.\n\nStatt tausende Euro in einen eigenen Pkw zu investieren, der zwanzig Stunden am Tag ungenutzt vor der Tür steht, buchen sie bei Bedarf ein Fahrzeug an den wachsenden Carsharing-Stationen direkt um die Ecke. Ob Großeinkauf im Baumarkt oder Wochenendausflug ins Grüne – bezahlt wird stets nur für tatsächlich gefahrene Stunden und Kilometer.',
        correct: 'Geteilte Autos sparen Familien hohe Unterhaltskosten',
        explanation: 'Text 1 zeigt Vorteile von Carsharing gegenüber einem eigenen Auto.',
      },
      {
        content:
          'Ob digitale Bahntickets, elektronische Arzttermine oder Fotos von den Enkelkindern im Familienchat – im Alltag setzen heute fast alle Dienstleistungen ein modernes Mobiltelefon voraus. Viele ältere Menschen fühlen sich vor den kleinen Bildschirmen jedoch unsicher, weil Begriffe wie „Cloud“, „Download“ oder „Update“ selten verständlich erklärt werden.\n\nIm neuen zweitägigen Kurs „Smartphone leicht erklärt“ lernen Einsteigerinnen in sehr ruhigem Tempo und mit großen Übungsblättern die wichtigsten Grundfunktionen Schritt für Schritt kennen. Von der sicheren Auswahl starker Passwörter über das Versenden eigener Bilder bis zum Speichern digitaler Zugfahrkarten wird alles praktisch am eigenen Gerät ausprobiert.',
        correct: 'Technikkurs erklärt wichtige Smartphone-Funktionen Schritt für Schritt',
        explanation: 'Text 2 beschreibt einen Einsteigerkurs fürs Smartphone.',
      },
      {
        content:
          'Nach einer langen, arbeitsreichen Woche voller Termine suchen viele Menschen am Freitagabend nach einer ruhigen Möglichkeit, körperlich abzuschalten und tief durchzuatmen. In normalen Schwimmhallen geht es nachmittags und am frühen Abend jedoch oft laut und sportlich zu, sodass an echte Entspannung kaum zu denken ist.\n\nEin städtisches Freibad organisiert deshalb einmal im Monat von zwanzig bis dreiundzwanzig Uhr ein besonderes Spätschwimmen unter freiem Himmel. Hunderte warme Kerzen und schwimmende Lichter säumen den Beckenrand, während über Unterwasserlautsprecher ruhige Instrumentalmusik erklingt. Auf großen Bahnen gleiten Badegäste gemächlich durchs beleuchtete Wasser, ohne dass Sprungtürme geöffnet sind.',
        correct: 'Spätschwimmen am Abend lädt zur Entspannung ein',
        explanation: 'Text 3 bewirbt ruhige Schwimmabende bis spät abends.',
      },
      {
        content:
          'Wer in eine kleinere Wohnung zieht oder das alte Kinderzimmer endlich neu einrichtet, steht oft vor gut erhaltenen Tischen, Regalen und Kleiderschränken, für die plötzlich kein Platz mehr bleibt. Für den Sperrmüll sind die Möbel viel zu schade, doch der private Verkauf über Kleinanzeigen kostet häufig viel Zeit und Nerven.\n\nEin gemeinnütziger Sozialverein bietet deshalb eine unkomplizierte Lösung: Ehrenamtliche Helferinnen prüfen die Möbel per Foto, holen stabile Stücke mit dem Vereinsbus kostenlos ab und liefern sie direkt an Auszubildende, Studierende oder junge Menschen beim Einzug in ihre erste eigene Wohnung weiter.',
        correct: 'Möbelspenden helfen Auszubildenden und Studierenden beim Einzug',
        explanation: 'Text 4 beschreibt die Weitergabe gebrauchter Möbel.',
      },
      {
        content:
          'Viele Menschen nehmen sich jeden Herbst fest vor, endlich mehr für ihre Kondition zu tun, geben das Lauftraining aber bereits nach zehn Tagen frustriert wieder auf, weil sie sofort viel zu schnell losrennen und mit Seitenstechen stehen bleiben. Wer jahrelang keinen Ausdauersport gemacht hat, braucht vor allem einen behutsamen Einstieg ohne Leistungsdruck.\n\nIn mehreren Stadtparks starten ab Oktober deshalb kostenlose offene Laufgruppen speziell für Einsteigerinnen und Einsteiger. Unter erfahrener Leitung wechseln sich dreißig Minuten lang zwei Minuten leichtes Joggen und zwei Minuten zügiges Gehen ab, sodass alle entspannt im Gespräch bleiben und niemand zurückfällt.',
        correct: 'Lauftreff für Einsteiger kombiniert Gehen und leichtes Joggen',
        explanation: 'Text 5 ermutigt Laufanfänger ohne Leistungsdruck.',
      },
    ],
    distractors: [
      'Parkplätze in Wohngebieten kosten künftig hundert Euro pro Tag',
      'Handyläden verbieten Reparaturen an älteren Geräten',
      'Schwimmbäder dürfen abends kein Licht mehr einschalten',
      'Möbelhäuser liefern keine Betten mehr aus',
      'Joggen im Stadtpark wird zwischen Mai und Oktober verboten',
    ],
  }),
  makeB1Lesen1('b1-l1-tamara-jakob-paul', 'TAMARA/JAKOB PAUL', {
    texts: [
      {
        content:
          'In dicht bebauten Mietshäusern trauen sich viele Hobbymusikerinnen abends nach der Arbeit kaum noch, Tonleitern auf der Geige oder Akkorde auf dem Klavier zu üben, aus Sorge, dass sich erschöpfte Nachbarn oder schlafende Kleinkinder durch die dünnen Wände gestört fühlen. Ein eigenes schalldichtes Musikzimmer können sich die wenigsten leisten.\n\nDie städtische Musikbibliothek hat im zweiten Obergeschoss deshalb vier schallisolierte kleine Kabinen mit modernen elektrischen Klavieren und hochwertigen Kopfhörern eingerichtet. Mit einem gültigen Bibliotheksausweis lassen sich die Übungsräume werktags bis einundzwanzig Uhr für jeweils neunzig Minuten völlig kostenfrei reservieren.',
        correct: 'Bibliothek bietet ruhige Übungsräume für Musikinstrumente',
        explanation: 'Text 1 beschreibt das kostenlose Üben mit Kopfhörern.',
      },
      {
        content:
          'An sonnigen Wochenenden strömen tausende Wanderinnen und Wanderer in die beliebten Alpenregionen. Wenn auf schmalen Pfaden viel Betrieb herrscht oder eine große Serpentine lang erscheint, verlassen manche Ausflügler gedankenlos den markierten Weg und suchen sich quer über steile Almwiesen eine vermeintlich kürzere Abkürzung ins Tal.\n\nErfahrene Bergführer und Naturschutzranger warnen eindringlich vor diesem Verhalten: Durch unzählige Wanderschuhe entsteht auf nassen Hängen tiefe Bodenerosion, seltene geschützte Alpenblumen werden zertreten, und zugleich steigt auf glattem Gras die Gefahr schwerer Stürze erheblich. Wer auf den beschilderten Pfaden bleibt, schützt Tierwelt und eigene Gesundheit.',
        correct: 'Markierte Wanderwege schützen Natur und Sicherheit der Gäste',
        explanation: 'Text 2 erklärt, warum man auf offiziellen Wegen bleiben sollte.',
      },
      {
        content:
          'In der klassischen Gastronomie lagen die Portionsgrößen beim Mittagstisch oft so hoch, dass viele Büroangestellte nach dem Essen kaum noch konzentriert arbeiten konnten und einen beträchtlichen Teil von Kartoffeln, Nudeln oder Gemüse auf dem Teller zurückließen – der leider direkt in der Küche entsorgt werden musste.\n\nImmer mehr Innenstadtrestaurants bieten mittags nun bewusst kleinere „Business-Portionen“ zu einem rund zwanzig Prozent günstigeren Preis an. Die Gäste schätzen die leichte Mahlzeit ohne Nachmittagsmüdigkeit sehr, sparen Geld in der Mittagspause und freuen sich darüber, dass kaum noch brauchbare Lebensmittel weggeworfen werden.',
        correct: 'Kleinere Mittagsmenüs kommen bei Berufstätigen gut an',
        explanation: 'Text 3 zeigt Vorteile angepasster Mittagsportionen.',
      },
      {
        content:
          'Nach einer Knieoperation, einem Bänderriss beim Sport oder einem Beinbruch zu Hause brauchen Patientinnen und Patienten plötzlich für vier bis acht Wochen Unterarmgehstützen, einen leichten Rollstuhl oder einen stabilen Duschhocker. Wer solche Hilfsmittel sofort neu kauft, zahlt oft viel Geld und weiß nach der schnellen Genesung kaum, wohin mit den sperrigen Geräten im Keller.\n\nEin örtliches Sanitätshaus hat seinen Mietservice deshalb deutlich erweitert: Gegen eine geringe Wochengebühr lassen sich professionell gereinigte, technisch geprüfte Gehhilfen, Pflegebetten und Rollstühle ohne lange Wartezeit sofort mitnehmen und nach der Heilung einfach wieder zurückgeben.',
        correct: 'Medizinische Hilfsmittel lassen sich kurzfristig mieten',
        explanation: 'Text 4 informiert über das Ausleihen von Gehhilfen.',
      },
      {
        content:
          'In vielen Familien wachsen Kinder heute selbstverständlich mit zwei oder mehr Sprachen gleichzeitig auf, doch bei den bunten Bilderbuchregalen dominiert meist nur eine einzige Sprache. Wenn Eltern selbst noch nicht lange Deutsch sprechen, fehlt manchmal der Mut, gemeinsam neue Kinderbücher vorzulesen und über spannende Figuren zu plaudern.\n\nDie Stadtteilbücherei lädt deshalb jeden Freitagnachmittag um sechzehn Uhr zur zweisprachigen Vorlesestunde ein. Zunächst liest eine ehrenamtliche Vorleserin ein liebevoll illustriertes Märchen auf Türkisch, Arabisch oder Spanisch vor, direkt danach folgt genau dieselbe Geschichte auf Deutsch – so entdecken Kinder und Eltern die Freude am Lesen gemeinsam.',
        correct: 'Zweisprachige Vorlesestunden fördern Freude an Geschichten',
        explanation: 'Text 5 beschreibt mehrsprachiges Vorlesen für Kinder.',
      },
    ],
    distractors: [
      'Musikschulen schaffen Klavierunterricht für Kinder ab',
      'Wanderwege in den Alpen werden komplett gesperrt',
      'Krankenhäuser verbieten Besuche am Wochenende',
      'Restaurants servieren mittags keine warmen Speisen mehr',
      'Büchereien verleihen keine Bilderbücher an Familien',
    ],
  }),
  makeB1Lesen1('b1-l1-jan', 'JAN', {
    texts: [
      {
        content:
          'Immer mehr Naturbegeisterte verbinden am Wochenende eine entspannte Bahnfahrt mit einer längeren Radtour durch Nachbarregionen, um Staus auf den Landstraßen zu umgehen. In vielen Regionalzügen ist die Fahrradmitnahme außerhalb der Hauptverkehrszeiten oder in bestimmten Bundesländern sogar völlig kostenlos möglich.\n\nErfahrene Tourenplaner raten jedoch dazu, an sonnigen Samstagen möglichst frühe Verbindungen vor neun Uhr morgens zu wählen. Da die ausgewiesenen Mehrzweckabteile pro Zug meist nur Platz für zehn bis fünfzehn Räder bieten, werden später am Vormittag mitunter Fahrgäste mit Fahrrad nicht mehr eingelassen. Klapppedale und leicht abnehmbare Packtaschen erleichtern das Verstauen enorm.',
        correct: 'Tipps für entspannte Ausflüge mit Fahrrad und Regionalbahn',
        explanation: 'Text 1 gibt praktische Hinweise zur Fahrradmitnahme im Zug.',
      },
      {
        content:
          'Viele Hobbyfotografen glauben, erst mit einer schweren Spiegelreflexkamera und drei teuren Wechselobjektiven ließen sich ausdrucksstarke Urlaubsbilder oder lebendige Porträts aufnehmen. Dabei tragen fast alle ohnehin täglich ein leistungsfähiges Smartphone in der Jackentasche, dessen Möglichkeiten im Alltag kaum ausgeschöpft werden.\n\nBei einem zweistündigen Fotowalk durch die Altstadt zeigt ein Berufsfotograf kleinen Gruppen, worauf es wirklich ankommt: gezieltes Nutzen von natürlichem Seitenlicht, ruhige Perspektivwechsel statt ständigen Heranzoomens und einfache Regeln für den richtigen Bildausschnitt. Am Ende staunen die Teilnehmenden über völlig neue Aufnahmen aus ihrem normalen Handy.',
        correct: 'Fotowalk zeigt bessere Smartphone-Bilder ohne teure Technik',
        explanation: 'Text 2 beschreibt ein praxisnahes Fototraining mit dem Handy.',
      },
      {
        content:
          'Kurz vor dem Schulabschluss stehen viele Jugendliche vor Hunderten von Berufsbezeichnungen im Internet, können sich unter trockenen Beschreibungen wie „Kauffrau für Büromanagement“ oder „Anlagenmechaniker“ aber kaum etwas Konkretes vorstellen. Hochglanzbroschüren zeigen oft nur lächelnde Menschen am Laptop, verraten jedoch wenig über den echten Arbeitsalltag.\n\nAuf der regionalen Ausbildungsmesse in der Stadthalle stehen am kommenden Samstag deshalb keine klassischen Personalchefs hinter den Ständen, sondern rund achtzig junge Auszubildende im ersten und zweiten Lehrjahr. In persönlichen Gesprächen auf Augenhöhe berichten sie ehrlich über Arbeitszeiten, Berufsschule, gute Kollegen und knifflige Momente im Betrieb.',
        correct: 'Ausbildungsmesse ermöglicht Jugendlichen ehrliche Einblicke',
        explanation: 'Text 3 erklärt den direkten Austausch auf einer Berufsmesse.',
      },
      {
        content:
          'In vielen Wohnzimmern, Kellern und kleinen Hobbyateliers entstehen jedes Jahr beeindruckende Aquarelle, Landschaftsbilder und Skulpturen, die außer engen Verwandten kaum jemand zu Gesicht bekommt. Große Kunstgalerien in der Innenstadt bleiben für Freizeitkünstler meist unbezahlbar oder unzugänglich.\n\nIm großen Lichthof des Gemeinschaftshauses hängen ab dieser Woche deshalb dreißig ausgewählte Gemälde und Zeichnungen von kreativen Nachbarinnen und Nachbarn aus dem gesamten Viertel. Zur feierlichen Eröffnung am Freitagabend um achtzehn Uhr spielen ein lokales Akustikduo Live-Musik, und bei kostenlosen Getränken kommen Kunstschaffende und Besucher unkompliziert ins Gespräch.',
        correct: 'Lokale Kunstausstellung öffnet Türen für Nachbarn',
        explanation: 'Text 4 kündigt eine Ausstellung von Hobbykünstlern an.',
      },
      {
        content:
          'Wer zwei Wochen lang in den Urlaub fährt, kennt das mulmige Gefühl vor der Abreise: Wer gießt die empfindlichen Balkonblumen bei Sommerhitze, leert den überquellenden Briefkasten und schaut kurz nach dem Rechten, damit die Wohnung bewohnt wirkt? Nicht immer wohnen zuverlässige Verwandte in derselben Straße.\n\nÜber eine neue geschützte Tauschliste im Stadtteiltreff finden Haus- und Wohnungsbesitzer nun verlässliche Nachbarinnen ganz in der Nähe. Das Prinzip basiert auf fairer Gegenseitigkeit ohne Bezahlung: Wer im Juli eine Woche lang Blumen gießt und die Katze füttert, darf im Herbst umgekehrt fest auf dieselbe Unterstützung während der eigenen Reise zählen.',
        correct: 'Nachbarschaftshilfe sorgt im Urlaub für versorgte Wohnungen',
        explanation: 'Text 5 beschreibt gegenseitige Urlaubsvertretung in der Nachbarschaft.',
      },
    ],
    distractors: [
      'Regionalzüge fahren künftig ohne Fahrradabteile',
      'Fotokameras sind in Fußgängerzonen nicht erlaubt',
      'Berufsschulen verlegen Unterricht vollständig auf Sonntag',
      'Galerien verlangen hohe Eintrittspreise für Stadtbewohner',
      'Postämter behalten Briefe während der Ferien grundsätzlich ein',
    ],
  }),
  makeB1Lesen1('b1-l1-viktor', 'VIKTOR', {
    texts: [
      {
        content:
          'Wenn auf dem Schreibtisch ein wichtiges Projekt nach dem anderen eintrifft, vergessen viele Büroangestellte stundenlang, ausreichend zu trinken. Erst am späten Nachmittag melden sich leichte Kopfschmerzen, trockene Lippen und spürbare Müdigkeit – oft ohne dass man den Zusammenhang mit dem Flüssigkeitsmangel sofort bemerkt.\n\nErnährungsberater empfehlen deshalb einfache sichtbare Erinnerungen direkt im Blickfeld statt komplizierter Trink-Apps: Eine große gläserne Wasserkaraffe neben dem Bildschirm, die fest bis zur Mittagspause einmal geleert wird, wirkt erstaunlich zuverlässig. Wer Leitungswasser mit zwei Scheiben Zitrone oder frischer Minze verfeinert, greift zudem deutlich lieber und häufiger zum Glas.',
        correct: 'Einfache Tricks helfen beim ausreichenden Trinken am Arbeitsplatz',
        explanation: 'Text 1 gibt Tipps gegen zu wenig Flüssigkeitsaufnahme.',
      },
      {
        content:
          'Mechanische Armbanduhren und historische Wanduhren verlangen ruhige Hände, jahrelange Geduld und präzises technisches Wissen bis in kleinste Zahnräder hinein. In vielen Kleinstädten mussten ältere Uhrmachermeister ihre Geschäfte in den letzten Jahren altersbedingt schließen, weil sich kein junger Mensch mehr für das traditionelle Handwerk bewarb.\n\nIn der kleinen Familienwerkstatt für Uhren und Schmuck am Marktplatz freut man sich nun über eine erfreuliche Ausnahme: Zum ersten Mal seit fünf Jahren beginnt im September wieder eine motivierte Auszubildende ihre dreijährige Lehre. Der Betrieb gibt sein seltenes Wissen weiter und sichert damit langfristig verlässlichen Reparaturservice im Ort.',
        correct: 'Handwerksbetrieb sichert Nachwuchs in seltenem Beruf',
        explanation: 'Text 2 berichtet über Ausbildung im Uhrmacherhandwerk.',
      },
      {
        content:
          'In den zweiwöchigen Osterferien fällt Kindern bei wechselhaftem Aprilwetter zu Hause manchmal schnell die Decke auf den Kopf, wenn Eltern arbeiten müssen oder der Spielplatz im Regen matschig bleibt. Für lange teure Freizeitpark-Besuche reicht zudem weder die Zeit noch immer das Familienbudget.\n\nDer örtliche Sportverein verwandelt die große Dreifach-Turnhalle der Grundschule deshalb zehn Tage lang in eine bunte Abenteuer-Landschaft für Kinder bis zehn Jahre. Neben einer sicheren niedrigen Kletterwand stehen Balancierbalken, Schaukelringe und hohe Türme aus Weichbodenmatten bereit – für einen symbolischen Eintritt von zwei Euro dürfen alle nach Herzenslust toben.',
        correct: 'Abenteuer-Turnhalle bietet Kindern Bewegungsspaß in den Ferien',
        explanation: 'Text 3 stellt ein Ferienangebot zum Toben vor.',
      },
      {
        content:
          'Vor einigen Jahren zählten bei der Buchung eines Urlaubshotels fast ausschließlich der Blick auf das Meer, ein großes Frühstücksbuffet und möglichst niedrige Übernachtungspreise. In jüngster Zeit berichten Reisebüros und Buchungsportale jedoch von einem spürbaren Wandel in den Wünschen vieler Urlauberinnen und Urlauber.\n\nImmer mehr Reisende achten gezielt auf anerkannte Umweltzeichen für Hotels und Pensionen. Gefragt sind Häuser, die nachweislich Strom aus Solaranlagen beziehen, Käse und Gemüse von regionalen Bauernhöfen einkaufen, auf winzige Einweg-Shampoopackungen verzichten und ihren Gästen kostenlos Fahrräder für Ausflüge zur Verfügung stellen.',
        correct: 'Nachhaltige Hotels gewinnen bei Urlaubern an Bedeutung',
        explanation: 'Text 4 beschreibt steigendes Interesse an umweltfreundlichen Hotels.',
      },
      {
        content:
          'Viele Kinder wünschen sich plötzlich begeistert eine eigene Geige, eine Querflöte oder eine akustische Gitarre, nachdem sie ein Schulkonzert gehört haben. Für Eltern ist der sofortige Kauf eines guten Instruments jedoch oft eine teure Entscheidung – zumal niemand im Voraus sicher weiß, ob die Begeisterung auch nach sechs Monaten noch anhält.\n\nDie städtische Musikschule erleichtert diesen Einstieg daher mit einem unkomplizierten Mietprogramm. Gegen eine sehr niedrige Monatsgebühr erhalten Schülerinnen und Schüler passende Kindergrößen von Geigen, Klarinetten, Celli und Gitarren für ein ganzes Probehalbjahr leihweise mit nach Hause, bevor eine endgültige Entscheidung fällt.',
        correct: 'Leihinstrumente erleichtern Kindern den Einstieg in die Musik',
        explanation: 'Text 5 erklärt das Ausleihen von Instrumenten zum Testen.',
      },
    ],
    distractors: [
      'Büroküchen schließen ab sofort für alle Angestellten',
      'Uhren dürfen in der Stadt nicht mehr repariert werden',
      'Grundschulen schaffen den Sportunterricht komplett ab',
      'Flugreisen werden für Familien völlig kostenlos',
      'Musikschulen verbieten eigene Gitarren im Unterricht',
    ],
  }),
  makeB1Lesen1('b1-l1-alex-cora', 'ALEX & CORA', {
    texts: [
      {
        content:
          'Wer seine erste gemeinsame Wohnung einrichtet, merkt im Möbelhaus rasch, wie teuer massive Holzregale und stabile Kommoden mittlerweile geworden sind. Billige Pressspanmöbel wackeln dafür oft schon nach dem ersten kleinen Umzug und halten kaum schwere Bildbände oder Ordner aus.\n\nEin junges Paar aus Bremen zeigt in einem lokalen Wohnmagazin eine überraschend einfache und stilvolle Alternative: Über ein benachbartes Weingut besorgten sich die beiden zwölf gebrauchte Holzkisten für wenig Geld, schliffen die Oberflächen glatt, strichen sie mit natürlichem Leinöl und verschraubten sie innerhalb eines Wochenendes zu einem individuellen Bücherregal – Gesamtkosten unter dreißig Euro.',
        correct: 'Kreative Möbelideen aus gebrauchten Kisten schonen den Geldbeutel',
        explanation: 'Text 1 zeigt preiswertes Selberbauen aus Holzkisten.',
      },
      {
        content:
          'Viele Selbstständige, Studierende und Angestellte im Homeoffice kennen das Problem: Am eigenen Küchentisch verliert man irgendwann die Konzentration, während gewöhnliche Kaffeehäuser oft entweder zu laut sind oder ungern Gäste sehen, die vier Stunden lang bei einem einzigen Espresso den Laptop aufklappen.\n\nIn mehreren Stadtvierteln entstehen deshalb ruhige Co-Working-Cafés als neue Mischung aus Arbeitsplatz und Kaffeehaus. Gegen einen fairen, minutengenauen Stundentarif nutzen Besucher schnelles Internet, ergonomische Stühle, zahlreiche Steckdosen und schallgedämpfte Ecken – und frisch gebrühter Kaffee, Tee und stilles Wasser sind im Tarif bereits unbegrenzt enthalten.',
        correct: 'Arbeits-Cafés bieten flexible Schreibtische außerhalb des Büros',
        explanation: 'Text 2 beschreibt Cafés zum konzentrierten Arbeiten.',
      },
      {
        content:
          'Klassische Dating-Apps auf dem Smartphone empfinden viele Alleinstehende zunehmend als oberflächlich und ermüdend, während traditionelle Kennenlern-Abende in lauten Bars oft verkrampfte Gespräche erzwingen. Wer neu in einer Stadt wohnt, wünscht sich häufig schlicht lockere Begegnungen bei einer gemeinsamen Aktivität.\n\nImmer beliebter werden deshalb organisierte Koch-Events für kleine Gruppen von acht bis zwölf Singles. In entspannter Atmosphäre schnippeln jeweils zwei Personen gemeinsam an einer Vorspeise oder rühren am Herd am Dessert, wechseln zwischen den Gängen die Küchenteams und kommen beim anschließenden Essen ganz ungezwungen ins Gespräch.',
        correct: 'Koch-Events bringen neue Kontakte in entspannter Runde',
        explanation: 'Text 3 beschreibt gemeinsames Kochen zum Kennenlernen.',
      },
      {
        content:
          'Sobald die Temperaturen im Juni und Juli angenehm mild bleiben, möchte kaum jemand den lauen Sommerabend in einem fensterlosen, stickigen Theatersaal verbringen. Dennoch müssen Kulturbegeisterte in den warmen Monaten keineswegs auf lebendige Schauspielkunst und Musik verzichten.\n\nDas kleine Ensemble im historischen Schlosspark öffnet ab kommendem Wochenende wieder seine beliebte Open-Air-Bühne unter alten Lindenbäumen. Auf dem Programm stehen spritzige Sommerkomödien und bekannte Klassiker bei freier Platzwahl auf den grünen Wiesenstufen: Besucher dürfen ausdrücklich eigene weiche Sitzkissen, Decken und kleine Picknickkörbe für den Abend mitbringen.',
        correct: 'Freiluft-Theater verbindet Kulturgenuss mit Sommerabend-Picknick',
        explanation: 'Text 4 lädt zum Open-Air-Theater im Park ein.',
      },
      {
        content:
          'Nach einem Sehtest oder dem Kauf eines neuen modischen Gestells wandern alte Brillen bei Millionen Menschen stillschweigend in eine Schreibtischschublade – zum Wegwerfen fühlen sie sich viel zu hochwertig an, doch im eigenen Alltag braucht man sie schlicht nicht mehr.\n\nEin engagierter Optikerbetrieb sammelt solche abgelegten Sehhilfen in allen Filialen der Region nun in großen Sammelboxen ein. Ehrenamtliche Fachkräfte reinigen die Gestelle gründlich, messen die genaue Glasstärke neu aus und schicken die geprüften Brillen an soziale Hilfsprojekte in ländlichen Regionen weltweit, wo sich viele Menschen dringend benötigte Sehhilfen sonst kaum leisten können.',
        correct: 'Sammelaktion gibt alten Sehhilfen einen sinnvollen Zweck',
        explanation: 'Text 5 beschreibt das Spenden gebrauchter Brillen.',
      },
    ],
    distractors: [
      'Möbelhäuser verschenken ab Mai neue Sofas an Studierende',
      'Cafés schalten in ganz Deutschland das WLAN ab',
      'Theateraufführungen finden nur noch morgens statt',
      'Optiker verkaufen Brillen künftig ausschließlich ohne Gläser',
      'Parks bleiben in den Sommermonaten ab 17 Uhr verschlossen',
    ],
  }),
  makeB1Lesen1('b1-l1-rita', 'RITA', {
    texts: [
      {
        content:
          'Straßenlärm, ständige Benachrichtigungen auf dem Smartphone und volle Kalender lassen vielen Menschen im Alltag kaum noch Raum, einmal ganz zur Ruhe zu kommen. Selbst bei Spaziergängen am Wochenende schauen wir oft reflexartig auf das Display oder telefonieren unterwegs.\n\nEin erfahrener Naturpädagoge lädt deshalb jeden Donnerstag um neunzehn Uhr zu einer geführten stillen Abendwanderung durch den Stadtwald ein. Zu Beginn der sechzigminütigen Runde schalten alle Teilnehmenden ihre Handys komplett aus. Ohne Smalltalk lauscht die Gruppe bewusst dem Rascheln der Blätter im Wind, späten Vogelstimmen und dem Knirschen des Waldbodens.',
        correct: 'Stille Waldspaziergänge helfen beim Abschalten vom Lärm',
        explanation: 'Text 1 stellt handyfreie Abendwanderungen in der Natur vor.',
      },
      {
        content:
          'Zwischen grauem Asphalt und dicht bebauten Hausfassaden finden Wildbienen, Hummeln und bunte Schmetterlinge in Großstädten häufig viel zu wenig Nahrung, weil modische Steingärten oder reine Rasenflächen kaum noch Nektar und Pollen bieten. Dabei lässt sich schon auf kleinstem Raum wirksam helfen.\n\nIn der städtischen Gärtnerei erhalten Bürgerinnen und Bürger im April und Mai deshalb kostenlos kleine Tütchen mit heimischen, mehrjährigen Blumenmischungen für Balkonkästen und Fensterbretter. Die speziell ausgewählten Sorten wie Kornblume, Salbei und Klatschmohn blühen vom Juni bis in den späten September hinein und verwandeln graue Häuserzeilen in farbenfrohe Nahrungsinseln.',
        correct: 'Bunte Balkonblumen unterstützen Insekten mitten in der Stadt',
        explanation: 'Text 2 beschreibt kostenlose Saatgut-Aktionen für Bienen.',
      },
      {
        content:
          'Stricken, Häkeln und einfache Reparaturen mit Nadel und Faden erleben gerade bei jüngeren Menschen wieder große Beliebtheit – nicht zuletzt als beruhigender Ausgleich zur täglichen Arbeit am Computer. Wer jedoch allein vor einem Video im Internet an einem komplizierten Muster verzweifelt, legt die Wolle manchmal frustriert wieder weg.\n\nJeden zweiten Dienstagabend ab achtzehn Uhr treffen sich Handarbeitsbegeisterte jeden Alters deshalb im warmen Gemeindesaal bei Kräutertee und frischem Gebäck. Erfahrene Teilnehmerinnen zeigen Anfängerinnen geduldig den ersten Maschenanschlag oder retten heruntergefallene Maschen, während nebenbei geplaudert und gelacht wird.',
        correct: 'Handarbeits-Treff verbindet Kreativität und gemütlichen Austausch',
        explanation: 'Text 3 lädt zu einem offenen Handarbeitsabend ein.',
      },
      {
        content:
          'Viele Verbraucherinnen ärgern sich darüber, dass günstiges Brot aus industriellen Backstraßen schon am nächsten Tag trocken krümelt oder zäh wie Gummi schmeckt. Ursache dafür sind häufig zu kurze Gehzeiten des Teigs und fehlende natürliche Sauerteige, die eigentlich für Feuchtigkeit sorgen.\n\nEine traditionelle Familienbäckerei im Stadtteil testet nun eine alte Rezeptur mit frisch gemahlenem regionalem Dinkelmehl und einer besonders langen Ruhezeit von über achtzehn Stunden. Durch die langsame Reifung entwickelt der Teig nicht nur ein herrlich nussiges Aroma, sondern die Brote bleiben ganz ohne künstliche Zusatzstoffe bis zu fünf Tage lang saftig.',
        correct: 'Traditionelles Backen sorgt für länger frisches Brot',
        explanation: 'Text 4 erläutert Vorteile von regionalem Dinkelbrot.',
      },
      {
        content:
          'Montagmorgens um sieben Uhr liegen viele Menschen noch müde unter der Decke und starten mit einem hastigen Kaffee schwunglos in die neue Arbeitswoche. Im städtischen Freibad herrscht zu dieser frühen Stunde dagegen bereits eine erstaunlich wache und herzliche Stimmung auf den Bahnen.\n\nJeden Montagmorgen pünktlich zur Öffnung um sieben Uhr trifft sich dort eine offene Gruppe für Frühschwimmerinnen und Frühschwimmer aller Leistungsstufen. Nach einer halben Stunde gleichmäßigen Schwimmens im klaren Wasser – und auf Wunsch einem schnellen Espresso am Kiosk – berichten viele Teilnehmende, dass sie sich den gesamten Arbeitstag spürbar frischer und belastbarer fühlen.',
        correct: 'Frühes Schwimmen bringt Energie für die Arbeitswoche',
        explanation: 'Text 5 beschreibt motivierende Frühschwimm-Treffen.',
      },
    ],
    distractors: [
      'Wälder dürfen nach Sonnenuntergang nicht mehr betreten werden',
      'Bäckereien schließen dienstags wegen Stromsparmaßnahmen',
      'Freibäder öffnen erst ab zwölf Uhr mittags',
      'Handys werden in öffentlichen Bussen verboten',
      'Blumenkästen auf Balkonen sind ab Herbst untersagt',
    ],
  }),
  makeB1Lesen1('b1-l1-miroslav', 'MIROSLAV', {
    texts: [
      {
        content:
          'Ob der Heizkörper im Herbst gluckert, ein tropfender Wasserhahn eine neue Dichtung benötigt oder eine Zimmerwand nach dem Auszug sauber weiß gestrichen werden muss – wegen kleiner Arbeiten findet man heute oft wochenlang keinen Handwerksbetrieb, oder die Anfahrt kostet mehr als das Ersatzteil selbst.\n\nImmer mehr junge Handwerkerinnen und Meister nutzen deshalb kurze, leicht verständliche Erklärvideos im Internet, um Laien solche Arbeiten genau zu zeigen. Schritt für Schritt erklären sie, welches Werkzeug wirklich nötig ist, welche typischen Anfängerfehler man vermeiden sollte und ab wann aus Sicherheitsgründen doch ein Profi gerufen werden muss.',
        correct: 'Online-Videos geben hilfreiche Anleitungen für kleine Hausarbeiten',
        explanation: 'Text 1 zeigt praktische Heimwerker-Tipps von Profis im Netz.',
      },
      {
        content:
          'Immer mehr Berufspendler aus den Vororten legen ihren täglichen Weg zum Bahnhof heute mit einem elektrischen Fahrrad zurück, weil sie damit auch leichte Steigungen völlig ohne Stau bewältigen. Bislang zögerten jedoch viele vor dieser Lösung, da hochwertige E-Bikes an offenen Fahrradständern leider ein beliebtes Ziel für Diebe sind.\n\nAm zentralen Hauptbahnhof stehen seit Kurzem nun vierzig abschließbare Stahlboxen bereit, die sich bequem per Chipkarte oder Smartphone buchen lassen. Jede einzelne Box bietet zusätzlich eine wettergeschützte Steckdose, sodass Pendler ihr Rad diebstahlsicher abstellen und den Akku während der achtstündigen Arbeitszeit bequem laden können.',
        correct: 'Sichere Fahrradboxen am Bahnhof erleichtern Umstieg auf E-Bikes',
        explanation: 'Text 2 beschreibt moderne Fahrradboxen mit Ladefunktion.',
      },
      {
        content:
          'Mit Beginn des Studiums ändert sich für viele junge Erwachsene nicht nur der Stundenplan, sondern auch der Blick auf den Geldbeutel. Nach Miete, Semesterticket und Lernmaterialien bleibt am Monatsende oft nur ein knappes Budget für Lebensmittel übrig – Fertigpizzas liefern auf Dauer jedoch kaum Vitamine.\n\nEin Wirtschaftsinformatik-Student aus Münster hat seine eigenen erprobten Lieblingsrezepte nun in einem handlichen Kochbuch gesammelt. Alle zwanzig Gerichte – von roten Linsensuppen bis zur schnellen Gemüsepfanne mit Haferflocken – kosten pro Portion garantiert unter drei Euro, kommen mit maximal sechs Zutaten aus und schmecken trotzdem abwechslungsreich.',
        correct: 'Günstige Rezepte helfen Studierenden beim Sparen im Alltag',
        explanation: 'Text 3 stellt preiswerte, gesunde Kochideen vor.',
      },
      {
        content:
          'Im modernen Vereinssport dreht sich selbst in unteren Ligen oft alles um Tabellenpunkte, harte Zweikämpfe und verbissenen Ehrgeiz. Viele Hobbysportler wünschen sich dagegen schlicht ein bewegungsreiches Miteinander, bei dem man miteinander lacht und nach dem Abpfiff noch gemütlich zusammensitzt.\n\nAuf dem Sportplatz am Stadtrand findet am kommenden Sonntag daher ein großes freundschaftliches Freizeitturnier zwischen gemischten Teams aus örtlichen Betrieben, Bäckereien, Nachbarschaften und Vereinen statt. Gespielt wird ohne Schiedsrichter auf kleineren Feldern; einen Pokal gibt es nicht für die meisten Tore, sondern für die fairste Mannschaft des Tages.',
        correct: 'Freizeitturnier feiert Fairplay und Teamgeist im Viertel',
        explanation: 'Text 4 beschreibt ein gemeinschaftliches Amateurturnier.',
      },
      {
        content:
          'Wer am Wochenende eine unbekannte Altstadt besucht, muss sich heute nicht mehr zwingend Punkt vierzehn Uhr mit fünfzig anderen Gästen hinter einem bunten Regenschirm am Rathaus versammeln, um etwas über historische Gebäude zu erfahren. Feste Führungszeiten passen oft schlicht nicht zum eigenen Zugfahrplan oder einer spontanen Kaffeepause.\n\nViele Städte und Tourismusbüros stellen auf ihren Internetseiten deshalb kostenlose Audio-Spaziergänge zum Herunterladen bereit. Mit Kopfhörern schlendert man im eigenen Tempo durch ruhige Seitenstraßen, pausiert beliebig lange an schönen Plätzen und hört dabei unterhaltsame Anekdoten von Stadthistorikern direkt auf dem Smartphone.',
        correct: 'Digitale Stadtführungen machen Sightseeing flexibel möglich',
        explanation: 'Text 5 empfiehlt kostenlose Audio-Touren fürs Smartphone.',
      },
    ],
    distractors: [
      'Bahnhöfe verbieten alle Fahrräder in der Innenstadt',
      'Handwerker übernehmen ab sofort keine Reparaturen mehr',
      'Fußballplätze bleiben sonntags für Besucher geschlossen',
      'Kochbücher dürfen nicht mehr in Bibliotheken stehen',
      'E-Bikes werden wegen zu hoher Geschwindigkeiten verboten',
    ],
  }),
  makeB1Lesen1('b1-l1-karla', 'KARLA', {
    texts: [
      {
        content:
          'In vielen Geschäften haben Eltern manchmal ein schlechtes Gewissen, wenn Kinder neugierig durch die Gänge streifen oder lange in Büchern blättern möchten, ohne dass sofort etwas gekauft wird. Dabei wächst echte Begeisterung fürs Lesen genau dann, wenn junge Leserinnen in Ruhe selbst entdecken dürfen, was ihnen gefällt.\n\nEine kleine Buchhandlung am Schillerplatz hat deshalb bewusst eine bunte, gemütliche Leseecke mit weichen Sesseln und Teppichen eingerichtet. Nach Schulschluss dürfen Kinder und Jugendliche hier ausdrücklich so lange wie gewünscht Bilderbücher, Comics und Abenteuerromane anschauen und darin schmökern – völlig ohne Kaufzwang.',
        correct: 'Kinderfreundliche Leseecke lädt zum Schmökern im Laden ein',
        explanation: 'Text 1 beschreibt eine offene Leseecke für Kinder.',
      },
      {
        content:
          'Nach den milden Tagen im zeitigen Frühjahr fallen an Spazierwegen entlang des Flusses oft hunderte weggeworfene Getränkeflaschen, zerrissene Plastiktüten und alte Zigarettenschachteln ins Auge, die im hohen Gras gelegen haben. Wenn der nächste Regen kommt, treibt ein großer Teil dieses Unrats unaufhaltsam weiter bis ins Meer.\n\nEinen ganzen Samstagvormittag lang zogen über hundert Freiwillige aus Vereinen, Schulen und Familien deshalb gemeinsam mit Greifzangen, Handschuhen und stabilen Müllsäcken durch das Ufergebüsch. Nach vier Stunden füllten sie zwei große Container mit Abfall – und als Dankeschön lud die Stadt anschließend alle Helferinnen zu heißer Gemüsesuppe am Bootshaus ein.',
        correct: 'Gemeinsame Putzaktion befreit Flussufer von Abfall',
        explanation: 'Text 2 berichtet von einer freiwilligen Aufräumaktion.',
      },
      {
        content:
          'In unzähligen Schuhkartons auf Dachböden und in alten Kellern schlummern vergilbte Familienalben, alte Postkarten, Super-8-Filme und Schnappschüsse vom früheren Wochenmarkt oder den ersten Straßenbahnen. Was privat oft kaum noch jemand anschaut, ist für Historikerinnen und Heimatforscher ein unersetzlicher Schatz über das Alltagsleben vergangener Generationen.\n\nDas städtische Archiv bittet Bürgerinnen und Bürger jetzt um Mithilfe für eine große Ausstellung zur Stadtchronik der 1970er-Jahre. Gesucht werden persönliche Fotografien von Straßenfesten, Arbeitsplätzen und Schulfahrten. Alle geliehenen Originale werden vor Ort professionell eingescannt und selbstverständlich unversehrt an ihre Besitzer zurückgegeben.',
        correct: 'Stadtarchiv sammelt private Erinnerungsfotos aus vergangenen Jahrzehnten',
        explanation: 'Text 3 bittet Bürger um historische Alltagsfotos.',
      },
      {
        content:
          'Viele Erwachsene würden sich gern einmal wieder richtig zu schwungvoller Musik bewegen, melden sich in klassischen Tanzschulen aber nie an, weil ihnen im Alltag schlicht ein fester Tanzpartner fehlt. Bei reinen Paarkursen stehen Einzelpersonen oft verlegen am Rand oder warten auf freie Plätze.\n\nEine moderne Tanzschule im Zentrum bricht nun mit dieser Tradition und startet einen lockeren Abendkurs exklusiv für Solo-Tänzerinnen und Solo-Tänzer. Zu mitreißender Pop-, Latin- und Swingmusik wird jede Woche eine abwechslungsreiche kleine Choreografie eingeübt – ohne komplizierte Schrittprüfungen, allein für Freude an Bewegung, Rhythmus und guter Laune.',
        correct: 'Tanzkurs für Solo-Tänzer sorgt für Bewegung und gute Laune',
        explanation: 'Text 4 beschreibt einen Tanzkurs ohne festen Tanzpartner.',
      },
      {
        content:
          'Wenn die Temperaturen im Juli und August mittags über zweiunddreißig Grad steigen, heizen sich steinerne Einkaufsstraßen und Haltestellen besonders stark auf. Gerade für ältere Menschen mit vollen Einkaufstaschen oder kleine Kinder wird der Heimweg durch die Sonne schnell anstrengend und belastend für den Kreislauf.\n\nEine Apotheke mitten an der Hauptstraße reagiert mit einer kleinen, aber sehr herzlichen Geste: Direkt vor dem Eingang steht an heißen Sommertagen von elf bis siebzehn Uhr ein gekühlter Wasserspender mit biologisch abbaubaren Bechern bereit. Jeder Passant – ob Kunde oder nicht – darf sich kostenlos erfrischen und im Schatten kurz verschnaufen.',
        correct: 'Kostenlose Wasserstation hilft Fußgängern an heißen Tagen',
        explanation: 'Text 5 zeigt eine kleine Erfrischungsaktion bei Hitze.',
      },
    ],
    distractors: [
      'Buchhandlungen verbieten Kindern das Berühren von Büchern',
      'Apotheken schließen bei über dreißig Grad im Sommer',
      'Tanzschulen nehmen nur noch Paare ab sechzig Jahren auf',
      'Flussufer dürfen ab Mai nicht mehr gereinigt werden',
      'Archive vernichten alle alten Fotografien aus Platzmangel',
    ],
  }),
  makeB1Lesen1('b1-l1-moritz', 'MORITZ', {
    texts: [
      {
        content:
          'Viele Kinder und Jugendliche erkennen im Alltag zwar Dutzende Automarken oder Smartphone-Symbole auf den ersten Blick, können beim Spaziergang aber kaum noch eine Buche von einer Eiche oder eine Birke von einer Erle unterscheiden. Im theoretischen Schulunterricht bleiben trockene Zeichnungen im Buch oft abstrakt.\n\nEin neu angelegter zwei Kilometer langer Naturlehrpfad durch den Stadtpark verbindet Bewegung an der frischen Luft nun spielerisch mit Entdeckerfreude. Zwanzig typische heimische Baumarten tragen wetterfeste Holztafeln mit klaren Fotos von Blättern und Rinde sowie kleinen Klappfenstern mit spannenden Rätselfragen für Familien und Schulklassen.',
        correct: 'Lehrpfad im Park vermittelt Wissen über heimische Bäume',
        explanation: 'Text 1 beschreibt einen beschilderten Naturlehrpfad.',
      },
      {
        content:
          'Wer als selbstständige Grafikerin, Übersetzer oder Webentwicklerin ausschließlich am eigenen Schreibtisch zu Hause arbeitet, spart zwar zunächst Miete, vermisst aber nach einigen Monaten oft den lebhaften Austausch mit anderen Berufstätigen und verliert manchmal das Gefühl für klare Feierabende.\n\nDrei Freiberufler aus unterschiedlichen Branchen haben sich deshalb zusammengetan und ein helles, geräumiges Büro nur fünf Minuten vom Hauptbahnhof entfernt gemeinsam angemietet. Sie teilen sich schnelle Internetleitung, Farbdrucker, Besprechungstisch und die große Siebträger-Kaffeemaschine – die Kosten liegen pro Person kaum höher als ein Monatsticket, und die Arbeit macht wieder doppelt Spaß.',
        correct: 'Gemeinsames Büro spart Selbstständigen Kosten und Einsamkeit',
        explanation: 'Text 2 erklärt Vorteile einer Bürogemeinschaft.',
      },
      {
        content:
          'Viele Jugendliche spielen zu Hause allein im Kinderzimmer Gitarre, Keyboard oder Schlagzeug oder singen heimlich zu ihren Lieblingsliedern, weil ihnen Gleichaltrige für eine eigene Gruppe fehlen. Dabei macht gemeinsames Musizieren im Takt meist erst richtig Mut und bringt völlig neue Ideen hervor.\n\nJeden Mittwochnachmittag zwischen sechzehn und achtzehn Uhr treffen sich musikbegeisterte Jugendliche zwischen dreizehn und achtzehn Jahren im schallisolierten Keller des Jugendclubs zur offenen Bandprobe. Verstärker, Mikrofone und Schlagzeug stehen bereit – egal ob Anfänger mit drei Akkorden oder fortgeschrittene Sängerin, jede und jeder kann spontan dazukommen und mitspielen.',
        correct: 'Offene Jugendband sucht weitere musikalische Mitspieler',
        explanation: 'Text 3 lädt Jugendliche zum gemeinsamen Musizieren ein.',
      },
      {
        content:
          'Wenn draußen im Januar und Februar eisiger Wind weht, stehen viele Menschen vor einem unangenehmen Problem: Alleinstehende Senioren, Studierende oder Haushalte mit schmalem Budget sparen aus Angst vor hohen Heizkosten oft an der eigenen Wohnungswärme, während Cafés schon für eine kleine Tasse Kaffee mehrere Euro verlangen.\n\nMehrere Kirchengemeinden und Sozialverbände öffnen in der kalten Jahreszeit deshalb tagsüber ihre hellen Gemeindesäle als kostenlose „Warme Stuben“ für alle Menschen aus dem Viertel. Bei angenehmer Raumtemperatur liegen aktuelle Tageszeitungen aus, heißer Tee und Gebäck stehen kostenlos bereit, und niemand muss etwas verzehren.',
        correct: 'Warme Aufenthaltsräume bieten im Winter kostenlose Begegnung',
        explanation: 'Text 4 beschreibt offene, beheizte Treffpunkte im Winter.',
      },
      {
        content:
          'Bei Urlaubsplänen denken die meisten Menschen sofort an weit entfernte Traumstrände, lange Autobahnstaus oder teure Flugtickets – und übersehen dabei oft reizvolle Burgen, klare Badeseen und historische Fachwerkstädtchen im Umkreis von gerade einmal vierzig Kilometern vor der eigenen Haustür.\n\nEin kleines Regionalverlagsteam hat deshalb ein kompaktes Ausflugsheft mit zwölf abwechslungsreichen Tagestouren zusammengestellt, die sämtlich bequem und stressfrei mit regulären Regionalbussen erreichbar sind. Neben genauen Abfahrtszeiten und leichten Wanderkarten enthält das Heft auch Tipps für günstige Dorfgasthäuser und schattige Picknickplätze unterwegs.',
        correct: 'Reiseführer zeigt attraktive Tagesziele in der eigenen Umgebung',
        explanation: 'Text 5 empfiehlt Ausflugstipps in der näheren Region.',
      },
    ],
    distractors: [
      'Stadtparks fällen alle alten Bäume wegen Umbau',
      'Selbstständige dürfen keine Büros mehr gemeinsam mieten',
      'Jugendclubs verbieten laute Musikinstrumente',
      'Buslinien fahren am Wochenende nur noch nachts',
      'Kirchen schließen im Winter komplett für Besucher',
    ],
  }),
];
