'use client';

import { motion, AnimatePresence } from 'framer-motion';

// 渲染需保持纯函数，用索引种子代替 Math.random
function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const COLORS = ['#e74c3c', '#e67e22', '#f1c40f', '#c9a84c'];

// 从容器中心向外爆发的火星（容器需 relative）
export function FireBurst({ active, count = 16 }: { active: boolean; count?: number }) {
  return (
    <AnimatePresence>
      {active && (
        <div className="absolute inset-0 pointer-events-none z-10">
          {Array.from({ length: count }).map((_, i) => {
            const angle = (i / count) * Math.PI * 2 + pseudoRandom(i + 1) * 0.6;
            const dist = 40 + pseudoRandom(i + 11) * 70;
            const size = 3 + pseudoRandom(i + 21) * 5;
            const duration = 0.6 + pseudoRandom(i + 31) * 0.5;
            return (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/2 rounded-full"
                style={{
                  width: size,
                  height: size,
                  background: COLORS[i % COLORS.length],
                  boxShadow: '0 0 8px rgba(231,76,60,0.8)',
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(angle) * dist,
                  y: Math.sin(angle) * dist - 20,
                  opacity: 0,
                  scale: 0.2,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration, ease: 'easeOut' }}
              />
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
}
