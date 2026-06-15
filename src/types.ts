export interface Student {
  id: string;
  name: string;
  email: string;
  grade: string;
  avatarUrl: string;
  availablePoints: number;
  lifetimePoints: number;
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  category: 'merchandise' | 'vouchers' | 'experience' | 'privileges';
  stock: number;
  iconName: string;
}

export interface ActivityLog {
  id: string;
  title: string;
  studentName: string;
  description: string;
  points: number;
  category: 'academic' | 'community' | 'leadership' | 'sports' | 'arts';
  date: string;
  status: 'Approved' | 'Pending';
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatarUrl: string;
  grade: string;
  currentPoints: number;
  lifetimePoints: number;
  rank?: number;
  isCurrentUser?: boolean;
}
