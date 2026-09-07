'use client';

import { useEffect, useRef } from 'react';

interface Dust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  base: number;
  phase: number;
  speed: number;
}

function createDustSprite(): HTMLCanvasElement {
  const S = 24;
  const sprite = document.createElement('canvas');
  sprite.width = S;
  sprite.height = S;
  const ctx = sprite.getContext('2d')!;
  const r = S / 2;
  const g = ctx.createRadialGradient(r, r, 0, r, r, r);
  g.addColorStop(0, 'rgba(232, 212, 139, 1)');
  g.addColorStop(0.4, 'rgba(201, 168, 76, 0.6)');
  g.addColorStop(1, 'rgba(201, 168, 76, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return sprite;
}

// 金色尘埃：缓慢上浮 + 闪烁，铺在容器内（容器需 relative）
export function GoldDust({ count = 30 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprite = createDustSprite();
    let animationId: number;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const dust: Dust[] = Array.from({ length: count }, () => ({
      x: Math.random() * (w || 1),
      y: Math.random() * (h || 1),
      vx: (Math.random() - 0.5) * 0.15,
      vy: -(0.05 + Math.random() * 0.2),
      size: 1 + Math.random() * 2,
      base: 0.2 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 1.5,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      const now = Date.now() * 0.001;
      for (const p of dust) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -5) {
          p.y = h + 5;
          p.x = Math.random() * w;
        }
        if (p.x < -5) p.x = w + 5;
        if (p.x > w + 5) p.x = -5;

        const twinkle = 0.5 + 0.5 * Math.sin(now * p.speed + p.phase);
        ctx.globalAlpha = p.base * twinkle;
        const d = p.size * 2;
        ctx.drawImage(sprite, p.x - p.size, p.y - p.size, d, d);
      }
      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ width: '100%', height: '100%' }}
      aria-hidden
    />
  );
}
