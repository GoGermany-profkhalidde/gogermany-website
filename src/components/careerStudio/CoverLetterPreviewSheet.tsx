import React from 'react';
import { CvPhotoFrame, Din5008LetterData } from '../../types/careerStudio';
import { DEFAULT_PHOTO_FRAME } from '../../utils/careerStudioEngine';

interface CoverLetterPreviewSheetProps {
  letter: Din5008LetterData;
  photoDataUrl?: string | null;
  photoFrame?: CvPhotoFrame;
  showPhoto?: boolean;
  forPrint?: boolean;
}

export const CoverLetterPreviewSheet: React.FC<CoverLetterPreviewSheetProps> = ({
  letter,
  photoDataUrl = null,
  photoFrame = DEFAULT_PHOTO_FRAME,
  showPhoto = false,
  forPrint = false,
}) => {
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
  const frameShape = photoFrame?.shape === 'modern-round' ? 'modern-round' : 'classic-rect';

  return (
    <article
      className={containerClasses}
      data-testid={forPrint ? 'cover-letter-print-document' : 'cover-letter-live-preview'}
      style={{
        fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        className={
          forPrint
            ? 'px-2 py-2 space-y-6 text-[13px] leading-[1.6] text-slate-900'
            : 'px-7 py-8 sm:px-10 sm:py-10 space-y-6 text-[13px] leading-[1.6] text-slate-900'
        }
      >
        {/* Top Sender Block + Optional Discreet Applicant Photo (Top Right) */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="space-y-0.5 min-w-0">
            <p
              className="text-lg font-bold text-[#142648] leading-tight"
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

          <div className="flex items-center gap-4 shrink-0">
            <div className="sm:text-right text-xs text-slate-600 space-y-0.5">
              {letter.senderPhone.trim() && <p>Tel.: {letter.senderPhone.trim()}</p>}
              {letter.senderEmail.trim() && <p>E-Mail: {letter.senderEmail.trim()}</p>}
            </div>

            {shouldRenderPhoto && photoDataUrl && (
              <div
                data-testid={
                  forPrint ? 'cover-letter-print-photo-frame' : 'cover-letter-preview-photo-frame'
                }
                data-photo-shape={frameShape}
                className={`overflow-hidden border border-slate-300 shadow-xs bg-white shrink-0 gg-print-avoid-break ${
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
            )}
          </div>
        </header>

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
        <div className="pt-4">
          <h2
            className="text-[15px] font-bold text-slate-950 leading-snug"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {letter.subject.trim() || 'Bewerbung'}
          </h2>
        </div>

        {/* Anrede */}
        <p className="text-slate-900 pt-1">
          {letter.salutation.trim() || 'Sehr geehrte Damen und Herren,'}
        </p>

        {/* Hauptteil */}
        <div className="space-y-3.5 text-slate-800 text-justify">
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
        <footer className="pt-4 space-y-6 gg-print-avoid-break">
          <p className="text-slate-900">{letter.closing.trim() || 'Mit freundlichen Grüßen'}</p>

          <div className="pt-4">
            <p className="font-semibold text-slate-900">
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
