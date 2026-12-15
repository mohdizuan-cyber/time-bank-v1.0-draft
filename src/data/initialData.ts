import {
  ChildId,
  ChildProfile,
  ChildTaskProgress,
  NotificationItem,
  PendingReview,
  RewardItem,
  TaskItem,
  TransactionItem,
} from '../types';

export const IMAGES = {
  avatarAdam: '/src/assets/images/avatar_adam_v2_1797319800499.jpg',
  avatarSara: '/src/assets/images/avatar_sara_v2_1797319801792.jpg',
  rewardScreenTime: '/src/assets/images/reward_screen_time_1797310245272.jpg',
  rewardPocketMoney: '/src/assets/images/reward_pocket_money_1797310245966.jpg',
  rewardMysteryGift: '/src/assets/images/reward_mystery_gift_1797310246221.jpg',
  proofCleanSink: '/src/assets/images/proof_clean_sink_1797310247592.jpg',
} as const;

export const INITIAL_CHILDREN: Record<ChildId, ChildProfile> = {
  adam: {
    id: 'adam',
    name: 'Adam',
    age: 11,
    label: 'Adam - 11 Tahun',
    avatar: IMAGES.avatarAdam,
    balance: 145,
    dailyGoal: 60,
  },
  sara: {
    id: 'sara',
    name: 'Sara',
    age: 8,
    label: 'Sara - 8 Tahun',
    avatar: IMAGES.avatarSara,
    balance: 95,
    dailyGoal: 45,
  },
};

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'basuh-pinggan',
    title: 'Basuh Pinggan Lepas Makan',
    instruction: 'Ambil gambar singki yang dah bersih',
    points: 15,
    penaltyPoints: 10,
    icon: 'cleaning_services',
    sampleProofImage: IMAGES.proofCleanSink,
  },
  {
    id: 'kerja-sekolah',
    title: 'Siapkan Kerja Sekolah',
    instruction: 'Ambil gambar buku kerja yang telah siap',
    points: 15,
    penaltyPoints: 10,
    icon: 'menu_book',
    sampleProofImage: IMAGES.proofCleanSink,
  },
  {
    id: 'kemas-bilik',
    title: 'Kemas Bilik Tidur',
    instruction: 'Ambil gambar katil dan meja yang kemas',
    points: 10,
    penaltyPoints: 10,
    icon: 'bed',
    sampleProofImage: IMAGES.proofCleanSink,
  },
  {
    id: 'solat-zuhur',
    title: 'Solat Zuhur On Time',
    instruction: 'Ambil gambar sejadah selepas selesai solat',
    points: 20,
    penaltyPoints: 10,
    icon: 'mosque',
    sampleProofImage: IMAGES.proofCleanSink,
  },
  {
    id: 'baca-buku',
    title: 'Baca Buku 20 Minit',
    instruction: 'Ambil gambar muka surat buku yang dibaca',
    points: 10,
    penaltyPoints: 5,
    icon: 'auto_stories',
    sampleProofImage: IMAGES.proofCleanSink,
  },
];

export const INITIAL_TASK_PROGRESS: Record<ChildId, Record<string, ChildTaskProgress>> = {
  adam: {
    'basuh-pinggan': {
      status: 'pending',
      submittedAt: '2:10 PM',
      proofImage: IMAGES.proofCleanSink,
    },
    'kerja-sekolah': { status: 'available' },
    'kemas-bilik': { status: 'available' },
    'solat-zuhur': { status: 'approved', submittedAt: '1:45 PM' },
    'baca-buku': { status: 'available' },
  },
  sara: {
    'basuh-pinggan': { status: 'available' },
    'kerja-sekolah': {
      status: 'pending',
      submittedAt: '1:55 PM',
      proofImage: IMAGES.proofCleanSink,
    },
    'kemas-bilik': { status: 'approved', submittedAt: '9:30 AM' },
    'solat-zuhur': { status: 'approved', submittedAt: '1:40 PM' },
    'baca-buku': { status: 'available' },
  },
};

export const INITIAL_REVIEWS: PendingReview[] = [
  {
    id: 'rev-adam-1',
    childId: 'adam',
    taskId: 'basuh-pinggan',
    taskTitle: 'Basuh Pinggan Lepas Makan',
    points: 15,
    penaltyPoints: 10,
    icon: 'cleaning_services',
    submittedAt: '2:10 PM',
    proofImage: IMAGES.proofCleanSink,
  },
  {
    id: 'rev-sara-1',
    childId: 'sara',
    taskId: 'kerja-sekolah',
    taskTitle: 'Siapkan Kerja Sekolah',
    points: 15,
    penaltyPoints: 10,
    icon: 'menu_book',
    submittedAt: '1:55 PM',
    proofImage: IMAGES.proofCleanSink,
  },
];

export const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'tx-adam-1',
    childId: 'adam',
    title: 'Solat Zuhur On Time',
    category: 'masuk',
    amount: 20,
    icon: 'mosque',
    dayGroup: 'Hari ini',
    timestampLabel: 'Hari ini, 1:45 PM',
  },
  {
    id: 'tx-adam-2',
    childId: 'adam',
    title: 'Bonus Mak: Tolong Lipat Baju',
    category: 'bonus',
    amount: 10,
    icon: 'stars',
    dayGroup: 'Hari ini',
    timestampLabel: 'Hari ini, 10:00 AM',
  },
  {
    id: 'tx-adam-3',
    childId: 'adam',
    title: 'Tebus: Masa Skrin 30 Minit',
    category: 'tebus',
    amount: -30,
    icon: 'tv',
    dayGroup: 'Semalam',
    timestampLabel: 'Semalam, 8:30 PM',
  },
  {
    id: 'tx-adam-4',
    childId: 'adam',
    title: 'Penalti: Gambar Katil Tak Kemas',
    category: 'penalti',
    amount: -15,
    icon: 'bed',
    dayGroup: 'Semalam',
    timestampLabel: 'Semalam, 4:00 PM',
  },
  {
    id: 'tx-sara-1',
    childId: 'sara',
    title: 'Solat Zuhur On Time',
    category: 'masuk',
    amount: 20,
    icon: 'mosque',
    dayGroup: 'Hari ini',
    timestampLabel: 'Hari ini, 1:40 PM',
  },
  {
    id: 'tx-sara-2',
    childId: 'sara',
    title: 'Kemas Bilik Tidur',
    category: 'masuk',
    amount: 10,
    icon: 'bed',
    dayGroup: 'Hari ini',
    timestampLabel: 'Hari ini, 9:30 AM',
  },
  {
    id: 'tx-sara-3',
    childId: 'sara',
    title: 'Tebus: Masa Skrin 30 Minit',
    category: 'tebus',
    amount: -30,
    icon: 'tv',
    dayGroup: 'Semalam',
    timestampLabel: 'Semalam, 7:45 PM',
  },
];

export const REWARDS_CATALOG: RewardItem[] = [
  {
    id: 'reward-screen-time',
    title: 'Masa Skrin 30 Minit',
    pointsCost: 30,
    image: IMAGES.rewardScreenTime,
    accentColor: 'primary',
  },
  {
    id: 'reward-pocket-money',
    title: 'Wang Saku RM5',
    pointsCost: 100,
    image: IMAGES.rewardPocketMoney,
    accentColor: 'secondary',
  },
  {
    id: 'reward-mystery-gift',
    title: 'Monthly Mystery Gift (ZUS / Tealive)',
    pointsCost: 200,
    image: IMAGES.rewardMysteryGift,
    accentColor: 'tertiary',
    monthlyLimit: 1,
  },
];

export const INITIAL_MONTHLY_USAGE: Record<ChildId, Record<string, number>> = {
  adam: {
    'reward-mystery-gift': 0,
  },
  sara: {
    'reward-mystery-gift': 0,
  },
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    childId: 'adam',
    title: 'Bukti Basuh Pinggan dihantar untuk semakan Mak Ayah.',
    timeLabel: '2:10 PM',
    read: false,
    tone: 'info',
  },
  {
    id: 'notif-2',
    childId: 'adam',
    title: 'Solat Zuhur On Time diluluskan! +20 Mata masuk.',
    timeLabel: '1:45 PM',
    read: false,
    tone: 'success',
  },
  {
    id: 'notif-3',
    childId: 'adam',
    title: 'Bonus Mak: Tolong Lipat Baju (+10 Mata).',
    timeLabel: '10:00 AM',
    read: true,
    tone: 'bonus',
  },
];
