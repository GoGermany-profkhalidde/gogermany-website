import {
  AlertCircle,
  Award,
  Calculator,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Globe2,
  ShieldAlert,
} from 'lucide-react';
import { useState } from 'react';
import {
  ANERKENNUNG_STEPS,
  MOROCCO_EMBASSY_GUIDE,
  VISA_CATEGORY_GUIDES,
} from '../../data/deutschland/visumAndLifeData';
import type {
  ChancenkarteInput,
  DeutschlandLang,
} from '../../types/deutschlandCenter';
import {
  computeChancenkartePoints,
  computeVisaChecklistProgress,
  sanitizeExternalUrl,
} from '../../utils/deutschlandEngine';

interface VisumAndAnerkennungViewProps {
  mode: 'visum' | 'anerkennung' | 'chancenkarte';
  lang: DeutschlandLang;
  checkedVisaDocs: string[];
  onToggleVisaDoc: (docId: string) => void;
  onJumpToMotivation: (purpose: string) => void;
}

export function VisumAndAnerkennungView({
  mode,
  lang,
  checkedVisaDocs,
  onToggleVisaDoc,
  onJumpToMotivation,
}: VisumAndAnerkennungViewProps) {
  const [selectedVisaId, setSelectedVisaId] = useState(VISA_CATEGORY_GUIDES[0].id);

  // Interactive § 20a Chancenkarte state
  const [ckInput, setCkInput] = useState<ChancenkarteInput>({
    hasBasicRequirement: true,
    hasLanguageBasic: true,
    hasFinancialMeans: true,
    partialRecognition: false,
    germanLevel: 'B1',
    englishC1: false,
    workExperienceYears: '2to4',
    ageGroup: 'under35',
    priorStayGermany6Months: false,
    shortageOccupation: true,
    partnerQualifies: false,
  });

  if (mode === 'anerkennung') {
    return (
      <section aria-labelledby="anerkennung-heading" className="space-y-6">
        <div className="border-b border-slate-200 pb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
            anabin · ZAB · IHK FOSA · HWK · Approbation · § 16d AufenthG
          </p>
          <h2 id="anerkennung-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
            {lang === 'ar'
              ? 'معادلة الشهادات الأجنبية في ألمانيا'
              : 'Anerkennung ausländischer Abschlüsse'}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
            {lang === 'ar'
              ? 'خطوات واضحة لفحص ومعادلة الشهادات الجامعية والمهنية في ألمانيا عبر الهيئات الرسمية.'
              : 'Strukturierter Leitfaden zur Prüfung und Anerkennung von Berufs- und Hochschulabschlüssen in Deutschland.'}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ANERKENNUNG_STEPS.map((item) => (
            <div key={item.step} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#111E36] text-sm font-bold text-white">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#111E36]">{item.titleDe}</h3>
                  <p className="text-xs text-slate-500" dir="rtl">
                    {item.titleAr}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{item.descriptionDe}</p>
              <a
                href={item.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111E36] hover:underline"
              >
                {item.officialLabel}
                <ExternalLink className="h-3.5 w-3.5 text-[#B8860B]" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-[#111E36]">
                Tipp für Gesundheitsberufe (Pflege, Arzt, Apotheker) & Handwerk
              </h3>
              <p className="mt-1">
                Sammle frühzeitig detaillierte Fächer- und Stundenübersichten (Curriculum) sowie
                Arbeitszeugnisse mit Tätigkeitsbeschreibung – das beschleunigt die Gleichwertigkeitsprüfung erheblich.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onJumpToMotivation('Anerkennung meines ausländischen Berufsabschlusses')}
              className="whitespace-nowrap rounded-lg bg-[#111E36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1B2B4B]"
            >
              Begleitschreiben erstellen
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (mode === 'chancenkarte') {
    const result = computeChancenkartePoints(ckInput);

    return (
      <section aria-labelledby="chancenkarte-heading" className="space-y-6">
        <div className="border-b border-slate-200 pb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
            § 20a & § 20b AufenthG · Unverbindliche Orientierung
          </p>
          <h2 id="chancenkarte-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
            {lang === 'ar'
              ? 'بطاقة الفرص وحاسبة النقاط (§ 20a)'
              : 'Chancenkarte & interaktiver Punkterechner'}
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
            Prüfe unverbindlich, ob du die Grundvoraussetzungen und mindestens 6 Punkte für die
            deutsche Chancenkarte zur Arbeitsplatzsuche erreichst.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Controls */}
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
            <div>
              <h3 className="text-base font-bold text-[#111E36]">
                1. Pflicht-Grundvoraussetzungen (müssen alle erfüllt sein)
              </h3>
              <div className="mt-3 space-y-2.5 text-sm">
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={ckInput.hasBasicRequirement}
                    onChange={(e) =>
                      setCkInput((p) => ({ ...p, hasBasicRequirement: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#111E36]"
                  />
                  <span>
                    Mindestens 2-jährige staatlich anerkannte Berufsausbildung ODER anerkannter
                    Hochschulabschluss im Herkunftsland
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={ckInput.hasLanguageBasic}
                    onChange={(e) =>
                      setCkInput((p) => ({ ...p, hasLanguageBasic: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#111E36]"
                  />
                  <span>Sprachnachweis: Deutsch mindestens A1 ODER Englisch mindestens B2</span>
                </label>
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={ckInput.hasFinancialMeans}
                    onChange={(e) =>
                      setCkInput((p) => ({ ...p, hasFinancialMeans: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#111E36]"
                  />
                  <span>
                    Gesicherter Lebensunterhalt (z. B. Sperrkonto, Verpflichtungserklärung oder
                    Nebenjobvertrag)
                  </span>
                </label>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h3 className="text-base font-bold text-[#111E36]">
                2. Punkte-Kriterien (mindestens 6 Punkte erforderlich)
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ck-german" className="block text-xs font-semibold text-slate-600">
                    Deutschkenntnisse
                  </label>
                  <select
                    id="ck-german"
                    value={ckInput.germanLevel}
                    onChange={(e) =>
                      setCkInput((p) => ({
                        ...p,
                        germanLevel: e.target.value as ChancenkarteInput['germanLevel'],
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="none">Kein Deutsch / unter A2 (0 Pkt.)</option>
                    <option value="A1">A1 (Grundvoraussetzung, 0 Zusatzpkt.)</option>
                    <option value="A2">A2 (+1 Punkt)</option>
                    <option value="B1">B1 (+2 Punkte)</option>
                    <option value="B2plus">B2 oder höher (+3 Punkte)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ck-exp" className="block text-xs font-semibold text-slate-600">
                    Qualifizierte Berufserfahrung
                  </label>
                  <select
                    id="ck-exp"
                    value={ckInput.workExperienceYears}
                    onChange={(e) =>
                      setCkInput((p) => ({
                        ...p,
                        workExperienceYears: e.target.value as ChancenkarteInput['workExperienceYears'],
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="lt2">Unter 2 Jahre (0 Punkte)</option>
                    <option value="2to4">Mind. 2 Jahre in den letzten 5 Jahren (+2 Punkte)</option>
                    <option value="5plus">Mind. 5 Jahre in den letzten 7 Jahren (+3 Punkte)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ck-age" className="block text-xs font-semibold text-slate-600">
                    Alter bei Antragstellung
                  </label>
                  <select
                    id="ck-age"
                    value={ckInput.ageGroup}
                    onChange={(e) =>
                      setCkInput((p) => ({
                        ...p,
                        ageGroup: e.target.value as ChancenkarteInput['ageGroup'],
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="under35">Bis 35 Jahre (+2 Punkte)</option>
                    <option value="35to40">Über 35 bis 40 Jahre (+1 Punkt)</option>
                    <option value="over40">Über 40 Jahre (0 Punkte)</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-sm">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={ckInput.partialRecognition}
                    onChange={(e) =>
                      setCkInput((p) => ({ ...p, partialRecognition: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#111E36]"
                  />
                  <span>Teilweise Anerkennung / Defizitbescheid vorhanden (+4 Punkte)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={ckInput.englishC1}
                    onChange={(e) => setCkInput((p) => ({ ...p, englishC1: e.target.checked }))}
                    className="h-4 w-4 rounded border-slate-300 text-[#111E36]"
                  />
                  <span>Englischkenntnisse mindestens C1 (+1 Punkt)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={ckInput.shortageOccupation}
                    onChange={(e) =>
                      setCkInput((p) => ({ ...p, shortageOccupation: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#111E36]"
                  />
                  <span>Qualifikation in einem Engpassberuf (z. B. Pflege, IT, MINT, Handwerk) (+1 Punkt)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={ckInput.priorStayGermany6Months}
                    onChange={(e) =>
                      setCkInput((p) => ({ ...p, priorStayGermany6Months: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#111E36]"
                  />
                  <span>Voraufenthalt in Deutschland mind. 6 Monate in den letzten 5 Jahren (+1 Punkt)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={ckInput.partnerQualifies}
                    onChange={(e) =>
                      setCkInput((p) => ({ ...p, partnerQualifies: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-[#111E36]"
                  />
                  <span>Ehe- oder Lebenspartner beantragt ebenfalls die Chancenkarte (+1 Punkt)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Score Output */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <Calculator className="h-4 w-4 text-[#B8860B]" aria-hidden="true" />
                  Dein Ergebnis (unverbindlich)
                </span>
                <Award className="h-5 w-5 text-[#B8860B]" aria-hidden="true" />
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span
                  data-testid="chancenkarte-points-total"
                  className="text-4xl font-extrabold text-[#111E36]"
                >
                  {result.points}
                </span>
                <span className="text-sm font-medium text-slate-500">/ mindestens 6 Punkte</span>
              </div>

              <div
                className={`mt-4 rounded-lg border p-3.5 text-sm ${
                  result.reachesSixPoints
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-amber-200 bg-amber-50 text-amber-950'
                }`}
              >
                {result.reachesSixPoints ? (
                  <p className="font-semibold">
                    Grundvoraussetzungen und 6-Punkte-Schwelle sind nach deiner Angabe erreicht.
                  </p>
                ) : !result.meetsBasicPrerequisites ? (
                  <p className="font-semibold">
                    Mindestens eine Pflicht-Grundvoraussetzung (Abschluss, A1 Deutsch/B2 Englisch
                    oder Lebensunterhalt) fehlt noch.
                  </p>
                ) : (
                  <p className="font-semibold">
                    Aktuell fehlen noch {Math.max(0, 6 - result.points)} Punkt(e). Ein höheres
                    Deutschzertifikat (B1/B2) ist oft der schnellste Weg zu mehr Punkten.
                  </p>
                )}
              </div>

              {result.breakdown.length > 0 && (
                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700">
                  {result.breakdown.map((b, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-2">
                      <span>{b.labelDe}</span>
                      <span className="font-bold text-[#111E36]">+{b.points}</span>
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
                Wichtiger Hinweis: Dieser Rechner dient ausschließlich der unverbindlichen
                Orientierung gemäß § 20a/§ 20b AufenthG. Die verbindliche Prüfung erfolgt
                ausschließlich durch die zuständige Deutsche Botschaft oder Ausländerbehörde.
              </p>

              <a
                href="https://www.make-it-in-germany.com/de/visum-aufenthalt/arten/chancenkarte-jobsuche"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#111E36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1B2B4B]"
              >
                Offiziellen Self-Check auf Make it in Germany öffnen
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ============================== VISUM UND EINREISE ============================== */
  const activeVisa =
    VISA_CATEGORY_GUIDES.find((v) => v.id === selectedVisaId) || VISA_CATEGORY_GUIDES[0];
  const progress = computeVisaChecklistProgress(activeVisa.checklist, checkedVisaDocs);

  return (
    <section aria-labelledby="visum-heading" className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8860B]">
          {lang === 'ar'
            ? 'تأشيرات ألمانيا · قائمة التحقق من الوثائق · قسم خاص بالمغرب'
            : 'Visumkategorien · Interaktiver Dokumenten-Check · Marokko-Bereich (Rabat)'}
        </p>
        <h2 id="visum-heading" className="mt-1 text-2xl font-bold text-[#111E36] sm:text-3xl">
          {lang === 'ar' ? 'التأشيرة والدخول إلى ألمانيا' : 'Visum und Einreise'}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-600">
          Strukturierte Übersicht aller wichtigen nationalen Visumarten mit interaktivem
          Dokumenten-Check und offiziellen Quellen – ohne erfundene Gebühren oder falsche Garantien.
        </p>
      </div>

      {/* Visa Disclaimer */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B8860B]" aria-hidden="true" />
        <p>
          <strong>Seriositäts- & Aktualitätshinweis:</strong> Visabestimmungen, Gebühren und
          Finanzierungsrichtwerte können sich ändern. Maßgeblich sind stets die aktuellen
          Merkblätter des Auswärtigen Amts und der zuständigen Deutschen Botschaft (z. B. Rabat).
          GoGermany gibt keine Rechtsberatung und keine Visumgarantie.
        </p>
      </div>

      {/* Category Selector */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Visumkategorien">
        {VISA_CATEGORY_GUIDES.map((v) => {
          const active = v.id === activeVisa.id;
          return (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedVisaId(v.id)}
              className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition ${
                active
                  ? 'border-[#111E36] bg-[#111E36] text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              {v.titleDe.split('(')[0].trim()}
            </button>
          );
        })}
      </div>

      {/* Selected Visa Guide + Interactive Document Checklist */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-xs font-semibold text-[#B8860B]">
              Rechtsgrundlage: {activeVisa.legalBasis} · Geprüft: {activeVisa.lastVerified}
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#111E36]">{activeVisa.titleDe}</h3>
            <p className="mt-0.5 text-sm text-slate-600" dir="rtl">
              {activeVisa.titleAr}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              {lang === 'ar' ? activeVisa.summaryAr : activeVisa.summaryDe}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#111E36]">Wichtigste Voraussetzungen</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-slate-700">
              {activeVisa.requirementsDe.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>

          <dl className="grid gap-3 rounded-lg bg-slate-50 p-4 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">Sprachanforderungen</dt>
              <dd className="mt-0.5 text-slate-800">{activeVisa.languageRequirementDe}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">Finanzierungsnachweis</dt>
              <dd className="mt-0.5 text-slate-800">{activeVisa.financialProofDe}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">Krankenversicherung</dt>
              <dd className="mt-0.5 text-slate-800">{activeVisa.insuranceProofDe}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase text-slate-500">Gebührenhinweis</dt>
              <dd className="mt-0.5 text-slate-800">{activeVisa.feesNoteDe}</dd>
            </div>
          </dl>

          <div>
            <h4 className="text-sm font-bold text-[#111E36]">Antragsschritte</h4>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
              {activeVisa.applicationStepsDe.map((st, i) => (
                <li key={i}>{st}</li>
              ))}
            </ol>
          </div>

          {activeVisa.faqs.length > 0 && (
            <div className="border-t border-slate-100 pt-4">
              <h4 className="text-sm font-bold text-[#111E36]">Häufige Fragen</h4>
              <div className="mt-2 space-y-3">
                {activeVisa.faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm">
                    <p className="font-semibold text-[#111E36]">
                      {lang === 'ar' ? faq.qAr : faq.qDe}
                    </p>
                    <p className="mt-1 text-slate-700">{lang === 'ar' ? faq.aAr : faq.aDe}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            {activeVisa.officialContacts.map((c) => {
              const url = sanitizeExternalUrl(c.url);
              if (!url) return null;
              return (
                <a
                  key={c.label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#111E36] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1B2B4B]"
                >
                  {c.label}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => onJumpToMotivation(activeVisa.titleDe)}
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#111E36] hover:bg-slate-50"
            >
              Visum-Motivationsschreiben erstellen
            </button>
          </div>
        </div>

        {/* Interactive Document Checklist */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="inline-flex items-center gap-2 text-base font-bold text-[#111E36]">
                <FileCheck2 className="h-5 w-5 text-[#B8860B]" aria-hidden="true" />
                Interaktiver Dokumenten-Check
              </h3>
              <span
                data-testid="visa-checklist-progress"
                className="text-sm font-bold text-[#111E36]"
              >
                {progress.checkedCount}/{progress.total} ({progress.percent}%)
              </span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-[#111E36] transition-all"
                style={{ width: `${progress.percent}%` }}
              />
            </div>

            <div className="mt-4 space-y-2.5">
              {activeVisa.checklist.map((docItem) => {
                const checked = checkedVisaDocs.includes(docItem.id);
                return (
                  <label
                    key={docItem.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-sm transition ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleVisaDoc(docItem.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#111E36]"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">
                        {lang === 'ar' ? docItem.labelAr : docItem.labelDe}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {docItem.required ? 'Pflichtdokument' : 'Optional / fallabhängig'}
                        {docItem.noteDe ? ` · ${docItem.noteDe}` : ''}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>

            <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
              {progress.missingRequired.length === 0 ? (
                <p className="flex items-center gap-1.5 font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Alle Pflichtdokumente abgehakt! Prüfe vor dem Termin noch einmal das aktuelle
                  Merkblatt der Botschaft.
                </p>
              ) : (
                <p className="flex items-start gap-1.5 text-slate-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>
                    Es fehlen noch <strong>{progress.missingRequired.length}</strong>{' '}
                    Pflichtdokument(e) auf deiner Checkliste.
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Dedicated Morocco / Embassy Rabat Section */}
          <div className="rounded-xl border border-[#111E36]/20 bg-[#111E36] p-5 text-white">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FBBF24]">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              Marokko & Deutschland
            </div>
            <h3 className="mt-1.5 text-lg font-bold">{MOROCCO_EMBASSY_GUIDE.titleDe}</h3>
            <p className="mt-0.5 text-xs text-slate-300" dir="rtl">
              {MOROCCO_EMBASSY_GUIDE.titleAr}
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-slate-200">
              {(lang === 'ar' ? MOROCCO_EMBASSY_GUIDE.pointsAr : MOROCCO_EMBASSY_GUIDE.pointsDe).map(
                (pt, i) => (
                  <li key={i}>{pt}</li>
                )
              )}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={MOROCCO_EMBASSY_GUIDE.embassyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4A017] px-3.5 py-2 text-xs font-bold text-[#0B1426] hover:bg-[#E5B32A]"
              >
                Botschaft Rabat (rabat.diplo.de)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={MOROCCO_EMBASSY_GUIDE.auslandsportalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                Auslandsportal
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
