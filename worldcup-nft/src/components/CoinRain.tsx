'use client';

import { motion } from 'framer-motion';

interface CoinRainProps {
  active: boolean;
  amount?: number;
}

// 渲染必须是纯函数，不能用 Math.random；用索引做种子生成稳定的伪随机数
function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function Bill({ variant }: { variant: number }) {
  const presets = [
    { skewX: -8, skewY: 5, scaleX: 1, ry: 25, rx: -10 },
    { skewX: 12, skewY: -3, scaleX: 0.85, ry: -35, rx: 15 },
    { skewX: -5, skewY: 8, scaleX: 0.9, ry: 40, rx: -20 },
    { skewX: 15, skewY: -6, scaleX: 0.75, ry: -50, rx: 10 },
    { skewX: -12, skewY: 10, scaleX: 0.8, ry: 30, rx: 25 },
    { skewX: 6, skewY: -10, scaleX: 0.95, ry: -20, rx: -15 },
  ];
  const p = presets[variant % presets.length];

  return (
    <div style={{ perspective: '500px' }}>
      <div style={{ transform: `rotateY(${p.ry}deg) rotateX(${p.rx}deg)` }}>
        <div
          className="w-16 h-8 relative overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, #e8e4d4 0%, #c5cba3 15%, #a8b07a 30%, #d4dbb0 50%, #8fa06a 70%, #c5cba3 85%, #e0dccf 100%)',
            borderRadius: '1px',
            transform: `skewX(${p.skewX}deg) skewY(${p.skewY}deg) scaleX(${p.scaleX})`,
            boxShadow: '2px 3px 8px rgba(0,0,0,0.3)',
          }}
        >
          <div className="absolute inset-[1px] border border-[#6b7a45]/30 rounded-[0.5px]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-5 h-5 rounded-full border border-[#5a6b3a]/20" style={{ background: 'radial-gradient(ellipse, #b8c090 0%, #8a9a60 60%, #6b7a45 100%)' }}>
              <div className="w-full h-full rounded-full flex items-center justify-center">
                <div className="w-3 h-3.5 rounded-full bg-[#7a8a55]/40 border border-[#5a6b3a]/20" />
              </div>
            </div>
          </div>
          <span className="absolute top-[2px] left-[3px] text-[6px] font-black text-[#3a4a25]/70">100</span>
          <span className="absolute bottom-[2px] right-[3px] text-[6px] font-black text-[#3a4a25]/70 rotate-180">100</span>
          <div className="absolute inset-0" style={{
            background: `linear-gradient(${120 + p.skewX * 3}deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.12) 40%, rgba(0,0,0,0) 45%, rgba(255,255,255,0.06) 55%, rgba(0,0,0,0.08) 70%, rgba(0,0,0,0) 100%)`,
          }} />
        </div>
      </div>
    </div>
  );
}

export function CoinRain({ active, amount = 30 }: CoinRainProps) {
  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {Array.from({ length: amount }).map((_, i) => {
        const startX = 5 + pseudoRandom(i + 1) * 90;
        const scale = 0.6 + pseudoRandom(i + 101) * 0.6;
        const duration = 4.5 + pseudoRandom(i + 201) * 2.5;
        const swayDir = pseudoRandom(i + 301) > 0.5 ? 1 : -1;
        const swayPx = 40 + pseudoRandom(i + 401) * 60;

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${startX}%`, scale }}
            initial={{ top: '-10%', opacity: 0 }}
            animate={{
              top: '105%',
              opacity: [0, 1, 1, 1, 0.8],
            }}
            transition={{
              duration,
              delay: i * 0.06,
              ease: [0.4, 0, 0.7, 1],
            }}
          >
            {/* Pendulum sway */}
            <motion.div
              animate={{ x: [0, swayDir * swayPx, swayDir * -swayPx * 0.6, swayDir * swayPx * 0.3, 0] }}
              transition={{ duration: duration * 0.8, ease: 'easeInOut' }}
            >
              {/* 3D tumble - flip + twist like real paper in air */}
              <motion.div
                style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
                animate={{
                  rotateZ: [0, swayDir * 12, swayDir * -8, swayDir * 5, 0],
                  rotateY: [0, swayDir * 45, swayDir * -30, swayDir * 50, swayDir * -20, 0],
                  rotateX: [0, -15, 10, -8, 5, 0],
                  scaleX: [1, 0.85, 1, 0.9, 1],
                }}
                transition={{
                  duration: 1.6 + pseudoRandom(i + 501) * 0.6,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              >
                <Bill variant={i} />
              </motion.div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
