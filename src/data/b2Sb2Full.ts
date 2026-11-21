import type { Sprachbausteine2Exercise } from '../types/exam';

function makeB2Sb2(
  id: string,
  title: string,
  paragraphs: string[],
  solutions: Record<number, string>,
  distractors: string[],
  explanations: Record<number, string>
): Sprachbausteine2Exercise {
  const solWords = Object.values(solutions);
  const rawBank = Array.from(new Set([...solWords, ...distractors]));
  const wordBank = [...rawBank].sort((a, b) =>
    a.toLowerCase().localeCompare(b.toLowerCase(), 'de')
  );
  return {
    id,
    level: 'B2',
    category: 'sprachbausteine-2',
    title,
    paragraphs,
    wordBank,
    solutions,
    explanations,
  };
}

export const B2_SB2_FULL: Sprachbausteine2Exercise[] = [
  makeB2Sb2(
    'b2-sb2-theater',
    'Theater für Kinder und\nJugendliche',
    [
      'Theater fördert nicht nur die Kreativität, {{1}} auch die Körpererfahrung von Kindern. Der Verein „Jugendhilfe Düsseldorf e. V.“ arbeitet {{2}} vielen Jahren in der Jugendförderung und unterstützt daher ein neues Bühnenprojekt.',
      'Bis zu zwanzig Mädchen und Jungen werden {{3}} dem kommenden Jahr ihre ersten eigenen Szenen einstudieren. Allen Mitarbeitern ist {{4}} besonders wichtig, dass die Jugendlichen Anerkennung erhalten, {{5}} ihr Selbstvertrauen wächst. Aktuell sammelt das Zentrum Spenden, {{6}} weitere Kostüme finanzieren zu können.',
    ],
    { 1: 'sondern', 2: 'seit', 3: 'ab', 4: 'es', 5: 'damit', 6: 'um' },
    ['obwohl', 'wegen', 'aber', 'denn'],
    {
      1: '„nicht nur ..., sondern auch“.',
      2: 'Zeitdauer bis in die Gegenwart: „seit vielen Jahren“.',
      3: 'Zukünftiger Beginn: „ab dem kommenden Jahr“.',
      4: 'Korrelat zum dass-Satz: „Allen Mitarbeitern ist es wichtig, dass ...“.',
      5: 'Finalsatz mit Subjektwechsel: „damit ihr Selbstvertrauen wächst“.',
      6: 'Finalsatz mit Infinitiv: „um ... finanzieren zu können“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-im-restaurant',
    'Im Restaurant',
    [
      'Ein gelungener Abend im Restaurant hängt nicht allein von der Qualität der Speisen {{1}}. Ebenso entscheidend ist ein aufmerksamer Service, der Wünsche erkennt, {{2}} aufdringlich zu wirken.',
      'Während früher meist klassische Menükarten aus Leder auf dem Tisch lagen, setzen heute viele Häuser auf regionale Saisonküche, {{3}} die Frische der Zutaten garantiert ist. Wer am Wochenende einen Tisch im beliebten Lokal reservieren möchte, sollte früh anrufen, {{4}} gerade an Feiertagen oft alle Plätze ausgebucht sind. Schließlich empfiehlt es sich, Allergien direkt bei der Bestellung anzugeben, {{5}} die Küche flexibel reagieren kann.',
    ],
    { 1: 'ab', 2: 'ohne', 3: 'wodurch', 4: 'da', 5: 'damit' },
    ['trotz', 'sondern', 'obwohl', 'bis'],
    {
      1: 'Trennbares Verb „abhängen von“ -> „hängt ... ab“.',
      2: '„ohne ... zu + Infinitiv“.',
      3: 'Weiterführendes Relativadverb: „wodurch die Frische garantiert ist“.',
      4: 'Begründung im Nebensatz: „da oft alle Plätze ausgebucht sind“.',
      5: 'Finalsatz: „damit die Küche flexibel reagieren kann“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-das-fahrrad',
    'Das Fahrrad: ernsthafte\nKonkurrenz fürs Auto?',
    [
      'In vielen deutschen Großstädten verliert das eigene Auto zunehmend an Bedeutung. Vor allem jüngere Berufstätige steigen für den Arbeitsweg immer häufiger {{1}} das Fahrrad oder das E-Bike um. Grund dafür sind nicht nur hohe Benzinpreise, {{2}} auch fehlende Parkplätze.',
      'Auf Kurzstrecken ist man mit dem Rad oft schneller am Ziel, {{3}} man nicht an jeder Ampel im Stau steht. Viele Städte bauen deshalb alte Bahntrassen zu breiten Radschnellwegen um, {{4}} Pendler sicher vorankommen. Zudem bieten zahlreiche Arbeitgeber steuerlich geförderte Diensträder an, {{5}} die Belegschaft zum Umstieg zu motivieren.',
    ],
    { 1: 'auf', 2: 'sondern', 3: 'weil', 4: 'sodass', 5: 'um' },
    ['obwohl', 'seit', 'aber', 'gegen'],
    {
      1: '„auf das Fahrrad umsteigen“.',
      2: '„nicht nur ..., sondern auch“.',
      3: 'Begründung im Nebensatz: „weil man nicht im Stau steht“.',
      4: 'Folge: „sodass Pendler sicher vorankommen“.',
      5: 'Finalsatz mit Infinitiv: „um die Belegschaft zu motivieren“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-haustieren-1',
    'Haustieren',
    [
      'Fast jeder zweite Haushalt in Deutschland lebt mit einem Tier zusammen, {{1}} Hunde und Katzen weiterhin an erster Stelle stehen. Für viele Alleinstehende bedeutet ein Haustier nicht nur Gesellschaft, {{2}} auch einen strukturierten Tagesablauf.',
      'Allerdings sollte man sich vor der Anschaffung genau informieren, {{3}} ein Tier langfristig viel Zeit, Geduld und finanzielle Rücklagen erfordert. Wer beruflich häufig verreist ist, muss rechtzeitig klären, {{4}} die Betreuung während der Abwesenheit übernimmt. Andernfalls leidet das Tier unter der Einsamkeit, {{5}} niemand es regelmäßig versorgt.',
    ],
    { 1: 'wobei', 2: 'sondern', 3: 'da', 4: 'wer', 5: 'wenn' },
    ['obwohl', 'was', 'damit', 'seit'],
    {
      1: 'Weiterführende Ergänzung: „wobei Hunde und Katzen ...“.',
      2: '„nicht nur ..., sondern auch“.',
      3: 'Begründung: „da ein Tier langfristig viel Zeit erfordert“.',
      4: 'Indirekte Personenfrage: „wer die Betreuung übernimmt“.',
      5: 'Bedingung: „wenn niemand es versorgt“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-liebesgruesse-kuehltruhe',
    'Liebesgrüße aus der\nKühltruhe',
    [
      'Tiefkühlkost galt jahrzehntelang als bloße Notlösung für Tage, {{1}} denen im Alltag keine Zeit zum Einkaufen blieb. Inzwischen hat sich das Image moderner Tiefkühlprodukte jedoch grundlegend {{2}}.',
      'Da Gemüse direkt nach der Ernte innerhalb weniger Stunden schockgefrostet wird, bleiben Vitamine oft besser erhalten {{3}} bei langer Lagerung im Supermarktregal. Besonders junge Berufstätige greifen gern zu vorbereiteten Mischungen, {{4}} sie abends dennoch frisch und abwechslungsreich kochen können. Wichtig ist beim Transport lediglich eine ununterbrochene Kühlkette, {{5}} die Qualität nicht leidet.',
    ],
    { 1: 'an', 2: 'gewandelt', 3: 'als', 4: 'damit', 5: 'sodass' },
    ['in', 'wie', 'obwohl', 'geblieben'],
    {
      1: 'Zeitpunkt („an den Tagen“) -> Relativsatz: „an denen keine Zeit blieb“.',
      2: 'Partizip II von „sich wandeln“: „hat sich gewandelt“.',
      3: 'Komparativvergleich („besser ... als“): „als“.',
      4: 'Absicht/Zweck: „damit sie dennoch frisch kochen können“.',
      5: 'Folgesatz: „sodass die Qualität nicht leidet“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-braunbaeren',
    'Braunbären',
    [
      'In einigen Gebirgsregionen Europas kehren wilde Braunbären langsam in ihre ursprünglichen Lebensräume {{1}}. Während Naturschützer diese Entwicklung begrüßen, reagieren viele Bergbauern und Anwohner {{2}} eher skeptisch.',
      'Um Konflikte zwischen Mensch und Tier zu vermeiden, setzen Behörden verstärkt auf Prävention: Schafherden werden durch Schutzzäune gesichert, {{3}} die Tiere keine Nutztiere reißen. Gleichzeitig lernen Wanderer in Informationszentren, {{4}} sie sich bei einer zufälligen Begegnung im Wald ruhig verhalten sollten. Nur {{5}} Aufklärung und Rücksichtnahme gelingt ein friedliches Nebeneinander.',
    ],
    { 1: 'zurück', 2: 'darauf', 3: 'damit', 4: 'wie', 5: 'durch' },
    ['daran', 'weil', 'ob', 'ohne'],
    {
      1: 'Trennbares Verb „zurückkehren“ -> „kehren ... zurück“.',
      2: '„auf etwas reagieren“ -> „reagieren darauf skeptisch“.',
      3: 'Zweck: „damit die Tiere keine Nutztiere reißen“.',
      4: 'Art und Weise: „wie sie sich verhalten sollten“.',
      5: 'Mittel/Instrument: „durch Aufklärung und Rücksichtnahme“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-ausbildung',
    'Ausbildung',
    [
      'Das duale Ausbildungssystem in Deutschland genießt international einen ausgezeichneten Ruf, {{1}} es theoretisches Wissen in der Berufsschule direkt mit praktischer Arbeit im Betrieb verbindet. Jugendliche erhalten vom ersten Tag {{2}} eine monatliche Vergütung.',
      'Dennoch klagen zahlreiche Handwerksbetriebe seit Jahren darüber, {{3}} viele Lehrstellen unbesetzt bleiben. Häufig entscheiden sich Schulabgänger für ein Hochschulstudium, {{4}} eine klassische Lehre oft ebenso sichere Karrierechancen bietet. Mit modernen Projekten versuchen Kammern nun, Jugendliche frühzeitig für technische Berufe zu {{5}}.',
    ],
    { 1: 'weil', 2: 'an', 3: 'dass', 4: 'obwohl', 5: 'begeistern' },
    ['damit', 'seit', 'ob', 'überzeugt'],
    {
      1: 'Begründung im Nebensatz: „weil es ... verbindet“.',
      2: 'Feste Wendung: „vom ersten Tag an“.',
      3: 'Objektsatz nach „klagen darüber“: „dass“.',
      4: 'Konzessiver Gegensatz: „obwohl eine Lehre sichere Chancen bietet“.',
      5: 'Infinitiv mit „zu“: „für technische Berufe zu begeistern“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-skipiste',
    'Skipiste',
    [
      'Sobald im Dezember der erste Schnee fällt, strömen tausende Wintersportler in die Alpen. Damit auf allen Abfahrten Sicherheit herrscht, gelten klare Pistenregeln, {{1}} sich jeder Skifahrer und Snowboarder halten muss.',
      'Die wichtigste Vorschrift lautet, jederzeit so vorausschauend zu fahren, {{2}} man vor einem Hindernis rechtzeitig anhalten kann. Viele Unfälle passieren nämlich am späten Nachmittag, {{3}} die Konzentration nachlässt und die Sicht schlechter wird. Wer außerhalb markierter Strecken fährt, geht ein hohes Risiko {{4}}, weshalb Experten ausdrücklich vor ungesicherten Hängen {{5}}.',
    ],
    { 1: 'an die', 2: 'dass', 3: 'wenn', 4: 'ein', 5: 'warnen' },
    ['auf die', 'damit', 'obwohl', 'raten'],
    {
      1: '„sich an eine Regel halten“ + Plural: „an die sich jeder halten muss“.',
      2: 'Konsekutiver Ausdruck „so ..., dass man anhalten kann“.',
      3: 'Temporale Bedingung: „wenn die Konzentration nachlässt“.',
      4: 'Feste Wendung: „ein Risiko eingehen“ -> „geht ein Risiko ein“.',
      5: '„vor ungesicherten Hängen warnen“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-jugend-diskutiert',
    'Jugend diskutiert',
    [
      'Ob in der Schule oder in sozialen Netzwerken: Eine faire Diskussionskultur muss gelernt sein. Beim bundesweiten Wettbewerb „Jugend debattiert“ trainieren Schülerinnen und Schüler, eigene Argumente sachlich vorzutragen und {{1}} auf Gegenpositionen einzugehen.',
      'Entscheidend ist dabei nicht, wer am lautesten spricht, {{2}} wer seine These am überzeugendsten mit Fakten belegt. Jede Debatte folgt klaren Zeitregeln, {{3}} auch ruhigere Teilnehmer zu Wort kommen. Lehrkräfte beobachten, {{4}} die Jugendlichen durch diese Übungen deutlich sicherer vor Publikum auftreten und Vorurteile {{5}} hinterfragen.',
    ],
    { 1: 'respektvoll', 2: 'sondern', 3: 'sodass', 4: 'dass', 5: 'kritisch' },
    ['aber', 'weil', 'ob', 'selten'],
    {
      1: 'Art des Eingehens auf andere Meinungen: „respektvoll“.',
      2: 'Korrektur nach Verneinung: „nicht ..., sondern ...“.',
      3: 'Folge: „sodass auch ruhigere Teilnehmer zu Wort kommen“.',
      4: 'Inhaltssatz nach „beobachten“: „dass“.',
      5: 'Typisches Adverb zu „hinterfragen“: „kritisch hinterfragen“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-manipulierte-bilder',
    'Manipulierte Bilder',
    [
      'In einer Welt voller Smartphones und künstlicher Intelligenz ist es heute leichter denn je, Fotos nachträglich zu verändern. Was früher stundenlange Studioarbeit erforderte, gelingt mittlerweile per App innerhalb {{1}} Sekunden.',
      'Im Journalismus stellt diese Entwicklung eine große Herausforderung {{2}}, da gefälschte Aufnahmen politische Debatten stark beeinflussen können. Seriöse Redaktionen überprüfen deshalb jede eingesandte Bilddatei sorgfältig, {{3}} sie veröffentlicht wird. Experten raten auch Privatpersonen dazu, spektakuläre Bilder im Netz stets skeptisch zu betrachten und die Originalquelle zu {{4}}, bevor man sie weiterleitet. Nur {{5}} bleibt man vor Desinformation geschützt.',
    ],
    { 1: 'weniger', 2: 'dar', 3: 'bevor', 4: 'prüfen', 5: 'so' },
    ['vielen', 'vor', 'nachdem', 'teilen'],
    {
      1: 'Genitiv Plural nach „innerhalb“: „innerhalb weniger Sekunden“.',
      2: 'Trennbares Verb „darstellen“: „stellt eine Herausforderung dar“.',
      3: 'Vorzeitigkeit: „bevor sie veröffentlicht wird“.',
      4: 'Infinitiv mit „zu“: „die Originalquelle zu prüfen“.',
      5: 'Zusammenfassendes Adverb: „Nur so bleibt man geschützt“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-haustieren-2',
    'Haustieren',
    [
      'Nicht jedes Wohnzimmer eignet sich automatisch für jedes Tier. Wer sich ein Kaninchen oder einen Vogel zulegt, unterschätzt anfangs oft den Platzbedarf und das natürliche Bedürfnis {{1}} Bewegung.',
      'Tierschutzvereine empfehlen deshalb, zuerst ein Gespräch mit erfahrenen Pflegern zu führen, {{2}} man vorschnell eine Entscheidung trifft. Wichtig ist außerdem die Frage, {{3}} alle Familienmitglieder mit dem neuen Mitbewohner einverstanden sind und eventuell auf Tierhaare allergisch reagieren. Ein Haustier übernimmt man schließlich für viele Jahre – nicht nur für ein paar Wochen, {{4}} gerade Urlaubszeit ist. Mit guter Vorbereitung bereitet das Zusammenleben jedoch beiden Seiten große {{5}}.',
    ],
    { 1: 'nach', 2: 'bevor', 3: 'ob', 4: 'wenn', 5: 'Freude' },
    ['für', 'nachdem', 'dass', 'Angst'],
    {
      1: 'Feste Präposition: „Bedürfnis nach Bewegung“.',
      2: 'Zeitliche Abfolge: „bevor man vorschnell entscheidet“.',
      3: 'Indirekte Entscheidungsfrage: „ob alle einverstanden sind“.',
      4: 'Bedingung/Zeitpunkt: „wenn gerade Urlaubszeit ist“.',
      5: 'Feste Wendung: „Freude bereiten“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-schwarzarbeit',
    'Schwarzarbeit',
    [
      'Wenn Handwerksleistungen ohne Rechnung und Steuern bar bezahlt werden, spricht man von Schwarzarbeit. Auf den ersten Blick erscheint dies für Kunden oft verlockend, {{1}} der Preis deutlich niedriger ausfällt als bei regulären Angeboten.',
      'Auf den zweiten Blick birgt illegale Beschäftigung jedoch erhebliche Risiken {{2}} beide Seiten. Entsteht bei einer unsachgemäßen Reparatur ein Wasserschaden, haben Auftraggeber keinerlei Anspruch {{3}} Gewährleistung oder Schadenersatz. Zudem fehlen dem Staat wichtige Steuereinnahmen, {{4}} Kindergärten, Schulen und Straßen finanziert werden. Staatliche Kontrollen greifen inzwischen streng durch, {{5}} unfaire Wettbewerbsvorteile zu verhindern.',
    ],
    { 1: 'da', 2: 'für', 3: 'auf', 4: 'mit denen', 5: 'um' },
    ['obwohl', 'gegen', 'zu', 'damit'],
    {
      1: 'Kausaler Nebensatz: „da der Preis niedriger ausfällt“.',
      2: '„Risiken für beide Seiten“.',
      3: 'Feste Präposition: „Anspruch auf Gewährleistung“.',
      4: 'Relativpronomen Dativ Plural („Steuereinnahmen“): „mit denen ... finanziert werden“.',
      5: 'Finalsatz mit Infinitiv: „um ... zu verhindern“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-handschrift',
    'Handschrift',
    [
      'Tastaturen und Touchscreens bestimmen längst unseren Alltag – selbst Einkaufszettel tippen viele Menschen heute ins Smartphone {{1}}. Doch Gehirnforscher weisen darauf hin, {{2}} das Schreiben mit der Hand unverzichtbare Lernprozesse im Gehirn aktiviert.',
      'Wer in einer Vorlesung Notizen auf Papier macht, muss Informationen sofort filtern und zusammenfassen, {{3}} bloß Wort für Wort abzuschreiben. Dadurch verankern sich komplexe Inhalte nachhaltiger im Langzeitgedächtnis. Gerade für Kinder ist das flüssige Schreibenlernen wichtig, {{4}} es gleichzeitig die Feinmotorik schult. Ein schöner Brief von Hand besitzt zudem einen persönlichen Wert, {{5}} keine E-Mail ersetzen kann.',
    ],
    { 1: 'ein', 2: 'dass', 3: 'anstatt', 4: 'weil', 5: 'den' },
    ['auf', 'ob', 'ohne', 'der'],
    {
      1: 'Trennbares Verb „eintippen“ -> „tippen ... ins Smartphone ein“.',
      2: 'Objektsatz nach „weisen darauf hin“: „dass“.',
      3: 'Gegensatz im Infinitiv: „anstatt bloß abzuschreiben“.',
      4: 'Begründung: „weil es die Feinmotorik schult“.',
      5: 'Relativpronomen Akkusativ Maskulinum („einen persönlichen Wert“): „den“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-schulweg',
    'Schulweg',
    [
      'Morgens um halb acht herrscht vor vielen Grundschulen dichtes Gedränge, {{1}} zahlreiche Eltern ihre Kinder mit dem Auto direkt bis vor das Schultor fahren. Was gut gemeint ist, sorgt paradoxeweise genau für die gefährlichen Situationen, {{2}} man die Kinder eigentlich schützen möchte.',
      'Verkehrspädagogen plädieren daher dafür, Kinder den Schulweg möglichst früh zu Fuß bewältigen zu {{3}}. Unterwegs lernen sie nämlich, Entfernungen einzuschätzen und Verkehrsregeln praktisch anzuwenden. Gleichzeitig fördert die Bewegung am Morgen die Konzentration im ersten Unterricht, {{4}} gemeinsame Gespräche auf dem Gehweg das Miteinander stärken. Viele Kommunen richten inzwischen sichere Gehzonen ein, {{5}} Autofahrer Abstand zum Schulhof halten müssen.',
    ],
    { 1: 'weil', 2: 'vor denen', 3: 'lassen', 4: 'während', 5: 'sodass' },
    ['obwohl', 'mit denen', 'machen', 'damit'],
    {
      1: 'Begründung: „weil zahlreiche Eltern ihre Kinder fahren“.',
      2: '„schützen vor“ + Dativ Plural („Situationen“): „vor denen“.',
      3: 'Infinitivkonstruktion: „bewältigen zu lassen“.',
      4: 'Gleichzeitige Ergänzung: „während gemeinsame Gespräche ... stärken“.',
      5: 'Folge: „sodass Autofahrer Abstand halten müssen“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-hoeflichkeit',
    'Höflichkeit',
    [
      'Was bedeutet eigentlich Höflichkeit im modernen Berufsleben? Während früher strenge Etikette und steife Floskeln dominierten, zählt heute vor allem ein wertschätzender Umgang {{1}} Augenhöhe.',
      'Ein freundliches „Guten Morgen“ im Aufzug oder kurzes Zuhören ohne ständigen Blick aufs Handy signalisieren Respekt, {{2}} man große Reden halten muss. Im digitalen Schriftverkehr entstehen Missverständnisse besonders schnell, {{3}} Mimik und Tonfall fehlen. Deshalb lohnt es sich, eine knappe E-Mail vor dem Absenden noch einmal durchzulesen, {{4}} sie nicht unabsichtlich schroff wirkt. Am Ende profitieren alle, {{5}} ein gutes Betriebsklima die tägliche Arbeit spürbar erleichtert.',
    ],
    { 1: 'auf', 2: 'ohne dass', 3: 'da', 4: 'damit', 5: 'weil' },
    ['in', 'sodass', 'obwohl', 'wenn'],
    {
      1: 'Feste Wendung: „auf Augenhöhe“.',
      2: '„ohne dass man große Reden halten muss“.',
      3: 'Begründung: „da Mimik und Tonfall fehlen“.',
      4: 'Absicht/Prävention: „damit sie nicht schroff wirkt“.',
      5: 'Kausalsatz: „weil ein gutes Betriebsklima die Arbeit erleichtert“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-obst-und-gemuese',
    'Obst und Gemüse',
    [
      'Im Supermarkt liegen Erdbeeren im Winter neben Weintrauben aus Übersee – doch immer mehr Verbraucher fragen sich, {{1}} dieses ganzjährige Angebot ökologisch sinnvoll ist. Obst und Gemüse, das zur passenden Saison aus der eigenen Region stammt, benötigt deutlich weniger Energie für Transport und Lagerung.',
      'Zudem reifen Äpfel oder Tomaten unter freiem Himmel voll aus, {{2}} sich das intensive Aroma voll entfalten kann. Wer regelmäßig auf dem Wochenmarkt einkauft, unterstützt nicht nur heimische Höfe, {{3}} entdeckt oft auch alte Sorten mit besonderem Geschmack. Selbst ein kleiner Balkon reicht manchmal aus, {{4}} frische Kräuter und Cocktailtomaten selbst zu {{5}}.',
    ],
    { 1: 'ob', 2: 'wodurch', 3: 'sondern', 4: 'um', 5: 'ernten' },
    ['dass', 'damit', 'aber', 'kaufen'],
    {
      1: 'Indirekte Frage nach „sich fragen“: „ob“.',
      2: 'Mittel/Folge im Nebensatz: „wodurch sich das Aroma entfalten kann“.',
      3: '„nicht nur ..., sondern ...“.',
      4: 'Finalsatz mit Infinitiv: „um ... selbst zu ernten“.',
      5: 'Zum eigenen Anbau auf dem Balkon gehört „ernten“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-tv-bilder',
    'TV-Bilder',
    [
      'Nachrichten im Fernsehen leben von starken Bildern. Eine einzige eindringliche Szene prägt sich bei Zuschauern häufig tiefer {{1}} als ein langer gelesener Kommentar. Genau darin liegt jedoch auch eine journalistische Verantwortung.',
      'Redaktionen müssen sorgfältig abwägen, {{2}} Aufnahmen tatsächlich die ganze Realität zeigen oder lediglich einen dramatischen Ausschnitt betonen. Zudem gilt im seriösen Fernsehen der Grundsatz, Betroffene von Unfällen oder Krisen nicht bloßzustellen, {{3}} ihre Persönlichkeitsrechte zu wahren. Zuschauer können ihre Medienkompetenz stärken, {{4}} sie Berichte verschiedener Sender miteinander vergleichen und Hintergründe ruhig {{5}}.',
    ],
    { 1: 'ein', 2: 'ob', 3: 'um', 4: 'indem', 5: 'hinterfragen' },
    ['an', 'dass', 'ohne', 'akzeptieren'],
    {
      1: 'Trennbares Verb „sich einprägen“ -> „prägt sich tiefer ein“.',
      2: 'Abwägende Frage („oder“): „ob Aufnahmen tatsächlich ... zeigen“.',
      3: 'Infinitivsatz: „um ihre Persönlichkeitsrechte zu wahren“.',
      4: 'Modales Mittel: „indem sie Berichte vergleichen“.',
      5: 'Infinitiv parallel zu „vergleichen“: „hinterfragen“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-freund-des-menschen',
    'Freund des Menschen',
    [
      'Seit über fünfzehntausend Jahren begleitet der Hund den Menschen als treuer Gefährte. Ursprünglich halfen die klugen Tiere bei der Jagd und bewachten Siedlungen, {{1}} sie heute vor allem als Familienmitglieder geschätzt werden.',
      'Darüber hinaus leisten speziell ausgebildete Hunde in vielen gesellschaftlichen Bereichen Enormes: Blindenführhunde schenken sehbehinderten Menschen Unabhängigkeit im Straßenverkehr, {{2}} Therapiehunde in Pflegeheimen Einsamkeit lindern. Studien belegen sogar, {{3}} regelmäßige Spaziergänge mit dem Hund Stresshormone senken und das Herz-Kreislauf-System stärken. Voraussetzung für diese enge Bindung bleibt allerdings, {{4}} Halter die Bedürfnisse des Tieres ernst nehmen und ihm genügend Auslauf {{5}}.',
    ],
    { 1: 'während', 2: 'und', 3: 'dass', 4: 'dass', 5: 'gönnen' },
    ['obwohl', 'aber', 'ob', 'nehmen'],
    {
      1: 'Gegenüberstellung damals vs. heute: „während“.',
      2: 'Gleichrangige Aufzählung zweier Beispiele: „und“.',
      3: 'Aussage nach „Studien belegen“: „dass“.',
      4: 'Inhaltssatz nach „Voraussetzung bleibt“: „dass“.',
      5: 'Dem Tier Bewegung ermöglichen: „genügend Auslauf gönnen / bieten“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-bio',
    'BIO',
    [
      'Das grüne Bio-Siegel begegnet Käufern heute in nahezu jedem Supermarktregal. Es garantiert, {{1}} landwirtschaftliche Produkte ohne chemisch-synthetische Pestizide und unter strengeren Richtlinien für die Tierhaltung erzeugt wurden.',
      'Weil der Verzicht auf Kunstdünger häufig geringere Erträge bedeutet und mehr Handarbeit erfordert, liegen die Preise meist etwas höher {{2}} bei konventioneller Ware. Dennoch greifen viele Haushalte bewusst zu Bio-Lebensmitteln, {{3}} sie Grundwasser und Insektenvielfalt schützen möchten. Gleichzeitig empfehlen Verbraucherschützer, genau auf regionale Herkunft zu achten, {{4}} auch ein ökologischer Apfel nicht erst um die halbe Welt geflogen werden {{5}}.',
    ],
    { 1: 'dass', 2: 'als', 3: 'da', 4: 'damit', 5: 'muss' },
    ['ob', 'wie', 'obwohl', 'sollte'],
    {
      1: 'Garantieinhalt: „Es garantiert, dass ...“.',
      2: 'Komparativ „höher“ verlangt „als“.',
      3: 'Kausale Begründung: „da sie schützen möchten“.',
      4: 'Finalsatz: „damit auch ein ökologischer Apfel nicht ...“.',
      5: 'Passiv-Infinitiv mit Modalverb: „geflogen werden muss“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-erfolg',
    'Erfolg',
    [
      'Was macht beruflichen oder persönlichen Erfolg eigentlich aus? Für manche Menschen stehen ein hohes Gehalt und eine leitende Position im Vordergrund, {{1}} andere vor allem Sinnstiftung und freie Zeiteinteilung als Maßstab anlegen.',
      'Psychologen betonen, {{2}} langfristige Zufriedenheit selten allein aus äußerem Ruhm entsteht. Viel wichtiger ist das Gefühl, eigene Fähigkeiten sinnvoll einzusetzen und kleine Rückschläge {{3}} Lernchance zu begreifen. Wer sich realistische Etappenziele setzt, verliert auch bei größeren Projekten nicht die Motivation, {{4}} jeder erreichte Meilenstein neues Selbstvertrauen gibt. Erfolg bedeutet demnach vor allem, den eigenen Weg konsequent {{5}} zu gehen.',
    ],
    { 1: 'während', 2: 'dass', 3: 'als', 4: 'weil', 5: 'weiter' },
    ['obwohl', 'ob', 'wie', 'zurück'],
    {
      1: 'Kontrast zweier Lebensentwürfe: „während andere ...“.',
      2: 'Aussage nach „betonen“: „dass“.',
      3: 'Funktion/Rolle: „etwas als Lernchance begreifen“.',
      4: 'Begründung im Nebensatz: „weil jeder Meilenstein Selbstvertrauen gibt“.',
      5: 'Richtungsadverb: „den Weg konsequent weiter zu gehen“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-deutschland',
    'Deutschland',
    [
      'Deutschland liegt im Herzen Europas und zeichnet sich durch eine bemerkenswerte regionale Vielfalt {{1}}. Zwischen der windigen Nordseeküste und den schneebedeckten Gipfeln der bayerischen Alpen liegen sechzehn Bundesländer mit ganz eigenen Dialekten und Traditionen.',
      'Besonders prägend für das Land ist seine starke mittelständische Wirtschaft, in {{2}} zahlreiche familiengeführte Spezialbetriebe innovative Technologien für den Weltmarkt entwickeln. Gleichzeitig lädt ein dichtes Netz an Museen, Theatern und historischen Altstädten Besucher {{3}} aller Welt zu kulturellen Entdeckungsreisen ein. Wer das Land kennenlernen möchte, sollte deshalb unbedingt auch abseits der Metropolen Station {{4}}, {{5}} gerade in kleineren Städten oft überraschende Schätze warten.',
    ],
    { 1: 'aus', 2: 'der', 3: 'aus', 4: 'machen', 5: 'da' },
    ['auf', 'den', 'von', 'obwohl'],
    {
      1: 'Trennbares Verb „sich auszeichnen durch“ -> „zeichnet sich ... aus“.',
      2: '„in“ + Dativ Femininum („die Wirtschaft“): „in der“.',
      3: 'Herkunft: „Besucher aus aller Welt“.',
      4: 'Feste Wendung: „Station machen“.',
      5: 'Kausalsatz: „da in kleineren Städten oft Schätze warten“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-joggen',
    'Joggen',
    [
      'Kaum eine Sportart ist so unkompliziert wie das Laufen: Man braucht weder einen festen Termin noch ein teures Studio, {{1}} kann direkt vor der eigenen Haustür starten. Schon dreimal dreißig Minuten pro Woche reichen aus, um das Herz-Kreislauf-System nachhaltig zu stärken.',
      'Anfänger machen allerdings oft den Fehler, viel zu schnell loszulaufen, {{2}} ihnen bereits nach wenigen hundert Metern die Puste ausgeht. Sportmediziner empfehlen daher ein moderates Tempo, {{3}} dem man sich noch problemlos unterhalten kann. Entscheidend sind zudem gut gedämpfte Laufschuhe, {{4}} Gelenke auf hartem Asphalt geschont werden. Wer regelmäßig dranbleibt, spürt meist schon nach kurzer Zeit, {{5}} Stress und Müdigkeit deutlich nachlassen.',
    ],
    { 1: 'sondern', 2: 'sodass', 3: 'bei', 4: 'damit', 5: 'dass' },
    ['aber', 'weil', 'mit', 'ob'],
    {
      1: '„weder ..., sondern ...“ / Kontrast nach Verneinung: „sondern kann starten“.',
      2: 'Folge: „sodass ihnen die Puste ausgeht“.',
      3: '„bei einem Tempo“ -> Relativsatz: „bei dem man sich unterhalten kann“.',
      4: 'Zweck/Schutz: „damit Gelenke geschont werden“.',
      5: 'Wahrnehmungssatz nach „spürt“: „dass Stress ... nachlassen“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-massgeschneidert',
    'Maßgeschneidert',
    [
      'In Zeiten schneller Massenmode wirken individuell gefertigte Kleidungsstücke fast wie ein Relikt vergangener Jahrhunderte. Doch gerade bei Anzügen, Mänteln oder Schuhen entdecken immer mehr Kunden den Wert echter Maßarbeit {{1}}.',
      'Beim ersten Termin in der Schneiderei wird nicht nur genau Maß genommen, {{2}} auch gemeinsam über Stoffe, Knöpfe und Schnittformen beraten. Da jedes Stück exakt auf die Körperhaltung seines Trägers zugeschnitten ist, sitzt es deutlich bequemer {{3}} Ware von der Stange. Zwar liegt der Anschaffungspreis höher, {{4}} halten hochwertige Materialien bei guter Pflege oft Jahrzehnte. Maßgeschneiderte Kleidung steht damit für Nachhaltigkeit, {{5}} sie Wegwerfprodukten bewusst etwas entgegensetzt.',
    ],
    { 1: 'wieder', 2: 'sondern', 3: 'als', 4: 'dafür', 5: 'indem' },
    ['zurück', 'aber', 'wie', 'obwohl'],
    {
      1: 'Trennbares Verb „wiederentdecken“ -> „entdecken ... wieder“.',
      2: '„nicht nur ..., sondern auch“.',
      3: 'Komparativvergleich „bequemer als“.',
      4: 'Ausgleich zu „Zwar“: „dafür halten hochwertige Materialien ...“.',
      5: 'Art und Weise: „indem sie etwas entgegensetzt“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-der-hund',
    'Der Hund',
    [
      'Wer morgens durch einen Stadtpark spaziert, begegnet unweigerlich zahlreichen Hundehaltern. Die meisten Tiere genießen das freie Laufen auf den Wiesen, {{1}} ihre Besitzer miteinander ins Gespräch kommen. Ein Hund bringt eben nicht nur Bewegung in den Alltag, sondern fördert oft auch soziale Kontakte.',
      'Damit das Miteinander im öffentlichen Raum harmonisch bleibt, ist eine konsequente Grunderziehung unerlässlich. Ein Hund sollte zuverlässig auf Rückrufe reagieren, {{2}} Jogger und Radfahrer nicht erschreckt werden. Außerdem gehört es zur Rücksichtnahme, Hinterlassenschaften sofort zu beseitigen, {{3}} Parks für alle Besucher sauber bleiben. In Hundeschulen lernen Halter zudem, feine Körpersignale richtig zu deuten, {{4}} Missverständnisse zwischen Artgenossen gar nicht erst {{5}}.',
    ],
    { 1: 'während', 2: 'damit', 3: 'damit', 4: 'sodass', 5: 'entstehen' },
    ['obwohl', 'weil', 'ohne', 'vermeiden'],
    {
      1: 'Gleichzeitigkeit zweier Handlungen: „während ihre Besitzer ...“.',
      2: 'Zweck der Erziehung: „damit Jogger nicht erschreckt werden“.',
      3: 'Finalsatz: „damit Parks sauber bleiben“.',
      4: 'Folge: „sodass Missverständnisse gar nicht erst entstehen“.',
      5: 'Infinitiv/Präsens Plural nach „Missverständnisse“: „entstehen“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-online-sprachkurse',
    'Online–Sprachkurse',
    [
      'Fremdsprachen online zu lernen gehört heute für viele Berufstätige zum Alltag. Statt abends noch lange Wege zu einer Sprachschule auf sich zu nehmen, loggt man sich bequem {{1}} Wohnzimmer aus in den virtuellen Klassenraum ein.',
      'Interaktive Übungen und Videochats mit Muttersprachlern ermöglichen ein intensives Training, {{2}} man zeitlich flexibel bleibt. Allerdings erfordert das digitale Lernen auch ein hohes Maß {{3}} Selbstdisziplin, weil feste Klassenzimmer fehlen. Wer sich jedoch feste Lernzeiten im Kalender einträgt und regelmäßig laut spricht, erzielt oft ebenso schnelle Fortschritte {{4}} im Präsenzkurs. Ideal ist häufig eine Mischung aus digitalen Plattformen und persönlichem Austausch, {{5}} beides einander sinnvoll ergänzt.',
    ],
    { 1: 'vom', 2: 'wobei', 3: 'an', 4: 'wie', 5: 'da' },
    ['aus', 'obwohl', 'mit', 'als'],
    {
      1: '„vom Wohnzimmer aus“ (Dativ von „das Wohnzimmer“).',
      2: 'Ergänzende Angabe: „wobei man zeitlich flexibel bleibt“.',
      3: 'Feste Wendung: „ein hohes Maß an Selbstdisziplin“.',
      4: 'Gleichsetzungsvergleich „ebenso ... wie“.',
      5: 'Begründung im Nebensatz: „da beides einander ergänzt“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-fische',
    'Fische',
    [
      'Ozeane und Flüsse beherbergen eine erstaunliche Artenvielfalt, {{1}} ein großer Teil noch längst nicht vollständig erforscht ist. Fische passen sich auf faszinierende Weise an ihre Umgebung an – von farbenfrohen Korallenriffen {{2}} in dunkle Tiefseegräben.',
      'Gleichzeitig stehen viele Bestände weltweit unter enormem Druck. Überfischung, Erwärmung der Meere und Mikroplastik führen dazu, {{3}} ganze Lebensräume aus dem Gleichgewicht geraten. Verbrauchersiegel und Schutzzonen sollen dabei helfen, Bestände zu erholen, {{4}} auch künftige Generationen intakte Meere erleben. Jeder Einzelne trägt dazu bei, {{5}} er beim Einkauf auf nachhaltige Herkunft achtet.',
    ],
    { 1: 'von der', 2: 'bis', 3: 'dass', 4: 'damit', 5: 'indem' },
    ['in der', 'nach', 'ob', 'weil'],
    {
      1: '„ein großer Teil von der Artenvielfalt“ -> Relativsatz: „von der ein großer Teil ...“.',
      2: 'Spanne „von ... bis in dunkle Tiefseegräben“.',
      3: 'Folgesatz nach „führen dazu“: „dass“.',
      4: 'Absicht: „damit auch künftige Generationen ... erleben“.',
      5: 'Modales Mittel: „indem er auf nachhaltige Herkunft achtet“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-mann-kocht-selbst',
    'Man(n) kocht selbst',
    [
      'Lange Zeit galt das Kochen im Alltag überwiegend als Domäne der Frauen, {{1}} die großen Profiküchen ironischerweise meist von Männern geleitet wurden. Inzwischen hat sich dieses klassische Rollenbild erfreulicherweise stark verändert.',
      'Immer mehr Männer stehen heute mit Begeisterung am eigenen Herd und tauschen am Arbeitsplatz Rezepte {{2}}. Dabei geht es nicht um komplizierte Sternemenüs, {{3}} um frische Alltagsküche mit guten Zutaten. Kochkurse speziell für Einsteiger verzeichnen steigende Teilnehmerzahlen, {{4}} gemeinsames Schnippeln und Probieren zudem viel Spaß macht. Wer selbst kocht, weiß genau, {{5}} auf dem Teller landet, und schätzt gutes Essen oft bewusster.',
    ],
    { 1: 'während', 2: 'aus', 3: 'sondern', 4: 'weil', 5: 'was' },
    ['obwohl', 'ein', 'aber', 'dass'],
    {
      1: 'Gegensatz zweier Bereiche: „während die Profiküchen ...“.',
      2: 'Trennbares Verb „austauschen“ -> „tauschen Rezepte aus“.',
      3: '„nicht um ..., sondern um ...“.',
      4: 'Begründung: „weil gemeinsames Schnippeln Spaß macht“.',
      5: 'Indirekter Fragesatz: „weiß genau, was auf dem Teller landet“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-schoenschrift',
    'Schönschrift',
    [
      'In einer hektischen Nachrichtenwelt erlebt die Kunst des schönen Schreibens überraschend ein Comeback. Immer mehr junge Erwachsene besuchen Kurse in Kalligrafie oder Handlettering, {{1}} mit Feder und Tinte kleine Kunstwerke auf Papier zu zaubern.',
      'Viele Teilnehmer berichten, {{2}} das langsame, konzentrierte Ziehen einzelner Buchstaben fast wie eine Meditation wirkt. Anders {{3}} am Bildschirm entsteht beim Schreiben mit Füller ein greifbares Unikat mit kleinen persönlichen Eigenheiten. Selbst einfache Geburtstagskarten erhalten {{4}} eine besondere Note. Oft reicht schon eine ruhige halbe Stunde am Abend, {{5}} den Alltagsstress hinter sich zu lassen.',
    ],
    { 1: 'um', 2: 'dass', 3: 'als', 4: 'dadurch', 5: 'um' },
    ['damit', 'ob', 'wie', 'dafür'],
    {
      1: 'Finalsatz mit Infinitiv: „um ... zu zaubern“.',
      2: 'Inhaltssatz nach „berichten“: „dass“.',
      3: 'Feste Vergleichsform: „Anders als am Bildschirm“.',
      4: 'Mittel/Folge: „erhalten dadurch eine besondere Note“.',
      5: 'Finalsatz mit Infinitiv: „um den Alltagsstress hinter sich zu lassen“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-kaffee-und-kuchen',
    'Kaffee und Kuchen',
    [
      'Sonntagnachmittag um halb vier duftet es in vielen deutschen Familien nach frischem Filterkaffee und warmem Obstkuchen. Diese gemütliche Tradition wird bis heute liebevoll gepflegt, {{1}} sich Essgewohnheiten ansonsten stark gewandelt haben.',
      'Anders als beim hastigen Espresso am Bahnhof nimmt man sich für Kaffee und Kuchen bewusst Zeit zum Reden, {{2}} der Alltag einen Moment stillsteht. Neben Klassikern wie Käsekuchen oder Apfelstrudel finden inzwischen auch vegane Torten ihren festen Platz auf der Tafel, {{3}} wirklich jeder Gast mitgenießen kann. Oft kommt es weniger darauf {{4}}, wie aufwendig das Gebäck verziert ist, {{5}} auf das gemeinsame Beisammensein am Tisch.',
    ],
    { 1: 'obwohl', 2: 'sodass', 3: 'damit', 4: 'an', 5: 'sondern' },
    ['weil', 'damit', 'ob', 'auf'],
    {
      1: 'Konzessiver Nebensatz: „obwohl sich Essgewohnheiten gewandelt haben“.',
      2: 'Folge: „sodass der Alltag stillsteht“.',
      3: 'Absicht: „damit jeder Gast mitgenießen kann“.',
      4: 'Feste Verbindung „es kommt darauf an“ -> „darauf an“.',
      5: '„weniger darauf ..., sondern auf ...“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-staedte-vor-dem-infarkt',
    'Städte vor dem Infarkt',
    [
      'Täglich pendeln Millionen Berufstätige in die Ballungsräume und verstopfen Straßen sowie Zufahrtswege. Wenn im Berufsverkehr nichts mehr vorangeht, sprechen Stadtplaner längst von einem drohenden Verkehrsinfarkt, {{1}} Umwelt und Lebensqualität massiv belastet.',
      'Um diese Entwicklung umzukehren, reichen einzelne neue Ampelschaltungen bei Weitem nicht {{2}}. Gefordert sind verlässliche Schnellbahnen, sichere Radnetze und attraktive Umsteigemöglichkeiten am Stadtrand, {{3}} Pendler ihr Auto freiwillig stehen lassen. Einige europäische Metropolen zeigen bereits, {{4}} weniger Pkw-Spuren zu lebendigeren Einkaufsstraßen führen. Ohne entschlossenes Umdenken dürfte der Stau in den Innenstädten kaum {{5}} zu lösen sein.',
    ],
    { 1: 'der', 2: 'aus', 3: 'damit', 4: 'dass', 5: 'mehr' },
    ['was', 'auf', 'obwohl', 'noch'],
    {
      1: 'Relativpronomen Nominativ Maskulinum („ein Verkehrsinfarkt“): „der“.',
      2: 'Trennbares Verb „ausreichen“ -> „reichen nicht aus“.',
      3: 'Zweck: „damit Pendler ihr Auto stehen lassen“.',
      4: 'Inhaltssatz nach „zeigen“: „dass“.',
      5: 'Negation „kaum mehr“ (= nicht mehr leicht).',
    }
  ),
  makeB2Sb2(
    'b2-sb2-lernen-kein-privileg-jugend',
    'Lernen ist kein Privileg\nder Jugend',
    [
      'Früher galt die Regel: Nach Ausbildung oder Studium ist die Zeit des Lernens vorbei. In einer Arbeitswelt, {{1}} sich Technologien alle paar Jahre erneuern, greift diese Vorstellung jedoch zu kurz.',
      'Lebenslanges Lernen hält nicht nur beruflich anschlussfähig, {{2}} hält nachweislich auch den Geist jung. Ob man im Alter eine neue Fremdsprache beginnt, ein Musikinstrument erlernt oder digitale Werkzeuge ausprobiert – entscheidend ist die Neugier {{3}} Unbekannte. Volkshochschulen verzeichnen daher immer mehr ältere Kursteilnehmer, {{4}} mit Begeisterung neue Gruppen bilden. Schließlich ist es nie zu spät, eigene Talente zu entdecken und weiter {{5}} entwickeln.',
    ],
    { 1: 'in der', 2: 'sondern', 3: 'auf das', 4: 'die', 5: 'zu' },
    ['an der', 'aber', 'für das', 'denen'],
    {
      1: '„in der Arbeitswelt“ -> Relativsatz: „in der sich Technologien erneuern“.',
      2: '„nicht nur ..., sondern ...“.',
      3: '„Neugier auf das Unbekannte“.',
      4: 'Relativpronomen Nominativ Plural („ältere Kursteilnehmer“): „die“.',
      5: 'Infinitiv mit „zu“ bei „weiterentwickeln“ -> „weiter zu entwickeln“.',
    }
  ),
  makeB2Sb2(
    'b2-sb2-teleshopping',
    'Teleshopping',
    [
      'Selbst mitten in der Nacht laufen auf speziellen Fernsehkanälen begeisterte Produktvorführungen – vom multifunktionalen Küchengerät bis zur ergonomischen Matratze. Obwohl viele Zuschauer solche Sendungen zunächst belächeln, erzielt das Teleshopping bis heute beachtliche Umsätze, {{1}} es geschickt Unterhaltung und Kaufanreiz verbindet.',
      'Moderatoren präsentieren Artikel im Studio so anschaulich, {{2}} man sich deren Nutzen sofort im eigenen Haushalt vorstellen kann. Ein Countdown am Bildschirmrand erzeugt zudem künstlichen Zeitdruck, {{3}} Unentschlossene möglichst rasch zum Telefon greifen. Verbraucherschützer raten daher, Preise vor einer spontanen Bestellung kurz im Internet zu vergleichen, {{4}} man hinterher keine überteuerten Käufe {{5}}.',
    ],
    { 1: 'da', 2: 'dass', 3: 'damit', 4: 'sodass', 5: 'bereut' },
    ['obwohl', 'ob', 'weil', 'bezahlt'],
    {
      1: 'Begründung im Nebensatz: „da es Unterhaltung und Kaufanreiz verbindet“.',
      2: 'Konsekutive Struktur „so anschaulich, dass ...“.',
      3: 'Absicht des Countdowns: „damit Unentschlossene rasch greifen“.',
      4: 'Folgesatz: „sodass man hinterher keine Käufe bereut“.',
      5: 'Verb im Präsens Singular („man“): „bereut“.',
    }
  ),
];
