import type {
  AusbildungBranch,
  AusbildungOccupation,
  ChancenkarteInput,
  DeutschlandLang,
  DeutschlandNewsArticle,
  JobListing,
  LocalizedText,
  NewsCategory,
  StudyDegreeType,
  UniversityProgram,
  VisaDocumentItem,
} from '../types/deutschlandCenter';

/* ============================== SAFE URL & LOCALIZATION ============================== */

export function sanitizeExternalUrl(url: string | undefined | null): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return '';
}

export function pickLocalized(text: LocalizedText, lang: DeutschlandLang): string {
  if (lang === 'ar') return text.ar || text.de;
  if (lang === 'fr') return text.fr || text.de;
  if (lang === 'en') return text.en || text.de;
  return text.de;
}

/* ============================== AUSBILDUNG FILTERING ============================== */

export interface AusbildungFilter {
  query: string;
  branch: AusbildungBranch | 'Alle';
  bundesland: string;
  city: string;
  trainingType: 'Alle' | 'Dual' | 'Schulisch';
  startMonth: string;
}

export function filterAusbildung(
  list: AusbildungOccupation[],
  filter: AusbildungFilter
): AusbildungOccupation[] {
  const q = filter.query.trim().toLowerCase();
  const cityQ = filter.city.trim().toLowerCase();

  return list.filter((item) => {
    if (filter.branch !== 'Alle' && item.branch !== filter.branch) return false;
    if (
      filter.trainingType !== 'Alle' &&
      !item.trainingType.toLowerCase().includes(filter.trainingType.toLowerCase())
    ) {
      return false;
    }
    if (
      filter.bundesland &&
      filter.bundesland !== 'Alle' &&
      !item.bundeslaender.some(
        (b) => b.toLowerCase() === filter.bundesland.toLowerCase() || b === 'Bundesweit'
      )
    ) {
      return false;
    }
    if (
      cityQ &&
      !item.topCities.some((c) => c.toLowerCase().includes(cityQ)) &&
      !item.bundeslaender.some((b) => b.toLowerCase().includes(cityQ))
    ) {
      return false;
    }
    if (
      filter.startMonth &&
      filter.startMonth !== 'Alle' &&
      !item.startMonths.some((m) => m.toLowerCase().includes(filter.startMonth.toLowerCase()))
    ) {
      return false;
    }
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.titleAr.toLowerCase().includes(q) ||
      item.branch.toLowerCase().includes(q) ||
      item.descriptionDe.toLowerCase().includes(q) ||
      item.tasksDe.some((t) => t.toLowerCase().includes(q))
    );
  });
}

/* ============================== JOB FILTERING ============================== */

export interface JobFilter {
  query: string;
  city: string;
  bundesland: string;
  employmentType: 'Alle' | 'Vollzeit' | 'Teilzeit';
  experienceLevel: 'Alle' | JobListing['experienceLevel'];
  qualification: 'Alle' | JobListing['qualification'];
  minSalaryAnnualEur: number;
}

export function filterJobs(list: JobListing[], filter: JobFilter): JobListing[] {
  const q = filter.query.trim().toLowerCase();
  const cityQ = filter.city.trim().toLowerCase();

  return list.filter((job) => {
    if (
      filter.employmentType !== 'Alle' &&
      !job.employmentType.toLowerCase().includes(filter.employmentType.toLowerCase())
    ) {
      return false;
    }
    if (filter.experienceLevel !== 'Alle' && job.experienceLevel !== filter.experienceLevel) {
      return false;
    }
    if (filter.qualification !== 'Alle' && job.qualification !== filter.qualification) {
      return false;
    }
    if (
      filter.bundesland &&
      filter.bundesland !== 'Alle' &&
      job.bundesland.toLowerCase() !== filter.bundesland.toLowerCase() &&
      job.bundesland !== 'Bundesweit'
    ) {
      return false;
    }
    if (cityQ && !job.city.toLowerCase().includes(cityQ)) return false;
    if (
      filter.minSalaryAnnualEur > 0 &&
      typeof job.salaryMinAnnualEur === 'number' &&
      job.salaryMinAnnualEur < filter.minSalaryAnnualEur
    ) {
      return false;
    }
    if (!q) return true;
    return (
      job.title.toLowerCase().includes(q) ||
      job.sector.toLowerCase().includes(q) ||
      job.companyOrPortal.toLowerCase().includes(q) ||
      job.summaryDe.toLowerCase().includes(q) ||
      job.summaryAr.toLowerCase().includes(q)
    );
  });
}

/* ============================== UNIVERSITY / STUDY FILTERING ============================== */

export interface UniversityFilter {
  query: string;
  field: string;
  bundesland: string;
  degree: 'Alle' | StudyDegreeType;
}

export function filterUniversities(
  list: UniversityProgram[],
  filter: UniversityFilter
): UniversityProgram[] {
  const q = filter.query.trim().toLowerCase();
  const fieldQ = filter.field.trim().toLowerCase();

  return list.filter((u) => {
    if (filter.degree !== 'Alle' && u.degree !== filter.degree) return false;
    if (
      filter.bundesland &&
      filter.bundesland !== 'Alle' &&
      u.bundesland.toLowerCase() !== filter.bundesland.toLowerCase()
    ) {
      return false;
    }
    if (fieldQ && fieldQ !== 'alle' && !u.field.toLowerCase().includes(fieldQ)) {
      return false;
    }
    if (!q) return true;
    return (
      u.university.toLowerCase().includes(q) ||
      u.programName.toLowerCase().includes(q) ||
      u.field.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q) ||
      u.summaryDe.toLowerCase().includes(q)
    );
  });
}

/* ============================== VISA DOCUMENT CHECKLIST ============================== */

export function computeVisaChecklistProgress(
  items: VisaDocumentItem[],
  checkedIds: string[]
): {
  total: number;
  checkedCount: number;
  requiredTotal: number;
  requiredChecked: number;
  percent: number;
  missingRequired: VisaDocumentItem[];
} {
  const checkedSet = new Set(checkedIds);
  const total = items.length;
  const checkedCount = items.filter((i) => checkedSet.has(i.id)).length;
  const requiredItems = items.filter((i) => i.required);
  const requiredChecked = requiredItems.filter((i) => checkedSet.has(i.id)).length;
  const missingRequired = requiredItems.filter((i) => !checkedSet.has(i.id));
  const percent = total > 0 ? Math.round((checkedCount / total) * 100) : 0;

  return {
    total,
    checkedCount,
    requiredTotal: requiredItems.length,
    requiredChecked,
    percent,
    missingRequired,
  };
}

/* ============================== CHANCENKARTE (§ 20a AufenthG) POINTS CALCULATOR ============================== */

export function computeChancenkartePoints(input: ChancenkarteInput): {
  points: number;
  meetsBasicPrerequisites: boolean;
  reachesSixPoints: boolean;
  breakdown: { labelDe: string; points: number }[];
} {
  const breakdown: { labelDe: string; points: number }[] = [];

  if (input.partialRecognition) {
    breakdown.push({ labelDe: 'Teilweise Anerkennung / Defizitbescheid (§ 20b)', points: 4 });
  }
  if (input.germanLevel === 'B2plus') {
    breakdown.push({ labelDe: 'Deutschkenntnisse mindestens B2', points: 3 });
  } else if (input.germanLevel === 'B1') {
    breakdown.push({ labelDe: 'Deutschkenntnisse B1', points: 2 });
  } else if (input.germanLevel === 'A2') {
    breakdown.push({ labelDe: 'Deutschkenntnisse A2', points: 1 });
  }
  if (input.englishC1) {
    breakdown.push({ labelDe: 'Englischkenntnisse mindestens C1', points: 1 });
  }
  if (input.workExperienceYears === '5plus') {
    breakdown.push({ labelDe: 'Mind. 5 Jahre Berufserfahrung (in den letzten 7 Jahren)', points: 3 });
  } else if (input.workExperienceYears === '2to4') {
    breakdown.push({ labelDe: 'Mind. 2 Jahre Berufserfahrung (in den letzten 5 Jahren)', points: 2 });
  }
  if (input.ageGroup === 'under35') {
    breakdown.push({ labelDe: 'Alter bis 35 Jahre', points: 2 });
  } else if (input.ageGroup === '35to40') {
    breakdown.push({ labelDe: 'Alter zwischen 35 und 40 Jahren', points: 1 });
  }
  if (input.priorStayGermany6Months) {
    breakdown.push({
      labelDe: 'Rechtmäßiger Voraufenthalt in Deutschland (mind. 6 Monate in den letzten 5 Jahren)',
      points: 1,
    });
  }
  if (input.shortageOccupation) {
    breakdown.push({ labelDe: 'Qualifikation in einem Engpassberuf (MINT, Pflege, IT u. a.)', points: 1 });
  }
  if (input.partnerQualifies) {
    breakdown.push({ labelDe: 'Ehe-/Lebenspartner beantragt ebenfalls die Chancenkarte', points: 1 });
  }

  const points = breakdown.reduce((sum, item) => sum + item.points, 0);
  const meetsBasicPrerequisites =
    input.hasBasicRequirement && input.hasLanguageBasic && input.hasFinancialMeans;

  return {
    points,
    meetsBasicPrerequisites,
    reachesSixPoints: meetsBasicPrerequisites && points >= 6,
    breakdown,
  };
}

/* ============================== NEWS FILTERING & ARCHIVE DETECTION ============================== */

export function isNewsArticleArchived(publishedAt: string, nowMs = Date.now()): boolean {
  const ts = Date.parse(publishedAt);
  if (Number.isNaN(ts)) return false;
  const ageDays = (nowMs - ts) / (1000 * 60 * 60 * 24);
  return ageDays > 180;
}

export function filterAndSortNews(
  articles: DeutschlandNewsArticle[],
  options: {
    query: string;
    category: NewsCategory | 'Alle';
    includeArchive: boolean;
    nowMs?: number;
  }
): DeutschlandNewsArticle[] {
  const q = options.query.trim().toLowerCase();
  const nowMs = options.nowMs ?? Date.now();

  return articles
    .filter((a) => a.published !== false)
    .filter((a) => {
      const archived = isNewsArticleArchived(a.publishedAt, nowMs);
      if (!options.includeArchive && archived) return false;
      if (options.category !== 'Alle' && a.category !== options.category) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summaryDe.toLowerCase().includes(q) ||
        (a.summaryAr || '').toLowerCase().includes(q) ||
        a.sourceName.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => Date.parse(b.publishedAt || '0') - Date.parse(a.publishedAt || '0'));
}

/* ============================== PURE VALID .DOCX GENERATOR (OOXML ZIP) ============================== */

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function concatUint8Arrays(arrays: Uint8Array[]): Uint8Array {
  const total = arrays.reduce((acc, a) => acc + a.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const a of arrays) {
    out.set(a, offset);
    offset += a.length;
  }
  return out;
}

function buildZipStore(entries: { name: string; content: string }[]): Uint8Array {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const dataBytes = encoder.encode(entry.content);
    const crc = crc32(dataBytes);

    // Local file header (30 bytes + name)
    const localHeader = new Uint8Array(30);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true); // local signature
    lv.setUint16(4, 20, true); // version needed
    lv.setUint16(6, 0x0800, true); // UTF-8 flag
    lv.setUint16(8, 0, true); // compression method = store
    lv.setUint16(10, 0, true); // mod time
    lv.setUint16(12, 0, true); // mod date
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);

    localParts.push(localHeader, nameBytes, dataBytes);

    // Central directory header (46 bytes + name)
    const centralHeader = new Uint8Array(46);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);

    centralParts.push(centralHeader, nameBytes);
    offset += localHeader.length + nameBytes.length + dataBytes.length;
  }

  const centralDirBytes = concatUint8Arrays(centralParts);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralDirBytes.length, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return concatUint8Arrays([...localParts, centralDirBytes, eocd]);
}

/**
 * Generates a real, standards-compliant .docx (OOXML) binary Uint8Array
 * openable in Microsoft Word, LibreOffice Writer, and Google Docs.
 */
export function buildDocxBytes(title: string, bodyText: string): Uint8Array {
  const lines = bodyText.replace(/\r\n/g, '\n').split('\n');
  const paragraphsXml = [
    `<w:p><w:pPr><w:spacing w:after="200"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="32"/><w:color w:val="111E36"/></w:rPr><w:t xml:space="preserve">${escapeXml(title)}</w:t></w:r></w:p>`,
    ...lines.map((line) => {
      const trimmed = line.trim();
      const isHeading = /^#{1,3}\s+/.test(trimmed) || (/^[A-ZÄÖÜ0-9\s\-–/:&]{4,60}$/.test(trimmed) && trimmed.length > 3);
      const cleanLine = line.replace(/^#{1,3}\s+/, '');
      if (isHeading) {
        return `<w:p><w:pPr><w:spacing w:before="180" w:after="80"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="24"/><w:color w:val="111E36"/></w:rPr><w:t xml:space="preserve">${escapeXml(cleanLine)}</w:t></w:r></w:p>`;
      }
      return `<w:p><w:pPr><w:spacing w:after="100"/></w:pPr><w:r><w:rPr><w:sz w:val="22"/></w:rPr><w:t xml:space="preserve">${escapeXml(cleanLine)}</w:t></w:r></w:p>`;
    }),
  ].join('');

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraphsXml}
    <w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr>
  </w:body>
</w:document>`;

  return buildZipStore([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: relsXml },
    { name: 'word/document.xml', content: documentXml },
  ]);
}
