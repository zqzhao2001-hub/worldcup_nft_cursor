'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/i18n';

const STORAGE_KEY = 'polywin_onboarding_done';

interface StepDef {
  selector: string;
  title: string;
  desc: string;
  position: 'bottom' | 'top' | 'left' | 'right';
}

export function useOnboarding() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setTimeout(() => setShow(true), 800);
    }
  }, []);

  const open = useCallback(() => setShow(true), []);
  const close = useCallback(() => {
    setShow(false);
    localStorage.setItem(STORAGE_KEY, '1');
  }, []);

  return { show, open, close };
}

export function Onboarding({ show, onClose }: { show: boolean; onClose: () => void }) {
  const { locale } = useI18n();
  const router = useRouter();
  const isZh = locale === 'zh';
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);

  const steps: StepDef[] = useMemo(() => isZh ? [
    { selector: '[data-guide="quests"]', title: '1. 完成任务', desc: '关注官方社交媒体，完成任务获取白名单资格', position: 'bottom' },
    { selector: '[data-guide="mint"]', title: '2. 铸造卡牌', desc: '白名单预售$1.00限购3张，公售价格随曲线上涨', position: 'bottom' },
    { selector: '[data-guide="sacrifice"]', title: '3. 献祭分润', desc: '焚烧赢家卡牌，瓜分败者战利品池', position: 'bottom' },
    { selector: '[data-guide="pool"]', title: '4. 奖池博弈', desc: '观察逃生税与熔断机制，择时进出', position: 'bottom' },
    { selector: '[data-guide="timeline"]', title: '5. 赛程推进', desc: '随比赛推进，淘汰队伍归零，存活队伍增值', position: 'top' },
    { selector: '[data-guide="rules"]', title: '6. 了解规则', desc: '在正式开始前，先看看完整的玩家规则吧', position: 'bottom' },
  ] : [
    { selector: '[data-guide="quests"]', title: '1. Complete Quests', desc: 'Follow social media to earn whitelist access', position: 'bottom' },
    { selector: '[data-guide="mint"]', title: '2. Mint Cards', desc: 'Presale $1.00 (max 3), public sale via bonding curve', position: 'bottom' },
    { selector: '[data-guide="sacrifice"]', title: '3. Sacrifice & Earn', desc: 'Burn winner cards to claim loser bounty pools', position: 'bottom' },
    { selector: '[data-guide="pool"]', title: '4. Pool & Trade', desc: 'Watch exit tax & circuit breakers, time your moves', position: 'bottom' },
    { selector: '[data-guide="timeline"]', title: '5. Tournament Progress', desc: 'Eliminated teams go to zero, survivors appreciate', position: 'top' },
    { selector: '[data-guide="rules"]', title: '6. Read the Rules', desc: 'Before you start, check out the full player rules', position: 'bottom' },
  ], [isZh]);

  const total = steps.length;
  const isLast = step === total - 1;

  const updateRect = useCallback(() => {
    const el = document.querySelector(steps[step]?.selector);
    if (el) {
      setRect(el.getBoundingClientRect());
    } else {
      setRect(null);
    }
  }, [step, steps]);

  useEffect(() => {
    if (!show) return;
    // Initial position sync from DOM — intentional setState in effect
    requestAnimationFrame(() => updateRect());
    const onScroll = () => requestAnimationFrame(() => updateRect());
    const onResize = () => requestAnimationFrame(() => updateRect());
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [show, updateRect]);

  useEffect(() => {
    if (!show) {
      setStep(0); // eslint-disable-line react-hooks/set-state-in-effect
    }
  }, [show]);

  if (!show) return null;

  const pad = 6;
  const spotlightStyle = rect ? {
    top: rect.top - pad,
    left: rect.left - pad,
    width: rect.width + pad * 2,
    height: rect.height + pad * 2,
  } : undefined;

  const getTooltipStyle = (): React.CSSProperties => {
    if (!rect) return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
    const pos = steps[step].position;
    const gap = 12;
    switch (pos) {
      case 'bottom':
        return { top: rect.bottom + gap, left: rect.left + rect.width / 2, transform: 'translateX(-50%)' };
      case 'top':
        return { bottom: window.innerHeight - rect.top + gap, left: rect.left + rect.width / 2, transform: 'translateX(-50%)' };
      case 'left':
        return { top: rect.top + rect.height / 2, right: window.innerWidth - rect.left + gap, transform: 'translateY(-50%)' };
      case 'right':
        return { top: rect.top + rect.height / 2, left: rect.right + gap, transform: 'translateY(-50%)' };
    }
  };

  return (
    <div className="fixed inset-0 z-[200]">
      {/* Dark overlay with spotlight cutout via SVG */}
      <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
        <defs>
          <mask id="spotlight-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {spotlightStyle && (
              <rect
                x={spotlightStyle.left}
                y={spotlightStyle.top}
                width={spotlightStyle.width}
                height={spotlightStyle.height}
                rx="8"
                fill="black"
              />
            )}
          </mask>
        </defs>
        <rect
          x="0" y="0" width="100%" height="100%"
          fill="rgba(0,0,0,0.7)"
          mask="url(#spotlight-mask)"
        />
      </svg>

      {/* Spotlight border ring */}
      {spotlightStyle && (
        <div
          className="absolute rounded-lg border-2 border-gold/60 pointer-events-none transition-all duration-300"
          style={spotlightStyle}
        />
      )}

      {/* Click blocker (allows clicking skip/next but blocks page interaction) */}
      <div className="absolute inset-0" onClick={(e) => e.stopPropagation()} />

      {/* Tooltip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="absolute w-72 rounded-xl border border-white/[0.1] bg-bg-deep/95 backdrop-blur-xl shadow-2xl p-5"
          style={getTooltipStyle()}
        >
          {/* Progress dots */}
          <div className="flex items-center gap-1.5 mb-3">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all ${
                  i === step ? 'w-4 bg-gold' : i < step ? 'w-2 bg-gold/40' : 'w-2 bg-white/10'
                }`}
              />
            ))}
          </div>

          <h4 className="text-sm font-bold text-white mb-1">{steps[step].title}</h4>
          <p className="text-xs text-white/50 leading-relaxed mb-4">{steps[step].desc}</p>

          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="text-[11px] text-white/30 hover:text-white/50 transition-colors"
            >
              {isZh ? '跳过引导' : 'Skip'}
            </button>
            <div className="flex gap-2">
              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="text-[11px] px-3 py-1.5 rounded-lg border border-white/[0.08] text-white/50 hover:text-white/80 transition-colors"
                >
                  {isZh ? '上一步' : 'Back'}
                </button>
              )}
              <button
                onClick={() => {
                  if (isLast) {
                    onClose();
                    router.push('/rules');
                  } else {
                    setStep(step + 1);
                  }
                }}
                className="text-[11px] px-4 py-1.5 rounded-lg bg-gold/10 border border-gold/30 text-gold font-medium hover:bg-gold/20 transition-colors"
              >
                {isLast ? (isZh ? '查看规则' : 'View Rules') : (isZh ? '下一步' : 'Next')}
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
