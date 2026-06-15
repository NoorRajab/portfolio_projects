import React from 'react';
import { ActivityLog } from '../types';
import { Clock, CheckCircle2, ChevronRight, BookOpen, Compass, Award, Dumbbell, History } from 'lucide-react';

interface ActivityLogsTableProps {
  logs: ActivityLog[];
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'academic': return <BookOpen className="w-3.5 h-3.5 text-sky-400" />;
    case 'community': return <Compass className="w-3.5 h-3.5 text-emerald-400" />;
    case 'leadership': return <Award className="w-3.5 h-3.5 text-amber-400" />;
    case 'sports': return <Dumbbell className="w-3.5 h-3.5 text-orange-400" />;
    default: return <Award className="w-3.5 h-3.5 text-indigo-400" />;
  }
};

export default function ActivityLogsTable({ logs }: ActivityLogsTableProps) {
  return (
    <div id="service-logs-widget" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-slate-100 tracking-tight">Your Merits Activity Log</h3>
            <p className="text-xs text-slate-400">Chronological history of registered deeds, help logs, and rewards.</p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800/80 text-[10px] text-slate-500 uppercase font-mono tracking-wider">
              <th className="pb-3 font-semibold">Activity / Deed</th>
              <th className="pb-3 font-semibold hidden md:table-cell">Category</th>
              <th className="pb-3 font-semibold">Date Logged</th>
              <th className="pb-3 font-semibold">Status</th>
              <th className="pb-3 font-semibold text-right">Points Earned</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40 text-xs">
            {logs.map((log) => (
              <tr key={log.id} className="group hover:bg-slate-950/20 transition-all">
                <td className="py-3.5 pr-2">
                  <span className="font-semibold text-slate-200 block group-hover:text-white transition-all text-xs">
                    {log.title}
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-0.5 max-w-xs truncate">
                    {log.description}
                  </span>
                </td>
                <td className="py-3.5 hidden md:table-cell">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-[10px] font-bold border border-slate-800/80 uppercase font-mono tracking-wide bg-slate-950 text-slate-300">
                    {getCategoryIcon(log.category)}
                    {log.category}
                  </span>
                </td>
                <td className="py-3.5 text-slate-400 font-mono text-[10px]">
                  {log.date}
                </td>
                <td className="py-3.5">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    log.status === 'Approved' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15' 
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/15'
                  }`}>
                    {log.status === 'Approved' ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Clock className="w-3 h-3 text-amber-400 animate-pulse" />
                    )}
                    {log.status}
                  </span>
                </td>
                <td className="py-3.5 text-right font-mono font-bold text-slate-100">
                  <span className={log.points > 0 ? 'text-emerald-400' : 'text-slate-400'}>
                    {log.points > 0 ? `+${log.points}` : log.points}
                  </span>
                </td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-8 text-xs text-slate-500">
                  No merit activities registered yet. Start assisting the school!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
