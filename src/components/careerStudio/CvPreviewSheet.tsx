import React from 'react';
import { CvData, CvTemplateId } from '../../types/careerStudio';
import {
  CV_GOAL_META,
  CV_TEMPLATE_META,
  estimateLanguageProficiencyPercent,
  formatGermanDate,
  normalizeCvTemplateId,
} from '../../utils/careerStudioEngine';

interface CvPreviewSheetProps {
  data: CvData;
  forPrint?: boolean;
}

function ApplicantPhoto({
  data,
  forPrint,
  forceRound = false,
  sizeVariant = 'standard',
  borderClass = 'border-2 border-white/85',
}: {
  data: CvData;
  forPrint: boolean;
  forceRound?: boolean;
  sizeVariant?: 'standard' | 'sidebar' | 'compact';
  borderClass?: string;
}) {
  if (!data.photoDataUrl) return null;
  const isRound = forceRound || data.photoFrame?.shape === 'modern-round';

  let sizeClasses = '';
  if (sizeVariant === 'sidebar') {
    sizeClasses = isRound
      ? forPrint
        ? 'w-[30mm] h-[30mm] rounded-full'
        : 'w-[96px] h-[96px] rounded-full'
      : forPrint
        ? 'w-[32mm] h-[41mm] rounded-md'
        : 'w-[94px] h-[120px] rounded-lg';
  } else if (sizeVariant === 'compact') {
    sizeClasses = isRound
      ? forPrint
        ? 'w-[26mm] h-[26mm] rounded-full'
        : 'w-[74px] h-[74px] rounded-full'
      : forPrint
        ? 'w-[28mm] h-[36mm] rounded-sm'
        : 'w-[70px] h-[90px] rounded-md';
  } else {
    sizeClasses = isRound
      ? forPrint
        ? 'w-[34mm] h-[34mm] rounded-full'
        : 'w-[94px] h-[94px] sm:w-[104px] sm:h-[104px] rounded-full'
      : forPrint
        ? 'w-[35mm] h-[45mm] rounded-md'
        : 'w-[84px] h-[108px] sm:w-[94px] sm:h-[121px] rounded-lg';
  }

  return (
    <div
      data-testid={forPrint ? 'cv-print-photo-frame' : 'cv-preview-photo-frame'}
      data-photo-shape={isRound ? 'modern-round' : 'classic-rect'}
      className={`overflow-hidden shadow-sm bg-white shrink-0 gg-print-avoid-break ${borderClass} ${sizeClasses}`}
    >
      <img
        src={data.photoDataUrl}
        alt={`Bewerbungsfoto von ${data.fullName.trim() || 'Bewerber'}`}
        className="w-full h-full object-cover"
        style={{
          objectPosition: `${data.photoFrame?.offsetX ?? 50}% ${data.photoFrame?.offsetY ?? 50}%`,
          transform: `scale(${data.photoFrame?.zoom ?? 1})`,
          transformOrigin: `${data.photoFrame?.offsetX ?? 50}% ${data.photoFrame?.offsetY ?? 50}%`,
        }}
      />
    </div>
  );
}

export const CvPreviewSheet: React.FC<CvPreviewSheetProps> = ({ data, forPrint = false }) => {
  const templateId: CvTemplateId = normalizeCvTemplateId(data.theme);
  const theme = CV_TEMPLATE_META[templateId];
  const goalMeta = CV_GOAL_META[data.goal] ?? CV_GOAL_META.ausbildung;

  const validEducation = data.education.filter(
    (e) => e.degree.trim() || e.institution.trim() || e.period.trim()
  );
  const validExperience = data.experience.filter(
    (e) => e.role.trim() || e.organization.trim() || e.period.trim()
  );
  const validLanguages = data.languages.filter((l) => l.language.trim() || l.level.trim());
  const validSkills = data.skills.map((s) => s.trim()).filter(Boolean);

  const addressLine = [data.streetAddress.trim(), data.postalCity.trim()]
    .filter(Boolean)
    .join(', ');
  const birthLine = [
    data.birthDate.trim(),
    data.birthPlace.trim() ? `in ${data.birthPlace.trim()}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const todayFormatted = formatGermanDate();
  const signaturePlace =
    data.signatureCity.trim() ||
    data.postalCity.trim().replace(/^\d+\s*/, '').split(',')[0]?.trim() ||
    'Ort';

  const containerClasses = forPrint
    ? 'bg-white text-slate-900 w-full'
    : 'bg-white text-slate-900 w-full rounded-xl border border-slate-200 shadow-md overflow-hidden';

  const baseArticleProps = {
    className: containerClasses,
    'data-testid': forPrint ? 'cv-print-document' : 'cv-live-preview',
    'data-theme': templateId,
    'data-template': templateId,
    style: {
      fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
    },
  };

  // =========================================================================
  // VORLAGE 1: BERLIN MODERN (Zweispaltig: Dunkelblaue Seitenleiste + Zeitachse)
  // =========================================================================
  if (templateId === 'berlin-modern') {
    return (
      <article {...baseArticleProps}>
        <div
          className={
            forPrint
              ? 'grid grid-cols-[34%_66%] min-h-[265mm]'
              : 'grid grid-cols-1 sm:grid-cols-[34%_66%]'
          }
        >
          {/* Left Dark-Navy Sidebar */}
          <aside
            className="text-white px-5 py-6 sm:px-6 sm:py-7 space-y-5"
            style={{ backgroundColor: '#132444' }}
          >
            <div className="flex flex-col items-center text-center gap-3">
              <ApplicantPhoto
                data={data}
                forPrint={forPrint}
                sizeVariant="sidebar"
                borderClass="border-2 border-[#FBBF24]/80"
              />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FBBF24]">
                  Lebenslauf
                </p>
                <h2
                  className="mt-1 text-lg font-bold tracking-tight text-white leading-snug break-words"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {data.fullName.trim() || 'Vorname Nachname'}
                </h2>
              </div>
            </div>

            {/* Contact & Personal Data in Sidebar */}
            <section className="space-y-2 border-t border-white/15 pt-4 gg-print-avoid-break">
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                Kontakt &amp; Profil
              </h3>
              <dl className="space-y-1.5 text-[11.5px] leading-snug text-slate-200">
                {addressLine && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-slate-400">
                      Anschrift
                    </dt>
                    <dd>{addressLine}</dd>
                  </div>
                )}
                {data.phone.trim() && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-slate-400">
                      Telefon / WhatsApp
                    </dt>
                    <dd>{data.phone.trim()}</dd>
                  </div>
                )}
                {data.email.trim() && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-slate-400">E-Mail</dt>
                    <dd className="text-[10.5px] leading-snug break-words">{data.email.trim()}</dd>
                  </div>
                )}
                {birthLine && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-slate-400">Geboren</dt>
                    <dd>{birthLine}</dd>
                  </div>
                )}
                {data.nationality.trim() && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-slate-400">
                      Staatsangehörigkeit
                    </dt>
                    <dd>{data.nationality.trim()}</dd>
                  </div>
                )}
              </dl>
            </section>

            {/* Languages in Sidebar */}
            {validLanguages.length > 0 && (
              <section className="space-y-2 border-t border-white/15 pt-4 gg-print-avoid-break">
                <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                  Sprachkenntnisse
                </h3>
                <ul className="space-y-1.5 text-[11.5px]">
                  {validLanguages.map((item) => (
                    <li key={item.id} className="leading-snug">
                      <p className="font-semibold text-white">{item.language.trim() || 'Sprache'}</p>
                      <p className="text-slate-300 text-[11px]">{item.level.trim() || '—'}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Skills in Sidebar */}
            {validSkills.length > 0 && (
              <section className="space-y-2 border-t border-white/15 pt-4 gg-print-avoid-break">
                <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                  Kompetenzen
                </h3>
                <ul className="space-y-1.5 text-[11px] leading-snug text-slate-200 list-disc pl-3.5">
                  {validSkills.map((skill, idx) => (
                    <li key={`${skill}-${idx}`}>{skill}</li>
                  ))}
                </ul>
              </section>
            )}
          </aside>

          {/* Right White Main Column with Vertical Timelines */}
          <div className="px-6 py-6 sm:px-7 sm:py-7 flex flex-col justify-between gap-6 text-[12.5px] leading-relaxed text-slate-800">
            <div className="space-y-6">
              <header className="border-b-2 border-[#132444] pb-3.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                  {goalMeta.label}
                </p>
                <p
                  className="mt-1 text-base sm:text-lg font-bold text-[#132444] leading-snug"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {data.targetTitle.trim() || goalMeta.defaultTargetTitle}
                </p>
              </header>

              {/* Berufserfahrung Timeline */}
              {validExperience.length > 0 && (
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#132444] mb-3.5">
                    Berufserfahrung, Praktika &amp; Ehrenamt
                  </h3>
                  <div className="relative space-y-4 border-l-2 border-blue-200 pl-4 ml-1">
                    {validExperience.map((item) => (
                      <div key={item.id} className="relative gg-print-avoid-break">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#2563EB]"
                        />
                        <p className="text-[11px] font-bold text-[#2563EB] tabular-nums">
                          {item.period.trim() || 'Zeitraum'}
                        </p>
                        <p className="font-bold text-slate-900 text-[13px]">
                          {item.role.trim() || 'Tätigkeit'}
                        </p>
                        {(item.organization.trim() || item.location.trim()) && (
                          <p className="text-slate-600 font-medium text-[12px]">
                            {[item.organization.trim(), item.location.trim()]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                        {item.details.trim() && (
                          <p className="text-slate-700 text-[12px] mt-1">{item.details.trim()}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Schulbildung & Studium Timeline */}
              {validEducation.length > 0 && (
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#132444] mb-3.5">
                    Schulbildung, Studium &amp; Sprachkurse
                  </h3>
                  <div className="relative space-y-4 border-l-2 border-blue-200 pl-4 ml-1">
                    {validEducation.map((item) => (
                      <div key={item.id} className="relative gg-print-avoid-break">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#132444]"
                        />
                        <p className="text-[11px] font-bold text-[#132444] tabular-nums">
                          {item.period.trim() || 'Zeitraum'}
                        </p>
                        <p className="font-bold text-slate-900 text-[13px]">
                          {item.degree.trim() || 'Abschluss / Lehrgang'}
                        </p>
                        {(item.institution.trim() || item.location.trim()) && (
                          <p className="text-slate-600 font-medium text-[12px]">
                            {[item.institution.trim(), item.location.trim()]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                        {item.details.trim() && (
                          <p className="text-slate-700 text-[12px] mt-1">{item.details.trim()}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <footer className="pt-5 border-t border-slate-200 gg-print-avoid-break">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="text-[12px] text-slate-600 tabular-nums">
                  {signaturePlace}, den {todayFormatted}
                </p>
                <div className="sm:text-right">
                  <div className="w-44 border-b border-slate-400 mb-1" />
                  <p className="text-[11.5px] font-medium text-slate-700">
                    {data.fullName.trim() || 'Unterschrift'}
                  </p>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </article>
    );
  }

  // =========================================================================
  // VORLAGE 2: MÜNCHEN KLASSIK (Zeitlos & Seriös: Weißes DIN-A4, feine Linien)
  // =========================================================================
  if (templateId === 'muenchen-klassik') {
    return (
      <article {...baseArticleProps}>
        <div className="px-7 py-7 sm:px-9 sm:py-8 space-y-6 text-[13px] leading-relaxed text-slate-800">
          {/* Classic White Top Header with Fine Rule & Photo Top-Right */}
          <header className="flex items-start justify-between gap-6 border-b border-slate-300 pb-5">
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                Lebenslauf
              </p>
              <h2
                className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900 leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {data.fullName.trim() || 'Vorname Nachname'}
              </h2>
              <p className="text-xs sm:text-[13.5px] font-medium text-slate-600">
                {data.targetTitle.trim() || goalMeta.defaultTargetTitle}
              </p>
              <div className="pt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-slate-600">
                {addressLine && <span>{addressLine}</span>}
                {data.phone.trim() && <span>Tel.: {data.phone.trim()}</span>}
                {data.email.trim() && <span>{data.email.trim()}</span>}
              </div>
            </div>
            <ApplicantPhoto
              data={data}
              forPrint={forPrint}
              borderClass="border border-slate-300"
            />
          </header>

          {/* Persönliche Daten */}
          <section className="gg-print-avoid-break">
            <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-800 border-b border-slate-300 pb-1 mb-3">
              Persönliche Daten
            </h3>
            <dl className="grid grid-cols-[135px_1fr] sm:grid-cols-[160px_1fr] gap-y-1.5 gap-x-4">
              <dt className="text-slate-500">Name</dt>
              <dd className="font-semibold text-slate-900">{data.fullName.trim() || '—'}</dd>
              {addressLine && (
                <>
                  <dt className="text-slate-500">Anschrift</dt>
                  <dd>{addressLine}</dd>
                </>
              )}
              {data.phone.trim() && (
                <>
                  <dt className="text-slate-500">Telefon / WhatsApp</dt>
                  <dd>{data.phone.trim()}</dd>
                </>
              )}
              {data.email.trim() && (
                <>
                  <dt className="text-slate-500">E-Mail</dt>
                  <dd className="break-all">{data.email.trim()}</dd>
                </>
              )}
              {birthLine && (
                <>
                  <dt className="text-slate-500">Geburtsdatum / -ort</dt>
                  <dd>{birthLine}</dd>
                </>
              )}
              {data.nationality.trim() && (
                <>
                  <dt className="text-slate-500">Staatsangehörigkeit</dt>
                  <dd>{data.nationality.trim()}</dd>
                </>
              )}
            </dl>
          </section>

          {validExperience.length > 0 && (
            <section>
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-800 border-b border-slate-300 pb-1 mb-3">
                Berufserfahrung, Praktika &amp; Ehrenamt
              </h3>
              <div className="space-y-3.5">
                {validExperience.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[135px_1fr] sm:grid-cols-[160px_1fr] gap-x-4 gg-print-avoid-break"
                  >
                    <div className="text-slate-500 text-[12px] pt-0.5 tabular-nums">
                      {item.period.trim() || 'Zeitraum'}
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900">{item.role.trim() || 'Tätigkeit'}</p>
                      {(item.organization.trim() || item.location.trim()) && (
                        <p className="text-slate-600 text-[12.5px]">
                          {[item.organization.trim(), item.location.trim()]
                            .filter(Boolean)
                            .join(', ')}
                        </p>
                      )}
                      {item.details.trim() && (
                        <p className="text-slate-700 text-[12.5px] pt-0.5">{item.details.trim()}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {validEducation.length > 0 && (
            <section>
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-800 border-b border-slate-300 pb-1 mb-3">
                Schulbildung &amp; Studium
              </h3>
              <div className="space-y-3.5">
                {validEducation.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[135px_1fr] sm:grid-cols-[160px_1fr] gap-x-4 gg-print-avoid-break"
                  >
                    <div className="text-slate-500 text-[12px] pt-0.5 tabular-nums">
                      {item.period.trim() || 'Zeitraum'}
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900">
                        {item.degree.trim() || 'Abschluss / Lehrgang'}
                      </p>
                      {(item.institution.trim() || item.location.trim()) && (
                        <p className="text-slate-600 text-[12.5px]">
                          {[item.institution.trim(), item.location.trim()]
                            .filter(Boolean)
                            .join(', ')}
                        </p>
                      )}
                      {item.details.trim() && (
                        <p className="text-slate-700 text-[12.5px] pt-0.5">{item.details.trim()}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {validLanguages.length > 0 && (
            <section className="gg-print-avoid-break">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-800 border-b border-slate-300 pb-1 mb-3">
                Sprachkenntnisse
              </h3>
              <dl className="grid grid-cols-[135px_1fr] sm:grid-cols-[160px_1fr] gap-y-1.5 gap-x-4">
                {validLanguages.map((item) => (
                  <React.Fragment key={item.id}>
                    <dt className="font-semibold text-slate-800">
                      {item.language.trim() || 'Sprache'}
                    </dt>
                    <dd className="text-slate-700">{item.level.trim() || '—'}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </section>
          )}

          {validSkills.length > 0 && (
            <section className="gg-print-avoid-break">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-800 border-b border-slate-300 pb-1 mb-3">
                Besondere Kenntnisse &amp; Stärken
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 list-disc pl-4 text-slate-700">
                {validSkills.map((skill, idx) => (
                  <li key={`${skill}-${idx}`} className="text-[12.5px]">
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <footer className="pt-6 mt-2 border-t border-slate-300 gg-print-avoid-break">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="text-[12.5px] text-slate-600 tabular-nums">
                {signaturePlace}, den {todayFormatted}
              </p>
              <div className="sm:text-right">
                <div className="w-48 border-b border-slate-500 mb-1.5" />
                <p className="text-[12px] font-medium text-slate-800">
                  {data.fullName.trim() || 'Unterschrift'}
                </p>
              </div>
            </div>
          </footer>
        </div>
      </article>
    );
  }

  // =========================================================================
  // VORLAGE 4: HAMBURG KREATIV (Hellblau/Petrol, runder Fotokreis, A1-C2 Balken)
  // =========================================================================
  if (templateId === 'hamburg-kreativ') {
    return (
      <article {...baseArticleProps}>
        {/* Airy Petrol/Sky Header with Circular Photo Frame */}
        <header
          className="px-7 py-6 sm:px-9 sm:py-7 border-b"
          style={{ backgroundColor: '#F0F9FF', borderColor: '#BAE6FD' }}
        >
          <div className="flex items-center gap-5">
            <ApplicantPhoto
              data={data}
              forPrint={forPrint}
              forceRound
              borderClass="border-[3px] border-[#0E7490]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0284C7]">
                Lebenslauf · {goalMeta.shortLabel}
              </p>
              <h2
                className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#0C4A6E] leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {data.fullName.trim() || 'Vorname Nachname'}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">
                {data.targetTitle.trim() || goalMeta.defaultTargetTitle}
              </p>
              <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-slate-600">
                {addressLine && <span>{addressLine}</span>}
                {data.phone.trim() && <span>Tel.: {data.phone.trim()}</span>}
                {data.email.trim() && <span>{data.email.trim()}</span>}
              </div>
            </div>
          </div>
        </header>

        <div className="px-7 py-6 sm:px-9 sm:py-7 space-y-6 text-[13px] leading-relaxed text-slate-800">
          {/* Persönliche Kurzdaten */}
          {(birthLine || data.nationality.trim()) && (
            <section className="rounded-xl bg-[#F8FAFC] border border-sky-100 px-4 py-3 flex flex-wrap gap-x-8 gap-y-1.5 text-[12px] gg-print-avoid-break">
              {birthLine && (
                <div>
                  <span className="font-semibold text-[#0E7490]">Geboren: </span>
                  <span className="text-slate-700">{birthLine}</span>
                </div>
              )}
              {data.nationality.trim() && (
                <div>
                  <span className="font-semibold text-[#0E7490]">Staatsangehörigkeit: </span>
                  <span className="text-slate-700">{data.nationality.trim()}</span>
                </div>
              )}
              <div>
                <span className="font-semibold text-[#0E7490]">Ziel: </span>
                <span className="text-slate-700">{goalMeta.label}</span>
              </div>
            </section>
          )}

          {/* Visuelle Sprachniveau-Balken (A1–C2) */}
          {validLanguages.length > 0 && (
            <section className="gg-print-avoid-break">
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0E7490] pb-1.5 mb-3.5 border-b border-sky-200">
                Sprachkenntnisse (GER A1–C2)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {validLanguages.map((item) => {
                  const percent = estimateLanguageProficiencyPercent(item.level);
                  return (
                    <div
                      key={item.id}
                      data-testid={`language-skill-bar-${item.id}`}
                      className="space-y-1"
                    >
                      <div className="flex items-baseline justify-between gap-2 text-[12px]">
                        <span className="font-bold text-slate-900">
                          {item.language.trim() || 'Sprache'}
                        </span>
                        <span className="text-[11px] font-medium text-[#0E7490] text-right">
                          {item.level.trim() || '—'}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-sky-100 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${percent}%`,
                            background: 'linear-gradient(90deg, #0E7490 0%, #0284C7 100%)',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {validExperience.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0E7490] pb-1.5 mb-3 border-b border-sky-200">
                Berufserfahrung, Praktika &amp; Ehrenamt
              </h3>
              <div className="space-y-3.5">
                {validExperience.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[125px_1fr] sm:grid-cols-[150px_1fr] gap-x-4 gg-print-avoid-break"
                  >
                    <div className="text-[#0284C7] font-semibold text-[11.5px] pt-0.5 tabular-nums">
                      {item.period.trim() || 'Zeitraum'}
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900">{item.role.trim() || 'Tätigkeit'}</p>
                      {(item.organization.trim() || item.location.trim()) && (
                        <p className="text-slate-600 font-medium text-[12px]">
                          {[item.organization.trim(), item.location.trim()]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {item.details.trim() && (
                        <p className="text-slate-700 text-[12px] pt-0.5">{item.details.trim()}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {validEducation.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0E7490] pb-1.5 mb-3 border-b border-sky-200">
                Schulbildung &amp; Studium
              </h3>
              <div className="space-y-3.5">
                {validEducation.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[125px_1fr] sm:grid-cols-[150px_1fr] gap-x-4 gg-print-avoid-break"
                  >
                    <div className="text-[#0284C7] font-semibold text-[11.5px] pt-0.5 tabular-nums">
                      {item.period.trim() || 'Zeitraum'}
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900">
                        {item.degree.trim() || 'Abschluss / Lehrgang'}
                      </p>
                      {(item.institution.trim() || item.location.trim()) && (
                        <p className="text-slate-600 font-medium text-[12px]">
                          {[item.institution.trim(), item.location.trim()]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {item.details.trim() && (
                        <p className="text-slate-700 text-[12px] pt-0.5">{item.details.trim()}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {validSkills.length > 0 && (
            <section className="gg-print-avoid-break">
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#0E7490] pb-1.5 mb-3 border-b border-sky-200">
                Stärken &amp; Kenntnisse
              </h3>
              <div className="flex flex-wrap gap-2">
                {validSkills.map((skill, idx) => (
                  <span
                    key={`${skill}-${idx}`}
                    className="inline-block rounded-lg border border-sky-200 bg-[#F0F9FF] px-2.5 py-1 text-[11.5px] font-medium text-[#0C4A6E]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          <footer className="pt-5 border-t border-sky-200 gg-print-avoid-break">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="text-[12px] text-slate-600 tabular-nums">
                {signaturePlace}, den {todayFormatted}
              </p>
              <div className="sm:text-right">
                <div className="w-44 border-b border-[#0E7490] mb-1" />
                <p className="text-[12px] font-medium text-[#0C4A6E]">
                  {data.fullName.trim() || 'Unterschrift'}
                </p>
              </div>
            </div>
          </footer>
        </div>
      </article>
    );
  }

  // =========================================================================
  // VORLAGE 5: KOMPAKT 1-SEITER (Ausbildung & Praktikum – optimiert für 1 DIN-A4-Seite)
  // =========================================================================
  if (templateId === 'kompakt-einseiter') {
    return (
      <article {...baseArticleProps}>
        <div className="px-6 py-5 sm:px-7 sm:py-6 space-y-4 text-[11.8px] leading-[1.45] text-slate-800">
          {/* Compact Crisp Header */}
          <header className="flex items-center justify-between gap-4 border-b-2 border-[#B91C1C] pb-3.5">
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex flex-wrap items-baseline gap-2">
                <h2
                  className="text-xl sm:text-[22px] font-extrabold tracking-tight text-slate-900"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {data.fullName.trim() || 'Vorname Nachname'}
                </h2>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#B91C1C]">
                  Lebenslauf
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-700">
                {data.targetTitle.trim() || goalMeta.defaultTargetTitle}
              </p>
              <div className="pt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-slate-600">
                {addressLine && <span>{addressLine}</span>}
                {data.phone.trim() && <span>· Tel.: {data.phone.trim()}</span>}
                {data.email.trim() && <span>· {data.email.trim()}</span>}
              </div>
              {(birthLine || data.nationality.trim()) && (
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-slate-500">
                  {birthLine && <span>Geb.: {birthLine}</span>}
                  {data.nationality.trim() && (
                    <span>· Staatsangehörigkeit: {data.nationality.trim()}</span>
                  )}
                </div>
              )}
            </div>
            <ApplicantPhoto
              data={data}
              forPrint={forPrint}
              sizeVariant="compact"
              borderClass="border border-slate-300"
            />
          </header>

          {/* Compact Experience */}
          {validExperience.length > 0 && (
            <section>
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1E293B] bg-slate-100 px-2.5 py-1 rounded-sm mb-2">
                Praxiserfahrung, Praktika &amp; Engagement
              </h3>
              <div className="space-y-2">
                {validExperience.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[108px_1fr] sm:grid-cols-[125px_1fr] gap-x-3 gg-print-avoid-break"
                  >
                    <div className="text-slate-500 font-semibold text-[11px] tabular-nums">
                      {item.period.trim() || 'Zeitraum'}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">
                        {item.role.trim() || 'Tätigkeit'}
                        {(item.organization.trim() || item.location.trim()) && (
                          <span className="font-normal text-slate-600">
                            {' '}
                            —{' '}
                            {[item.organization.trim(), item.location.trim()]
                              .filter(Boolean)
                              .join(', ')}
                          </span>
                        )}
                      </p>
                      {item.details.trim() && (
                        <p className="text-slate-700 text-[11.2px]">{item.details.trim()}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Compact Education & Certificates */}
          {validEducation.length > 0 && (
            <section>
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1E293B] bg-slate-100 px-2.5 py-1 rounded-sm mb-2">
                Schulbildung, Studium &amp; Sprachzertifikate
              </h3>
              <div className="space-y-2">
                {validEducation.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[108px_1fr] sm:grid-cols-[125px_1fr] gap-x-3 gg-print-avoid-break"
                  >
                    <div className="text-slate-500 font-semibold text-[11px] tabular-nums">
                      {item.period.trim() || 'Zeitraum'}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">
                        {item.degree.trim() || 'Abschluss / Lehrgang'}
                        {(item.institution.trim() || item.location.trim()) && (
                          <span className="font-normal text-slate-600">
                            {' '}
                            —{' '}
                            {[item.institution.trim(), item.location.trim()]
                              .filter(Boolean)
                              .join(', ')}
                          </span>
                        )}
                      </p>
                      {item.details.trim() && (
                        <p className="text-slate-700 text-[11.2px]">{item.details.trim()}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Compact 2-Column Bottom Grid: Languages + Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 gg-print-avoid-break">
            {validLanguages.length > 0 && (
              <section>
                <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1E293B] bg-slate-100 px-2.5 py-1 rounded-sm mb-2">
                  Sprachkenntnisse
                </h3>
                <dl className="space-y-1">
                  {validLanguages.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2 text-[11.5px]">
                      <dt className="font-semibold text-slate-900">
                        {item.language.trim() || 'Sprache'}
                      </dt>
                      <dd className="text-slate-700 text-right">{item.level.trim() || '—'}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {validSkills.length > 0 && (
              <section>
                <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1E293B] bg-slate-100 px-2.5 py-1 rounded-sm mb-2">
                  Kenntnisse &amp; Stärken
                </h3>
                <ul className="space-y-0.5 list-disc pl-4 text-[11.2px] text-slate-700">
                  {validSkills.map((skill, idx) => (
                    <li key={`${skill}-${idx}`}>{skill}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Compact Signature */}
          <footer className="pt-3.5 border-t border-slate-200 gg-print-avoid-break">
            <div className="flex items-end justify-between gap-4">
              <p className="text-[11.5px] text-slate-600 tabular-nums">
                {signaturePlace}, den {todayFormatted}
              </p>
              <div className="text-right">
                <div className="w-40 border-b border-slate-400 mb-1" />
                <p className="text-[11px] font-medium text-slate-700">
                  {data.fullName.trim() || 'Unterschrift'}
                </p>
              </div>
            </div>
          </footer>
        </div>
      </article>
    );
  }

  // =========================================================================
  // VORLAGE 3: FRANKFURT EXECUTIVE (Smaragdgrün & Gold-Akzent, moderne Kopfleiste)
  // =========================================================================
  return (
    <article {...baseArticleProps}>
      {/* Emerald Top Header Bar with Gold Accent Rule */}
      <header
        className="px-7 py-6 sm:px-9 sm:py-7 text-white border-b-4"
        style={{ backgroundColor: theme.primaryHex, borderColor: '#D97706' }}
      >
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FCD34D]">
              Lebenslauf
            </p>
            <h2
              className="text-2xl sm:text-[26px] font-bold tracking-tight text-white leading-tight break-words"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.fullName.trim() || 'Vorname Nachname'}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 leading-snug">
              {data.targetTitle.trim() || goalMeta.defaultTargetTitle}
            </p>

            <div className="pt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-emerald-50/90">
              {addressLine && <span>{addressLine}</span>}
              {data.phone.trim() && <span>Tel.: {data.phone.trim()}</span>}
              {data.email.trim() && <span>E-Mail: {data.email.trim()}</span>}
            </div>
          </div>

          <ApplicantPhoto
            data={data}
            forPrint={forPrint}
            borderClass="border-2 border-[#FCD34D]"
          />
        </div>
      </header>

      <div className="px-7 py-6 sm:px-9 sm:py-7 space-y-6 text-[13px] leading-relaxed text-slate-800">
        {/* Persönliche Daten */}
        <section className="gg-print-avoid-break">
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#064E3B] pb-1.5 mb-3 border-b-2 border-[#064E3B]/20">
            <span className="h-2.5 w-1 rounded-full bg-[#D97706]" aria-hidden="true" />
            <span>Persönliche Daten</span>
          </h3>
          <dl className="grid grid-cols-[130px_1fr] sm:grid-cols-[155px_1fr] gap-y-1.5 gap-x-4">
            <dt className="text-slate-500 font-medium">Name</dt>
            <dd className="font-semibold text-slate-900">{data.fullName.trim() || '—'}</dd>
            {addressLine && (
              <>
                <dt className="text-slate-500 font-medium">Anschrift</dt>
                <dd>{addressLine}</dd>
              </>
            )}
            {data.phone.trim() && (
              <>
                <dt className="text-slate-500 font-medium">Telefon / WhatsApp</dt>
                <dd>{data.phone.trim()}</dd>
              </>
            )}
            {data.email.trim() && (
              <>
                <dt className="text-slate-500 font-medium">E-Mail</dt>
                <dd className="break-all">{data.email.trim()}</dd>
              </>
            )}
            {birthLine && (
              <>
                <dt className="text-slate-500 font-medium">Geburtsdatum / -ort</dt>
                <dd>{birthLine}</dd>
              </>
            )}
            {data.nationality.trim() && (
              <>
                <dt className="text-slate-500 font-medium">Staatsangehörigkeit</dt>
                <dd>{data.nationality.trim()}</dd>
              </>
            )}
            <dt className="text-slate-500 font-medium">Bewerbungsziel</dt>
            <dd>{goalMeta.label}</dd>
          </dl>
        </section>

        {validExperience.length > 0 && (
          <section>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#064E3B] pb-1.5 mb-3 border-b-2 border-[#064E3B]/20">
              <span className="h-2.5 w-1 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Berufserfahrung, Praktika &amp; Ehrenamt</span>
            </h3>
            <div className="space-y-3.5">
              {validExperience.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[130px_1fr] sm:grid-cols-[155px_1fr] gap-x-4 gg-print-avoid-break"
                >
                  <div className="text-[#0F766E] font-semibold text-[12px] pt-0.5 tabular-nums">
                    {item.period.trim() || 'Zeitraum'}
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-900">{item.role.trim() || 'Tätigkeit'}</p>
                    {(item.organization.trim() || item.location.trim()) && (
                      <p className="text-slate-600 font-medium text-[12.5px]">
                        {[item.organization.trim(), item.location.trim()]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                    {item.details.trim() && (
                      <p className="text-slate-700 text-[12.5px] pt-0.5">{item.details.trim()}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {validEducation.length > 0 && (
          <section>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#064E3B] pb-1.5 mb-3 border-b-2 border-[#064E3B]/20">
              <span className="h-2.5 w-1 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Schulbildung &amp; Studium</span>
            </h3>
            <div className="space-y-3.5">
              {validEducation.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[130px_1fr] sm:grid-cols-[155px_1fr] gap-x-4 gg-print-avoid-break"
                >
                  <div className="text-[#0F766E] font-semibold text-[12px] pt-0.5 tabular-nums">
                    {item.period.trim() || 'Zeitraum'}
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-900">
                      {item.degree.trim() || 'Abschluss / Lehrgang'}
                    </p>
                    {(item.institution.trim() || item.location.trim()) && (
                      <p className="text-slate-600 font-medium text-[12.5px]">
                        {[item.institution.trim(), item.location.trim()]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                    {item.details.trim() && (
                      <p className="text-slate-700 text-[12.5px] pt-0.5">{item.details.trim()}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {validLanguages.length > 0 && (
          <section className="gg-print-avoid-break">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#064E3B] pb-1.5 mb-3 border-b-2 border-[#064E3B]/20">
              <span className="h-2.5 w-1 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Sprachkenntnisse</span>
            </h3>
            <dl className="grid grid-cols-[130px_1fr] sm:grid-cols-[155px_1fr] gap-y-1.5 gap-x-4">
              {validLanguages.map((item) => (
                <React.Fragment key={item.id}>
                  <dt className="font-semibold text-slate-800">
                    {item.language.trim() || 'Sprache'}
                  </dt>
                  <dd className="text-slate-700">{item.level.trim() || '—'}</dd>
                </React.Fragment>
              ))}
            </dl>
          </section>
        )}

        {validSkills.length > 0 && (
          <section className="gg-print-avoid-break">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#064E3B] pb-1.5 mb-3 border-b-2 border-[#064E3B]/20">
              <span className="h-2.5 w-1 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Besondere Kenntnisse &amp; Stärken</span>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 list-disc pl-4 text-slate-700">
              {validSkills.map((skill, idx) => (
                <li key={`${skill}-${idx}`} className="text-[12.5px]">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="pt-6 mt-4 border-t border-emerald-200 gg-print-avoid-break">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-[12.5px] text-slate-600 tabular-nums">
              {signaturePlace}, den {todayFormatted}
            </p>
            <div className="sm:text-right">
              <div className="w-48 border-b border-[#064E3B] mb-1.5" />
              <p className="text-[12px] font-medium text-[#064E3B]">
                {data.fullName.trim() || 'Unterschrift'}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </article>
  );
};
