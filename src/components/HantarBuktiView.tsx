import React, { useRef, useState } from 'react';
import { useTimeBank } from '../context/TimeBankContext';

export const HantarBuktiView: React.FC = () => {
  const {
    tasks,
    taskProgress,
    activeProofTaskId,
    closeTaskProof,
    submitTaskProof,
    setActiveTab,
  } = useTimeBank();

  const task = tasks.find((t) => t.id === activeProofTaskId) ?? tasks[0];
  const currentProgress = taskProgress[task.id];

  const [capturedImage, setCapturedImage] = useState<string | null>(
    currentProgress?.proofImage ?? null
  );
  const [submittedNow, setSubmittedNow] = useState<boolean>(
    currentProgress?.status === 'pending'
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSimulatedCapture = () => {
    setCapturedImage(task.sampleProofImage);
    setSubmittedNow(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCapturedImage(reader.result);
        setSubmittedNow(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRetake = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCapturedImage(null);
    setSubmittedNow(false);
  };

  const handlePrimaryAction = () => {
    if (!capturedImage) {
      handleSimulatedCapture();
      return;
    }
    if (!submittedNow) {
      submitTaskProof(task.id, capturedImage);
      setSubmittedNow(true);
    }
  };

  return (
    <div className="max-w-lg mx-auto min-h-[calc(100vh-8rem)] flex flex-col justify-between gap-6">
      {/* Top Section: Back Button, Task Title & Reward Indicator */}
      <header className="space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Kembali"
            onClick={closeTaskProof}
            className="w-11 h-11 rounded-xl bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>

          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#0b9c8a] via-[#0bb082] to-[#0cbd79] text-white px-3.5 py-1.5 rounded-full shadow-sm">
            <span className="material-symbols-outlined material-symbols-filled text-[16px]">
              stars
            </span>
            <span className="text-xs font-bold tabular-nums">
              +{task.points} Mata
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
            Hantar Bukti Tugasan
          </p>
          <h1 className="text-[26px] leading-[34px] font-bold text-on-surface tracking-tight">
            {task.title}
          </h1>
        </div>
      </header>

      {/* Center Section: Camera Preview Box & Warning Box */}
      <div className="flex-1 flex flex-col justify-center gap-4">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileUpload}
          className="hidden"
        />

        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (!capturedImage) handleSimulatedCapture();
          }}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !capturedImage) {
              e.preventDefault();
              handleSimulatedCapture();
            }
          }}
          className={`relative w-full aspect-[4/5] max-h-[440px] rounded-xl flex flex-col items-center justify-center p-6 text-center overflow-hidden transition-colors ${
            capturedImage
              ? 'bg-[#0bb082]/10 border-2 border-solid border-[#0bb082]'
              : 'bg-surface-container-lowest border-2 border-dashed border-outline-variant hover:border-[#0bb082] hover:bg-surface-container-low/50 cursor-pointer group'
          }`}
        >
          {!capturedImage ? (
            <div className="flex flex-col items-center gap-4">
              {/* Playful Flat Geometric Vector Illustration from Stitch */}
              <div className="w-28 h-28 flex items-center justify-center group-hover:scale-105 transition-transform">
                <svg
                  fill="none"
                  height="112"
                  viewBox="0 0 112 112"
                  width="112"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="56" cy="56" fill="#e1e0ff" r="48" />
                  <rect fill="#4f54b4" height="44" rx="10" width="60" x="26" y="38" />
                  <path d="M42 38L47 30H65L70 38H42Z" fill="#4f54b4" />
                  <circle cx="56" cy="60" fill="#ffffff" r="14" />
                  <circle cx="56" cy="60" fill="#0bb082" r="9" />
                  <circle cx="75" cy="47" fill="#fe70a1" r="4" />
                </svg>
              </div>
              <div className="space-y-1 max-w-[260px]">
                <p className="text-lg font-semibold text-on-surface">
                  {task.instruction}
                </p>
                <p className="text-sm text-on-surface-variant">
                  Tekan di sini untuk ambil gambar bukti
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="min-h-[40px] px-4 py-1.5 rounded-lg bg-surface-container text-on-surface-variant text-xs font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Atau pilih gambar dari peranti
              </button>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-between gap-3">
              <div className="w-full flex-1 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low relative">
                <img
                  src={capturedImage}
                  alt={`Bukti ${task.title}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 left-2.5 bg-surface-container-lowest/95 px-3 py-1 rounded-full flex items-center gap-1.5 border border-outline-variant/60">
                  <span className="material-symbols-outlined material-symbols-filled text-primary text-[16px]">
                    check_circle
                  </span>
                  <span className="text-xs font-semibold text-on-surface">
                    Gambar Berjaya Diambil
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  Ambil Semula
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface text-xs font-semibold hover:bg-surface-container transition-colors cursor-pointer"
                >
                  Tukar Fail
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Warning Box */}
        <div className="bg-[#fff3cd] border border-[#f5c451] rounded-xl p-4 flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-[#ffe082] text-[#8a5300] flex items-center justify-center shrink-0 mt-0.5">
            <span className="material-symbols-outlined material-symbols-filled text-[18px]">
              warning
            </span>
          </div>
          <p className="text-sm text-[#5c3c00] leading-relaxed">
            Awas! Gambar palsu atau buat sambil lewa dikenakan penalti{' '}
            <span className="text-error font-bold tabular-nums">
              -{task.penaltyPoints} Mata
            </span>
            .
          </p>
        </div>
      </div>

      {/* Bottom Section: Primary Action */}
      <footer className="space-y-2.5">
        <button
          type="button"
          onClick={handlePrimaryAction}
          className={`w-full min-h-[48px] py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
            submittedNow
              ? 'bg-tertiary text-on-tertiary'
              : 'bg-gradient-to-r from-[#0b9c8a] via-[#0bb082] to-[#0cbd79] text-white hover:brightness-95 active:scale-[0.98]'
          }`}
        >
          <span className="material-symbols-outlined material-symbols-filled text-[20px]">
            {submittedNow ? 'task_alt' : 'photo_camera'}
          </span>
          <span>
            {submittedNow
              ? 'Dihantar! Menunggu Semakan'
              : capturedImage
              ? 'Hantar Bukti Sekarang'
              : 'Ambil Gambar & Hantar'}
          </span>
        </button>

        {submittedNow && (
          <button
            type="button"
            onClick={() => {
              closeTaskProof();
              setActiveTab('admin');
            }}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-surface-container text-on-surface-variant text-xs font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            Lihat di Halaman Semakan Mak Ayah (Admin)
          </button>
        )}
      </footer>
    </div>
  );
};
