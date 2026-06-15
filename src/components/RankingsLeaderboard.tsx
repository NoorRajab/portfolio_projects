import React, { useState } from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Award, Search, Eye, Sparkles, Medal, UserCheck, Flame } from 'lucide-react';

interface RankingsLeaderboardProps {
  entries: LeaderboardEntry[];
  currentUserId: string;
}

export default function RankingsLeaderboard({ entries, currentUserId }: RankingsLeaderboardProps) {
  const [rankingMode, setRankingMode] = useState<'lifetime' | 'current'>('lifetime');
  const [searchQuery, setSearchQuery] = useState('');

  // Sort entries based on active mode
  const sortedEntries = [...entries]
    .sort((a, b) => {
      const valA = rankingMode === 'lifetime' ? a.lifetimePoints : a.currentPoints;
      const valB = rankingMode === 'lifetime' ? b.lifetimePoints : b.currentPoints;
      return valB - valA;
    })
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));

  const numberOne = sortedEntries[0];

  const filteredEntries = sortedEntries.filter(entry =>
    entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.grade.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="school-leaderboard-panel" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md flex flex-col h-full">
      
      {/* Selector & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="font-semibold text-lg text-slate-100 tracking-tight flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            School Merit Rankings
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {rankingMode === 'lifetime' 
              ? 'Rankings based on total points ever accumulated since joining school.' 
              : 'Rankings based on current unspent merit points.'}
          </p>
        </div>

        {/* Toggle Option */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0 select-none">
          <button
            onClick={() => setRankingMode('lifetime')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${rankingMode === 'lifetime' ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Lifetime Accumulated
          </button>
          <button
            onClick={() => setRankingMode('current')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${rankingMode === 'current' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Settle Balance
          </button>
        </div>
      </div>

      {/* Podium Spotlight for Number 1 */}
      {numberOne && (
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 rounded-2xl p-4 mb-5 relative overflow-hidden flex items-center justify-between">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-xl pointer-events-none"></div>
          <div className="flex items-center gap-4 relative">
            <div className="relative">
              <img
                src={numberOne.avatarUrl}
                alt={numberOne.name}
                className="w-16 h-16 rounded-full object-cover ring-4 ring-amber-400/50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-2.5 -left-1 bg-amber-400 text-slate-950 p-1 rounded-full text-[10px] font-extrabold shadow-lg flex items-center justify-center border-2 border-slate-950 animate-bounce">
                👑
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-amber-300 font-mono tracking-widest uppercase bg-amber-500/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
                  Number One
                </span>
                <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full font-bold">{numberOne.grade}</span>
              </div>
              <h4 className="font-extrabold text-white text-base mt-1 tracking-tight">{numberOne.name}</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Outstanding overall school system advocate</p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block font-mono">
              {rankingMode === 'lifetime' ? 'Lifetime Merit' : 'Current Merits'}
            </span>
            <span className="text-2xl font-extrabold text-amber-400 font-mono">
              {rankingMode === 'lifetime' ? numberOne.lifetimePoints : numberOne.currentPoints}
            </span>
            <span className="text-[10px] text-amber-500 ml-1 font-bold">PTS</span>
          </div>
        </div>
      )}

      {/* Search Input */}
      <div className="relative mb-4">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          placeholder="Search student or grade..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 focus:border-slate-700 focus:outline-none rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 transition-all placeholder-slate-600"
        />
      </div>

      {/* Rankings List */}
      <div className="flex-1 overflow-y-auto max-h-[340px] pr-1 space-y-2 custom-scrollbar">
        {filteredEntries.map((student) => {
          const isMe = student.id === currentUserId;
          const pointsDisplay = rankingMode === 'lifetime' ? student.lifetimePoints : student.currentPoints;

          let rankBadge = null;
          if (student.rank === 1) {
            rankBadge = <span className="text-amber-400 font-bold">1st</span>;
          } else if (student.rank === 2) {
            rankBadge = <span className="text-slate-300 font-bold">2nd</span>;
          } else if (student.rank === 3) {
            rankBadge = <span className="text-amber-600 font-bold">3rd</span>;
          } else {
            rankBadge = <span className="text-slate-500 font-mono text-xs">{student.rank}th</span>;
          }

          return (
            <div
              key={student.id}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                isMe 
                  ? 'bg-indigo-600/10 border-indigo-500/40 shadow-inner' 
                  : student.rank === 1 
                  ? 'bg-amber-500/5 border-amber-500/20' 
                  : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Rank indicator */}
                <div className="w-8 shrink-0 text-center font-bold text-xs select-none">
                  {rankBadge}
                </div>

                {/* Avatar */}
                <div className="relative">
                  <img
                    src={student.avatarUrl}
                    alt={student.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-800"
                    referrerPolicy="no-referrer"
                  />
                  {isMe && (
                    <span className="absolute -bottom-1 -right-1 bg-indigo-500 rounded-full text-[8px] font-extrabold text-white px-1 leading-normal ring-1 ring-slate-900 border border-slate-950">
                      YOU
                    </span>
                  )}
                </div>

                {/* Name */}
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-xs font-semibold ${isMe ? 'text-indigo-400' : 'text-slate-200'}`}>
                      {student.name}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500">{student.grade}</span>
                </div>
              </div>

              {/* Points */}
              <div className="text-right">
                <span className={`font-mono text-xs font-bold leading-none ${isMe ? 'text-indigo-400' : 'text-slate-300'}`}>
                  {pointsDisplay}
                </span>
                <span className="text-[9px] text-slate-500 ml-1">pts</span>
              </div>
            </div>
          );
        })}
        {filteredEntries.length === 0 && (
          <div className="text-center py-8">
            <p className="text-xs text-slate-500">No students match your query.</p>
          </div>
        )}
      </div>

    </div>
  );
}
