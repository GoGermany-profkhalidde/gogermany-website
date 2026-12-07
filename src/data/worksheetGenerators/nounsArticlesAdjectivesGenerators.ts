import type { RawGeneratedTask, TopicTaskGenerator } from './verbsAndTensesGenerators';

/**
 * Pure-German local exercise generators for all 17 topics in
 * "Nomen, Artikel & Adjektive" (A1–C2).
 * Uses exact German grammar rules & authentic noun/verb combinations to yield
 * 50+ distinct, grammatically verified tasks & solutions per topic.
 */

type Gender = 'm' | 'f' | 'n' | 'p';
type Case = 'nom' | 'akk' | 'dat' | 'gen';

interface NounEntry {
  word: string;
  gender: Gender;
  datWord?: string;
  genWord?: string;
  akkWord?: string;
}

const DEF_ART: Record<Case, Record<Gender, string>> = {
  nom: { m: 'der', f: 'die', n: 'das', p: 'die' },
  akk: { m: 'den', f: 'die', n: 'das', p: 'die' },
  dat: { m: 'dem', f: 'der', n: 'dem', p: 'den' },
  gen: { m: 'des', f: 'der', n: 'des', p: 'der' },
};

const INDEF_ART: Record<'nom' | 'akk' | 'dat', Record<'m' | 'f' | 'n', string>> = {
  nom: { m: 'ein', f: 'eine', n: 'ein' },
  akk: { m: 'einen', f: 'eine', n: 'ein' },
  dat: { m: 'einem', f: 'einer', n: 'einem' },
};

const ADJ_WEAK: Record<Case, Record<Gender, string>> = {
  nom: { m: 'e', f: 'e', n: 'e', p: 'en' },
  akk: { m: 'en', f: 'e', n: 'e', p: 'en' },
  dat: { m: 'en', f: 'en', n: 'en', p: 'en' },
  gen: { m: 'en', f: 'en', n: 'en', p: 'en' },
};

const ADJ_MIXED: Record<'nom' | 'akk' | 'dat', Record<'m' | 'f' | 'n', string>> = {
  nom: { m: 'er', f: 'e', n: 'es' },
  akk: { m: 'en', f: 'e', n: 'es' },
  dat: { m: 'en', f: 'en', n: 'en' },
};

const ADJ_STRONG: Record<Case, Record<Gender, string>> = {
  nom: { m: 'er', f: 'e', n: 'es', p: 'e' },
  akk: { m: 'en', f: 'e', n: 'es', p: 'e' },
  dat: { m: 'em', f: 'er', n: 'em', p: 'en' },
  gen: { m: 'en', f: 'er', n: 'en', p: 'er' },
};

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function genArtikelBestimmtUnbestimmt(): RawGeneratedTask[] {
  const nomItems: Array<[string, 'm' | 'f' | 'n', string]> = [
    ['Tisch', 'm', 'Im Wohnzimmer steht'],
    ['Lampe', 'f', 'Über dem Sofa hängt'],
    ['Wörterbuch', 'n', 'Auf dem Regal liegt'],
    ['Lehrer', 'm', 'Vor der Tafel steht'],
    ['Ärztin', 'f', 'In der Praxis arbeitet'],
    ['Kind', 'n', 'Im Garten spielt'],
    ['Bus', 'm', 'An der Haltestelle wartet'],
    ['Wohnung', 'f', 'Im dritten Stock ist'],
    ['Fenster', 'n', 'Im Kursraum ist'],
    ['Mantel', 'm', 'An der Garderobe hängt'],
  ];
  const akkItems: Array<[string, 'm' | 'f' | 'n', string]> = [
    ['Kaffee', 'm', 'Morgens trinke ich immer'],
    ['Zeitung', 'f', 'Mein Vater liest jeden Tag'],
    ['Buch', 'n', 'Nadia kauft in der Buchhandlung'],
    ['Rucksack', 'm', 'Ich brauche für die Reise'],
    ['Wohnung', 'f', 'Wir suchen in Hamburg'],
    ['Handy', 'n', 'Er bestellt im Internet'],
    ['Brief', 'm', 'Sie schreibt gerade'],
    ['Frage', 'f', 'Hast du noch'],
    ['Ticket', 'n', 'Ich kaufe am Automaten'],
    ['Stuhl', 'm', 'Bitte stell dort'],
    ['Suppe', 'f', 'Ich bestelle im Restaurant'],
    ['Fahrrad', 'n', 'Mein Bruder repariert'],
  ];
  const datItems: Array<[string, 'm' | 'f' | 'n', string]> = [
    ['Fahrrad', 'n', 'Ich fahre jeden Morgen mit'],
    ['Freund', 'm', 'Wir treffen uns heute mit'],
    ['Kollegin', 'f', 'Sie spricht am Telefon mit'],
    ['Zug', 'm', 'Er reist nächste Woche mit'],
    ['Bank', 'f', 'Der Brief kommt von'],
    ['Büro', 'n', 'Ich komme gerade aus'],
    ['Arzt', 'm', 'Nach dem Kurs gehe ich zu'],
    ['Schule', 'f', 'Die Kinder lernen in'],
    ['Haus', 'n', 'Das Auto steht vor'],
    ['Supermarkt', 'm', 'Die Apotheke liegt neben'],
  ];
  const tasks: RawGeneratedTask[] = [];
  for (const [noun, g, pre] of nomItems) {
    tasks.push({
      prompt: `${pre} _______________ (unbest. Artikel) ${noun}.`,
      solution: INDEF_ART.nom[g],
    });
    tasks.push({
      prompt: `_______________ (best. Artikel) ${noun} ist sehr modern und gepflegt.`,
      solution: cap(DEF_ART.nom[g]),
    });
  }
  for (const [noun, g, pre] of akkItems) {
    tasks.push({
      prompt: `${pre} _______________ (unbest. Artikel) ${noun}.`,
      solution: INDEF_ART.akk[g],
    });
    tasks.push({
      prompt: `Ich finde _______________ (best. Artikel) ${noun} wirklich sehr praktisch.`,
      solution: DEF_ART.akk[g],
    });
  }
  for (const [noun, g, pre] of datItems) {
    tasks.push({
      prompt: `${pre} _______________ (best. Artikel) ${noun}.`,
      solution: DEF_ART.dat[g],
    });
    tasks.push({
      prompt: `${pre} _______________ (unbest. Artikel) ${noun}.`,
      solution: INDEF_ART.dat[g],
    });
  }
  return tasks;
}

function genNegationKeinNicht(): RawGeneratedTask[] {
  const keinItems: Array<[string, 'nom' | 'akk' | 'dat', Gender, string, string]> = [
    ['Ich habe heute leider', 'akk', 'f', 'Zeit', 'für einen Kaffee.'],
    ['Mein Bruder trinkt morgens', 'akk', 'm', 'Kaffee', ', sondern Tee.'],
    ['Wir haben im Moment', 'akk', 'n', 'Auto', '.'],
    ['In dieser Straße gibt es', 'akk', 'm', 'Parkplatz', '.'],
    ['Er hat leider', 'akk', 'p', 'Geschwister', '.'],
    ['Wir brauchen für das Praktikum', 'akk', 'n', 'Visum', '.'],
    ['Das Hotel hat am Samstag', 'akk', 'p', 'Zimmer', 'mehr frei.'],
    ['Ich habe wirklich', 'akk', 'm', 'Hunger', 'mehr.'],
    ['Auf dem Tisch steht', 'nom', 'n', 'Glas', 'mehr.'],
    ['Das ist', 'nom', 'm', 'Fehler', ', sondern eine Ausnahme.'],
    ['Sie hat in diesem Jahr', 'akk', 'm', 'Urlaub', 'genommen.'],
    ['Wir haben heute zum Glück', 'akk', 'p', 'Hausaufgaben', '.'],
    ['Ich esse', 'akk', 'n', 'Fleisch', ', ich bin Vegetarier.'],
    ['Er findet', 'akk', 'f', 'Lösung', 'für dieses Rätsel.'],
    ['Ich habe leider', 'akk', 'n', 'Bargeld', 'dabei.'],
    ['Sie besitzt bisher', 'akk', 'm', 'Führerschein', '.'],
    ['Mit', 'dat', 'n', 'Wort', 'hat er das Problem erwähnt.'],
    ['Wir wohnen in', 'dat', 'f', 'Großstadt', ', sondern auf dem Land.'],
    ['Ich brauche heute', 'akk', 'f', 'Hilfe', ', danke!'],
    ['Er hat auf meine E-Mail', 'akk', 'f', 'Antwort', 'geschickt.'],
    ['Hier gibt es', 'akk', 'm', 'direkten Anschluss', 'nach Köln.'],
    ['Ihr dürft im Test', 'akk', 'n', 'Wörterbuch', 'verwenden.'],
    ['Sie hat', 'akk', 'f', 'Lust', ', bei Regen rauszugehen.'],
    ['Ich habe in deinem Brief', 'akk', 'm', 'Tippfehler', 'entdeckt.'],
    ['Es gibt dafür', 'akk', 'm', 'vernünftigen Grund', '.'],
    ['In diesem Kurs gibt es', 'akk', 'p', 'Ausnahmen', '.'],
  ];
  const nichtSentences: string[] = [
    'Frau Weber wohnt _______________ in Berlin, sondern in Bonn.',
    'Der Zug fährt heute leider _______________ pünktlich ab.',
    'Ich verstehe diesen langen Satz _______________ sofort.',
    'Am Sonntag arbeitet mein Vater _______________.',
    'Die Aufgabe ist zum Glück _______________ besonders schwer.',
    'Nadia kommt heute Abend _______________ zum Training.',
    'Mein Handy funktioniert seit gestern _______________ mehr richtig.',
    'Wir fahren im August _______________ in den Urlaub.',
    'Ich kenne diesen neuen Kollegen noch _______________.',
    'Der Brief ist bisher _______________ angekommen.',
    'Das Geschäft ist am Feiertag _______________ geöffnet.',
    'Die Kinder schlafen um neun Uhr noch _______________.',
    'Bitte vergiss deinen Ausweis _______________ zu Hause!',
    'Der Kaffee ist mir heute _______________ heiß genug.',
    'Die Suppe schmeckt leider _______________ salzig genug.',
    'Wir konnten den Film gestern _______________ zu Ende sehen.',
    'Das Medikament wirkt _______________ sofort, sondern erst morgen.',
    'Der Bus hält _______________ direkt vor unserer Sprachschule.',
    'Die Entscheidung war _______________ leicht für die Familie.',
    'Er fährt bei Glatteis _______________ gern auf der Autobahn.',
    'Ich möchte heute Abend _______________ lange wach bleiben.',
    'Ihr müsst diesen langen Text _______________ auswendig lernen.',
    'Die neue Methode ist _______________ kompliziert.',
    'Sie hat mich gestern am Telefon _______________ erreicht.',
    'Wir dürfen im Wartezimmer _______________ telefonieren.',
  ];
  const keinForm = (c: 'nom' | 'akk' | 'dat', g: Gender): string => {
    if (g === 'p') return c === 'dat' ? 'keinen' : 'keine';
    return 'k' + INDEF_ART[c][g];
  };
  const tasks: RawGeneratedTask[] = [];
  for (const [pre, c, g, noun, post] of keinItems) {
    const sol = keinForm(c, g);
    tasks.push({
      prompt: `${pre} _______________ (kein / nicht) ${noun}${post.startsWith(',') || post.startsWith('.') ? post : ' ' + post}`,
      solution: sol,
    });
  }
  for (const s of nichtSentences) {
    tasks.push({
      prompt: s.replace('_______________', '_______________ (kein / nicht)'),
      solution: 'nicht',
    });
  }
  return tasks;
}

function genGenusRegeln(): RawGeneratedTask[] {
  const items: Array<[string, 'Der' | 'Die' | 'Das', string]> = [
    ['Wohnung (-ung)', 'Die', 'im dritten Stock ist sehr hell.'],
    ['Bewerbung (-ung)', 'Die', 'muss bis Freitag eingereicht werden.'],
    ['Übung (-ung)', 'Die', 'hilft bei der Vorbereitung auf B2.'],
    ['Gesundheit (-heit)', 'Die', 'ist wichtiger als Geld.'],
    ['Freiheit (-heit)', 'Die', 'der Meinung ist im Grundgesetz geschützt.'],
    ['Freundlichkeit (-keit)', 'Die', 'des Teams fiel sofort auf.'],
    ['Möglichkeit (-keit)', 'Die', 'zur Weiterbildung ist hier sehr gut.'],
    ['Mannschaft (-schaft)', 'Die', 'gewann das Spiel verdient.'],
    ['Freundschaft (-schaft)', 'Die', 'zwischen ihnen hält seit zwanzig Jahren.'],
    ['Information (-tion)', 'Die', 'auf der Website war sehr nützlich.'],
    ['Organisation (-tion)', 'Die', 'der Tagung verlief reibungslos.'],
    ['Universität (-tät)', 'Die', 'hat über dreißigtausend Studierende.'],
    ['Qualität (-tät)', 'Die', 'der Produkte wird streng geprüft.'],
    ['Bäckerei (-ei)', 'Die', 'an der Ecke öffnet um sechs Uhr.'],
    ['Musik (-ik)', 'Die', 'im Konzertsaal war beeindruckend.'],
    ['Ärztin (-in)', 'Die', 'nimmt sich viel Zeit für jedes Gespräch.'],
    ['Konferenz (-enz)', 'Die', 'findet im Oktober in München statt.'],
    ['Kultur (-ur)', 'Die', 'eines Landes entdeckt man über die Sprache.'],
    ['Garage (-age)', 'Die', 'bietet Platz für zwei Fahrräder.'],
    ['Mädchen (-chen)', 'Das', 'spielt fröhlich im Garten.'],
    ['Brötchen (-chen)', 'Das', 'vom Bäcker ist noch warm.'],
    ['Büchlein (-lein)', 'Das', 'passt in jede Manteltasche.'],
    ['Dokument (-ment)', 'Das', 'muss unten rechts unterschrieben werden.'],
    ['Instrument (-ment)', 'Das', 'erfordert tägliches Üben.'],
    ['Studium (-ium)', 'Das', 'dauert in der Regel sechs Semester.'],
    ['Praktikum (-um)', 'Das', 'im Krankenhaus war sehr lehrreich.'],
    ['Zentrum (-um)', 'Das', 'der Stadt ist gut mit der U-Bahn erreichbar.'],
    ['Eigentum (-tum)', 'Das', 'der Schule muss gepflegt werden.'],
    ['Ergebnis (-nis)', 'Das', 'der Prüfung wird morgen veröffentlicht.'],
    ['Verständnis (-nis)', 'Das', 'für andere Kulturen wächst durch Reisen.'],
    ['Lernen (Infinitiv)', 'Das', 'in kleinen Gruppen motiviert sehr.'],
    ['Lesen (Infinitiv)', 'Das', 'deutscher Zeitungen erweitert den Wortschatz.'],
    ['Thema (-ma)', 'Das', 'unserer heutigen Sitzung ist sehr aktuell.'],
    ['Büro (-o)', 'Das', 'liegt direkt gegenüber dem Empfang.'],
    ['Wörterbuch (Kompositum)', 'Das', 'liegt auf dem Schreibtisch.'],
    ['Frühling (-ling)', 'Der', 'beginnt in Deutschland im März.'],
    ['Lehrling (-ling)', 'Der', 'lernt im Handwerksbetrieb viel Praxis.'],
    ['Tourismus (-ismus)', 'Der', 'spielt in Bayern eine große Rolle.'],
    ['Optimismus (-ismus)', 'Der', 'hilft auch in schwierigen Phasen.'],
    ['Motor (-or)', 'Der', 'des neuen Wagens läuft extrem leise.'],
    ['Journalist (-ist)', 'Der', 'recherchiert für eine Reportage.'],
    ['Student (-ent)', 'Der', 'bereitet sich auf seine Abschlussarbeit vor.'],
    ['Praktikant (-ant)', 'Der', 'unterstützt die Abteilung seit Mai.'],
    ['Ingenieur (-eur)', 'Der', 'entwickelt neue Energiekonzepte.'],
    ['Lehrer (-er)', 'Der', 'erklärt die Satzklammer an der Tafel.'],
    ['Montag (Wochentag)', 'Der', 'beginnt bei uns mit einer Teambesprechung.'],
    ['Oktober (Monat)', 'Der', 'zeigt die Wälder in bunten Farben.'],
    ['Winter (Jahreszeit)', 'Der', 'war in diesem Jahr besonders schneereich.'],
    ['Regen (Wetter)', 'Der', 'hörte erst am späten Abend auf.'],
    ['Süden (Himmelsrichtung)', 'Der', 'des Landes ist bekannt für seine Berge.'],
    ['Haustürschlüssel (Kompositum)', 'Der', 'steckt noch von innen.'],
    ['Arbeitsvertrag (Kompositum)', 'Der', 'wurde gestern unterzeichnet.'],
  ];
  return items.map(([head, art, rest]) => ({
    prompt: `_______________ ${head} ${rest}`,
    solution: art,
  }));
}

function genPluralbildung(): RawGeneratedTask[] {
  const items: Array<[string, string, string, string]> = [
    ['der Apfel', 'Äpfel', 'Auf dem Markt kaufen wir sechs frische', '.'],
    ['der Stuhl', 'Stühle', 'Im Kursraum stehen zwanzig', '.'],
    ['das Buch', 'Bücher', 'In der Bibliothek gibt es tausende deutsche', '.'],
    ['der Termin', 'Termine', 'Wir haben heute drei wichtige', '.'],
    ['die Ärztin', 'Ärztinnen', 'In dieser Klinik arbeiten viele engagierte', '.'],
    ['das Wörterbuch', 'Wörterbücher', 'Auf dem Tisch liegen zwei neue', '.'],
    ['das Café', 'Cafés', 'In der Altstadt gibt es zahlreiche gemütliche', '.'],
    ['die Frage', 'Fragen', 'Die Studenten stellen viele kluge', '.'],
    ['das Dokument', 'Dokumente', 'Wir haben alle eingereichten', 'sorgfältig geprüft.'],
    ['das Bild', 'Bilder', 'Im Museum hängen viele berühmte', '.'],
    ['die Bäckerei', 'Bäckereien', 'In unserer Straße gibt es drei gute', '.'],
    ['das Kind', 'Kinder', 'Im Park spielen viele fröhliche', '.'],
    ['das Thema', 'Themen', 'Im Seminar diskutieren wir über aktuelle', '.'],
    ['der Antrag', 'Anträge', 'Die Behörde bearbeitet täglich hunderte', '.'],
    ['der Student', 'Studenten', 'In diesem Kurs lernen achtzehn', 'aus sechs Ländern.'],
    ['die Fachkraft', 'Fachkräfte', 'Viele Betriebe suchen qualifizierte', '.'],
    ['das Auto', 'Autos', 'Auf dem Parkplatz stehen viele moderne', '.'],
    ['die Schwester', 'Schwestern', 'Mein Bruder hat zwei ältere', '.'],
    ['das Bundesland', 'Bundesländer', 'Deutschland besteht aus sechzehn', '→ Plural:'],
    ['das Wort', 'Wörter', 'Wir lernen jeden Tag zwanzig neue', '.'],
    ['der Ordner', 'Ordner', 'Im Regal stehen alle', 'nach Jahren geordnet.'],
    ['das Glas', 'Gläser', 'Wir stellen sechs saubere', 'auf den Tisch.'],
    ['die Wohnung', 'Wohnungen', 'Alle', 'in diesem Neubau haben einen Balkon.'],
    ['der Zug', 'Züge', 'Am Hauptbahnhof fahren stündlich viele', 'ab.'],
    ['der Mantel', 'Mäntel', 'Im Winter hängen viele dicke', 'an der Garderobe.'],
    ['das Fahrrad', 'Fahrräder', 'Vor der Universität stehen hunderte', '.'],
    ['der Vortrag', 'Vorträge', 'Auf der Tagung hörten wir drei spannende', '.'],
    ['das Gerät', 'Geräte', 'Die neuen technischen', 'verbrauchen weniger Strom.'],
    ['die Universität', 'Universitäten', 'Alle deutschen', 'bieten Studienberatung an.'],
    ['das Brötchen', 'Brötchen', 'Im Korb liegen sechs frische', 'vom Bäcker.'],
    ['die Sprache', 'Sprachen', 'Nadia spricht vier verschiedene', 'fließend.'],
    ['der Bruder', 'Brüder', 'Meine beiden', 'arbeiten in Süddeutschland.'],
    ['das Haus', 'Häuser', 'In dieser Gasse stehen viele historische', '.'],
    ['die Hand', 'Hände', 'Vor dem Essen waschen alle ihre', '.'],
    ['die Stadt', 'Städte', 'Wir besuchten im Sommer vier große', '.'],
    ['das Telefon', 'Telefone', 'Im Sekretariat klingeln ständig die', '.'],
    ['die Aufgabe', 'Aufgaben', 'Alle fünfundzwanzig', 'passen auf ein Blatt.'],
    ['der Beruf', 'Berufe', 'Auf der Messe werden zwanzig spannende', 'vorgestellt.'],
    ['das Zimmer', 'Zimmer', 'Alle', 'im Hotel sind hell und ruhig.'],
    ['die Tasse', 'Tassen', 'Wir brauchen noch vier', 'für den Kaffee.'],
    ['der Baum', 'Bäume', 'Im Stadtpark wachsen sehr alte', '.'],
    ['der Brief', 'Briefe', 'Der Postbote bringt heute fünf', '.'],
    ['der Teilnehmer', 'Teilnehmer', 'Alle zwölf', 'haben die Prüfung bestanden.'],
    ['die Regel', 'Regeln', 'Die wichtigsten grammatischen', 'stehen oben.'],
    ['der Pullover', 'Pullover', 'Im Schrank liegen drei warme', '.'],
    ['der Mitarbeiter', 'Mitarbeiter', 'Die Firma stellt zehn neue', 'ein.'],
    ['das Praktikum', 'Praktika', 'Er hat bereits zwei', 'in Kliniken absolviert.'],
    ['das Museum', 'Museen', 'In Berlin gibt es über hundert', '.'],
    ['die Nacht', 'Nächte', 'Im Dezember sind die', 'besonders lang.'],
    ['der Arzt', 'Ärzte', 'Im Krankenhaus arbeiten zwanzig', 'auf dieser Station.'],
    ['der Bahnhof', 'Bahnhöfe', 'Die großen', 'haben auch sonntags geöffnete Geschäfte.'],
    ['das Ergebnis', 'Ergebnisse', 'Die offiziellen', 'kommen nächste Woche per Post.'],
  ];
  return items.map(([sg, pl, pre, post]) => ({
    prompt: `${pre} _______________ (${sg})${post === '.' ? '.' : ' ' + post}`,
    solution: pl,
  }));
}

function genPossessivartikel(): RawGeneratedTask[] {
  const stems: Array<[string, string]> = [
    ['ich', 'mein'],
    ['du', 'dein'],
    ['er', 'sein'],
    ['sie (Sg.)', 'ihr'],
    ['wir', 'unser'],
    ['ihr', 'eu'],
    ['sie (Pl.)', 'ihr'],
    ['Sie', 'Ihr'],
  ];
  const endings: Record<'nom' | 'akk' | 'dat', Record<Gender, string>> = {
    nom: { m: '', f: 'e', n: '', p: 'e' },
    akk: { m: 'en', f: 'e', n: '', p: 'e' },
    dat: { m: 'em', f: 'er', n: 'em', p: 'en' },
  };
  const buildPoss = (stem: string, c: 'nom' | 'akk' | 'dat', g: Gender): string => {
    const end = endings[c][g];
    if (stem === 'eu') return end === '' ? 'euer' : `eur${end}`;
    return `${stem}${end}`;
  };
  const frames: Array<[string, 'nom' | 'akk' | 'dat', Gender, string]> = [
    ['Wo wohnt eigentlich', 'nom', 'm', 'Bruder?'],
    ['Das ist', 'nom', 'f', 'neue Wohnung in Köln.'],
    ['Wo liegt', 'nom', 'n', 'Wörterbuch?'],
    ['Wann kommen', 'nom', 'p', 'Eltern zu Besuch?'],
    ['Ich suche seit zehn Minuten', 'akk', 'm', 'Haustürschlüssel.'],
    ['Wir korrigieren heute', 'akk', 'f', 'Bewerbung.'],
    ['Hast du', 'akk', 'n', 'Formular schon ausgefüllt?'],
    ['Sie treffen am Wochenende', 'akk', 'p', 'Freunde im Park.'],
    ['Ich fahre morgen mit', 'dat', 'm', 'Kollegen nach Bonn.'],
    ['Er telefoniert täglich mit', 'dat', 'f', 'Mutter.'],
    ['Wir sind mit', 'dat', 'n', 'Ergebnis sehr zufrieden.'],
    ['Sie danken', 'dat', 'p', 'Lehrern für die gute Hilfe.'],
  ];
  const tasks: RawGeneratedTask[] = [];
  let idx = 0;
  for (const [pre, c, g, post] of frames) {
    for (let s = 0; s < 5; s++) {
      const [pron, stem] = stems[(idx + s) % stems.length];
      const sol = buildPoss(stem, c, g);
      tasks.push({
        prompt: `${pre} _______________ (${pron}) ${post}`,
        solution: sol,
      });
    }
    idx += 3;
  }
  return tasks;
}

function genPersonalpronomen(): RawGeneratedTask[] {
  const rows: Array<[string, string]> = [
    ['Ich rufe _______________ (du, Akk.) heute Abend nach dem Kurs an.', 'dich'],
    ['Kannst du _______________ (ich, Dat.) bitte kurz beim Tragen helfen?', 'mir'],
    ['Hast du den Film gesehen? – Ja, ich fand _______________ (er, Akk.) großartig.', 'ihn'],
    ['Wo ist meine Tasche? – Ich habe _______________ (sie, Akk.) auf den Stuhl gelegt.', 'sie'],
    ['Gefällt _______________ (ihr, Dat.) die neue Wohnung in Hamburg?', 'euch'],
    ['Wir besuchen _______________ (Sie, Akk.) nächste Woche gern im Büro.', 'Sie'],
    ['Der alte Mantel passt _______________ (er, Dat.) leider nicht mehr.', 'ihm'],
    ['Das Buch ist spannend; ich lese _______________ (es, Akk.) am Wochenende.', 'es'],
    ['Die Suppe schmeckt _______________ (wir, Dat.) ganz ausgezeichnet.', 'uns'],
    ['Ich danke _______________ (Sie, Dat.) herzlich für die Einladung.', 'Ihnen'],
    ['Kennst du Frau Sommer? – Ja, ich sehe _______________ (sie, Akk.) oft im Kurs.', 'sie'],
    ['Herr Alami wartet; wir bringen _______________ (er, Dat.) sofort die Akte.', 'ihm'],
    ['Hörst du _______________ (ich, Dat.) bitte kurz zu?', 'mir'],
    ['Ich habe _______________ (ihr, Akk.) gestern auf dem Markt getroffen!', 'euch'],
    ['Die Kinder sind müde; die Mutter liest _______________ (sie, Pl., Dat.) vor.', 'ihnen'],
    ['Wo sind die Schlüssel? – Ich suche _______________ (sie, Pl., Akk.) überall.', 'sie'],
    ['Darf ich _______________ (du, Dat.) eine Tasse Pfefferminztee anbieten?', 'dir'],
    ['Der Arzt untersucht _______________ (er, Akk.) sehr gründlich.', 'ihn'],
    ['Das Geschenk hat _______________ (sie, Sg., Dat.) große Freude gemacht.', 'ihr'],
    ['Bitte schicken Sie _______________ (wir, Dat.) eine kurze Bestätigung!', 'uns'],
    ['Ich vermisse _______________ (du, Akk.) sehr seit deinem Umzug.', 'dich'],
    ['Die Übung ist schwer, aber wir lösen _______________ (sie, Akk.) gemeinsam.', 'sie'],
    ['Gehört dieses rote Fahrrad _______________ (du, Dat.)?', 'dir'],
    ['Der Dozent lobt _______________ (wir, Akk.) für die tolle Mitarbeit.', 'uns'],
    ['Meine Schwester hat _______________ (ich, Akk.) am Bahnhof abgeholt.', 'mich'],
    ['Wir gratulieren _______________ (er, Dat.) herzlich zum B2-Zertifikat.', 'ihm'],
    ['Die Kollegen helfen _______________ (sie, Sg., Dat.) am ersten Arbeitstag.', 'ihr'],
    ['Ich lade _______________ (sie, Pl., Akk.) alle zu meiner Feier ein.', 'sie'],
    ['Passt _______________ (Sie, Dat.) ein Gespräch am Mittwoch um elf Uhr?', 'Ihnen'],
    ['Mein Cousin besucht _______________ (ich, Akk.) nächstes Wochenende.', 'mich'],
    ['Das Wörterbuch hilft _______________ (wir, Dat.) bei den Texten enorm.', 'uns'],
    ['Hast du den Brief schon abgeschickt? – Ja, ich habe _______________ (er, Akk.) eingeworfen.', 'ihn'],
    ['Der Kaffee schmeckt _______________ (ich, Dat.) ohne Zucker am besten.', 'mir'],
    ['Wir fragen _______________ (er, Akk.) morgen nach seiner Einschätzung.', 'ihn'],
    ['Sie antwortet _______________ (sie, Pl., Dat.) noch am selben Tag.', 'ihnen'],
    ['Die blaue Jacke steht _______________ (du, Dat.) wirklich ausgezeichnet!', 'dir'],
    ['Ich verstehe _______________ (Sie, Akk.) am Telefon leider etwas leise.', 'Sie'],
    ['Die Eltern holen _______________ (es, Akk. – das Kind) um vier Uhr ab.', 'es'],
    ['Er schenkt _______________ (sie, Sg., Dat.) zum Geburtstag Blumen.', 'ihr'],
    ['Der neue Kurs gefällt _______________ (sie, Pl., Dat.) richtig gut.', 'ihnen'],
    ['Wir rufen _______________ (ihr, Akk.) an, sobald der Zug ankommt.', 'euch'],
    ['Ich glaube _______________ (du, Dat.) jedes einzelne Wort.', 'dir'],
    ['Die Klinik informiert _______________ (wir, Akk.) bis Freitag schriftlich.', 'uns'],
    ['Der Nachbar leiht _______________ (ich, Dat.) oft sein Werkzeug.', 'mir'],
    ['Ich kenne _______________ (sie, Pl., Akk.) schon seit meiner Schulzeit.', 'sie'],
    ['Der Straßenlärm stört _______________ (er, Akk.) beim Lernen.', 'ihn'],
    ['Wir wünschen _______________ (ihr, Dat.) eine angenehme Reise!', 'euch'],
    ['Er erklärt _______________ (ich, Dat.) den schnellsten Weg zur U-Bahn.', 'mir'],
    ['Das Foto zeigt _______________ (wir, Akk.) vor dem Kölner Dom.', 'uns'],
    ['Die Chefin dankt _______________ (sie, Sg., Dat.) für den Einsatz.', 'ihr'],
  ];
  return rows.map(([prompt, solution]) => ({ prompt, solution }));
}

function genDemonstrativpronomen(): RawGeneratedTask[] {
  const rows: Array<[string, string]> = [
    ['_______________ (dies-) Mantel gefällt mir viel besser als der graue.', 'Dieser'],
    ['Ich kaufe heute _______________ (dies-) spannenden Roman.', 'diesen'],
    ['In _______________ (dies-) Stadt wohne ich schon seit vier Jahren.', 'dieser'],
    ['_______________ (dies-) Wörterbuch benutze ich jeden Tag im Kurs.', 'Dieses'],
    ['Mit _______________ (dies-) Ergebnis können alle sehr zufrieden sein.', 'diesem'],
    ['Wir haben _______________ (dies-) wichtigen Fragen gestern geklärt.', 'diese'],
    ['Ich spreche noch kurz mit _______________ (dies-) netten Kollegen.', 'diesem'],
    ['_______________ (jen-) alte Haus am See gehört meiner Tante.', 'Jenes'],
    ['In _______________ (jen-) Sommer reisten wir durch Süddeutschland.', 'jenem'],
    ['Wir fahren jeden Morgen mit _______________ (derselbe) Bus zur Arbeit.', 'demselben'],
    ['Sie trägt heute genau _______________ (dieselbe) Jacke wie gestern.', 'dieselbe'],
    ['Er macht immer wieder _______________ (derselbe) Fehler bei den Artikeln.', 'denselben'],
    ['Wir wohnen in _______________ (dieselbe) Straße wie unsere Lehrerin.', 'derselben'],
    ['Alle Schüler arbeiten mit _______________ (dasselbe) Lehrbuch.', 'demselben'],
    ['Ich habe noch nie _______________ (ein solch-) schönes Konzert erlebt.', 'ein solches'],
    ['Mit _______________ (solch-) guten Noten findest du rasch einen Platz.', 'solchen'],
    ['_______________ (solch-) Wetter haben wir im April nur selten.', 'Solches'],
    ['Er sucht _______________ (ein solch-) praktischen Rucksack für die Uni.', 'einen solchen'],
    ['Hast du _______________ (dies-) neuen Artikel schon gelesen?', 'diesen'],
    ['Die Erklärung in _______________ (dies-) Kapitel ist besonders klar.', 'diesem'],
    ['_______________ (dies-) Übungen bereiten optimal auf die Prüfung vor.', 'Diese'],
    ['Wem gehört _______________ (dies-) blaue Fahrrad vor dem Eingang?', 'dieses'],
    ['Ich vertraue _______________ (dies-) erfahrenen Ärztin vollkommen.', 'dieser'],
    ['Zu _______________ (dies-) Zeitpunkt war noch nichts entschieden.', 'diesem'],
    ['Wir kommen aus _______________ (dasselbe) Land und derselben Region.', 'demselben'],
    ['Sie hatten genau _______________ (dieselbe) Idee zur gleichen Zeit.', 'dieselbe'],
    ['Ich gratuliere _______________ (dies-) fleißigen Studenten herzlich.', 'diesen'],
    ['_______________ (dies-) Straße führt direkt zum Hauptbahnhof.', 'Diese'],
    ['Trotz _______________ (dies-) kleinen Problems lief alles reibungslos.', 'dieses'],
    ['Während _______________ (dies-) Reise lernte ich viel neues Vokabular.', 'dieser'],
    ['Ich erinnere mich noch gut an _______________ (jen-) schönen Abend.', 'jenen'],
    ['Auf _______________ (dies-) Seite findest du das Lösungsblatt.', 'dieser'],
    ['Er arbeitet seit zehn Jahren bei _______________ (dieselbe) Firma.', 'derselben'],
    ['Wir bestellen im Café fast immer _______________ (dasselbe) Gericht.', 'dasselbe'],
    ['_______________ (ein solch-) Angebot bekommt man nicht jeden Tag.', 'Ein solches'],
    ['Bei _______________ (solch-) starkem Regen bleiben wir lieber drinnen.', 'solchem'],
    ['Kennst du _______________ (dies-) Herrn dort am Fenster?', 'diesen'],
    ['In _______________ (dies-) Kursen trainieren wir gezielt für telc B2.', 'diesen'],
    ['_______________ (dies-) Projekt erfordert eine sehr genaue Planung.', 'Dieses'],
    ['Wegen _______________ (dies-) wichtigen Termins muss ich früher gehen.', 'dieses'],
    ['Sie wählte _______________ (derselbe) Beruf wie ihre Mutter.', 'denselben'],
    ['Wir teilen uns _______________ (dasselbe) Büro im dritten Stock.', 'dasselbe'],
    ['Mit _______________ (dies-) Argumenten überzeugte sie die ganze Jury.', 'diesen'],
    ['_______________ (dies-) Aufgabe lässt sich in fünf Minuten lösen.', 'Diese'],
    ['Aus _______________ (dies-) Grund empfehlen wir eine frühe Anmeldung.', 'diesem'],
    ['Ich habe _______________ (solch-) freundliche Gastgeber selten getroffen.', 'solche'],
    ['_______________ (jen-) Zeiten sind zum Glück längst vergangen.', 'Jene'],
    ['An _______________ (dies-) Tag schien die Sonne vom frühen Morgen an.', 'diesem'],
    ['Sie sitzen im Seminar meist an _______________ (derselbe) Tisch.', 'demselben'],
    ['_______________ (dies-) Formular muss oben rechts unterschrieben werden.', 'Dieses'],
  ];
  return rows.map(([prompt, solution]) => ({ prompt, solution }));
}

function genIndefinitpronomen(): RawGeneratedTask[] {
  const rows: Array<[string, string]> = [
    ['In Deutschland trennt _______________ (man / jemand) den Müll sehr genau.', 'man'],
    ['Hat _______________ (jemand / etwas) meinen Regenschirm gesehen?', 'jemand'],
    ['Leider konnte _______________ (niemand / nichts) die Frage sofort lösen.', 'niemand'],
    ['Möchtest du _______________ (etwas / jemand) Warmes trinken?', 'etwas'],
    ['Ich habe heute Morgen leider _______________ (nichts / niemand) gegessen.', 'nichts'],
    ['_______________ (Alle / Alles) Teilnehmer haben die Prüfung bestanden.', 'Alle'],
    ['Keine Sorge, _______________ (alle / alles) wird am Ende gut klappen!', 'alles'],
    ['_______________ (Jeder / Jedes) Schüler erhält ein eigenes Arbeitsblatt.', 'Jeder'],
    ['In _______________ (manch-) Städten sind die Mieten stark gestiegen.', 'manchen'],
    ['Ich habe _______________ (einig-) interessante Bücher über Berlin gelesen.', 'einige'],
    ['Hast du _______________ (irgendetwas / irgendjemand) Wichtiges vergessen?', 'irgendetwas'],
    ['Kann mir _______________ (irgendjemand / irgendetwas) kurz helfen?', 'irgendjemand'],
    ['Wenn _______________ (man) täglich übt, merkt man rasch Fortschritte.', 'man'],
    ['Das hilft _______________ (man, Dat.) im Berufsalltag enorm.', 'einem'],
    ['Eine klare Aussprache macht _______________ (man, Akk.) verständlicher.', 'einen'],
    ['Wir haben _______________ (niemand, Akk.) auf der Straße getroffen.', 'niemanden'],
    ['Sie sprach am Telefon mit _______________ (jemand, Dat.) aus der Klinik.', 'jemandem'],
    ['Es gibt _______________ (nichts) Besseres als frisches Brot am Morgen.', 'nichts'],
    ['_______________ (Viele / Vieles) in diesem Kapitel ist schon bekannt.', 'Vieles'],
    ['_______________ (Viele / Vieles) Besucher kamen aus dem Ausland.', 'Viele'],
    ['Ich habe nur _______________ (wenige / weniges) Fehler im Brief gefunden.', 'wenige'],
    ['Bei _______________ (jed-) Wetter fährt mein Kollege mit dem Fahrrad.', 'jedem'],
    ['Wir haben _______________ (mehrer-) Lösungen für das Problem besprochen.', 'mehrere'],
    ['_______________ (Keiner / Keine) der Bewerber kam zu spät zum Termin.', 'Keiner'],
    ['Gibt es noch _______________ (irgendwelch-) Fragen zu den Übungen?', 'irgendwelche'],
    ['Ich möchte _______________ (niemand, Dat.) unnötig zur Last fallen.', 'niemandem'],
    ['Du kannst dir _______________ (irgendein-) Buch aus dem Regal nehmen.', 'irgendein'],
    ['In dem Vortrag wurde _______________ (alles) sehr anschaulich erklärt.', 'alles'],
    ['_______________ (Manche / Manches) Menschen lernen am liebsten morgens.', 'Manche'],
    ['_______________ (Einiges / Einige) muss vor der Abreise noch geklärt werden.', 'Einiges'],
    ['Sie hat _______________ (jed-) Gast persönlich an der Tür begrüßt.', 'jeden'],
    ['Mit _______________ (etwas) Geduld schafft man auch das C1-Niveau.', 'etwas'],
    ['Das Paket gehört _______________ (jemand, Dat.) aus dem Erdgeschoss.', 'jemandem'],
    ['In der Prüfung darf _______________ (man) kein Handy verwenden.', 'man'],
    ['_______________ (Beide / Beides) Vorschläge klingen sehr überzeugend.', 'Beide'],
    ['Kaffee oder Tee? – Danke, ich trinke gern _______________ (beide / beides).', 'beides'],
    ['Es ist _______________ (niemand) mehr im Gebäude, das Licht ist aus.', 'niemand'],
    ['Hast du gestern _______________ (jemand, Akk.) aus unserem Kurs gesehen?', 'jemanden'],
    ['_______________ (Sämtlich-) Unterlagen liegen vollständig vor.', 'Sämtliche'],
    ['Manchmal fehlt _______________ (man, Dat.) einfach die nötige Ruhe.', 'einem'],
    ['Ich brauche _______________ (irgendein-) Stift zum Unterschreiben.', 'irgendeinen'],
    ['Wir haben über _______________ (alles) offen und sachlich gesprochen.', 'alles'],
    ['_______________ (Niemand) weiß genau, wie das Wetter am Sonntag wird.', 'Niemand'],
    ['Er kennt _______________ (jed-) Straße in seiner Heimatstadt.', 'jede'],
    ['Auf der Feier kannte ich anfangs _______________ (niemand, Akk.).', 'niemanden'],
    ['Sie brachte _______________ (jed-) Mitarbeiter eine Kleinigkeit mit.', 'jedem'],
    ['Dort liegt _______________ (etwas) auf dem Boden – gehört das dir?', 'etwas'],
    ['Nach dem Sport fühlt _______________ (man) sich deutlich entspannter.', 'man'],
    ['Wir müssen noch _______________ (einig-) Punkte im Vertrag anpassen.', 'einige'],
    ['Es gab _______________ (keinerlei) Verzögerungen bei der Bearbeitung.', 'keinerlei'],
  ];
  return rows.map(([prompt, solution]) => ({ prompt, solution }));
}

function genNDeklination(): RawGeneratedTask[] {
  const nouns: Array<[string, string, string]> = [
    ['der Student', 'Studenten', 'Studenten'],
    ['der Kollege', 'Kollegen', 'Kollegen'],
    ['der Nachbar', 'Nachbarn', 'Nachbarn'],
    ['der Patient', 'Patienten', 'Patienten'],
    ['der Kunde', 'Kunden', 'Kunden'],
    ['der Mensch', 'Menschen', 'Menschen'],
    ['der Polizist', 'Polizisten', 'Polizisten'],
    ['der Journalist', 'Journalisten', 'Journalisten'],
    ['der Architekt', 'Architekten', 'Architekten'],
    ['der Praktikant', 'Praktikanten', 'Praktikanten'],
    ['der Präsident', 'Präsidenten', 'Präsidenten'],
    ['der Experte', 'Experten', 'Experten'],
    ['der Zeuge', 'Zeugen', 'Zeugen'],
    ['der Biologe', 'Biologen', 'Biologen'],
    ['der Assistent', 'Assistenten', 'Assistenten'],
    ['der Lieferant', 'Lieferanten', 'Lieferanten'],
    ['der Dozent', 'Dozenten', 'Dozenten'],
    ['der Tourist', 'Touristen', 'Touristen'],
    ['der Fotograf', 'Fotografen', 'Fotografen'],
    ['der Dirigent', 'Dirigenten', 'Dirigenten'],
    ['der Jurist', 'Juristen', 'Juristen'],
    ['der Spezialist', 'Spezialisten', 'Spezialisten'],
    ['der Kandidat', 'Kandidaten', 'Kandidaten'],
    ['der Diplomat', 'Diplomaten', 'Diplomaten'],
    ['der Pädagoge', 'Pädagogen', 'Pädagogen'],
    ['der Kommilitone', 'Kommilitonen', 'Kommilitonen'],
    ['der Passant', 'Passanten', 'Passanten'],
  ];
  const specials: Array<[string, string]> = [
    ['Wir begrüßen _______________ (der Herr) Doktor Klein sehr herzlich.', 'Herrn'],
    ['Ich habe den _______________ (der Name) des Dozenten leider vergessen.', 'Namen'],
    ['Wegen des _______________ (der Name, Genitiv) kam es zu einer Verwechslung.', 'Namens'],
    ['Ich folge deinem interessanten _______________ (der Gedanke).', 'Gedanken'],
    ['Die Tiefe dieses _______________ (der Gedanke, Genitiv) beeindruckte alle.', 'Gedankens'],
    ['Bitte schreiben Sie jeden einzelnen _______________ (der Buchstabe) deutlich!', 'Buchstaben'],
    ['Aus ganzem _______________ (das Herz, Dativ) wünsche ich dir viel Erfolg.', 'Herzen'],
    ['Du kannst dein Ticket direkt am _______________ (der Automat) lösen.', 'Automaten'],
    ['Im Zoo beobachteten die Kinder einen riesigen _______________ (der Elefant).', 'Elefanten'],
    ['Das ist das Büro unseres _______________ (der Herr) Direktors.', 'Herrn'],
    ['Im Park fütterte das Kind einen kleinen _______________ (der Hase).', 'Hasen'],
    ['Der Roman handelt von einem mutigen _______________ (der Held).', 'Helden'],
  ];
  const frames: Array<(sg: string) => string> = [
    (sg) => `Ich spreche morgen ausführlich mit dem _______________ (${sg}).`,
    (sg) => `Kennst du den freundlichen _______________ (${sg}) aus dem Seminar?`,
    (sg) => `Die Entscheidung des _______________ (${sg}) wurde sehr geschätzt.`,
    (sg) => `Wir danken dem erfahrenen _______________ (${sg}) für seinen Einsatz.`,
    (sg) => `Sie haben einen anerkannten _______________ (${sg}) zum Vortrag eingeladen.`,
  ];
  const tasks: RawGeneratedTask[] = specials.map(([prompt, solution]) => ({ prompt, solution }));
  for (let i = 0; i < nouns.length; i++) {
    const [sg, ob] = nouns[i];
    tasks.push({ prompt: frames[i % frames.length](sg), solution: ob });
    if (i < 16) {
      tasks.push({ prompt: frames[(i + 2) % frames.length](sg), solution: ob });
    }
  }
  return tasks;
}

function genGenitiv(): RawGeneratedTask[] {
  const nouns: Array<NounEntry & { label: string }> = [
    { word: 'Wagen', gender: 'm', genWord: 'Wagens', label: 'der Wagen' },
    { word: 'Kurs', gender: 'm', genWord: 'Kurses', label: 'der Kurs' },
    { word: 'Haus', gender: 'n', genWord: 'Hauses', label: 'das Haus' },
    { word: 'Prüfung', gender: 'f', genWord: 'Prüfung', label: 'die Prüfung' },
    { word: 'Studenten', gender: 'p', genWord: 'Studenten', label: 'die Studenten' },
    { word: 'Monat', gender: 'm', genWord: 'Monats', label: 'der Monat' },
    { word: 'Wetter', gender: 'n', genWord: 'Wetters', label: 'das Wetter' },
    { word: 'Regen', gender: 'm', genWord: 'Regens', label: 'der Regen' },
    { word: 'Pause', gender: 'f', genWord: 'Pause', label: 'die Pause' },
    { word: 'Studium', gender: 'n', genWord: 'Studiums', label: 'das Studium' },
    { word: 'Gebäude', gender: 'n', genWord: 'Gebäudes', label: 'das Gebäude' },
    { word: 'Lehrbuch', gender: 'n', genWord: 'Lehrbuchs', label: 'das Lehrbuch' },
    { word: 'Flug', gender: 'm', genWord: 'Flugs', label: 'der Flug' },
    { word: 'Leiterin', gender: 'f', genWord: 'Leiterin', label: 'die Leiterin' },
    { word: 'Jahr', gender: 'n', genWord: 'Jahres', label: 'das Jahr' },
    { word: 'Brief', gender: 'm', genWord: 'Briefes', label: 'der Brief' },
    { word: 'Teilnehmer', gender: 'p', genWord: 'Teilnehmer', label: 'die Teilnehmer' },
    { word: 'Umwelt', gender: 'f', genWord: 'Umwelt', label: 'die Umwelt' },
    { word: 'Museum', gender: 'n', genWord: 'Museums', label: 'das Museum' },
    { word: 'Problem', gender: 'n', genWord: 'Problems', label: 'das Problem' },
    { word: 'Wort', gender: 'n', genWord: 'Wortes', label: 'das Wort' },
    { word: 'Roman', gender: 'm', genWord: 'Romans', label: 'der Roman' },
    { word: 'Bewerber', gender: 'p', genWord: 'Bewerber', label: 'die Bewerber' },
    { word: 'Straße', gender: 'f', genWord: 'Straße', label: 'die Straße' },
    { word: 'Reparatur', gender: 'f', genWord: 'Reparatur', label: 'die Reparatur' },
    { word: 'Projekt', gender: 'n', genWord: 'Projekts', label: 'das Projekt' },
    { word: 'Grammatik', gender: 'f', genWord: 'Grammatik', label: 'die Grammatik' },
    { word: 'Arzt', gender: 'm', genWord: 'Arztes', label: 'der Arzt' },
    { word: 'Berg', gender: 'm', genWord: 'Berges', label: 'der Berg' },
    { word: 'Verein', gender: 'm', genWord: 'Vereins', label: 'der Verein' },
    { word: 'Ausbildung', gender: 'f', genWord: 'Ausbildung', label: 'die Ausbildung' },
    { word: 'Klimawandel', gender: 'm', genWord: 'Klimawandels', label: 'der Klimawandel' },
    { word: 'Gericht', gender: 'n', genWord: 'Gerichts', label: 'das Gericht' },
    { word: 'Vertrag', gender: 'm', genWord: 'Vertrags', label: 'der Vertrag' },
    { word: 'Klinik', gender: 'f', genWord: 'Klinik', label: 'die Klinik' },
    { word: 'Unternehmen', gender: 'n', genWord: 'Unternehmens', label: 'das Unternehmen' },
    { word: 'Kunden', gender: 'p', genWord: 'Kunden', label: 'die Kunden' },
    { word: 'Seminars', gender: 'n', genWord: 'Seminars', label: 'das Seminar' },
    { word: 'Stadt', gender: 'f', genWord: 'Stadt', label: 'die Stadt' },
    { word: 'Zug', gender: 'm', genWord: 'Zuges', label: 'der Zug' },
    { word: 'Abteilung', gender: 'f', genWord: 'Abteilung', label: 'die Abteilung' },
    { word: 'Schule', gender: 'f', genWord: 'Schule', label: 'die Schule' },
    { word: 'Konzert', gender: 'n', genWord: 'Konzerts', label: 'das Konzert' },
    { word: 'Mitarbeiter', gender: 'p', genWord: 'Mitarbeiter', label: 'die Mitarbeiter' },
    { word: 'Büro', gender: 'n', genWord: 'Büros', label: 'das Büro' },
    { word: 'Reise', gender: 'f', genWord: 'Reise', label: 'die Reise' },
    { word: 'Gast', gender: 'm', genWord: 'Gastes', label: 'der Gast' },
    { word: 'Text', gender: 'm', genWord: 'Textes', label: 'der Text' },
    { word: 'Wohnung', gender: 'f', genWord: 'Wohnung', label: 'die Wohnung' },
    { word: 'Verfahren', gender: 'n', genWord: 'Verfahrens', label: 'das Verfahren' },
  ];
  const starters = [
    'Das Ergebnis',
    'Die Qualität',
    'Am Ende',
    'Die Bedeutung',
    'Der Beginn',
    'Die Kosten',
    'Im Laufe',
    'Das Ziel',
    'Die Organisation',
    'Die Details',
  ];
  return nouns.map((n, i) => ({
    prompt: `${starters[i % starters.length]} _______________ (${n.label}) überzeugt alle Beteiligten.`,
    solution: `${DEF_ART.gen[n.gender]} ${n.genWord}`,
  }));
}

function genKomparativSuperlativ(): RawGeneratedTask[] {
  const rows: Array<[string, string]> = [
    ['Der Zug ist oft _______________ (schnell) als das Auto.', 'schneller'],
    ['Im Sommer sind die Tage _______________ (lang) als im Winter.', 'länger'],
    ['Mein Bruder ist zwei Jahre _______________ (alt) als ich.', 'älter'],
    ['Dieser Kurs gefällt mir _______________ (gut) als der alte.', 'besser'],
    ['Ich trinke _______________ (gern) grünen Tee als Kaffee.', 'lieber'],
    ['Im Urlaub haben wir _______________ (viel) Zeit als im Alltag.', 'mehr'],
    ['Die Mieten in München sind _______________ (hoch) als in Leipzig.', 'höher'],
    ['Die neue Wohnung liegt _______________ (nah) am Bahnhof als die alte.', 'näher'],
    ['Das Hotel ist leider _______________ (teuer) als wir dachten.', 'teurer'],
    ['Im Flur ist es _______________ (dunkel) als im Wohnzimmer.', 'dunkler'],
    ['Nadia spricht heute viel _______________ (sicher) als letztes Jahr.', 'sicherer'],
    ['Im Januar ist es meistens _______________ (kalt) als im November.', 'kälter'],
    ['Die Schrift auf Blatt 1 ist _______________ (groß) als im Anhang.', 'größer'],
    ['Meine Schwester ist genauso groß _______________ (als / wie) meine Mutter.', 'wie'],
    ['Der ICE fährt deutlich schneller _______________ (als / wie) der Bus.', 'als'],
    ['Im Intensivkurs lernen wir _______________ (intensiv) als allein.', 'intensiver'],
    ['Am _______________ (gut) lerne ich neue Wörter am Morgen.', 'besten'],
    ['Am _______________ (gern) verbringe ich den Urlaub am Meer.', 'liebsten'],
    ['Am _______________ (viel) freue ich mich auf den Besuch meiner Familie.', 'meisten'],
    ['Die Zugspitze ist der _______________ (hoch) Berg in Deutschland.', 'höchste'],
    ['Das war der _______________ (schön) Tag unserer Reise.', 'schönste'],
    ['Im Dezember sind die Nächte am _______________ (lang).', 'längsten'],
    ['Sie ist die _______________ (jung) Teilnehmerin im gesamten Kurs.', 'jüngste'],
    ['Er wohnt im _______________ (nah) Haus neben der Schule.', 'nächsten'],
    ['Das ist das _______________ (interessant) Buch, das ich je las.', 'interessanteste'],
    ['Der Februar ist der _______________ (kurz) Monat des Jahres.', 'kürzeste'],
    ['Am _______________ (schnell) erreichst du das Zentrum mit der U-Bahn.', 'schnellsten'],
    ['Die Gesundheit ist das _______________ (wichtig) im Leben.', 'Wichtigste'],
    ['Im Juli ist es in Süddeutschland oft am _______________ (warm).', 'wärmsten'],
    ['Diese Prüfung war _______________ (leicht) als der erste Test.', 'leichter'],
    ['Mein Koffer ist heute viel _______________ (schwer) als gestern.', 'schwerer'],
    ['Die zweite Aufgabe ist _______________ (schwierig) als erwartet.', 'schwieriger'],
    ['Er läuft so schnell _______________ (als / wie) ein Leistungssportler.', 'wie'],
    ['Das Café ist _______________ (beliebt) als alle anderen im Viertel.', 'beliebter'],
    ['Am _______________ (früh) steht immer mein Vater auf.', 'frühesten'],
    ['Das ist der _______________ (stark) Kaffee auf der Karte.', 'stärkste'],
    ['Die Straßenbahn ist _______________ (günstig) als ein Taxi.', 'günstiger'],
    ['Heute fühle ich mich deutlich _______________ (gesund) als vorgestern.', 'gesünder'],
    ['In der Bibliothek ist es _______________ (ruhig) als im Café.', 'ruhiger'],
    ['Sie hat die _______________ (groß) Berufserfahrung im Team.', 'größte'],
    ['Der Weg durch den Park ist _______________ (kurz) als über die Straße.', 'kürzer'],
    ['Am _______________ (spät) fährt der letzte Bus um 23:30 Uhr.', 'spätesten'],
    ['Dieser Mantel ist _______________ (warm) als meine alte Jacke.', 'wärmer'],
    ['Deine Handschrift ist viel _______________ (deutlich) als meine.', 'deutlicher'],
    ['Das ist das _______________ (modern) Krankenhaus der Region.', 'modernste'],
    ['Er hat jetzt _______________ (wenig) Stress als in der alten Firma.', 'weniger'],
    ['Am _______________ (wenig) gefällt mir das kalte Regenwetter.', 'wenigsten'],
    ['Die neue Lösung ist _______________ (klug) als der erste Entwurf.', 'klüger'],
    ['Der Apfelkuchen war der _______________ (süß) Nachtisch.', 'süßeste'],
    ['Im Frühling wird die Luft jede Woche _______________ (mild).', 'milder'],
  ];
  return rows.map(([prompt, solution]) => ({ prompt, solution }));
}

function buildAdjDeclensionPool(mode: 'bestimmt' | 'unbestimmt' | 'nullartikel'): RawGeneratedTask[] {
  const mNouns = [
    ['Lehrer', 'neu'],
    ['Mantel', 'warm'],
    ['Kaffee', 'frisch'],
    ['Kollege', 'nett'],
    ['Zug', 'schnell'],
    ['Brief', 'lang'],
    ['Raum', 'hell'],
    ['Tipp', 'gut'],
    ['Weg', 'kurz'],
    ['Vertrag', 'fest'],
    ['Tag', 'schön'],
    ['Wind', 'kalt'],
    ['Park', 'groß'],
    ['Artikel', 'aktuell'],
  ];
  const fNouns = [
    ['Ärztin', 'jung'],
    ['Wohnung', 'hell'],
    ['Zeitung', 'aktuell'],
    ['Straße', 'ruhig'],
    ['Frage', 'schwierig'],
    ['Stadt', 'modern'],
    ['Sprache', 'deutsch'],
    ['Suppe', 'heiß'],
    ['Reise', 'lang'],
    ['Woche', 'kommend'],
    ['Aufgabe', 'leicht'],
    ['Lösung', 'klug'],
    ['Jacke', 'blau'],
    ['Firma', 'bekannt'],
  ];
  const nNouns = [
    ['Buch', 'spannend'],
    ['Wörterbuch', 'deutsch'],
    ['Haus', 'alt'],
    ['Kind', 'klein'],
    ['Brot', 'frisch'],
    ['Café', 'gemütlich'],
    ['Ticket', 'günstig'],
    ['Wetter', 'schön'],
    ['Zimmer', 'groß'],
    ['Projekt', 'wichtig'],
    ['Hemd', 'weiß'],
    ['Fahrrad', 'modern'],
    ['Ergebnis', 'gut'],
    ['Büro', 'neu'],
  ];
  const pNouns = [
    ['Teilnehmer', 'fleißig'],
    ['Regeln', 'wichtig'],
    ['Äpfel', 'rot'],
    ['Übungen', 'neu'],
    ['Bücher', 'interessant'],
    ['Städte', 'deutsch'],
    ['Fragen', 'offen'],
    ['Schuhe', 'bequem'],
    ['Ideen', 'kreativ'],
    ['Gäste', 'freundlich'],
  ];

  const tasks: RawGeneratedTask[] = [];
  if (mode === 'bestimmt') {
    for (const [noun, adj] of mNouns) {
      tasks.push({ prompt: `Der _______________ (${adj}) ${noun} gefällt mir sehr.`, solution: `${adj}${ADJ_WEAK.nom.m}` });
      tasks.push({ prompt: `Ich schätze den _______________ (${adj}) ${noun}.`, solution: `${adj}${ADJ_WEAK.akk.m}` });
    }
    for (const [noun, adj] of fNouns) {
      tasks.push({ prompt: `Die _______________ (${adj}) ${noun} überzeugt alle.`, solution: `${adj}${ADJ_WEAK.nom.f}` });
      tasks.push({ prompt: `Wir sprechen über die _______________ (${adj}) ${noun} in der _______________ (${adj}) Stadt → Dativ: mit der _______________ (${adj}) ${noun}.`, solution: `${adj}${ADJ_WEAK.dat.f}` });
    }
    for (const [noun, adj] of nNouns) {
      tasks.push({ prompt: `Das _______________ (${adj}) ${noun} liegt bereit.`, solution: `${adj}${ADJ_WEAK.nom.n}` });
      tasks.push({ prompt: `Mit dem _______________ (${adj}) ${noun} sind wir sehr zufrieden.`, solution: `${adj}${ADJ_WEAK.dat.n}` });
    }
    for (const [noun, adj] of pNouns) {
      tasks.push({ prompt: `Die _______________ (${adj}) ${noun} sind heute im Fokus.`, solution: `${adj}${ADJ_WEAK.nom.p}` });
    }
  } else if (mode === 'unbestimmt') {
    for (const [noun, adj] of mNouns) {
      tasks.push({ prompt: `Dort ist ein _______________ (${adj}) ${noun}.`, solution: `${adj}${ADJ_MIXED.nom.m}` });
      tasks.push({ prompt: `Ich suche einen _______________ (${adj}) ${noun}.`, solution: `${adj}${ADJ_MIXED.akk.m}` });
      tasks.push({ prompt: `Wir arbeiten mit einem _______________ (${adj}) ${noun}.`, solution: `${adj}${ADJ_MIXED.dat.m}` });
    }
    for (const [noun, adj] of fNouns) {
      tasks.push({ prompt: `Das ist eine _______________ (${adj}) ${noun}.`, solution: `${adj}${ADJ_MIXED.nom.f}` });
      tasks.push({ prompt: `In einer _______________ (${adj}) ${noun} fühlt man sich wohl.`, solution: `${adj}${ADJ_MIXED.dat.f}` });
    }
    for (const [noun, adj] of nNouns) {
      tasks.push({ prompt: `Hier liegt ein _______________ (${adj}) ${noun}.`, solution: `${adj}${ADJ_MIXED.nom.n}` });
      tasks.push({ prompt: `In einem _______________ (${adj}) ${noun} lernt man gern.`, solution: `${adj}${ADJ_MIXED.dat.n}` });
    }
  } else {
    const nullItems: Array<[string, string, Case, Gender]> = [
      ['Kaffee', 'frisch', 'nom', 'm'],
      ['Kaffee', 'stark', 'akk', 'm'],
      ['Tee', 'grün', 'akk', 'm'],
      ['Wein', 'deutsch', 'nom', 'm'],
      ['Wind', 'kalt', 'nom', 'm'],
      ['Rat', 'gut', 'nom', 'm'],
      ['Akzent', 'stark', 'dat', 'm'],
      ['Erfolg', 'groß', 'akk', 'm'],
      ['Grund', 'gut', 'dat', 'm'],
      ['Dank', 'herzlich', 'dat', 'm'],
      ['Respekt', 'groß', 'dat', 'm'],
      ['Fisch', 'frisch', 'akk', 'm'],
      ['Reis', 'warm', 'akk', 'm'],
      ['Regen', 'stark', 'dat', 'm'],
      ['Luft', 'frisch', 'nom', 'f'],
      ['Suppe', 'heiß', 'akk', 'f'],
      ['Freude', 'groß', 'dat', 'f'],
      ['Erfahrung', 'persönlich', 'dat', 'f'],
      ['Zeit', 'kurz', 'dat', 'f'],
      ['Wartezeit', 'kurz', 'dat', 'f'],
      ['Stimme', 'klar', 'dat', 'f'],
      ['Vorbereitung', 'gut', 'dat', 'f'],
      ['Arbeit', 'schwer', 'dat', 'f'],
      ['Freundschaft', 'echt', 'nom', 'f'],
      ['Besserung', 'gut', 'akk', 'f'],
      ['Nachfrage', 'hoch', 'gen', 'f'],
      ['Wasser', 'kalt', 'nom', 'n'],
      ['Brot', 'warm', 'akk', 'n'],
      ['Wetter', 'schön', 'dat', 'n'],
      ['Gemüse', 'frisch', 'akk', 'n'],
      ['Interesse', 'groß', 'akk', 'n'],
      ['Gewissen', 'gut', 'dat', 'n'],
      ['Training', 'intensiv', 'dat', 'n'],
      ['Überlegen', 'lang', 'dat', 'n'],
      ['Üben', 'regelmäßig', 'nom', 'n'],
      ['Feedback', 'positiv', 'akk', 'n'],
      ['Obst', 'reif', 'akk', 'n'],
      ['Salz', 'fein', 'nom', 'n'],
      ['Äpfel', 'reif', 'akk', 'p'],
      ['Teilnehmer', 'motiviert', 'nom', 'p'],
      ['Methoden', 'modern', 'dat', 'p'],
      ['Grüßen', 'freundlich', 'dat', 'p'],
      ['Schuhe', 'neu', 'akk', 'p'],
      ['Möbel', 'alt', 'nom', 'p'],
      ['Angaben', 'genau', 'akk', 'p'],
      ['Erfahrungen', 'wertvoll', 'akk', 'p'],
      ['Neuigkeiten', 'wichtig', 'akk', 'p'],
      ['Städten', 'deutsch', 'dat', 'p'],
      ['Umständen', 'normal', 'dat', 'p'],
      ['Fachkräfte', 'jung', 'nom', 'p'],
      ['Ideen', 'kreativ', 'akk', 'p'],
      ['Bücher', 'alt', 'akk', 'p'],
    ];
    for (const [noun, adj, c, g] of nullItems) {
      const end = ADJ_STRONG[c][g];
      const stem = adj === 'hoch' && end ? 'hoh' : adj;
      const sol = c === 'nom' ? cap(`${stem}${end}`) : `${stem}${end}`;
      const prompt =
        c === 'nom'
          ? `_______________ (${adj}) ${noun} spielt im Alltag eine wichtige Rolle.`
          : c === 'akk'
            ? `Wir schätzen _______________ (${adj}) ${noun} wirklich sehr.`
            : c === 'dat'
              ? `Mit _______________ (${adj}) ${noun} gelingt das Projekt noch besser.`
              : `Wegen _______________ (${adj}) ${noun} gibt es einen Zusatztermin.`;
      tasks.push({ prompt, solution: sol });
    }
  }
  return tasks;
}

function genAdjektivBestimmt(): RawGeneratedTask[] {
  return buildAdjDeclensionPool('bestimmt').map((t) => ({
    prompt: t.prompt.includes('→ Dativ:') ? t.prompt.split('→ Dativ: ')[1] : t.prompt,
    solution: t.solution,
  }));
}

function genAdjektivUnbestimmt(): RawGeneratedTask[] {
  return buildAdjDeclensionPool('unbestimmt');
}

function genAdjektivNullartikel(): RawGeneratedTask[] {
  return buildAdjDeclensionPool('nullartikel');
}

function genAdjektivAlle(): RawGeneratedTask[] {
  const b = genAdjektivBestimmt();
  const u = genAdjektivUnbestimmt();
  const n = genAdjektivNullartikel();
  const out: RawGeneratedTask[] = [];
  for (let i = 0; i < 20; i++) {
    out.push(b[i], u[i], n[i]);
  }
  return out;
}

function genPartizipAdjektiv(): RawGeneratedTask[] {
  const p1: Array<[string, string, string]> = [
    ['Das _______________ (lachen, Partizip I) Kind läuft über die Wiese.', 'lachende', ''],
    ['Der _______________ (warten, Partizip I) Fahrgast blickt auf die Anzeige.', 'wartende', ''],
    ['Die _______________ (steigen, Partizip I) Mieten belasten viele Familien.', 'steigenden', ''],
    ['Ein _______________ (bellen, Partizip I) Hund läuft durch den Park.', 'bellender', ''],
    ['Wir genießen die _______________ (scheinen, Partizip I) Frühlingssonne.', 'scheinende', ''],
    ['In der _______________ (kommen, Partizip I) Woche schreiben wir den Test.', 'kommenden', ''],
    ['Das _______________ (kochen, Partizip I) Wasser dampft im Topf.', 'kochende', ''],
    ['Mit _______________ (wachsen, Partizip I) Interesse folgt sie dem Kurs.', 'wachsendem', ''],
    ['Der _______________ (fahren, Partizip I) Zug darf nicht mehr betreten werden.', 'fahrende', ''],
    ['Eine _______________ (überzeugen, Partizip I) Antwort hilft allen.', 'überzeugende', ''],
    ['Die _______________ (arbeiten, Partizip I) Bevölkerung braucht gute Züge.', 'arbeitende', ''],
    ['Ein _______________ (fehlen, Partizip I) Dokument verzögert den Antrag.', 'fehlendes', ''],
    ['Die _______________ (laufen, Partizip I) Gespräche verlaufen positiv.', 'laufenden', ''],
    ['Wir hören den _______________ (singen, Partizip I) Vögeln im Garten zu.', 'singenden', ''],
    ['Ein _______________ (glänzen, Partizip I) Ergebnis krönt die Mühe.', 'glänzendes', ''],
    ['Der _______________ (schlafen, Partizip I) Gast verpasste fast den Ausstieg.', 'schlafende', ''],
    ['Die _______________ (sinken, Partizip I) Temperaturen kündigen den Winter an.', 'sinkenden', ''],
    ['Mit _______________ (lächeln, Partizip I) Gesicht begrüßte sie alle.', 'lächelndem', ''],
    ['Das _______________ (klingeln, Partizip I) Telefon unterbrach die Stunde.', 'klingelnde', ''],
    ['Die _______________ (bestehen, Partizip I) Verträge bleiben gültig.', 'bestehenden', ''],
    ['Ein _______________ (entscheiden, Partizip I) Vorteil ist die Lage.', 'entscheidender', ''],
    ['Die _______________ (drängen, Partizip I) Fragen klären wir zuerst.', 'drängenden', ''],
    ['Der _______________ (weinen, Partizip I) Junge wurde sofort getröstet.', 'weinende', ''],
    ['Eine _______________ (bleiben, Partizip I) Erinnerung an den Deutschkurs.', 'bleibende', ''],
    ['Im _______________ (folgen, Partizip I) Kapitel üben wir das Passiv.', 'folgenden', ''],
  ];
  const p2: Array<[string, string, string]> = [
    ['Der _______________ (schreiben, Partizip II) Brief liegt auf dem Tisch.', 'geschriebene', ''],
    ['Das _______________ (reparieren, Partizip II) Fahrrad fährt wieder perfekt.', 'reparierte', ''],
    ['Die _______________ (bestehen, Partizip II) Prüfung ist ein Meilenstein.', 'bestandene', ''],
    ['Ein _______________ (kochen, Partizip II) Ei gehört zum Frühstück.', 'gekochtes', ''],
    ['Wir besichtigen das _______________ (renovieren, Partizip II) Gebäude.', 'renovierte', ''],
    ['Die _______________ (einladen, Partizip II) Gäste kamen pünktlich an.', 'eingeladenen', ''],
    ['Ein _______________ (verlieren, Partizip II) Schlüssel lag im Fundbüro.', 'verlorener', ''],
    ['Das _______________ (öffnen, Partizip II) Fenster lässt frische Luft rein.', 'geöffnete', ''],
    ['Die _______________ (korrigieren, Partizip II) Blätter werden ausgeteilt.', 'korrigierten', ''],
    ['Mit _______________ (schließen, Partizip II) Augen hörte er der Musik zu.', 'geschlossenen', ''],
    ['Der _______________ (unterschreiben, Partizip II) Vertrag ist gültig.', 'unterschriebene', ''],
    ['Eine _______________ (gebrauchen, Partizip II) Kamera ist günstiger.', 'gebrauchte', ''],
    ['Die _______________ (veröffentlichen, Partizip II) Studie ist aktuell.', 'veröffentlichte', ''],
    ['Das _______________ (backen, Partizip II) Brot duftet herrlich.', 'gebackene', ''],
    ['Der _______________ (parken, Partizip II) Wagen blockiert die Einfahrt.', 'geparkte', ''],
    ['Alle _______________ (reservieren, Partizip II) Plätze sind markiert.', 'reservierten', ''],
    ['Die _______________ (übersetzen, Partizip II) Urkunden sind beglaubigt.', 'übersetzten', ''],
    ['Ein _______________ (vorbereiten, Partizip II) Bewerber wirkt sicher.', 'vorbereiteter', ''],
    ['Das _______________ (fallen, Partizip II) Laub bedeckt den Parkweg.', 'gefallene', ''],
    ['Die _______________ (finden, Partizip II) Tasche wurde zurückgegeben.', 'gefundene', ''],
    ['Der _______________ (ankommen, Partizip II) Zug hat fünf Minuten Verspätung.', 'angekommene', ''],
    ['Die _______________ (ausfüllen, Partizip II) Formulare liegen hier.', 'ausgefüllten', ''],
    ['Ein _______________ (zerbrechen, Partizip II) Glas muss aufgefegt werden.', 'zerbrochenes', ''],
    ['Das _______________ (empfehlen, Partizip II) Buch ist sehr beliebt.', 'empfohlene', ''],
    ['Die _______________ (erreichen, Partizip II) Punktzahl reicht locker.', 'erreichte', ''],
  ];
  return [...p1, ...p2].map(([prompt, solution]) => ({ prompt, solution }));
}

function genPartizipialattribute(): RawGeneratedTask[] {
  const rows: Array<[string, string]> = [
    ['Der Antrag, der gestern eingereicht wurde → Der _______________ Antrag.', 'gestern eingereichte'],
    ['Die Studie, die weltweit beachtet wird → Die _______________ Studie.', 'weltweit beachtete'],
    ['Die Zahl, die stetig steigt → Die _______________ Zahl.', 'stetig steigende'],
    ['Der Zug, der pünktlich ankommt → Der _______________ Zug.', 'pünktlich ankommende'],
    ['Das Gesetz, das vom Parlament beschlossen wurde → Das _______________ Gesetz.', 'vom Parlament beschlossene'],
    ['Die Patienten, die rund um die Uhr betreut werden → Die _______________ Patienten.', 'rund um die Uhr betreuten'],
    ['Der Mitarbeiter, der seit Jahren hier arbeitet → Der _______________ Mitarbeiter.', 'seit Jahren hier arbeitende'],
    ['Die E-Mail, die heute Morgen verschickt wurde → Die _______________ E-Mail.', 'heute Morgen verschickte'],
    ['Das Buch, das in zwanzig Sprachen übersetzt wurde → Das _______________ Buch.', 'in zwanzig Sprachen übersetzte'],
    ['Die Firma, die international agiert → Die _______________ Firma.', 'international agierende'],
    ['Der Bericht, der sorgfältig geprüft wurde → Der _______________ Bericht.', 'sorgfältig geprüfte'],
    ['Die Teilnehmer, die sich intensiv vorbereiten → Die _______________ Teilnehmer.', 'sich intensiv vorbereitenden'],
    ['Das Haus, das vor hundert Jahren erbaut wurde → Das _______________ Haus.', 'vor hundert Jahren erbaute'],
    ['Die Maßnahme, die sofort umgesetzt werden muss → Die _______________ Maßnahme.', 'sofort umzusetzende'],
    ['Der Text, der bis Freitag korrigiert werden muss → Der _______________ Text.', 'bis Freitag zu korrigierende'],
    ['Die Unterlagen, die persönlich abzugeben sind → Die _______________ Unterlagen.', 'persönlich abzugebenden'],
    ['Das Problem, das nicht leicht gelöst werden kann → Das _______________ Problem.', 'nicht leicht zu lösende'],
    ['Die Regeln, die unbedingt beachtet werden müssen → Die _______________ Regeln.', 'unbedingt zu beachtenden'],
    ['Der Vertrag, der von beiden Seiten unterzeichnet wurde → Der _______________ Vertrag.', 'von beiden Seiten unterzeichnete'],
    ['Die Gäste, die aus dem Ausland anreisen → Die _______________ Gäste.', 'aus dem Ausland anreisenden'],
    ['Das Projekt, das gemeinsam entwickelt wurde → Das _______________ Projekt.', 'gemeinsam entwickelte'],
    ['Die Kosten, die weiter ansteigen → Die _______________ Kosten.', 'weiter ansteigenden'],
    ['Der Brief, der per Einschreiben gesendet wurde → Der _______________ Brief.', 'per Einschreiben gesendete'],
    ['Die Aufgabe, die ohne Hilfsmittel zu lösen ist → Die _______________ Aufgabe.', 'ohne Hilfsmittel zu lösende'],
    ['Der Vorschlag, der von der Mehrheit abgelehnt wurde → Der _______________ Vorschlag.', 'von der Mehrheit abgelehnte'],
    ['Die Kinder, die im Hof fröhlich spielen → Die _______________ Kinder.', 'im Hof fröhlich spielenden'],
    ['Das Produkt, das umweltfreundlich hergestellt wird → Das _______________ Produkt.', 'umweltfreundlich hergestellte'],
    ['Die Frist, die streng einzuhalten ist → Die _______________ Frist.', 'streng einzuhaltende'],
    ['Der Kurs, der online angeboten wird → Der _______________ Kurs.', 'online angebotene'],
    ['Die Studenten, die im Hörsaal aufmerksam zuhören → Die _______________ Studenten.', 'im Hörsaal aufmerksam zuhörenden'],
    ['Das Verfahren, das bereits getestet wurde → Das _______________ Verfahren.', 'bereits getestete'],
    ['Die Daten, die streng vertraulich behandelt werden → Die _______________ Daten.', 'streng vertraulich behandelten'],
    ['Der Fahrer, der zu schnell über die Kreuzung fährt → Der _______________ Fahrer.', 'zu schnell über die Kreuzung fahrende'],
    ['Die Urkunde, die amtlich beglaubigt wurde → Die _______________ Urkunde.', 'amtlich beglaubigte'],
    ['Die Frage, die noch abschließend zu klären ist → Die _______________ Frage.', 'noch abschließend zu klärende'],
    ['Der Raum, der frisch renoviert wurde → Der _______________ Raum.', 'frisch renovierte'],
    ['Die Technologie, die sich rasant entwickelt → Die _______________ Technologie.', 'sich rasant entwickelnde'],
    ['Das Ergebnis, das mit Spannung erwartet wird → Das _______________ Ergebnis.', 'mit Spannung erwartete'],
    ['Die Bewerber, die alle Kriterien erfüllen → Die _______________ Bewerber.', 'alle Kriterien erfüllenden'],
    ['Der Fehler, der leicht vermieden werden kann → Der _______________ Fehler.', 'leicht zu vermeidende'],
    ['Die Ausstellung, die im Mai eröffnet wurde → Die _______________ Ausstellung.', 'im Mai eröffnete'],
    ['Das Schiff, das langsam in den Hafen einfährt → Das _______________ Schiff.', 'langsam in den Hafen einfahrende'],
    ['Die Lösung, die langfristig tragfähig erscheint → Die _______________ Lösung.', 'langfristig tragfähig erscheinende'],
    ['Der Termin, der kurzfristig abgesagt wurde → Der _______________ Termin.', 'kurzfristig abgesagte'],
    ['Die Gebühren, die jährlich zu entrichten sind → Die _______________ Gebühren.', 'jährlich zu entrichtenden'],
    ['Das Seminar, das von Prof. Khalid geleitet wird → Das _______________ Seminar.', 'von Prof. Khalid geleitete'],
    ['Die Bürger, die gegen den Lärm protestieren → Die _______________ Bürger.', 'gegen den Lärm protestierenden'],
    ['Der Artikel, der gestern erschienen ist → Der _______________ Artikel.', 'gestern erschienene'],
    ['Die Punkte, die im Protokoll festzuhalten sind → Die _______________ Punkte.', 'im Protokoll festzuhaltenden'],
    ['Das System, das rund um die Uhr stabil läuft → Das _______________ System.', 'rund um die Uhr stabil laufende'],
  ];
  return rows.map(([prompt, solution]) => ({ prompt, solution }));
}

export const NOUNS_ARTICLES_ADJECTIVES_GENERATORS: Record<string, TopicTaskGenerator> = {
  'artikel-bestimmt-unbestimmt': genArtikelBestimmtUnbestimmt,
  'negation-kein-nicht': genNegationKeinNicht,
  'genus-regeln': genGenusRegeln,
  pluralbildung: genPluralbildung,
  possessivartikel: genPossessivartikel,
  personalpronomen: genPersonalpronomen,
  demonstrativpronomen: genDemonstrativpronomen,
  indefinitpronomen: genIndefinitpronomen,
  'n-deklination': genNDeklination,
  genitiv: genGenitiv,
  'komparativ-superlativ': genKomparativSuperlativ,
  'adjektivdeklination-bestimmt': genAdjektivBestimmt,
  'adjektivdeklination-unbestimmt': genAdjektivUnbestimmt,
  'adjektivdeklination-nullartikel': genAdjektivNullartikel,
  'adjektivdeklination-alle': genAdjektivAlle,
  'partizip-1-2-adjektiv': genPartizipAdjektiv,
  partizipialattribute: genPartizipialattribute,
};
