import React, { useState } from 'react';
import { RewardItem } from '../types';
import { 
  Gift, 
  Shirt, 
  Sparkles, 
  Dumbbell, 
  Ticket, 
  Award, 
  Pizza, 
  ShoppingBag, 
  Layers, 
  AlertTriangle, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';

interface RewardsSectionProps {
  rewards: RewardItem[];
  availablePoints: number;
  onRedeemReward: (reward: RewardItem) => void;
}

const getIcon = (name: string) => {
  switch (name) {
    case 'Shirt': return <Shirt className="w-5 h-5" />;
    case 'Sparkles': return <Sparkles className="w-5 h-5" />;
    case 'Dumbbell': return <Dumbbell className="w-5 h-5" />;
    case 'Ticket': return <Ticket className="w-5 h-5" />;
    case 'Award': return <Award className="w-5 h-5" />;
    case 'Pizza': return <Pizza className="w-5 h-5" />;
    default: return <Gift className="w-5 h-5" />;
  }
};

const CATEGORIES = [
  { value: 'all', label: 'All Rewards', icon: <Layers className="w-3.5 h-3.5" /> },
  { value: 'merchandise', label: 'Merchandise', icon: <Shirt className="w-3.5 h-3.5" /> },
  { value: 'privileges', label: 'School Privileges', icon: <Award className="w-3.5 h-3.5" /> },
  { value: 'experience', label: 'Experiences', icon: <Pizza className="w-3.5 h-3.5" /> },
  { value: 'vouchers', label: 'Vouchers', icon: <Ticket className="w-3.5 h-3.5" /> }
];

export default function RewardsSection({ rewards, availablePoints, onRedeemReward }: RewardsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [confirmReward, setConfirmReward] = useState<RewardItem | null>(null);
  const [redeemedReward, setRedeemedReward] = useState<RewardItem | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredRewards = selectedCategory === 'all' 
    ? rewards 
    : rewards.filter(r => r.category === selectedCategory);

  const handleInitiateRedemption = (reward: RewardItem) => {
    if (availablePoints < reward.pointsCost) {
      setErrorMsg(`Insufficient merits! This reward requires ${reward.pointsCost} points, but you have ${availablePoints}. Get busy helping the school!`);
      setTimeout(() => setErrorMsg(null), 4000);
      return;
    }
    setConfirmReward(reward);
  };

  const handleConfirmRedemption = () => {
    if (!confirmReward) return;
    onRedeemReward(confirmReward);
    setRedeemedReward(confirmReward);
    setConfirmReward(null);
    setTimeout(() => setRedeemedReward(null), 3000);
  };

  return (
    <div id="rewards-marketplace" className="space-y-6">
      
      {/* Search and Category Filter Rail */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-lg text-slate-100 tracking-tight flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-indigo-400" />
            Rewards Redemption Shop
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Redeem your hard-earned merits for tangible and experiential benefits.</p>
        </div>

        {/* Categories togglers */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          {CATEGORIES.map(category => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold select-none transition-all cursor-pointer ${
                selectedCategory === category.value 
                  ? 'bg-indigo-600 text-white' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
              }`}
            >
              {category.icon}
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Warning, Info, and Success Alerts */}
      {errorMsg && (
        <div className="flex items-center gap-3 bg-red-950/40 border border-red-500/20 text-red-350 p-4 rounded-xl text-xs animate-pulse">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {redeemedReward && (
        <div className="flex items-center gap-3 bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 p-4 rounded-xl text-xs">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <p className="font-bold">Redemption Confirmed!</p>
            <p className="text-[11px] text-emerald-400/80">You successfully redeemed <span className="text-white font-semibold">{redeemedReward.title}</span> for {redeemedReward.pointsCost} merits. An administrative voucher has been registered!</p>
          </div>
        </div>
      )}

      {/* Rewards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRewards.map((reward) => {
          const isAffordable = availablePoints >= reward.pointsCost;
          const isOutOfStock = reward.stock <= 0;

          return (
            <div 
              key={reward.id} 
              className={`bg-slate-900/40 border rounded-2xl p-5 flex flex-col justify-between hover:border-slate-800 transition-all relative ${
                isAffordable 
                  ? 'border-slate-800/80' 
                  : 'border-slate-800/40 opacity-80'
              }`}
            >
              <div>
                {/* Reward Top */}
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-xl border ${
                    reward.category === 'merchandise' ? 'bg-sky-500/10 text-sky-400 border-sky-500/15' :
                    reward.category === 'privileges' ? 'bg-amber-500/10 text-amber-400 border-amber-500/15' :
                    reward.category === 'experience' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' :
                    'bg-indigo-500/10 text-indigo-400 border-indigo-500/15'
                  }`}>
                    {getIcon(reward.iconName)}
                  </div>
                  <span className="text-xs font-mono font-bold bg-slate-950 px-2.5 py-1 rounded-xl border border-slate-800 text-slate-300">
                    {reward.stock > 0 ? `${reward.stock} left` : 'Out of Stock'}
                  </span>
                </div>

                {/* Info */}
                <h4 className="font-bold text-slate-100 text-sm tracking-tight mb-1">{reward.title}</h4>
                <p className="text-xs text-slate-400 leading-normal line-clamp-2">{reward.description}</p>
              </div>

              {/* Action and Cost */}
              <div className="mt-5 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-mono tracking-wider">Required Merits</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-mono font-extrabold text-white text-lg">{reward.pointsCost}</span>
                    <span className="text-[10px] text-indigo-400 font-bold uppercase">PTS</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() => handleInitiateRedemption(reward)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isOutOfStock
                      ? 'bg-slate-950 text-slate-600 border border-slate-900 cursor-not-allowed'
                      : isAffordable
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 border border-indigo-500/30 text-white shadow-md shadow-indigo-950/20'
                      : 'bg-slate-950 hover:bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {isOutOfStock ? 'Sold Out' : isAffordable ? 'Redeem Now' : 'Earn More Points'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirmation Modal overlay */}
      {confirmReward && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <h4 className="text-lg font-bold text-white tracking-tight flex items-center gap-2 mb-2">
              <Gift className="w-5 h-5 text-indigo-400" />
              Confirm Reward Redemption
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-normal">
              You are about to redeem your points for <span className="text-white font-semibold">{confirmReward.title}</span>. This will immediately deduct <span className="font-mono text-emerald-400 font-extrabold">{confirmReward.pointsCost} points</span> from your spendable balance.
            </p>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-5 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Your Current Balance:</span>
                <span className="text-slate-300 font-mono font-semibold">{availablePoints} pts</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Reward Cost:</span>
                <span className="text-red-400 font-mono font-semibold">-{confirmReward.pointsCost} pts</span>
              </div>
              <div className="border-t border-slate-800/80 pt-2 flex justify-between text-xs font-bold">
                <span className="text-slate-400 font-semibold">Remaining Spendable Balance:</span>
                <span className="text-emerald-400 font-mono">{availablePoints - confirmReward.pointsCost} pts</span>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-indigo-950/40 border border-indigo-500/20 p-3 rounded-xl text-[10px] text-indigo-300 mb-6 leading-normal">
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Note: Your <strong>Lifetime Merits Ever Accumulated</strong> remains unaffected, so this redemption won't hurt your rank or tier!</span>
            </div>

            <div className="flex items-center gap-3 justify-end">
              <button
                type="button"
                onClick={() => setConfirmReward(null)}
                className="px-4 py-2 bg-slate-950 border border-slate-800 hover:bg-slate-900 hover:border-slate-700 text-slate-400 hover:text-slate-200 text-xs font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRedemption}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl"
              >
                Confirm Redemption
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
