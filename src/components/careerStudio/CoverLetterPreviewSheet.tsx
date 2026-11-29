import React from 'react';
import { CvPhotoFrame, CvTemplateId, Din5008LetterData } from '../../types/careerStudio';
import { DEFAULT_PHOTO_FRAME, normalizeCvTemplateId } from '../../utils/careerStudioEngine';

interface CoverLetterPreviewSheetProps {
  letter: Din5008LetterData;
  templateId?: CvTemplateId;
  photoDataUrl?: string | null;
  photoFrame?: CvPhotoFrame;
  showPhoto?: boolean;
  forPrint?: boolean;
}

export const CoverLetterPreviewSheet: React.FC<CoverLetterPreviewSheetProps> = ({
  letter,
  templateId: rawTemplateId = 'berlin-modern',
  photoDataUrl = null,
  photoFrame = DEFAULT_PHOTO_FRAME,
  showPhoto = false,
  forPrint = false,
}) => {
  const templateId = normalizeCvTemplateId(rawTemplateId);
  const paragraphs = letter.bodyText
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const compactReturnLine = [
    letter.senderName.trim(),
    ...letter.senderAddressLines.map((l) => l.trim()).filter(Boolean),
  ]
    .filter(Boolean)
    .join(' · ');

  const containerClasses = forPrint
    ? 'bg-white text-slate-900 w-full'
    : 'bg-white text-slate-900 w-full rounded-xl border border-slate-200 shadow-md overflow-hidden';

  const shouldRenderPhoto = Boolean(showPhoto && photoDataUrl);
  const forceRound = templateId === 'hamburg-kreativ';
  const frameShape =
    forceRound || photoFrame?.shape === 'modern-round' ? 'modern-round' : 'classic-rect';

  const renderPhoto = (borderClass: string) =>
    shouldRenderPhoto && photoDataUrl ? (
      <div
        data-testid={
          forPrint ? 'cover-letter-print-photo-frame' : 'cover-letter-preview-photo-frame'
        }
        data-photo-shape={frameShape}
        className={`overflow-hidden shadow-xs bg-white shrink-0 gg-print-avoid-break ${borderClass} ${
          frameShape === 'modern-round'
            ? forPrint
              ? 'w-[24mm] h-[24mm] rounded-full'
              : 'w-[64px] h-[64px] rounded-full'
            : forPrint
              ? 'w-[24mm] h-[30.8mm] rounded-sm'
              : 'w-[58px] h-[74.5px] rounded-md'
        }`}
      >
        <img
          src={photoDataUrl}
          alt={`Bewerbungsfoto von ${letter.senderName.trim() || 'Bewerber'}`}
          className="w-full h-full object-cover"
          style={{
            objectPosition: `${photoFrame?.offsetX ?? 50}% ${photoFrame?.offsetY ?? 50}%`,
            transform: `scale(${photoFrame?.zoom ?? 1})`,
            transformOrigin: `${photoFrame?.offsetX ?? 50}% ${photoFrame?.offsetY ?? 50}%`,
          }}
        />
      </div>
    ) : null;

  // Template-specific visual styling synchronized with the CV
  const isFrankfurt = templateId === 'frankfurt-executive';
  const isHamburg = templateId === 'hamburg-kreativ';
  const isBerlin = templateId === 'berlin-modern';
  const isKompakt = templateId === 'kompakt-einseiter';

  const accentTitleColor = isFrankfurt
    ? '#064E3B'
    : isHamburg
      ? '#0E7490'
      : isKompakt
        ? '#1E293B'
        : isBerlin
          ? '#132444'
          : '#1F2937';

  const bodyPaddingClass = forPrint
    ? isKompakt
      ? 'px-2 py-2 space-y-4 text-[12px] leading-[1.52] text-slate-900'
      : 'px-3 py-3 space-y-5 text-[12.8px] leading-[1.58] text-slate-900'
    : isKompakt
      ? 'px-6 py-6 sm:px-8 sm:py-7 space-y-4 text-[12.2px] leading-[1.52] text-slate-900'
      : 'px-7 py-7 sm:px-10 sm:py-9 space-y-6 text-[13px] leading-[1.6] text-slate-900';

  return (
    <article
      className={containerClasses}
      data-testid={forPrint ? 'cover-letter-print-document' : 'cover-letter-live-preview'}
      data-template={templateId}
      style={{
        fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Template-matched top header banner for Frankfurt Executive & Hamburg Kreativ */}
      {isFrankfurt && (
        <header
          className="px-7 py-5 sm:px-10 sm:py-6 text-white border-b-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ backgroundColor: '#064E3B', borderColor: '#D97706' }}
        >
          <div className="space-y-0.5 min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FCD34D]">
              Motivationsschreiben
            </p>
            <p
              className="text-lg font-bold text-white leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {letter.senderName.trim() || 'Vorname Nachname'}
            </p>
            {letter.senderAddressLines.map((line, i) => (
              <p key={i} className="text-xs text-emerald-100">
                {line}
              </p>
            ))}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="sm:text-right text-xs text-emerald-50 space-y-0.5">
              {letter.senderPhone.trim() && <p>Tel.: {letter.senderPhone.trim()}</p>}
              {letter.senderEmail.trim() && <p>E-Mail: {letter.senderEmail.trim()}</p>}
            </div>
            {renderPhoto('border-2 border-[#FCD34D]')}
          </div>
        </header>
      )}

      {isHamburg && (
        <header
          className="px-7 py-5 sm:px-10 sm:py-6 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ backgroundColor: '#F0F9FF', borderColor: '#BAE6FD' }}
        >
          <div className="flex items-center gap-4 min-w-0">
            {renderPhoto('border-2 border-[#0E7490]')}
            <div className="space-y-0.5 min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0284C7]">
                Motivationsschreiben
              </p>
              <p
                className="text-lg font-extrabold text-[#0C4A6E] leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {letter.senderName.trim() || 'Vorname Nachname'}
              </p>
              {letter.senderAddressLines.map((line, i) => (
                <p key={i} className="text-xs text-slate-600">
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="sm:text-right text-xs text-slate-600 space-y-0.5 shrink-0">
            {letter.senderPhone.trim() && <p>Tel.: {letter.senderPhone.trim()}</p>}
            {letter.senderEmail.trim() && <p>E-Mail: {letter.senderEmail.trim()}</p>}
          </div>
        </header>
      )}

      {/* Main Letter Body (with Berlin Modern left navy accent stripe if active) */}
      <div
        className={`${bodyPaddingClass} ${
          isBerlin ? 'border-l-[7px] border-[#132444]' : ''
        }`}
      >
        {/* Standard/Berlin/München/Kompakt Top Sender Header */}
        {!isFrankfurt && !isHamburg && (
          <header
            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 ${
              isKompakt
                ? 'border-b-2 border-[#B91C1C]'
                : isBerlin
                  ? 'border-b-2 border-[#132444]'
                  : 'border-b border-slate-300'
            }`}
          >
            <div className="space-y-0.5 min-w-0">
              <p
                className="text-lg font-bold leading-tight"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  color: accentTitleColor,
                }}
              >
                {letter.senderName.trim() || 'Vorname Nachname'}
              </p>
              {letter.senderAddressLines.map((line, i) => (
                <p key={i} className="text-xs text-slate-600">
                  {line}
                </p>
              ))}
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="sm:text-right text-xs text-slate-600 space-y-0.5">
                {letter.senderPhone.trim() && <p>Tel.: {letter.senderPhone.trim()}</p>}
                {letter.senderEmail.trim() && <p>E-Mail: {letter.senderEmail.trim()}</p>}
              </div>
              {renderPhoto(
                isBerlin
                  ? 'border-2 border-[#132444]/80'
                  : 'border border-slate-300'
              )}
            </div>
          </header>
        )}

        {/* DIN 5008 Address Window + Right-aligned Date */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pt-1">
          <div className="space-y-1 max-w-sm">
            {compactReturnLine && (
              <p className="text-[10px] text-slate-500 underline decoration-slate-300 underline-offset-2 mb-2">
                {compactReturnLine}
              </p>
            )}
            <p className="font-semibold text-slate-900">
              {letter.recipientOrganization.trim() || 'Empfänger / Unternehmen'}
            </p>
            {letter.recipientContactLine.trim() && (
              <p className="text-slate-800">{letter.recipientContactLine.trim()}</p>
            )}
            {letter.recipientAddressLines.map((line, i) => (
              <p key={i} className="text-slate-700">
                {line}
              </p>
            ))}
          </div>

          <div className="sm:text-right text-xs sm:text-[13px] text-slate-700 tabular-nums shrink-0 sm:pt-5">
            {letter.cityAndDate.trim()}
          </div>
        </div>

        {/* Betreffzeile (Bold, no "Betreff:" prefix per DIN 5008) */}
        <div className={isKompakt ? 'pt-2' : 'pt-4'}>
          <h2
            className="text-[15px] font-bold leading-snug"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: accentTitleColor,
            }}
          >
            {letter.subject.trim() || 'Bewerbung'}
          </h2>
        </div>

        {/* Anrede */}
        <p className="text-slate-900 pt-1">
          {letter.salutation.trim() || 'Sehr geehrte Damen und Herren,'}
        </p>

        {/* Hauptteil */}
        <div className={isKompakt ? 'space-y-2.5 text-slate-800 text-justify' : 'space-y-3.5 text-slate-800 text-justify'}>
          {paragraphs.length > 0 ? (
            paragraphs.map((paragraph, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))
          ) : (
            <p className="text-slate-400 italic">
              Hier erscheint Ihr individuell formulierter Motivationsbrief im DIN-5008-Format.
            </p>
          )}
        </div>

        {/* Grußformel, Unterschrift & Anlagen */}
        <footer className={isKompakt ? 'pt-3 space-y-4 gg-print-avoid-break' : 'pt-4 space-y-6 gg-print-avoid-break'}>
          <p className="text-slate-900">{letter.closing.trim() || 'Mit freundlichen Grüßen'}</p>

          <div className={isKompakt ? 'pt-2' : 'pt-4'}>
            <p className="font-semibold" style={{ color: accentTitleColor }}>
              {letter.signatureName.trim() || letter.senderName.trim()}
            </p>
          </div>

          {letter.attachmentsLabel.trim() && (
            <p className="text-xs text-slate-600 pt-2 border-t border-slate-100">
              {letter.attachmentsLabel.trim()}
            </p>
          )}
        </footer>
      </div>
    </article>
  );
};
