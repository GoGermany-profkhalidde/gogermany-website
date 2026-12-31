import {
  BookOpen,
  CheckCircle2,
  Headphones,
  Lock,
  Mic,
  PenLine,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { resolveExerciseImageSrc } from '../../utils/exerciseImageAssets';
import {
  getExerciseImage,
  type ResolvedUniqueExerciseImage,
} from '../../utils/exerciseImageLogic';

export type ExerciseAccessBadgeVariant = 'free' | 'pro' | 'locked' | 'unlocked' | 'none';

export interface ExercisePreviewImageProps {
  title: string;
  topic?: string;
  skill?: string;
  /** Pre-resolved 1:1 unique image for the current view/tab (prevents any duplicate image URLs). */
  resolvedImage?: ResolvedUniqueExerciseImage;
  /** Optional explicit image path attached to the exercise object. */
  explicitImage?: string;
  accessBadge?: ExerciseAccessBadgeVariant;
  accessLabelDe?: string;
  topLeftBadge?: string;
  completedPercent?: number | null;
  isCompleted?: boolean;
  roundedClass?: string;
  className?: string;
}

function renderFallbackSkillIcon(skill?: string) {
  const s = (skill ?? '').toLowerCase();
  if (s.includes('hoer') || s.includes('hör')) {
    return <Headphones className="h-7 w-7 text-white/90" aria-hidden="true" />;
  }
  if (s.includes('schreib')) {
    return <PenLine className="h-7 w-7 text-white/90" aria-hidden="true" />;
  }
  if (s.includes('sprech')) {
    return <Mic className="h-7 w-7 text-white/90" aria-hidden="true" />;
  }
  return <BookOpen className="h-7 w-7 text-white/90" aria-hidden="true" />;
}

export function ExercisePreviewImage({
  title,
  topic,
  skill,
  resolvedImage,
  explicitImage,
  accessBadge = 'free',
  accessLabelDe,
  topLeftBadge,
  completedPercent,
  isCompleted = false,
  roundedClass = 'rounded-t-2xl',
  className = '',
}: ExercisePreviewImageProps) {
  const fallbackSpec = getExerciseImage(title, topic, skill);
  const rawImagePath =
    resolvedImage?.imagePath ??
    (explicitImage &&
    (explicitImage.startsWith('/src/assets/images/') ||
      explicitImage.startsWith('data:image/'))
      ? explicitImage
      : fallbackSpec.imagePath);

  const resolvedSrc = resolveExerciseImageSrc(rawImagePath);
  const altText = resolvedImage?.altDe ?? fallbackSpec.altDe;
  const imageKey = resolvedImage?.key ?? fallbackSpec.key;
  const variantId = resolvedImage?.variantId ?? fallbackSpec.variantId;
  const hasDedicatedPhoto = resolvedImage ? resolvedImage.hasDedicatedPhoto : true;
  const fallbackGradientClass =
    resolvedImage?.fallbackGradientClass ?? fallbackSpec.fallbackGradientClass;
  const topicLabelDe = resolvedImage?.topicLabelDe ?? fallbackSpec.topicLabelDe;

  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [resolvedSrc]);

  const badgeText =
    accessLabelDe ??
    (accessBadge === 'free'
      ? 'Kostenlos'
      : accessBadge === 'pro' || accessBadge === 'locked'
        ? 'Pro'
        : accessBadge === 'unlocked'
          ? 'Freigeschaltet'
          : '');

  return (
    <div
      data-testid="exercise-preview-media"
      data-image-key={imageKey}
      data-variant-id={variantId}
      data-has-photo={hasDedicatedPhoto ? 'true' : 'false'}
      className={`relative aspect-video w-full overflow-hidden bg-slate-100 ${roundedClass} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={resolvedSrc}
          alt={altText}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${fallbackGradientClass} px-4 text-center text-white`}
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 border border-white/20">
            {renderFallbackSkillIcon(skill)}
          </span>
          <span className="text-xs font-extrabold tracking-wide text-white/95">
            {topicLabelDe}
          </span>
        </div>
      )}

      {/* Subtle bottom gradient for edge polish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950/20 to-transparent"
      />

      {/* Optional Top-Left Completion / Level Indicator */}
      {(isCompleted || topLeftBadge) && (
        <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
          {isCompleted ? (
            <span
              data-testid="exercise-card-completed-badge"
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/95 px-2 py-0.5 text-[10.5px] font-extrabold text-white shadow-xs backdrop-blur-xs tabular-nums"
            >
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              <span>
                {typeof completedPercent === 'number'
                  ? completedPercent >= 80
                    ? `Gemeistert · ${completedPercent}%`
                    : `${completedPercent}%`
                  : 'Erledigt'}
              </span>
            </span>
          ) : (
            topLeftBadge && (
              <span className="inline-flex items-center rounded-lg bg-[#0F2B5B]/90 px-2 py-0.5 text-[10.5px] font-extrabold text-white shadow-xs backdrop-blur-xs tabular-nums">
                {topLeftBadge}
              </span>
            )
          )}
        </div>
      )}

      {/* Subtle Top-Right Access / Status Badge ("Kostenlos" or "Pro") */}
      {accessBadge !== 'none' && badgeText && (
        <span
          data-testid={`exercise-access-badge-${accessBadge}`}
          className={`absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 text-[10.5px] font-extrabold shadow-xs backdrop-blur-xs ${
            accessBadge === 'free'
              ? 'border border-emerald-200/90 bg-white/95 text-emerald-800'
              : accessBadge === 'unlocked'
                ? 'border border-blue-200/90 bg-white/95 text-[#0F2B5B]'
                : 'border border-amber-300/90 bg-[#0F2B5B]/92 text-[#FDE68A]'
          }`}
        >
          {accessBadge === 'free' ? (
            <Sparkles className="h-3 w-3 text-emerald-600" aria-hidden="true" />
          ) : accessBadge === 'pro' || accessBadge === 'locked' ? (
            <Lock className="h-3 w-3 text-[#FDE68A]" aria-hidden="true" />
          ) : null}
          <span>{badgeText}</span>
        </span>
      )}
    </div>
  );
}
