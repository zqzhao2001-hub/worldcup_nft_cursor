'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { StatsPanel } from '@/components/StatsPanel';
import { Card3D } from '@/components/Card3D';
import { Timeline } from '@/components/Timeline';
import { GoldDust } from '@/components/GoldDust';
import { ParticleNetwork } from '@/components/ParticleNetwork';
import { Reveal } from '@/components/Reveal';
import { aliveTeams, matches, platformMetrics } from '@/data/teams';
import { useLiveMatches } from '@/hooks/useLiveMatches';
import { useI18n, fmt } from '@/i18n';
import Link from 'next/link';

export default function HomePage() {
  const { data: liveData } = useLiveMatches(60000);
  const { t } = useI18n();

  const upcomingMatches = matches.filter(m => m.status === 'upcoming').slice(0, 4);
  const completedMatches = matches.filter(m => m.status === 'completed').slice(-4);

  const scheduleCards = liveData?.upcoming?.length
    ? liveData.upcoming.slice(0, 4)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Hero */}
      <section className="relative text-center mb-14">
        <ParticleNetwork />
        <GoldDust count={36} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-3">
            POLYWIN <span className="text-gold">2026</span>
          </h1>
          <p className="text-base md:text-lg text-white/40 font-light mb-2">
            {t.home.subtitle}
          </p>
          <p className="text-sm text-white/25">
            {fmt(t.home.dayCount, { days: platformMetrics.daysLive })} | {fmt(t.home.playersActive, { count: platformMetrics.activePlayers.toLocaleString() })}
          </p>
        </motion.div>

        {/* Phase Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-sm inline-block px-6 py-3 mt-6 mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="live-dot" />
            <span className="font-display text-sm font-semibold text-red-danger uppercase">
              {platformMetrics.currentRound}
            </span>
            <span className="text-white/20">|</span>
            <span className="text-xs text-white/40">
              {t.home.exitTax}: {(platformMetrics.panicExitTax * 100).toFixed(0)}%
            </span>
            <span className="text-white/20">|</span>
            <span className="text-xs text-white/40">
              {fmt(t.home.teamsAlive, { count: aliveTeams.length })}
            </span>
          </div>
        </motion.div>

        <div className="flex justify-center gap-4">
          <Link href="/mint">
            <button className="btn-gold text-sm">{t.home.enterArena}</button>
          </Link>
          <Link href="/pool">
            <button className="btn-outline text-sm">{t.home.viewVault}</button>
          </Link>
        </div>
      </section>

      {/* Live Ticker / Next Match */}
      {liveData?.live?.length ? (
        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-10">
          <div className="glass-sm p-4 border border-red-danger/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="live-dot" />
              <span className="text-xs font-semibold text-red-danger uppercase tracking-wider">{t.home.liveNow}</span>
              {liveData?.lastUpdated && (
                <span className="text-[10px] text-white/20 ml-auto">
                  {fmt(t.home.updated, { time: new Date(liveData.lastUpdated).toLocaleTimeString() })}
                </span>
              )}
            </div>
            <div className="space-y-2">
              {liveData.live.map((m) => (
                <div key={m.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-semibold text-white">{m.homeTeam.code}</span>
                    <FlashScore score={m.score || t.common.vs} />
                    <span className="font-display text-sm font-semibold text-white">{m.awayTeam.code}</span>
                  </div>
                  <span className="text-xs text-white/30">{m.stage.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      ) : liveData?.upcoming?.length ? (
        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-10">
          <div className="glass-sm p-4 border border-gold/20">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold text-gold uppercase tracking-wider">{t.home.schedule}</span>
              {liveData?.lastUpdated && (
                <span className="text-[10px] text-white/20 ml-auto">
                  {fmt(t.home.updated, { time: new Date(liveData.lastUpdated).toLocaleTimeString() })}
                </span>
              )}
            </div>
            <div className="space-y-2">
              {liveData.upcoming.slice(0, 3).map((m) => (
                <div key={m.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-semibold text-white">{m.homeTeam.code}</span>
                    <FlashScore score={t.common.vs} />
                    <span className="font-display text-sm font-semibold text-white">{m.awayTeam.code}</span>
                  </div>
                  <span className="text-xs text-white/30 tabular-nums text-right min-w-[120px]">{new Date(m.date).toLocaleDateString()} {new Date(new Date(m.date).getTime() + 8 * 3600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      ) : null}

      {/* Stats */}
      <section className="mb-14"><StatsPanel /></section>

      {/* Tournament Timeline */}
      <section className="mb-14">
        <Reveal>
          <Timeline />
        </Reveal>
      </section>

      {/* Schedule */}
      <section className="mb-14">
        <Reveal>
          <h2 className="font-display text-xl font-semibold text-white mb-5 tracking-wide">{t.home.schedule}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {scheduleCards ? scheduleCards.map((m) => (
              <div key={m.id} className="glass-sm p-4 border border-transparent">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] text-white/30 uppercase">{m.stage.replace('_', ' ')}</span>
                  <span className="text-[10px] text-gold/60">{new Date(m.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-white/80">{m.homeTeam.code}</span>
                  <span className="font-display text-sm font-bold text-gold/80">{m.score || t.common.vs}</span>
                  <span className="font-display text-sm font-semibold text-white/80">{m.awayTeam.code}</span>
                </div>
              </div>
            )) : (
              <>
                {completedMatches.map(m => <MatchCard key={m.id} match={m} />)}
                {upcomingMatches.slice(0, 4 - completedMatches.length).map(m => <MatchCard key={m.id} match={m} />)}
              </>
            )}
          </div>
        </Reveal>
      </section>

      {/* Survivors */}
      <section>
        <div className="mb-6">
          <h2 className="font-display text-xl font-semibold text-white tracking-wide">
            {t.home.survivors} ({aliveTeams.length})
          </h2>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-4 justify-items-center">
          {aliveTeams.map((team, i) => (
            <motion.div key={team.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i }}>
              <Link href={`/mint?team=${team.code}`}>
                <Card3D team={team} star={1} showPrice size="sm" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Rules */}
      <section className="mt-14">
        <Reveal className="grid md:grid-cols-3 gap-4">
          <RuleCard title={t.home.ruleForge} desc={t.home.ruleForgeDesc} />
          <RuleCard title={t.home.ruleTax} desc={t.home.ruleTaxDesc} />
          <RuleCard title={t.home.ruleVault} desc={fmt(t.home.ruleVaultDesc, { amount: (platformMetrics.championPool / 1000).toFixed(0) })} />
        </Reveal>
      </section>
    </div>
  );
}

// 比分变化时金色闪烁
function FlashScore({ score }: { score: string }) {
  const prev = useRef(score);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (prev.current !== score) {
      prev.current = score;
      setFlash(true);
      const timer = setTimeout(() => setFlash(false), 1300);
      return () => clearTimeout(timer);
    }
  }, [score]);

  return (
    <span className={`font-display text-lg font-bold text-gold ${flash ? 'score-flash' : ''}`}>
      {score}
    </span>
  );
}

function MatchCard({ match }: { match: typeof matches[0] }) {
  const { t } = useI18n();
  const isLive = match.status === 'live';
  const isCompleted = match.status === 'completed';
  return (
    <div className={`glass-sm p-4 border ${isLive ? 'border-red-danger/30' : 'border-transparent'}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-[10px] text-white/30 uppercase">{match.round}</span>
        {isLive && <div className="live-dot" />}
        {!isLive && <span className={`text-[10px] ${isCompleted ? 'text-white/30' : 'text-gold/60'}`}>{isCompleted ? t.common.ft : match.time}</span>}
      </div>
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-semibold text-white/80">{match.homeTeam}</span>
        <span className={`font-display text-sm font-bold ${isLive ? 'text-red-danger' : 'text-gold/80'}`}>{match.score || t.common.vs}</span>
        <span className="font-display text-sm font-semibold text-white/80">{match.awayTeam}</span>
      </div>
      <p className="text-[10px] text-white/20 mt-2 text-center">{match.date}</p>
    </div>
  );
}

function RuleCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="glass-sm p-6 border border-transparent hover:border-gold/10 transition-all group">
      <h3 className="font-display text-base font-semibold text-white mb-2 group-hover:text-gold transition-colors">{title}</h3>
      <p className="text-sm text-white/40 leading-relaxed">{desc}</p>
    </div>
  );
}
