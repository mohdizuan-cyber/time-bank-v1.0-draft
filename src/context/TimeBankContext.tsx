import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CHILDREN,
  INITIAL_MONTHLY_USAGE,
  INITIAL_NOTIFICATIONS,
  INITIAL_REVIEWS,
  INITIAL_TASK_PROGRESS,
  INITIAL_TASKS,
  INITIAL_TRANSACTIONS,
  REWARDS_CATALOG,
} from '../data/initialData';
import {
  ChildId,
  ChildProfile,
  ChildTaskProgress,
  NotificationItem,
  PendingReview,
  RewardItem,
  TabKey,
  TaskItem,
  TransactionItem,
} from '../types';

const STORAGE_KEY = 'timebank_app_state_v1';

interface PersistedState {
  activeChildId: ChildId;
  children: Record<ChildId, ChildProfile>;
  taskProgress: Record<ChildId, Record<string, ChildTaskProgress>>;
  reviews: PendingReview[];
  transactions: TransactionItem[];
  monthlyUsage: Record<ChildId, Record<string, number>>;
  notifications: NotificationItem[];
}

function getDefaultState(): PersistedState {
  return {
    activeChildId: 'adam',
    children: INITIAL_CHILDREN,
    taskProgress: INITIAL_TASK_PROGRESS,
    reviews: INITIAL_REVIEWS,
    transactions: INITIAL_TRANSACTIONS,
    monthlyUsage: INITIAL_MONTHLY_USAGE,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (!parsed.children || !parsed.transactions) return getDefaultState();
    const defaults = getDefaultState();
    return {
      ...defaults,
      ...parsed,
      children: {
        adam: {
          ...defaults.children.adam,
          ...parsed.children.adam,
          avatar: defaults.children.adam.avatar,
          dailyGoal: defaults.children.adam.dailyGoal,
        },
        sara: {
          ...defaults.children.sara,
          ...parsed.children.sara,
          avatar: defaults.children.sara.avatar,
          dailyGoal: defaults.children.sara.dailyGoal,
        },
      },
    };
  } catch {
    return getDefaultState();
  }
}

function formatCurrentTimeLabel(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

interface TimeBankContextValue {
  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;
  activeProofTaskId: string | null;
  openTaskProof: (taskId: string) => void;
  closeTaskProof: () => void;
  activeChildId: ChildId;
  setActiveChildId: (id: ChildId) => void;
  activeChild: ChildProfile;
  childrenList: ChildProfile[];
  tasks: TaskItem[];
  rewards: RewardItem[];
  taskProgress: Record<string, ChildTaskProgress>;
  reviews: PendingReview[];
  transactions: TransactionItem[];
  monthlyUsage: Record<string, number>;
  notifications: NotificationItem[];
  unreadCount: number;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  submitTaskProof: (taskId: string, proofImage: string) => void;
  approveReview: (reviewId: string) => void;
  rejectReview: (reviewId: string) => void;
  resetReviewResolution: (reviewId: string) => void;
  giveBonus: (childId: ChildId, points: number, reason: string) => void;
  redeemReward: (rewardId: string) => boolean;
  markNotificationsRead: () => void;
  resetDemoData: () => void;
}

const TimeBankContext = createContext<TimeBankContextValue | null>(null);

export const TimeBankProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadState);
  const [activeTab, setActiveTab] = useState<TabKey>('utama');
  const [activeProofTaskId, setActiveProofTaskId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const setActiveChildId = (id: ChildId) => {
    setState((prev) => ({ ...prev, activeChildId: id }));
  };

  const openTaskProof = (taskId: string) => {
    setActiveProofTaskId(taskId);
  };

  const closeTaskProof = () => {
    setActiveProofTaskId(null);
  };

  const submitTaskProof = (taskId: string, proofImage: string) => {
    const task = INITIAL_TASKS.find((t) => t.id === taskId);
    if (!task) return;
    const timeLabel = formatCurrentTimeLabel();
    const childId = state.activeChildId;
    const childName = state.children[childId].name;

    setState((prev) => {
      const existingPendingIdx = prev.reviews.findIndex(
        (r) => r.childId === childId && r.taskId === taskId && !r.resolution
      );
      const nextReview: PendingReview = {
        id: `rev-${Date.now()}`,
        childId,
        taskId,
        taskTitle: task.title,
        points: task.points,
        penaltyPoints: task.penaltyPoints,
        icon: task.icon,
        submittedAt: timeLabel,
        proofImage,
      };
      const updatedReviews =
        existingPendingIdx >= 0
          ? prev.reviews.map((r, idx) => (idx === existingPendingIdx ? nextReview : r))
          : [nextReview, ...prev.reviews];

      return {
        ...prev,
        taskProgress: {
          ...prev.taskProgress,
          [childId]: {
            ...prev.taskProgress[childId],
            [taskId]: {
              status: 'pending',
              submittedAt: timeLabel,
              proofImage,
            },
          },
        },
        reviews: updatedReviews,
        notifications: [
          {
            id: `notif-${Date.now()}`,
            childId,
            title: `${childName} hantar bukti "${task.title}" untuk semakan.`,
            timeLabel,
            read: false,
            tone: 'info',
          },
          ...prev.notifications,
        ],
      };
    });

    showToast('Dihantar! Menunggu semakan Mak Ayah.');
  };

  const approveReview = (reviewId: string) => {
    const target = state.reviews.find((r) => r.id === reviewId);
    if (!target || target.resolution) return;
    const timeLabel = formatCurrentTimeLabel();

    setState((prev) => {
      const child = prev.children[target.childId];
      const newBalance = child.balance + target.points;
      const newTx: TransactionItem = {
        id: `tx-${Date.now()}`,
        childId: target.childId,
        title: target.taskTitle,
        category: 'masuk',
        amount: target.points,
        icon: target.icon,
        dayGroup: 'Hari ini',
        timestampLabel: `Hari ini, ${timeLabel}`,
      };

      return {
        ...prev,
        children: {
          ...prev.children,
          [target.childId]: {
            ...child,
            balance: newBalance,
          },
        },
        taskProgress: {
          ...prev.taskProgress,
          [target.childId]: {
            ...prev.taskProgress[target.childId],
            [target.taskId]: {
              ...prev.taskProgress[target.childId][target.taskId],
              status: 'approved',
            },
          },
        },
        reviews: prev.reviews.map((r) =>
          r.id === reviewId ? { ...r, resolution: 'approved' } : r
        ),
        transactions: [newTx, ...prev.transactions],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            childId: target.childId,
            title: `${target.taskTitle} diluluskan! +${target.points} Mata dikreditkan.`,
            timeLabel,
            read: false,
            tone: 'success',
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const rejectReview = (reviewId: string) => {
    const target = state.reviews.find((r) => r.id === reviewId);
    if (!target || target.resolution) return;
    const timeLabel = formatCurrentTimeLabel();

    setState((prev) => {
      const child = prev.children[target.childId];
      const newBalance = Math.max(0, child.balance - target.penaltyPoints);
      const newTx: TransactionItem = {
        id: `tx-${Date.now()}`,
        childId: target.childId,
        title: `Penalti: ${target.taskTitle}`,
        category: 'penalti',
        amount: -target.penaltyPoints,
        icon: target.icon,
        dayGroup: 'Hari ini',
        timestampLabel: `Hari ini, ${timeLabel}`,
      };

      return {
        ...prev,
        children: {
          ...prev.children,
          [target.childId]: {
            ...child,
            balance: newBalance,
          },
        },
        taskProgress: {
          ...prev.taskProgress,
          [target.childId]: {
            ...prev.taskProgress[target.childId],
            [target.taskId]: {
              ...prev.taskProgress[target.childId][target.taskId],
              status: 'rejected',
            },
          },
        },
        reviews: prev.reviews.map((r) =>
          r.id === reviewId ? { ...r, resolution: 'rejected' } : r
        ),
        transactions: [newTx, ...prev.transactions],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            childId: target.childId,
            title: `Tugas ditolak & penalti -${target.penaltyPoints} Mata dikenakan.`,
            timeLabel,
            read: false,
            tone: 'warning',
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const resetReviewResolution = (reviewId: string) => {
    const target = state.reviews.find((r) => r.id === reviewId);
    if (!target || !target.resolution) return;
    const wasApproved = target.resolution === 'approved';

    setState((prev) => {
      const child = prev.children[target.childId];
      const revertedBalance = wasApproved
        ? Math.max(0, child.balance - target.points)
        : child.balance + target.penaltyPoints;

      return {
        ...prev,
        children: {
          ...prev.children,
          [target.childId]: {
            ...child,
            balance: revertedBalance,
          },
        },
        taskProgress: {
          ...prev.taskProgress,
          [target.childId]: {
            ...prev.taskProgress[target.childId],
            [target.taskId]: {
              ...prev.taskProgress[target.childId][target.taskId],
              status: 'pending',
            },
          },
        },
        reviews: prev.reviews.map((r) =>
          r.id === reviewId ? { ...r, resolution: undefined } : r
        ),
      };
    });
  };

  const giveBonus = (childId: ChildId, points: number, reason: string) => {
    if (points <= 0) return;
    const timeLabel = formatCurrentTimeLabel();
    const cleanReason = reason.trim() || 'Tolong lipat baju dengan kemas';

    setState((prev) => {
      const child = prev.children[childId];
      const newTx: TransactionItem = {
        id: `tx-${Date.now()}`,
        childId,
        title: `Bonus Mak: ${cleanReason}`,
        category: 'bonus',
        amount: points,
        icon: 'stars',
        dayGroup: 'Hari ini',
        timestampLabel: `Hari ini, ${timeLabel}`,
      };

      return {
        ...prev,
        children: {
          ...prev.children,
          [childId]: {
            ...child,
            balance: child.balance + points,
          },
        },
        transactions: [newTx, ...prev.transactions],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            childId,
            title: `Bonus +${points} Mata diberikan kepada ${child.name}: ${cleanReason}`,
            timeLabel,
            read: false,
            tone: 'bonus',
          },
          ...prev.notifications,
        ],
      };
    });

    showToast(`Bonus +${points} Mata berjaya dihantar!`);
  };

  const redeemReward = (rewardId: string): boolean => {
    const reward = REWARDS_CATALOG.find((r) => r.id === rewardId);
    if (!reward) return false;
    const childId = state.activeChildId;
    const child = state.children[childId];
    const usedCount = state.monthlyUsage[childId]?.[rewardId] ?? 0;

    if (child.balance < reward.pointsCost) {
      showToast(`Perlu ${reward.pointsCost - child.balance} Mata lagi!`);
      return false;
    }
    if (reward.monthlyLimit && usedCount >= reward.monthlyLimit) {
      showToast('Had penebusan minggu ini telah dicapai.');
      return false;
    }

    const timeLabel = formatCurrentTimeLabel();

    setState((prev) => {
      const currentChild = prev.children[childId];
      const newTx: TransactionItem = {
        id: `tx-${Date.now()}`,
        childId,
        title: `Tebus: ${reward.title}`,
        category: 'tebus',
        amount: -reward.pointsCost,
        icon:
          reward.id === 'reward-screen-time'
            ? 'tv'
            : reward.id === 'reward-pocket-money'
            ? 'payments'
            : 'redeem',
        dayGroup: 'Hari ini',
        timestampLabel: `Hari ini, ${timeLabel}`,
      };

      return {
        ...prev,
        children: {
          ...prev.children,
          [childId]: {
            ...currentChild,
            balance: currentChild.balance - reward.pointsCost,
          },
        },
        monthlyUsage: {
          ...prev.monthlyUsage,
          [childId]: {
            ...prev.monthlyUsage[childId],
            [rewardId]: (prev.monthlyUsage[childId]?.[rewardId] ?? 0) + 1,
          },
        },
        transactions: [newTx, ...prev.transactions],
        notifications: [
          {
            id: `notif-${Date.now()}`,
            childId,
            title: `${reward.title} berjaya ditebus (-${reward.pointsCost} Mata).`,
            timeLabel,
            read: false,
            tone: 'info',
          },
          ...prev.notifications,
        ],
      };
    });

    showToast(`${reward.title} berjaya ditebus!`);
    return true;
  };

  const markNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(getDefaultState());
    setActiveProofTaskId(null);
    showToast('Data demo telah ditetapkan semula.');
  };

  const activeChild = state.children[state.activeChildId];
  const childTransactions = state.transactions.filter(
    (t) => t.childId === state.activeChildId
  );
  const childNotifications = state.notifications.filter(
    (n) => n.childId === state.activeChildId
  );
  const unreadCount = childNotifications.filter((n) => !n.read).length;

  return (
    <TimeBankContext.Provider
      value={{
        activeTab,
        setActiveTab,
        activeProofTaskId,
        openTaskProof,
        closeTaskProof,
        activeChildId: state.activeChildId,
        setActiveChildId,
        activeChild,
        childrenList: Object.values(state.children),
        tasks: INITIAL_TASKS,
        rewards: REWARDS_CATALOG,
        taskProgress: state.taskProgress[state.activeChildId] ?? {},
        reviews: state.reviews,
        transactions: childTransactions,
        monthlyUsage: state.monthlyUsage[state.activeChildId] ?? {},
        notifications: childNotifications,
        unreadCount,
        toastMessage,
        showToast,
        submitTaskProof,
        approveReview,
        rejectReview,
        resetReviewResolution,
        giveBonus,
        redeemReward,
        markNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </TimeBankContext.Provider>
  );
};

export function useTimeBank() {
  const ctx = useContext(TimeBankContext);
  if (!ctx) throw new Error('useTimeBank must be used inside TimeBankProvider');
  return ctx;
}
