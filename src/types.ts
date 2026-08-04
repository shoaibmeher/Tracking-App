export interface DailyLog {
  id: string;
  date: string; // YYYY-MM-DD
  hoursWorked: number;
  revenueEarned: number; // $ earned today toward goal
  workDone: string;
  skillsLearned: string[];
  skillHours: number;
  videoPosted: boolean;
  videoTitle?: string;
  videoLink?: string;
  outreachMethods: string[];
  prospectsContacted: number;
  followUpsSent: number;
  meetingsBooked: number;
  proposalsSent: number;
  notes?: string;
  wins?: string;
  blockers?: string;
  createdAt: string;
}

export interface GoalConfig {
  goalName: string;
  targetDeadline: string; // YYYY-MM-DD
  targetAmount: number; // e.g. 3500
  initialSavings: number; // e.g. 500
  bikeModel: string; // e.g. "Yamaha MT-15 / Duke 200"
  imageUrl?: string;
}

export interface FilterState {
  searchQuery: string;
  dateRange: 'all' | 'this_week' | 'this_month' | 'last_30';
  outreachMethod: string;
  videoOnly: boolean;
  meetingsOnly: boolean;
  sortBy: 'date_desc' | 'date_asc' | 'hours_desc' | 'revenue_desc';
}

export interface TimetableItem {
  id: string;
  timeRange: string; // e.g. "09:00 AM - 11:00 AM"
  activity: string; // e.g. "Cold Outreach & Client Acquisition"
  category: 'outreach' | 'dev' | 'video' | 'learning' | 'other';
  targetHours: number;
  completed: boolean;
}

