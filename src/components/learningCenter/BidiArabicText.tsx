import { splitBidiMixedText } from '../../utils/learningPathLogic';

interface BidiArabicTextProps {
  text: string;
  className?: string;
}

/**
 * Renders Arabic text with embedded German/Latin terms (e.g. "(Dativ)",
 * "(Wechselpräpositionen)", "Reflexive Verben (الأفعال الانعكاسية)") so each
 * German phrase is isolated inside `<bdi dir="ltr" lang="de">` and parentheses
 * or word order never visually invert inside RTL Arabic layouts.
 */
export function BidiArabicText({ text, className }: BidiArabicTextProps) {
  const segments = splitBidiMixedText(text);
  if (segments.length === 0) return null;

  return (
    <span dir="rtl" lang="ar" className={className}>
      {segments.map((segment, index) =>
        segment.dir === 'ltr' ? (
          <bdi
            key={index}
            dir="ltr"
            lang="de"
            className="inline-block align-baseline [unicode-bidi:isolate]"
          >
            {segment.text}
          </bdi>
        ) : (
          <span key={index}>{segment.text}</span>
        )
      )}
    </span>
  );
}
