'use client';

import { motion } from 'framer-motion';
import { platformMetrics } from '@/data/teams';
import { CountUp } from '@/components/CountUp';
import { Reveal } from '@/components/Reveal';
import { useI18n, fmt } from '@/i18n';

export default function PoolPage() {
  const m = platformMetrics;
  const { t } = useI18n();

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
        {t.pool.title}{t.pool.titleAccent && <> <span className="text-gold">{t.pool.titleAccent}</span></>}
      </h1>
      <p className="text-sm text-white/40 mb-10">{t.pool.subtitle} | {fmt(t.pool.day, { d: m.daysLive })}</p>

      {/* Dual Vault */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-6 border border-green-accent/10"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-green-accent animate-pulse" />
            <h2 className="font-display text-sm font-semibold text-green-accent uppercase tracking-wider">
              {t.pool.poolA}
            </h2>
          </div>
          <p className="font-display text-3xl font-bold text-white mb-1">
            <CountUp value={m.liquidityPool / 1_000_000} prefix="$" suffix="M" decimals={2} />
          </p>
          <p className="text-xs text-white/30 mb-5">{t.pool.poolADesc}</p>
          <div className="space-y-2">
            <PoolRow label={t.pool.volume24h} value={`$${(m.totalTradingVolume * 0.08 / 1000).toFixed(0)}K`} />
            <PoolRow label={t.pool.activeTraders} value={m.activePlayers.toLocaleString()} />
            <PoolRow label={t.pool.totalCards} value={m.totalMinted.toLocaleString()} />
          </div>
          <div className="mt-4 p-3 rounded-lg bg-green-accent/[0.05] border border-green-accent/10">
            <p className="text-[11px] text-green-accent/80">
              {t.pool.endgameA}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-6 border border-gold/10"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
            <h2 className="font-display text-sm font-semibold text-gold uppercase tracking-wider">
              {t.pool.poolB}
            </h2>
          </div>
          <p className="font-display text-3xl font-bold text-gold mb-1">
            <CountUp value={m.championPool / 1000} prefix="$" suffix="K" />
          </p>
          <p className="text-xs text-white/30 mb-5">{t.pool.poolBDesc}</p>
          <div className="space-y-2">
            <PoolRow label={t.pool.fromFees} value={`$${(m.totalTradingFees / 1000).toFixed(0)}K`} />
            <PoolRow label={t.pool.fromTax} value={`$${(m.totalExitTaxCollected / 1000).toFixed(0)}K`} />
            <PoolRow label={t.pool.projected} value="$800K - $1.2M" />
          </div>
          <div className="mt-4 p-3 rounded-lg bg-gold/[0.05] border border-gold/10">
            <p className="text-[11px] text-gold/80">
              {t.pool.endgameB}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Pool Growth Chart */}
      <Reveal className="glass-sm p-6 mb-10">
        <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-4">{t.pool.growth}</h3>
        <div className="h-32 flex items-end gap-2">
          {[12, 28, 45, 82, 118, 156].map((val, i) => (
            <div key={i} className="relative flex-1 h-full flex items-end">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 text-[9px] text-white/25">
                ${val}K
              </span>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(val / 156) * 82}%` }}
                transition={{ delay: i * 0.08 }}
                className="w-full bg-gradient-to-t from-gold/40 to-gold/80 rounded-t-sm min-h-[2px]"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-white/20">Jun 28</span>
          <span className="text-[10px] text-white/20">Jul 03</span>
        </div>
      </Reveal>

      {/* Tax Schedule */}
      <Reveal className="glass-sm p-6 mb-10 border border-red-danger/10">
        <h3 className="font-display text-base font-semibold text-red-danger mb-5">{t.pool.panicTax}</h3>
        <div className="space-y-3">
          <TaxRow round={t.pool.groupStage} tax="10%" breaker={t.pool.breakerGroup} status="Ended" />
          <TaxRow round={t.pool.roundOf32} tax="30%" breaker={t.pool.breakerAth} status="Ended" />
          <TaxRow round={t.pool.roundOf16} tax="30%" breaker={t.pool.breakerAth} status={t.pool.active} active />
          <TaxRow round={t.pool.quarterFinal} tax="50%" breaker={t.pool.breakerAth50} status="Jul 9" />
          <TaxRow round={t.pool.semiFinal} tax="50%" breaker={t.pool.breakerAth50} status="Jul 14" />
          <TaxRow round={t.pool.final} tax="100%" breaker={t.pool.totalLockdown} status="Jul 19" />
        </div>
      </Reveal>

      {/* Circuit Breaker */}
      <Reveal className="glass-sm p-6 mb-10">
        <h3 className="font-display text-base font-semibold text-white mb-4">{t.pool.circuitBreaker}</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-danger/[0.05] border border-red-danger/10">
            <p className="text-xs font-medium text-red-danger mb-2">{t.pool.whenTriggered}</p>
            <p className="text-[11px] text-white/40">{t.pool.triggerDesc}</p>
          </div>
          <div className="p-4 rounded-lg bg-green-accent/[0.05] border border-green-accent/10">
            <p className="text-xs font-medium text-green-accent mb-2">{t.pool.afterOracle}</p>
            <p className="text-[11px] text-white/40">{t.pool.oracleDesc}</p>
          </div>
        </div>
      </Reveal>

      {/* Delayed Execution */}
      <Reveal className="glass-sm p-6 mb-10 border border-yellow-500/10">
        <h3 className="font-display text-base font-semibold text-yellow-400 mb-3">{t.pool.delayedOrder}</h3>
        <p className="text-xs text-white/50 leading-relaxed">{t.pool.delayedOrderDesc}</p>
      </Reveal>

      {/* Fallback Mechanism */}
      <Reveal className="glass-sm p-6 mb-10 border border-gold/10">
        <h3 className="font-display text-base font-semibold text-gold mb-3">{t.pool.fallback}</h3>
        <p className="text-xs text-white/50 leading-relaxed">{t.pool.fallbackDesc}</p>
      </Reveal>

      {/* Top Holders */}
      <Reveal className="glass-sm p-6 mb-10">
        <h3 className="font-display text-base font-semibold text-white mb-5">{t.pool.topHolders}</h3>
        <div className="space-y-3">
          {[
            { rank: 1, addr: '0x7a2b...f3e1', star: 4, team: 'ARG', val: '$2,840' },
            { rank: 2, addr: '0x3c5d...a1b2', star: 3, team: 'FRA', val: '$1,890' },
            { rank: 3, addr: '0x9e8f...6c5d', star: 3, team: 'BRA', val: '$1,720' },
            { rank: 4, addr: '0x1a0b...8e7f', star: 2, team: 'ENG', val: '$1,340' },
            { rank: 5, addr: '0x5c3d...2a0b', star: 2, team: 'ESP', val: '$1,150' },
          ].map((h) => (
            <div key={h.rank} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
              <div className="flex items-center gap-3">
                <span className={`font-display text-sm font-bold ${h.rank <= 3 ? 'text-gold' : 'text-white/30'}`}>
                  #{h.rank}
                </span>
                <span className="text-xs text-white/60 font-mono">{h.addr}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-white/40">{h.star}* {h.team}</span>
                <span className="font-display text-sm font-bold text-gold">{h.val}</span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Endgame Settlement */}
      <Reveal className="glass-sm p-6 mb-10 border border-gold/10">
        <h3 className="font-display text-base font-semibold text-gold mb-2">{t.pool.endgame}</h3>
        <p className="text-xs text-white/40 mb-6">{t.pool.endgameDesc}</p>

        <div className="space-y-4">
          {/* Step 1 */}
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-red-danger/10 border border-red-danger/30 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-bold text-red-danger">1</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">{t.pool.step1}</p>
              <p className="text-[11px] text-white/40">{t.pool.step1Desc}</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-[10px] font-bold text-gold">2</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">{t.pool.step2}</p>
              <p className="text-[11px] text-white/40">{t.pool.step2Desc}</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid md:grid-cols-2 gap-3 mt-2">
            <div className="p-4 rounded-lg bg-green-accent/[0.03] border border-green-accent/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold text-green-accent bg-green-accent/10 px-1.5 py-0.5 rounded">3A</span>
                <span className="text-xs font-medium text-green-accent">{t.pool.step3A}</span>
              </div>
              <p className="text-[11px] text-white/40 mb-3">{t.pool.step3ADesc}</p>
              <div className="space-y-1">
                {[
                  { star: 1, value: '$0.50' },
                  { star: 2, value: '$2.00' },
                  { star: 3, value: '$8.00' },
                  { star: 4, value: '$32.00' },
                  { star: 5, value: '$128.00' },
                  { star: 6, value: '$512.00' },
                ].map((row) => (
                  <div key={row.star} className="flex justify-between text-[10px]">
                    <span className="text-white/30">{row.star} Star</span>
                    <span className="text-green-accent/70">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-gold/[0.03] border border-gold/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold text-gold bg-gold/10 px-1.5 py-0.5 rounded">3B</span>
                <span className="text-xs font-medium text-gold">{t.pool.step3B}</span>
              </div>
              <div className="space-y-3 mt-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-white/50">{t.pool.step3BDesc1}</span>
                  <span className="font-display text-sm font-bold text-gold">80%</span>
                </div>
                <div className="h-3 bg-white/[0.04] rounded-full overflow-hidden">
                  <div className="h-full w-[80%] bg-gradient-to-r from-gold/60 to-gold rounded-full" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-white/50">{t.pool.step3BDesc2}</span>
                  <span className="font-display text-sm font-bold text-white/40">20%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function PoolRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1.5 border-b border-white/[0.04]">
      <span className="text-xs text-white/30">{label}</span>
      <span className="text-xs text-white/70">{value}</span>
    </div>
  );
}

function TaxRow({ round, tax, breaker, status, active }: {
  round: string; tax: string; breaker: string; status: string; active?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between py-3 px-4 rounded-lg ${active ? 'bg-red-danger/[0.05] border border-red-danger/20' : 'border border-white/[0.04]'}`}>
      <span className="text-xs text-white/70 font-medium">{round}</span>
      <span className="text-xs text-red-danger font-medium">{tax}</span>
      <span className="text-[11px] text-white/30">{breaker}</span>
      <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${
        active ? 'text-red-danger bg-red-danger/10' : 'text-white/30'
      }`}>
        {status}
      </span>
    </div>
  );
}
