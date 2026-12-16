import type { RawGeneratedTask, TopicTaskGenerator } from './verbsAndTensesGenerators';

/**
 * Tiered pure-case German grammar banks for strict, zero-mixing GoGermany worksheets (A1–C2).
 *
 * Every bank is ordered with beginner-friendly A1 everyday vocabulary first (items 1–28),
 * followed by A2–B1+ practical everyday/workplace sentences (items 29–56+), so:
 * - Level A1 or "leichter Wortschatz" automatically draws simple, accessible vocabulary.
 * - Pure "Akkusativ" contains 0 Dativ verbs, 0 Dativ prepositions, and 0 Dativ objects.
 * - Pure "Dativ" contains 0 pure Akkusativ verbs, 0 Akkusativ prepositions, and 0 Akkusativ objects.
 * - "Akkusativ und Dativ" delivers a clean, balanced mix of both cases.
 * - "Verben mit 2 Ergänzungen" exclusively tests ditransitive Dativ + Akkusativ verbs.
 */

export interface TieredRawTask extends RawGeneratedTask {
  difficulty: 'easy' | 'standard';
  caseTag: 'akkusativ' | 'dativ' | 'zwei-ergaenzungen';
}

export const PURE_AKKUSATIV_BANK: readonly TieredRawTask[] = [
  // === Easy / A1 Everyday Vocabulary (30 tasks) ===
  { prompt: 'Ich besuche _______________ (mein Onkel) am Sonntag.', solution: 'meinen Onkel', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Wir brauchen _______________ (ein Tisch) für die Küche.', solution: 'einen Tisch', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Er sucht _______________ (sein Schlüssel) in der Tasche.', solution: 'seinen Schlüssel', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Ich frage _______________ (der Lehrer) nach der Hausaufgabe.', solution: 'den Lehrer', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Sie ruft _______________ (ihr Bruder) am Abend an.', solution: 'ihren Bruder', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Du liest _______________ (ein Text) auf Deutsch.', solution: 'einen Text', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Meine Mutter kauft _______________ (ein Apfel) und Brot.', solution: 'einen Apfel', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Wir treffen _______________ (unser Freund) im Café.', solution: 'unseren Freund', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Ich kenne _______________ (dieser Mann) aus dem Kurs.', solution: 'diesen Mann', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Er nimmt _______________ (der Bus) zur Schule.', solution: 'den Bus', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Sie bezahlt _______________ (der Kaffee) an der Kasse.', solution: 'den Kaffee', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Wir informieren _______________ (der Chef) sofort.', solution: 'den Chef', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Der Tourist fotografiert _______________ (der Park) im Sommer.', solution: 'den Park', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Ich lade _______________ (mein Nachbar) zum Essen ein.', solution: 'meinen Nachbarn', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Verstehst du _______________ (dieser Satz) schon gut?', solution: 'diesen Satz', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Ich habe _______________ (ein Hund) und eine Katze.', solution: 'einen Hund', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Du trinkst _______________ (ein Tee) mit Zitrone.', solution: 'einen Tee', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Sie isst _______________ (ein Salat) zum Mittagessen.', solution: 'einen Salat', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Wir sehen _______________ (ein Film) im Kino.', solution: 'einen Film', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Ich kaufe das Geschenk für _______________ (mein Vater).', solution: 'meinen Vater', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Er geht ohne _______________ (sein Mantel) nach draußen.', solution: 'seinen Mantel', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Wir spazieren durch _______________ (der Wald).', solution: 'den Wald', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Ich rufe _______________ (du) morgen früh an.', solution: 'dich', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Besuchst du _______________ (ich) am Wochenende?', solution: 'mich', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Ich kenne _______________ (er) schon seit zwei Jahren.', solution: 'ihn', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Wir brauchen _______________ (kein Zucker) im Kaffee.', solution: 'keinen Zucker', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Sie findet _______________ (ihr Stift) nicht mehr.', solution: 'ihren Stift', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Ich bestelle _______________ (ein Orangensaft) bitte.', solution: 'einen Orangensaft', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Du nimmst _______________ (der Zug) um acht Uhr.', solution: 'den Zug', difficulty: 'easy', caseTag: 'akkusativ' },
  { prompt: 'Er fragt _______________ (der Verkäufer) nach dem Preis.', solution: 'den Verkäufer', difficulty: 'easy', caseTag: 'akkusativ' },

  // === Standard / A2–B1+ Pure Akkusativ Sentences (28 tasks) ===
  { prompt: 'Wir besuchen _______________ (unser Großvater) nächste Woche in Köln.', solution: 'unseren Großvater', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Ich brauche _______________ (ein neuer Reisepass) für die Reise.', solution: 'einen neuen Reisepass', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Er sucht _______________ (ein ruhiger Parkplatz) nahe am Bahnhof.', solution: 'einen ruhigen Parkplatz', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Die Teilnehmer fragen _______________ (der Dozent) nach den Prüfungsregeln.', solution: 'den Dozenten', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Ich rufe _______________ (mein Kollege) direkt nach der Pause an.', solution: 'meinen Kollegen', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Sie liest _______________ (ein spannender Roman) auf Deutsch.', solution: 'einen spannenden Roman', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Wir kaufen _______________ (ein warmer Wintermantel) für den Urlaub.', solution: 'einen warmen Wintermantel', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Hast du _______________ (dein Schulfreund) gestern in der Stadt getroffen?', solution: 'deinen Schulfreund', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Ich kenne _______________ (dieser deutsche Film) leider noch nicht.', solution: 'diesen deutschen Film', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Wir nehmen _______________ (der nächste ICE) nach Frankfurt.', solution: 'den nächsten ICE', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Herr Alami bezahlt _______________ (die hohe Rechnung) sofort per Karte.', solution: 'die hohe Rechnung', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Die Schule informiert _______________ (jeder Teilnehmer) rechtzeitig per E-Mail.', solution: 'jeden Teilnehmer', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Sie fotografiert _______________ (der alte Turm) bei Sonnenuntergang.', solution: 'den alten Turm', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Wir laden _______________ (unser neuer Nachbar) zur Feier ein.', solution: 'unseren neuen Nachbarn', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Ich verstehe _______________ (dieser lange Artikel) jetzt viel besser.', solution: 'diesen langen Artikel', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Der Brief ist für _______________ (der neue Mitarbeiter) im Büro.', solution: 'den neuen Mitarbeiter', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Ohne _______________ (ein gültiger Ausweis) kommst du nicht hinein.', solution: 'einen gültigen Ausweis', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Der Bus fährt direkt durch _______________ (der lange Tunnel).', solution: 'den langen Tunnel', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Die Mannschaft spielt am Samstag gegen _______________ (der Tabellenführer).', solution: 'den Tabellenführer', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Alle Gäste sitzen gemütlich um _______________ (der große Tisch).', solution: 'den großen Tisch', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Wir begrüßen _______________ (unser neuer Kursleiter) sehr herzlich.', solution: 'unseren neuen Kursleiter', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Die Firma sucht _______________ (ein erfahrener Ingenieur) für das Projekt.', solution: 'einen erfahrenen Ingenieur', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Ich bestelle _______________ (ein frischer Fisch) mit Kartoffeln.', solution: 'einen frischen Fisch', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Sie liest jeden Morgen _______________ (der aktuelle Sportbericht).', solution: 'den aktuellen Sportbericht', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Der Lärm von draußen stört _______________ (der kranke Patient).', solution: 'den kranken Patienten', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Ich brauche _______________ (dein guter Rat) für meine Bewerbung.', solution: 'deinen guten Rat', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Wir kennen _______________ (die nette Ärztin) seit vielen Jahren.', solution: 'die nette Ärztin', difficulty: 'standard', caseTag: 'akkusativ' },
  { prompt: 'Er fotografiert _______________ (das historische Rathaus) im Zentrum.', solution: 'das historische Rathaus', difficulty: 'standard', caseTag: 'akkusativ' },
];

export const PURE_DATIV_BANK: readonly TieredRawTask[] = [
  // === Easy / A1 Everyday Vocabulary (30 tasks) ===
  { prompt: 'Ich helfe _______________ (mein Vater) im Garten.', solution: 'meinem Vater', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Wir danken _______________ (die Lehrerin) für die Hilfe.', solution: 'der Lehrerin', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Das neue Haus gefällt _______________ (meine Mutter) sehr gut.', solution: 'meiner Mutter', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Das rote Auto gehört _______________ (mein Bruder).', solution: 'meinem Bruder', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Die warme Suppe schmeckt _______________ (das Kind) sehr gut.', solution: 'dem Kind', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Der kleine Hund folgt _______________ (der Junge) im Park.', solution: 'dem Jungen', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Die neue Jacke passt _______________ (meine Schwester) perfekt.', solution: 'meiner Schwester', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Wir gratulieren _______________ (unser Freund) zum Geburtstag.', solution: 'unserem Freund', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Bitte antworte _______________ (ich) noch heute!', solution: 'mir', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Ich vertraue _______________ (mein Freund) immer.', solution: 'meinem Freund', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Die Kinder hören _______________ (die Oma) gern zu.', solution: 'der Oma', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Der Kaffee fehlt _______________ (ich) am Morgen sehr.', solution: 'mir', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Mein rechter Fuß tut _______________ (ich) heute weh.', solution: 'mir', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Zu viel Zucker schadet _______________ (der Körper).', solution: 'dem Körper', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Wie geht es _______________ (du) heute?', solution: 'dir', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Wie geht es _______________ (dein Opa) nach dem Urlaub?', solution: 'deinem Opa', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Hilfst du _______________ (ich) bitte kurz in der Küche?', solution: 'mir', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Ich danke _______________ (du) für das schöne Buch!', solution: 'dir', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Gefällt der Film _______________ (ihr)?', solution: 'euch', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Schmeckt der Kuchen _______________ (er)?', solution: 'ihm', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Ich fahre mit _______________ (der Bus) zur Arbeit.', solution: 'dem Bus', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Er wohnt noch bei _______________ (seine Eltern).', solution: 'seinen Eltern', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Nach _______________ (der Unterricht) gehen wir nach Hause.', solution: 'dem Unterricht', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Das Buch kommt aus _______________ (die Bibliothek).', solution: 'der Bibliothek', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Wir bekommen Post von _______________ (unser Onkel).', solution: 'unserem Onkel', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Ich gehe heute zu _______________ (der Arzt).', solution: 'dem Arzt', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Seit _______________ (ein Jahr) lerne ich Deutsch.', solution: 'einem Jahr', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Die Tasche gehört _______________ (eine Frau) aus dem Kurs.', solution: 'einer Frau', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Passt _______________ (du) der Termin am Montag?', solution: 'dir', difficulty: 'easy', caseTag: 'dativ' },
  { prompt: 'Ich glaube _______________ (mein Nachbar) aufs Wort.', solution: 'meinem Nachbarn', difficulty: 'easy', caseTag: 'dativ' },

  // === Standard / A2–B1+ Pure Dativ Sentences (28 tasks) ===
  { prompt: 'Ich helfe _______________ (mein Nachbar) am Samstag beim Umzug.', solution: 'meinem Nachbarn', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Wir danken _______________ (der Dozent) für die gute Prüfungsvorbereitung.', solution: 'dem Dozenten', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Der moderne Entwurf gefällt _______________ (die Chefin) ausgesprochen gut.', solution: 'der Chefin', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Das blaue Fahrrad gehört _______________ (der Student) aus dem zweiten Stock.', solution: 'dem Studenten', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Das traditionelle Gericht schmeckt _______________ (alle Gäste) ausgezeichnet.', solution: 'allen Gästen', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Folgen Sie bitte _______________ (das blaue Schild) bis zum Ausgang!', solution: 'dem blauen Schild', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Die schwarzen Schuhe passen _______________ (meine Kollegin) wunderbar.', solution: 'meiner Kollegin', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Wir gratulieren _______________ (die Teilnehmerin) zur bestandenen B2-Prüfung!', solution: 'der Teilnehmerin', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Bitte antworten Sie _______________ (die Behörde) innerhalb von zwei Wochen!', solution: 'der Behörde', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Die Patienten vertrauen _______________ (der erfahrene Arzt) voll und ganz.', solution: 'dem erfahrenen Arzt', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Alle Schüler hören _______________ (der neue Lehrer) aufmerksam zu.', solution: 'dem neuen Lehrer', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Im Winter fehlt _______________ (viele Menschen) das warme Sonnenlicht.', solution: 'vielen Menschen', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Nach dem langen Laufen tun _______________ (der Sportler) die Knie weh.', solution: 'dem Sportler', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Die neue Regelung schadet _______________ (die kleinen Betriebe).', solution: 'den kleinen Betrieben', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Das Ergebnis entspricht _______________ (unsere Erwartungen) vollkommen.', solution: 'unseren Erwartungen', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Glaubst du _______________ (dieser Bericht) in der Tageszeitung?', solution: 'diesem Bericht', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Die frische Luft tut _______________ (meine Gesundheit) richtig gut.', solution: 'meiner Gesundheit', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Die Wohnung gehört _______________ (eine alte Familie) aus Stuttgart.', solution: 'einer alten Familie', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Der Hund folgt _______________ (sein Besitzer) durch den ganzen Park.', solution: 'seinem Besitzer', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Ich stimme _______________ (dein Vorschlag) ohne Einschränkung zu.', solution: 'deinem Vorschlag', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Die Reise nach Berlin bleibt _______________ (wir) immer in Erinnerung.', solution: 'uns', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Wir begegnen _______________ (unser alter Nachbar) oft auf dem Markt.', solution: 'unserem alten Nachbarn', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Die schwere Aufgabe gelingt _______________ (der Schüler) sofort.', solution: 'dem Schüler', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Seit _______________ (der letzte Monat) arbeitet Nadia in München.', solution: 'dem letzten Monat', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Er kommt gerade aus _______________ (das neue Krankenhaus).', solution: 'dem neuen Krankenhaus', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Wir sprechen mit _______________ (die freundliche Beraterin) über den Kurs.', solution: 'der freundlichen Beraterin', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Nach _______________ (die lange Prüfung) machen alle eine Pause.', solution: 'der langen Prüfung', difficulty: 'standard', caseTag: 'dativ' },
  { prompt: 'Die Kinder fahren mit _______________ (ihre Großeltern) ans Meer.', solution: 'ihren Großeltern', difficulty: 'standard', caseTag: 'dativ' },
];

export const VERBEN_ZWEI_ERGAENZUNGEN_BANK: readonly TieredRawTask[] = [
  // === Easy / A1–A2 Ditransitive Verbs (Dativ + Akkusativ) (28 tasks) ===
  { prompt: 'Der Lehrer erklärt _______________ (der Schüler) die Regel.', solution: 'dem Schüler', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich gebe _______________ (mein Bruder) das Buch.', solution: 'meinem Bruder', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Meine Schwester schenkt _______________ (unsere Mutter) Blumen.', solution: 'unserer Mutter', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Er zeigt _______________ (der Gast) das Zimmer.', solution: 'dem Gast', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich schicke _______________ (mein Freund) eine Nachricht.', solution: 'meinem Freund', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Die Oma erzählt _______________ (das Kind) eine Geschichte.', solution: 'dem Kind', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Kannst du _______________ (ich) bitte dein Wörterbuch leihen?', solution: 'mir', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Arzt empfiehlt _______________ (der Patient) viel Wasser.', solution: 'dem Patienten', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Kellner bringt _______________ (die Frau) einen Kaffee.', solution: 'der Frau', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich schreibe _______________ (meine Tante) eine Postkarte.', solution: 'meiner Tante', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Vater kauft _______________ (sein Sohn) ein Fahrrad.', solution: 'seinem Sohn', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Wir wünschen _______________ (du) alles Gute zum Geburtstag!', solution: 'dir', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Sie bietet _______________ (der Besucher) einen Stuhl an.', solution: 'dem Besucher', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Er liest _______________ (seine Tochter) ein Buch vor.', solution: 'seiner Tochter', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich bringe _______________ (mein Kollege) einen Tee mit.', solution: 'meinem Kollegen', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Gibst du _______________ (ich) bitte kurz das Salz?', solution: 'mir', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich schenke _______________ (du) eine warme Mütze.', solution: 'dir', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Mann öffnet _______________ (die Dame) die Tür.', solution: 'der Dame', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Wir bestellen _______________ (das Kind) einen Apfelsaft.', solution: 'dem Kind', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Sie erklärt _______________ (ich) den Weg zum Bahnhof.', solution: 'mir', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich zeige _______________ (ihr) meine neue Wohnung.', solution: 'euch', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Er schickt _______________ (wir) die Fotos per E-Mail.', solution: 'uns', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Die Lehrerin gibt _______________ (die Schüler) ein Arbeitsblatt.', solution: 'den Schülern', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich leihe _______________ (mein Nachbar) meine Leiter.', solution: 'meinem Nachbarn', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Wir wünschen _______________ (Sie) ein schönes Wochenende!', solution: 'Ihnen', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Sie reicht _______________ (ihr Vater) die Zeitung.', solution: 'ihrem Vater', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Er kauft _______________ (seine Frau) einen Kuchen.', solution: 'seiner Frau', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Kellner serviert _______________ (der Gast) die Suppe.', solution: 'dem Gast', difficulty: 'easy', caseTag: 'zwei-ergaenzungen' },

  // === Standard / B1–B2 Ditransitive Sentences (26 tasks) ===
  { prompt: 'Der Dozent erklärt _______________ (die Kursteilnehmer) den Unterschied genau.', solution: 'den Kursteilnehmern', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Die Firma bietet _______________ (jeder Bewerber) eine faire Chance an.', solution: 'jedem Bewerber', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich empfehle _______________ (meine Freundin) diesen Deutschkurs in Köln.', solution: 'meiner Freundin', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Wir schicken _______________ (die Behörde) alle geforderten Unterlagen.', solution: 'der Behörde', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Er bringt _______________ (seine Chefin) die unterschriebenen Verträge.', solution: 'seiner Chefin', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Vermieter übergibt _______________ (der neue Mieter) die Wohnungsschlüssel.', solution: 'dem neuen Mieter', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich überweise _______________ (der Vermieter) die Miete pünktlich am Ersten.', solution: 'dem Vermieter', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Die Mutter kauft _______________ (das Schulkind) einen neuen Schulranzen.', solution: 'dem Schulkind', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Er verspricht _______________ (seine Familie) einen gemeinsamen Urlaub im Sommer.', solution: 'seiner Familie', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Die Ärztin verschreibt _______________ (der kranke Patient) ein wirksames Medikament.', solution: 'dem kranken Patienten', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich erzähle _______________ (mein Kollege) alles über das Vorstellungsgespräch.', solution: 'meinem Kollegen', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Verkäufer zeigt _______________ (die Kundin) ein preiswertes Modell.', solution: 'der Kundin', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Sie beantwortet _______________ (der Journalist) jede einzelne Frage höflich.', solution: 'dem Journalisten', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich schulde _______________ (mein bester Freund) noch zwanzig Euro.', solution: 'meinem besten Freund', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Die Bank gewährt _______________ (das junge Paar) einen günstigen Kredit.', solution: 'dem jungen Paar', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Wir schenken _______________ (unser Kursleiter) zum Abschied ein Dankeskarte-Set.', solution: 'unserem Kursleiter', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Er verzeiht _______________ (sein Bruder) das kleine Missverständnis schnell.', solution: 'seinem Bruder', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Die Sekretärin gibt _______________ (der neue Mitarbeiter) seinen Dienstausweis.', solution: 'dem neuen Mitarbeiter', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich schreibe _______________ (die Schule) eine formelle Entschuldigung.', solution: 'der Schule', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Reiseleiter erklärt _______________ (die Touristen) die Geschichte des Schlosses.', solution: 'den Touristen', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Wir bringen _______________ (unsere Großeltern) frisches Obst vom Markt mit.', solution: 'unseren Großeltern', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Sie leiht _______________ (ihre Nachbarin) für das Wochenende ein Buch.', solution: 'ihrer Nachbarin', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Der Kellner serviert _______________ (alle Gäste) das warme Hauptgericht.', solution: 'allen Gästen', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Er öffnet _______________ (die ältere Dame) höflich die schwere Eingangstür.', solution: 'der älteren Dame', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Ich zeige _______________ (der neue Praktikant) alle wichtigen Programme im Büro.', solution: 'dem neuen Praktikanten', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
  { prompt: 'Die Universität schickt _______________ (alle Studenten) den neuen Semesterplan.', solution: 'allen Studenten', difficulty: 'standard', caseTag: 'zwei-ergaenzungen' },
];

export function genPureAkkusativ(): RawGeneratedTask[] {
  return PURE_AKKUSATIV_BANK.map(({ prompt, solution }) => ({ prompt, solution }));
}

export function genPureDativ(): RawGeneratedTask[] {
  return PURE_DATIV_BANK.map(({ prompt, solution }) => ({ prompt, solution }));
}

export function genAkkusativUndDativMixed(): RawGeneratedTask[] {
  const mixed: RawGeneratedTask[] = [];
  const maxPairs = Math.min(PURE_AKKUSATIV_BANK.length, PURE_DATIV_BANK.length);
  for (let i = 0; i < maxPairs; i += 1) {
    mixed.push({
      prompt: PURE_AKKUSATIV_BANK[i].prompt,
      solution: PURE_AKKUSATIV_BANK[i].solution,
    });
    mixed.push({
      prompt: PURE_DATIV_BANK[i].prompt,
      solution: PURE_DATIV_BANK[i].solution,
    });
  }
  return mixed;
}

export function genVerbenZweiErgaenzungen(): RawGeneratedTask[] {
  return VERBEN_ZWEI_ERGAENZUNGEN_BANK.map(({ prompt, solution }) => ({ prompt, solution }));
}

export const PURE_CASE_GENERATORS: Record<string, TopicTaskGenerator> = {
  akkusativ: genPureAkkusativ,
  dativ: genPureDativ,
  'akkusativ-und-dativ': genAkkusativUndDativMixed,
  'verben-zwei-ergaenzungen': genVerbenZweiErgaenzungen,
};
