// FIFA 三字码 -> ISO 3166-1 alpha-2（flagcdn 用）
const CODE_TO_ISO: Record<string, string> = {
  MEX: 'mx', RSA: 'za', KOR: 'kr', CZE: 'cz',
  SUI: 'ch', CAN: 'ca', BIH: 'ba', QAT: 'qa',
  BRA: 'br', MAR: 'ma', SCO: 'gb-sct', HAI: 'ht',
  USA: 'us', AUS: 'au', PAR: 'py', TUR: 'tr',
  GER: 'de', CIV: 'ci', ECU: 'ec', CUW: 'cw',
  NED: 'nl', JPN: 'jp', SWE: 'se', TUN: 'tn',
  BEL: 'be', EGY: 'eg', IRN: 'ir', NZL: 'nz',
  ESP: 'es', CPV: 'cv', URU: 'uy', KSA: 'sa', SAU: 'sa',
  FRA: 'fr', NOR: 'no', SEN: 'sn', IRQ: 'iq',
  ARG: 'ar', AUT: 'at', ALG: 'dz', JOR: 'jo',
  COL: 'co', POR: 'pt', COD: 'cd', UZB: 'uz',
  ENG: 'gb-eng', CRO: 'hr', GHA: 'gh', PAN: 'pa',
  NGA: 'ng', ITA: 'it',
};

interface FlagProps {
  code: string;
  /** 未知代码时的回退内容（如 emoji） */
  fallback?: string;
  className?: string;
}

// emoji 旗帜在 Windows 上不显示，统一用 flagcdn 的 SVG
export function Flag({ code, fallback, className = '' }: FlagProps) {
  const iso = CODE_TO_ISO[code];
  if (!iso) {
    return <span className={className}>{fallback ?? code}</span>;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/${iso}.svg`}
      alt={code}
      loading="lazy"
      draggable={false}
      className={`inline-block object-contain rounded-[2px] shadow-[0_2px_8px_rgba(0,0,0,0.4)] ring-1 ring-white/10 ${className}`}
    />
  );
}
