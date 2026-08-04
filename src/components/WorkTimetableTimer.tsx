import React, { useState, useEffect } from 'react';
import { TimetableItem } from '../types';
import {
  Clock,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Sparkles,
  Zap,
  Check,
  Calendar,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface WorkTimetableTimerProps {
  timetable: TimetableItem[];
  onUpdateTimetable: (updated: TimetableItem[]) => void;
  onLogWorkedHours: (hours: number, workTitle: string) => void;
  activeTimerSeconds: number;
  isTimerRunning: boolean;
  activeTimerTask: string;
  onStartTimer: (taskName: string) => void;
  onPauseTimer: () => void;
  onResetTimer: () => void;
}

export const WorkTimetableTimer: React.FC<WorkTimetableTimerProps> = ({
  timetable,
  onUpdateTimetable,
  onLogWorkedHours,
  activeTimerSeconds,
  isTimerRunning,
  activeTimerTask,
  onStartTimer,
  onPauseTimer,
  onResetTimer
}) => {
  const [selectedTask, setSelectedTask] = useState<string>(
    activeTimerTask || (timetable[0] ? timetable[0].activity : 'General Focus Work')
  );

  // New item form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTimeRange, setNewTimeRange] = useState('');
  const [newActivity, setNewActivity] = useState('');
  const [newCategory, setNewCategory] = useState<'outreach' | 'dev' | 'video' | 'learning' | 'other'>('outreach');
  const [newTargetHours, setNewTargetHours] = useState<number>(1.5);

  useEffect(() => {
    if (activeTimerTask) {
      setSelectedTask(activeTimerTask);
    }
  }, [activeTimerTask]);

  const formatHHMMSS = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleFinishAndLog = () => {
    if (activeTimerSeconds < 60) {
      if (!confirm('You have less than 1 minute recorded. Do you still want to finish and log this session?')) {
        return;
      }
    }
    const calculatedHours = Math.max(0.1, parseFloat((activeTimerSeconds / 3600).toFixed(2)));
    onLogWorkedHours(calculatedHours, selectedTask || 'Timed Focus Session');
    onResetTimer();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  const toggleItemCompletion = (id: string) => {
    const updated = timetable.map(item => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    onUpdateTimetable(updated);
  };

  const handleDeleteItem = (id: string) => {
    const updated = timetable.filter(item => item.id !== id);
    onUpdateTimetable(updated);
  };

  const handleAddScheduleBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivity.trim() || !newTimeRange.trim()) return;

    const newItem: TimetableItem = {
      id: `tt-${Date.now()}`,
      timeRange: newTimeRange.trim(),
      activity: newActivity.trim(),
      category: newCategory,
      targetHours: Number(newTargetHours) || 1,
      completed: false
    };

    onUpdateTimetable([...timetable, newItem]);
    setNewActivity('');
    setNewTimeRange('');
    setShowAddModal(false);
  };

  const completedCount = timetable.filter(t => t.completed).length;
  const totalPlannedHours = timetable.reduce((sum, t) => sum + (t.targetHours || 0), 0);

  const getCategoryBadge = (cat: TimetableItem['category']) => {
    switch (cat) {
      case 'outreach':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">Outreach</span>;
      case 'dev':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Dev / Code</span>;
      case 'video':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">Video Content</span>;
      case 'learning':
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Skill Learning</span>;
      default:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">General</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Focus Timer Hero Card */}
      <div className="rounded-2xl bg-[#141417] border border-zinc-800 p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-[#F59E0B]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Timer Display Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" /> Work Focus Timer
              </span>
              {isTimerRunning && (
                <span className="flex items-center gap-1.5 text-xs text-rose-400 font-bold bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-rose-500" /> Live Tracking Active
                </span>
              )}
            </div>

            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-zinc-400">Current Task / Activity:</h2>
              <div className="flex items-center gap-2">
                <select
                  value={selectedTask}
                  onChange={(e) => setSelectedTask(e.target.value)}
                  className="bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3.5 py-2 text-sm text-white font-medium focus:outline-none focus:border-[#F59E0B] w-full max-w-md"
                >
                  <option value="General Focus Work">⚡ General Deep Focus Work</option>
                  {timetable.map((item) => (
                    <option key={item.id} value={item.activity}>
                      {item.timeRange} - {item.activity}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Stopwatch Display */}
            <div className="py-2">
              <div className="text-5xl md:text-7xl font-mono font-extrabold tracking-tight text-white flex items-baseline gap-2">
                <span>{formatHHMMSS(activeTimerSeconds)}</span>
                <span className="text-xs text-zinc-500 font-sans uppercase tracking-widest font-normal">
                  {(activeTimerSeconds / 3600).toFixed(2)} hrs
                </span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {!isTimerRunning ? (
                <button
                  onClick={() => onStartTimer(selectedTask)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current" />
                  Start Work
                </button>
              ) : (
                <button
                  onClick={onPauseTimer}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  <Pause className="w-5 h-5" />
                  Pause Work
                </button>
              )}

              {activeTimerSeconds > 0 && (
                <>
                  <button
                    onClick={handleFinishAndLog}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-black font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Finish &amp; Log Work
                  </button>

                  <button
                    onClick={onResetTimer}
                    className="p-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-all cursor-pointer border border-zinc-700"
                    title="Reset Stopwatch"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Productivity Target Card */}
          <div className="lg:col-span-5 bg-[#0A0A0B] border border-zinc-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" /> Daily Timetable Stats
              </span>
              <span className="text-xs text-amber-400 font-mono font-bold">
                {completedCount} / {timetable.length} Completed
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1 font-medium">
                  <span>Planned Focus Hours:</span>
                  <span className="text-white font-mono font-bold">{totalPlannedHours} Hours</span>
                </div>
                <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-zinc-800">
                  <div
                    className="bg-[#F59E0B] h-full rounded-full transition-all duration-500"
                    style={{ width: `${timetable.length ? Math.round((completedCount / timetable.length) * 100) : 0}%` }}
                  />
                </div>
              </div>

              <div className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-800/80 text-xs space-y-1 text-zinc-300">
                <p className="font-semibold text-white flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Timetable Tip:
                </p>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Click <strong>"▶ Start Work"</strong> next to any scheduled block below to automatically lock into deep work for that exact goal activity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Timetable Schedule Grid */}
      <div className="rounded-2xl bg-[#141417] border border-zinc-800 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              Daily Execution Timetable &amp; Schedule
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Organize your daily work blocks toward your November motorcycle savings target.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold transition-all cursor-pointer border border-zinc-700"
          >
            <Plus className="w-4 h-4 text-amber-400" /> Add Time Block
          </button>
        </div>

        {/* List of Timetable Blocks */}
        <div className="space-y-2.5">
          {timetable.map((item) => {
            const isCurrentActive = activeTimerTask === item.activity && isTimerRunning;

            return (
              <div
                key={item.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-all gap-4 ${
                  isCurrentActive
                    ? 'bg-amber-500/10 border-amber-500/40 shadow-lg shadow-amber-500/5'
                    : item.completed
                    ? 'bg-[#0A0A0B]/60 border-zinc-800/60 opacity-75'
                    : 'bg-[#0A0A0B] border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <button
                    onClick={() => toggleItemCompletion(item.id)}
                    className="mt-0.5 sm:mt-0 text-zinc-400 hover:text-amber-400 transition-colors cursor-pointer"
                    title={item.completed ? 'Mark incomplete' : 'Mark completed'}
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-amber-400 fill-amber-400/20" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-600 hover:text-zinc-400" />
                    )}
                  </button>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {item.timeRange}
                      </span>
                      {getCategoryBadge(item.category)}
                      <span className="text-xs text-zinc-500 font-mono">({item.targetHours}h block)</span>
                    </div>

                    <p className={`text-sm font-semibold ${item.completed ? 'line-through text-zinc-500' : 'text-zinc-100'}`}>
                      {item.activity}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800/80">
                  <button
                    onClick={() => {
                      setSelectedTask(item.activity);
                      onStartTimer(item.activity);
                    }}
                    disabled={isCurrentActive}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isCurrentActive
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {isCurrentActive ? 'Active' : 'Start Work'}
                  </button>

                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    title="Delete schedule block"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal to add new schedule block */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#141417] border border-zinc-800 rounded-2xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-400" />
                Add Timetable Schedule Block
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddScheduleBlock} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Time Range (e.g. 09:00 AM - 11:00 AM)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 09:00 AM - 11:00 AM"
                  value={newTimeRange}
                  onChange={(e) => setNewTimeRange(e.target.value)}
                  className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">Activity / Task Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cold Email Prospecting & LinkedIn DM Outbound"
                  value={newActivity}
                  onChange={(e) => setNewActivity(e.target.value)}
                  className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="outreach">Outreach</option>
                    <option value="dev">Dev / Coding</option>
                    <option value="video">Video Challenge</option>
                    <option value="learning">Skill Learning</option>
                    <option value="other">Other / General</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">Target Duration (Hours)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="12"
                    value={newTargetHours}
                    onChange={(e) => setNewTargetHours(parseFloat(e.target.value) || 1)}
                    className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold hover:bg-zinc-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F59E0B] text-black font-bold text-xs hover:bg-amber-400 transition-all cursor-pointer"
                >
                  Save Time Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
