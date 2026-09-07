export type TeamStatus = 'alive' | 'eliminated';
export type EliminatedAt = 'Group' | 'R32' | 'R16' | 'QF' | 'SF' | 'Final';
export type Group = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L';

export interface Team {
  id: number;
  apiId: number;
  name: string;
  nameZh: string;
  code: string;
  group: Group;
  status: TeamStatus;
  flag: string;
  eliminated_at?: EliminatedAt;
  currentPrice: number;
  minted: number;
  popularity: number;
  crest?: string;
  groupPos?: number;
}

// Real 2026 FIFA World Cup 48 teams from football-data.org API
// Status as of July 7, 2026: R32 complete, R16 in progress
// Eliminated in R32: JPN, GER(lost to PAR), NED(lost to MAR), CIV(lost to NOR), SWE(lost to FRA)
//                    RSA(lost to CAN), ECU(lost to MEX), COD(lost to ENG), SEN(lost to BEL)
//                    BIH(lost to USA), AUT(lost to ESP), CRO(lost to POR)
// R32 complete: SUI beat ALG, EGY beat AUS, ARG beat CPV, COL beat GHA
// R16 in progress: 16 teams remain

export const teams: Team[] = [
  // Group A: MEX(1st), RSA(2nd), KOR(3rd), CZE(4th)
  { id: 1, apiId: 769, name: 'Mexico', nameZh: '墨西哥', code: 'MEX', group: 'A', status: 'alive', flag: '🇲🇽', currentPrice: 6.80, minted: 24500, popularity: 7, groupPos: 1 },
  { id: 2, apiId: 774, name: 'South Africa', nameZh: '南非', code: 'RSA', group: 'A', status: 'eliminated', flag: '🇿🇦', eliminated_at: 'R32', currentPrice: 1.45, minted: 5200, popularity: 3, groupPos: 2 },
  { id: 3, apiId: 772, name: 'South Korea', nameZh: '韩国', code: 'KOR', group: 'A', status: 'eliminated', flag: '🇰🇷', eliminated_at: 'Group', currentPrice: 1.62, minted: 18900, popularity: 6, groupPos: 3 },
  { id: 4, apiId: 798, name: 'Czechia', nameZh: '捷克', code: 'CZE', group: 'A', status: 'eliminated', flag: '🇨🇿', eliminated_at: 'Group', currentPrice: 1.08, minted: 4100, popularity: 3, groupPos: 4 },

  // Group B: SUI(1st), CAN(2nd), BIH(3rd), QAT(4th)
  { id: 5, apiId: 788, name: 'Switzerland', nameZh: '瑞士', code: 'SUI', group: 'B', status: 'alive', flag: '🇨🇭', currentPrice: 5.20, minted: 12800, popularity: 5, groupPos: 1 },
  { id: 6, apiId: 828, name: 'Canada', nameZh: '加拿大', code: 'CAN', group: 'B', status: 'alive', flag: '🇨🇦', currentPrice: 4.85, minted: 11200, popularity: 5, groupPos: 2 },
  { id: 7, apiId: 1060, name: 'Bosnia-Herzegovina', nameZh: '波黑', code: 'BIH', group: 'B', status: 'eliminated', flag: '🇧🇦', eliminated_at: 'R32', currentPrice: 1.35, minted: 4800, popularity: 3, groupPos: 3 },
  { id: 8, apiId: 8030, name: 'Qatar', nameZh: '卡塔尔', code: 'QAT', group: 'B', status: 'eliminated', flag: '🇶🇦', eliminated_at: 'Group', currentPrice: 1.05, minted: 3200, popularity: 2, groupPos: 4 },

  // Group C: BRA(1st), MAR(2nd), SCO(3rd), HAI(4th)
  { id: 9, apiId: 764, name: 'Brazil', nameZh: '巴西', code: 'BRA', group: 'C', status: 'alive', flag: '🇧🇷', currentPrice: 14.20, minted: 44800, popularity: 10, groupPos: 1 },
  { id: 10, apiId: 815, name: 'Morocco', nameZh: '摩洛哥', code: 'MAR', group: 'C', status: 'alive', flag: '🇲🇦', currentPrice: 7.45, minted: 19600, popularity: 7, groupPos: 2 },
  { id: 11, apiId: 8873, name: 'Scotland', nameZh: '苏格兰', code: 'SCO', group: 'C', status: 'eliminated', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', eliminated_at: 'Group', currentPrice: 1.15, minted: 6800, popularity: 4, groupPos: 3 },
  { id: 12, apiId: 836, name: 'Haiti', nameZh: '海地', code: 'HAI', group: 'C', status: 'eliminated', flag: '🇭🇹', eliminated_at: 'Group', currentPrice: 1.05, minted: 2100, popularity: 1, groupPos: 4 },

  // Group D: USA(1st), AUS(2nd), PAR(3rd), TUR(4th)
  { id: 13, apiId: 771, name: 'United States', nameZh: '美国', code: 'USA', group: 'D', status: 'alive', flag: '🇺🇸', currentPrice: 9.60, minted: 38200, popularity: 9, groupPos: 1 },
  { id: 14, apiId: 779, name: 'Australia', nameZh: '澳大利亚', code: 'AUS', group: 'D', status: 'eliminated', flag: '🇦🇺', eliminated_at: 'R32', currentPrice: 1.20, minted: 7800, popularity: 4, groupPos: 2 },
  { id: 15, apiId: 761, name: 'Paraguay', nameZh: '巴拉圭', code: 'PAR', group: 'D', status: 'alive', flag: '🇵🇾', currentPrice: 4.10, minted: 6200, popularity: 4, groupPos: 3 },
  { id: 16, apiId: 803, name: 'Turkey', nameZh: '土耳其', code: 'TUR', group: 'D', status: 'eliminated', flag: '🇹🇷', eliminated_at: 'Group', currentPrice: 1.42, minted: 9800, popularity: 5, groupPos: 4 },

  // Group E: GER(1st), CIV(2nd), ECU(3rd), CUW(4th)
  { id: 17, apiId: 759, name: 'Germany', nameZh: '德国', code: 'GER', group: 'E', status: 'eliminated', flag: '🇩🇪', eliminated_at: 'R32', currentPrice: 2.80, minted: 36400, popularity: 9, groupPos: 1 },
  { id: 18, apiId: 1935, name: 'Ivory Coast', nameZh: '科特迪瓦', code: 'CIV', group: 'E', status: 'eliminated', flag: '🇨🇮', eliminated_at: 'R32', currentPrice: 1.55, minted: 6400, popularity: 4, groupPos: 2 },
  { id: 19, apiId: 791, name: 'Ecuador', nameZh: '厄瓜多尔', code: 'ECU', group: 'E', status: 'eliminated', flag: '🇪🇨', eliminated_at: 'R32', currentPrice: 1.38, minted: 5600, popularity: 3, groupPos: 3 },
  { id: 20, apiId: 9460, name: 'Curacao', nameZh: '库拉索', code: 'CUW', group: 'E', status: 'eliminated', flag: '🇨🇼', eliminated_at: 'Group', currentPrice: 1.05, minted: 1800, popularity: 1, groupPos: 4 },

  // Group F: NED(1st), JPN(2nd), SWE(3rd), TUN(4th)
  { id: 21, apiId: 8601, name: 'Netherlands', nameZh: '荷兰', code: 'NED', group: 'F', status: 'eliminated', flag: '🇳🇱', eliminated_at: 'R32', currentPrice: 2.45, minted: 28200, popularity: 8, groupPos: 1 },
  { id: 22, apiId: 766, name: 'Japan', nameZh: '日本', code: 'JPN', group: 'F', status: 'eliminated', flag: '🇯🇵', eliminated_at: 'R32', currentPrice: 2.15, minted: 26800, popularity: 8, groupPos: 2 },
  { id: 23, apiId: 792, name: 'Sweden', nameZh: '瑞典', code: 'SWE', group: 'F', status: 'eliminated', flag: '🇸🇪', eliminated_at: 'R32', currentPrice: 1.65, minted: 8200, popularity: 4, groupPos: 3 },
  { id: 24, apiId: 802, name: 'Tunisia', nameZh: '突尼斯', code: 'TUN', group: 'F', status: 'eliminated', flag: '🇹🇳', eliminated_at: 'Group', currentPrice: 1.05, minted: 2800, popularity: 2, groupPos: 4 },

  // Group G: BEL(1st), EGY(2nd), IRN(3rd), NZL(4th)
  { id: 25, apiId: 805, name: 'Belgium', nameZh: '比利时', code: 'BEL', group: 'G', status: 'alive', flag: '🇧🇪', currentPrice: 8.90, minted: 22400, popularity: 7, groupPos: 1 },
  { id: 26, apiId: 825, name: 'Egypt', nameZh: '埃及', code: 'EGY', group: 'G', status: 'alive', flag: '🇪🇬', currentPrice: 3.80, minted: 12100, popularity: 5, groupPos: 2 },
  { id: 27, apiId: 840, name: 'Iran', nameZh: '伊朗', code: 'IRN', group: 'G', status: 'eliminated', flag: '🇮🇷', eliminated_at: 'Group', currentPrice: 1.12, minted: 4500, popularity: 3, groupPos: 3 },
  { id: 28, apiId: 783, name: 'New Zealand', nameZh: '新西兰', code: 'NZL', group: 'G', status: 'eliminated', flag: '🇳🇿', eliminated_at: 'Group', currentPrice: 1.05, minted: 2400, popularity: 2, groupPos: 4 },

  // Group H: ESP(1st), CPV(2nd), URU(3rd), KSA(4th)
  { id: 29, apiId: 760, name: 'Spain', nameZh: '西班牙', code: 'ESP', group: 'H', status: 'alive', flag: '🇪🇸', currentPrice: 13.80, minted: 41200, popularity: 9, groupPos: 1 },
  { id: 30, apiId: 1930, name: 'Cape Verde', nameZh: '佛得角', code: 'CPV', group: 'H', status: 'eliminated', flag: '🇨🇻', eliminated_at: 'R32', currentPrice: 1.15, minted: 5400, popularity: 3, groupPos: 2 },
  { id: 31, apiId: 758, name: 'Uruguay', nameZh: '乌拉圭', code: 'URU', group: 'H', status: 'eliminated', flag: '🇺🇾', eliminated_at: 'Group', currentPrice: 1.52, minted: 12400, popularity: 6, groupPos: 3 },
  { id: 32, apiId: 801, name: 'Saudi Arabia', nameZh: '沙特阿拉伯', code: 'KSA', group: 'H', status: 'eliminated', flag: '🇸🇦', eliminated_at: 'Group', currentPrice: 1.08, minted: 5800, popularity: 3, groupPos: 4 },

  // Group I: FRA(1st), NOR(2nd), SEN(3rd), IRQ(4th)
  { id: 33, apiId: 773, name: 'France', nameZh: '法国', code: 'FRA', group: 'I', status: 'alive', flag: '🇫🇷', currentPrice: 16.50, minted: 46200, popularity: 10, groupPos: 1 },
  { id: 34, apiId: 8872, name: 'Norway', nameZh: '挪威', code: 'NOR', group: 'I', status: 'alive', flag: '🇳🇴', currentPrice: 4.60, minted: 9800, popularity: 5, groupPos: 2 },
  { id: 35, apiId: 804, name: 'Senegal', nameZh: '塞内加尔', code: 'SEN', group: 'I', status: 'eliminated', flag: '🇸🇳', eliminated_at: 'R32', currentPrice: 1.48, minted: 7200, popularity: 4, groupPos: 3 },
  { id: 36, apiId: 8062, name: 'Iraq', nameZh: '伊拉克', code: 'IRQ', group: 'I', status: 'eliminated', flag: '🇮🇶', eliminated_at: 'Group', currentPrice: 1.05, minted: 3600, popularity: 2, groupPos: 4 },

  // Group J: ARG(1st), AUT(2nd), ALG(3rd), JOR(4th)
  { id: 37, apiId: 762, name: 'Argentina', nameZh: '阿根廷', code: 'ARG', group: 'J', status: 'alive', flag: '🇦🇷', currentPrice: 18.20, minted: 48100, popularity: 10, groupPos: 1 },
  { id: 38, apiId: 816, name: 'Austria', nameZh: '奥地利', code: 'AUT', group: 'J', status: 'eliminated', flag: '🇦🇹', eliminated_at: 'R32', currentPrice: 1.72, minted: 7400, popularity: 4, groupPos: 2 },
  { id: 39, apiId: 778, name: 'Algeria', nameZh: '阿尔及利亚', code: 'ALG', group: 'J', status: 'eliminated', flag: '🇩🇿', eliminated_at: 'R32', currentPrice: 1.10, minted: 8200, popularity: 4, groupPos: 3 },
  { id: 40, apiId: 8049, name: 'Jordan', nameZh: '约旦', code: 'JOR', group: 'J', status: 'eliminated', flag: '🇯🇴', eliminated_at: 'Group', currentPrice: 1.05, minted: 2800, popularity: 2, groupPos: 4 },

  // Group K: COL(1st), POR(2nd), COD(3rd), UZB(4th)
  { id: 41, apiId: 818, name: 'Colombia', nameZh: '哥伦比亚', code: 'COL', group: 'K', status: 'alive', flag: '🇨🇴', currentPrice: 7.20, minted: 16800, popularity: 6, groupPos: 1 },
  { id: 42, apiId: 765, name: 'Portugal', nameZh: '葡萄牙', code: 'POR', group: 'K', status: 'alive', flag: '🇵🇹', currentPrice: 12.40, minted: 42600, popularity: 9, groupPos: 2 },
  { id: 43, apiId: 1934, name: 'Congo DR', nameZh: '刚果民主共和国', code: 'COD', group: 'K', status: 'eliminated', flag: '🇨🇩', eliminated_at: 'R32', currentPrice: 1.28, minted: 3800, popularity: 2, groupPos: 3 },
  { id: 44, apiId: 8070, name: 'Uzbekistan', nameZh: '乌兹别克斯坦', code: 'UZB', group: 'K', status: 'eliminated', flag: '🇺🇿', eliminated_at: 'Group', currentPrice: 1.05, minted: 2200, popularity: 1, groupPos: 4 },

  // Group L: ENG(1st), CRO(2nd), GHA(3rd), PAN(4th)
  { id: 45, apiId: 770, name: 'England', nameZh: '英格兰', code: 'ENG', group: 'L', status: 'alive', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', currentPrice: 11.80, minted: 40200, popularity: 9, groupPos: 1 },
  { id: 46, apiId: 799, name: 'Croatia', nameZh: '克罗地亚', code: 'CRO', group: 'L', status: 'eliminated', flag: '🇭🇷', eliminated_at: 'R32', currentPrice: 2.10, minted: 14600, popularity: 6, groupPos: 2 },
  { id: 47, apiId: 763, name: 'Ghana', nameZh: '加纳', code: 'GHA', group: 'L', status: 'eliminated', flag: '🇬🇭', eliminated_at: 'R32', currentPrice: 1.05, minted: 5600, popularity: 3, groupPos: 3 },
  { id: 48, apiId: 1836, name: 'Panama', nameZh: '巴拿马', code: 'PAN', group: 'L', status: 'eliminated', flag: '🇵🇦', eliminated_at: 'Group', currentPrice: 1.05, minted: 1600, popularity: 1, groupPos: 4 },
];

export const aliveTeams = teams.filter(t => t.status === 'alive');
export const eliminatedTeams = teams.filter(t => t.status === 'eliminated');

// Real match data from football-data.org API (as of July 3, 2026)
export interface Match {
  id: string;
  apiId?: number;
  round: 'GROUP' | 'R32' | 'R16' | 'QF' | 'SF' | '3RD' | 'FINAL';
  homeTeam: string;
  awayTeam: string;
  date: string;
  time: string;
  status: 'completed' | 'live' | 'upcoming';
  score?: string;
  circuitBreakerTriggered?: boolean;
}

// R32 and R16 matches from real API data
export const matches: Match[] = [
  // R32 - Completed
  { id: 'r32-1', round: 'R32', homeTeam: 'RSA', awayTeam: 'CAN', date: '2026-06-28', time: '21:00', status: 'completed', score: '0-1' },
  { id: 'r32-2', round: 'R32', homeTeam: 'BRA', awayTeam: 'JPN', date: '2026-06-29', time: '21:00', status: 'completed', score: '2-1' },
  { id: 'r32-3', round: 'R32', homeTeam: 'GER', awayTeam: 'PAR', date: '2026-06-29', time: '18:00', status: 'completed', score: '4-5' },
  { id: 'r32-4', round: 'R32', homeTeam: 'NED', awayTeam: 'MAR', date: '2026-06-30', time: '21:00', status: 'completed', score: '3-4' },
  { id: 'r32-5', round: 'R32', homeTeam: 'CIV', awayTeam: 'NOR', date: '2026-06-30', time: '18:00', status: 'completed', score: '1-2' },
  { id: 'r32-6', round: 'R32', homeTeam: 'FRA', awayTeam: 'SWE', date: '2026-06-30', time: '22:00', status: 'completed', score: '3-0' },
  { id: 'r32-7', round: 'R32', homeTeam: 'MEX', awayTeam: 'ECU', date: '2026-07-01', time: '18:00', status: 'completed', score: '2-0' },
  { id: 'r32-8', round: 'R32', homeTeam: 'ENG', awayTeam: 'COD', date: '2026-07-01', time: '21:00', status: 'completed', score: '2-1' },
  { id: 'r32-9', round: 'R32', homeTeam: 'BEL', awayTeam: 'SEN', date: '2026-07-01', time: '22:00', status: 'completed', score: '3-2' },
  { id: 'r32-10', round: 'R32', homeTeam: 'USA', awayTeam: 'BIH', date: '2026-07-02', time: '18:00', status: 'completed', score: '2-0' },
  { id: 'r32-11', round: 'R32', homeTeam: 'ESP', awayTeam: 'AUT', date: '2026-07-02', time: '21:00', status: 'completed', score: '3-0' },
  { id: 'r32-12', round: 'R32', homeTeam: 'POR', awayTeam: 'CRO', date: '2026-07-02', time: '22:00', status: 'completed', score: '2-1' },
  // R32 - Completed (all finished by Jul 4)
  { id: 'r32-13', round: 'R32', homeTeam: 'SUI', awayTeam: 'ALG', date: '2026-07-03', time: '11:00', status: 'completed', score: '1-0' },
  { id: 'r32-14', round: 'R32', homeTeam: 'AUS', awayTeam: 'EGY', date: '2026-07-03', time: '18:00', status: 'completed', score: '0-2' },
  { id: 'r32-15', round: 'R32', homeTeam: 'ARG', awayTeam: 'CPV', date: '2026-07-03', time: '22:00', status: 'completed', score: '3-0' },
  { id: 'r32-16', round: 'R32', homeTeam: 'COL', awayTeam: 'GHA', date: '2026-07-04', time: '01:30', status: 'completed', score: '2-1' },
  // R16 - Upcoming
  { id: 'r16-1', round: 'R16', homeTeam: 'CAN', awayTeam: 'MAR', date: '2026-07-04', time: '17:00', status: 'upcoming' },
  { id: 'r16-2', round: 'R16', homeTeam: 'PAR', awayTeam: 'FRA', date: '2026-07-04', time: '21:00', status: 'upcoming' },
  { id: 'r16-3', round: 'R16', homeTeam: 'BRA', awayTeam: 'NOR', date: '2026-07-05', time: '20:00', status: 'upcoming' },
  { id: 'r16-4', round: 'R16', homeTeam: 'MEX', awayTeam: 'ENG', date: '2026-07-06', time: '00:00', status: 'upcoming' },
  { id: 'r16-5', round: 'R16', homeTeam: 'USA', awayTeam: 'BEL', date: '2026-07-07', time: '00:00', status: 'upcoming' },
];

// Platform simulation metrics - dynamic based on current date
const PLATFORM_LAUNCH = new Date('2026-06-28');
const ROUND_SCHEDULE = [
  { start: '2026-06-28', end: '2026-07-03', round: 'Round of 32', tax: 0.30 },
  { start: '2026-07-04', end: '2026-07-08', round: 'Round of 16', tax: 0.30 },
  { start: '2026-07-09', end: '2026-07-12', round: 'Quarter-finals', tax: 0.50 },
  { start: '2026-07-14', end: '2026-07-16', round: 'Semi-finals', tax: 0.50 },
  { start: '2026-07-19', end: '2026-07-19', round: 'Final', tax: 1.00 },
];

function getCurrentRoundInfo() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let i = ROUND_SCHEDULE.length - 1; i >= 0; i--) {
    if (today >= new Date(ROUND_SCHEDULE[i].start)) return ROUND_SCHEDULE[i];
  }
  return ROUND_SCHEDULE[0];
}

function getDaysLive() {
  const now = new Date();
  const diff = now.getTime() - PLATFORM_LAUNCH.getTime();
  return Math.max(1, Math.floor(diff / 86400000));
}

const roundInfo = getCurrentRoundInfo();

export const platformMetrics = {
  totalMinted: 582_400,
  totalMaxSupply: 2_400_000,
  liquidityPool: 2_147_800,
  championPool: 156_320,
  totalTradingVolume: 8_240_000,
  totalExitTaxCollected: 62_400,
  totalTradingFees: 82_400,
  activePlayers: 6_842,
  stakedCards: 98_200,
  wccCirculating: 1_960_000,
  currentRound: roundInfo.round,
  nextRound: '',
  panicExitTax: roundInfo.tax,
  circuitBreakerThreshold: roundInfo.tax,
  whitelistSoldOut: true,
  platformLaunchDate: '2026-06-28',
  daysLive: getDaysLive(),
};

// Generate mock price history based on team status and popularity
export function getMockPriceHistory(teamId: number): { time: string; price: number }[] {
  const team = teams.find(t => t.id === teamId);
  if (!team) return [];
  const basePrice = 1.05;
  const currentPrice = team.currentPrice;
  const days = platformMetrics.daysLive;
  const points: { time: string; price: number }[] = [];

  for (let i = 0; i < days; i++) {
    const progress = i / (days - 1 || 1);
    const noise = (Math.sin(teamId * 7 + i * 3) * 0.12 + 1);
    let price: number;

    if (team.status === 'eliminated') {
      const peakDay = Math.min(Math.floor(days * 0.5), 3);
      if (i <= peakDay) {
        const peakPrice = currentPrice * 2.2;
        price = basePrice + (peakPrice - basePrice) * (i / peakDay) * noise;
      } else {
        const decay = (i - peakDay) / (days - peakDay);
        price = currentPrice * 2.2 * (1 - decay * 0.5) * noise;
      }
    } else {
      price = basePrice + (currentPrice - basePrice) * progress * noise;
    }

    const date = new Date('2026-06-28');
    date.setDate(date.getDate() + i);
    points.push({
      time: date.toISOString().split('T')[0],
      price: Math.max(basePrice, parseFloat(price.toFixed(2))),
    });
  }
  return points;
}
