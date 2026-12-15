import React, { useEffect, useRef, useState } from 'react';
import { useTimeBank } from '../context/TimeBankContext';
import { BonusModal } from './BonusModal';

export const AdminView: React.FC = () => {
  const {
    activeChild,
    activeChildId,
    setActiveChildId,
    childrenList,
    reviews,
    approveReview,
    rejectReview,
    resetReviewResolution,
    setActiveTab,
  } = useTimeBank();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [bonusModalOpen, setBonusModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const childReviews = reviews.filter((r) => r.childId === activeChildId);
  const unresolvedCount = childReviews.filter((r) => !r.resolution).length;

  return (
    <div className="space-y-6">
      {/* Top Bar: Child Switcher + Beri Bonus */}
      <section className="flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            className="w-full min-h-[48px] flex items-center justify-between gap-2 bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2.5 text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={activeChild.avatar}
                alt={activeChild.name}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-primary-container shrink-0"
              />
              <span className="text-sm font-bold truncate">
                {activeChild.label}
              </span>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant shrink-0">
              expand_more
            </span>
          </button>

          {dropdownOpen && (
            <div className="absolute left-0 right-0 mt-2 bg-surface-container-lowest border border-outline-variant rounded-xl z-30 overflow-hidden shadow-md">
              {childrenList.map((child) => {
                const selected = child.id === activeChildId;
                return (
                  <button
                    key={child.id}
                    type="button"
                    onClick={() => {
                      setActiveChildId(child.id);
                      setDropdownOpen(false);
                    }}
                    className={`w-full min-h-[48px] text-left px-4 py-2.5 text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                      selected
                        ? 'text-primary bg-primary-container/15'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={child.avatar}
                        alt={child.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover border border-outline-variant/60 shrink-0"
                      />
                      <span>{child.label}</span>
                    </div>
                    {selected && (
                      <span className="material-symbols-outlined material-symbols-filled text-primary text-[18px]">
                        check_circle
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setBonusModalOpen(true)}
          className="min-h-[48px] bg-[#ffd84d] text-[#1c1c17] rounded-xl px-4 py-2.5 text-sm font-bold flex items-center gap-1.5 shrink-0 hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
        >
          <span>+ Beri Bonus</span>
        </button>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Pending Reviews Column */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-xl font-bold text-on-surface">
              Menunggu Semakan ({unresolvedCount})
            </h1>
            <span className="text-xs font-semibold text-on-surface-variant">
              Mod Mak Ayah
            </span>
          </div>

          {childReviews.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 text-center space-y-2">
              <span className="material-symbols-outlined text-[40px] text-primary">
                verified
              </span>
              <p className="text-base font-bold text-on-surface">
                Semua tugasan {activeChild.name} telah disemak
              </p>
              <p className="text-xs text-on-surface-variant">
                Bukti tugasan baharu yang dihantar akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {childReviews.map((review) => {
                const isApproved = review.resolution === 'approved';
                const isRejected = review.resolution === 'rejected';

                return (
                  <div key={review.id} className="space-y-3">
                    <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
                          <span className="material-symbols-outlined material-symbols-filled">
                            {review.icon}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-base md:text-lg font-bold text-on-surface">
                            {review.taskTitle} (+{review.points} Mata)
                          </h2>
                          <div className="flex items-center gap-1.5 mt-1 text-on-surface-variant text-xs font-medium">
                            <span className="material-symbols-outlined text-[15px]">
                              schedule
                            </span>
                            <span>Dihantar pada {review.submittedAt}</span>
                          </div>
                        </div>
                      </div>

                      <div className="relative rounded-lg overflow-hidden border border-surface-container-high bg-surface-container-low aspect-[16/10]">
                        <img
                          src={review.proofImage}
                          alt={`Bukti ${review.taskTitle}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3 bg-surface-container-lowest/95 px-3 py-1 rounded-full flex items-center gap-1.5 border border-outline-variant/60">
                          <span className="material-symbols-outlined text-primary text-[15px]">
                            photo_camera
                          </span>
                          <span className="text-[11px] font-semibold text-on-surface">
                            Bukti Gambar
                          </span>
                        </div>
                      </div>
                    </article>

                    {!review.resolution ? (
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => approveReview(review.id)}
                          className="min-h-[48px] bg-primary-container text-on-primary-fixed rounded-xl py-3 px-4 text-sm font-bold flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined">check_circle</span>
                          <span className="tabular-nums">Lulus (+{review.points})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => rejectReview(review.id)}
                          className="min-h-[48px] bg-secondary-container text-on-secondary-fixed rounded-xl py-3 px-4 text-sm font-bold flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined">cancel</span>
                          <span>Tolak &amp; Penalti</span>
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`rounded-xl p-4 border flex items-center justify-between gap-3 ${
                          isApproved
                            ? 'border-primary-container bg-primary-container/20 text-on-primary-fixed'
                            : 'border-secondary-container bg-secondary-container/25 text-on-secondary-fixed'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-2xl">
                            {isApproved ? 'celebration' : 'info'}
                          </span>
                          <div>
                            <p className="text-sm font-bold">
                              {isApproved
                                ? `Diluluskan! +${review.points} Mata`
                                : `Tugas Ditolak (-${review.penaltyPoints} Mata)`}
                            </p>
                            <p className="text-xs">
                              {isApproved
                                ? `Baki masa ${activeChild.name} telah dikemas kini.`
                                : isRejected
                                ? `Notifikasi penalti telah dihantar kepada ${activeChild.name}.`
                                : ''}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => resetReviewResolution(review.id)}
                          className="min-h-[36px] px-2 text-xs font-semibold underline cursor-pointer shrink-0"
                        >
                          Set Semula
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Parent Summary & Quick Controls Column */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeChild.avatar}
                  alt={activeChild.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover border-[2.5px] border-primary-container shadow-sm shrink-0"
                />
                <div>
                  <h2 className="text-base font-bold text-on-surface">
                    {activeChild.name} ({activeChild.age} Tahun)
                  </h2>
                  <p className="text-xs font-semibold text-primary tabular-nums">
                    Baki Semasa: {activeChild.balance} Mata
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setBonusModalOpen(true)}
                className="min-h-[44px] rounded-xl bg-bonus text-on-bonus text-xs font-bold px-3 py-2 flex items-center justify-center gap-1.5 hover:brightness-95 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined material-symbols-filled text-[18px]">
                  stars
                </span>
                <span>Beri Bonus</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('rekod')}
                className="min-h-[44px] rounded-xl bg-surface-container text-on-surface text-xs font-bold px-3 py-2 flex items-center justify-center gap-1.5 hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  receipt_long
                </span>
                <span>Lihat Penyata</span>
              </button>
            </div>
          </div>

          <div className="bg-surface-container-low border border-outline-variant/50 rounded-xl p-4 space-y-1.5">
            <h3 className="text-xs font-bold text-on-surface">
              Panduan Semakan Mak Ayah
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Semak gambar bukti yang dihantar anak sebelum meluluskan mata.
              Tugasan yang ditolak akan menolak mata penalti secara automatik dan
              direkodkan dalam penyata Rekod.
            </p>
          </div>
        </aside>
      </div>

      <BonusModal
        isOpen={bonusModalOpen}
        onClose={() => setBonusModalOpen(false)}
        targetChild={activeChild}
      />
    </div>
  );
};
