import type { TelcBulletin } from '../types/telcBulletins';

/**
 * Curated default bulletins for „telc-Meldungen (Nichts verpassen)“ anchored at the top of /newsroom.
 * All defaults are released ('bestaetigt' or 'hinweis') and seamlessly merged with Prof. Khalid's
 * Firestore entries (/telc_bulletins). Drafts ('entwurf') remain strictly hidden until released.
 */
export const DEFAULT_TELC_BULLETINS: TelcBulletin[] = [
  {
    id: 'telc-termine-anmeldefristen-2026',
    titleDe: 'Anmeldefristen & Nachmeldegebühren: 4–6 Wochen Vorlauf einplanen',
    standLabel: '12/2026',
    category: 'termine-fristen',
    levelTag: 'A1–C2',
    status: 'bestaetigt',
    sourceUrl: 'https://www.telc.net/sprachpruefungen/deutsch/',
    sourceLabel: 'telc.net',
    summaryDe:
      'Lizenzierte telc-Prüfungszentren schließen die reguläre Anmeldung häufig 30 bis 42 Tage vor dem Prüfungstermin. Wer erst kurz vorher bucht, zahlt oft eine Nachmeldegebühr oder muss auf den nächsten Monatstermin ausweichen.',
    summaryAr:
      'المراكز المعتمدة لـ telc كتسد التسجيل العادي غالباً 4 حتى 6 أسابيع قبل نهار الامتحان. إلا تسجلتي متأخر، كيكون يا إما أداء إضافي أو خاصك تسنى الدورة الجاية.',
    marokkoNote:
      'Marokko-Check: In Casablanca, Rabat, Fès, Tanger und Marrakesch sind B1/B2-Plätze oft schon 6 Wochen vor Termin ausgebucht – frühzeitig direkt beim lizenzierten Zentrum anfragen.',
    sortDate: '2026-12-27',
    isDefaultSeed: true,
  },
  {
    id: 'telc-digital-aussenstellen-sonderlisten-2026',
    titleDe: 'Digitale telc-Prüfungen & Außenstellen: Nicht jedes Land oder jede Stadt ist dabei',
    standLabel: '12/2026',
    category: 'digital-aussenstellen',
    levelTag: 'B1 / B2',
    status: 'hinweis',
    sourceUrl: 'https://www.telc.net/pruefungsteilnehmende/pruefungszentrum-finden/',
    sourceLabel: 'telc.net · Zentren-Suche',
    summaryDe:
      'telc bietet ausgewählte Prüfungen auch im digitalen Format oder über genehmigte Außenstellen an. Wichtig: Sonderlisten gelten nicht automatisch für alle Länder oder Städte – verbindlich ist immer die aktuelle Prüfungszentren-Suche auf telc.net.',
    summaryAr:
      'كاينين امتحانات telc رقمية أو فمراكز فرعية، ولكن اللوائح الخاصة ما كتشملش جميع الدول والمدن تلقائياً. ديما تأكد من المركز ديالك مباشرة فالبحث الرسمي على telc.net.',
    marokkoNote:
      'Vor der Zahlung unbedingt prüfen, ob das Prüfungszentrum in Marokko offiziell auf telc.net gelistet ist und ob die Prüfung papierbasiert oder digital stattfindet.',
    sortDate: '2026-12-26',
    isDefaultSeed: true,
  },
  {
    id: 'telc-b1-b2-pflege-teilpruefung-2026',
    titleDe: 'telc Deutsch B1, B2 & B2 Pflege: Schriftliche und mündliche Teilprüfung getrennt anrechenbar',
    standLabel: '12/2026',
    category: 'b1-b2-pflege',
    levelTag: 'B2 Pflege',
    status: 'bestaetigt',
    sourceUrl: 'https://www.telc.net/sprachpruefungen/deutsch/telc-deutsch-b1-b2-pflege/',
    sourceLabel: 'telc.net · B1·B2 Pflege',
    summaryDe:
      'Bei telc Deutsch B1, B2 und B1·B2 Pflege gelten der schriftliche und der mündliche Teil als eigenständige Blöcke. Wird nur ein Teil bestanden, kann der andere Teil innerhalb der regulären Frist (in der Regel bis Ende des folgenden Kalenderjahres) nachgeholt werden.',
    summaryAr:
      'فامتحانات telc B1 وB2 وB2 Pflege، الجزء الكتابي والجزء الشفهي مستقلين: إلا نجحتي فجزء واحد فقط، تقدر تعاود غير الجزء الثاني داخل الأجل القانوني بلا ما تعاود الامتحان كامل.',
    marokkoNote:
      'Für Pflege-Ausbildung und Anerkennung in Deutschland akzeptieren viele Kliniken und Behörden gezielt telc Deutsch B2 oder telc Deutsch B1·B2 Pflege.',
    sortDate: '2026-12-25',
    isDefaultSeed: true,
  },
  {
    id: 'telc-marokko-check-zertifikat-echtheit-2026',
    titleDe: 'Marokko-Check: Lizenzierte Zentren prüfen & Zertifikatsergebnis realistisch einplanen',
    standLabel: '12/2026',
    category: 'marokko-check',
    levelTag: 'B1 / B2',
    status: 'hinweis',
    sourceUrl: 'https://www.telc.net/pruefungsteilnehmende/pruefungszentrum-finden/',
    sourceLabel: 'telc.net · Marokko-Check',
    summaryDe:
      'Die zentrale Auswertung von telc-Prüfungen dauert regulär etwa 4 bis 6 Wochen nach dem Prüfungstag (ohne Express-Auswertung). Plane diesen Zeitraum unbedingt vor Botschafts-, Visums- oder Ausbildungsbewerbungen mit ein.',
    summaryAr:
      'تصحيح امتحان telc وإصدار الشهادة كياخذ غالباً من 4 حتى 6 أسابيع بعد الامتحان. دير هاد المدة فالحساب قبل موعد السفارة أو دفع ملف الفيزا والتكوين المهني فالمغرب.',
    marokkoNote:
      'Nur Originale mit offizieller Prüfungsnummer von einem auf telc.net gelisteten Zentrum werden für Visumsanträge bei der Deutschen Botschaft Rabat anerkannt.',
    sortDate: '2026-12-24',
    isDefaultSeed: true,
  },
];
