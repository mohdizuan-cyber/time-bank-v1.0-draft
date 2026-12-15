import React from 'react';
import { useTimeBank } from '../context/TimeBankContext';

const ACCENT_STYLES = {
  primary: {
    iconColor: 'text-primary',
    ringColor: 'border-outline-variant/60',
  },
  secondary: {
    iconColor: 'text-secondary',
    ringColor: 'border-outline-variant/60',
  },
  tertiary: {
    iconColor: 'text-tertiary',
    ringColor: 'border-outline-variant/60',
  },
} as const;

export const TebusView: React.FC = () => {
  const { activeChild, rewards, monthlyUsage, redeemReward } = useTimeBank();

  return (
    <div className="space-y-6">
      {/* Top Balance Bar */}
      <section className="bg-gradient-to-r from-[#0b9c8a] via-[#0bb082] to-[#0cbd79] rounded-2xl p-6 text-white relative overflow-hidden shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
              Katalog Ganjaran
            </p>
            <h1 className="text-[26px] md:text-[32px] leading-tight font-bold text-white tabular-nums drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
              Baki Anda: {activeChild.balance} Mata
            </h1>
          </div>
          <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined material-symbols-filled text-primary text-[28px]">
              monetization_on
            </span>
          </div>
        </div>
      </section>

      {/* Section Header */}
      <div className="flex items-center justify-between pt-1">
        <h2 className="text-xl font-bold text-on-surface">
          Pilih Ganjaran Anda
        </h2>
        <span className="text-xs font-semibold text-on-secondary-fixed-variant">
          {rewards.length} Tersedia
        </span>
      </div>

      {/* Reward Catalog Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rewards.map((reward) => {
          const usedCount = monthlyUsage[reward.id] ?? 0;
          const isLimitReached =
            reward.monthlyLimit !== undefined && usedCount >= reward.monthlyLimit;
          const missingPoints = Math.max(0, reward.pointsCost - activeChild.balance);
          const canAfford = missingPoints === 0 && !isLimitReached;
          const accent = ACCENT_STYLES[reward.accentColor];

          return (
            <article
              key={reward.id}
              className={`bg-surface-container-lowest rounded-xl p-4 border ${accent.ringColor} flex flex-col justify-between gap-4`}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-surface-container-low shrink-0 overflow-hidden p-1">
                  <img
                    src={reward.image}
                    alt={reward.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  {reward.monthlyLimit !== undefined && (
                    <p className="text-[11px] font-semibold text-on-tertiary-fixed-variant">
                      Had Minggu Ini: {usedCount}/{reward.monthlyLimit}
                    </p>
                  )}
                  <h3 className="text-base font-bold text-on-surface leading-snug">
                    {reward.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant tabular-nums">
                    <span
                      className={`material-symbols-outlined material-symbols-filled text-[15px] ${accent.iconColor}`}
                    >
                      stars
                    </span>
                    <span>{reward.pointsCost} Mata</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={!canAfford}
                onClick={() => redeemReward(reward.id)}
                className={`w-full min-h-[44px] font-semibold text-sm px-5 py-2.5 rounded-xl transition-all whitespace-nowrap ${
                  canAfford
                    ? 'bg-gradient-to-r from-[#0b9c8a] via-[#0bb082] to-[#0cbd79] text-white hover:brightness-95 active:scale-[0.98] cursor-pointer'
                    : 'bg-surface-container-high text-on-surface-variant cursor-not-allowed opacity-80'
                }`}
              >
                {isLimitReached
                  ? 'Had Minggu Ini Dicapai'
                  : canAfford
                  ? 'Tebus Sekarang'
                  : `Perlu ${missingPoints} Mata Lagi`}
              </button>
            </article>
          );
        })}
      </section>
    </div>
  );
};
