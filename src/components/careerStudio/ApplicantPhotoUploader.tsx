import React, { useRef, useState } from 'react';
import { Camera, Circle, RectangleVertical, RotateCcw, Trash2, Upload } from 'lucide-react';
import { CvPhotoFrame, CvPhotoShape } from '../../types/careerStudio';
import { DEFAULT_PHOTO_FRAME, validateCvPhotoFile } from '../../utils/careerStudioEngine';

interface ApplicantPhotoUploaderProps {
  photoDataUrl: string | null;
  photoFrame: CvPhotoFrame;
  onPhotoChange: (dataUrl: string | null) => void;
  onFrameChange: (frame: CvPhotoFrame) => void;
  compact?: boolean;
  title?: string;
}

export const ApplicantPhotoUploader: React.FC<ApplicantPhotoUploaderProps> = ({
  photoDataUrl,
  photoFrame,
  onPhotoChange,
  onFrameChange,
  compact = false,
  title = 'Bewerbungsfoto (Bild des Bewerbers)',
}) => {
  const [photoError, setPhotoError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
        onPhotoChange(reader.result);
      }
    };
    reader.onerror = () => {
      setPhotoError('Das Foto konnte nicht gelesen werden. Bitte versuchen Sie es erneut.');
    };
    reader.readAsDataURL(file);
  };

  const handleShapeChange = (shape: CvPhotoShape) => {
    onFrameChange({ ...photoFrame, shape });
  };

  const handleResetFrame = () => {
    onFrameChange({ ...DEFAULT_PHOTO_FRAME, shape: photoFrame.shape });
  };

  const handleRemove = () => {
    onPhotoChange(null);
    setPhotoError(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const previewBoxClass =
    photoFrame.shape === 'modern-round'
      ? compact
        ? 'w-16 h-16 rounded-full'
        : 'w-20 h-20 rounded-full'
      : compact
        ? 'w-[56px] h-[72px] rounded-lg'
        : 'w-[70px] h-[90px] rounded-lg';

  return (
    <div
      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3.5"
      data-testid="applicant-photo-uploader"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          {/* Live Framed Preview */}
          <div
            className={`${previewBoxClass} relative overflow-hidden border-2 border-slate-300 bg-white shadow-xs shrink-0 flex items-center justify-center`}
            data-testid="photo-uploader-preview-frame"
            data-photo-shape={photoFrame.shape}
          >
            {photoDataUrl ? (
              <img
                src={photoDataUrl}
                alt="Live-Vorschau Bewerbungsfoto"
                className="w-full h-full object-cover select-none"
                style={{
                  objectPosition: `${photoFrame.offsetX}% ${photoFrame.offsetY}%`,
                  transform: `scale(${photoFrame.zoom})`,
                  transformOrigin: `${photoFrame.offsetX}% ${photoFrame.offsetY}%`,
                }}
              />
            ) : (
              <Camera className="w-5 h-5 text-slate-400" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-800">{title}</p>
            <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
              Deutsches Passbildformat (3,5 × 4,5 cm) oder modern rund · JPG/PNG (max. 4 MB).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
            data-testid="applicant-photo-file-input"
            aria-label="Bewerbungsfoto hochladen – JPG/PNG"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            data-testid="applicant-photo-upload-btn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#0B1426]" aria-hidden="true" />
            <span>
              {photoDataUrl ? 'Foto ändern' : 'Bewerbungsfoto hochladen – JPG/PNG'}
            </span>
          </button>

          {photoDataUrl && (
            <button
              type="button"
              onClick={handleRemove}
              data-testid="applicant-photo-remove-btn"
              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white hover:bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Foto entfernen</span>
            </button>
          )}
        </div>
      </div>

      {/* Frame Style & Crop Adjustment Controls */}
      <div className="pt-2.5 border-t border-slate-200/80 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-slate-600">
            Rahmenformat wählen:
          </span>
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              aria-pressed={photoFrame.shape === 'classic-rect'}
              data-testid="photo-shape-classic-rect"
              onClick={() => handleShapeChange('classic-rect')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 cursor-pointer ${
                photoFrame.shape === 'classic-rect'
                  ? 'bg-[#0B1426] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <RectangleVertical className="w-3 h-3" aria-hidden="true" />
              <span>Klassisch (3,5 × 4,5 cm)</span>
            </button>
            <button
              type="button"
              aria-pressed={photoFrame.shape === 'modern-round'}
              data-testid="photo-shape-modern-round"
              onClick={() => handleShapeChange('modern-round')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 cursor-pointer ${
                photoFrame.shape === 'modern-round'
                  ? 'bg-[#0F766E] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Circle className="w-3 h-3" aria-hidden="true" />
              <span>Modern rund</span>
            </button>
          </div>
        </div>

        {/* Fine Crop / Zoom Controls when a photo is loaded */}
        {photoDataUrl && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1">
                <label htmlFor="photo-zoom-slider" className="font-medium">
                  Ausschnitt / Zoom
                </label>
                <span className="tabular-nums font-semibold">
                  {Math.round(photoFrame.zoom * 100)}%
                </span>
              </div>
              <input
                id="photo-zoom-slider"
                type="range"
                min={1}
                max={1.8}
                step={0.05}
                value={photoFrame.zoom}
                onChange={(e) =>
                  onFrameChange({ ...photoFrame, zoom: Number(e.target.value) })
                }
                className="w-full accent-[#0B1426] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1">
                <label htmlFor="photo-x-slider" className="font-medium">
                  Horizontal
                </label>
                <span className="tabular-nums">{Math.round(photoFrame.offsetX)}%</span>
              </div>
              <input
                id="photo-x-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={photoFrame.offsetX}
                onChange={(e) =>
                  onFrameChange({ ...photoFrame, offsetX: Number(e.target.value) })
                }
                className="w-full accent-[#0B1426] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1">
                <label htmlFor="photo-y-slider" className="font-medium">
                  Vertikal
                </label>
                <button
                  type="button"
                  onClick={handleResetFrame}
                  className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <RotateCcw className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Zentrieren</span>
                </button>
              </div>
              <input
                id="photo-y-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={photoFrame.offsetY}
                onChange={(e) =>
                  onFrameChange({ ...photoFrame, offsetY: Number(e.target.value) })
                }
                className="w-full accent-[#0B1426] cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {photoError && (
        <p className="text-xs font-medium text-red-700" role="alert">
          {photoError}
        </p>
      )}
    </div>
  );
};
