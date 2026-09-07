'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n, fmt } from '@/i18n';
import { MatchReportCard } from '@/components/MatchReportCard';
import { Flag } from '@/components/Flag';
import { EmberBackground } from '@/components/EmberBackground';
import { CoinRain } from '@/components/CoinRain';
import { FireBurst } from '@/components/FireBurst';
import { CountUp } from '@/components/CountUp';

interface MatchBounty {
  id: string;
  winner: { code: string; name: string; nameZh: string; flag: string };
  loser: { code: string; name: string; nameZh: string; flag: string };
  bountyPool: number;
  totalWinnerCards: number;
  burnedCards: number;
  perCardPayout: number;
  taxRate: number;
  stage: string;
}

const MOCK_BOUNTIES: MatchBounty[] = [
  {
    id: 'r32-1',
    winner: { code: 'ARG', name: 'Argentina', nameZh: '阿根廷', flag: '🇦🇷' },
    loser: { code: 'SAU', name: 'Saudi Arabia', nameZh: '沙特阿拉伯', flag: '🇸🇦' },
    bountyPool: 84500,
    totalWinnerCards: 3200,
    burnedCards: 1850,
    perCardPayout: 62.6,
    taxRate: 30,
    stage: 'Round of 32',
  },
  {
    id: 'r32-2',
    winner: { code: 'FRA', name: 'France', nameZh: '法国', flag: '🇫🇷' },
    loser: { code: 'NGA', name: 'Nigeria', nameZh: '尼日利亚', flag: '🇳🇬' },
    bountyPool: 67200,
    totalWinnerCards: 2800,
    burnedCards: 1420,
    perCardPayout: 48.7,
    taxRate: 30,
    stage: 'Round of 32',
  },
  {
    id: 'r32-3',
    winner: { code: 'BRA', name: 'Brazil', nameZh: '巴西', flag: '🇧🇷' },
    loser: { code: 'KOR', name: 'South Korea', nameZh: '韩国', flag: '🇰🇷' },
    bountyPool: 52800,
    totalWinnerCards: 2500,
    burnedCards: 980,
    perCardPayout: 34.7,
    taxRate: 30,
    stage: 'Round of 32',
  },
];

// stub page component, will fill with StrReplace
export default function SacrificePage() {
  return <SacrificePageInner />;
}

function SacrificePageInner() {
  const { t, locale } = useI18n();
  const [selectedBounty, setSelectedBounty] = useState<MatchBounty | null>(MOCK_BOUNTIES[0]);
  const [sacrificeCount, setSacrificeCount] = useState(1);
  const [isSacrificing, setIsSacrificing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showCoinRain, setShowCoinRain] = useState(false);
  const [totalBurned, setTotalBurned] = useState(0);
  const [totalEarned, setTotalEarned] = useState(0);
  const [burnPulse, setBurnPulse] = useState(false);
  const [shakeScreen, setShakeScreen] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const myCards = 5;

  const handleSacrifice = () => {
    if (!selectedBounty || sacrificeCount < 1) return;
    setIsSacrificing(true);
    setShakeScreen(true);
    setShowBurst(true);
    setTimeout(() => setShowBurst(false), 1200);
    setTimeout(() => setShakeScreen(false), 600);

    setTimeout(() => {
      setIsSacrificing(false);
      setShowResult(true);
      setShowCoinRain(true);
      setBurnPulse(true);
      setTotalBurned((prev) => prev + sacrificeCount);
      setTotalEarned((prev) => prev + selectedBounty.perCardPayout * sacrificeCount);
      setTimeout(() => setBurnPulse(false), 800);
      setTimeout(() => setShowCoinRain(false), 7000);
      setTimeout(() => setShowResult(false), 6000);
    }, 2000);
  };

  return (
    <main className={`min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-6xl mx-auto relative ${shakeScreen ? 'screen-shake' : ''}`}>
      <EmberBackground />
      <CoinRain active={showCoinRain} />

      <header className="text-center mb-10 relative z-10">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
          {t.sacrifice.title}
        </h1>
        <p className="text-white/50 max-w-lg mx-auto">{t.sacrifice.subtitle}</p>
      </header>

      {/* Snapshot Mechanism Notice */}
      <div className="relative z-10 max-w-2xl mx-auto mb-8 rounded-xl border border-amber-500/20 bg-amber-500/[0.04] px-5 py-4">
        <p className="text-xs font-bold text-gold mb-1">{t.sacrifice.snapshotTitle}</p>
        <p className="text-[11px] text-white/50 leading-relaxed">{t.sacrifice.snapshotDesc}</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_420px] gap-8 relative z-10">
        {/* Left: Match Bounties */}
        <div className="space-y-4">
          {MOCK_BOUNTIES.map((b) => {
            const isSelected = selectedBounty?.id === b.id;
            const deflation = ((b.burnedCards / b.totalWinnerCards) * 100).toFixed(0);
            return (
              <motion.div
                key={b.id}
                onClick={() => setSelectedBounty(b)}
                className={`glass-sm rounded-xl p-5 cursor-pointer border transition-all ${
                  isSelected ? 'border-gold/40 bg-gold/[0.03]' : 'border-white/[0.06] hover:border-white/[0.12]'
                }`}
                whileHover={{ scale: 1.005 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Flag code={b.winner.code} fallback={b.winner.flag} className="w-9" />
                    <div>
                      <p className="text-sm font-bold text-white">
                        {locale === 'zh' ? b.winner.nameZh : b.winner.name}
                      </p>
                      <p className="text-[10px] text-green-accent">{t.sacrifice.winner}</p>
                    </div>
                    <span className="text-white/20 mx-2">vs</span>
                    <Flag code={b.loser.code} fallback={b.loser.flag} className="w-9 opacity-40" />
                    <div>
                      <p className="text-sm text-white/40">
                        {locale === 'zh' ? b.loser.nameZh : b.loser.name}
                      </p>
                      <p className="text-[10px] text-red-danger">{t.sacrifice.loser}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-white/30">{b.stage}</span>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-[10px] text-white/30">{t.sacrifice.bountyPool}</p>
                    <motion.p
                      className="font-display text-lg font-bold text-gold"
                      key={b.bountyPool}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      ${b.bountyPool.toLocaleString()}
                    </motion.p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/30">{t.sacrifice.perCard}</p>
                    <p className="font-display text-lg font-bold text-green-accent">
                      ${b.perCardPayout.toFixed(1)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/30">{t.sacrifice.deflation}</p>
                    <p className="font-display text-lg font-bold text-red-danger">
                      -{deflation}%
                    </p>
                  </div>
                </div>

                {/* Burn progress bar */}
                <div className="mt-3">
                  <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-red-danger/60 to-red-danger rounded-full transition-all"
                      style={{ width: `${(b.burnedCards / b.totalWinnerCards) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-white/30 mt-1">
                    {t.sacrifice.burned}: {b.burnedCards} / {b.totalWinnerCards}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right: Sacrifice Panel */}
        <div className="lg:sticky lg:top-20 h-fit space-y-4">
          {/* HODL or BURN */}
          <div className="glass-sm rounded-xl p-5 border border-white/[0.06]">
            <h3 className="text-sm font-bold text-white/70 mb-3">HODL or BURN?</h3>
            <div className="flex items-center justify-between text-[11px] mb-2">
              <span className="text-gold font-semibold">HODL {selectedBounty ? selectedBounty.totalWinnerCards - selectedBounty.burnedCards : 1350}</span>
              <span className="text-red-danger font-semibold">BURN {selectedBounty?.burnedCards || 1850}</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden bg-gold/20 flex relative">
              <div
                className="h-full bg-gradient-to-r from-gold/80 to-gold transition-all"
                style={{ width: `${selectedBounty ? ((selectedBounty.totalWinnerCards - selectedBounty.burnedCards) / selectedBounty.totalWinnerCards) * 100 : 42}%` }}
              />
              <motion.div
                className="h-full bg-gradient-to-r from-red-danger to-red-danger/80 transition-all relative"
                style={{ width: `${selectedBounty ? (selectedBounty.burnedCards / selectedBounty.totalWinnerCards) * 100 : 58}%` }}
                animate={burnPulse ? { opacity: [1, 0.4, 1, 0.4, 1] } : {}}
                transition={{ duration: 0.6 }}
              >
                {burnPulse && (
                  <motion.div
                    className="absolute inset-0 bg-red-danger/50 rounded-full"
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.6 }}
                  />
                )}
              </motion.div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-white/30 mt-1.5">
              <span>{selectedBounty ? Math.round(((selectedBounty.totalWinnerCards - selectedBounty.burnedCards) / selectedBounty.totalWinnerCards) * 100) : 42}%</span>
              <span>{selectedBounty ? Math.round((selectedBounty.burnedCards / selectedBounty.totalWinnerCards) * 100) : 58}%</span>
            </div>
          </div>

          {/* Sacrifice Action */}
          {selectedBounty && (
            <div className="glass rounded-2xl p-6 border border-red-danger/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-danger/[0.03] to-transparent pointer-events-none" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <Flag
                    code={selectedBounty.winner.code}
                    fallback={selectedBounty.winner.flag}
                    className={`w-10 ${isSacrificing ? 'fire-consume' : ''}`}
                  />
                  <div>
                    <p className="font-display font-bold text-white">
                      {locale === 'zh' ? selectedBounty.winner.nameZh : selectedBounty.winner.name}
                    </p>
                    <p className="text-[10px] text-white/40">
                      {fmt(t.sacrifice.poolSource, { tax: String(selectedBounty.taxRate) })}
                    </p>
                  </div>
                </div>

                <div className="glass-sm p-4 mb-4 border border-gold/10">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs text-white/40">{t.sacrifice.eligible}</span>
                    <span className="text-sm text-white font-bold">{myCards} cards</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-white/40">{t.sacrifice.perCard}</span>
                    <span className="text-sm text-green-accent font-bold">
                      ${selectedBounty.perCardPayout.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Amount */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-white/40">{t.sacrifice.sacrificeBtn}</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSacrificeCount(Math.max(1, sacrificeCount - 1))}
                      className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/60 hover:text-white transition-colors flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="font-display text-lg font-semibold text-white w-8 text-center">
                      {sacrificeCount}
                    </span>
                    <button
                      onClick={() => setSacrificeCount(Math.min(myCards, sacrificeCount + 1))}
                      className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/60 hover:text-white transition-colors flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Payout preview */}
                <div className="glass-sm p-4 mb-4 border border-green-accent/20">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/40">{t.sacrifice.earned}</span>
                    <span className="font-display text-2xl font-bold text-green-accent">
                      ${(selectedBounty.perCardPayout * sacrificeCount).toFixed(1)}
                    </span>
                  </div>
                </div>

                <p className="text-[10px] text-red-danger/60 mb-3 text-center">
                  {t.sacrifice.warning}
                </p>

                <div className="relative">
                <FireBurst active={showBurst} />
                <AnimatePresence>
                  {showResult ? (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0, y: 20 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      className="text-center py-4 rounded-xl bg-green-accent/10 border border-green-accent/30 relative overflow-hidden"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-green-accent/0 via-green-accent/10 to-green-accent/0"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 1, repeat: 2 }}
                      />
                      <span className="text-green-accent font-bold text-lg relative">
                        +${(selectedBounty.perCardPayout * sacrificeCount).toFixed(1)} USDC
                      </span>
                    </motion.div>
                  ) : (
                    <motion.button
                      onClick={handleSacrifice}
                      disabled={isSacrificing}
                      className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all relative overflow-hidden ${
                        isSacrificing
                          ? 'bg-red-danger/30 text-red-danger'
                          : 'bg-gradient-to-r from-red-danger/80 to-red-danger text-white hover:from-red-danger hover:to-red-danger/90'
                      }`}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isSacrificing && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-t from-orange-500/60 via-red-500/40 to-transparent"
                          animate={{ y: ['100%', '0%', '-20%'] }}
                          transition={{ duration: 1.8, ease: 'easeOut' }}
                        />
                      )}
                      <span className="relative">
                        {isSacrificing ? 'BURNING...' : 'BURN'}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
                </div>
              </div>
            </div>
          )}

          {/* Stats */}
          <div className="glass-sm rounded-xl p-5 border border-white/[0.06]">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-white/30">{t.sacrifice.burned}</p>
                <p className="font-display text-xl font-bold text-red-danger">{totalBurned}</p>
              </div>
              <div>
                <p className="text-[10px] text-white/30">{t.sacrifice.earned}</p>
                <p className="font-display text-xl font-bold text-green-accent">${totalEarned.toFixed(1)}</p>
              </div>
            </div>
          </div>

          {/* Conversion Rule */}
          <div className="glass-sm rounded-xl p-5 border border-white/[0.06]">
            <h4 className="text-sm font-bold text-white/70 mb-3">{t.sacrifice.conversionRule}</h4>
            <p className="text-[11px] text-white/40 mb-3">{t.sacrifice.conversionDesc}</p>
            <div className="space-y-1.5">
              {[
                { star: 2, count: 2 },
                { star: 3, count: 4 },
                { star: 4, count: 8 },
                { star: 5, count: 16 },
                { star: 6, count: 32 },
              ].map((row) => (
                <div key={row.star} className="flex justify-between text-[11px] py-1 border-b border-white/[0.03] last:border-0">
                  <span className="text-white/50">{fmt(t.sacrifice.conversionFormula, { star: String(row.star), count: String(row.count) })}</span>
                  <span className="text-gold/60">{row.count}x</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-red-danger/50 mt-3">{t.sacrifice.conversionNote}</p>
          </div>
        </div>
      </div>

      {/* Global Sacrifice Stats */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-sm rounded-xl p-4 text-center">
          <p className="text-[10px] text-white/30">{t.sacrifice.totalBountyPools}</p>
          <p className="font-display text-2xl font-bold text-gold mt-1">
            <CountUp value={204.5} prefix="$" suffix="K" decimals={1} />
          </p>
        </div>
        <div className="glass-sm rounded-xl p-4 text-center">
          <p className="text-[10px] text-white/30">{t.sacrifice.totalSacrificed}</p>
          <p className="font-display text-2xl font-bold text-red-danger mt-1">
            <CountUp value={4250} />
          </p>
        </div>
        <div className="glass-sm rounded-xl p-4 text-center">
          <p className="text-[10px] text-white/30">{t.sacrifice.avgPayout}</p>
          <p className="font-display text-2xl font-bold text-green-accent mt-1">
            <CountUp value={48.1} prefix="$" decimals={1} />
          </p>
        </div>
        <div className="glass-sm rounded-xl p-4 text-center">
          <p className="text-[10px] text-white/30">{t.sacrifice.deflationRate}</p>
          <p className="font-display text-2xl font-bold text-white mt-1">
            <CountUp value={42} suffix="%" />
          </p>
        </div>
      </div>

      {/* Match Report Card (shareable) */}
      <div className="mt-10 relative z-10">
        <h3 className="font-display text-base font-semibold text-white text-center mb-4">
          {locale === 'zh' ? '战损战报' : 'Battle Report'}
        </h3>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          className="relative"
        >
          {/* Shockwave ring */}
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-gold/30"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1.1, opacity: [0, 0.6, 0] }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <MatchReportCard />
        </motion.div>
      </div>
    </main>
  );
}
