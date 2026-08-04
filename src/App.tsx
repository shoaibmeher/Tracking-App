import React, { useState, useEffect } from 'react';
import { DailyLog, GoalConfig, TimetableItem } from './types';
import {
  loadLogsFromStorage,
  saveLogsToStorage,
  loadGoalFromStorage,
  saveGoalToStorage,
  loadTimetableFromStorage,
  saveTimetableToStorage,
  calculateStreak,
  generateSeedLogs
} from './utils/storage';
import { HeaderGoalMotivator } from './components/HeaderGoalMotivator';
import { DailyInputForm } from './components/DailyInputForm';
import { DashboardAnalytics } from './components/DashboardAnalytics';
import { LogsHistoryTable } from './components/LogsHistoryTable';
import { WorkTimetableTimer } from './components/WorkTimetableTimer';
import { GoalSettingsModal } from './components/GoalSettingsModal';
import { ExportImportModal } from './components/ExportImportModal';
import { DailySummaryShareModal } from './components/DailySummaryShareModal';
import {
  LayoutDashboard,
  Calendar,
  PlusCircle,
  Bike,
  Sparkles,
  Zap,
  TrendingUp,
  Download,
  Share2,
  Clock
} from 'lucide-react';

export default function App() {
  const [logs, setLogs] = useState<DailyLog[]>(() => loadLogsFromStorage());
  const [goal, setGoal] = useState<GoalConfig>(() => loadGoalFromStorage());
  const [timetable, setTimetable] = useState<TimetableItem[]>(() => loadTimetableFromStorage());

  const [activeTab, setActiveTab] = useState<'dashboard' | 'timetable' | 'history'>('dashboard');

  // Live Focus Work Timer State
  const [activeTimerSeconds, setActiveTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [activeTimerTask, setActiveTimerTask] = useState('General Focus Work');

  // Modal controls
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLog, setEditingLog] = useState<DailyLog | null>(null);

  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  
  const [sharingLog, setSharingLog] = useState<DailyLog | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto save on state change
  useEffect(() => {
    saveLogsToStorage(logs);
  }, [logs]);

  useEffect(() => {
    saveGoalToStorage(goal);
  }, [goal]);

  useEffect(() => {
    saveTimetableToStorage(timetable);
  }, [timetable]);

  // Timer Ticking Hook
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setActiveTimerSeconds(prev => prev + 1);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  const { currentStreak, bestStreak } = calculateStreak(logs);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Timer controls
  const handleStartTimer = (taskName: string) => {
    if (taskName) setActiveTimerTask(taskName);
    setIsTimerRunning(true);
    showToast(`Started work session: "${taskName || 'Focus Work'}" ⏱️`);
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(false);
    showToast('Work focus timer paused.');
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setActiveTimerSeconds(0);
  };

  const handleLogWorkedHours = (hours: number, workTitle: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const existingIndex = logs.findIndex(l => l.date === todayStr);

    let updated: DailyLog[];

    if (existingIndex >= 0) {
      updated = [...logs];
      const todayLog = updated[existingIndex];
      updated[existingIndex] = {
        ...todayLog,
        hoursWorked: parseFloat(((todayLog.hoursWorked || 0) + hours).toFixed(2)),
        workDone: todayLog.workDone
          ? `${todayLog.workDone}\n- ${workTitle} (${hours}h timed focus session)`
          : `${workTitle} (${hours}h timed focus session)`
      };
    } else {
      const newLog: DailyLog = {
        id: `log-${Date.now()}`,
        date: todayStr,
        hoursWorked: hours,
        revenueEarned: 0,
        workDone: `${workTitle} (${hours}h timed focus session)`,
        skillsLearned: ['Deep Work'],
        skillHours: hours,
        videoPosted: false,
        outreachMethods: ['Cold Email'],
        prospectsContacted: 0,
        followUpsSent: 0,
        meetingsBooked: 0,
        proposalsSent: 0,
        notes: `Recorded live timed work session.`,
        createdAt: new Date().toISOString()
      };
      updated = [newLog, ...logs];
    }

    setLogs(updated);
    showToast(`Logged ${hours} hrs of work to today's log! 🔥`);
  };

  // Handlers
  const handleSaveLog = (savedLog: DailyLog) => {
    const existingIndex = logs.findIndex(l => l.id === savedLog.id || l.date === savedLog.date);
    let updated: DailyLog[];

    if (existingIndex >= 0) {
      updated = [...logs];
      updated[existingIndex] = savedLog;
      showToast(`Log for ${savedLog.date} updated successfully!`);
    } else {
      updated = [savedLog, ...logs];
      showToast(`Logged execution for ${savedLog.date}! 🔥`);
    }

    setLogs(updated);
    setIsFormOpen(false);
    setEditingLog(null);
  };

  const handleDeleteLog = (id: string) => {
    const updated = logs.filter(l => l.id !== id);
    setLogs(updated);
    showToast('Log deleted.');
  };

  const handleQuickAddEarnings = (amount: number) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const existingTodayIndex = logs.findIndex(l => l.date === todayStr);

    let updated: DailyLog[];

    if (existingTodayIndex >= 0) {
      updated = [...logs];
      const todayLog = updated[existingTodayIndex];
      const currentRev = todayLog.revenueEarned || 0;
      const newRev = Math.max(0, currentRev + amount);
      updated[existingTodayIndex] = {
        ...todayLog,
        revenueEarned: newRev
      };
    } else {
      const initialRev = Math.max(0, amount);
      const newLog: DailyLog = {
        id: `log-${Date.now()}`,
        date: todayStr,
        hoursWorked: 4,
        revenueEarned: initialRev,
        workDone: amount >= 0
          ? `Quick boost: Added $${amount} toward bike fund today!`
          : `Fund adjustment: Deducted $${Math.abs(amount)} from bike fund.`,
        skillsLearned: ['Web Dev'],
        skillHours: 1,
        videoPosted: true,
        videoTitle: `Day Execution - Bike Fund Adjustment $${amount}`,
        outreachMethods: ['Cold Email'],
        prospectsContacted: 10,
        followUpsSent: 5,
        meetingsBooked: 0,
        proposalsSent: 0,
        notes: `Fund adjustment logged directly into bike fund.`,
        createdAt: new Date().toISOString()
      };
      updated = [newLog, ...logs];
    }

    setLogs(updated);
    if (amount >= 0) {
      showToast(`+$${amount} added to today's earnings! 🏍️`);
    } else {
      showToast(`-$${Math.abs(amount)} deducted from today's earnings.`);
    }
  };

  const handleOpenNewLog = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const todayLog = logs.find(l => l.date === todayStr);
    setEditingLog(todayLog || null);
    setIsFormOpen(true);
  };

  const handleOpenEditLog = (log: DailyLog) => {
    setEditingLog(log);
    setIsFormOpen(true);
  };

  const handleOpenShareLog = (log: DailyLog) => {
    setSharingLog(log);
    setIsShareModalOpen(true);
  };

  const handleResetSeedData = () => {
    const seed = generateSeedLogs();
    setLogs(seed);
    showToast('Demo execution logs re-seeded successfully!');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-zinc-100 font-sans selection:bg-[#F59E0B] selection:text-black pb-16">
      {/* Top Banner / Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-[#F59E0B] text-black font-bold px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-amber-300">
          <Sparkles className="w-4 h-4" />
          {toastMessage}
        </div>
      )}

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">
        {/* Top Header with Motorcycle Goal & Motivator */}
        <HeaderGoalMotivator
          goal={goal}
          logs={logs}
          currentStreak={currentStreak}
          bestStreak={bestStreak}
          onOpenGoalModal={() => setIsGoalModalOpen(true)}
          onOpenShareModal={() => {
            const latestLog = logs[0] || null;
            setSharingLog(latestLog);
            setIsShareModalOpen(true);
          }}
          onOpenExportModal={() => setIsExportModalOpen(true)}
          onOpenNewLogForm={handleOpenNewLog}
          onQuickAddEarnings={handleQuickAddEarnings}
          onOpenTimetableTab={() => setActiveTab('timetable')}
          activeTimerSeconds={activeTimerSeconds}
          isTimerRunning={isTimerRunning}
          activeTimerTask={activeTimerTask}
          onToggleTimer={() => {
            if (isTimerRunning) handlePauseTimer();
            else handleStartTimer(activeTimerTask);
          }}
        />

        {/* Navigation Tabs Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800/80 pb-3 gap-3">
          <div className="flex bg-[#141417] p-1.5 rounded-xl border border-zinc-800 gap-1.5 flex-wrap">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-[#F59E0B] text-zinc-950 font-bold shadow-md shadow-amber-500/10'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard &amp; Analytics
            </button>
            <button
              onClick={() => setActiveTab('timetable')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer relative ${
                activeTab === 'timetable'
                  ? 'bg-[#F59E0B] text-zinc-950 font-bold shadow-md shadow-amber-500/10'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
              }`}
            >
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Timetable &amp; Focus Timer</span>
              {isTimerRunning && (
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-[#F59E0B] text-zinc-950 font-bold shadow-md shadow-amber-500/10'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Logs History ({logs.length})
            </button>
          </div>

          <button
            onClick={handleOpenNewLog}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141417] hover:bg-zinc-800 border border-zinc-800 text-amber-400 font-semibold text-xs transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            + New Daily Log
          </button>
        </div>

        {/* Tab View 1: Analytics Dashboard */}
        {activeTab === 'dashboard' && (
          <DashboardAnalytics
            logs={logs}
            currentStreak={currentStreak}
            bestStreak={bestStreak}
          />
        )}

        {/* Tab View 2: Work Timetable & Focus Timer */}
        {activeTab === 'timetable' && (
          <WorkTimetableTimer
            timetable={timetable}
            onUpdateTimetable={setTimetable}
            onLogWorkedHours={handleLogWorkedHours}
            activeTimerSeconds={activeTimerSeconds}
            isTimerRunning={isTimerRunning}
            activeTimerTask={activeTimerTask}
            onStartTimer={handleStartTimer}
            onPauseTimer={handlePauseTimer}
            onResetTimer={handleResetTimer}
          />
        )}

        {/* Tab View 3: Logs History Table */}
        {activeTab === 'history' && (
          <LogsHistoryTable
            logs={logs}
            onEditLog={handleOpenEditLog}
            onDeleteLog={handleDeleteLog}
            onShareLog={handleOpenShareLog}
          />
        )}
      </main>

      {/* Floating Action Button on Mobile */}
      <div className="fixed bottom-6 right-6 sm:hidden z-40">
        <button
          onClick={handleOpenNewLog}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 flex items-center justify-center shadow-2xl shadow-amber-500/40 cursor-pointer active:scale-95"
          title="Add Daily Execution Log"
        >
          <PlusCircle className="w-7 h-7" />
        </button>
      </div>

      {/* Modals */}
      <DailyInputForm
        isOpen={isFormOpen}
        existingLog={editingLog}
        onSaveLog={handleSaveLog}
        onCancel={() => {
          setIsFormOpen(false);
          setEditingLog(null);
        }}
      />

      <GoalSettingsModal
        isOpen={isGoalModalOpen}
        goal={goal}
        onSave={(newGoal) => {
          setGoal(newGoal);
          showToast('Goal configuration updated!');
        }}
        onClose={() => setIsGoalModalOpen(false)}
      />

      <ExportImportModal
        isOpen={isExportModalOpen}
        logs={logs}
        goal={goal}
        onImportLogs={(importedLogs, importedGoal) => {
          setLogs(importedLogs);
          if (importedGoal) setGoal(importedGoal);
          showToast('Data backup restored!');
        }}
        onResetSeedData={handleResetSeedData}
        onClose={() => setIsExportModalOpen(false)}
      />

      <DailySummaryShareModal
        isOpen={isShareModalOpen}
        log={sharingLog}
        goal={goal}
        onClose={() => {
          setIsShareModalOpen(false);
          setSharingLog(null);
        }}
      />
    </div>
  );
}

