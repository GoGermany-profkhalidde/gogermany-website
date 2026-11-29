import React from 'react';
import { CvData } from '../../types/careerStudio';
import { CV_GOAL_META, CV_THEME_META, formatGermanDate } from '../../utils/careerStudioEngine';

interface CvPreviewSheetProps {
  data: CvData;
  forPrint?: boolean;
}

export const CvPreviewSheet: React.FC<CvPreviewSheetProps> = ({ data, forPrint = false }) => {
  const theme = CV_THEME_META[data.theme] ?? CV_THEME_META['classic-navy'];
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

  return (
    <article
      className={containerClasses}
      data-testid={forPrint ? 'cv-print-document' : 'cv-live-preview'}
      data-theme={data.theme}
      style={{
        fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Colored Header Band */}
      <header
        className="px-7 py-6 sm:px-9 sm:py-7 text-white"
        style={{ backgroundColor: theme.primaryHex }}
      >
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0 flex-1 space-y-1.5">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: data.theme === 'modern-anthracite-green' ? '#5EEAD4' : '#FCD34D' }}
            >
              Lebenslauf
            </p>
            <h2
              className="text-2xl sm:text-[26px] font-bold tracking-tight text-white leading-tight break-words"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data.fullName.trim() || 'Vorname Nachname'}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 leading-snug">
              {data.targetTitle.trim() || goalMeta.defaultTargetTitle}
            </p>

            {/* Quick Contact Strip */}
            <div className="pt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-white/85">
              {addressLine && <span>{addressLine}</span>}
              {data.phone.trim() && <span>Tel.: {data.phone.trim()}</span>}
              {data.email.trim() && <span>E-Mail: {data.email.trim()}</span>}
            </div>
          </div>

          {/* Optional Applicant Photo (Top Right, Classic 3.5x4.5cm or Modern Round) */}
          {data.photoDataUrl && (
            <div className="shrink-0 gg-print-avoid-break">
              <div
                data-testid={forPrint ? 'cv-print-photo-frame' : 'cv-preview-photo-frame'}
                data-photo-shape={data.photoFrame?.shape ?? 'classic-rect'}
                className={`overflow-hidden border-2 border-white/85 shadow-sm bg-white ${
                  data.photoFrame?.shape === 'modern-round'
                    ? forPrint
                      ? 'w-[34mm] h-[34mm] rounded-full'
                      : 'w-[96px] h-[96px] sm:w-[106px] sm:h-[106px] rounded-full'
                    : forPrint
                      ? 'w-[35mm] h-[45mm] rounded-md'
                      : 'w-[86px] h-[110.5px] sm:w-[96px] sm:h-[123.5px] rounded-lg'
                }`}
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
            </div>
          )}
        </div>
      </header>

      {/* Main Tabular Body */}
      <div className="px-7 py-6 sm:px-9 sm:py-7 space-y-6 text-[13px] leading-relaxed text-slate-800">
        {/* 1. Persönliche Daten */}
        <section className="gg-print-avoid-break">
          <h3
            className="text-xs font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b-2"
            style={{ color: theme.primaryHex, borderColor: theme.accentHex }}
          >
            Persönliche Daten
          </h3>
          <dl className="grid grid-cols-[130px_1fr] sm:grid-cols-[155px_1fr] gap-y-1.5 gap-x-4">
            <dt className="text-slate-500 font-medium">Name</dt>
            <dd className="font-semibold text-slate-900">
              {data.fullName.trim() || '—'}
            </dd>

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

        {/* 2. Berufserfahrung / Praktika / Ehrenamt */}
        {validExperience.length > 0 && (
          <section>
            <h3
              className="text-xs font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b-2"
              style={{ color: theme.primaryHex, borderColor: theme.accentHex }}
            >
              Berufserfahrung, Praktika &amp; Ehrenamt
            </h3>
            <div className="space-y-3.5">
              {validExperience.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[130px_1fr] sm:grid-cols-[155px_1fr] gap-x-4 gg-print-avoid-break"
                >
                  <div className="text-slate-500 font-medium text-[12px] pt-0.5 tabular-nums">
                    {item.period.trim() || 'Zeitraum'}
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-900">
                      {item.role.trim() || 'Tätigkeit'}
                    </p>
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

        {/* 3. Schulbildung & Studium */}
        {validEducation.length > 0 && (
          <section>
            <h3
              className="text-xs font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b-2"
              style={{ color: theme.primaryHex, borderColor: theme.accentHex }}
            >
              Schulbildung &amp; Studium
            </h3>
            <div className="space-y-3.5">
              {validEducation.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[130px_1fr] sm:grid-cols-[155px_1fr] gap-x-4 gg-print-avoid-break"
                >
                  <div className="text-slate-500 font-medium text-[12px] pt-0.5 tabular-nums">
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

        {/* 4. Sprachkenntnisse */}
        {validLanguages.length > 0 && (
          <section className="gg-print-avoid-break">
            <h3
              className="text-xs font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b-2"
              style={{ color: theme.primaryHex, borderColor: theme.accentHex }}
            >
              Sprachkenntnisse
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

        {/* 5. Besondere Kenntnisse & Stärken */}
        {validSkills.length > 0 && (
          <section className="gg-print-avoid-break">
            <h3
              className="text-xs font-bold uppercase tracking-[0.14em] pb-1.5 mb-3 border-b-2"
              style={{ color: theme.primaryHex, borderColor: theme.accentHex }}
            >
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

        {/* Ort, Datum & Unterschrift (German CV Standard) */}
        <footer className="pt-6 mt-4 border-t border-slate-200 gg-print-avoid-break">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-[12.5px] text-slate-600 tabular-nums">
              {signaturePlace}, den {todayFormatted}
            </p>
            <div className="sm:text-right">
              <div className="w-48 border-b border-slate-400 mb-1.5" />
              <p className="text-[12px] font-medium text-slate-700">
                {data.fullName.trim() || 'Unterschrift'}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </article>
  );
};
