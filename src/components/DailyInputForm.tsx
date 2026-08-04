import React, { useState, useEffect } from 'react';
import { DailyLog } from '../types';
import {
  Calendar,
  Clock,
  DollarSign,
  Video,
  Send,
  MessageSquare,
  Users,
  Briefcase,
  FileText,
  Plus,
  X,
  CheckCircle2,
  Sparkles,
  Zap,
  Target,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DailyInputFormProps {
  existingLog?: DailyLog | null;
  onSaveLog: (log: DailyLog) => void;
  onCancel?: () => void;
  isOpen: boolean;
}

const PRESET_SKILLS = [
  'Video Editing',
  'Web Dev',
  'AI Automation',
  'Cold Email',
  'Copywriting',
  'Sales Call',
  'LinkedIn Branding',
  'Graphic Design'
];

const OUTREACH_METHODS = [
  'Cold Email',
  'Cold SMS',
  'Cold Call',
  'DM',
  'LinkedIn'
];

export const DailyInputForm: React.FC<DailyInputFormProps> = ({
  existingLog,
  onSaveLog,
  onCancel,
  isOpen
}) => {
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [hoursWorked, setHoursWorked] = useState<number>(6);
  const [revenueEarned, setRevenueEarned] = useState<number>(0);
  const [workDone, setWorkDone] = useState<string>('');
  
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Video Editing', 'Web Dev']);
  const [customSkillInput, setCustomSkillInput] = useState<string>('');
  const [skillHours, setSkillHours] = useState<number>(1.5);

  const [videoPosted, setVideoPosted] = useState<boolean>(true);
  const [videoTitle, setVideoTitle] = useState<string>('');
  const [videoLink, setVideoLink] = useState<string>('');

  const [outreachMethods, setOutreachMethods] = useState<string[]>(['Cold Email', 'LinkedIn']);
  const [prospectsContacted, setProspectsContacted] = useState<number>(15);
  const [followUpsSent, setFollowUpsSent] = useState<number>(8);
  const [meetingsBooked, setMeetingsBooked] = useState<number>(1);
  const [proposalsSent, setProposalsSent] = useState<number>(0);

  const [notes, setNotes] = useState<string>('');
  const [wins, setWins] = useState<string>('');
  const [blockers, setBlockers] = useState<string>('');

  useEffect(() => {
    if (existingLog) {
      setDate(existingLog.date);
      setHoursWorked(existingLog.hoursWorked || 0);
      setRevenueEarned(existingLog.revenueEarned || 0);
      setWorkDone(existingLog.workDone || '');
      setSelectedSkills(existingLog.skillsLearned || []);
      setSkillHours(existingLog.skillHours || 0);
      setVideoPosted(existingLog.videoPosted ?? true);
      setVideoTitle(existingLog.videoTitle || '');
      setVideoLink(existingLog.videoLink || '');
      setOutreachMethods(existingLog.outreachMethods || []);
      setProspectsContacted(existingLog.prospectsContacted || 0);
      setFollowUpsSent(existingLog.followUpsSent || 0);
      setMeetingsBooked(existingLog.meetingsBooked || 0);
      setProposalsSent(existingLog.proposalsSent || 0);
      setNotes(existingLog.notes || '');
      setWins(existingLog.wins || '');
      setBlockers(existingLog.blockers || '');
    } else {
      // Default to today
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [existingLog, isOpen]);

  if (!isOpen) return null;

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleAddCustomSkill = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    e.preventDefault();
    const trimmed = customSkillInput.trim();
    if (trimmed && !selectedSkills.includes(trimmed)) {
      setSelectedSkills([...selectedSkills, trimmed]);
      setCustomSkillInput('');
    }
  };

  const toggleOutreachMethod = (method: string) => {
    if (outreachMethods.includes(method)) {
      setOutreachMethods(outreachMethods.filter(m => m !== method));
    } else {
      setOutreachMethods([...outreachMethods, method]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const log: DailyLog = {
      id: existingLog ? existingLog.id : `log-${Date.now()}`,
      date,
      hoursWorked: Number(hoursWorked) || 0,
      revenueEarned: Number(revenueEarned) || 0,
      workDone: workDone.trim(),
      skillsLearned: selectedSkills,
      skillHours: Number(skillHours) || 0,
      videoPosted,
      videoTitle: videoPosted ? videoTitle.trim() : '',
      videoLink: videoPosted ? videoLink.trim() : '',
      outreachMethods,
      prospectsContacted: Number(prospectsContacted) || 0,
      followUpsSent: Number(followUpsSent) || 0,
      meetingsBooked: Number(meetingsBooked) || 0,
      proposalsSent: Number(proposalsSent) || 0,
      notes: notes.trim(),
      wins: wins.trim(),
      blockers: blockers.trim(),
      createdAt: existingLog ? existingLog.createdAt : new Date().toISOString()
    };

    onSaveLog(log);

    if (videoPosted || revenueEarned > 0 || meetingsBooked > 0) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#141417] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0A0A0B] border-b border-zinc-800 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                {existingLog ? 'Edit Daily Execution Log' : 'Log Today’s Daily Execution'}
              </h2>
              <p className="text-xs text-zinc-400">Record your work hours, outreach metrics, video challenge & earnings</p>
            </div>
          </div>
          {onCancel && (
            <button
              onClick={onCancel}
              className="p-2 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer border border-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* Section 1: Date, Hours & Revenue */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-[#0A0A0B] border border-zinc-800">
            {/* Date */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                Execution Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#141417] border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>

            {/* Hours Worked */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> Total Hours Worked
                </span>
                <span className="text-[10px] text-amber-400 font-mono font-bold">{hoursWorked} hrs</span>
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="24"
                  value={hoursWorked}
                  onChange={(e) => setHoursWorked(parseFloat(e.target.value) || 0)}
                  className="w-full bg-[#141417] border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white font-mono focus:border-amber-500 focus:outline-none"
                />
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setHoursWorked((prev) => Math.min(24, prev + 1))}
                    className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-xs font-mono font-bold cursor-pointer"
                  >
                    +1h
                  </button>
                  <button
                    type="button"
                    onClick={() => setHoursWorked((prev) => Math.max(0, prev - 0.5))}
                    className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-xs font-mono font-bold cursor-pointer"
                  >
                    -0.5h
                  </button>
                </div>
              </div>
            </div>

            {/* Daily Revenue Earned */}
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Revenue Earned Today ($)
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">${revenueEarned}</span>
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400" />
                <input
                  type="number"
                  min="0"
                  step="10"
                  value={revenueEarned}
                  onChange={(e) => setRevenueEarned(parseFloat(e.target.value) || 0)}
                  className="w-full bg-[#141417] border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none font-mono font-bold text-emerald-400"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Work Done Breakdown */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              Work Done Breakdown (Specific Tasks Completed Today)
            </label>
            <textarea
              rows={3}
              required
              value={workDone}
              onChange={(e) => setWorkDone(e.target.value)}
              placeholder="e.g., Designed new client landing page header, customized cold outreach scripts, sent 20 personalized emails..."
              className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-amber-500 focus:outline-none placeholder:text-zinc-600 resize-none"
            />
          </div>

          {/* Section 3: Video Challenge Status */}
          <div className="p-4 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-orange-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Daily Video Challenge Status
                </span>
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="videoPosted"
                    checked={videoPosted === true}
                    onChange={() => setVideoPosted(true)}
                    className="accent-amber-500"
                  />
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Recorded & Posted (Yes)
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="videoPosted"
                    checked={videoPosted === false}
                    onChange={() => setVideoPosted(false)}
                    className="accent-zinc-500"
                  />
                  <span className="text-xs font-semibold text-zinc-400">Missed Today (No)</span>
                </label>
              </div>
            </div>

            {videoPosted && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                    Video Title / Concept (Optional)
                  </label>
                  <input
                    type="text"
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    placeholder="e.g., Day 12: Building my bike fund in public"
                    className="w-full bg-[#141417] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                    Video URL / Shorts Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={videoLink}
                    onChange={(e) => setVideoLink(e.target.value)}
                    placeholder="e.g., https://youtube.com/shorts/..."
                    className="w-full bg-[#141417] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Skills & Practice */}
          <div className="p-4 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" /> Skills Learned & Practiced
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-zinc-400">Practice Time:</span>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  value={skillHours}
                  onChange={(e) => setSkillHours(parseFloat(e.target.value) || 0)}
                  className="w-16 bg-[#141417] border border-zinc-800 rounded-lg px-2 py-0.5 text-xs text-center text-amber-400 font-mono font-bold"
                />
                <span className="text-[11px] text-zinc-400">hrs</span>
              </div>
            </div>

            {/* Skills selection chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {PRESET_SKILLS.map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button
                    type="button"
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 shadow-sm'
                        : 'bg-[#141417] text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                    }`}
                  >
                    {isSelected ? '✓ ' : '+ '}
                    {skill}
                  </button>
                );
              })}
            </div>

            {/* Custom Skill Input */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={customSkillInput}
                onChange={(e) => setCustomSkillInput(e.target.value)}
                onKeyDown={handleAddCustomSkill}
                placeholder="Add custom skill (e.g., Next.js, Figma)..."
                className="flex-1 bg-[#141417] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustomSkill}
                className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-xl transition-all cursor-pointer"
              >
                Add Skill
              </button>
            </div>
          </div>

          {/* Section 5: Outreach & Client Acquisition */}
          <div className="p-4 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-4 h-4 text-cyan-400" /> Client Acquisition & Outreach Metrics
              </span>
            </div>

            {/* Outreach Method Selection */}
            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
                Outreach Channels Used Today (Select multiple):
              </label>
              <div className="flex flex-wrap gap-2">
                {OUTREACH_METHODS.map((method) => {
                  const active = outreachMethods.includes(method);
                  return (
                    <button
                      type="button"
                      key={method}
                      onClick={() => toggleOutreachMethod(method)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                        active
                          ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-sm'
                          : 'bg-[#141417] text-zinc-400 border-zinc-800 hover:text-zinc-200'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Numeric Counters Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {/* Prospects Contacted */}
              <div className="bg-[#141417] p-3 rounded-xl border border-zinc-800 text-center space-y-1">
                <span className="text-[11px] text-zinc-400 font-medium block">Total Cold Prospects</span>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setProspectsContacted((prev) => Math.max(0, prev - 5))}
                    className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="0"
                    value={prospectsContacted}
                    onChange={(e) => setProspectsContacted(parseInt(e.target.value) || 0)}
                    className="w-14 bg-[#0A0A0B] text-center text-sm font-mono font-bold text-cyan-400 rounded-lg py-1 border border-zinc-800"
                  />
                  <button
                    type="button"
                    onClick={() => setProspectsContacted((prev) => prev + 5)}
                    className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Follow-ups Sent */}
              <div className="bg-[#141417] p-3 rounded-xl border border-zinc-800 text-center space-y-1">
                <span className="text-[11px] text-zinc-400 font-medium block">Follow-ups Sent</span>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFollowUpsSent((prev) => Math.max(0, prev - 1))}
                    className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="0"
                    value={followUpsSent}
                    onChange={(e) => setFollowUpsSent(parseInt(e.target.value) || 0)}
                    className="w-14 bg-[#0A0A0B] text-center text-sm font-mono font-bold text-cyan-400 rounded-lg py-1 border border-zinc-800"
                  />
                  <button
                    type="button"
                    onClick={() => setFollowUpsSent((prev) => prev + 1)}
                    className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Meetings Booked */}
              <div className="bg-[#141417] p-3 rounded-xl border border-zinc-800 text-center space-y-1">
                <span className="text-[11px] text-zinc-400 font-medium block">Meetings Booked</span>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMeetingsBooked((prev) => Math.max(0, prev - 1))}
                    className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="0"
                    value={meetingsBooked}
                    onChange={(e) => setMeetingsBooked(parseInt(e.target.value) || 0)}
                    className="w-14 bg-[#0A0A0B] text-center text-sm font-mono font-bold text-emerald-400 rounded-lg py-1 border border-zinc-800"
                  />
                  <button
                    type="button"
                    onClick={() => setMeetingsBooked((prev) => prev + 1)}
                    className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Proposals Sent */}
              <div className="bg-[#141417] p-3 rounded-xl border border-zinc-800 text-center space-y-1">
                <span className="text-[11px] text-zinc-400 font-medium block">Proposals / Audits</span>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setProposalsSent((prev) => Math.max(0, prev - 1))}
                    className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="0"
                    value={proposalsSent}
                    onChange={(e) => setProposalsSent(parseInt(e.target.value) || 0)}
                    className="w-14 bg-[#0A0A0B] text-center text-sm font-mono font-bold text-amber-400 rounded-lg py-1 border border-zinc-800"
                  />
                  <button
                    type="button"
                    onClick={() => setProposalsSent((prev) => prev + 1)}
                    className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-mono font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section 6: Notes, Wins, Blockers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-emerald-400 mb-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Daily Wins
              </label>
              <textarea
                rows={2}
                value={wins}
                onChange={(e) => setWins(e.target.value)}
                placeholder="e.g., Landed $200 audit, mastered Premiere keyframes!"
                className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl p-2.5 text-xs text-white focus:border-emerald-500 focus:outline-none resize-none placeholder:text-zinc-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-400 mb-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Blockers & Friction
              </label>
              <textarea
                rows={2}
                value={blockers}
                onChange={(e) => setBlockers(e.target.value)}
                placeholder="e.g., Distracted in afternoon, script revisions took too long..."
                className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl p-2.5 text-xs text-white focus:border-rose-500 focus:outline-none resize-none placeholder:text-zinc-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1 flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5 text-amber-400" /> General Notes
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Focus tomorrow on high-ticket agencies..."
                className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl p-2.5 text-xs text-white focus:border-amber-500 focus:outline-none resize-none placeholder:text-zinc-600"
              />
            </div>
          </div>

          {/* Form Actions Footer */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800 sticky bottom-0 bg-[#141417] pb-2">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold text-sm transition-all cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-black font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              {existingLog ? 'Save Log Changes' : 'Save Today’s Log'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
