import React, { useState } from 'react';
import { DailyLog, GoalConfig } from '../types';
import { Share2, Copy, Check, X, Sparkles, Bike } from 'lucide-react';

interface DailySummaryShareModalProps {
  log: DailyLog | null;
  goal: GoalConfig;
  isOpen: boolean;
  onClose: () => void;
}

export const DailySummaryShareModal: React.FC<DailySummaryShareModalProps> = ({
  log,
  goal,
  isOpen,
  onClose
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !log) return null;

  const formattedSummary = `🚀 NOVEMBER EXECUTION LOG - ${log.date}
🎯 Goal: ${goal.goalName} (${goal.bikeModel})

⏱️ Hours Worked: ${log.hoursWorked} hrs
💰 Revenue Earned Today: $${log.revenueEarned}
📹 Daily Video Challenge: ${log.videoPosted ? '✅ RECORDED & POSTED' : '❌ Missed'} ${log.videoTitle ? `("${log.videoTitle}")` : ''}

📞 Outreach & Acquisition:
• Outreach Channels: ${log.outreachMethods.join(', ') || 'N/A'}
• Cold Prospects Contacted: ${log.prospectsContacted}
• Follow-ups Sent: ${log.followUpsSent}
• Meetings Booked: ${log.meetingsBooked}
• Proposals/Audits Sent: ${log.proposalsSent}

🧠 Skills Practiced: ${log.skillsLearned.join(', ') || 'N/A'} (${log.skillHours || 0}h)

🛠️ Work Done:
${log.workDone}

${log.wins ? `🏆 Daily Wins:\n${log.wins}\n` : ''}${log.blockers ? `🚧 Blockers:\n${log.blockers}\n` : ''}
🔥 Building live in public toward November! 🏍️💨`;

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-lg bg-[#141417] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">Daily Execution Summary ({log.date})</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-zinc-400">
          Copy this formatted text to post in your community, mentor chat, or Twitter #buildinpublic thread!
        </p>

        <div className="relative">
          <textarea
            readOnly
            rows={12}
            value={formattedSummary}
            className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl p-4 text-xs font-mono text-zinc-300 focus:outline-none resize-none"
          />
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied to Clipboard!' : 'Copy Text'}
          </button>
        </div>

        <div className="flex items-center justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold hover:bg-zinc-700 cursor-pointer border border-zinc-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
