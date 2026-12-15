import React, { useEffect, useRef, useState } from 'react';
import { useTimeBank } from '../context/TimeBankContext';
import { TabKey } from '../types';

const NAV_ITEMS: { key: TabKey; label: string; icon: string }[] = [
  { key: 'utama', label: 'Utama', icon: 'home' },
  { key: 'tebus', label: 'Tebus', icon: 'redeem' },
  { key: 'rekod', label: 'Rekod', icon: 'receipt_long' },
  { key: 'admin', label: 'Admin', icon: 'admin_panel_settings' },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    activeTab,
    setActiveTab,
    activeProofTaskId,
    closeTaskProof,
    activeChild,
    notifications,
    unreadCount,
    markNotificationsRead,
    resetDemoData,
    toastMessage,
  } = useTimeBank();

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleTabChange = (tab: TabKey) => {
    if (activeProofTaskId) closeTaskProof();
    setActiveTab(tab);
  };

  const handleToggleNotif = () => {
    const next = !notifOpen;
    setNotifOpen(next);
    if (next && unreadCount > 0) {
      markNotificationsRead();
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* TopAppBar: 3-zone contract */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant/40">
        <div className="max-w-5xl mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand + Avatar */}
          <button
            type="button"
            onClick={() => handleTabChange('utama')}
            className="flex items-center gap-3.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border-[2.5px] border-primary-container bg-secondary-fixed shadow-sm shrink-0">
              <img
                src={activeChild.avatar}
                alt={`Profil ${activeChild.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="relative inline-flex items-baseline pt-2.5 text-[30px] md:text-[34px] leading-none font-extrabold tracking-tight whitespace-nowrap shrink-0">
              <span className="text-[#1b2738]">Point</span>
              <span className="relative text-[#ffa216]">
                Pay
                <svg
                  aria-hidden="true"
                  viewBox="0 0 96 52"
                  className="pointer-events-none absolute -top-[18px] -right-1 w-[56px] h-[30px] md:w-[64px] md:h-[34px]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Sparkles */}
                  <path
                    d="M63 5L64.5 9L68.5 10.5L64.5 12L63 16L61.5 12L57.5 10.5L61.5 9L63 5Z"
                    fill="#F59E0B"
                  />
                  <path
                    d="M73 11L74 13.5L76.5 14.5L74 15.5L73 18L72 15.5L69.5 14.5L72 13.5L73 11Z"
                    fill="#F59E0B"
                  />
                  {/* +PTS */}
                  <text
                    x="69"
                    y="27"
                    fill="#FFA216"
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    +PTS
                  </text>
                  {/* Waving Coin Arm */}
                  <path
                    d="M17 31C11 30 7 25 8 21C9 19 12 20 13 23C14 25 16 27 19 28"
                    fill="#FBBF24"
                    stroke="#242B35"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Happy Gold Coin */}
                  <circle
                    cx="36"
                    cy="29"
                    r="16.5"
                    fill="#F59E0B"
                    stroke="#242B35"
                    strokeWidth="2.4"
                  />
                  <circle
                    cx="36"
                    cy="29"
                    r="12"
                    fill="#FFD23F"
                    stroke="#D97706"
                    strokeWidth="1.5"
                  />
                  {/* Coin Face */}
                  <circle cx="31.5" cy="27.5" r="2" fill="#242B35" />
                  <circle cx="40.5" cy="27.5" r="2" fill="#242B35" />
                  <circle cx="30.8" cy="26.8" r="0.6" fill="#FFFFFF" />
                  <circle cx="39.8" cy="26.8" r="0.6" fill="#FFFFFF" />
                  <ellipse cx="28.5" cy="30.5" rx="2.2" ry="1.3" fill="#FB7185" opacity="0.7" />
                  <ellipse cx="43.5" cy="30.5" rx="2.2" ry="1.3" fill="#FB7185" opacity="0.7" />
                  <path
                    d="M33 32.5C33.8 35.2 38.2 35.2 39 32.5Z"
                    fill="#242B35"
                    stroke="#242B35"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                  {/* Peeking Coin in Wallet */}
                  <circle
                    cx="63"
                    cy="30"
                    r="7"
                    fill="#FFD23F"
                    stroke="#242B35"
                    strokeWidth="2.2"
                  />
                  {/* Emerald Green Wallet */}
                  <rect
                    x="51"
                    y="31"
                    width="26"
                    height="17"
                    rx="4.5"
                    fill="#16A36B"
                    stroke="#242B35"
                    strokeWidth="2.3"
                  />
                  <path
                    d="M65 37H78C79.1 37 80 37.9 80 39V41C80 42.1 79.1 43 78 43H65C63.3 43 62 41.7 62 40C62 38.3 63.3 37 65 37Z"
                    fill="#FBBF24"
                    stroke="#242B35"
                    strokeWidth="2"
                  />
                  <circle cx="65.5" cy="40" r="1.3" fill="#242B35" />
                </svg>
              </span>
            </span>
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.key && !activeProofTaskId;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleTabChange(item.key)}
                  className={`relative py-2 px-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Header Action (Notifications) */}
          <div className="relative shrink-0" ref={notifRef}>
            <button
              type="button"
              aria-label="Notifikasi"
              onClick={handleToggleNotif}
              className="relative w-11 h-11 rounded-full bg-surface-container-lowest border border-outline-variant/60 flex items-center justify-center text-on-surface-variant hover:bg-surface-container active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              {unreadCount > 0 && (
                <span
                  aria-label={`${unreadCount} notifikasi belum dibaca`}
                  className="w-2.5 h-2.5 rounded-full bg-secondary-container absolute top-2 right-2 border-2 border-surface-container-lowest"
                />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2.5rem)] bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-lg p-4 z-50 space-y-3">
                <div className="flex items-center justify-between border-b border-outline-variant/40 pb-2.5">
                  <h3 className="text-sm font-bold text-on-surface">
                    Notifikasi {activeChild.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      resetDemoData();
                      setNotifOpen(false);
                    }}
                    className="text-xs font-semibold text-tertiary hover:underline cursor-pointer"
                  >
                    Set Semula Demo
                  </button>
                </div>

                {notifications.length === 0 ? (
                  <p className="text-xs text-on-surface-variant py-4 text-center">
                    Tiada notifikasi baru buat masa ini.
                  </p>
                ) : (
                  <ul className="space-y-2.5 max-h-64 overflow-y-auto">
                    {notifications.slice(0, 6).map((n) => (
                      <li
                        key={n.id}
                        className="p-2.5 rounded-xl bg-surface-container-low text-xs space-y-1"
                      >
                        <p className="font-medium text-on-surface leading-relaxed">
                          {n.title}
                        </p>
                        <p className="text-[11px] text-on-surface-variant">
                          {n.timeLabel}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Toast Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-primary text-on-primary px-5 py-3 rounded-full shadow-md flex items-center gap-2 text-xs font-semibold whitespace-nowrap"
        >
          <span className="material-symbols-outlined material-symbols-filled text-[18px]">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Page Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-5 md:px-8 pt-5 pb-24 md:pb-12">
        {children}
      </main>

      {/* Mobile BottomNavBar */}
      {!activeProofTaskId && (
        <nav
          aria-label="Navigasi Bawah"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/40 flex justify-around items-center px-2 py-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleTabChange(item.key)}
                className={`min-h-[44px] flex flex-col items-center justify-center px-4 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-primary-fixed/50 text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    isActive ? 'material-symbols-filled' : ''
                  }`}
                >
                  {item.icon}
                </span>
                <span
                  className={`text-[11px] leading-tight mt-0.5 ${
                    isActive ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};
