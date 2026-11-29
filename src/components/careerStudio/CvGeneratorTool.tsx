import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Camera,
  Check,
  Eraser,
  GraduationCap,
  Languages,
  Palette,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import {
  CvData,
  CvGoalType,
  CvThemeId,
} from '../../types/careerStudio';
import {
  CV_GOAL_META,
  CV_SKILL_PRESETS,
  CV_THEME_META,
  createDefaultCvData,
  createEmptyCvData,
  createEntryId,
  validateCvPhotoFile,
} from '../../utils/careerStudioEngine';
import { CvPreviewSheet } from './CvPreviewSheet';

interface CvGeneratorToolProps {
  cvData: CvData;
  onChange: (next: CvData) => void;
  onPrintCv: () => void;
  onSwitchToCoverLetter: () => void;
  prefill?: { fullName?: string; email?: string };
}

type CvStepId = 1 | 2 | 3 | 4 | 5;

const STEPS: { id: CvStepId; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 1, label: 'Ziel & Persönliche Daten', shortLabel: '1. Profil', icon: User },
  { id: 2, label: 'Schulbildung & Studium', shortLabel: '2. Bildung', icon: GraduationCap },
  { id: 3, label: 'Erfahrung & Praktika', shortLabel: '3. Erfahrung', icon: Briefcase },
  { id: 4, label: 'Sprachkenntnisse', shortLabel: '4. Sprachen', icon: Languages },
  { id: 5, label: 'Stärken & Design', shortLabel: '5. Design', icon: Palette },
];

export const CvGeneratorTool: React.FC<CvGeneratorToolProps> = ({
  cvData,
  onChange,
  onPrintCv,
  onSwitchToCoverLetter,
  prefill,
}) => {
  const [step, setStep] = useState<CvStepId>(1);
  const [mobilePane, setMobilePane] = useState<'form' | 'preview'>('form');
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [customSkill, setCustomSkill] = useState('');
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const updateField = <K extends keyof CvData>(key: K, value: CvData[K]) => {
    onChange({ ...cvData, [key]: value });
  };

  const handleGoalChange = (goal: CvGoalType) => {
    const prevDefault = CV_GOAL_META[cvData.goal]?.defaultTargetTitle;
    const shouldReplaceTitle =
      !cvData.targetTitle.trim() || cvData.targetTitle.trim() === prevDefault;
    onChange({
      ...cvData,
      goal,
      targetTitle: shouldReplaceTitle
        ? CV_GOAL_META[goal].defaultTargetTitle
        : cvData.targetTitle,
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateCvPhotoFile({ type: file.type, size: file.size });
    if (!check.valid) {
      setPhotoError(check.error || 'Ungültige Bilddatei.');
      e.target.value = '';
      return;
    }

    setPhotoError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoDataUrl', reader.result);
      }
    };
    reader.onerror = () => {
      setPhotoError('Das Foto konnte nicht gelesen werden. Bitte versuchen Sie es erneut.');
    };
    reader.readAsDataURL(file);
  };

  const handleAddEducation = () => {
    updateField('education', [
      ...cvData.education,
      {
        id: createEntryId('edu'),
        degree: '',
        institution: '',
        location: '',
        period: '',
        details: '',
      },
    ]);
  };

  const handleUpdateEducation = (
    id: string,
    field: 'degree' | 'institution' | 'location' | 'period' | 'details',
    value: string
  ) => {
    updateField(
      'education',
      cvData.education.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveEducation = (id: string) => {
    updateField(
      'education',
      cvData.education.filter((item) => item.id !== id)
    );
  };

  const handleAddExperience = () => {
    updateField('experience', [
      ...cvData.experience,
      {
        id: createEntryId('exp'),
        role: '',
        organization: '',
        location: '',
        period: '',
        details: '',
      },
    ]);
  };

  const handleUpdateExperience = (
    id: string,
    field: 'role' | 'organization' | 'location' | 'period' | 'details',
    value: string
  ) => {
    updateField(
      'experience',
      cvData.experience.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveExperience = (id: string) => {
    updateField(
      'experience',
      cvData.experience.filter((item) => item.id !== id)
    );
  };

  const handleAddLanguage = () => {
    updateField('languages', [
      ...cvData.languages,
      { id: createEntryId('lang'), language: '', level: '' },
    ]);
  };

  const handleUpdateLanguage = (id: string, field: 'language' | 'level', value: string) => {
    updateField(
      'languages',
      cvData.languages.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveLanguage = (id: string) => {
    updateField(
      'languages',
      cvData.languages.filter((item) => item.id !== id)
    );
  };

  const handleToggleSkillPreset = (skill: string) => {
    const exists = cvData.skills.includes(skill);
    if (exists) {
      updateField(
        'skills',
        cvData.skills.filter((s) => s !== skill)
      );
    } else {
      updateField('skills', [...cvData.skills, skill]);
    }
  };

  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customSkill.trim();
    if (!cleaned) return;
    if (!cvData.skills.includes(cleaned)) {
      updateField('skills', [...cvData.skills, cleaned]);
    }
    setCustomSkill('');
  };

  const handleRemoveSkill = (skill: string) => {
    updateField(
      'skills',
      cvData.skills.filter((s) => s !== skill)
    );
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1426] focus:outline-none focus:ring-2 focus:ring-[#0B1426]/15 transition-colors';
  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';

  return (
    <div className="space-y-5" data-testid="cv-generator-workspace">
      {/* Top Action & Theme Bar */}
      <div className="rounded-xl bg-white border border-slate-200 px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            className="text-lg font-bold text-slate-900"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Interaktiver deutscher Lebenslauf-Generator
          </h2>
          <p className="text-xs text-slate-500">
            Tabellarischer CV nach deutschem Standard – Änderungen erscheinen sofort in der Live-Vorschau.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(createDefaultCvData(prefill))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Muster laden</span>
          </button>

          <button
            type="button"
            onClick={() => onChange(createEmptyCvData(prefill))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Neu beginnen</span>
          </button>

          <button
            type="button"
            onClick={onPrintCv}
            data-testid="cv-print-pdf-btn"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1426] hover:bg-slate-800 text-white px-4 py-2 text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
            <span>Lebenslauf als PDF speichern / drucken</span>
          </button>
        </div>
      </div>

      {/* Mobile View Switcher (Formular | Live-Vorschau) */}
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
          Formular ausfüllen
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
          Live-Vorschau (DIN A4)
        </button>
      </div>

      {/* Main Split Grid: Left Stepper Form | Right Sticky DIN-A4 Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Step-by-Step Form */}
        <div
          className={`lg:col-span-6 space-y-4 ${mobilePane === 'preview' ? 'hidden lg:block' : 'block'}`}
        >
          {/* Stepper Navigation */}
          <nav
            aria-label="Schritte im Lebenslauf-Generator"
            className="rounded-xl bg-white border border-slate-200 p-2 grid grid-cols-5 gap-1"
          >
            {STEPS.map((s) => {
              const Icon = s.icon;
              const active = step === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  aria-current={active ? 'step' : undefined}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 rounded-lg px-2 py-2.5 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B1426] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{s.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Step Card */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Schritt {step} von 5
                </p>
                <h3
                  className="text-base sm:text-lg font-bold text-slate-900"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {STEPS.find((s) => s.id === step)?.label}
                </h3>
              </div>
            </div>

            {/* STEP 1: Ziel & Persönliche Daten + Foto */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <span className={labelClass}>Ziel der Bewerbung</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(Object.keys(CV_GOAL_META) as CvGoalType[]).map((goalKey) => {
                      const active = cvData.goal === goalKey;
                      return (
                        <button
                          key={goalKey}
                          type="button"
                          onClick={() => handleGoalChange(goalKey)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0B1426] bg-[#0B1426] text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {CV_GOAL_META[goalKey].shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="cv-target-title" className={labelClass}>
                    Überschrift / Zielposition im Lebenslauf
                  </label>
                  <input
                    id="cv-target-title"
                    type="text"
                    value={cvData.targetTitle}
                    onChange={(e) => updateField('targetTitle', e.target.value)}
                    placeholder="z. B. Bewerbung um einen Ausbildungsplatz als Pflegefachmann"
                    className={inputClass}
                  />
                </div>

                {/* Optional Photo Upload */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {cvData.photoDataUrl ? (
                        <img
                          src={cvData.photoDataUrl}
                          alt="Vorschau Bewerbungsfoto"
                          className="w-12 h-15 object-cover rounded-lg border border-slate-300 bg-white"
                        />
                      ) : (
                        <div className="w-12 h-14 rounded-lg border border-dashed border-slate-300 bg-white flex items-center justify-center text-slate-400">
                          <Camera className="w-5 h-5" aria-hidden="true" />
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          Optionales Bewerbungsfoto (oben rechts)
                        </p>
                        <p className="text-[11px] text-slate-500">
                          JPG, PNG oder WebP (max. 4 MB) – bleibt privat in Ihrem Browser.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhotoUpload}
                        className="hidden"
                        aria-label="Bewerbungsfoto hochladen"
                      />
                      <button
                        type="button"
                        onClick={() => photoInputRef.current?.click()}
                        className="rounded-lg border border-slate-300 bg-white hover:bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
                      >
                        {cvData.photoDataUrl ? 'Foto ändern' : 'Foto hochladen'}
                      </button>
                      {cvData.photoDataUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            updateField('photoDataUrl', null);
                            if (photoInputRef.current) photoInputRef.current.value = '';
                          }}
                          className="rounded-lg border border-red-200 bg-white hover:bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition-colors cursor-pointer"
                        >
                          Entfernen
                        </button>
                      )}
                    </div>
                  </div>
                  {photoError && (
                    <p className="mt-2 text-xs font-medium text-red-700" role="alert">
                      {photoError}
                    </p>
                  )}
                </div>

                {/* Personal Data Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="cv-fullname" className={labelClass}>
                      Vor- und Nachname
                    </label>
                    <input
                      id="cv-fullname"
                      type="text"
                      value={cvData.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="z. B. Youssef El Mansouri"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cv-street" className={labelClass}>
                      Straße &amp; Hausnummer
                    </label>
                    <input
                      id="cv-street"
                      type="text"
                      value={cvData.streetAddress}
                      onChange={(e) => updateField('streetAddress', e.target.value)}
                      placeholder="z. B. Rue Mohammed V, Nr. 42"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cv-city" className={labelClass}>
                      PLZ, Ort &amp; Land
                    </label>
                    <input
                      id="cv-city"
                      type="text"
                      value={cvData.postalCity}
                      onChange={(e) => updateField('postalCity', e.target.value)}
                      placeholder="z. B. 20000 Casablanca, Marokko"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cv-phone" className={labelClass}>
                      Telefon / WhatsApp
                    </label>
                    <input
                      id="cv-phone"
                      type="tel"
                      value={cvData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+212 6 12 34 56 78"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cv-email" className={labelClass}>
                      E-Mail-Adresse
                    </label>
                    <input
                      id="cv-email"
                      type="email"
                      value={cvData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="vorname.nachname@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cv-birthdate" className={labelClass}>
                      Geburtsdatum
                    </label>
                    <input
                      id="cv-birthdate"
                      type="text"
                      value={cvData.birthDate}
                      onChange={(e) => updateField('birthDate', e.target.value)}
                      placeholder="TT.MM.JJJJ (z. B. 14.05.2002)"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cv-birthplace" className={labelClass}>
                      Geburtsort
                    </label>
                    <input
                      id="cv-birthplace"
                      type="text"
                      value={cvData.birthPlace}
                      onChange={(e) => updateField('birthPlace', e.target.value)}
                      placeholder="z. B. Casablanca"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cv-nationality" className={labelClass}>
                      Staatsangehörigkeit
                    </label>
                    <input
                      id="cv-nationality"
                      type="text"
                      value={cvData.nationality}
                      onChange={(e) => updateField('nationality', e.target.value)}
                      placeholder="z. B. Marokkanisch"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cv-signature-city" className={labelClass}>
                      Ort für Unterschrift
                    </label>
                    <input
                      id="cv-signature-city"
                      type="text"
                      value={cvData.signatureCity}
                      onChange={(e) => updateField('signatureCity', e.target.value)}
                      placeholder="z. B. Casablanca"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Schulbildung & Studium */}
            {step === 2 && (
              <div className="space-y-4">
                <p className="text-xs text-slate-600">
                  Beginnen Sie nach deutschem Standard immer mit dem neuesten Abschluss oder Sprachkurs (antichronologisch).
                </p>

                {cvData.education.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700">
                        Station {idx + 1}
                      </span>
                      {cvData.education.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveEducation(entry.id)}
                          aria-label={`Schulbildung Station ${idx + 1} entfernen`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Entfernen</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label htmlFor={`edu-deg-${entry.id}`} className={labelClass}>
                          Abschluss / Studium / Sprachkurs
                        </label>
                        <input
                          id={`edu-deg-${entry.id}`}
                          type="text"
                          value={entry.degree}
                          onChange={(e) =>
                            handleUpdateEducation(entry.id, 'degree', e.target.value)
                          }
                          placeholder="z. B. Allgemeine Hochschulreife (Baccalauréat)"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor={`edu-inst-${entry.id}`} className={labelClass}>
                          Schule / Universität / Institut
                        </label>
                        <input
                          id={`edu-inst-${entry.id}`}
                          type="text"
                          value={entry.institution}
                          onChange={(e) =>
                            handleUpdateEducation(entry.id, 'institution', e.target.value)
                          }
                          placeholder="z. B. Lycée Ibn Sina"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor={`edu-period-${entry.id}`} className={labelClass}>
                          Zeitraum
                        </label>
                        <input
                          id={`edu-period-${entry.id}`}
                          type="text"
                          value={entry.period}
                          onChange={(e) =>
                            handleUpdateEducation(entry.id, 'period', e.target.value)
                          }
                          placeholder="z. B. 09/2018 – 06/2021"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor={`edu-loc-${entry.id}`} className={labelClass}>
                          Ort (optional)
                        </label>
                        <input
                          id={`edu-loc-${entry.id}`}
                          type="text"
                          value={entry.location}
                          onChange={(e) =>
                            handleUpdateEducation(entry.id, 'location', e.target.value)
                          }
                          placeholder="z. B. Casablanca"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor={`edu-det-${entry.id}`} className={labelClass}>
                          Schwerpunkte / Details (optional)
                        </label>
                        <input
                          id={`edu-det-${entry.id}`}
                          type="text"
                          value={entry.details}
                          onChange={(e) =>
                            handleUpdateEducation(entry.id, 'details', e.target.value)
                          }
                          placeholder="z. B. Schwerpunkte: Biologie & Sprachen"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddEducation}
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 hover:border-[#0B1426] bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:text-[#0B1426] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Weitere Schulbildung / Studium hinzufügen</span>
                </button>
              </div>
            )}

            {/* STEP 3: Berufserfahrung / Praktika / Ehrenamt */}
            {step === 3 && (
              <div className="space-y-4">
                <p className="text-xs text-slate-600">
                  Tragen Sie Praktika, Nebenjobs, Berufserfahrung oder ehrenamtliches Engagement ein.
                </p>

                {cvData.experience.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700">
                        Erfahrung {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveExperience(entry.id)}
                        aria-label={`Berufserfahrung ${idx + 1} entfernen`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Entfernen</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label htmlFor={`exp-role-${entry.id}`} className={labelClass}>
                          Tätigkeit / Position
                        </label>
                        <input
                          id={`exp-role-${entry.id}`}
                          type="text"
                          value={entry.role}
                          onChange={(e) =>
                            handleUpdateExperience(entry.id, 'role', e.target.value)
                          }
                          placeholder="z. B. Praktikant in der Patientenbetreuung"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor={`exp-org-${entry.id}`} className={labelClass}>
                          Einrichtung / Firma / Verein
                        </label>
                        <input
                          id={`exp-org-${entry.id}`}
                          type="text"
                          value={entry.organization}
                          onChange={(e) =>
                            handleUpdateExperience(entry.id, 'organization', e.target.value)
                          }
                          placeholder="z. B. Clinique Al Amal"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor={`exp-period-${entry.id}`} className={labelClass}>
                          Zeitraum
                        </label>
                        <input
                          id={`exp-period-${entry.id}`}
                          type="text"
                          value={entry.period}
                          onChange={(e) =>
                            handleUpdateExperience(entry.id, 'period', e.target.value)
                          }
                          placeholder="z. B. 03/2024 – 08/2024"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor={`exp-loc-${entry.id}`} className={labelClass}>
                          Ort (optional)
                        </label>
                        <input
                          id={`exp-loc-${entry.id}`}
                          type="text"
                          value={entry.location}
                          onChange={(e) =>
                            handleUpdateExperience(entry.id, 'location', e.target.value)
                          }
                          placeholder="z. B. Casablanca"
                          className={inputClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor={`exp-det-${entry.id}`} className={labelClass}>
                          Wichtigste Aufgaben (kurz &amp; konkret)
                        </label>
                        <textarea
                          id={`exp-det-${entry.id}`}
                          rows={2}
                          value={entry.details}
                          onChange={(e) =>
                            handleUpdateExperience(entry.id, 'details', e.target.value)
                          }
                          placeholder="z. B. Unterstützung bei der Grundpflege, Begleitung von Patienten und Teamarbeit"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 hover:border-[#0B1426] bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:text-[#0B1426] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Weitere Erfahrung / Praktikum hinzufügen</span>
                </button>
              </div>
            )}

            {/* STEP 4: Sprachkenntnisse */}
            {step === 4 && (
              <div className="space-y-4">
                <p className="text-xs text-slate-600">
                  Geben Sie Ihre Sprachkenntnisse mit offiziellem GER-Niveau oder Zertifikat an (z. B. Arabisch: Muttersprache, Deutsch: telc B2, Französisch: Fließend).
                </p>

                <div className="space-y-3">
                  {cvData.languages.map((entry, idx) => (
                    <div
                      key={entry.id}
                      className="grid grid-cols-1 sm:grid-cols-[1fr_1.4fr_auto] gap-2.5 items-end rounded-xl border border-slate-200 bg-slate-50/60 p-3.5"
                    >
                      <div>
                        <label htmlFor={`lang-name-${entry.id}`} className={labelClass}>
                          Sprache
                        </label>
                        <input
                          id={`lang-name-${entry.id}`}
                          type="text"
                          value={entry.language}
                          onChange={(e) =>
                            handleUpdateLanguage(entry.id, 'language', e.target.value)
                          }
                          placeholder="z. B. Deutsch"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor={`lang-lvl-${entry.id}`} className={labelClass}>
                          Niveau / Zertifikat
                        </label>
                        <input
                          id={`lang-lvl-${entry.id}`}
                          type="text"
                          value={entry.level}
                          onChange={(e) =>
                            handleUpdateLanguage(entry.id, 'level', e.target.value)
                          }
                          placeholder="z. B. telc B2 / Muttersprache / Fließend"
                          className={inputClass}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveLanguage(entry.id)}
                        aria-label={`Sprache ${idx + 1} entfernen`}
                        className="rounded-lg border border-red-200 bg-white hover:bg-red-50 p-2.5 text-red-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAddLanguage}
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 hover:border-[#0B1426] bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:text-[#0B1426] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Weitere Sprache hinzufügen</span>
                </button>
              </div>
            )}

            {/* STEP 5: Besondere Kenntnisse, Design-Auswahl & PDF Export */}
            {step === 5 && (
              <div className="space-y-6">
                {/* Skills */}
                <div className="space-y-3">
                  <span className={labelClass}>Besondere Kenntnisse &amp; Stärken</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CV_SKILL_PRESETS.map((preset) => {
                      const selected = cvData.skills.includes(preset);
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleToggleSkillPreset(preset)}
                          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#0B1426] bg-[#0B1426] text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <Check
                            className={`w-3.5 h-3.5 shrink-0 ${selected ? 'text-[#FBBF24]' : 'text-slate-300'}`}
                            aria-hidden="true"
                          />
                          <span>{preset}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Custom skill add */}
                  <form onSubmit={handleAddCustomSkill} className="flex gap-2 pt-1">
                    <label htmlFor="cv-custom-skill" className="sr-only">
                      Eigene Kenntnis oder Stärke hinzufügen
                    </label>
                    <input
                      id="cv-custom-skill"
                      type="text"
                      value={customSkill}
                      onChange={(e) => setCustomSkill(e.target.value)}
                      placeholder="Eigene Stärke hinzufügen (z. B. Erste-Hilfe-Kurs, CAD, SAP)..."
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      Hinzufügen
                    </button>
                  </form>

                  {/* Active custom skills list */}
                  {cvData.skills.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-2">
                      {cvData.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
                        >
                          <span>{skill}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(skill)}
                            aria-label={`Kenntnis ${skill} entfernen`}
                            className="text-slate-400 hover:text-red-700 cursor-pointer"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2 Selectable Color Themes */}
                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <span className={labelClass}>Farbdesign für Ihren Lebenslauf wählen</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(Object.keys(CV_THEME_META) as CvThemeId[]).map((themeKey) => {
                      const t = CV_THEME_META[themeKey];
                      const active = cvData.theme === themeKey;
                      return (
                        <button
                          key={themeKey}
                          type="button"
                          onClick={() => updateField('theme', themeKey)}
                          data-testid={`cv-theme-${themeKey}`}
                          className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0B1426] bg-slate-50 ring-2 ring-[#0B1426]/15'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-4 h-4 rounded-sm border border-black/10"
                                style={{ backgroundColor: t.primaryHex }}
                                aria-hidden="true"
                              />
                              <span
                                className="w-4 h-4 rounded-sm border border-black/10"
                                style={{ backgroundColor: t.accentHex }}
                                aria-hidden="true"
                              />
                              <span className="text-xs font-bold text-slate-900">
                                {t.label}
                              </span>
                            </div>
                            {active && (
                              <Check className="w-4 h-4 text-[#0B1426]" aria-hidden="true" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 leading-snug">
                            {t.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Final Export & Next Step */}
                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={onPrintCv}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1426] hover:bg-slate-800 text-white font-semibold px-4 py-3 text-sm transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
                    <span>Lebenslauf als PDF speichern / drucken</span>
                  </button>

                  <button
                    type="button"
                    onClick={onSwitchToCoverLetter}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0F766E] bg-white hover:bg-teal-50 text-[#0F766E] font-semibold px-4 py-3 text-sm transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Passenden Motivationsbrief schreiben</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step Footer Controls */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep((prev) => (prev > 1 ? ((prev - 1) as CvStepId) : prev))}
                disabled={step === 1}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Zurück</span>
              </button>

              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => setStep((prev) => (prev < 5 ? ((prev + 1) as CvStepId) : prev))}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426] hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <span>Weiter</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : (
                <span className="text-xs font-medium text-emerald-700">
                  Lebenslauf bereit für den PDF-Druck
                </span>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Live DIN-A4 CV Preview */}
        <div
          className={`lg:col-span-6 lg:sticky lg:top-6 space-y-3 ${
            mobilePane === 'form' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Live-Vorschau · DIN A4
            </span>

            {/* Quick Theme Toggle right above preview */}
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                aria-pressed={cvData.theme === 'classic-navy'}
                onClick={() => updateField('theme', 'classic-navy')}
                className={`rounded-md px-2.5 py-1 cursor-pointer ${
                  cvData.theme === 'classic-navy'
                    ? 'bg-[#142648] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Klassisch Dunkelblau
              </button>
              <button
                type="button"
                aria-pressed={cvData.theme === 'modern-anthracite-green'}
                onClick={() => updateField('theme', 'modern-anthracite-green')}
                className={`rounded-md px-2.5 py-1 cursor-pointer ${
                  cvData.theme === 'modern-anthracite-green'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Modern Anthrazit/Grün
              </button>
            </div>
          </div>

          <CvPreviewSheet data={cvData} />
        </div>
      </div>
    </div>
  );
};
