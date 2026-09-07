'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card3D } from '@/components/Card3D';
import { teams } from '@/data/teams';
import { Flag } from '@/components/Flag';
import { useI18n } from '@/i18n';

interface MockCard {
  id: number;
  teamId: number;
  team: string;
  flag: string;
  star: number;
  teamCode: string;
}

const mockInventory: MockCard[] = [
  { id: 1, teamId: 37, team: '阿根廷', flag: '🇦🇷', star: 1, teamCode: 'ARG' },
  { id: 2, teamId: 37, team: '阿根廷', flag: '🇦🇷', star: 1, teamCode: 'ARG' },
  { id: 3, teamId: 37, team: '阿根廷', flag: '🇦🇷', star: 2, teamCode: 'ARG' },
  { id: 4, teamId: 45, team: '英格兰', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', star: 1, teamCode: 'ENG' },
  { id: 5, teamId: 45, team: '英格兰', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', star: 1, teamCode: 'ENG' },
  { id: 6, teamId: 9, team: '巴西', flag: '🇧🇷', star: 1, teamCode: 'BRA' },
  { id: 7, teamId: 9, team: '巴西', flag: '🇧🇷', star: 2, teamCode: 'BRA' },
  { id: 8, teamId: 33, team: '法国', flag: '🇫🇷', star: 1, teamCode: 'FRA' },
  { id: 9, teamId: 29, team: '西班牙', flag: '🇪🇸', star: 1, teamCode: 'ESP' },
  { id: 10, teamId: 42, team: '葡萄牙', flag: '🇵🇹', star: 1, teamCode: 'POR' },
];

export default function ForgePage() {
  const [mode, setMode] = useState<'safe' | 'gamble'>('safe');
  const [selected, setSelected] = useState<MockCard[]>([]);
  const [forging, setForging] = useState(false);
  const [result, setResult] = useState<'success' | 'fail' | null>(null);
  const [shaking, setShaking] = useState(false);
  const forgeRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  const handleSelect = (card: MockCard) => {
    if (forging) return;
    if (mode === 'safe') {
      if (selected.find(s => s.id === card.id)) {
        setSelected(selected.filter(s => s.id !== card.id));
      } else if (selected.length < 2) {
        if (selected.length === 1 && selected[0].star !== card.star) return;
        if (selected.length === 1 && selected[0].teamCode !== card.teamCode) return;
        setSelected([...selected, card]);
      }
    } else {
      if (selected.find(s => s.id === card.id)) {
        setSelected([]);
      } else {
        setSelected([card]);
      }
    }
  };

  const canForge = mode === 'safe'
    ? selected.length === 2 && selected[0].star === selected[1].star && selected[0].teamCode === selected[1].teamCode
    : selected.length === 1;

  const handleForge = useCallback(() => {
    if (!canForge) return;
    setForging(true);
    setResult(null);
    setShaking(true);

    setTimeout(() => setShaking(false), 400);

    setTimeout(() => {
      const success = mode === 'gamble' ? Math.random() > 0.5 : true;
      setResult(success ? 'success' : 'fail');
      setForging(false);
      setSelected([]);
    }, 2500);
  }, [canForge, mode]);

  return (
    <div className={`max-w-6xl mx-auto px-6 py-10 ${shaking ? 'screen-shake' : ''}`} ref={forgeRef}>
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
          {t.forge.title}{t.forge.titleAccent && <> <span className="text-gold">{t.forge.titleAccent}</span></>}
        </h1>
        <p className="text-sm text-white/40 mt-1">{t.forge.subtitle}</p>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => { setMode('safe'); setSelected([]); setResult(null); }}
          className={`px-5 py-3 rounded-lg text-sm font-medium transition-all border ${
            mode === 'safe'
              ? 'border-green-accent/40 bg-green-accent/10 text-green-accent'
              : 'border-white/[0.06] text-white/40 hover:text-white/60'
          }`}
        >
          {t.forge.safeMerge}
        </button>
        <button
          onClick={() => { setMode('gamble'); setSelected([]); setResult(null); }}
          className={`px-5 py-3 rounded-lg text-sm font-medium transition-all border ${
            mode === 'gamble'
              ? 'border-red-danger/40 bg-red-danger/10 text-red-danger'
              : 'border-white/[0.06] text-white/40 hover:text-white/60'
          }`}
        >
          {t.forge.gamble}
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        {/* Left: Inventory */}
        <div>
          <div className="glass-sm p-4 mb-6">
            <p className="text-xs text-white/50 leading-relaxed">
              {mode === 'safe' ? t.forge.safeDesc : t.forge.gambleDesc}
            </p>
          </div>

          <h3 className="text-sm font-semibold text-white/60 mb-4">{t.forge.collection} ({mockInventory.length})</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 justify-items-center">
            {mockInventory.map((card) => {
              const isSelected = !!selected.find(s => s.id === card.id);
              const team = teams.find(t => t.id === card.teamId);
              if (!team) return null;
              const isIneligible = mode === 'safe' && selected.length === 1 &&
                (selected[0].star !== card.star || selected[0].teamCode !== card.teamCode) && !isSelected;

              return (
                <div
                  key={card.id}
                  className={`transition-opacity ${isIneligible ? 'opacity-20 pointer-events-none' : ''}`}
                >
                  <Card3D
                    team={team}
                    star={card.star}
                    selected={isSelected}
                    onClick={() => handleSelect(card)}
                    size="sm"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Forge Chamber */}
        <div className="lg:sticky lg:top-20 h-fit">
          <div className="glass p-6 border border-purple-epic/20">
            <h2 className="font-display text-lg font-semibold text-white mb-6">{t.forge.forgeChamber}</h2>

            {/* Forge Slots */}
            <div className="flex justify-center items-center gap-4 mb-6">
              <ForgeSlot card={selected[0]} teams={teams} />
              {mode === 'safe' && (
                <>
                  <span className="font-display text-2xl text-gold font-bold">+</span>
                  <ForgeSlot card={selected[1]} teams={teams} />
                </>
              )}
            </div>

            {/* Arrow */}
            <div className="flex justify-center mb-4">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-gold/50"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 16l-6-6h12z" />
                </svg>
              </motion.div>
            </div>

            {/* Result Zone */}
            <div className="flex justify-center mb-6 min-h-[100px] items-center">
              <AnimatePresence mode="wait">
                {forging && (
                  <motion.div
                    key="forging"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: [1, 1.2, 1], opacity: 1 }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-gold/30 to-purple-epic/30 flex items-center justify-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-gold/20 animate-ping" />
                  </motion.div>
                )}
                {result === 'success' && !forging && (
                  <motion.div
                    key="success"
                    initial={{ scale: 0, rotateZ: -10 }}
                    animate={{ scale: 1, rotateZ: 0 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="text-center"
                  >
                    <div className="glass-sm p-4 border border-green-accent/30">
                      <p className="font-display text-lg font-bold text-green-accent">{t.forge.success}</p>
                      <p className="text-xs text-white/40 mt-1">{t.forge.successDesc}</p>
                    </div>
                  </motion.div>
                )}
                {result === 'fail' && !forging && (
                  <motion.div
                    key="fail"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center"
                  >
                    <div className="glass-sm p-4 border border-red-danger/30">
                      <p className="font-display text-lg font-bold text-red-danger">{t.forge.destroyed}</p>
                      <p className="text-xs text-white/40 mt-1">{t.forge.destroyedDesc}</p>
                    </div>
                  </motion.div>
                )}
                {!forging && !result && canForge && (
                  <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="glass-sm p-4 border border-gold/20">
                      <p className="text-sm text-gold text-center">{t.forge.ready}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Forge Button */}
            <button
              onClick={handleForge}
              disabled={!canForge || forging}
              className={`w-full py-3.5 rounded-lg font-display font-semibold text-sm uppercase tracking-wider transition-all ${
                canForge && !forging
                  ? mode === 'safe'
                    ? 'bg-gradient-to-r from-green-accent/80 to-green-accent text-white shadow-lg shadow-green-accent/20 hover:shadow-green-accent/30'
                    : 'bg-gradient-to-r from-red-danger/80 to-red-danger text-white shadow-lg shadow-red-danger/20 hover:shadow-red-danger/30'
                  : 'bg-white/[0.04] text-white/20 cursor-not-allowed'
              }`}
            >
              {forging ? t.forge.forging : mode === 'safe' ? t.forge.safeForgeBtn : t.forge.gambleForgeBtn}
            </button>
          </div>

          {/* Progression */}
          <div className="glass-sm p-5 mt-4">
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">{t.forge.starTiers}</h3>
            <div className="space-y-2">
              {[
                { star: 1, label: t.forge.tier1, unlock: t.forge.unlockAmm },
                { star: 2, label: t.forge.tier2, unlock: t.forge.unlockR32 },
                { star: 3, label: t.forge.tier3, unlock: t.forge.unlockR16 },
                { star: 4, label: t.forge.tier4, unlock: t.forge.unlockQF },
                { star: 5, label: t.forge.tier5, unlock: t.forge.unlockSF },
                { star: 6, label: t.forge.tier6, unlock: t.forge.unlockFinal },
                { star: 7, label: t.forge.tier7, unlock: t.forge.unlockChamp },
              ].map(({ star, label }) => (
                <div key={star} className={`flex items-center justify-between py-1.5 ${star > 3 ? 'opacity-40' : ''}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${star <= 3 ? 'bg-gold' : 'bg-white/10'}`} />
                    <span className="text-xs text-white/60">{star}* {label}</span>
                  </div>
                  <span className={`text-[10px] ${star <= 3 ? 'text-green-accent' : 'text-white/20'}`}>
                    {star <= 3 ? t.forge.open : t.forge.locked}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ForgeSlot({ card, teams: teamsList }: { card?: MockCard; teams: typeof teams }) {
  const team = card ? teamsList.find(t => t.id === card.teamId) : null;

  return (
    <div className={`w-24 h-32 rounded-xl border-2 border-dashed flex items-center justify-center transition-all ${
      card ? 'border-gold/40 bg-gold/[0.03]' : 'border-white/10 bg-white/[0.02]'
    }`}>
      {card && team ? (
        <div className="text-center">
          <Flag code={card.teamCode} fallback={card.flag} className="w-10 mx-auto" />
          <p className="text-[9px] text-white/50 mt-1">{card.teamCode}</p>
          <p className="text-[10px] text-gold font-medium">{card.star}*</p>
        </div>
      ) : (
        <span className="text-[10px] text-white/20">Empty</span>
      )}
    </div>
  );
}
