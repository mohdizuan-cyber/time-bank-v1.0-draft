export type TabKey = 'utama' | 'tebus' | 'rekod' | 'admin';

export type ChildId = 'adam' | 'sara';

export type TaskStatus = 'available' | 'pending' | 'approved' | 'rejected';

export type TransactionCategory = 'masuk' | 'bonus' | 'penalti' | 'tebus';

export interface ChildProfile {
  id: ChildId;
  name: string;
  age: number;
  label: string;
  avatar: string;
  balance: number;
  dailyGoal: number;
}

export interface TaskItem {
  id: string;
  title: string;
  instruction: string;
  points: number;
  penaltyPoints: number;
  icon: string;
  sampleProofImage: string;
}

export interface ChildTaskProgress {
  status: TaskStatus;
  submittedAt?: string;
  proofImage?: string;
}

export interface PendingReview {
  id: string;
  childId: ChildId;
  taskId: string;
  taskTitle: string;
  points: number;
  penaltyPoints: number;
  icon: string;
  submittedAt: string;
  proofImage: string;
  resolution?: 'approved' | 'rejected';
}

export interface TransactionItem {
  id: string;
  childId: ChildId;
  title: string;
  category: TransactionCategory;
  amount: number;
  icon: string;
  dayGroup: 'Hari ini' | 'Semalam';
  timestampLabel: string;
}

export interface RewardItem {
  id: string;
  title: string;
  pointsCost: number;
  image: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  monthlyLimit?: number;
}

export interface NotificationItem {
  id: string;
  childId: ChildId;
  title: string;
  timeLabel: string;
  read: boolean;
  tone: 'success' | 'warning' | 'info' | 'bonus';
}
