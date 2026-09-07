'use client';

import { motion } from 'framer-motion';
import { useI18n } from '@/i18n';

const PHASES = [
  { key: 'phase1', star: '1', tax: '10%', teams: 48, color: 'from-white/20 to-white/5' },
  { key: 'phase2', star: '2', tax: '30%', teams: 32, color: 'from-green-accent/30 to-green-accent/5' },
  { key: 'phase3', star: '3', tax: '30%', teams: 16, color: 'from-blue-accent/30 to-blue-accent/5' },
  { key: 'phase4', star: '4', tax: '50%', teams: 8, color: 'from-purple-epic/30 to-purple-epic/5' },
  { key: 'phase5', star: '5', tax: '50%', teams: 4, color: 'from-red-danger/30 to-red-danger/5' },
  { key: 'phase6', star: '7', tax: '100%', teams: 2, color: 'from-gold/40 to-gold/5' },
] as const;

const PHASE_DATES = [
  { start: '2026-06-11', end: '2026-06-27' },
  { start: '2026-06-28', end: '2026-07-03' },
  { start: '2026-07-04', end: '2026-07-08' },
  { start: '2026-07-09', end: '2026-07-12' },
  { start: '2026-07-14', end: '2026-07-16' },
  { start: '2026-07-19', end: '2026-07-19' },
];

function getCurrentPhaseIndex(): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let i = PHASE_DATES.length - 1; i >= 0; i--) {
    if (today >= new Date(PHASE_DATES[i].start)) return i;
  }
  return 0;
}

export function Timeline() {
  const { t } = useI18n();
  const currentPhaseIndex = getCurrentPhaseIndex();

  return (
    <div className="glass-sm p-6 rounded-2xl" data-guide="timeline">
      <h3 className="font-display text-base font-semibold text-white mb-6">{t.home.timeline}</h3>

      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-white/[0.06]" />
        <div
          className="absolute left-[19px] top-0 w-[2px] bg-gradient-to-b from-gold to-gold/30 transition-all"
          style={{ height: `${((currentPhaseIndex + 0.5) / PHASES.length) * 100}%` }}
        />

        <div className="space-y-5">
          {PHASES.map((phase, i) => {
            const isCurrent = i === currentPhaseIndex;
            const isPast = i < currentPhaseIndex;
            const isFuture = i > currentPhaseIndex;
            const label = t.home[phase.key as keyof typeof t.home] as string;
            const date = t.home[`${phase.key}Date` as keyof typeof t.home] as string;
            const desc = t.home[`${phase.key}Desc` as keyof typeof t.home] as string;

            return (
              <motion.div
                key={phase.key}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`relative pl-12 ${isFuture ? 'opacity-40' : ''}`}
              >
                {/* Node */}
                <div className={`absolute left-2.5 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  isCurrent
                    ? 'border-gold bg-gold/20 shadow-lg shadow-gold/20'
                    : isPast
                    ? 'border-green-accent/60 bg-green-accent/10'
                    : 'border-white/10 bg-white/[0.03]'
                }`}>
                  {isCurrent && <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />}
                  {isPast && <div className="w-2 h-2 rounded-full bg-green-accent" />}
                </div>

                {/* Content */}
                <div className={`rounded-xl p-4 border transition-all ${
                  isCurrent
                    ? 'bg-gradient-to-r ' + phase.color + ' border-gold/30'
                    : 'border-white/[0.04] hover:border-white/[0.08]'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-display text-sm font-bold ${isCurrent ? 'text-gold' : isPast ? 'text-green-accent/80' : 'text-white/50'}`}>
                        {label}
                      </span>
                      {isCurrent && (
                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-gold/20 text-gold">
                          {t.home.current}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-white/30">{date}</span>
                  </div>
                  <p className="text-[11px] text-white/40 mb-2">{desc}</p>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] text-white/25">{phase.star} Star</span>
                    <span className="text-[10px] text-red-danger/60">{phase.tax} Tax</span>
                    <span className="text-[10px] text-white/25">{phase.teams} Teams</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
