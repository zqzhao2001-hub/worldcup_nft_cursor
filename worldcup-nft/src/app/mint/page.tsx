'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card3D } from '@/components/Card3D';
import { BondingCurve } from '@/components/BondingCurve';
import { teams, Team, getMockPriceHistory, platformMetrics } from '@/data/teams';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useI18n, fmt } from '@/i18n';

function MintPageInner() {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const preselected = searchParams.get('team');

  const [selectedTeam, setSelectedTeam] = useState<Team | null>(
    preselected ? teams.find(t => t.code === preselected) || null : null
  );
  const [amount, setAmount] = useState(1);
  const [filter, setFilter] = useState<'all' | 'alive' | 'eliminated'>('alive');
  const [sortBy, setSortBy] = useState<'price' | 'minted' | 'group'>('price');
  const [search, setSearch] = useState('');
  const [tradeMode, setTradeMode] = useState<'buy' | 'sell'>('buy');

  const filteredTeams = useMemo(() => {
    let result = [...teams];
    if (filter === 'alive') result = result.filter(t => t.status === 'alive');
    if (filter === 'eliminated') result = result.filter(t => t.status === 'eliminated');
    if (search) {
      const s = search.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(s) || t.nameZh.includes(s) || t.code.toLowerCase().includes(s)
      );
    }
    if (sortBy === 'price') result.sort((a, b) => b.currentPrice - a.currentPrice);
    if (sortBy === 'minted') result.sort((a, b) => b.minted - a.minted);
    if (sortBy === 'group') result.sort((a, b) => a.group.localeCompare(b.group));
    return result;
  }, [filter, search, sortBy]);

  const priceHistory = selectedTeam ? getMockPriceHistory(selectedTeam.id) : [];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-baseline justify-between mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
          {t.mint.title}{t.mint.titleAccent && <> <span className="text-gold">{t.mint.titleAccent}</span></>}
        </h1>
        <span className="text-sm text-white/30">
          {platformMetrics.totalMinted.toLocaleString()} / {platformMetrics.totalMaxSupply.toLocaleString()} {t.mint.minted}
        </span>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8">
        {/* Left: Showroom Grid */}
        <div>
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <input
              type="text"
              placeholder={t.mint.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2.5 bg-bg-card border border-white/[0.06] rounded-lg text-sm text-white/80 placeholder-white/20 focus:border-gold/40 outline-none w-44 transition-colors"
            />
            <div className="flex rounded-lg overflow-hidden border border-white/[0.06]">
              {(['all', 'alive', 'eliminated'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 text-xs font-medium capitalize transition-colors ${
                    filter === f ? 'bg-gold/10 text-gold' : 'text-white/40 hover:text-white/60 bg-bg-card'
                  }`}
                >
                  {t.mint[f]}
                </button>
              ))}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-3 py-2.5 bg-bg-card border border-white/[0.06] rounded-lg text-xs text-white/50 outline-none"
            >
              <option value="price">{t.mint.sortPrice}</option>
              <option value="minted">{t.mint.sortMinted}</option>
              <option value="group">{t.mint.sortGroup}</option>
            </select>
          </div>

          {/* Card Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 justify-items-center">
            {filteredTeams.map((team) => (
              <Card3D
                key={team.id}
                team={team}
                star={1}
                selected={selectedTeam?.id === team.id}
                onClick={() => setSelectedTeam(team)}
                showPrice
                size="sm"
              />
            ))}
          </div>
        </div>

        {/* Right: AMM Trading Panel */}
        <div className="lg:sticky lg:top-20 h-fit">
          {/* Fee Banner */}
          <FeeBanner />
          <PresaleBanner />

          <div className="glass p-6">
            {/* Buy / Sell Tabs */}
            <div className="flex mb-5 rounded-lg overflow-hidden border border-white/[0.06]">
              <button
                onClick={() => setTradeMode('buy')}
                className={`flex-1 py-3 text-sm font-bold transition-all ${
                  tradeMode === 'buy'
                    ? 'bg-green-accent/10 text-green-accent border-b-2 border-green-accent'
                    : 'text-white/40 hover:text-white/60 bg-bg-card'
                }`}
              >
                {t.amm.buy}
              </button>
              <button
                onClick={() => setTradeMode('sell')}
                className={`flex-1 py-3 text-sm font-bold transition-all ${
                  tradeMode === 'sell'
                    ? 'bg-red-danger/10 text-red-danger border-b-2 border-red-danger'
                    : 'text-white/40 hover:text-white/60 bg-bg-card'
                }`}
              >
                {t.amm.sell}
              </button>
            </div>

            <AnimatePresence mode="wait">
              {selectedTeam ? (
                <motion.div
                  key={selectedTeam.id + tradeMode}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex justify-center mb-5">
                    <Card3D team={selectedTeam} star={1} size="md" showPrice />
                  </div>

                  {/* Mini Chart */}
                  <div className="glass-sm p-4 mb-4">
                    <p className="text-[10px] text-white/30 uppercase tracking-wider mb-2">
                      {fmt(t.mint.priceHistory, { days: platformMetrics.daysLive })}
                    </p>
                    <div className="h-14 flex items-end gap-[3px]">
                      {priceHistory.map((p, i) => {
                        const maxP = Math.max(...priceHistory.map(x => x.price));
                        const height = (p.price / maxP) * 100;
                        return (
                          <div
                            key={i}
                            className="flex-1 rounded-t-sm transition-all hover:opacity-80"
                            style={{
                              height: `${height}%`,
                              background: tradeMode === 'buy'
                                ? `linear-gradient(to top, rgba(46,204,113,0.3), rgba(46,204,113,0.7))`
                                : `linear-gradient(to top, rgba(231,76,60,0.3), rgba(231,76,60,0.6))`,
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* AMM Price Info */}
                  <AMMPanel
                    team={selectedTeam}
                    amount={amount}
                    setAmount={setAmount}
                    tradeMode={tradeMode}
                  />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <p className="text-white/30 text-sm">{t.mint.selectTeam}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* AMM Info */}
          <div className="glass-sm p-4 mt-4">
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">{t.mint.ammEngine}</h3>
            <div className="space-y-2">
              <InfoRow label={t.amm.curve} value="S-Curve (ERC-1155)" />
              <InfoRow label={t.amm.totalSupply} value={`${selectedTeam?.minted.toLocaleString() || '—'}`} />
              <InfoRow label={t.amm.feeRate} value="1%" />
              <InfoRow label={t.amm.feeTo} value="" accent />
              <InfoRow label={t.amm.mintOnBuy} value="+" accent />
              <InfoRow label={t.amm.burnOnSell} value="-" danger />
            </div>
          </div>

          {/* Bonding Curve Visualization */}
          <div className="mt-4">
            <BondingCurve currentSupply={selectedTeam?.minted || 5000} />
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, accent, danger }: { label: string; value: string; accent?: boolean; danger?: boolean }) {
  return (
    <div className="flex justify-between py-1">
      <span className="text-[11px] text-white/30">{label}</span>
      <span className={`text-[11px] font-medium ${danger ? 'text-red-danger' : accent ? 'text-green-accent' : 'text-white/60'}`}>
        {value}
      </span>
    </div>
  );
}

function FeeBanner() {
  const { t } = useI18n();
  const isMatchLive = true; // Mock: match is live during R32
  if (!isMatchLive) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 rounded-xl overflow-hidden border border-green-accent/30 bg-green-accent/[0.04]"
    >
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="live-dot" />
          <span className="text-xs font-bold text-green-accent">{t.feeBanner.matchLive}</span>
          <span className="text-xs text-white/50">|</span>
          <span className="text-xs text-white/60">{t.feeBanner.limitedFee}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/40">{t.feeBanner.currentRate}</span>
          <span className="font-display text-sm font-bold text-green-accent">0.2%</span>
          <span className="text-[10px] text-white/30 line-through">1%</span>
        </div>
      </div>
    </motion.div>
  );
}

function PresaleBanner() {
  const { t } = useI18n();
  const isPresale = true; // TODO: replace with real contract state

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 rounded-xl overflow-hidden border border-gold/30 bg-gold/[0.04]"
    >
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isPresale ? 'bg-gold animate-pulse' : 'bg-white/20'}`} />
            <span className="text-xs font-bold text-gold">{isPresale ? t.mint.presalePhase : t.mint.publicPhase}</span>
          </div>
          {isPresale && (
            <span className="text-[10px] px-2 py-0.5 rounded bg-gold/10 text-gold font-medium">ACTIVE</span>
          )}
        </div>
        <p className="text-[11px] text-white/50">{isPresale ? t.mint.presaleDesc : t.mint.publicDesc}</p>
      </div>
    </motion.div>
  );
}

function AMMPanel({ team, amount, setAmount, tradeMode }: {
  team: Team;
  amount: number;
  setAmount: (n: number) => void;
  tradeMode: 'buy' | 'sell';
}) {
  const { t } = useI18n();
  const feeRate = 0.002; // 0.2% during match
  const pricePerUnit = team.currentPrice;
  const slippage = amount * 0.003; // mock 0.3% per unit

  const totalBefore = pricePerUnit * amount;
  const fee = totalBefore * feeRate;
  const afterPrice = tradeMode === 'buy'
    ? pricePerUnit * (1 + slippage)
    : pricePerUnit * (1 - slippage);

  const youPay = tradeMode === 'buy' ? totalBefore + fee : 0;
  const youReceive = tradeMode === 'sell' ? totalBefore - fee : 0;

  return (
    <div>
      {/* Price */}
      <div className="glass-sm p-4 mb-4 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-white/40">{t.amm.price}</span>
          <span className="font-display text-xl font-bold text-gold">
            ${pricePerUnit.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-white/40">
            {tradeMode === 'buy' ? t.amm.afterBuy : t.amm.afterSell}
          </span>
          <span className={`text-sm font-semibold ${tradeMode === 'buy' ? 'text-green-accent' : 'text-red-danger'}`}>
            ${afterPrice.toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-white/40">{t.amm.slippage}</span>
          <span className="text-xs text-white/50">{(slippage * 100).toFixed(2)}%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-white/40">{t.amm.feeRate}</span>
          <span className="text-xs text-green-accent">0.2%</span>
        </div>
      </div>

      {/* Amount Selector */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-white/40">{t.mint.amount}</span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAmount(Math.max(1, amount - 1))}
            className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/60 hover:text-white hover:border-gold/30 transition-colors flex items-center justify-center"
          >
            -
          </button>
          <span className="font-display text-lg font-semibold text-white w-8 text-center">{amount}</span>
          <button
            onClick={() => setAmount(Math.min(10, amount + 1))}
            className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/60 hover:text-white hover:border-gold/30 transition-colors flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>

      {/* Total Summary */}
      <div className={`glass-sm p-4 mb-5 border ${tradeMode === 'buy' ? 'border-green-accent/20' : 'border-red-danger/20'}`}>
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-white/40">
            {tradeMode === 'buy' ? t.amm.youPay : t.amm.youReceive}
          </span>
          <span className={`font-display text-xl font-bold ${tradeMode === 'buy' ? 'text-green-accent' : 'text-red-danger'}`}>
            ${(tradeMode === 'buy' ? youPay : youReceive).toFixed(2)}
          </span>
        </div>
        <div className="flex justify-between text-[10px] text-white/20">
          <span>{t.amm.feeRate}: ${fee.toFixed(3)}</span>
          <span>{t.amm.feeTo}</span>
        </div>
      </div>

      <button className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all ${
        tradeMode === 'buy'
          ? 'bg-gradient-to-r from-green-accent/80 to-green-accent text-bg-primary hover:from-green-accent hover:to-green-accent/90'
          : 'bg-gradient-to-r from-red-danger/80 to-red-danger text-white hover:from-red-danger hover:to-red-danger/90'
      }`}>
        {tradeMode === 'buy' ? t.amm.buy : t.amm.sell} {amount}x {team.code}
      </button>

      <p className="text-[10px] text-white/20 text-center mt-2">
        {tradeMode === 'buy' ? t.amm.mintOnBuy : t.amm.burnOnSell}
      </p>
    </div>
  );
}

export default function MintPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><span className="text-white/30">Loading...</span></div>}>
      <MintPageInner />
    </Suspense>
  );
}
