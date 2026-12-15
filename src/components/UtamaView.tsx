import React from 'react';
import { useTimeBank } from '../context/TimeBankContext';
import { TaskStatus } from '../types';

const STATUS_META: Record<
  TaskStatus,
  { label: string; buttonText: string; toneClass: string }
> = {
  available: {
    label: 'Belum dihantar',
    buttonText: 'Hantar Bukti',
    toneClass: 'text-on-surface-variant',
  },
  pending: {
    label: 'Menunggu semakan',
    buttonText: 'Lihat Bukti',
    toneClass: 'text-tertiary font-semibold',
  },
  approved: {
    label: 'Selesai & diluluskan',
    buttonText: 'Selesai',
    toneClass: 'text-primary font-semibold',
  },
  rejected: {
    label: 'Perlu hantar semula',
    buttonText: 'Hantar Semula',
    toneClass: 'text-secondary font-semibold',
  },
};

export const UtamaView: React.FC = () => {
  const {
    activeChild,
    activeChildId,
    setActiveChildId,
    childrenList,
    tasks,
    taskProgress,
    transactions,
    openTaskProof,
    setActiveTab,
  } = useTimeBank();

  const todayEarned = transactions
    .filter((tx) => tx.dayGroup === 'Hari ini' && tx.amount > 0)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const completedCount = tasks.filter(
    (t) => taskProgress[t.id]?.status === 'approved'
  ).length;
  const pendingCount = tasks.filter(
    (t) => taskProgress[t.id]?.status === 'pending'
  ).length;

  const progressPct = Math.min(
    100,
    Math.round((todayEarned / activeChild.dailyGoal) * 100)
  );

  const nextAvailableTask =
    tasks.find((t) => {
      const st = taskProgress[t.id]?.status ?? 'available';
      return st === 'available' || st === 'rejected';
    }) ?? tasks[0];

  return (
    <div className="space-y-6">
      {/* Child Profile Selector Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
            Akaun Anak Aktif
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight text-balance">
            Hai, {activeChild.name}! Jom kumpul mata hari ini
          </h1>
        </div>

        <div
          role="group"
          aria-label="Tukar Profil Anak"
          className="flex items-center gap-1 p-1 bg-surface-container rounded-xl border border-outline-variant/50"
        >
          {childrenList.map((child) => {
            const selected = child.id === activeChildId;
            return (
              <button
                key={child.id}
                type="button"
                onClick={() => setActiveChildId(child.id)}
                className={`min-h-[44px] px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <img
                  src={child.avatar}
                  alt={child.name}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover border border-outline-variant/60 shrink-0"
                />
                <span>{child.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main 2-column responsive layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Balance & Daily Goal */}
        <section className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-r from-[#0b9c8a] via-[#0bb082] to-[#0cbd79] rounded-2xl p-6 text-white space-y-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-14 h-14 rounded-full overflow-hidden border-[2.5px] border-white shadow-sm shrink-0 bg-surface-container-lowest">
                  <img
                    src={activeChild.avatar}
                    alt={activeChild.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/90 truncate">
                    Baki PointPay {activeChild.name}
                  </p>
                  <p className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
                    {activeChild.balance} Mata
                  </p>
                </div>
              </div>
              <div className="w-11 h-11 rounded-full bg-surface-container-lowest flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined material-symbols-filled text-primary text-[24px]">
                  account_balance_wallet
                </span>
              </div>
            </div>

            {/* Daily Goal Bar */}
            <div className="bg-surface-container-lowest/90 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-on-surface-variant">
                  Sasaran masa ({todayEarned}/{activeChild.dailyGoal}mata)
                </span>
                <span className="text-primary tabular-nums">{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-surface-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant pt-0.5">
                <span>{completedCount} selesai</span>
                <span aria-hidden="true">·</span>
                <span>{pendingCount} menunggu semakan</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => openTaskProof(nextAvailableTask.id)}
                className="min-h-[44px] bg-primary text-on-primary rounded-xl px-4 py-2.5 text-sm font-bold flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined material-symbols-filled text-[18px]">
                  photo_camera
                </span>
                <span>Hantar Bukti</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tebus')}
                className="min-h-[44px] bg-surface-container-lowest text-on-surface rounded-xl px-4 py-2.5 text-sm font-bold flex items-center justify-center gap-2 hover:bg-surface-container-low active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  redeem
                </span>
                <span>Tebus Hadiah</span>
              </button>
            </div>
          </div>

          {/* Quick Tip Card */}
          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-bonus/25 text-bonus-text flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined material-symbols-filled text-[22px]">
                lightbulb
              </span>
            </div>
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold text-on-surface">
                Tip Kumpul Mata Pantas
              </h2>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Ambil gambar bukti yang jelas selepas tugasan selesai supaya Mak
                dan Ayah boleh terus luluskan mata anda.
              </p>
            </div>
          </div>
        </section>

        {/* Right Column: Daily Tasks List */}
        <section className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-on-surface">
              Tugasan Harian
            </h2>
            <span className="text-xs font-semibold text-on-surface-variant">
              {tasks.length} Tugasan
            </span>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => {
              const progress = taskProgress[task.id] ?? { status: 'available' };
              const meta = STATUS_META[progress.status];
              const isApproved = progress.status === 'approved';
              const isPending = progress.status === 'pending';

              return (
                <article
                  key={task.id}
                  className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:border-outline-variant"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        isApproved
                          ? 'bg-[#0bb082]/15 text-[#067362]'
                          : isPending
                          ? 'bg-tertiary-fixed text-tertiary'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      <span className="material-symbols-outlined material-symbols-filled text-[24px]">
                        {task.icon}
                      </span>
                    </div>
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-base font-bold text-on-surface leading-snug">
                        {task.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                        <span className="font-bold text-primary tabular-nums">
                          +{task.points} Mata
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={meta.toneClass}>{meta.label}</span>
                        {progress.submittedAt && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{progress.submittedAt}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isApproved}
                    onClick={() => openTaskProof(task.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-all flex items-center justify-center gap-1.5 ${
                      isApproved
                        ? 'bg-surface-container text-on-surface-variant cursor-default'
                        : isPending
                        ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant hover:brightness-95 cursor-pointer'
                        : 'bg-gradient-to-r from-[#0b9c8a] via-[#0bb082] to-[#0cbd79] text-white hover:brightness-95 active:scale-[0.98] cursor-pointer'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {isApproved
                        ? 'check_circle'
                        : isPending
                        ? 'visibility'
                        : 'photo_camera'}
                    </span>
                    <span>{meta.buttonText}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
