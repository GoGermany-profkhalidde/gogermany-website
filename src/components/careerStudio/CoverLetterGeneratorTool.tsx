import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileCheck2,
  Import,
  Loader2,
  Printer,
  Sparkles,
} from 'lucide-react';
import {
  CoverLetterInput,
  CoverLetterType,
  CvData,
  CvPhotoFrame,
  Din5008LetterData,
} from '../../types/careerStudio';
import {
  COVER_LETTER_TYPE_META,
  GERMAN_LEVEL_OPTIONS,
  buildDin5008CoverLetter,
  formatDin5008PlainText,
  syncCoverLetterFromCv,
  validateCoverLetterInput,
} from '../../utils/careerStudioEngine';
import { resolveApiUrl } from '../../utils/apiClient';
import { ApplicantPhotoUploader } from './ApplicantPhotoUploader';
import { CoverLetterPreviewSheet } from './CoverLetterPreviewSheet';

interface CoverLetterGeneratorToolProps {
  input: CoverLetterInput;
  onInputChange: (next: CoverLetterInput) => void;
  letter: Din5008LetterData;
  onLetterChange: (next: Din5008LetterData) => void;
  cvData: CvData;
  onPhotoChange: (dataUrl: string | null) => void;
  onPhotoFrameChange: (frame: CvPhotoFrame) => void;
  onPrintLetter: () => void;
}

export const CoverLetterGeneratorTool: React.FC<CoverLetterGeneratorToolProps> = ({
  input,
  onInputChange,
  letter,
  onLetterChange,
  cvData,
  onPhotoChange,
  onPhotoFrameChange,
  onPrintLetter,
}) => {
  const [mobilePane, setMobilePane] = useState<'form' | 'preview'>('form');
  const [isGenerating, setIsGenerating] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [generationNotice, setGenerationNotice] = useState<{
    tone: 'success' | 'info';
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [showEditor, setShowEditor] = useState(true);

  const typeMeta = COVER_LETTER_TYPE_META[input.applicationType];

  const updateInput = <K extends keyof CoverLetterInput>(
    key: K,
    value: CoverLetterInput[K]
  ) => {
    setValidationError(null);
    if (
      key === 'targetOrganization' &&
      typeof value === 'string' &&
      value.trim() !== 'Universitätsklinikum Köln' &&
      input.targetOrganizationAddress.trim() === 'Kerpener Straße 62\n50937 Köln'
    ) {
      onInputChange({
        ...input,
        targetOrganization: value,
        targetOrganizationAddress: '',
      });
      return;
    }
    onInputChange({ ...input, [key]: value });
  };

  const handleSyncFromCv = () => {
    const synced = syncCoverLetterFromCv(input, cvData);
    onInputChange(synced);
    setGenerationNotice({
      tone: 'info',
      text: 'Name, Kontaktdaten, Sprachniveau und Erfahrungen wurden aus Ihrem Lebenslauf übernommen.',
    });
  };

  const handleGenerate = async (mode: 'smart' | 'din5008-local') => {
    const err = validateCoverLetterInput(input);
    if (err) {
      setValidationError(err);
      return;
    }

    setValidationError(null);
    setGenerationNotice(null);

    const baseDin5008 = buildDin5008CoverLetter(input);

    if (mode === 'din5008-local') {
      onLetterChange(baseDin5008);
      setGenerationNotice({
        tone: 'success',
        text: 'Ihr DIN-5008-Motivationsschreiben wurde mit professionellen deutschen Bewerbungsbausteinen erstellt.',
      });
      setMobilePane('preview');
      return;
    }

    setIsGenerating(true);
    try {
      const res = await fetch(resolveApiUrl('/api/career/generate-cover-letter'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicationType: input.applicationType,
          applicantName: input.applicantName,
          targetRole: input.targetRole,
          targetOrganization: input.targetOrganization,
          contactPerson: input.contactPerson,
          previousExperience: input.previousExperience,
          languageLevel: input.languageLevel,
          personalMotivation: input.personalMotivation,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          subject?: string;
          salutation?: string;
          bodyText?: string;
          closing?: string;
          tipsDe?: string[];
        };

        if (data.bodyText && data.bodyText.trim().length > 60) {
          onLetterChange({
            ...baseDin5008,
            subject: data.subject?.trim() || baseDin5008.subject,
            salutation: data.salutation?.trim() || baseDin5008.salutation,
            bodyText: data.bodyText.trim(),
            closing: data.closing?.trim() || baseDin5008.closing,
            source: 'gemini',
            tipsDe:
              Array.isArray(data.tipsDe) && data.tipsDe.length > 0
                ? data.tipsDe
                : baseDin5008.tipsDe,
          });
          setGenerationNotice({
            tone: 'success',
            text: 'Ihr individueller DIN-5008-Motivationsbrief wurde erfolgreich erstellt und kann unten direkt bearbeitet werden.',
          });
          setMobilePane('preview');
          return;
        }
      }

      // Transparent fallback to the structured DIN-5008 German builder when AI service is unavailable
      onLetterChange(baseDin5008);
      setGenerationNotice({
        tone: 'info',
        text: 'Der KI-Textdienst ist derzeit nicht aktiv – Ihr vollständiges DIN-5008-Motivationsschreiben wurde stattdessen direkt mit der GoGermany-Musterlogik erstellt.',
      });
      setMobilePane('preview');
    } catch {
      onLetterChange(baseDin5008);
      setGenerationNotice({
        tone: 'info',
        text: 'Keine Verbindung zum KI-Server – Ihr vollständiges DIN-5008-Motivationsschreiben wurde direkt lokal erstellt und ist sofort bearbeitbar.',
      });
      setMobilePane('preview');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPlainText = async () => {
    const plain = formatDin5008PlainText(letter);
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = plain;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:outline-none focus:ring-2 focus:ring-[#0B1426]/15 transition-colors';
  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';

  return (
    <div className="space-y-5" data-testid="cover-letter-workspace">
      {/* Top Action Bar */}
      <div className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            className="text-lg font-bold text-slate-900"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Motivationsbrief- &amp; Anschreiben-Generator (DIN 5008)
          </h2>
          <p className="text-xs text-slate-500">
            Für Ausbildung, Studium oder Direkteinstieg in Deutschland – professionell gegliedert &amp; sofort druckfertig.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSyncFromCv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <Import className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Daten aus Lebenslauf übernehmen</span>
          </button>

          <button
            type="button"
            onClick={handleCopyPlainText}
            data-testid="cover-letter-copy-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                <span className="text-emerald-700">Text kopiert</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Text kopieren</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onPrintLetter}
            data-testid="cover-letter-print-btn"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1426] hover:bg-slate-800 text-white px-4 py-2 text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Als DIN-A4-PDF speichern / drucken</span>
          </button>
        </div>
      </div>

      {/* Mobile Pane Toggle */}
      <div className="lg:hidden grid grid-cols-2 rounded-xl bg-slate-200/80 p-1">
        <button
          type="button"
          onClick={() => setMobilePane('form')}
          className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
            mobilePane === 'form'
              ? 'bg-white text-[#0B1426] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Angaben &amp; Generator
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('preview')}
          className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
            mobilePane === 'preview'
              ? 'bg-white text-[#0B1426] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          DIN-5008-Brief &amp; Editor
        </button>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Input Form */}
        <div
          className={`lg:col-span-5 space-y-4 ${mobilePane === 'preview' ? 'hidden lg:block' : 'block'}`}
        >
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
            {/* Bewerbungstyp Selector */}
            <div>
              <span className={labelClass}>1. Bewerbungstyp auswählen</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(Object.keys(COVER_LETTER_TYPE_META) as CoverLetterType[]).map((key) => {
                  const active = input.applicationType === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => updateInput('applicationType', key)}
                      data-testid={`cover-type-${key}`}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-semibold text-left sm:text-center transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0B1426] bg-[#0B1426] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {COVER_LETTER_TYPE_META[key].shortLabel}
                    </button>
                  );
                })}
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">{typeMeta.description}</p>
            </div>

            {/* Quick Profession Presets */}
            <div>
              <span className={labelClass}>Beliebte Berufe / Studiengänge (Schnellwahl)</span>
              <div className="flex flex-wrap gap-1.5">
                {typeMeta.presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => updateInput('targetRole', preset)}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      input.targetRole.trim() === preset
                        ? 'border-[#0F766E] bg-teal-50 text-[#0F766E]'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Core Inputs */}
            <div className="space-y-4 pt-1">
              <div>
                <label htmlFor="cl-name" className={labelClass}>
                  Name des Bewerbers *
                </label>
                <input
                  id="cl-name"
                  type="text"
                  value={input.applicantName}
                  onChange={(e) => updateInput('applicantName', e.target.value)}
                  placeholder="z. B. Youssef El Mansouri"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cl-role" className={labelClass}>
                  {typeMeta.roleLabel} *
                </label>
                <input
                  id="cl-role"
                  type="text"
                  value={input.targetRole}
                  onChange={(e) => updateInput('targetRole', e.target.value)}
                  placeholder={typeMeta.rolePlaceholder}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cl-org" className={labelClass}>
                  {typeMeta.orgLabel} *
                </label>
                <input
                  id="cl-org"
                  type="text"
                  value={input.targetOrganization}
                  onChange={(e) => updateInput('targetOrganization', e.target.value)}
                  placeholder={typeMeta.orgPlaceholder}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cl-contact" className={labelClass}>
                    Ansprechperson (optional)
                  </label>
                  <input
                    id="cl-contact"
                    type="text"
                    value={input.contactPerson}
                    onChange={(e) => updateInput('contactPerson', e.target.value)}
                    placeholder="z. B. Frau Dr. Weber"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="cl-lang" className={labelClass}>
                    Sprachniveau Deutsch
                  </label>
                  <select
                    id="cl-lang"
                    value={
                      GERMAN_LEVEL_OPTIONS.includes(input.languageLevel)
                        ? input.languageLevel
                        : 'custom'
                    }
                    onChange={(e) => {
                      if (e.target.value !== 'custom') {
                        updateInput('languageLevel', e.target.value);
                      }
                    }}
                    className={inputClass}
                  >
                    {GERMAN_LEVEL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {!GERMAN_LEVEL_OPTIONS.includes(input.languageLevel) && (
                      <option value="custom">{input.languageLevel}</option>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cl-exp" className={labelClass}>
                  Bisherige Erfahrungen (Praktika, Schule, Beruf, Ehrenamt)
                </label>
                <textarea
                  id="cl-exp"
                  rows={3}
                  value={input.previousExperience}
                  onChange={(e) => updateInput('previousExperience', e.target.value)}
                  placeholder="z. B. 6 Monate Pflegepraktikum in einer Klinik, Betreuung älterer Menschen..."
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="cl-motivation" className={labelClass}>
                  Persönliche Motivation (Warum dieser Beruf &amp; Deutschland?)
                </label>
                <textarea
                  id="cl-motivation"
                  rows={3}
                  value={input.personalMotivation}
                  onChange={(e) => updateInput('personalMotivation', e.target.value)}
                  placeholder="z. B. Ich arbeite gerne im Team, helfe Menschen und schätze die praxisnahe deutsche Ausbildung..."
                  className={inputClass}
                />
              </div>

              {/* Optional DIN-5008 Address Details */}
              <details className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                <summary className="text-xs font-semibold text-slate-700 cursor-pointer select-none">
                  Absender- &amp; Empfängeradresse für DIN-5008-Briefkopf anpassen
                </summary>
                <div className="pt-3 space-y-3">
                  <div>
                    <label htmlFor="cl-sender-addr" className={labelClass}>
                      Ihre Anschrift (mehrzeilig)
                    </label>
                    <textarea
                      id="cl-sender-addr"
                      rows={2}
                      value={input.applicantAddress}
                      onChange={(e) => updateInput('applicantAddress', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="cl-sender-phone" className={labelClass}>
                        Telefon / WhatsApp
                      </label>
                      <input
                        id="cl-sender-phone"
                        type="text"
                        value={input.applicantPhone}
                        onChange={(e) => updateInput('applicantPhone', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="cl-sender-email" className={labelClass}>
                        E-Mail
                      </label>
                      <input
                        id="cl-sender-email"
                        type="email"
                        value={input.applicantEmail}
                        onChange={(e) => updateInput('applicantEmail', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cl-org-addr" className={labelClass}>
                      Adresse des Unternehmens / der Hochschule
                    </label>
                    <textarea
                      id="cl-org-addr"
                      rows={2}
                      value={input.targetOrganizationAddress}
                      onChange={(e) => updateInput('targetOrganizationAddress', e.target.value)}
                      placeholder="z. B. Kerpener Straße 62&#10;50937 Köln"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="cl-sig-city" className={labelClass}>
                      Ort für das Briefdatum
                    </label>
                    <input
                      id="cl-sig-city"
                      type="text"
                      value={input.signatureCity}
                      onChange={(e) => updateInput('signatureCity', e.target.value)}
                      placeholder="z. B. Casablanca"
                      className={inputClass}
                    />
                  </div>
                </div>
              </details>

              {/* Bewerbungsfoto im Motivationsschreiben / Briefkopf */}
              <div className="space-y-3 pt-1">
                <label
                  htmlFor="cl-show-photo-header"
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 cursor-pointer hover:border-slate-300 transition-colors"
                >
                  <input
                    id="cl-show-photo-header"
                    type="checkbox"
                    checked={input.showPhotoInHeader}
                    onChange={(e) => updateInput('showPhotoInHeader', e.target.checked)}
                    data-testid="cover-letter-show-photo-checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#0F766E] cursor-pointer shrink-0"
                  />
                  <span className="text-xs font-semibold text-slate-800 leading-snug">
                    Bewerbungsfoto auch im Briefkopf / Deckblatt des Motivationsschreibens anzeigen
                  </span>
                </label>

                <ApplicantPhotoUploader
                  compact
                  photoDataUrl={cvData.photoDataUrl}
                  photoFrame={cvData.photoFrame}
                  onPhotoChange={onPhotoChange}
                  onFrameChange={onPhotoFrameChange}
                  title="Bewerbungsfoto für Lebenslauf & Motivationsschreiben"
                />
              </div>
            </div>

            {validationError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Primary Generate CTA */}
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => handleGenerate('smart')}
                disabled={isGenerating}
                data-testid="generate-cover-letter-btn"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-60 text-white font-bold px-5 py-3.5 text-sm shadow-sm transition-colors cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Motivationsbrief wird formuliert…</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Motivationsbrief generieren</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleGenerate('din5008-local')}
                disabled={isGenerating}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold px-4 py-2 text-xs transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sofort lokal nach DIN 5008 aktualisieren</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Status, Inline Editor & Live DIN-5008 A4 Preview */}
        <div
          className={`lg:col-span-7 space-y-4 ${mobilePane === 'form' ? 'hidden lg:block' : 'block'}`}
        >
          {generationNotice && (
            <div
              role="status"
              className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                generationNotice.tone === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {generationNotice.text}
            </div>
          )}

          {/* Direct Inline Editor Toggle + Fields */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Brief direkt bearbeiten (Änderungen erscheinen live unten)
              </span>
              <button
                type="button"
                onClick={() => setShowEditor((prev) => !prev)}
                className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
              >
                {showEditor ? 'Editor einklappen' : 'Text bearbeiten'}
              </button>
            </div>

            {showEditor && (
              <div className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="edit-subject" className={labelClass}>
                      Betreffzeile
                    </label>
                    <input
                      id="edit-subject"
                      type="text"
                      value={letter.subject}
                      onChange={(e) => onLetterChange({ ...letter, subject: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-salutation" className={labelClass}>
                      Anrede
                    </label>
                    <input
                      id="edit-salutation"
                      type="text"
                      value={letter.salutation}
                      onChange={(e) =>
                        onLetterChange({ ...letter, salutation: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="edit-body" className={labelClass}>
                    Brieftext (Hauptteil)
                  </label>
                  <textarea
                    id="edit-body"
                    rows={8}
                    value={letter.bodyText}
                    onChange={(e) => onLetterChange({ ...letter, bodyText: e.target.value })}
                    className={`${inputClass} leading-relaxed`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="edit-closing" className={labelClass}>
                      Grußformel
                    </label>
                    <input
                      id="edit-closing"
                      type="text"
                      value={letter.closing}
                      onChange={(e) => onLetterChange({ ...letter, closing: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-attachments" className={labelClass}>
                      Anlagenzeile
                    </label>
                    <input
                      id="edit-attachments"
                      type="text"
                      value={letter.attachmentsLabel}
                      onChange={(e) =>
                        onLetterChange({ ...letter, attachmentsLabel: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Live DIN-5008 A4 Preview */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5 px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                DIN-5008-Briefvorschau · DIN A4
              </span>
              <span className="text-[11px] text-slate-500">
                Absender · Empfänger · Datum · Betreff · Hauptteil · Unterschrift
              </span>
            </div>

            <CoverLetterPreviewSheet
              letter={letter}
              templateId={cvData.theme}
              photoDataUrl={cvData.photoDataUrl}
              photoFrame={cvData.photoFrame}
              showPhoto={input.showPhotoInHeader}
            />
          </div>

          {/* Practical Tips */}
          {letter.tipsDe.length > 0 && (
            <aside className="rounded-xl bg-white border border-slate-200 p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Bewerbungstipps für Deutschland
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                {letter.tipsDe.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
