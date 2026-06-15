import React, { useState } from 'react';
import { ActivityLog } from '../types';
import { PlusCircle, Calculator, CheckSquare, Sparkles, Server, Check } from 'lucide-react';

interface EarnPointsCalculatorProps {
  onAddLog: (newLog: ActivityLog, instantApprove: boolean) => void;
}

const PRESETS = [
  { id: 'p1', title: 'AP Chemistry Peer Tutoring', category: 'academic', pointsPerHour: 30, description: 'Assist younger students with homework and exam preparation.' },
  { id: 'p2', title: 'Eco-Club Campus Gardening', category: 'community', pointsPerHour: 25, description: 'Help plant trees, tend community garden beds, or tidy pathways.' },
  { id: 'p3', title: 'Debate Club Coordinating', category: 'leadership', pointsPerHour: 40, description: 'Organize debates, moderate prep teams, or arrange study materials.' },
  { id: 'p4', title: 'Recycling Drive Coordinator', category: 'community', pointsPerHour: 35, description: 'Lead campus wide plastic, bottle and carton sorting campaigns.' },
  { id: 'p5', title: 'Varsity Auxiliary Equipment Tech', category: 'sports', pointsPerHour: 20, description: 'Manage training inventory, set up scoresheets, or assist games.' },
];

export default function EarnPointsCalculator({ onAddLog }: EarnPointsCalculatorProps) {
  const [selectedPresetId, setSelectedPresetId] = useState(PRESETS[0].id);
  const [hours, setHours] = useState(2);
  const [customTitle, setCustomTitle] = useState('');
  const [customDesc, setCustomDesc] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [customCategory, setCustomCategory] = useState<'academic' | 'community' | 'leadership' | 'sports' | 'arts'>('academic');
  const [customPts, setCustomPts] = useState(20);
  const [demoInstantApprove, setDemoInstantApprove] = useState(true);
  const [successMsg, setSuccessMsg] = useState(false);

  const selectedPreset = PRESETS.find(p => p.id === selectedPresetId);

  // Merit points math
  const calculatedPoints = isCustom ? customPts : (selectedPreset ? selectedPreset.pointsPerHour * hours : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const title = isCustom ? customTitle || 'Custom School Help' : selectedPreset?.title || '';
    const description = isCustom ? customDesc || 'Provided valuable assistance to school staff.' : `${selectedPreset?.description} (Completed ${hours} hrs).`;
    const category = isCustom ? customCategory : (selectedPreset?.category as any) || 'academic';

    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      title,
      studentName: 'Alex Sterling',
      description,
      points: calculatedPoints,
      category,
      date: new Date().toISOString().split('T')[0],
      status: demoInstantApprove ? 'Approved' : 'Pending',
    };

    onAddLog(newLog, demoInstantApprove);
    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
    }, 3500);

    // reset fields if custom
    if (isCustom) {
      setCustomTitle('');
      setCustomDesc('');
    }
  };

  return (
    <div id="points-calculator-widget" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-lg text-slate-100 tracking-tight">Merits Calculator</h3>
          <p className="text-xs text-slate-400">Estimate and log points for your beneficial school activities.</p>
        </div>
      </div>

      <div className="flex bg-slate-950 p-1 rounded-xl mb-5 border border-slate-800">
        <button
          type="button"
          onClick={() => setIsCustom(false)}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${!isCustom ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Preset Activities
        </button>
        <button
          type="button"
          onClick={() => setIsCustom(true)}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${isCustom ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Custom Activity Entry
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isCustom ? (
          <>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Select Approved Preset</label>
              <select
                value={selectedPresetId}
                onChange={(e) => setSelectedPresetId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 text-slate-200 rounded-xl px-3 py-2 text-sm outline-none transition-all"
              >
                {PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.title} (+{preset.pointsPerHour} pts/hr)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-medium text-slate-400">Duration (Hours Completed)</label>
                <span className="text-xs font-semibold text-indigo-400 font-mono bg-indigo-500/10 px-2 py-0.5 rounded-lg border border-indigo-500/20">{hours} hours</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>1 hr</span>
                <span>5 hrs</span>
                <span>10 hrs</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Activity Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Setting up Art Exhibition"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 text-slate-250 placeholder-slate-600 rounded-xl px-3 py-2 text-sm outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Category</label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 text-slate-200 rounded-xl px-3 py-1.5 text-xs outline-none transition-all"
                >
                  <option value="academic">Academic</option>
                  <option value="community">Community Service</option>
                  <option value="leadership">Leadership</option>
                  <option value="sports">Athletics</option>
                  <option value="arts">Arts & Music</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Merit Valuation</label>
                <input
                  type="number"
                  required
                  min="5"
                  max="100"
                  value={customPts}
                  onChange={(e) => setCustomPts(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 text-indigo-400 font-mono font-bold rounded-xl px-3 py-1.5 text-xs outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Brief Description</label>
              <textarea
                rows={2}
                placeholder="Describe how this deed favored the school..."
                value={customDesc}
                onChange={(e) => setCustomDesc(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 text-slate-250 placeholder-slate-600 rounded-xl px-3 py-2 text-xs outline-none transition-all resize-none"
              ></textarea>
            </div>
          </>
        )}

        {/* Dynamic Points Outcome */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 block">Calculated Allocation</span>
            <span className="text-2xl font-bold font-mono text-emerald-400">+{calculatedPoints}</span>
            <span className="text-xs font-semibold text-slate-400 ml-1">Points</span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Demo Approval</span>
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={demoInstantApprove}
                onChange={(e) => setDemoInstantApprove(e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white"></div>
            </label>
            <span className="text-[9px] text-indigo-400 font-mono">{demoInstantApprove ? 'Instant Allocation' : 'Goes to Dean review'}</span>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shadow-indigo-950/20"
        >
          <PlusCircle className="w-4 h-4" />
          Log Service Activity
        </button>

        {successMsg && (
          <div className="flex items-center gap-2 bg-emerald-950/50 border border-emerald-500/30 rounded-xl p-3 text-xs text-emerald-300 animate-pulse">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <p className="font-semibold">Activity Submitted!</p>
              <p className="text-[10px] text-emerald-400">
                {demoInstantApprove
                  ? `Allocated +${calculatedPoints} points into your balance!`
                  : 'Awaiting teacher / administrator audit.'}
              </p>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
