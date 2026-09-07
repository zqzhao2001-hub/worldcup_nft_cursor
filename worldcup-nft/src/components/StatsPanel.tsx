'use client';

import { motion } from 'framer-motion';
import { platformMetrics, aliveTeams } from '@/data/teams';
import { CountUp } from '@/components/CountUp';
import { useI18n, fmt } from '@/i18n';

export function StatsPanel() {
  const m = platformMetrics;
  const { t, locale } = useI18n();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <StatCard
        label={t.stats.championPool}
        value={<CountUp value={m.championPool / 1000} prefix="$" suffix="K" />}
        sub={t.stats.lockedUntilFinal}
        accent="gold"
      />
      <StatCard
        label={t.stats.liquidityPool}
        value={<CountUp value={m.liquidityPool / 1_000_000} prefix="$" suffix="M" decimals={2} />}
        sub={t.stats.activeAmm}
        accent="green"
      />
      <StatCard
        label={t.stats.totalMinted}
        value={<CountUp value={m.totalMinted} />}
        sub={fmt(t.stats.ofSupply, { supply: locale === 'zh' ? `${(m.totalMaxSupply / 10_000).toFixed(0)}万` : `${(m.totalMaxSupply / 1_000_000).toFixed(1)}M` })}
        accent="blue"
      />
      <StatCard
        label={t.stats.teamsAlive}
        value={<CountUp value={aliveTeams.length} duration={1} />}
        sub={t.stats.roundOf32FinalDay}
        accent="purple"
      />
    </motion.div>
  );
}

function StatCard({ label, value, sub, accent }: {
  label: string; value: React.ReactNode; sub: string; accent: 'gold' | 'green' | 'blue' | 'purple';
}) {
  const accentColors = {
    gold: 'from-gold/20 to-transparent border-gold/20',
    green: 'from-green-accent/20 to-transparent border-green-accent/20',
    blue: 'from-blue-accent/20 to-transparent border-blue-accent/20',
    purple: 'from-purple-epic/20 to-transparent border-purple-epic/20',
  };
  const textColors = {
    gold: 'text-gold',
    green: 'text-green-accent',
    blue: 'text-blue-accent',
    purple: 'text-purple-epic',
  };

  return (
    <div className={`glass-sm p-5 border bg-gradient-to-b ${accentColors[accent]}`}>
      <p className="text-xs text-white/40 font-medium uppercase tracking-wider mb-2">{label}</p>
      <p className={`stat-number text-2xl ${textColors[accent]}`}>{value}</p>
      <p className="text-[11px] text-white/30 mt-1">{sub}</p>
    </div>
  );
}
