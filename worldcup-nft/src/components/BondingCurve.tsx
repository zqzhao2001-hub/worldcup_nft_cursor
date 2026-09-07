'use client';

import { useI18n } from '@/i18n';

interface BondingCurveProps {
  currentSupply: number;
  maxSupply?: number;
}

export function BondingCurve({ currentSupply, maxSupply = 50000 }: BondingCurveProps) {
  const { t } = useI18n();
  const points = 60;
  const width = 300;
  const height = 120;
  const padding = { top: 10, bottom: 20, left: 30, right: 10 };

  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  // S-curve: price = basePrice * (supply / maxSupply)^2
  const priceAt = (supply: number) => 0.01 + 200 * Math.pow(supply / maxSupply, 2);

  const maxPrice = priceAt(maxSupply);
  const currentPrice = priceAt(currentSupply);
  const currentX = padding.left + (currentSupply / maxSupply) * chartW;
  const currentY = padding.top + chartH - (currentPrice / maxPrice) * chartH;

  const pathData = Array.from({ length: points + 1 }, (_, i) => {
    const supply = (i / points) * maxSupply;
    const price = priceAt(supply);
    const x = padding.left + (i / points) * chartW;
    const y = padding.top + chartH - (price / maxPrice) * chartH;
    return `${i === 0 ? 'M' : 'L'}${x},${y}`;
  }).join(' ');

  const fillPath = pathData + ` L${padding.left + chartW},${padding.top + chartH} L${padding.left},${padding.top + chartH} Z`;

  return (
    <div className="glass-sm p-4 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider">{t.pool.bondingCurve}</h4>
        <span className="text-[10px] text-white/30">{t.pool.curveFormula}: P = 0.01 + 200(S/50000)^2</span>
      </div>

      <svg width="100%" viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((frac) => (
          <line
            key={frac}
            x1={padding.left}
            y1={padding.top + chartH * (1 - frac)}
            x2={padding.left + chartW}
            y2={padding.top + chartH * (1 - frac)}
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="0.5"
          />
        ))}

        {/* Fill */}
        <path d={fillPath} fill="url(#curveGrad)" opacity="0.3" />

        {/* Curve */}
        <path d={pathData} fill="none" stroke="url(#curveStroke)" strokeWidth="2" strokeLinecap="round" />

        {/* Current position marker */}
        <line
          x1={currentX}
          y1={currentY}
          x2={currentX}
          y2={padding.top + chartH}
          stroke="rgba(201,168,76,0.3)"
          strokeWidth="1"
          strokeDasharray="3,3"
        />
        <circle cx={currentX} cy={currentY} r="4" fill="#c9a84c" stroke="#0c0e12" strokeWidth="2" />

        {/* Labels */}
        <text x={padding.left} y={height - 2} fill="rgba(255,255,255,0.2)" fontSize="8">{t.pool.curveX}</text>
        <text x={width - padding.right} y={height - 2} fill="rgba(255,255,255,0.2)" fontSize="8" textAnchor="end">
          {(maxSupply / 1000).toFixed(0)}K
        </text>
        <text x={padding.left - 2} y={padding.top + 4} fill="rgba(255,255,255,0.2)" fontSize="8" textAnchor="end">
          ${maxPrice.toFixed(0)}
        </text>

        {/* Current price label */}
        <text x={currentX + 6} y={currentY - 6} fill="#c9a84c" fontSize="8" fontWeight="bold">
          ${currentPrice.toFixed(2)}
        </text>

        <defs>
          <linearGradient id="curveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="curveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2ecc71" />
            <stop offset="50%" stopColor="#c9a84c" />
            <stop offset="100%" stopColor="#e74c3c" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-accent" />
          <span className="text-[9px] text-white/30">{t.pool.curveBuyPush}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[9px] text-gold">{t.pool.curveCurrentPos}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-red-danger" />
          <span className="text-[9px] text-white/30">{t.pool.curveSellDrop}</span>
        </div>
      </div>
    </div>
  );
}
