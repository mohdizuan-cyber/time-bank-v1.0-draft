import React, { useEffect, useState } from 'react';
import { useTimeBank } from '../context/TimeBankContext';
import { ChildProfile } from '../types';

interface BonusModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetChild: ChildProfile;
}

const PRESET_POINTS = [5, 10, 20, 50];
const SUGGESTED_REASONS = ['Tolong Ibu/Ayah', 'Rajin Mengemas', 'Baca Buku'];

export const BonusModal: React.FC<BonusModalProps> = ({
  isOpen,
  onClose,
  targetChild,
}) => {
  const { giveBonus } = useTimeBank();
  const [selectedPreset, setSelectedPreset] = useState<number | null>(10);
  const [customPoints, setCustomPoints] = useState<string>('');
  const [reason, setReason] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const parsedCustom = parseInt(customPoints, 10);
  const activePoints =
    !Number.isNaN(parsedCustom) && parsedCustom > 0
      ? Math.min(500, parsedCustom)
      : selectedPreset ?? 0;

  const handlePresetClick = (pts: number) => {
    setSelectedPreset(pts);
    setCustomPoints('');
  };

  const handleCustomChange = (val: string) => {
    setCustomPoints(val);
    const num = parseInt(val, 10);
    if (!Number.isNaN(num) && num > 0) {
      setSelectedPreset(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activePoints <= 0) return;
    giveBonus(targetChild.id, activePoints, reason);
    setReason('');
    setCustomPoints('');
    setSelectedPreset(10);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bonus-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[400px] bg-surface rounded-[24px] p-5 sm:p-6 shadow-xl border-2 border-surface-container-highest relative"
      >
        {/* Close Button Top Right */}
        <button
          type="button"
          aria-label="Tutup"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-on-surface-variant transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* Modal Header */}
        <div className="flex flex-col items-center text-center pt-1 pb-5">
          <div className="w-16 h-16 rounded-[20px] bg-bonus flex items-center justify-center mb-3">
            <span className="material-symbols-outlined material-symbols-filled text-on-bonus text-[34px]">
              stars
            </span>
          </div>
          <h2
            id="bonus-modal-title"
            className="text-2xl font-bold text-on-surface tracking-tight"
          >
            Beri Bonus
          </h2>

          {/* Recipient Indicator */}
          <div className="mt-2.5 inline-flex items-center gap-2.5 bg-surface-container border border-outline-variant/60 rounded-full pl-1.5 pr-4 py-1">
            <div className="w-9 h-9 rounded-full bg-[#0bb082]/15 overflow-hidden border border-[#0bb082] shrink-0">
              <img
                src={targetChild.avatar}
                alt={targetChild.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs font-semibold text-on-surface">
              Untuk: {targetChild.name} – {targetChild.age} Tahun
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Quick-Select Bonus Points */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-on-surface-variant">
              Pilih Jumlah Mata
            </label>
            <div className="grid grid-cols-4 gap-2">
              {PRESET_POINTS.map((pts) => {
                const active = selectedPreset === pts && !customPoints;
                return (
                  <button
                    key={pts}
                    type="button"
                    onClick={() => handlePresetClick(pts)}
                    className={`min-h-[44px] py-2.5 px-1 rounded-[14px] border-2 text-xs font-bold text-center transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                      active
                        ? 'bg-bonus border-bonus-dark text-on-bonus'
                        : 'bg-surface-container-lowest border-surface-container-highest text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    +{pts} Mata
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <input
                type="number"
                min={1}
                max={500}
                value={customPoints}
                onChange={(e) => handleCustomChange(e.target.value)}
                placeholder="Atau masukkan jumlah lain"
                className="w-full rounded-[14px] border-2 border-surface-container-highest bg-surface-container-lowest px-4 py-2.5 pr-14 text-sm font-medium text-on-surface placeholder:text-outline focus:border-[#0bb082] focus:outline-none transition-colors tabular-nums"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-outline">
                Mata
              </span>
            </div>
          </div>

          {/* Reason Input */}
          <div className="space-y-2.5">
            <label
              htmlFor="bonus-reason-input"
              className="block text-xs font-semibold text-on-surface-variant"
            >
              Sebab Bonus
            </label>
            <input
              id="bonus-reason-input"
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Tolong lipat baju dengan kemas"
              className="w-full rounded-[14px] border-2 border-surface-container-highest bg-surface-container-lowest px-4 py-3 text-sm font-medium text-on-surface placeholder:text-outline focus:border-[#0bb082] focus:outline-none transition-colors"
            />
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {SUGGESTED_REASONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setReason(chip)}
                  className="min-h-[34px] px-3 py-1 rounded-full bg-surface-container hover:bg-bonus/35 border border-outline-variant/60 text-[11px] font-semibold text-on-surface-variant transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            <button
              type="submit"
              disabled={activePoints <= 0}
              className="w-full min-h-[48px] py-3.5 px-5 rounded-[14px] bg-gradient-to-r from-[#0b9c8a] via-[#0bb082] to-[#0cbd79] hover:brightness-95 active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                redeem
              </span>
              <span className="tabular-nums">
                {activePoints > 0
                  ? `Hantar Bonus (+${activePoints} Mata)`
                  : 'Hantar Bonus'}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] py-2.5 rounded-[14px] text-xs font-semibold text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
