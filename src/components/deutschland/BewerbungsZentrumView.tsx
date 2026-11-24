import {
  CheckCircle2,
  Download,
  FileCheck,
  FileText,
  Printer,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  ApplicantProfileInput,
  ApplicationDocumentType,
  DeutschlandLang,
  SavedApplicationDocument,
} from '../../types/deutschlandCenter';
import {
  downloadDocumentAsDocx,
  exportDocumentAsPdf,
  requestGenerateApplicationDocument,
  requestProofreadDocument,
} from '../../utils/deutschlandStorage';

interface BewerbungsZentrumViewProps {
  mode: 'bewerbung' | 'motivation';
  lang: DeutschlandLang;
  prefillTarget?: string;
  defaultName?: string;
  defaultEmail?: string;
  defaultGermanLevel?: string;
  savedDocuments: SavedApplicationDocument[];
  onSaveDocument: (doc: SavedApplicationDocument) => void;
  onDeleteDocument: (id: string) => void;
}

const BEWERBUNG_DOC_OPTIONS: { id: ApplicationDocumentType; label: string }[] = [
  { id: 'lebenslauf-tabellarisch', label: 'Tabellarischer Lebenslauf (Deutsch)' },
  { id: 'lebenslauf-europass', label: 'Europass-Lebenslauf' },
  { id: 'anschreiben', label: 'Bewerbungsanschreiben (DIN 5008)' },
  { id: 'bewerbung-ausbildung', label: 'Bewerbung für eine Ausbildung' },
  { id: 'bewerbung-arbeit', label: 'Bewerbung für eine Arbeitsstelle' },
  { id: 'bewerbung-praktikum', label: 'Bewerbung für ein Praktikum' },
  { id: 'bewerbung-studium', label: 'Bewerbung für Studium / Studienkolleg' },
  { id: 'bewerbungs-email', label: 'Professionelle Bewerbungs-E-Mail' },
  { id: 'initiativbewerbung', label: 'Initiativbewerbung' },
  { id: 'deckblatt', label: 'Bewerbungs-Deckblatt & Kurzprofil' },
  { id: 'vorstellungsgespraech', label: 'Leitfaden fürs Vorstellungsgespräch' },
];

const MOTIVATION_DOC_OPTIONS: { id: ApplicationDocumentType; label: string; hint: string }[] = [
  {
    id: 'motivationsschreiben-ausbildung',
    label: 'Motivationsschreiben: Ausbildung',
    hint: 'Warum dieser Ausbildungsberuf, warum dual in Deutschland, welche Stärken bringst du mit?',
  },
  {
    id: 'motivationsschreiben-studium',
    label: 'Motivationsschreiben: Studium / Studienkolleg',
    hint: 'Akademischer Werdegang, Studienziele, Wahl der Hochschule und Zukunftsperspektive.',
  },
  {
    id: 'motivationsschreiben-arbeit',
    label: 'Motivationsschreiben: Arbeitsstelle / Fachkraft',
    hint: 'Fachliche Qualifikation, Berufserfahrung, Mehrwert für das deutsche Unternehmen.',
  },
  {
    id: 'motivationsschreiben-visum',
    label: 'Motivationsschreiben: Visumantrag (Botschaft)',
    hint: 'Klarer, sachlicher Zweck des Aufenthalts, Zeitplan, Sprachvorbereitung und Pläne.',
  },
  {
    id: 'motivationsschreiben-anerkennung',
    label: 'Begleit- & Motivationsschreiben: Berufsanerkennung',
    hint: 'Zusammenfassung deiner Ausbildung, Berufspraxis und Zielsetzung für die Anerkennungsstelle.',
  },
];

export function BewerbungsZentrumView({
  mode,
  lang,
  prefillTarget,
  defaultName = '',
  defaultEmail = '',
  defaultGermanLevel = 'B1',
  savedDocuments,
  onSaveDocument,
  onDeleteDocument,
}: BewerbungsZentrumViewProps) {
  const [docType, setDocType] = useState<ApplicationDocumentType>(
    mode === 'motivation' ? 'motivationsschreiben-ausbildung' : 'lebenslauf-tabellarisch'
  );
  const [profile, setProfile] = useState<ApplicantProfileInput>({
    fullName: defaultName,
    email: defaultEmail,
    phone: '',
    cityCountry: 'Rabat, Marokko',
    birthDate: '',
    nationality: 'Marokkanisch',
    targetPosition: prefillTarget || '',
    targetOrganization: '',
    germanLevel: defaultGermanLevel,
    otherLanguages: 'Arabisch (Muttersprache), Französisch (Fließend), Englisch (Grundkenntnisse)',
    education: '',
    experience: '',
    skills: '',
    motivationPoints: '',
    jobAdText: '',
  });

  const [docTitle, setDocTitle] = useState(
    mode === 'motivation'
      ? 'Motivationsschreiben – Entwurf'
      : 'Tabellarischer Lebenslauf – Entwurf'
  );
  const [editorText, setEditorText] = useState('');
  const [tips, setTips] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [proofreading, setProofreading] = useState(false);
  const [proofResult, setProofResult] = useState<{
    summaryDe: string;
    corrections: { original: string; corrected: string; reasonDe: string }[];
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    setDocType(
      mode === 'motivation' ? 'motivationsschreiben-ausbildung' : 'lebenslauf-tabellarisch'
    );
  }, [mode]);

  useEffect(() => {
    if (prefillTarget) {
      setProfile((prev) => ({ ...prev, targetPosition: prefillTarget }));
    }
  }, [prefillTarget]);

  const activeOptions = mode === 'motivation' ? MOTIVATION_DOC_OPTIONS : BEWERBUNG_DOC_OPTIONS;

  const handleGenerate = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setProofResult(null);
    if (profile.fullName.trim().length < 2 || profile.targetPosition.trim().length < 2) {
      setErrorMsg(
        'Bitte gib mindestens deinen Namen und dein Ziel (z. B. Ausbildungsberuf, Studiengang, Stelle oder Visumszweck) ein.'
      );
      return;
    }

    setGenerating(true);
    try {
      const res = await requestGenerateApplicationDocument({
        docType,
        profile,
        lang,
      });
      setDocTitle(res.title);
      setEditorText(res.content);
      setTips(res.tipsDe);
      setStatusMsg(
        'Entwurf erfolgreich erstellt! Prüfe alle Angaben, bearbeite bei Bedarf direkt im Editor und exportiere als PDF oder Word (.docx).'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erstellung fehlgeschlagen.');
    } finally {
      setGenerating(false);
    }
  };

  const handleLoadQuickTemplate = () => {
    setErrorMsg(null);
    const name = profile.fullName.trim() || '[Bitte ergänzen: Vor- und Nachname]';
    const target = profile.targetPosition.trim() || '[Bitte ergänzen: Zielberuf / Studiengang]';
    const org = profile.targetOrganization.trim() || '[Bitte ergänzen: Unternehmen / Hochschule / Botschaft]';

    if (docType.startsWith('lebenslauf')) {
      setDocTitle(`Lebenslauf – ${name}`);
      setEditorText(
        [
          'LEBENSLAUF',
          '',
          'PERSÖNLICHE DATEN',
          `Name: ${name}`,
          `Wohnort: ${profile.cityCountry || '[Bitte ergänzen]'}`,
          `Telefon: ${profile.phone || '[Bitte ergänzen]'}`,
          `E-Mail: ${profile.email || '[Bitte ergänzen]'}`,
          '',
          'ZIELSETZUNG',
          `${target}${profile.targetOrganization ? ` bei ${org}` : ''}`,
          '',
          'SCHULBILDUNG & STUDIUM',
          profile.education || '[Bitte ergänzen: Zeitraum – Abschluss – Einrichtung]',
          '',
          'BERUFSERFAHRUNG & PRAKTIKA',
          profile.experience || '[Bitte ergänzen: Zeitraum – Tätigkeit – Einrichtung]',
          '',
          'SPRACHKENNTNISSE',
          `Deutsch: ${profile.germanLevel || '[Bitte ergänzen]'}`,
          profile.otherLanguages ? `Weitere Sprachen: ${profile.otherLanguages}` : '',
          '',
          'BESONDERE KENNTNISSE & STÄRKEN',
          profile.skills || '[Bitte ergänzen: EDV, Fachkenntnisse, Stärken]',
          '',
          `${profile.cityCountry || 'Ort'}, den ${new Date().toLocaleDateString('de-DE')}`,
          name,
        ]
          .filter((l) => l !== undefined)
          .join('\n')
      );
    } else {
      setDocTitle(`${activeOptions.find((o) => o.id === docType)?.label || 'Dokument'} – ${name}`);
      setEditorText(
        [
          name,
          profile.cityCountry || '[Bitte ergänzen: Stadt, Land]',
          `E-Mail: ${profile.email || '[Bitte ergänzen]'} · Tel.: ${profile.phone || '[Bitte ergänzen]'}`,
          '',
          `An: ${org}`,
          '',
          `${new Date().toLocaleDateString('de-DE')}`,
          '',
          `BETREFF: ${target}`,
          '',
          'Sehr geehrte Damen und Herren,',
          '',
          `mit großem Interesse wende ich mich an Sie bezüglich ${target}.`,
          '',
          profile.education
            ? `Mein bisheriger Bildungsweg umfasst: ${profile.education}.`
            : '[Bitte ergänzen: Dein Schulabschluss, Studium oder deine Ausbildung]',
          '',
          profile.experience
            ? `Praktische Erfahrungen konnte ich bereits sammeln in: ${profile.experience}.`
            : '[Bitte ergänzen: Praktika, Projekte oder relevante Berufserfahrung]',
          '',
          profile.motivationPoints
            ? `Meine persönliche Motivation: ${profile.motivationPoints}`
            : '[Bitte ergänzen: Warum genau dieses Ziel und warum in Deutschland?]',
          '',
          `Derzeit verfüge ich über Deutschkenntnisse auf dem Niveau ${profile.germanLevel || '[Bitte ergänzen]'} und bilde mich kontinuierlich weiter.`,
          '',
          'Über eine positive Rückmeldung und die Gelegenheit zu einem persönlichen Gespräch freue ich mich sehr.',
          '',
          'Mit freundlichen Grüßen',
          '',
          name,
        ].join('\n')
      );
    }
    setStatusMsg('Strukturierte Vorlage geladen – du kannst sie direkt bearbeiten oder mit KI verbessern.');
  };

  const handleProofread = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    if (editorText.trim().length < 25) {
      setErrorMsg('Bitte erstelle oder schreibe zuerst mindestens ein paar Sätze im Editor.');
      return;
    }
    setProofreading(true);
    try {
      const res = await requestProofreadDocument({
        content: editorText,
        docType,
      });
      setEditorText(res.improvedContent);
      setProofResult({ summaryDe: res.summaryDe, corrections: res.corrections });
      setStatusMsg('Grammatik- und Stilprüfung abgeschlossen und in den Editor übernommen.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Sprachprüfung fehlgeschlagen.');
    } finally {
      setProofreading(false);
    }
  };

  const handleSave = () => {
    if (!editorText.trim()) {
      setErrorMsg('Der Editor ist noch leer.');
      return;
    }
    const now = new Date().toISOString();
    const record: SavedApplicationDocument = {
      id: `doc_${Date.now()}`,
      type: docType,
      title: docTitle.trim() || 'Bewerbungsdokument',
      content: editorText,
      createdAt: now,
      updatedAt: now,
    };
    onSaveDocument(record);
    setStatusMsg('Dokument in deinem persönlichen Deutschland-Dashboard gespeichert.');
  };

  return (
    <section aria-labelledby="bewerbung-heading" className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
          {mode === 'motivation'
            ? 'Geführter Assistent · Ausbildung · Studium · Arbeit · Visum · Anerkennung'
            : 'Professionelles Bewerbungszentrum · Lebenslauf · Anschreiben · Word (.docx) & PDF'}
        </p>
        <h2 id="bewerbung-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
          {mode === 'motivation'
            ? lang === 'ar'
              ? 'رسالة الدوافع والتحفيز (Motivationsschreiben)'
              : 'Motivationsschreiben & Antragsvorbereitung'
            : lang === 'ar'
              ? 'مركز التقديم والسيرة الذاتية الاحترافية'
              : 'Bewerbung und Lebenslauf'}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
          Erstelle seriöse deutsche Bewerbungsunterlagen nach deutschem Standard. Unsere KI erfindet
          niemals falsche Fakten – fehlende Angaben werden klar markiert, damit du alles vor dem
          Export als <strong>PDF</strong> oder <strong>Word (.docx)</strong> selbst prüfen kannst.
        </p>
      </div>

      {/* Document Type Selection */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <label htmlFor="doc-type-select" className="block text-xs font-semibold uppercase text-slate-500">
          1. Dokumenttyp wählen
        </label>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {activeOptions.map((opt) => {
            const active = docType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDocType(opt.id)}
                className={`rounded-lg border px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                  active
                    ? 'border-[#111E36] bg-[#111E36] text-white'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Form Inputs + Live Document Editor & Export */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: User Facts Form */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <h3 className="text-base font-bold text-[#111E36]">
            2. Deine echten Angaben (keine erfundenen Daten)
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="app-name" className="block text-xs font-semibold text-slate-600">
                Vor- und Nachname *
              </label>
              <input
                id="app-name"
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                placeholder="z. B. Youssef El Amrani"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="app-city" className="block text-xs font-semibold text-slate-600">
                Wohnort & Land
              </label>
              <input
                id="app-city"
                type="text"
                value={profile.cityCountry}
                onChange={(e) => setProfile((p) => ({ ...p, cityCountry: e.target.value }))}
                placeholder="z. B. Casablanca, Marokko"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="app-email" className="block text-xs font-semibold text-slate-600">
                E-Mail
              </label>
              <input
                id="app-email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                placeholder="name@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="app-phone" className="block text-xs font-semibold text-slate-600">
                Telefon / WhatsApp
              </label>
              <input
                id="app-phone"
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                placeholder="+212 6 ..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="app-target" className="block text-xs font-semibold text-slate-600">
                Zielberuf / Studiengang / Zweck *
              </label>
              <input
                id="app-target"
                type="text"
                value={profile.targetPosition}
                onChange={(e) => setProfile((p) => ({ ...p, targetPosition: e.target.value }))}
                placeholder="z. B. Ausbildung Pflegefachmann"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="app-org" className="block text-xs font-semibold text-slate-600">
                Arbeitgeber / Hochschule / Botschaft
              </label>
              <input
                id="app-org"
                type="text"
                value={profile.targetOrganization}
                onChange={(e) => setProfile((p) => ({ ...p, targetOrganization: e.target.value }))}
                placeholder="z. B. Klinikum München / Botschaft Rabat"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="app-de" className="block text-xs font-semibold text-slate-600">
                Deutschkenntnisse
              </label>
              <input
                id="app-de"
                type="text"
                value={profile.germanLevel}
                onChange={(e) => setProfile((p) => ({ ...p, germanLevel: e.target.value }))}
                placeholder="z. B. B2 (telc Zertifikat)"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="app-langs" className="block text-xs font-semibold text-slate-600">
                Weitere Sprachen
              </label>
              <input
                id="app-langs"
                type="text"
                value={profile.otherLanguages}
                onChange={(e) => setProfile((p) => ({ ...p, otherLanguages: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="app-edu" className="block text-xs font-semibold text-slate-600">
              Schulbildung, Studium & Abschlüsse
            </label>
            <textarea
              id="app-edu"
              rows={2}
              value={profile.education}
              onChange={(e) => setProfile((p) => ({ ...p, education: e.target.value }))}
              placeholder="z. B. 2021–2024 Baccalauréat Sciences Physiques, Lycée ..., Rabat"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="app-exp" className="block text-xs font-semibold text-slate-600">
              Berufserfahrung, Praktika & Ehrenamt
            </label>
            <textarea
              id="app-exp"
              rows={2}
              value={profile.experience}
              onChange={(e) => setProfile((p) => ({ ...p, experience: e.target.value }))}
              placeholder="z. B. 3-monatiges Praktikum in der Pflege / IT-Support..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="app-skills" className="block text-xs font-semibold text-slate-600">
              Stärken & Fachkenntnisse
            </label>
            <input
              id="app-skills"
              type="text"
              value={profile.skills}
              onChange={(e) => setProfile((p) => ({ ...p, skills: e.target.value }))}
              placeholder="z. B. Zuverlässigkeit, Teamarbeit, MS Office, Führerschein B"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="app-mot" className="block text-xs font-semibold text-slate-600">
              Persönliche Motivation (Warum dieses Ziel & Deutschland?)
            </label>
            <textarea
              id="app-mot"
              rows={3}
              value={profile.motivationPoints}
              onChange={(e) => setProfile((p) => ({ ...p, motivationPoints: e.target.value }))}
              placeholder="Was begeistert dich an dem Beruf/Studium? Was sind deine konkreten Ziele?"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          {mode === 'bewerbung' && (
            <div>
              <label htmlFor="app-ad" className="block text-xs font-semibold text-slate-600">
                Optional: Stellenanzeige einfügen (für passgenaue Anpassung)
              </label>
              <textarea
                id="app-ad"
                rows={2}
                value={profile.jobAdText}
                onChange={(e) => setProfile((p) => ({ ...p, jobAdText: e.target.value }))}
                placeholder="Kopiere hier bei Bedarf den Text der Ausbildungs- oder Stellenanzeige hinein..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => void handleGenerate()}
              disabled={generating}
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#111E36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1B2B4B] disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              {generating ? 'Wird professionell erstellt...' : 'Mit KI auf Deutsch erstellen'}
            </button>
            <button
              type="button"
              onClick={handleLoadQuickTemplate}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#111E36] hover:bg-slate-50"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Vorlage laden
            </button>
          </div>
        </div>

        {/* Right: Editable Document Preview, Proofreader & Exports */}
        <div className="flex flex-col space-y-4 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-[#111E36]">
              3. Bearbeiten, prüfen & exportieren
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void handleProofread()}
                disabled={proofreading || !editorText.trim()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#111E36] hover:bg-slate-50 disabled:opacity-50"
              >
                <FileCheck className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
                {proofreading ? 'Prüfe...' : 'Grammatik & Stil prüfen'}
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!editorText.trim()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#111E36] hover:bg-slate-50 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                Speichern
              </button>
              <button
                type="button"
                onClick={() => downloadDocumentAsDocx(docTitle, editorText)}
                disabled={!editorText.trim()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#111E36] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1B2B4B] disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Word (.docx)
              </button>
              <button
                type="button"
                onClick={() => exportDocumentAsPdf(docTitle, editorText)}
                disabled={!editorText.trim()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#B8860B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#9E7209] disabled:opacity-50"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                PDF drucken
              </button>
            </div>
          </div>

          {errorMsg && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
              {errorMsg}
            </div>
          )}

          {statusMsg && (
            <div role="status" className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{statusMsg}</span>
            </div>
          )}

          <div>
            <label htmlFor="doc-title-input" className="block text-xs font-semibold text-slate-600">
              Dokumenttitel
            </label>
            <input
              id="doc-title-input"
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#111E36]"
            />
          </div>

          <div className="flex-1">
            <label htmlFor="doc-editor" className="block text-xs font-semibold text-slate-600">
              Dokumentinhalt (frei bearbeitbar vor PDF/Word-Export)
            </label>
            <textarea
              id="doc-editor"
              rows={18}
              value={editorText}
              onChange={(e) => setEditorText(e.target.value)}
              placeholder="Klicke links auf „Mit KI auf Deutsch erstellen“ oder „Vorlage laden“, um sofort einen professionellen Entwurf zu bearbeiten..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50/50 p-4 font-mono text-sm leading-relaxed text-slate-900 focus:border-[#111E36] focus:bg-white focus:outline-none"
            />
          </div>

          {tips.length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
              <p className="font-bold text-[#111E36]">Bewerbungstipps zu deinem Entwurf:</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                {tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {proofResult && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
              <p className="font-bold text-[#111E36]">Sprachprüfung: {proofResult.summaryDe}</p>
              {proofResult.corrections.length > 0 && (
                <ul className="mt-2 space-y-1.5">
                  {proofResult.corrections.map((c, idx) => (
                    <li key={idx} className="rounded border border-slate-200 bg-white p-2">
                      <span className="line-through text-red-700">{c.original}</span> →{' '}
                      <span className="font-semibold text-emerald-800">{c.corrected}</span>
                      <span className="block text-slate-500">{c.reasonDe}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Saved Documents Library */}
      {savedDocuments.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-base font-bold text-[#111E36]">
            Deine gespeicherten Dokumente ({savedDocuments.length})
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {savedDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 p-3.5"
              >
                <div>
                  <p className="text-sm font-bold text-[#111E36]">{doc.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {new Date(doc.updatedAt).toLocaleDateString('de-DE')}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDocTitle(doc.title);
                      setEditorText(doc.content);
                      setDocType(doc.type);
                    }}
                    className="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-[#111E36] hover:bg-slate-50"
                  >
                    Öffnen
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadDocumentAsDocx(doc.title, doc.content)}
                    className="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    .docx
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteDocument(doc.id)}
                    aria-label={`Dokument ${doc.title} löschen`}
                    className="ml-auto rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
