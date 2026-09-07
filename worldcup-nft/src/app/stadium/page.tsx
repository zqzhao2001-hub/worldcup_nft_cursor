'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { platformMetrics } from '@/data/teams';
import { Flag } from '@/components/Flag';
import { useI18n, fmt } from '@/i18n';

interface StakedCard {
  id: number;
  team: string;
  teamCode: string;
  flag: string;
  status: 'alive' | 'eliminated';
  daysStaked: number;
  earned: number;
  rate: number;
}

const mockStaked: StakedCard[] = [
  { id: 1, team: '阿根廷', teamCode: 'ARG', flag: '🇦🇷', status: 'alive', daysStaked: 5, earned: 500, rate: 100 },
  { id: 2, team: '巴西', teamCode: 'BRA', flag: '🇧🇷', status: 'alive', daysStaked: 4, earned: 400, rate: 100 },
  { id: 3, team: '英格兰', teamCode: 'ENG', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', status: 'alive', daysStaked: 3, earned: 300, rate: 100 },
  { id: 4, team: '克罗地亚', teamCode: 'CRO', flag: '🇭🇷', status: 'eliminated', daysStaked: 5, earned: 50, rate: 10 },
];

export default function StadiumPage() {
  const [tab, setTab] = useState<'stake' | 'claim' | 'exchange'>('stake');
  const totalEarned = mockStaked.reduce((sum, c) => sum + c.earned, 0);
  const dailyRate = mockStaked.reduce((sum, c) => sum + c.rate, 0);
  const { t } = useI18n();

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
        {t.stadium.title}{t.stadium.titleAccent && <> <span className="text-gold">{t.stadium.titleAccent}</span></>}
      </h1>
      <p className="text-sm text-white/40 mb-8">{t.stadium.subtitle}</p>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <MiniStat label={t.stadium.staked} value={mockStaked.length.toString()} />
        <MiniStat label={t.stadium.wccEarned} value={totalEarned.toLocaleString()} />
        <MiniStat label={t.stadium.dailyRate} value={`${dailyRate}${t.stadium.perDay}`} />
        <MiniStat label={t.stadium.globalStaked} value={platformMetrics.stakedCards.toLocaleString()} />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-white/[0.06] pb-0">
        {(['stake', 'claim', 'exchange'] as const).map((tb) => (
          <button
            key={tb}
            onClick={() => setTab(tb)}
            className={`px-5 py-3 text-sm font-medium capitalize border-b-2 transition-all -mb-[1px] ${
              tab === tb
                ? 'border-gold text-gold'
                : 'border-transparent text-white/40 hover:text-white/60'
            }`}
          >
            {t.stadium[tb]}
          </button>
        ))}
      </div>

      {tab === 'stake' && (
        <div className="space-y-3">
          {mockStaked.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-sm p-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <Flag code={card.teamCode} fallback={card.flag} className="w-10" />
                <div>
                  <p className="text-sm font-medium text-white">{card.team}</p>
                  <p className="text-xs text-white/30">{fmt(t.stadium.daysStaked, { d: card.daysStaked })}</p>
                </div>
                <span className={`text-[10px] font-medium px-2 py-1 rounded ${
                  card.status === 'alive'
                    ? 'text-green-accent bg-green-accent/10'
                    : 'text-red-danger bg-red-danger/10'
                }`}>
                  {card.status === 'alive' ? fmt(t.stadium.ratePerDay, { rate: card.rate }) : fmt(t.stadium.rateResidual, { rate: card.rate })}
                </span>
              </div>
              <div className="text-right">
                <p className="font-display text-lg font-bold text-gold">{card.earned}</p>
                <p className="text-[10px] text-white/30">$WCC</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {tab === 'claim' && (
        <div className="glass p-8 text-center">
          <p className="text-xs text-white/40 uppercase tracking-wider mb-2">{t.stadium.claimable}</p>
          <p className="font-display text-4xl font-bold text-gold mb-6">{totalEarned.toLocaleString()} $WCC</p>
          <button className="btn-gold text-sm">{t.stadium.claimAll}</button>
        </div>
      )}

      {tab === 'exchange' && (
        <div className="glass p-8">
          <h3 className="font-display text-lg font-semibold text-white mb-4">{t.stadium.blindBox}</h3>
          <p className="text-sm text-white/40 mb-6">{t.stadium.blindBoxDesc}</p>
          <div className="glass-sm p-4 mb-6 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-white/40">{t.stadium.cost}</span>
              <span className="text-sm text-gold cursor-help relative group">
                {t.stadium.blindBoxCost}
                <span className="absolute bottom-full right-0 mb-2 w-64 p-2 bg-black/90 border border-white/10 rounded text-xs text-white/60 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  {t.stadium.blindBoxTooltip}
                </span>
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-white/40">{t.stadium.balance}</span>
              <span className="text-sm text-gold">{totalEarned} $WCC</span>
            </div>
          </div>
          <button
            disabled={totalEarned < 1500}
            className={`w-full py-3 rounded-lg font-display font-semibold text-sm ${
              totalEarned >= 1500
                ? 'btn-gold'
                : 'bg-white/[0.04] text-white/20 cursor-not-allowed'
            }`}
          >
            {totalEarned >= 1500 ? t.stadium.exchangeBtn : t.stadium.insufficient}
          </button>
        </div>
      )}
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-sm p-4">
      <p className="text-[10px] text-white/30 uppercase tracking-wider">{label}</p>
      <p className="font-display text-lg font-bold text-white mt-1">{value}</p>
    </div>
  );
}
