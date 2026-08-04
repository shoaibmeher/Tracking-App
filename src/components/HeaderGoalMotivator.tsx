import React, { useState } from 'react';
import { DailyLog, GoalConfig } from '../types';
import { calculateDaysRemaining } from '../utils/storage';
import {
  Bike,
  Calendar,
  Clock,
  DollarSign,
  Edit3,
  Flame,
  Award,
  TrendingUp,
  PlusCircle,
  Share2,
  Download,
  Sparkles,
  CheckCircle2,
  Play,
  Pause,
  MinusCircle,
  Plus
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeaderGoalMotivatorProps {
  goal: GoalConfig;
  logs: DailyLog[];
  currentStreak: number;
  bestStreak: number;
  onOpenGoalModal: () => void;
  onOpenShareModal: () => void;
  onOpenExportModal: () => void;
  onOpenNewLogForm: () => void;
  onQuickAddEarnings: (amount: number) => void;
  onOpenTimetableTab?: () => void;
  activeTimerSeconds?: number;
  isTimerRunning?: boolean;
  activeTimerTask?: string;
  onToggleTimer?: () => void;
}

export const HeaderGoalMotivator: React.FC<HeaderGoalMotivatorProps> = ({
  goal,
  logs,
  currentStreak,
  bestStreak,
  onOpenGoalModal,
  onOpenShareModal,
  onOpenExportModal,
  onOpenNewLogForm,
  onQuickAddEarnings,
  onOpenTimetableTab,
  activeTimerSeconds = 0,
  isTimerRunning = false,
  activeTimerTask = '',
  onToggleTimer
}) => {
  const [quickAmount, setQuickAmount] = useState<string>('50');
  const [isDeductMode, setIsDeductMode] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  // Total Revenue Earned from daily logs
  const loggedRevenue = logs.reduce((sum, log) => sum + (log.revenueEarned || 0), 0);
  const totalFund = (goal.initialSavings || 0) + loggedRevenue;
  const target = goal.targetAmount || 3500;
  const progressPercent = Math.min(100, Math.max(0, Math.round((totalFund / target) * 100)));
  const daysRemaining = calculateDaysRemaining(goal.targetDeadline);

  const formatTimer = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h > 0 ? h.toString().padStart(2, '0') + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(quickAmount);
    if (!isNaN(num) && num > 0) {
      const finalAmount = isDeductMode ? -num : num;
      onQuickAddEarnings(finalAmount);
      if (!isDeductMode) {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
      setShowQuickAdd(false);
    }
  };

  return (
    <header className="space-y-6">
      {/* Top Utility Nav / Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] shadow-lg shadow-[#F59E0B]/10">
            <Bike className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-widest font-bold text-[#F59E0B] bg-[#F59E0B]/10 px-2.5 py-0.5 rounded-md border border-[#F59E0B]/20">
                November Execution Hub
              </span>
              <span className="text-xs text-zinc-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" /> Goal Tracker
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-0.5">
              {goal.goalName}
            </h1>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Start Work / Timer button */}
          {onOpenTimetableTab && (
            <button
              onClick={onOpenTimetableTab}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all cursor-pointer ${
                isTimerRunning
                  ? 'bg-rose-500 hover:bg-rose-600 text-white animate-pulse border border-rose-400'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-emerald-500/10'
              }`}
            >
              {isTimerRunning ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Work Active: {formatTimer(activeTimerSeconds)}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Work</span>
                </>
              )}
            </button>
          )}

          <button
            onClick={onOpenNewLogForm}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-black font-bold text-sm shadow-md shadow-amber-500/10 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            Log Execution
          </button>
          <button
            onClick={onOpenShareModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#141417] hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-semibold transition-all cursor-pointer"
            title="Generate Shareable Daily Summary"
          >
            <Share2 className="w-3.5 h-3.5 text-amber-400" />
            Share Log
          </button>
          <button
            onClick={onOpenExportModal}
            aria-label="Export or import backup JSON data"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#141417] hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-semibold transition-all cursor-pointer"
            title="Backup Data / Restore"
          >
            <Download className="w-3.5 h-3.5 text-zinc-400" />
            Backup
          </button>
        </div>
      </div>

      {/* Main Motorcycle Goal Visual Card */}
      <div className="relative overflow-hidden rounded-2xl bg-[#141417] border border-zinc-800 shadow-2xl">
        {/* Background glow and motorcycle hero accent */}
        <div className="absolute top-0 right-0 w-full md:w-2/3 h-full opacity-15 md:opacity-25 pointer-events-none overflow-hidden">
          <img
            src="/src/assets/images/dream_motorcycle_banner_1785804841142.jpg"
            alt="Motorcycle Goal"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141417] via-[#141417]/90 to-transparent" />
        </div>

        <div className="relative z-10 p-6 md:p-8 space-y-6">
          {/* Top row badges */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/20 text-[#F59E0B] font-medium text-xs">
                <Bike className="w-3.5 h-3.5" />
                Target Bike: <strong className="font-bold text-white">{goal.bikeModel}</strong>
              </span>
              <button
                onClick={onOpenGoalModal}
                aria-label="Edit Goal Settings"
                className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all cursor-pointer border border-zinc-800"
                title="Edit Goal Settings"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Countdown Badge & Streak */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#0A0A0B] border border-orange-500/20 text-xs">
                <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
                <span className="text-zinc-400 font-medium">Daily Streak:</span>
                <span className="text-orange-400 font-mono font-extrabold text-sm">{currentStreak} Days</span>
                <span className="text-zinc-500 font-mono text-[10px]"> (Best: {bestStreak})</span>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#0A0A0B] border border-amber-500/20 text-xs">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-zinc-400 font-medium">Deadline:</span>
                <span className="text-amber-400 font-mono font-extrabold text-sm">{daysRemaining} Days Left</span>
                <span className="text-zinc-500 text-[10px]">
                  ({new Date(goal.targetDeadline + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})
                </span>
              </div>
            </div>
          </div>

          {/* Money Progress Big Display */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">Total Bike Savings Fund</span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-4xl md:text-5xl font-mono font-extrabold text-amber-400">
                      ${totalFund.toLocaleString()}
                    </span>
                    <span className="text-zinc-400 font-mono text-lg">
                      / ${target.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-mono font-extrabold text-amber-400">{progressPercent}%</span>
                  <p className="text-xs text-zinc-500">Completed</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative w-full h-3 rounded-full bg-[#0A0A0B] p-0.5 border border-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 transition-all duration-1000 relative"
                  style={{ width: `${progressPercent}%` }}
                >
                  <div className="absolute inset-0 bg-white/10" />
                </div>
              </div>

              {/* Milestones bar */}
              <div className="grid grid-cols-4 gap-1 text-[11px] pt-1 font-mono">
                <div className={`flex items-center gap-1 ${progressPercent >= 25 ? 'text-amber-400 font-bold' : 'text-zinc-600'}`}>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>25% Gear</span>
                </div>
                <div className={`flex items-center gap-1 ${progressPercent >= 50 ? 'text-amber-400 font-bold' : 'text-zinc-600'}`}>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>50% Down Payment</span>
                </div>
                <div className={`flex items-center gap-1 ${progressPercent >= 75 ? 'text-amber-400 font-bold' : 'text-zinc-600'}`}>
                  <CheckCircle2 className="w-3 h-3" />
                  <span>75% Almost Ready</span>
                </div>
                <div className={`flex items-center gap-1 justify-end ${progressPercent >= 100 ? 'text-amber-400 font-bold' : 'text-zinc-600'}`}>
                  <Award className="w-3 h-3" />
                  <span>100% RIDE HOME!</span>
                </div>
              </div>
            </div>

            {/* Quick Income Add / Remove Funds Widget */}
            <div className="md:col-span-5 bg-[#0A0A0B]/90 border border-zinc-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-200 font-bold flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  Add or Remove Funds
                </span>
                <span className="text-zinc-500 text-[10px]">Instant Fund Adjustment</span>
              </div>

              {!showQuickAdd ? (
                <div className="space-y-2">
                  <div className="grid grid-cols-4 gap-1.5">
                    <button
                      onClick={() => { onQuickAddEarnings(50); confetti({ particleCount: 30 }); }}
                      className="py-1.5 px-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-emerald-400 font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-0.5"
                      title="Add $50"
                    >
                      +$50
                    </button>
                    <button
                      onClick={() => { onQuickAddEarnings(100); confetti({ particleCount: 50 }); }}
                      className="py-1.5 px-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-emerald-400 font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-0.5"
                      title="Add $100"
                    >
                      +$100
                    </button>
                    <button
                      onClick={() => { onQuickAddEarnings(-50); }}
                      className="py-1.5 px-2 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg text-rose-400 font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-0.5"
                      title="Deduct $50"
                    >
                      -$50
                    </button>
                    <button
                      onClick={() => { onQuickAddEarnings(-100); }}
                      className="py-1.5 px-2 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg text-rose-400 font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-0.5"
                      title="Deduct $100"
                    >
                      -$100
                    </button>
                  </div>

                  <button
                    onClick={() => setShowQuickAdd(true)}
                    className="w-full py-1.5 px-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-zinc-300 text-xs font-semibold cursor-pointer border border-zinc-700 flex items-center justify-center gap-1.5"
                  >
                    Custom Add / Remove Amount...
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickAdd} className="space-y-2.5">
                  <div className="flex gap-1.5 bg-[#141417] p-1 rounded-lg border border-zinc-800">
                    <button
                      type="button"
                      onClick={() => setIsDeductMode(false)}
                      className={`flex-1 py-1 rounded text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                        !isDeductMode
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" /> Add (+)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsDeductMode(true)}
                      className={`flex-1 py-1 rounded text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                        isDeductMode
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <MinusCircle className="w-3.5 h-3.5" /> Deduct (-)
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <DollarSign className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                      <input
                        type="number"
                        min="1"
                        step="any"
                        value={quickAmount}
                        onChange={(e) => setQuickAmount(e.target.value)}
                        className={`w-full bg-[#141417] border rounded-lg pl-7 pr-2 py-1 text-xs text-white font-mono focus:outline-none ${
                          isDeductMode ? 'focus:border-rose-500 border-rose-500/40' : 'focus:border-amber-500 border-zinc-800'
                        }`}
                        placeholder="Amount ($)"
                        autoFocus
                      />
                    </div>
                    <button
                      type="submit"
                      className={`px-3 py-1 font-bold rounded-lg text-xs transition-all cursor-pointer ${
                        isDeductMode
                          ? 'bg-rose-500 hover:bg-rose-400 text-white'
                          : 'bg-[#F59E0B] hover:bg-amber-400 text-black'
                      }`}
                    >
                      {isDeductMode ? 'Remove' : 'Add'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowQuickAdd(false)}
                      className="px-2 py-1 bg-zinc-800 text-zinc-400 rounded-lg text-xs hover:text-white"
                    >
                      ✕
                    </button>
                  </div>
                </form>
              )}

              <div className="text-[11px] text-zinc-400 flex items-center justify-between pt-1 border-t border-zinc-800/80">
                <span>Base Savings: <strong className="text-zinc-200 font-mono">${goal.initialSavings}</strong></span>
                <span>Logged Revenue: <strong className="text-emerald-400 font-mono">${loggedRevenue}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

