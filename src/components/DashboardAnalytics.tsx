import React, { useState } from 'react';
import { DailyLog } from '../types';
import {
  Flame,
  Clock,
  Send,
  Users,
  Video,
  DollarSign,
  Briefcase,
  TrendingUp,
  Award,
  Calendar,
  Sparkles,
  BarChart2,
  PieChart as PieChartIcon
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

interface DashboardAnalyticsProps {
  logs: DailyLog[];
  currentStreak: number;
  bestStreak: number;
}

export const DashboardAnalytics: React.FC<DashboardAnalyticsProps> = ({
  logs,
  currentStreak,
  bestStreak
}) => {
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'all'>('month');

  // Filter logs according to timeframe
  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(now.getDate() - 7);
  const monthAgo = new Date(now);
  monthAgo.setDate(now.getDate() - 30);

  const filteredLogs = logs.filter(log => {
    const logDate = new Date(log.date);
    if (timeframe === 'week') return logDate >= weekAgo;
    if (timeframe === 'month') return logDate >= monthAgo;
    return true;
  });

  // Calculate Aggregates
  const totalHoursWorked = filteredLogs.reduce((acc, l) => acc + (l.hoursWorked || 0), 0);
  const totalRevenue = filteredLogs.reduce((acc, l) => acc + (l.revenueEarned || 0), 0);
  const totalProspects = filteredLogs.reduce((acc, l) => acc + (l.prospectsContacted || 0), 0);
  const totalFollowups = filteredLogs.reduce((acc, l) => acc + (l.followUpsSent || 0), 0);
  const totalOutreachVolume = totalProspects + totalFollowups;
  const totalMeetings = filteredLogs.reduce((acc, l) => acc + (l.meetingsBooked || 0), 0);
  const totalProposals = filteredLogs.reduce((acc, l) => acc + (l.proposalsSent || 0), 0);
  const totalVideosPosted = filteredLogs.filter(l => l.videoPosted).length;
  const videoCompletionRate = filteredLogs.length
    ? Math.round((totalVideosPosted / filteredLogs.length) * 100)
    : 0;

  // Chart Data 1: Chronological Hours & Revenue Trend
  const trendData = [...filteredLogs]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-14)
    .map(l => ({
      date: l.date.split('-').slice(1).join('/'),
      hours: l.hoursWorked,
      revenue: l.revenueEarned,
      outreach: l.prospectsContacted + l.followUpsSent
    }));

  // Chart Data 2: Outreach Funnel Bar
  const funnelData = [
    { name: 'Prospects', count: totalProspects, fill: '#06b6d4' },
    { name: 'Follow-ups', count: totalFollowups, fill: '#3b82f6' },
    { name: 'Meetings', count: totalMeetings, fill: '#10b981' },
    { name: 'Proposals', count: totalProposals, fill: '#f59e0b' }
  ];

  // Chart Data 3: Skills Practice Hours Breakdown
  const skillHoursMap = new Map<string, number>();
  filteredLogs.forEach(l => {
    if (l.skillsLearned && l.skillsLearned.length) {
      const share = (l.skillHours || 1) / l.skillsLearned.length;
      l.skillsLearned.forEach(s => {
        skillHoursMap.set(s, (skillHoursMap.get(s) || 0) + share);
      });
    }
  });

  const skillData = Array.from(skillHoursMap.entries())
    .map(([name, hours]) => ({ name, value: Math.round(hours * 10) / 10 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  const PIE_COLORS = ['#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ec4899', '#3b82f6'];

  // Calendar Heatmap matrix for last 30 days
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(now.getDate() - (29 - i));
    const dStr = d.toISOString().split('T')[0];
    const log = logs.find(l => l.date === dStr);
    return {
      date: dStr,
      dayNum: d.getDate(),
      dayName: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
      posted: log ? log.videoPosted : false,
      hasOutreach: log ? log.prospectsContacted > 0 : false,
      hours: log ? log.hoursWorked : 0
    };
  });

  return (
    <section className="space-y-6">
      {/* Timeframe Selector & Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#141417] border border-zinc-800 p-4 rounded-2xl">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-bold text-white">Execution Dashboard & Analytics</h2>
        </div>

        <div className="flex bg-[#0A0A0B] p-1 rounded-xl border border-zinc-800">
          {(['week', 'month', 'all'] as const).map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer capitalize ${
                timeframe === tf
                  ? 'bg-[#F59E0B] text-black font-bold shadow-md'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tf === 'week' ? 'This Week' : tf === 'month' ? 'This Month' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Streak Card */}
        <div className="p-4 rounded-2xl bg-[#141417] border border-orange-500/20 space-y-1">
          <div className="flex items-center justify-between text-orange-400">
            <Flame className="w-5 h-5 animate-pulse" />
            <span className="text-[10px] text-zinc-500 font-mono">Best: {bestStreak}d</span>
          </div>
          <span className="text-2xl font-mono font-extrabold text-white">{currentStreak} <span className="text-xs text-orange-400 font-sans">Days</span></span>
          <p className="text-[11px] text-zinc-400 font-medium">Consecutive Streak</p>
        </div>

        {/* Hours Worked */}
        <div className="p-4 rounded-2xl bg-[#141417] border border-zinc-800 space-y-1">
          <div className="flex items-center justify-between text-amber-400">
            <Clock className="w-5 h-5" />
            <span className="text-[10px] text-zinc-500 font-mono">
              Avg: {filteredLogs.length ? Math.round((totalHoursWorked / filteredLogs.length) * 10) / 10 : 0}h/d
            </span>
          </div>
          <span className="text-2xl font-mono font-extrabold text-white">{Math.round(totalHoursWorked * 10) / 10} <span className="text-xs text-amber-400 font-sans">hrs</span></span>
          <p className="text-[11px] text-zinc-400 font-medium">Total Hours Worked</p>
        </div>

        {/* Outreach Volume */}
        <div className="p-4 rounded-2xl bg-[#141417] border border-zinc-800 space-y-1">
          <div className="flex items-center justify-between text-cyan-400">
            <Send className="w-5 h-5" />
            <span className="text-[10px] text-zinc-500 font-mono">{totalProspects} cold</span>
          </div>
          <span className="text-2xl font-mono font-extrabold text-white">{totalOutreachVolume}</span>
          <p className="text-[11px] text-zinc-400 font-medium">Outreach Messages</p>
        </div>

        {/* Meetings & Proposals */}
        <div className="p-4 rounded-2xl bg-[#141417] border border-zinc-800 space-y-1">
          <div className="flex items-center justify-between text-emerald-400">
            <Users className="w-5 h-5" />
            <span className="text-[10px] text-zinc-500 font-mono">{totalProposals} proposals</span>
          </div>
          <span className="text-2xl font-mono font-extrabold text-white">{totalMeetings}</span>
          <p className="text-[11px] text-zinc-400 font-medium">Meetings Booked</p>
        </div>

        {/* Video Challenge Rate */}
        <div className="p-4 rounded-2xl bg-[#141417] border border-zinc-800 space-y-1">
          <div className="flex items-center justify-between text-purple-400">
            <Video className="w-5 h-5" />
            <span className="text-[10px] text-zinc-500 font-mono">{totalVideosPosted} posted</span>
          </div>
          <span className="text-2xl font-mono font-extrabold text-white">{videoCompletionRate}%</span>
          <p className="text-[11px] text-zinc-400 font-medium">Video Challenge Rate</p>
        </div>

        {/* Revenue Earned */}
        <div className="p-4 rounded-2xl bg-[#141417] border border-amber-500/30 space-y-1">
          <div className="flex items-center justify-between text-amber-400">
            <DollarSign className="w-5 h-5" />
            <span className="text-[10px] text-amber-400 font-semibold">Bike Fund</span>
          </div>
          <span className="text-2xl font-mono font-extrabold text-amber-400">${totalRevenue}</span>
          <p className="text-[11px] text-zinc-400 font-medium">Period Revenue</p>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Hours & Revenue Trend */}
        <div className="p-5 rounded-2xl bg-[#141417] border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              Daily Hours Worked & Revenue Trend
            </h3>
            <span className="text-[11px] text-zinc-500">Last 14 Logs</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.6} />
                <XAxis dataKey="date" stroke="#71717a" fontSize={11} />
                <YAxis yAxisId="left" stroke="#f59e0b" fontSize={11} unit="h" />
                <YAxis yAxisId="right" orientation="right" stroke="#10b981" fontSize={11} unit="$" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#141417', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px', color: '#e4e4e7' }}
                />
                <Bar yAxisId="left" dataKey="hours" name="Work Hours" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="revenue" name="Revenue ($)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Client Acquisition Outreach Funnel */}
        <div className="p-5 rounded-2xl bg-[#141417] border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Send className="w-4 h-4 text-cyan-400" />
              Outreach & Conversion Funnel
            </h3>
            <span className="text-[11px] text-zinc-500">Total Volume</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.6} />
                <XAxis type="number" stroke="#71717a" fontSize={11} />
                <YAxis dataKey="name" type="category" stroke="#71717a" fontSize={11} width={80} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#141417', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px', color: '#e4e4e7' }}
                />
                <Bar dataKey="count" name="Count" radius={[0, 4, 4, 0]}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Skills Breakdown & Video Calendar Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Skills Donut Chart */}
        <div className="p-5 rounded-2xl bg-[#141417] border border-zinc-800 space-y-4 lg:col-span-1">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <PieChartIcon className="w-4 h-4 text-purple-400" />
            Skill Practice Breakdown
          </h3>
          {skillData.length > 0 ? (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={skillData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {skillData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#141417', borderColor: '#27272a', borderRadius: '12px', fontSize: '11px', color: '#e4e4e7' }}
                  />
                  <Legend formatter={(value) => <span className="text-[11px] text-zinc-300">{value}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-xs text-zinc-500 py-8 text-center">No skill hours logged yet.</p>
          )}
        </div>

        {/* Video Challenge Consistency Matrix (30 Days) */}
        <div className="p-5 rounded-2xl bg-[#141417] border border-zinc-800 space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Video className="w-4 h-4 text-amber-400" />
              Daily Video Challenge Calendar (30 Days)
            </h3>
            <div className="flex items-center gap-3 text-[10px] text-zinc-400">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block" /> Video Posted
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-zinc-800 inline-block" /> Missed
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-10 gap-2 pt-2">
            {last30Days.map((day, idx) => (
              <div
                key={idx}
                className={`p-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                  day.posted
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-sm'
                    : 'bg-[#0A0A0B] border-zinc-800 text-zinc-600'
                }`}
                title={`${day.date}: ${day.posted ? 'Recorded & Posted Video' : 'No Video Posted'}`}
              >
                <span className="text-[10px] uppercase font-semibold text-zinc-500">{day.dayName}</span>
                <span className="text-sm font-mono font-bold">{day.dayNum}</span>
                {day.posted && <Video className="w-3 h-3 mt-0.5 text-emerald-400" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
