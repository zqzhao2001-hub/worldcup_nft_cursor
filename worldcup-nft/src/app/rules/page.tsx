'use client';

import { useI18n } from '@/i18n';

export default function RulesPage() {
  const { locale } = useI18n();
  const isZh = locale === 'zh';

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-4xl mx-auto">
      {/* PLACEHOLDER_CONTENT */}
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        {isZh ? 'Polywin：玩家规则说明' : 'Polywin: Player Rules'}
      </h1>
      <p className="text-sm text-white/50 mb-12">
        {isZh
          ? '欢迎参与 Polywin。这是一款基于 2026 世界杯真实赛程的 Web3 预测与卡牌合成游戏。在这里，你可以通过购买、升级和质押球队卡牌来获取收益。请在参与前仔细阅读以下核心规则：'
          : 'Welcome to Polywin. A Web3 prediction and card forging game based on the real 2026 World Cup schedule. Buy, upgrade and stake team cards to earn rewards. Please read the following core rules before participating:'}
      </p>

      {/* Section 1 */}
      <Section title={isZh ? '一、如何获取卡牌？' : '1. How to Get Cards?'}>
        <SubSection title={isZh ? '任务系统与盲盒奖励' : 'Quest System & Rewards'}>
          <p>
            {isZh
              ? '系统内设有丰富的社交与互动任务。完成官方指定的各类任务（如关注推特、加入社群等），你即可获得优先购买权（白名单），并根据任务完成情况获得丰厚的 $WCC 代币奖励（多做多得，助你快速积攒兑换盲盒所需的资金）。'
              : 'Complete social tasks (follow Twitter, join communities, etc.) to earn whitelist priority and generous $WCC token rewards. The more you complete, the faster you accumulate funds for blind box exchanges.'}
          </p>
        </SubSection>
        <SubSection title={isZh ? '市场购买' : 'Market Purchase'}>
          <p>
            {isZh
              ? '你可以使用加密货币在官方的 AMM（自动做市商）市场购买 1 星球队盲盒。注意：盲盒价格会随着全网买入量的增加而自动上涨，卖出量增加时则自动下跌。'
              : 'Buy 1-star team blind boxes on the official AMM market with crypto. Price rises with demand and falls with sell pressure.'}
          </p>
        </SubSection>
      </Section>

      {/* Section 2 */}
      <Section title={isZh ? '二、核心玩法路线' : '2. Core Gameplay Routes'}>
        <p className="text-xs text-white/50 mb-4">
          {isZh
            ? '拥有 1 星卡牌后，你可以根据对现实赛事的预测，选择以下三种操作之一：'
            : 'Once you have a 1-star card, choose one of three paths based on your real match predictions:'}
        </p>

        <SubSection title={isZh ? '路线 1：合成升星（赢取终极大奖）' : 'Route 1: Forge & Upgrade (Ultimate Prize)'}>
          <p>{isZh ? '卡牌分为 1 星到 7 星（7星为最终冠军卡）。' : 'Cards range from 1-star to 7-star (7-star = champion card).'}</p>
          <p className="my-3 text-xs text-gold">
            {isZh
              ? '重要提示：系统官方市场仅支持 1 星卡牌的自由买卖与回购。一旦您将其合成升级为 2 星及以上的卡片，该卡片将脱离官方资金池，后续您只能在外部的 NFT 二级市场（如 OpenSea 等）与其他玩家进行自由挂单交易。'
              : 'Important: The official AMM market only supports 1-star card trading. Once upgraded to 2-star or above, the card exits the official pool and can only be traded on external NFT marketplaces (e.g. OpenSea).'}
          </p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>{isZh ? '100% 成功：消耗 2 张同星级卡牌，可 100% 合成 1 张更高星级的卡牌。' : '100% success: Burn 2 same-star cards to forge 1 higher-star card.'}</li>
            <li>{isZh ? '50% 成功：消耗 1 张卡牌，有 50% 概率升星，50% 概率卡牌被销毁（本金进入冠军奖池）。' : '50% success: Burn 1 card, 50% chance to upgrade, 50% permanent destruction (funds enter champion pool).'}</li>
          </ul>
          <p className="mt-2 text-gold">
            {isZh
              ? '目标：在世界杯决赛后，所有 7 星卡持有者将平分系统累积的"终极冠军奖池"（包含全网交易手续费及各种违约金）。'
              : 'Goal: After the World Cup Final, all 7-star holders split the Champion Pool (all trading fees + penalties).'}
          </p>
        </SubSection>

        <SubSection title={isZh ? '路线 2：质押挖矿（获取新盲盒）' : 'Route 2: Staking (Earn New Boxes)'}>
          <p className="mb-2">{isZh ? '如果你不想参与升星，可以将 1 星卡牌存入"看台区"（质押）。' : 'If you prefer not to forge, stake your 1-star cards in the "Stadium" zone.'}</p>
          <ul className="list-disc list-inside space-y-1">
            <li>{isZh ? '产出：每天会自动产出 $WCC 代币。' : 'Yield: Earn $WCC tokens daily.'}</li>
            <li>{isZh ? '消耗：积攒足够数量的 $WCC，可以免费兑换一个全新的 1 星盲盒。（注：每次兑换所需的 $WCC 数量并非固定不变，而是会根据全网 1 星盲盒的实时市场均价动态浮动。）' : 'Spend: Accumulate enough $WCC to exchange for a new 1-star blind box. (Note: The $WCC cost per box is not fixed — it floats dynamically based on the real-time market average price of 1-star boxes.)'}</li>
            <li className="text-red-400/80">{isZh ? '淘汰惩罚：请密切关注现实比赛。一旦你的球队在现实中被淘汰，该卡牌的 $WCC 产出速度将永久下降 90%。' : 'Elimination penalty: If your team is eliminated in real life, staking yield drops 90% permanently.'}</li>
          </ul>
        </SubSection>

        <SubSection title={isZh ? '路线 3：获胜献祭（瓜分单场奖金）' : 'Route 3: Victory Sacrifice (Match Bounty)'}>
          <p>{isZh ? '每场比赛都会产生一个"战利品奖金池"（来自日常交易手续费和失败者的违约金）。' : 'Each match generates a bounty pool (from trading fees + loser penalties).'}</p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>{isZh ? '如果你的球队在现实中赢下了比赛，你可以点击【献祭】，主动销毁你的 1 星卡牌。' : 'If your team wins, click [Sacrifice] to burn your 1-star card.'}</li>
            <li>{isZh ? '销毁后，你将立刻按比例分得该场比赛的"战利品奖金"。' : 'You immediately receive your share of that match bounty pool.'}</li>
          </ul>
        </SubSection>
      </Section>

      {/* Section 3 */}
      <Section title={isZh ? '三、淘汰与卖出规则' : '3. Elimination & Sell Rules'}>
        <p className="text-xs text-white/50 mb-3">
          {isZh ? '如果您持有的是 1 星卡牌且不想继续参与，通常可以随时将其卖回给系统。但请注意以下机制：' : 'If you hold a 1-star card and want to exit, you can usually sell it back. Note the following mechanisms:'}
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>{isZh ? '平时卖出：按市场当前价格结算，仅扣除 1% 的基础手续费。' : 'Normal sell: Market price with only 1% base fee.'}</li>
          <li className="text-red-400/80">{isZh ? '战败惩罚（割肉税）：如果在你的球队输掉比赛后你选择卖出，系统将强制扣除高额的违约金。' : 'Loss penalty (Slaughter Tax): Forced deduction after your team loses.'}</li>
        </ul>
        <div className="mt-4 pl-4 space-y-2">
          <TaxLine label={isZh ? '32强与16强阶段' : 'R32 & R16'} value="30%" />
          <TaxLine label={isZh ? '8强与半决赛阶段' : 'QF & Semi-Final'} value="50%" />
          <TaxLine label={isZh ? '决赛：亚军卡牌价值归零' : 'Final: Runner-up cards = 0'} value="100%" />
        </div>
        <p className="mt-4 text-xs text-red-400/80 font-medium">{isZh ? '极端行情熔断（暂停卖出）' : 'Circuit Breaker (Sell Paused)'}</p>
        <p className="mt-1 text-xs text-white/50">
            {isZh
              ? '为保护整体资金池的安全，当某支球队因战败或重大利空导致市场价格瞬间暴跌，触及当前赛段的违约金底线时（如跌幅达 30% 或 50%），系统将自动触发熔断机制。此时该卡牌的【卖出】通道将被临时关闭（仅允许买入）。'
              : 'To protect the liquidity pool, if a team\'s price flash-crashes to the current stage penalty floor (e.g. -30% or -50%), the circuit breaker triggers automatically. SELL is temporarily disabled (BUY only).'}
        </p>
      </Section>

      {/* Section 4 */}
      <Section title={isZh ? '四、防抢跑交易机制' : '4. Anti-Front-Running'}>
        <p className="text-xs text-gold mb-3">
          {isZh
            ? '为了保证所有玩家的公平，防止有人利用看比赛直播的"时间差"进行作弊，系统在每场比赛的最后阶段会开启特殊模式：'
            : 'To ensure fairness and prevent exploiting live match "time gaps", the system activates a special mode in each match\'s final phase:'}
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <span className="text-gold font-medium">{isZh ? '赛末延迟：' : 'End-match delay: '}</span>
            {isZh
              ? '在每场比赛常规时间的最后 15 分钟（包含伤停补时），所有的【卖出】订单将不会立刻成交。'
              : 'In the last 15 minutes (including injury time), all SELL orders will NOT execute immediately.'}
          </li>
          <li>
            <span className="text-gold font-medium">{isZh ? '结算规则：' : 'Settlement: '}</span>
            {isZh
              ? '订单会被强制送入等候室延迟 1 到 2 分钟。如果在这 1-2 分钟内，现实比赛结束且你的球队被判定战败，你的卖出将直接按"战败惩罚"（扣除 30%~100%）来结算。'
              : 'Orders are forced into a waiting room for 1-2 minutes. If during that window the match ends and your team loses, the sell executes at the loss penalty rate (30%~100% deduction).'}
          </li>
        </ul>
      </Section>

      {/* Section 5: Asset Lifecycle */}
      <Section title={isZh ? '五、资产生命周期' : '5. Asset Lifecycle'}>
        <AssetLifecycle isZh={isZh} />
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="font-display text-xl font-bold text-white mb-5 border-l-2 border-gold pl-4">{title}</h2>
      <div className="text-xs text-white/50 leading-relaxed">{children}</div>
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 pl-4 border-l border-white/10">
      <h3 className="text-sm font-semibold text-white/80 mb-2">{title}</h3>
      <div className="text-xs text-white/50 leading-relaxed">{children}</div>
    </div>
  );
}

function TaxLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-white/50">{label}</span>
      <span className="text-sm font-bold text-red-400/80">{value}</span>
    </div>
  );
}

function AssetLifecycle({ isZh }: { isZh: boolean }) {
  const steps = isZh ? [
    { phase: '白名单预售（平准期）', desc: '完成社交任务获得白名单资格后，享受24小时预售特权。所有球队卡牌统一定价 $1.00，每人限购3张。此阶段价格固定，先到先得，确保早期参与者以最低成本入场。', color: 'bg-gold' },
    { phase: '公售阶段（AMM 联合曲线）', desc: '预售结束后进入公售，价格由二次方联合曲线自动定价（Price = BasePrice + k * Supply^2）。每有一张新卡被铸造，后续卡牌价格自动上涨。热门球队供不应求时价格飙升，冷门球队则保持低位——市场自动发现价值。', color: 'bg-green-accent' },
    { phase: '赛中持有与交易', desc: '世界杯比赛期间，持有者可随时在 AMM 市场买卖卡牌。价格随比赛结果实时波动：球队表现好则价格上涨，表现差则下跌。注意：比赛最后15分钟进入"薛定谔订单"模式，卖出将延迟1-2分钟结算，防止利用直播时间差作弊。', color: 'bg-blue-400' },
    { phase: '比赛结算（终场快照）', desc: '每场比赛终场哨响时系统自动快照。败者球队卡牌价值归零，其资金池按比例注入赢家战利品池。赢家卡牌持有者面临抉择：立刻"献祭"焚烧卡牌瓜分战利品落袋为安，或继续持有搏更高轮次的更大奖池。赛后新铸卡牌无权参与该场分润。', color: 'bg-amber-400' },
    { phase: '终极瓜分（冠军池）', desc: '决赛结束后，冠军球队卡牌持有者按持有量比例瓜分"冠军池"——该池由整个赛事期间所有逃生税、手续费、淘汰队伍剩余资金汇聚而成。亚军卡牌执行100%违约金归零。这是最终的赢家通吃时刻。', color: 'bg-purple-400' },
  ] : [
    { phase: 'Whitelist Presale (Flat Rate)', desc: 'After completing social quests for whitelist access, enjoy a 24h presale window. All team cards are priced at a fixed $1.00 with a max of 3 per wallet. First come, first served — ensuring early participants enter at minimum cost.', color: 'bg-gold' },
    { phase: 'Public Sale (AMM Bonding Curve)', desc: 'After presale ends, pricing switches to an automated quadratic bonding curve (Price = BasePrice + k * Supply^2). Each new mint raises the price for subsequent buyers. Popular teams surge in price while underdogs stay affordable — the market discovers value automatically.', color: 'bg-green-accent' },
    { phase: 'In-Match Holding & Trading', desc: 'During World Cup matches, holders can freely buy/sell on the AMM. Prices fluctuate in real-time based on match results. Note: In the final 15 minutes of each match, sells enter "Schrodinger Order" mode with 1-2 min delayed settlement to prevent live-stream front-running.', color: 'bg-blue-400' },
    { phase: 'Match Settlement (Final Whistle Snapshot)', desc: 'At each match\'s final whistle, the system takes a snapshot. Losing team cards go to zero; their pool flows into the winner\'s bounty pool. Winner card holders face a dilemma: "sacrifice" (burn) cards immediately to claim bounty, or hold for potentially larger pools in later rounds. Cards minted after the snapshot cannot participate.', color: 'bg-amber-400' },
    { phase: 'Grand Prize (Champion Pool)', desc: 'After the final, champion team card holders split the "Champion Pool" — accumulated from all exit taxes, trading fees, and eliminated team funds throughout the tournament. Runner-up cards receive a 100% penalty and go to zero. This is the ultimate winner-takes-all moment.', color: 'bg-purple-400' },
  ];

  return (
    <div className="relative pl-6">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />
      {steps.map((s, i) => (
        <div key={i} className="relative flex items-start gap-4 mb-8 last:mb-0">
          <div className={`w-[15px] h-[15px] rounded-full ${s.color} shrink-0 relative z-10 ring-2 ring-bg-deep mt-0.5`} />
          <div>
            <p className="text-sm font-bold text-white/80 mb-1">{s.phase}</p>
            <p className="text-xs text-white/50 leading-relaxed">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
