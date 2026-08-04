import { DailyLog, GoalConfig, TimetableItem } from '../types';

const STORAGE_LOGS_KEY = 'november_execution_hub_logs_v1';
const STORAGE_GOAL_KEY = 'november_execution_hub_goal_v1';
const STORAGE_TIMETABLE_KEY = 'november_execution_hub_timetable_v1';

export const DEFAULT_TIMETABLE: TimetableItem[] = [
  { id: 'tt-1', timeRange: '08:30 AM - 09:30 AM', activity: 'Goal Review & Daily Planning', category: 'other', targetHours: 1, completed: true },
  { id: 'tt-2', timeRange: '09:30 AM - 11:30 AM', activity: 'Cold Outreach & Lead Prospecting', category: 'outreach', targetHours: 2, completed: false },
  { id: 'tt-3', timeRange: '11:30 AM - 01:30 PM', activity: 'Client Web Dev & App Building', category: 'dev', targetHours: 2, completed: false },
  { id: 'tt-4', timeRange: '02:30 PM - 04:00 PM', activity: 'Daily Video Challenge & Editing', category: 'video', targetHours: 1.5, completed: false },
  { id: 'tt-5', timeRange: '04:00 PM - 05:30 PM', activity: 'Follow-ups & Discovery Calls', category: 'outreach', targetHours: 1.5, completed: false },
  { id: 'tt-6', timeRange: '05:30 PM - 06:30 PM', activity: 'Skill Practice & Learning', category: 'learning', targetHours: 1, completed: false },
];


export const DEFAULT_GOAL: GoalConfig = {
  goalName: 'Dream Bike Fund (150-200cc)',
  targetDeadline: '2026-11-01',
  targetAmount: 3500,
  initialSavings: 450,
  bikeModel: 'Yamaha MT-15 / KTM Duke 200',
  imageUrl: ''
};

// Generate realistic seed logs for demonstration if localStorage is empty
export function generateSeedLogs(): DailyLog[] {
  const seed: DailyLog[] = [];
  const today = new Date();
  
  const sampleSkills = ['Video Editing', 'Web Dev', 'AI Automation', 'Cold Email', 'Copywriting', 'Sales Outreach'];
  const sampleMethods = [
    ['Cold Email', 'LinkedIn'],
    ['Cold Call', 'Cold SMS'],
    ['Cold Email', 'DM', 'LinkedIn'],
    ['DM', 'Cold SMS'],
    ['Cold Email', 'Cold Call']
  ];

  // Generate 16 consecutive past days up to today
  for (let i = 15; i >= 0; i--) {
    const dateObj = new Date(today);
    dateObj.setDate(today.getDate() - i);
    const dateStr = dateObj.toISOString().split('T')[0];

    const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
    const hours = isWeekend ? 4.5 : Math.floor((Math.random() * 3 + 5) * 10) / 10;
    const revenue = Math.random() > 0.4 ? Math.floor(Math.random() * 4 + 1) * 50 : 0;
    const prospects = Math.floor(Math.random() * 15 + 10);
    const followups = Math.floor(Math.random() * 10 + 5);
    const meetings = Math.random() > 0.5 ? Math.floor(Math.random() * 2 + 1) : 0;
    const proposals = meetings > 0 ? Math.floor(Math.random() * 2) : 0;
    const videoPosted = i !== 4; // Missed 1 day 4 days ago to demonstrate streak

    seed.push({
      id: `seed-log-${i}`,
      date: dateStr,
      hoursWorked: hours,
      revenueEarned: revenue,
      workDone: i % 2 === 0
        ? `Built client landing page hero component, optimized cold email sequences in Smartlead, and recorded daily video challenge.`
        : `Sent ${prospects} targeted outbound messages to local agency owners. Practiced motion design in Premiere Pro for 1.5 hrs.`,
      skillsLearned: [sampleSkills[i % sampleSkills.length], sampleSkills[(i + 2) % sampleSkills.length]],
      skillHours: 1.5,
      videoPosted: videoPosted,
      videoTitle: videoPosted ? `Day ${16 - i}: Building my $3.5k bike fund live in public` : undefined,
      videoLink: videoPosted ? `https://youtube.com/shorts/sample-${16 - i}` : undefined,
      outreachMethods: sampleMethods[i % sampleMethods.length],
      prospectsContacted: prospects,
      followUpsSent: followups,
      meetingsBooked: meetings,
      proposalsSent: proposals,
      notes: `Energy level solid. Focused on high-leverage outreach before lunch.`,
      wins: revenue > 0 ? `Closed $${revenue} deposit for a landing page audit!` : `Booked ${meetings} discovery call with high-intent prospect.`,
      blockers: i % 3 === 0 ? `Felt slightly distracted by YouTube in the afternoon. Used Pomodoro to reset.` : `None today!`,
      createdAt: dateObj.toISOString()
    });
  }

  return seed;
}

export function loadLogsFromStorage(): DailyLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_LOGS_KEY);
    if (!raw) {
      saveLogsToStorage([]);
      return [];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      // Remove dummy seed logs if present to maintain a clean dataset
      const cleanLogs = parsed.filter((l: DailyLog) => !l.id || !l.id.startsWith('seed-log-'));
      if (cleanLogs.length !== parsed.length) {
        saveLogsToStorage(cleanLogs);
      }
      return cleanLogs;
    }
    return [];
  } catch (err) {
    console.error('Failed to load logs from storage:', err);
    return [];
  }
}

export function saveLogsToStorage(logs: DailyLog[]): void {
  try {
    localStorage.setItem(STORAGE_LOGS_KEY, JSON.stringify(logs));
  } catch (err) {
    console.error('Failed to save logs to storage:', err);
  }
}

export function loadGoalFromStorage(): GoalConfig {
  try {
    const raw = localStorage.getItem(STORAGE_GOAL_KEY);
    if (!raw) {
      saveGoalToStorage(DEFAULT_GOAL);
      return DEFAULT_GOAL;
    }
    const parsed = JSON.parse(raw);
    const goalConfig = { ...DEFAULT_GOAL, ...parsed };
    if (goalConfig.targetDeadline === '2026-11-30') {
      goalConfig.targetDeadline = '2026-11-01';
      saveGoalToStorage(goalConfig);
    }
    return goalConfig;
  } catch (err) {
    console.error('Failed to load goal config from storage:', err);
    return DEFAULT_GOAL;
  }
}

export function saveGoalToStorage(goal: GoalConfig): void {
  try {
    localStorage.setItem(STORAGE_GOAL_KEY, JSON.stringify(goal));
  } catch (err) {
    console.error('Failed to save goal config to storage:', err);
  }
}

export function calculateStreak(logs: DailyLog[]): { currentStreak: number; bestStreak: number } {
  if (!logs.length) return { currentStreak: 0, bestStreak: 0 };

  // Sort logs by date ascending YYYY-MM-DD
  const sorted = [...logs].sort((a, b) => a.date.localeCompare(b.date));
  
  // Map date to boolean indicating if daily core execution was completed
  // (Video posted AND at least 1 outreach or work hour done)
  const dateMap = new Map<string, boolean>();
  sorted.forEach(l => {
    const executed = l.videoPosted && (l.prospectsContacted > 0 || l.hoursWorked > 0);
    dateMap.set(l.date, executed);
  });

  const todayStr = new Date().toISOString().split('T')[0];
  const yesterdayObj = new Date();
  yesterdayObj.setDate(yesterdayObj.getDate() - 1);
  const yesterdayStr = yesterdayObj.toISOString().split('T')[0];

  let currentStreak = 0;
  let checkDate = new Date();
  
  // If today isn't logged/executed yet, start checking from yesterday so current streak doesn't immediately break in the morning
  if (!dateMap.get(todayStr)) {
    checkDate = yesterdayObj;
  }

  while (true) {
    const dStr = checkDate.toISOString().split('T')[0];
    if (dateMap.get(dStr)) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  // Calculate best streak historically
  let bestStreak = 0;
  let tempStreak = 0;
  const uniqueDates = Array.from(dateMap.keys()).sort();

  for (let i = 0; i < uniqueDates.length; i++) {
    const dStr = uniqueDates[i];
    if (dateMap.get(dStr)) {
      tempStreak++;
      if (tempStreak > bestStreak) bestStreak = tempStreak;
    } else {
      tempStreak = 0;
    }
  }

  return { currentStreak, bestStreak };
}

export function calculateDaysRemaining(targetDeadline: string): number {
  try {
    const deadline = new Date(targetDeadline + 'T23:59:59');
    const now = new Date();
    const diffTime = deadline.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  } catch {
    return 0;
  }
}

export function downloadJsonBackup(logs: DailyLog[], goal: GoalConfig) {
  const data = {
    app: 'November Execution Hub',
    exportedAt: new Date().toISOString(),
    goal,
    logs
  };
  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute('download', `november_goal_backup_${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function importJsonBackup(jsonText: string): { logs: DailyLog[]; goal?: GoalConfig } | null {
  try {
    const parsed = JSON.parse(jsonText);
    if (parsed.logs && Array.isArray(parsed.logs)) {
      return {
        logs: parsed.logs,
        goal: parsed.goal || undefined
      };
    } else if (Array.isArray(parsed)) {
      return { logs: parsed };
    }
    return null;
  } catch (err) {
    console.error('Failed to parse import JSON:', err);
    return null;
  }
}

export function loadTimetableFromStorage(): TimetableItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_TIMETABLE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_TIMETABLE_KEY, JSON.stringify(DEFAULT_TIMETABLE));
      return DEFAULT_TIMETABLE;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_TIMETABLE;
  } catch {
    return DEFAULT_TIMETABLE;
  }
}

export function saveTimetableToStorage(timetable: TimetableItem[]): void {
  try {
    localStorage.setItem(STORAGE_TIMETABLE_KEY, JSON.stringify(timetable));
  } catch (err) {
    console.error('Failed to save timetable to storage:', err);
  }
}

