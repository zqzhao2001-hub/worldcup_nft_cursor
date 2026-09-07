'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flag } from '@/components/Flag';
import { useI18n } from '@/i18n';

function useClientDate() {
  const [date, setDate] = useState('');
  useEffect(() => {
    setDate(new Date().toLocaleDateString()); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);
  return date;
}

interface MatchReport {
  winner: { code: string; name: string; nameZh: string; flag: string };
  loser: { code: string; name: string; nameZh: string; flag: string };
  score: string;
  stage: string;
  bountyPool: number;
  cardsBurned: number;
  deflation: number;
  taxRate: number;
}

const MOCK_REPORT: MatchReport = {
  winner: { code: 'ARG', name: 'Argentina', nameZh: '阿根廷', flag: '🇦🇷' },
  loser: { code: 'SAU', name: 'Saudi Arabia', nameZh: '沙特阿拉伯', flag: '🇸🇦' },
  score: '2 - 0',
  stage: 'Round of 32',
  bountyPool: 84500,
  cardsBurned: 1850,
  deflation: 58,
  taxRate: 30,
};

export function MatchReportCard({ report = MOCK_REPORT }: { report?: MatchReport }) {
  const { locale } = useI18n();
  const reportDate = useClientDate();

  const winnerName = locale === 'zh' ? report.winner.nameZh : report.winner.name;
  const loserName = locale === 'zh' ? report.loser.nameZh : report.loser.name;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-sm mx-auto"
    >
      <div className="relative rounded-2xl overflow-hidden border border-gold/20 bg-gradient-to-b from-bg-card to-bg-primary">
        {/* Header gradient */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gold/[0.08] to-transparent" />

        <div className="relative p-6">
          {/* Brand */}
          <div className="text-center mb-5">
            <span className="font-display text-[10px] tracking-[0.3em] text-gold/60 uppercase">
              POLYWIN 2026
            </span>
            <p className="text-[9px] text-white/20 mt-0.5">{report.stage}</p>
          </div>

          {/* Score */}
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="text-center">
              <Flag code={report.winner.code} fallback={report.winner.flag} className="w-12 mx-auto" />
              <p className="text-xs font-bold text-white mt-1">{report.winner.code}</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-gold">{report.score}</p>
              <p className="text-[9px] text-white/30 uppercase">FT</p>
            </div>
            <div className="text-center opacity-40">
              <Flag code={report.loser.code} fallback={report.loser.flag} className="w-12 mx-auto" />
              <p className="text-xs font-bold text-white mt-1">{report.loser.code}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-5" />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="text-center">
              <p className="font-display text-lg font-bold text-gold">
                ${(report.bountyPool / 1000).toFixed(1)}K
              </p>
              <p className="text-[9px] text-white/30">{locale === 'zh' ? '战利品池' : 'Bounty Pool'}</p>
            </div>
            <div className="text-center">
              <p className="font-display text-lg font-bold text-red-danger">
                {report.cardsBurned}
              </p>
              <p className="text-[9px] text-white/30">{locale === 'zh' ? '已焚烧' : 'Burned'}</p>
            </div>
            <div className="text-center">
              <p className="font-display text-lg font-bold text-white">
                -{report.deflation}%
              </p>
              <p className="text-[9px] text-white/30">{locale === 'zh' ? '通缩率' : 'Deflation'}</p>
            </div>
          </div>

          {/* Narrative */}
          <div className="rounded-lg bg-white/[0.02] border border-white/[0.04] p-3 mb-4">
            <p className="text-[11px] text-white/50 leading-relaxed text-center">
              {locale === 'zh'
                ? `${winnerName}击败${loserName}。${report.taxRate}%屠宰税触发，${report.cardsBurned}张赢家卡被投机者献祭。${winnerName}卡片存量暴跌${report.deflation}%，剩余卡价格飙升。`
                : `${winnerName} defeats ${loserName}. ${report.taxRate}% slaughter tax triggered. ${report.cardsBurned} winner cards sacrificed by speculators. ${winnerName} supply crashed ${report.deflation}%, remaining cards mooning.`}
            </p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-white/20">polywin.online</span>
            <span className="text-[9px] text-white/20">{reportDate}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
