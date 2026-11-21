import type { CategoryMeta, SiteNotification } from '../types/exam';

export const CATEGORY_META: CategoryMeta[] = [
  {
    id: 'lesen-1',
    title: 'Lesen Teil 1',
    shortTitle: 'Lesen 1',
    subtitle: 'Globalverstehen · 5 Kurztexte den passenden Überschriften (A–J) zuordnen',
    durationMinutes: 15,
  },
  {
    id: 'lesen-2',
    title: 'Lesen Teil 2',
    shortTitle: 'Lesen 2',
    subtitle: 'Detailverstehen · Sachtext lesen und 5 Multiple-Choice-Aufgaben lösen',
    durationMinutes: 20,
  },
  {
    id: 'lesen-3',
    title: 'Lesen Teil 3',
    shortTitle: 'Lesen 3',
    subtitle: 'Selektives Verstehen · 10 Situationen passenden Anzeigen (A–L oder X) zuordnen',
    durationMinutes: 20,
  },
  {
    id: 'sprachbausteine-1',
    title: 'Sprachbausteine Teil 1',
    shortTitle: 'Sprachbausteine 1',
    subtitle: 'Grammatik im Kontext · 10 Lücken in einem Brief oder einer E-Mail ergänzen',
    durationMinutes: 10,
  },
  {
    id: 'sprachbausteine-2',
    title: 'Sprachbausteine Teil 2',
    shortTitle: 'Sprachbausteine 2',
    subtitle: 'Wortschatz & Kohärenz · 10 Lücken aus einer Wortbank mit 15 Ausdrücken füllen',
    durationMinutes: 10,
  },
  {
    id: 'hoeren',
    title: 'Hören',
    shortTitle: 'Hören',
    subtitle: 'Global-, Detail- und selektives Hören · Mit Audio-Wiedergabe & Transkript',
    durationMinutes: 20,
  },
  {
    id: 'schreiben',
    title: 'Schreiben',
    shortTitle: 'Schreiben',
    subtitle: 'Beschwerdebrief, formelle E-Mail oder Stellungnahme mit Strukturprüfung',
    durationMinutes: 30,
  },
  {
    id: 'sprechen',
    title: 'Sprechen',
    shortTitle: 'Sprechen',
    subtitle: 'Präsentation, Diskussion und gemeinsames Planen mit Redemitteln',
    durationMinutes: 15,
  },
  {
    id: 'modelltest',
    title: 'Modelltest',
    shortTitle: 'Modelltest',
    subtitle: 'Komplette Prüfungssimulation nach telc-Art mit Zeitlimit & Gesamtzugang zu allen Teilen',
    durationMinutes: 120,
  },
  {
    id: 'grammatik',
    title: 'Grammatik',
    shortTitle: 'Grammatik',
    subtitle: 'Gezielte Grammatiktests mit Regeln, Beispielen & sofortiger Auswertung',
    durationMinutes: 15,
  },
  {
    id: 'tipps',
    title: 'Unsere Tipps',
    shortTitle: 'Unsere Tipps',
    subtitle: 'Prüfungsablauf, Punkteschlüssel, Strategien & Checkliste für den Prüfungstag',
    durationMinutes: 10,
  },
];

export const INITIAL_NOTIFICATIONS: SiteNotification[] = [
  {
    id: 'notif-modelltests-launch',
    title: 'Neu: Komplette TELC-Modelltests, Grammatik & Tipps (A1–C1)',
    body: 'Ab sofort stehen vollständige Prüfungen nach telc-Art (Modelltests), interaktive Grammatiktests und offizielle Prüfungsstrategien für alle Niveaus (A1, A2, B1, B2 und C1) bereit.',
    date: 'Heute',
    level: 'B2',
    read: false,
  },
  {
    id: 'notif-a1-a2-launch',
    title: 'Neu: Niveaus A1 & A2 sowie Extraübungen (A1–C1)',
    body: 'Umfangreiche Prüfungstrainings für TELC A1 und A2 sowie gezielte Extraübungen in allen Niveaus (A1, A2, B1, B2 und C1) freigeschaltet.',
    date: 'Vor 1 Tag',
    level: 'A1',
    read: false,
  },
  {
    id: 'notif-b2-schreiben',
    title: 'Strukturprüfung für Briefe & E-Mails',
    body: 'Im Bereich Schreiben prüft der Text-Check automatisch Mindestwortzahl, Datum, Betreff, Anrede, Leitpunkte und Schlussformel.',
    date: 'Vor 2 Tagen',
    level: 'B2',
    read: true,
  },
];
