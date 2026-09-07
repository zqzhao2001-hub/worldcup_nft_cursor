'use client';

import { useRef, useState, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import { Team } from '@/data/teams';
import { Flag } from '@/components/Flag';
import { useI18n, fmt } from '@/i18n';

interface Card3DProps {
  team: Team;
  star?: number;
  onClick?: () => void;
  selected?: boolean;
  showPrice?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Card3D({ team, star = 1, onClick, selected, showPrice, size = 'md' }: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const { t } = useI18n();

  // 归一化鼠标位置（0~1），动画全部走 motionValue，不触发 React 重渲染
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 400, damping: 30 });
  const sy = useSpring(py, { stiffness: 400, damping: 30 });

  const rotateX = useTransform(sy, [0, 1], [-10, 10]);
  const rotateY = useTransform(sx, [0, 1], [10, -10]);

  // 视差层位移
  const bgX = useTransform(rotateY, (v) => v * -0.5);
  const bgY = useTransform(rotateX, (v) => v * 0.5);
  const midX = useTransform(rotateY, (v) => v * -1);
  const midY = useTransform(rotateX, (v) => v * 1);
  const fgX = useTransform(rotateY, (v) => v * -1.5);
  const fgY = useTransform(rotateX, (v) => v * 1.5);

  // 光泽
  const glareX = useTransform(sx, (v) => v * 100);
  const glareY = useTransform(sy, (v) => v * 100);
  const glareOpacity = 0.15 + star * 0.03;
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,${glareOpacity}) 0%, transparent 60%)`;

  // 高星箔纹
  const foilAngle = useTransform(rotateY, (v) => v * 5 + 125);
  const foilBg = useMotionTemplate`linear-gradient(${foilAngle}deg, transparent 20%, rgba(201,168,76,0.12) 40%, rgba(255,255,255,0.08) 50%, rgba(201,168,76,0.12) 60%, transparent 80%)`;

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }, [px, py]);

  const handleMouseLeave = useCallback(() => {
    px.set(0.5);
    py.set(0.5);
    setIsHovering(false);
  }, [px, py]);

  const sizeClasses = {
    sm: 'w-[140px] h-[190px]',
    md: 'w-[180px] h-[250px]',
    lg: 'w-[240px] h-[340px]',
  };

  const flagSize = { sm: 'w-14 h-10', md: 'w-20 h-14', lg: 'w-28 h-20' };

  const tierClass = `star-tier-${Math.min(star, 7)}`;
  const isEliminated = team.status === 'eliminated';

  return (
    <div className="card-3d" onClick={onClick}>
      <motion.div
        ref={cardRef}
        className={`card-3d-inner relative cursor-pointer ${sizeClasses[size]} rounded-xl border-2 overflow-hidden ${tierClass} ${selected ? 'ring-2 ring-gold ring-offset-2 ring-offset-bg-primary' : ''}`}
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.97 }}
      >
        {/* Background Layer (deepest) */}
        <motion.div
          className="absolute inset-0"
          style={{
            x: bgX,
            y: bgY,
            background: isEliminated
              ? 'linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)'
              : `linear-gradient(180deg, ${getTeamGradient(team.code)} 0%, var(--bg-card) 100%)`,
            opacity: 0.4,
          }}
        />

        {/* Mid Layer - Flag */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ x: midX, y: midY, scale: 1.05 }}
        >
          <Flag
            code={team.code}
            fallback={team.flag}
            className={`${flagSize[size]} select-none ${isEliminated ? 'grayscale opacity-40' : ''}`}
          />
        </motion.div>

        {/* Foreground - Info overlay */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-between p-3"
          style={{ x: fgX, y: fgY }}
        >
          {/* Top: Star + Status */}
          <div className="flex justify-between items-start">
            <div className="flex gap-[2px]">
              {Array.from({ length: star }).map((_, i) => (
                <StarIcon key={i} tier={star} />
              ))}
            </div>
            {isEliminated && (
              <span className="text-[9px] font-medium text-red-danger bg-red-danger/10 px-1.5 py-0.5 rounded backdrop-blur-sm">
                {team.eliminated_at}
              </span>
            )}
          </div>

          {/* Bottom: Name + Price */}
          <div>
            <p className="font-display text-sm font-semibold text-white/90 uppercase tracking-wide">
              {team.nameZh}
            </p>
            <p className="text-[10px] text-white/50 font-body">
              {team.code} | {fmt(t.card.group, { g: team.group })}
            </p>
            {showPrice && (
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className={`font-display text-base font-bold ${isEliminated ? 'text-white/40' : 'text-gold'}`}>
                  ${team.currentPrice.toFixed(2)}
                </span>
                <span className="text-[9px] text-white/30">
                  {team.minted.toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Holo Glare Layer */}
        <motion.div
          className="absolute inset-0 pointer-events-none transition-opacity duration-200 rounded-xl"
          style={{ background: glareBg, opacity: isHovering ? 1 : 0 }}
        />

        {/* Foil shimmer for higher stars */}
        {star >= 4 && (
          <motion.div
            className="absolute inset-0 pointer-events-none mix-blend-overlay"
            style={{
              background: foilBg,
              opacity: isHovering ? 1 : 0,
              transition: 'opacity 0.3s',
            }}
          />
        )}

        {/* Star 6+ breathing glow border */}
        {star >= 6 && (
          <div className="absolute inset-0 rounded-xl pointer-events-none border border-purple-epic/30" />
        )}

        {/* Energy pulse border for star 4+ */}
        {star >= 4 && <div className="energy-border" />}

        {/* Star 4 gold particles */}
        {star >= 4 && isHovering && (
          <div className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-gold rounded-full gold-particle"
                style={{
                  left: `${20 + i * 15}%`,
                  animationDelay: `${i * 0.3}s`,
                  bottom: '0px',
                }}
              />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

function StarIcon({ tier }: { tier: number }) {
  const colors: Record<number, string> = {
    1: '#888',
    2: '#cd7f32',
    3: '#c0c0dc',
    4: '#c9a84c',
    5: '#b8d4ff',
    6: '#9b59b6',
    7: '#ffd700',
  };
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill={colors[tier] || '#888'}>
      <path d="M6 0l1.8 3.6L12 4.2 9 7.2l.7 4.2L6 9.6 2.3 11.4 3 7.2 0 4.2l4.2-.6z" />
    </svg>
  );
}

function getTeamGradient(code: string): string {
  const gradients: Record<string, string> = {
    ARG: '#75aadb', BRA: '#009c3b', FRA: '#002395', ESP: '#c60b1e',
    ENG: '#cf081f', GER: '#000000', POR: '#006600', ITA: '#0066cc',
    NED: '#ff6600', USA: '#3c3b6e', MEX: '#006341', BEL: '#ed2939',
    MAR: '#c1272d', COL: '#fcd116', JPN: '#bc002d', KOR: '#cd2e3a',
  };
  return gradients[code] || '#2a2f38';
}
