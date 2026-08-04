import React, { useRef, useState } from 'react';
import { DailyLog, GoalConfig } from '../types';
import { downloadJsonBackup, importJsonBackup, generateSeedLogs } from '../utils/storage';
import { Download, Upload, RotateCcw, Trash2, X, FileCheck, AlertTriangle } from 'lucide-react';

interface ExportImportModalProps {
  logs: DailyLog[];
  goal: GoalConfig;
  isOpen: boolean;
  onImportLogs: (logs: DailyLog[], goal?: GoalConfig) => void;
  onResetSeedData: () => void;
  onClose: () => void;
}

export const ExportImportModal: React.FC<ExportImportModalProps> = ({
  logs,
  goal,
  isOpen,
  onImportLogs,
  onResetSeedData,
  onClose
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleExport = () => {
    downloadJsonBackup(logs, goal);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const imported = importJsonBackup(text);
      if (imported && imported.logs) {
        onImportLogs(imported.logs, imported.goal);
        setImportStatus(`Successfully restored ${imported.logs.length} logs!`);
        setTimeout(() => {
          setImportStatus(null);
          onClose();
        }, 1500);
      } else {
        setImportStatus('Invalid backup file format. Please check your JSON.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-md bg-[#141417] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">Data Control & Backup</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {importStatus && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-amber-400" />
            {importStatus}
          </div>
        )}

        <div className="space-y-4">
          {/* Export JSON */}
          <div className="p-4 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-2">
            <span className="text-xs font-bold text-white block">Export Backup (.json)</span>
            <p className="text-xs text-zinc-400">Download a complete JSON backup of all your daily logs, revenue data & goal config.</p>
            <button
              onClick={handleExport}
              className="w-full py-2.5 px-4 rounded-xl bg-[#F59E0B] hover:bg-amber-400 text-black font-bold text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Download className="w-4 h-4" /> Export Backup File (.json)
            </button>
          </div>

          {/* Import JSON */}
          <div className="p-4 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-2">
            <span className="text-xs font-bold text-white block">Import Backup File</span>
            <p className="text-xs text-zinc-400">Restore previously exported JSON backup file to sync across devices.</p>
            <input
              type="file"
              ref={fileInputRef}
              accept=".json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all border border-zinc-700"
            >
              <Upload className="w-4 h-4 text-cyan-400" /> Select & Restore JSON File
            </button>
          </div>

          {/* Seed / Reset Options */}
          <div className="p-4 rounded-xl bg-[#0A0A0B] border border-zinc-800 space-y-3">
            <span className="text-xs font-bold text-zinc-300 block">Sample Data Control</span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (confirm('Load sample seed data? This will add 16 days of demo execution logs.')) {
                    onResetSeedData();
                    onClose();
                  }
                }}
                className="flex-1 py-2 px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium rounded-xl flex items-center justify-center gap-1.5 cursor-pointer border border-zinc-700"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" /> Re-seed Demo Data
              </button>

              <button
                onClick={() => {
                  if (confirm('Are you sure you want to clear all logs? This cannot be undone unless you have a JSON backup.')) {
                    onImportLogs([]);
                    onClose();
                  }
                }}
                className="py-2 px-3 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/50 text-rose-300 text-xs font-medium rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Reset All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
