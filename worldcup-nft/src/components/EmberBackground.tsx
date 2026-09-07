'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
}

// 预渲染单个火星贴图，避免每帧每粒子创建 radialGradient
function createEmberSprite(): HTMLCanvasElement {
  const S = 32;
  const sprite = document.createElement('canvas');
  sprite.width = S;
  sprite.height = S;
  const ctx = sprite.getContext('2d')!;
  const r = S / 2;
  const gradient = ctx.createRadialGradient(r, r, 0, r, r, r);
  gradient.addColorStop(0, 'rgba(231, 76, 60, 1)');
  gradient.addColorStop(0.5, 'rgba(201, 168, 76, 0.5)');
  gradient.addColorStop(1, 'rgba(231, 76, 60, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, S, S);
  return sprite;
}

export function EmberBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprite = createEmberSprite();
    let animationId: number;
    const particles: Particle[] = [];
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

    const spawn = () => {
      if (particles.length < 40) {
        particles.push({
          x: Math.random() * w,
          y: h + 10,
          vx: (Math.random() - 0.5) * 0.5,
          vy: -(0.3 + Math.random() * 0.8),
          size: 1 + Math.random() * 2.5,
          opacity: 0.3 + Math.random() * 0.5,
          life: 1,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      spawn();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx + Math.sin(Date.now() * 0.001 + i) * 0.2;
        p.y += p.vy;
        p.life -= 0.003;
        p.opacity *= 0.998;

        if (p.life <= 0 || p.y < -10) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.opacity;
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
      style={{ width: '100%', height: '100%' }}
    />
  );
}
