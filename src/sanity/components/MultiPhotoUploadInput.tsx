'use client';

/**
 * MultiPhotoUploadInput — Safe, teacher-friendly bulk photo uploader for Sanity v6 array<image> fields.
 *
 * Prevents Sanity's built-in UploadProgress modal crash
 * (`TypeError: Cannot read properties of undefined (reading 'name') at UploadProgress`)
 * by uploading files directly via `client.assets.upload` and inserting clean asset references
 * without touching Sanity's `_upload` draft state.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  insert,
  set,
  setIfMissing,
  useClient,
  type ArrayOfObjectsInputProps,
} from 'sanity';

interface UploadProgressState {
  current: number;
  total: number;
  fileName: string;
}

interface UploadedImageItem {
  _type: 'image';
  _key: string;
  asset: {
    _type: 'reference';
    _ref: string;
  };
}

function generateItemKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().slice(0, 8);
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`.slice(0, 8);
}

function isImageFile(file: File): boolean {
  if (file.type && file.type.startsWith('image/')) return true;
  return /\.(jpe?g|png|gif|webp|avif|bmp|svg|heic|heif)$/i.test(file.name);
}

function isBrokenUploadItem(item: unknown): boolean {
  if (!item || typeof item !== 'object') return false;
  const rec = item as Record<string, unknown>;
  if (!('_upload' in rec)) return false;

  const upload = rec._upload;
  if (!upload || typeof upload !== 'object') return true;

  const file = (upload as Record<string, unknown>).file;
  if (!file || typeof file !== 'object') return true;

  const name = (file as Record<string, unknown>).name;
  return typeof name !== 'string' || name.trim().length === 0;
}

function sanitizeArrayValue<T extends { _key: string }>(
  val: T[] | undefined
): { sanitized: T[] | undefined; hadBroken: boolean } {
  if (!Array.isArray(val)) {
    return { sanitized: val, hadBroken: false };
  }

  let hadBroken = false;
  const cleaned: T[] = [];

  for (const item of val) {
    if (isBrokenUploadItem(item)) {
      hadBroken = true;
      const rec = item as Record<string, unknown>;
      // Preserve item if the asset reference already resolved, stripping only broken _upload
      if (rec.asset && typeof rec.asset === 'object' && '_ref' in rec.asset) {
        const rest = { ...rec };
        delete rest._upload;
        cleaned.push(rest as T);
      }
      // Otherwise discard the incomplete stuck _upload object
      continue;
    }
    cleaned.push(item);
  }

  return { sanitized: cleaned, hadBroken };
}

export function MultiPhotoUploadInput(props: ArrayOfObjectsInputProps) {
  const { value, onChange, renderDefault, readOnly } = props;
  const client = useClient({ apiVersion: '2024-01-01' });

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cleanupAppliedRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgressState | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Synchronously sanitize array value so Sanity's inner UploadProgress never receives broken _upload entries
  const { sanitized: sanitizedValue, hadBroken } = useMemo(
    () => sanitizeArrayValue(value),
    [value]
  );

  // Automatically remove any stuck incomplete _upload entries persisted in the draft document
  useEffect(() => {
    if (hadBroken && Array.isArray(sanitizedValue) && !readOnly) {
      if (!cleanupAppliedRef.current) {
        cleanupAppliedRef.current = true;
        onChange(set(sanitizedValue));
      }
    } else {
      cleanupAppliedRef.current = false;
    }
  }, [hadBroken, sanitizedValue, onChange, readOnly]);

  const handleFilesUpload = useCallback(
    async (fileList: FileList | File[]) => {
      if (readOnly) return;

      const allFiles = Array.from(fileList);
      const imageFiles = allFiles.filter(isImageFile);

      if (imageFiles.length === 0) {
        setErrorMsg(
          'படக் கோப்புகள் (JPG, PNG, WEBP) மட்டுமே பதிவேற்ற முடியும். Please select valid image files.'
        );
        return;
      }

      setErrorMsg(null);
      setSuccessMsg(null);

      const uploadedImageItems: UploadedImageItem[] = [];
      const failedNames: string[] = [];
      const total = imageFiles.length;

      for (let i = 0; i < total; i++) {
        const file = imageFiles[i];
        setUploadProgress({
          current: i + 1,
          total,
          fileName: file.name,
        });

        try {
          const asset = await client.assets.upload('image', file, {
            filename: file.name,
          });

          uploadedImageItems.push({
            _type: 'image',
            _key: generateItemKey(),
            asset: {
              _type: 'reference',
              _ref: asset._id,
            },
          });
        } catch (err) {
          console.error(`Failed to upload "${file.name}":`, err);
          failedNames.push(file.name);
        }
      }

      setUploadProgress(null);

      if (uploadedImageItems.length > 0) {
        onChange([
          setIfMissing([]),
          insert(uploadedImageItems, 'after', [-1]),
        ]);
        setSuccessMsg(
          `✅ ${uploadedImageItems.length} புகைப்படம்(கள்) வெற்றிகரமாக பதிவேற்றப்பட்டன! / Successfully uploaded ${uploadedImageItems.length} photo(s).`
        );
        setTimeout(() => setSuccessMsg(null), 6000);
      }

      if (failedNames.length > 0) {
        setErrorMsg(
          `சில படங்களை பதிவேற்ற முடியவில்லை (${failedNames.join(', ')}). Failed to upload ${failedNames.length} file(s).`
        );
      }
    },
    [client, onChange, readOnly]
  );

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        void handleFilesUpload(files);
      }
      // Reset so re-selecting the exact same file(s) triggers onChange again
      e.target.value = '';
    },
    [handleFilesUpload]
  );

  const hasOsFiles = (e: React.DragEvent): boolean => {
    const types = e.dataTransfer?.types;
    if (!types) return false;
    return Array.from(types).includes('Files');
  };

  // Capture-phase handlers ensure OS file drops anywhere in the photos field use our safe uploader
  // instead of Sanity's buggy built-in drag-and-drop _upload handler, while preserving thumbnail sorting.
  const handleContainerDragOverCapture = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      if (readOnly || !hasOsFiles(e)) return;
      e.preventDefault();
      e.stopPropagation();
      if (!isDragging) setIsDragging(true);
    },
    [readOnly, isDragging]
  );

  const handleContainerDragLeave = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
        setIsDragging(false);
      }
    },
    []
  );

  const handleContainerDropCapture = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      if (readOnly) return;
      const files = e.dataTransfer?.files;
      if (!files || files.length === 0) return;

      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (!uploadProgress) {
        void handleFilesUpload(files);
      }
    },
    [readOnly, uploadProgress, handleFilesUpload]
  );

  const openFilePicker = useCallback(() => {
    if (readOnly || uploadProgress) return;
    fileInputRef.current?.click();
  }, [readOnly, uploadProgress]);

  const progressPercent = uploadProgress
    ? Math.round((uploadProgress.current / uploadProgress.total) * 100)
    : 0;

  const safeRenderProps = useMemo(
    () => (hadBroken ? { ...props, value: sanitizedValue } : props),
    [hadBroken, props, sanitizedValue]
  );

  const isUploading = uploadProgress !== null;

  return (
    <div
      onDragOverCapture={handleContainerDragOverCapture}
      onDragLeave={handleContainerDragLeave}
      onDropCapture={handleContainerDropCapture}
      style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
    >
      {/* Hidden native multi-file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
        aria-hidden="true"
      />

      {/* Teacher-Friendly Bulk Photo Dropzone & Multi-Select Button */}
      <div
        role="button"
        tabIndex={readOnly || isUploading ? -1 : 0}
        onClick={openFilePicker}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openFilePicker();
          }
        }}
        style={{
          background: isDragging
            ? 'linear-gradient(135deg, #4C0519 0%, #800020 100%)'
            : 'linear-gradient(135deg, #3B000E 0%, #5A0016 100%)',
          border: isDragging
            ? '2.5px dashed #FDE047'
            : '2px dashed rgba(251, 191, 36, 0.7)',
          borderRadius: '14px',
          padding: '20px 18px',
          textAlign: 'center',
          cursor: readOnly || isUploading ? 'not-allowed' : 'pointer',
          opacity: readOnly ? 0.65 : 1,
          transition: 'all 0.2s ease',
          boxShadow: isDragging
            ? '0 0 0 4px rgba(251, 191, 36, 0.22), 0 8px 20px rgba(0, 0, 0, 0.28)'
            : '0 4px 12px rgba(0, 0, 0, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <div
          style={{
            color: '#FEF3C7',
            fontWeight: 700,
            fontSize: '13.5px',
            lineHeight: 1.5,
            maxWidth: '640px',
          }}
        >
          📸 பல புகைப்படங்களை ஒரே தடவையில் பதிவேற்ற இங்கே கிளிக் செய்யவும் அல்லது
          இழுத்துப் போடவும் / Click or Drag &amp; Drop Multiple Photos Here (5, 10+
          at once)
        </div>

        <button
          type="button"
          disabled={Boolean(readOnly || isUploading)}
          onClick={(e) => {
            e.stopPropagation();
            openFilePicker();
          }}
          style={{
            background: isUploading
              ? 'rgba(253, 230, 138, 0.35)'
              : 'linear-gradient(90deg, #F59E0B, #FBBF24)',
            color: '#3B000E',
            fontWeight: 800,
            fontSize: '12.5px',
            padding: '8px 18px',
            borderRadius: '8px',
            border: 'none',
            cursor: readOnly || isUploading ? 'not-allowed' : 'pointer',
            boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            fontFamily: 'inherit',
          }}
        >
          {isUploading
            ? `⏳ பதிவேற்றப்படுகிறது... (${uploadProgress.current} / ${uploadProgress.total})`
            : '📁 படங்களைத் தெரிவு செய்க / Select Multiple Photos'}
        </button>

        {/* Live Upload Progress Bar & Counter */}
        {uploadProgress && (
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '520px',
              marginTop: '4px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <div
              style={{
                color: '#FDE68A',
                fontSize: '12px',
                fontWeight: 700,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              பதிவேற்றப்படுகிறது... ({uploadProgress.current} /{' '}
              {uploadProgress.total}) — {uploadProgress.fileName}
            </div>
            <div
              style={{
                width: '100%',
                height: '8px',
                borderRadius: '99px',
                background: 'rgba(255, 255, 255, 0.16)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progressPercent}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #F59E0B, #FEF08A)',
                  borderRadius: '99px',
                  transition: 'width 0.25s ease',
                }}
              />
            </div>
          </div>
        )}

        {/* Success Message */}
        {successMsg && !uploadProgress && (
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.2)',
              border: '1px solid rgba(52, 211, 153, 0.5)',
              color: '#A7F3D0',
              fontSize: '12px',
              fontWeight: 700,
              padding: '6px 12px',
              borderRadius: '8px',
            }}
          >
            {successMsg}
          </div>
        )}

        {/* Error Message */}
        {errorMsg && (
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.22)',
              border: '1px solid rgba(248, 113, 113, 0.6)',
              color: '#FECACA',
              fontSize: '12px',
              fontWeight: 700,
              padding: '6px 12px',
              borderRadius: '8px',
            }}
          >
            ⚠️ {errorMsg}
          </div>
        )}
      </div>

      {/* Default Sanity Array Grid below for reordering / inspecting / removing photos */}
      {renderDefault(safeRenderProps)}
    </div>
  );
}
