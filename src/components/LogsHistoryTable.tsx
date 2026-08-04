import React, { useState } from 'react';
import { DailyLog, FilterState } from '../types';
import {
  Search,
  Filter,
  Calendar,
  Clock,
  DollarSign,
  Video,
  Send,
  Users,
  Edit3,
  Trash2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Sparkles,
  AlertCircle,
  Briefcase,
  CheckCircle2,
  XCircle,
  Share2
} from 'lucide-react';

interface LogsHistoryTableProps {
  logs: DailyLog[];
  onEditLog: (log: DailyLog) => void;
  onDeleteLog: (id: string) => void;
  onShareLog: (log: DailyLog) => void;
}

export const LogsHistoryTable: React.FC<LogsHistoryTableProps> = ({
  logs,
  onEditLog,
  onDeleteLog,
  onShareLog
}) => {
  const [filter, setFilter] = useState<FilterState>({
    searchQuery: '',
    dateRange: 'all',
    outreachMethod: 'all',
    videoOnly: false,
    meetingsOnly: false,
    sortBy: 'date_desc'
  });

  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  // Apply filters
  const filteredLogs = logs.filter((log) => {
    // Search query
    if (filter.searchQuery.trim()) {
      const q = filter.searchQuery.toLowerCase();
      const matchWork = log.workDone.toLowerCase().includes(q);
      const matchVideo = log.videoTitle?.toLowerCase().includes(q);
      const matchNotes = log.notes?.toLowerCase().includes(q);
      const matchWins = log.wins?.toLowerCase().includes(q);
      if (!matchWork && !matchVideo && !matchNotes && !matchWins) return false;
    }

    // Outreach Method Filter
    if (filter.outreachMethod !== 'all') {
      if (!log.outreachMethods.includes(filter.outreachMethod)) return false;
    }

    // Video Only
    if (filter.videoOnly && !log.videoPosted) return false;

    // Meetings Only
    if (filter.meetingsOnly && (log.meetingsBooked || 0) === 0) return false;

    // Date Range
    if (filter.dateRange !== 'all') {
      const logDate = new Date(log.date);
      const now = new Date();
      if (filter.dateRange === 'this_week') {
        const weekAgo = new Date();
        weekAgo.setDate(now.getDate() - 7);
        if (logDate < weekAgo) return false;
      } else if (filter.dateRange === 'this_month') {
        const monthAgo = new Date();
        monthAgo.setDate(now.getDate() - 30);
        if (logDate < monthAgo) return false;
      }
    }

    return true;
  });

  // Sort logs
  const sortedLogs = [...filteredLogs].sort((a, b) => {
    if (filter.sortBy === 'date_desc') return b.date.localeCompare(a.date);
    if (filter.sortBy === 'date_asc') return a.date.localeCompare(b.date);
    if (filter.sortBy === 'hours_desc') return (b.hoursWorked || 0) - (a.hoursWorked || 0);
    if (filter.sortBy === 'revenue_desc') return (b.revenueEarned || 0) - (a.revenueEarned || 0);
    return 0;
  });

  const toggleExpand = (id: string) => {
    setExpandedLogId(expandedLogId === id ? null : id);
  };

  return (
    <section className="space-y-4">
      {/* Header & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#141417] border border-zinc-800 p-4 rounded-2xl">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-white">Daily Execution Logs ({sortedLogs.length})</h2>
        </div>

        {/* Search & Filters Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Bar */}
          <div className="relative min-w-[200px] flex-1 sm:flex-initial">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={filter.searchQuery}
              onChange={(e) => setFilter({ ...filter, searchQuery: e.target.value })}
              placeholder="Search work, videos, notes..."
              className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Date Range Filter */}
          <select
            value={filter.dateRange}
            onChange={(e) => setFilter({ ...filter, dateRange: e.target.value as any })}
            className="bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-amber-500"
          >
            <option value="all">All Dates</option>
            <option value="this_week">Past 7 Days</option>
            <option value="this_month">Past 30 Days</option>
          </select>

          {/* Outreach Channel Filter */}
          <select
            value={filter.outreachMethod}
            onChange={(e) => setFilter({ ...filter, outreachMethod: e.target.value })}
            className="bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-amber-500"
          >
            <option value="all">All Channels</option>
            <option value="Cold Email">Cold Email</option>
            <option value="Cold SMS">Cold SMS</option>
            <option value="Cold Call">Cold Call</option>
            <option value="DM">DM</option>
            <option value="LinkedIn">LinkedIn</option>
          </select>

          {/* Quick Toggles */}
          <button
            onClick={() => setFilter({ ...filter, videoOnly: !filter.videoOnly })}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              filter.videoOnly
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/40'
                : 'bg-[#0A0A0B] text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            📹 Video Posted Only
          </button>

          <button
            onClick={() => setFilter({ ...filter, meetingsOnly: !filter.meetingsOnly })}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              filter.meetingsOnly
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                : 'bg-[#0A0A0B] text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            🤝 Meetings Booked
          </button>
        </div>
      </div>

      {/* Logs Table / Cards List */}
      {sortedLogs.length === 0 ? (
        <div className="text-center py-12 bg-[#141417] rounded-2xl border border-zinc-800 space-y-3">
          <Calendar className="w-10 h-10 text-zinc-600 mx-auto" />
          <p className="text-sm text-zinc-400 font-medium">No logs matched your selected filter criteria.</p>
          <button
            onClick={() =>
              setFilter({
                searchQuery: '',
                dateRange: 'all',
                outreachMethod: 'all',
                videoOnly: false,
                meetingsOnly: false,
                sortBy: 'date_desc'
              })
            }
            className="text-xs text-amber-400 underline font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedLogs.map((log) => {
            const isExpanded = expandedLogId === log.id;
            return (
              <div
                key={log.id}
                className="bg-[#141417] border border-zinc-800 hover:border-zinc-700/80 rounded-2xl p-4 transition-all space-y-3"
              >
                {/* Main Card Summary Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* Date Badge */}
                    <div className="px-3 py-1.5 rounded-xl bg-[#0A0A0B] border border-zinc-800 text-center font-mono">
                      <span className="text-[10px] uppercase font-bold text-zinc-500 block">
                        {new Date(log.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                      <span className="text-xs font-bold text-amber-400">{log.date}</span>
                    </div>

                    {/* Key Metric Chips */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-mono font-bold">
                        <Clock className="w-3 h-3 text-amber-400" />
                        {log.hoursWorked} hrs
                      </span>

                      {log.revenueEarned > 0 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
                          <DollarSign className="w-3 h-3 text-emerald-400" />
                          +${log.revenueEarned}
                        </span>
                      )}

                      {log.videoPosted ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                          <Video className="w-3 h-3 text-emerald-400" />
                          Video Posted
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0A0A0B] text-zinc-500 border border-zinc-800 text-xs">
                          <XCircle className="w-3 h-3 text-zinc-600" /> No Video
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono font-semibold">
                        <Send className="w-3 h-3 text-cyan-400" />
                        {log.prospectsContacted + log.followUpsSent} Outreaches
                      </span>

                      {log.meetingsBooked > 0 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-mono font-bold">
                          <Users className="w-3 h-3 text-purple-400" />
                          {log.meetingsBooked} Meeting
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => onShareLog(log)}
                      aria-label="Share log summary"
                      className="p-1.5 rounded-lg bg-[#0A0A0B] hover:bg-zinc-800 text-zinc-300 hover:text-amber-400 border border-zinc-800 text-xs font-medium cursor-pointer transition-all"
                      title="Share / Copy Daily Log Summary"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onEditLog(log)}
                      aria-label="Edit log"
                      className="p-1.5 rounded-lg bg-[#0A0A0B] hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 text-xs font-medium cursor-pointer transition-all"
                      title="Edit Log"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete the log for ${log.date}?`)) {
                          onDeleteLog(log.id);
                        }
                      }}
                      aria-label="Delete log"
                      className="p-1.5 rounded-lg bg-[#0A0A0B] hover:bg-rose-950/50 text-zinc-400 hover:text-rose-400 border border-zinc-800 text-xs font-medium cursor-pointer transition-all"
                      title="Delete Log"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleExpand(log.id)}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold cursor-pointer transition-all"
                    >
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      {isExpanded ? 'Less' : 'Details'}
                    </button>
                  </div>
                </div>

                {/* Short Work Done Teaser */}
                <p className="text-xs text-zinc-300 line-clamp-2 pl-2 border-l-2 border-amber-500">
                  {log.workDone}
                </p>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="pt-3 border-t border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    {/* Left Column: Skills & Video */}
                    <div className="space-y-3">
                      {/* Video Challenge Detail */}
                      {log.videoPosted && (
                        <div className="p-3 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-1">
                          <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">
                            📹 Video Challenge Posted
                          </span>
                          <p className="font-semibold text-white">{log.videoTitle || 'Daily Video Challenge'}</p>
                          {log.videoLink && (
                            <a
                              href={log.videoLink}
                              target="_blank"
                              rel="noreferrer"
                              className="text-amber-400 hover:underline inline-flex items-center gap-1 font-semibold text-[11px] pt-0.5"
                            >
                              Watch Video <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}

                      {/* Skills Learned */}
                      {log.skillsLearned.length > 0 && (
                        <div className="p-3 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase">
                            <span>Skills Practiced</span>
                            <span className="text-amber-400 font-mono">{log.skillHours || 0} hrs</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {log.skillsLearned.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[11px] font-semibold"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Outreach Channels & Funnel */}
                      <div className="p-3 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-2">
                        <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">
                          🎯 Outreach Channels & Volume
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {log.outreachMethods.map((m) => (
                            <span key={m} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 text-[10px] font-semibold border border-cyan-500/20">
                              {m}
                            </span>
                          ))}
                        </div>
                        <div className="grid grid-cols-4 gap-1 text-center pt-1 border-t border-zinc-800 font-mono">
                          <div>
                            <span className="text-[10px] text-zinc-500 block font-sans">Prospects</span>
                            <strong className="text-white font-bold">{log.prospectsContacted}</strong>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-500 block font-sans">Followups</span>
                            <strong className="text-white font-bold">{log.followUpsSent}</strong>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-500 block font-sans">Meetings</span>
                            <strong className="text-emerald-400 font-bold">{log.meetingsBooked}</strong>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-500 block font-sans">Proposals</span>
                            <strong className="text-amber-400 font-bold">{log.proposalsSent}</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Wins, Blockers, Notes */}
                    <div className="space-y-3">
                      {log.wins && (
                        <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-1">
                          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Daily Wins
                          </span>
                          <p className="text-zinc-200 text-xs">{log.wins}</p>
                        </div>
                      )}

                      {log.blockers && (
                        <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1">
                          <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> Blockers & Friction
                          </span>
                          <p className="text-zinc-200 text-xs">{log.blockers}</p>
                        </div>
                      )}

                      {log.notes && (
                        <div className="p-3 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-1">
                          <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">
                            General Reflections & Notes
                          </span>
                          <p className="text-zinc-300 text-xs whitespace-pre-wrap">{log.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
