import React, { useState } from 'react';
import { useTimeBank } from '../context/TimeBankContext';
import { TransactionCategory } from '../types';

type FilterType = 'semua' | TransactionCategory;

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'semua', label: 'Semua' },
  { key: 'masuk', label: 'Masuk' },
  { key: 'bonus', label: 'Bonus' },
  { key: 'penalti', label: 'Penalti' },
  { key: 'tebus', label: 'Tebus' },
];

const CATEGORY_STYLES: Record<
  TransactionCategory,
  { iconBg: string; iconText: string; amountText: string }
> = {
  masuk: {
    iconBg: 'bg-[#7ac943]/15',
    iconText: 'text-primary',
    amountText: 'text-primary',
  },
  bonus: {
    iconBg: 'bg-[#facc15]/20',
    iconText: 'text-[#9a6b00]',
    amountText: 'text-[#9a6b00]',
  },
  tebus: {
    iconBg: 'bg-[#4f54b4]/15',
    iconText: 'text-tertiary',
    amountText: 'text-tertiary',
  },
  penalti: {
    iconBg: 'bg-[#fe70a1]/20',
    iconText: 'text-secondary',
    amountText: 'text-secondary',
  },
};

export const RekodView: React.FC = () => {
  const { activeChild, transactions } = useTimeBank();
  const [filter, setFilter] = useState<FilterType>('semua');

  const totalIn = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalOut = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const filteredTransactions =
    filter === 'semua'
      ? transactions
      : transactions.filter((t) => t.category === filter);

  const groups: ('Hari ini' | 'Semalam')[] = ['Hari ini', 'Semalam'];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Page Title & Bento Summary */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] md:text-[32px] leading-tight font-bold text-on-surface">
              Rekod
            </h1>
            <p className="text-xs md:text-sm font-medium text-on-surface-variant">
              Penyata mata &amp; aktiviti harian {activeChild.name}
            </p>
          </div>
          <div className="bg-primary-fixed/50 text-on-primary-container px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-primary-container/40 shrink-0">
            <span className="material-symbols-outlined material-symbols-filled text-primary text-[18px]">
              account_balance_wallet
            </span>
            <span className="text-xs md:text-sm font-bold text-primary tabular-nums whitespace-nowrap">
              {activeChild.balance} Mata
            </span>
          </div>
        </div>

        {/* Mini Bento Stats */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-primary-container text-on-primary-fixed rounded-xl p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-on-primary-fixed/80">
                Mata Masuk
              </p>
              <p className="text-xl md:text-2xl font-bold text-on-primary-fixed tabular-nums">
                +{totalIn} Mata
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-on-primary-fixed/10 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined material-symbols-filled text-on-primary-fixed">
                trending_up
              </span>
            </div>
          </div>

          <div className="bg-tertiary text-on-tertiary rounded-xl p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold text-on-tertiary/85">
                Tebus &amp; Penalti
              </p>
              <p className="text-xl md:text-2xl font-bold text-on-tertiary tabular-nums">
                -{totalOut} Mata
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-on-tertiary/15 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined material-symbols-filled text-on-tertiary">
                trending_down
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Controls */}
      <section aria-label="Penapis Rekod">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`min-h-[40px] shrink-0 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/60 hover:bg-surface-container'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Transaction List */}
      <section className="space-y-5">
        {filteredTransactions.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-8 text-center space-y-2">
            <span className="material-symbols-outlined text-[36px] text-outline">
              receipt_long
            </span>
            <p className="text-sm font-semibold text-on-surface">
              Tiada rekod untuk kategori ini
            </p>
            <p className="text-xs text-on-surface-variant">
              Cuba pilih penapis lain untuk melihat aktiviti {activeChild.name}.
            </p>
          </div>
        ) : (
          groups.map((group) => {
            const items = filteredTransactions.filter((t) => t.dayGroup === group);
            if (items.length === 0) return null;

            return (
              <div key={group} className="space-y-2.5">
                <h2 className="text-xs font-bold text-on-surface-variant px-0.5 uppercase tracking-wider">
                  {group}
                </h2>
                <div className="space-y-2.5">
                  {items.map((tx) => {
                    const style = CATEGORY_STYLES[tx.category];
                    const sign = tx.amount >= 0 ? '+' : '-';
                    return (
                      <article
                        key={tx.id}
                        className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/40 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-11 h-11 rounded-xl ${style.iconBg} ${style.iconText} flex items-center justify-center shrink-0`}
                          >
                            <span className="material-symbols-outlined material-symbols-filled text-[22px]">
                              {tx.icon}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm md:text-base font-bold text-on-surface truncate">
                              {tx.title}
                            </p>
                            <p className="text-xs text-on-surface-variant">
                              {tx.timestampLabel}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 text-sm font-bold tabular-nums whitespace-nowrap ${style.amountText}`}
                        >
                          {sign}
                          {Math.abs(tx.amount)} Mata
                        </span>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};
