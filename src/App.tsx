import React, { useState } from 'react';
import { 
  INITIAL_STUDENT, 
  INITIAL_REWARDS, 
  INITIAL_LOGS, 
  INITIAL_LEADERBOARD 
} from './data';
import { Student, RewardItem, ActivityLog, LeaderboardEntry } from './types';
import DashboardOverview from './components/DashboardOverview';
import EarnPointsCalculator from './components/EarnPointsCalculator';
import RankingsLeaderboard from './components/RankingsLeaderboard';
import RewardsSection from './components/RewardsSection';
import ActivityLogsTable from './components/ActivityLogsTable';
import { 
  Award, 
  Trophy, 
  TrendingUp, 
  FileCheck, 
  Sparkles, 
  Bell, 
  LogOut,
  Compass,
  ArrowRightLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';

export default function App() {
  const [student, setStudent] = useState<Student>(INITIAL_STUDENT);
  const [rewards, setRewards] = useState<RewardItem[]>(INITIAL_REWARDS);
  const [logs, setLogs] = useState<ActivityLog[]>(INITIAL_LOGS);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  
  // Real-time toast notifications
  const [toast, setToast] = useState<{ message: string; sub: string; type: 'success' | 'info' } | null>(null);

  const showToast = (message: string, sub: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, sub, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Add a new activity log (point allocation)
  const handleAddLog = (newLog: ActivityLog, instantApprove: boolean) => {
    setLogs(prev => [newLog, ...prev]);

    if (instantApprove) {
      // Allocate merits immediately
      setStudent(prev => {
        const nextAvailable = prev.availablePoints + newLog.points;
        const nextLifetime = prev.lifetimePoints + newLog.points;
        
        // Update leaderboard entry in tandem
        setLeaderboard(lPrev => 
          lPrev.map(entry => 
            entry.isCurrentUser 
              ? { ...entry, currentPoints: nextAvailable, lifetimePoints: nextLifetime }
              : entry
          )
        );

        return {
          ...prev,
          availablePoints: nextAvailable,
          lifetimePoints: nextLifetime,
        };
      });

      showToast(
        'Points Allocated Successfully!', 
        `Added +${newLog.points} points for "${newLog.title}"`
      );
    } else {
      showToast(
        'Activity Registered', 
        'Awaiting administrator audit.',
        'info'
      );
    }
  };

  // Redeem a reward item
  const handleRedeemReward = (reward: RewardItem) => {
    if (student.availablePoints < reward.pointsCost) return;

    // 1. Subtract available (spendable) points, leave lifetime points untouched!
    setStudent(prev => {
      const nextAvailable = prev.availablePoints - reward.pointsCost;
      
      // Update leaderboard current (spendable) points in tandem, but keep cumulative/lifetime points intact!
      setLeaderboard(lPrev => 
        lPrev.map(entry => 
          entry.isCurrentUser 
            ? { ...entry, currentPoints: nextAvailable }
            : entry
        )
      );

      return {
        ...prev,
        availablePoints: nextAvailable,  // Deducts!
        // lifetimePoints stays exactly as it is!
      };
    });

    // 2. Add redemption spend item to logs
    const spendLog: ActivityLog = {
      id: `spend-${Date.now()}`,
      title: `Redeemed: ${reward.title}`,
      studentName: student.name,
      description: `Generated a high-security administrative code voucher for ${reward.title}.`,
      points: -reward.pointsCost,
      category: 'community',
      date: new Date().toISOString().split('T')[0],
      status: 'Approved',
    };
    setLogs(prev => [spendLog, ...prev]);

    // 3. Decrement reward item stock
    setRewards(prev => 
      prev.map(r => r.id === reward.id ? { ...r, stock: Math.max(0, r.stock - 1) } : r)
    );

    showToast(
      'Reward Redeemed!', 
      `Deducted ${reward.pointsCost} merits. Your lifetime cumulative ranking is safe!`
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Top Professional Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div id="school-logo-glow" className="relative p-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden">
              <img
                src="/src/assets/images/upars_logo_1781524802977.jpg"
                alt="UPARS Crest"
                className="w-10 h-10 rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] font-bold tracking-widest text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full select-none uppercase">UPARS</span>
                <span className="text-[10px] text-slate-500 font-mono">Academic Portal</span>
              </div>
              <h1 className="text-sm font-extrabold text-white tracking-tight leading-none mt-1">Student Merits and rewards System</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Balance indicator */}
            <div className="hidden sm:flex items-center gap-4 bg-slate-900 px-4 py-2 rounded-xl border border-slate-800">
              <div className="text-right">
                <span className="text-[9px] text-slate-500 block uppercase font-mono font-bold tracking-wider">Unspent Merits</span>
                <span className="text-sm font-extrabold text-indigo-400 font-mono">{student.availablePoints} <span className="text-[10px] font-bold text-slate-400">PTS</span></span>
              </div>
              <div className="h-6 w-px bg-slate-800"></div>
              <div className="text-right">
                <span className="text-[9px] text-slate-500 block uppercase font-mono font-bold tracking-wider">Lifetime Rank</span>
                <span className="text-sm font-extrabold text-amber-500 font-mono">{student.lifetimePoints} <span className="text-[10px] font-bold text-slate-400">PTS</span></span>
              </div>
            </div>

            {/* Profile pic miniature */}
            <div className="flex items-center gap-3 border-l border-slate-900 pl-4">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/30"
                referrerPolicy="no-referrer"
              />
              <div className="hidden md:block text-left text-xs">
                <span className="font-semibold text-slate-200 block">{student.name}</span>
                <span className="text-[10px] text-slate-500">Active Scholar</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Banner Alert explaining Lifetime Merits feature */}
        <div className="bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-transparent border border-indigo-500/25 p-4 rounded-2xl flex items-start gap-3.5 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="p-2.5 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20 shrink-0 select-none">
            <Zap className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              School Merits Policy System
              <span className="text-[9px] font-mono font-bold bg-indigo-500/10 px-1.5 py-0.5 rounded text-indigo-300">RULE 4-B</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mt-1">
              Students earn points for beneficial deeds inside or outside the classroom in favor of the school. Redemeed points deduct from your <b>Available balance</b> to acquire rewards, but your <b>Lifetime Accumulated Merits</b> remains un-subtracted. This permanent count continues to fuel your class status, secure school honors prizes, and keep your position in the master Hall of Fame!
            </p>
          </div>
        </div>

        {/* Dashboard Stat Overview Widgets */}
        <DashboardOverview student={student} />

        {/* Two-Column Interface Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          
          {/* Column 1: Forms & Admin Logs (left 2 cols on wide display) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Merits Point Allocation Calculator */}
            <EarnPointsCalculator onAddLog={handleAddLog} />

            {/* Redeem Rewards Catalog */}
            <RewardsSection 
              rewards={rewards} 
              availablePoints={student.availablePoints} 
              onRedeemReward={handleRedeemReward} 
            />

            {/* History logs table */}
            <ActivityLogsTable logs={logs} />
            
          </div>

          {/* Column 2: Leaderboard Rank (right 1 col) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <RankingsLeaderboard 
                entries={leaderboard} 
                currentUserId={student.id} 
              />
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 mt-12 text-center text-xs text-slate-500 font-mono">
        <p>© 2026 UPARS Academy. All Rights Reserved. Student points verified under standard Dean of Students audit guidelines.</p>
      </footer>

      {/* Persistent Toast Notifications */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 p-4 max-w-sm rounded-2xl border bg-slate-900 border-slate-800 shadow-2xl flex items-start gap-3 animate-bounce">
          <div className={`p-1.5 rounded-xl shrink-0 ${toast.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-indigo-500/10 text-indigo-400'}`}>
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h5 className="font-bold text-slate-200 text-xs">{toast.message}</h5>
            <p className="text-[10px] text-slate-400 mt-1">{toast.sub}</p>
          </div>
        </div>
      )}

    </div>
  );
}
