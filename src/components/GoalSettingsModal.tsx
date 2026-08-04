import React, { useState } from 'react';
import { GoalConfig } from '../types';
import { Bike, Calendar, DollarSign, X, CheckCircle2, AlertCircle } from 'lucide-react';

interface GoalSettingsModalProps {
  goal: GoalConfig;
  isOpen: boolean;
  onSave: (goal: GoalConfig) => void;
  onClose: () => void;
}

export const GoalSettingsModal: React.FC<GoalSettingsModalProps> = ({
  goal,
  isOpen,
  onSave,
  onClose
}) => {
  const [goalName, setGoalName] = useState(goal.goalName);
  const [bikeModel, setBikeModel] = useState(goal.bikeModel);
  const [targetDeadline, setTargetDeadline] = useState(goal.targetDeadline);
  const [targetAmount, setTargetAmount] = useState(goal.targetAmount);
  const [initialSavings, setInitialSavings] = useState(goal.initialSavings);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      goalName: goalName.trim() || 'Dream Bike Fund (150-200cc)',
      bikeModel: bikeModel.trim() || 'Yamaha MT-15 / Duke 200',
      targetDeadline: targetDeadline || '2026-11-01',
      targetAmount: Number(targetAmount) || 3500,
      initialSavings: Number(initialSavings) || 0,
      imageUrl: goal.imageUrl
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-lg bg-[#141417] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Bike className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white">Edit Motorbike Goal Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Goal Campaign Name</label>
            <input
              type="text"
              required
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Target Motorcycle Model (150-200cc)</label>
            <input
              type="text"
              required
              value={bikeModel}
              onChange={(e) => setBikeModel(e.target.value)}
              placeholder="e.g. Yamaha MT-15 v2 / KTM Duke 200"
              className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Target Savings ($)</label>
              <div className="relative">
                <DollarSign className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-emerald-400" />
                <input
                  type="number"
                  min="100"
                  required
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(parseFloat(e.target.value) || 0)}
                  className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl pl-8 pr-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none font-mono font-bold text-emerald-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1">Initial Base Savings ($)</label>
              <div className="relative">
                <DollarSign className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="number"
                  min="0"
                  required
                  value={initialSavings}
                  onChange={(e) => setInitialSavings(parseFloat(e.target.value) || 0)}
                  className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl pl-8 pr-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1">Target Deadline Date</label>
            <input
              type="date"
              required
              value={targetDeadline}
              onChange={(e) => setTargetDeadline(e.target.value)}
              className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white font-mono focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold hover:bg-zinc-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-black font-bold text-xs shadow-md cursor-pointer"
            >
              Save Goal Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
