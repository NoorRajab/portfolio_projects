import React from 'react';
import { Student } from '../types';
import { Award, ShieldAlert, Sparkles, TrendingUp, CheckCircle, Shield } from 'lucide-react';

interface DashboardOverviewProps {
  student: Student;
}

export default function DashboardOverview({ student }: DashboardOverviewProps) {
  // Determine current tier based on Lifetime Points (total points ever accumulated since joining school)
  const getTier = (points: number) => {
    if (points >= 1500) return { name: 'Platinum Crest', color: 'text-sky-400 bg-sky-950/40 border-sky-500/30', min: 1500, max: 2000, next: 'Ultimate Scholar' };
    if (points >= 1000) return { name: 'Gold Scholar', color: 'text-amber-400 bg-amber-950/40 border-amber-500/30', min: 1000, max: 1500, next: 'Platinum Crest' };
    if (points >= 500) return { name: 'Silver Guardian', color: 'text-slate-300 bg-slate-900/60 border-slate-700/50', min: 500, max: 1000, next: 'Gold Scholar' };
    return { name: 'Bronze Volunteer', color: 'text-amber-700 bg-amber-950/20 border-amber-900/20', min: 0, max: 500, next: 'Silver Guardian' };
  };

  const tier = getTier(student.lifetimePoints);
  const progressPercent = Math.min(((student.lifetimePoints - tier.min) / (tier.max - tier.min)) * 100, 100);

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {/* Student Profile Card */}
      <div id="student-profile-card" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between backdrop-blur-md">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-indigo-500/50"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 p-1 bg-indigo-600 rounded-full text-white text-xs ring-2 ring-slate-950">
                <CheckCircle className="w-3 h-3" />
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-slate-100 tracking-tight">{student.name}</h3>
              <p className="text-xs text-indigo-400 font-mono mt-0.5">{student.email}</p>
              <p className="text-xs text-slate-400 font-medium mt-1">{student.grade}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <Shield className="w-4 h-4 text-indigo-400" />
            <span>Academic Merit ID: <span className="font-mono text-slate-300">UPARS-{student.id}</span></span>
          </div>
        </div>
      </div>

      {/* Available Points Card (Current balance to spend) */}
      <div id="available-points-card" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
        <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400">Available Points</span>
          <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-white font-mono">{student.availablePoints}</span>
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest font-mono">Merits</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Ready to redeem in the Rewards Catalog.
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-800/60 flex justify-between text-xs text-slate-400">
          <span>Active Redemption Power:</span>
          <span className="text-indigo-400 font-semibold">High</span>
        </div>
      </div>

      {/* Lifetime / Total Accumulated Merits (For Rank & Permanent Rewards Eligibility) */}
      <div id="lifetime-points-card" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md">
        <div className="absolute right-0 top-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm font-medium text-slate-400 flex items-center gap-1.5">
              Lifetime Accumulated
              <span className="text-[10px] select-none bg-slate-800 px-1.5 py-0.5 rounded text-amber-400 border border-amber-500/20 font-semibold">Permanent Rank</span>
            </span>
          </div>
          <div className="p-2 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/20">
            <Award className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-white font-mono">{student.lifetimePoints}</span>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest font-mono">Total</span>
          </div>
          
          {/* Progress to next tier */}
          <div className="mt-3">
            <div className="flex justify-between text-[11px] mb-1 font-mono">
              <span className={`px-1.5 py-0.5 rounded font-bold border ${tier.color}`}>{tier.name}</span>
              <span className="text-slate-400">Next: {progressPercent < 100 ? `${tier.next} (${tier.max} pts)` : 'Max Tier'}</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-amber-500 to-indigo-500 h-1.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>{student.lifetimePoints} pts accumulated</span>
              <span>{tier.max - student.lifetimePoints} pts to next tier</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
