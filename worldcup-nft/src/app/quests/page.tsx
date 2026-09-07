'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n, fmt } from '@/i18n';

interface Quest {
  id: string;
  labelKey: string;
  labelParams?: Record<string, string>;
  icon: string;
  cpa: number;
}

const QUESTS: Quest[] = [
  { id: 'follow_twitter', labelKey: 'followTwitter', icon: '𝕏', cpa: 500 },
  { id: 'join_telegram', labelKey: 'joinTelegram', icon: 'TG', cpa: 300 },
  { id: 'join_discord', labelKey: 'joinDiscord', icon: 'DC', cpa: 300 },
  { id: 'follow_youtube', labelKey: 'followYouTube', icon: 'YT', cpa: 400 },
  { id: 'retweet', labelKey: 'retweetPost', icon: 'RT', cpa: 400 },
  { id: 'follow_sponsor_1', labelKey: 'followSponsor', labelParams: { name: 'PancakeSwap' }, icon: '🥞', cpa: 500 },
  { id: 'follow_sponsor_2', labelKey: 'followSponsor', labelParams: { name: 'Binance' }, icon: 'BN', cpa: 500 },
  { id: 'follow_sponsor_3', labelKey: 'followSponsor', labelParams: { name: 'OKX' }, icon: 'OKX', cpa: 500 },
  { id: 'visit_sponsor_1', labelKey: 'visitSponsor', labelParams: { name: 'BNB Chain' }, icon: 'BNB', cpa: 200 },
  { id: 'visit_sponsor_3', labelKey: 'visitSponsor', labelParams: { name: 'CoinMarketCap' }, icon: 'CMC', cpa: 200 },
];

const SPONSORS = [
  { name: 'PancakeSwap', logo: '🥞', contribution: '$45,000' },
  { name: 'BNB Chain', logo: 'BNB', contribution: '$80,000' },
  { name: 'Trust Wallet', logo: 'TW', contribution: '$32,000' },
  { name: 'Galxe', logo: 'G', contribution: '$28,000' },
];

export default function QuestsPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [claimed, setClaimed] = useState(false);
  const [animatingId, setAnimatingId] = useState<string | null>(null);

  const totalInjected = 253_000;

  const handleTask = (id: string) => {
    if (completed.has(id)) return;
    setAnimatingId(id);
    setTimeout(() => {
      setCompleted((prev) => new Set([...prev, id]));
      setAnimatingId(null);
    }, 1200);
  };

  const canClaim = completed.size >= 5;

  const handleClaim = () => {
    if (!canClaim || claimed) return;
    setClaimed(true);
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
          {t.quests.title}
        </h1>
        <p className="text-white/50 max-w-lg mx-auto">
          {t.quests.subtitle}
        </p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Task List */}
        <div className="lg:col-span-2 space-y-4">
          {QUESTS.map((quest) => {
            const done = completed.has(quest.id);
            const isAnimating = animatingId === quest.id;
            const label = quest.labelParams
              ? fmt(t.quests.tasks[quest.labelKey as keyof typeof t.quests.tasks], quest.labelParams)
              : t.quests.tasks[quest.labelKey as keyof typeof t.quests.tasks];

            return (
              <motion.div
                key={quest.id}
                layout
                className={`glass-sm rounded-xl p-5 flex items-center justify-between border transition-all ${
                  done ? 'border-green-accent/30 bg-green-accent/[0.03]' : 'border-white/[0.06]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-lg font-bold ${
                    done ? 'bg-green-accent/20 text-green-accent' : 'bg-white/[0.05] text-white/60'
                  }`}>
                    {done ? '✓' : quest.icon}
                  </div>
                  <div>
                    <p className={`font-medium ${done ? 'text-green-accent' : 'text-white'}`}>
                      {label}
                    </p>
                    <p className="text-xs text-white/40 mt-0.5">
                      CPA: {quest.cpa} WCC
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleTask(quest.id)}
                  disabled={done || isAnimating}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    done
                      ? 'bg-green-accent/20 text-green-accent cursor-default'
                      : isAnimating
                      ? 'bg-gold/30 text-gold animate-pulse'
                      : 'btn-gold'
                  }`}
                >
                  {done ? '✓' : isAnimating ? '...' : 'GO'}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Right: Mint Pass Card */}
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 border border-gold/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.05] to-transparent pointer-events-none" />
            <div className="relative">
              <h3 className="font-display text-xl font-bold text-gold mb-2">
                {t.quests.mintPass}
              </h3>
              <p className="text-white/50 text-sm mb-4">
                {t.quests.passDesc}
              </p>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/60">
                    {fmt(t.quests.tasksDone, { done: String(completed.size), total: String(QUESTS.length) })}
                  </span>
                  <span className="text-gold">{Math.round((completed.size / QUESTS.length) * 100)}%</span>
                </div>
                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-gold-dark to-gold rounded-full"
                    animate={{ width: `${(completed.size / QUESTS.length) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 100 }}
                  />
                </div>
              </div>

              <p className="text-sm text-green-accent/80 mb-4">
                {t.quests.reward}
              </p>

              <AnimatePresence>
                {claimed ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-3 rounded-lg bg-green-accent/10 border border-green-accent/30"
                  >
                    <span className="text-green-accent font-bold">{t.quests.claimed}</span>
                  </motion.div>
                ) : (
                  <button
                    onClick={handleClaim}
                    disabled={!canClaim}
                    className={`w-full py-3 rounded-lg font-bold text-sm transition-all ${
                      canClaim
                        ? 'btn-gold'
                        : 'bg-white/[0.04] text-white/30 cursor-not-allowed'
                    }`}
                  >
                    {canClaim ? t.quests.claimPass : t.quests.notEnough}
                  </button>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Vault Injection Stats */}
          <div className="glass-sm rounded-xl p-5 border border-white/[0.06]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-green-accent animate-pulse" />
              <span className="text-sm text-white/60">{t.quests.poolInjection}</span>
            </div>
            <p className="font-display text-2xl font-bold text-white">
              ${totalInjected.toLocaleString()}
            </p>
            <p className="text-xs text-white/40 mt-1">{t.quests.totalInjected}</p>
          </div>

          {/* Sponsors */}
          <div className="glass-sm rounded-xl p-5 border border-white/[0.06]">
            <h4 className="text-sm font-semibold text-white/70 mb-3">{t.quests.sponsors}</h4>
            <div className="space-y-3">
              {SPONSORS.map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-xs font-bold text-white/60">
                      {s.logo}
                    </span>
                    <span className="text-sm text-white/80">{s.name}</span>
                  </div>
                  <span className="text-xs text-green-accent">{s.contribution}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/30 mt-3">{t.quests.sponsorNote}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
