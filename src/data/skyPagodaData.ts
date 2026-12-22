import { EnemyArchetype, Rarity, SkillElement, StageDef } from '../types/game';

export const SKY_PAGODA_TOTAL_TIERS = 100;

export type SkyPagodaOrbKind =
  | 'gold'
  | 'shards'
  | 'dust'
  | 'dew'
  | 'seals'
  | 'rerollCrystal'
  | 'lockstone'
  | 'abyssalPrism';

export interface SkyPagodaDisplayOrb {
  kind: SkyPagodaOrbKind;
  count: number;
  label: string;
  rarityHint: Rarity;
}

export interface SkyPagodaWingPalette {
  skyTop: string;
  skyMid: string;
  archDark: string;
  cloudTint: string;
  eaveColor: string;
  pillarColor: string;
  lanternGlow: string;
}

export interface SkyPagodaWingDef {
  wingIndex: number;
  name: string;
  subtitle: string;
  tierMin: number;
  tierMax: number;
  element: SkillElement | 'Chaos';
  regularName: string;
  eliteName: string;
  bossName: string;
  regularArchetype: EnemyArchetype;
  bossArchetype: EnemyArchetype;
  accentHex: string;
  palette: SkyPagodaWingPalette;
}

export const SKY_PAGODA_WINGS: SkyPagodaWingDef[] = [
  {
    wingIndex: 1,
    name: 'Zephyr Slipstream Terrace',
    subtitle: 'Tiers 1 – 10',
    tierMin: 1,
    tierMax: 10,
    element: 'Air',
    regularName: 'Slipstream Skiff-Scout',
    eliteName: 'Updraft Corsair',
    bossName: 'Slipstream Gale-Captain',
    regularArchetype: 'corsair',
    bossArchetype: 'overlord',
    accentHex: '#7DD3FC',
    palette: {
      skyTop: '#0C2B47',
      skyMid: '#12466E',
      archDark: '#0A1A2B',
      cloudTint: '#BAE6FD',
      eaveColor: '#0284C7',
      pillarColor: '#1E3A5F',
      lanternGlow: '#FDE047',
    },
  },
  {
    wingIndex: 2,
    name: 'Alabaster Wind-Chimes',
    subtitle: 'Tiers 11 – 20',
    tierMin: 11,
    tierMax: 20,
    element: 'Air',
    regularName: 'Chime-Hall Acolyte',
    eliteName: 'Bronze-Bell Cantor',
    bossName: 'Grand Chime-Warden',
    regularArchetype: 'acolyte',
    bossArchetype: 'cantor',
    accentHex: '#67E8F9',
    palette: {
      skyTop: '#083344',
      skyMid: '#0E556B',
      archDark: '#071F28',
      cloudTint: '#A5F3FC',
      eaveColor: '#0891B2',
      pillarColor: '#164E63',
      lanternGlow: '#67E8F9',
    },
  },
  {
    wingIndex: 3,
    name: 'Cloudspire Aqueducts',
    subtitle: 'Tiers 21 – 30',
    tierMin: 21,
    tierMax: 30,
    element: 'Water',
    regularName: 'Mist-Channel Lancer',
    eliteName: 'Sky-Lock Sentinel',
    bossName: 'Aqueduct Tide-Arbiter',
    regularArchetype: 'sentinel',
    bossArchetype: 'siege',
    accentHex: '#38BDF8',
    palette: {
      skyTop: '#0F2A56',
      skyMid: '#1E4A82',
      archDark: '#0B1830',
      cloudTint: '#E0F2FE',
      eaveColor: '#2563EB',
      pillarColor: '#1E3A8A',
      lanternGlow: '#FEF08A',
    },
  },
  {
    wingIndex: 4,
    name: 'Brass Astrolabe Loft',
    subtitle: 'Tiers 31 – 40',
    tierMin: 31,
    tierMax: 40,
    element: 'Light',
    regularName: 'Brass Orrery-Guard',
    eliteName: 'Astrolabe Geomancer',
    bossName: 'Grand Astrolabe Warden',
    regularArchetype: 'sentinel',
    bossArchetype: 'geomancer',
    accentHex: '#60A5FA',
    palette: {
      skyTop: '#1E2547',
      skyMid: '#2D3A69',
      archDark: '#121528',
      cloudTint: '#CBD5E1',
      eaveColor: '#B45309',
      pillarColor: '#334155',
      lanternGlow: '#FBBF24',
    },
  },
  {
    wingIndex: 5,
    name: 'Storm-Sail Rafters',
    subtitle: 'Tiers 41 – 50',
    tierMin: 41,
    tierMax: 50,
    element: 'Chaos',
    regularName: 'Squall-Mast Raider',
    eliteName: 'Tempest Rift-Hound',
    bossName: 'Storm-Sail Herald',
    regularArchetype: 'corsair',
    bossArchetype: 'harbinger',
    accentHex: '#C084FC',
    palette: {
      skyTop: '#24143D',
      skyMid: '#3B2063',
      archDark: '#140B24',
      cloudTint: '#DDD6FE',
      eaveColor: '#7C3AED',
      pillarColor: '#2E1065',
      lanternGlow: '#E879F9',
    },
  },
  {
    wingIndex: 6,
    name: 'Fallen Anchor Vaults',
    subtitle: 'Tiers 51 – 60',
    tierMin: 51,
    tierMax: 60,
    element: 'Void',
    regularName: 'Chain-Link Cenotaph',
    eliteName: 'Hollow Wind-Core',
    bossName: 'Abyssal Anchor-Colossus',
    regularArchetype: 'cenotaph',
    bossArchetype: 'chaos_juggernaut',
    accentHex: '#94A3B8',
    palette: {
      skyTop: '#111827',
      skyMid: '#1F2937',
      archDark: '#080C12',
      cloudTint: '#94A3B8',
      eaveColor: '#475569',
      pillarColor: '#1E293B',
      lanternGlow: '#38BDF8',
    },
  },
  {
    wingIndex: 7,
    name: 'Solaris Sun-Terrace',
    subtitle: 'Tiers 61 – 70',
    tierMin: 61,
    tierMax: 70,
    element: 'Fire',
    regularName: 'Sunwind Arcanist',
    eliteName: 'Dawn-Feather Vanguard',
    bossName: 'Solaris Plume-Warden',
    regularArchetype: 'chaos_mage',
    bossArchetype: 'chaos_juggernaut',
    accentHex: '#FB923C',
    palette: {
      skyTop: '#3B180A',
      skyMid: '#6E2B0E',
      archDark: '#1F0C05',
      cloudTint: '#FED7AA',
      eaveColor: '#EA580C',
      pillarColor: '#431407',
      lanternGlow: '#FDE047',
    },
  },
  {
    wingIndex: 8,
    name: 'Halcyon Choir Sanctum',
    subtitle: 'Tiers 71 – 80',
    tierMin: 71,
    tierMax: 80,
    element: 'Light',
    regularName: 'Halcyon Choir-Cantor',
    eliteName: 'Radiant Beacon-Keeper',
    bossName: 'Halcyon Arch-Pontiff',
    regularArchetype: 'cantor',
    bossArchetype: 'pontiff',
    accentHex: '#FDE047',
    palette: {
      skyTop: '#2A2510',
      skyMid: '#4A3F16',
      archDark: '#171408',
      cloudTint: '#FEF08A',
      eaveColor: '#CA8A04',
      pillarColor: '#422006',
      lanternGlow: '#FEF9C3',
    },
  },
  {
    wingIndex: 9,
    name: 'Thunder-Coil Spire',
    subtitle: 'Tiers 81 – 90',
    tierMin: 81,
    tierMax: 90,
    element: 'Air',
    regularName: 'Storm-Coil Construct',
    eliteName: 'Cyclone Rift-Hound',
    bossName: 'Thunder-Coil Alpha',
    regularArchetype: 'rime',
    bossArchetype: 'chaos_hound',
    accentHex: '#818CF8',
    palette: {
      skyTop: '#161B45',
      skyMid: '#26306E',
      archDark: '#0C0F29',
      cloudTint: '#C7D2FE',
      eaveColor: '#4F46E5',
      pillarColor: '#1E1B4B',
      lanternGlow: '#67E8F9',
    },
  },
  {
    wingIndex: 10,
    name: 'Crown of the Gale Belfry',
    subtitle: 'Tiers 91 – 100',
    tierMin: 91,
    tierMax: 100,
    element: 'Chaos',
    regularName: 'Tempest Seraph-Guard',
    eliteName: 'Crimson Gale-Herald',
    bossName: 'Aetheris Storm-Sovereign',
    regularArchetype: 'chaos_hound',
    bossArchetype: 'overlord',
    accentHex: '#F43F5E',
    palette: {
      skyTop: '#2E0F1D',
      skyMid: '#52182D',
      archDark: '#17070D',
      cloudTint: '#FECDD3',
      eaveColor: '#E11D48',
      pillarColor: '#4C0519',
      lanternGlow: '#FBBF24',
    },
  },
];

export interface SkyPagodaGoalDef {
  tier: number;
  title: string;
  gold: number;
  shards: number;
  spiritDew: number;
  relicDust: number;
  specialSeals: number;
  rerollCrystals: number;
  lockstones: number;
  abyssalPrisms: number;
}

export const SKY_PAGODA_GOALS: SkyPagodaGoalDef[] = [
  { tier: 10, title: 'Clear Zephyr Slipstream Terrace', gold: 250000, shards: 35, spiritDew: 10, relicDust: 55, specialSeals: 1, rerollCrystals: 2, lockstones: 1, abyssalPrisms: 8 },
  { tier: 20, title: 'Clear Alabaster Wind-Chimes', gold: 400000, shards: 45, spiritDew: 12, relicDust: 75, specialSeals: 1, rerollCrystals: 3, lockstones: 1, abyssalPrisms: 12 },
  { tier: 30, title: 'Clear Cloudspire Aqueducts', gold: 600000, shards: 55, spiritDew: 14, relicDust: 95, specialSeals: 2, rerollCrystals: 4, lockstones: 2, abyssalPrisms: 16 },
  { tier: 40, title: 'Clear Brass Astrolabe Loft', gold: 850000, shards: 70, spiritDew: 16, relicDust: 120, specialSeals: 2, rerollCrystals: 5, lockstones: 2, abyssalPrisms: 20 },
  { tier: 50, title: 'Conquer Storm-Sail Rafters', gold: 1200000, shards: 90, spiritDew: 20, relicDust: 150, specialSeals: 3, rerollCrystals: 6, lockstones: 3, abyssalPrisms: 26 },
  { tier: 60, title: 'Clear Fallen Anchor Vaults', gold: 1600000, shards: 110, spiritDew: 22, relicDust: 185, specialSeals: 3, rerollCrystals: 7, lockstones: 3, abyssalPrisms: 32 },
  { tier: 70, title: 'Ascend Solaris Sun-Terrace', gold: 2100000, shards: 135, spiritDew: 25, relicDust: 220, specialSeals: 4, rerollCrystals: 9, lockstones: 4, abyssalPrisms: 40 },
  { tier: 80, title: 'Master Halcyon Choir Sanctum', gold: 2800000, shards: 165, spiritDew: 28, relicDust: 260, specialSeals: 4, rerollCrystals: 11, lockstones: 5, abyssalPrisms: 48 },
  { tier: 90, title: 'Breach Thunder-Coil Spire', gold: 3600000, shards: 200, spiritDew: 32, relicDust: 320, specialSeals: 5, rerollCrystals: 13, lockstones: 6, abyssalPrisms: 58 },
  { tier: 100, title: 'Crown of the Gale Belfry', gold: 5500000, shards: 280, spiritDew: 45, relicDust: 450, specialSeals: 8, rerollCrystals: 18, lockstones: 10, abyssalPrisms: 65 },
];

export interface SkyPagodaTierDef {
  tier: number;
  wing: SkyPagodaWingDef;
  isBoss: boolean;
  isElite: boolean;
  enemyName: string;
  bossName: string;
  enemyLevel: number;
  recommendedCp: number;
  goldReward: number;
  shardReward: number;
  dustReward: number;
  dewReward: number;
  prismReward: number;
  /** Towers never drop Ancient gear (Act III's top rarity); capped at Mythic. */
  dropRarity: Rarity;
  aheadPercent: number;
  displayOrbs: SkyPagodaDisplayOrb[];
}

export function getSkyPagodaWing(tier: number): SkyPagodaWingDef {
  const clamped = Math.max(1, Math.min(SKY_PAGODA_TOTAL_TIERS, Math.floor(tier)));
  return (
    SKY_PAGODA_WINGS.find((w) => clamped >= w.tierMin && clamped <= w.tierMax) ??
    SKY_PAGODA_WINGS[0]
  );
}

/**
 * Sky Pagoda recommended power scales smoothly from 1,500,000 (Tier 1)
 * to exactly 7,500,000 MAX (Tier 100) — never spiking above 7.5M.
 */
export function getSkyPagodaTierDef(tier: number): SkyPagodaTierDef {
  const t = Math.max(1, Math.min(SKY_PAGODA_TOTAL_TIERS, Math.floor(tier)));
  const wing = getSkyPagodaWing(t);
  const isBoss = t % 10 === 0;
  const isElite = !isBoss && t % 5 === 0;
  const progress = (t - 1) / (SKY_PAGODA_TOTAL_TIERS - 1); // 0 -> 1
  const baseCp = 1500000 + Math.round(6000000 * Math.pow(progress, 1.15));
  const recommendedCp = Math.min(
    7500000,
    isBoss
      ? Math.round(baseCp * 1.0)
      : isElite
      ? Math.round(baseCp * 0.96)
      : Math.round(baseCp * 0.92)
  );
  // Towers are strictly resource-only (zero gear drops)
  const dropRarity: Rarity = t >= 70 ? 'mythic' : t >= 25 ? 'legendary' : 'epic';
  const goldReward = Math.round(18000 + t * 2400 + (isBoss ? 120000 : isElite ? 45000 : 0));
  const shardReward = Math.round(8 + Math.floor(t / 12) + (isBoss ? 10 : 0));
  const dustReward = Math.round(4 + Math.floor(t / 15) + (isBoss ? 8 : 0));
  const dewReward = isBoss ? 5 : isElite ? 2 : 1;
  const rerollReward = isBoss ? Math.max(2, Math.floor(t / 20)) : isElite ? 1 : 0;
  const lockstoneReward = isBoss ? Math.max(1, Math.floor(t / 35)) : 0;
  const bossPrismTable: Record<number, number> = {
    10: 6, 20: 7, 30: 8, 40: 9, 50: 10,
    60: 12, 70: 14, 80: 16, 90: 18, 100: 25,
  };
  const prismReward = isBoss
    ? bossPrismTable[t] ?? 10
    : isElite
    ? t >= 55
      ? 6
      : 4
    : 0;
  const aheadPercent = Math.min(99.9, Number((12 + Math.pow(progress, 0.72) * 87.6).toFixed(1)));

  const displayOrbs: SkyPagodaDisplayOrb[] = isBoss
    ? [
        { kind: 'abyssalPrism', count: prismReward, label: 'Abyssal Prisms', rarityHint: 'ancient' },
        { kind: 'rerollCrystal', count: rerollReward, label: 'Reroll Crystals', rarityHint: 'epic' },
        { kind: 'lockstone', count: lockstoneReward, label: 'Lockstones', rarityHint: 'legendary' },
        { kind: 'seals', count: Math.max(1, Math.floor(t / 25)), label: 'Special Seals', rarityHint: 'mythic' },
      ]
    : isElite
    ? [
        { kind: 'abyssalPrism', count: prismReward, label: 'Abyssal Prisms', rarityHint: 'ancient' },
        { kind: 'dust', count: dustReward, label: 'Relic Dust', rarityHint: 'legendary' },
        { kind: 'rerollCrystal', count: rerollReward, label: 'Reroll Crystals', rarityHint: 'epic' },
        { kind: 'dew', count: dewReward, label: 'Spirit Dew', rarityHint: 'rare' },
      ]
    : [
        { kind: 'dust', count: dustReward, label: 'Relic Dust', rarityHint: 'legendary' },
        { kind: 'shards', count: shardReward, label: 'Star Shards', rarityHint: 'epic' },
        { kind: 'dew', count: dewReward, label: 'Spirit Dew', rarityHint: 'rare' },
      ];

  return {
    tier: t,
    wing,
    isBoss,
    isElite,
    enemyName: isBoss ? wing.bossName : isElite ? wing.eliteName : wing.regularName,
    bossName: wing.bossName,
    enemyLevel: Math.min(100, 76 + Math.round(progress * 24)), // Strictly capped at Lv.100 like all towers
    recommendedCp,
    goldReward,
    shardReward,
    dustReward,
    dewReward,
    prismReward,
    dropRarity,
    aheadPercent,
    displayOrbs,
  };
}

export function buildSkyPagodaStageDef(tier: number): StageDef {
  const def = getSkyPagodaTierDef(tier);
  const tierFactor = def.isBoss ? 1.35 : def.isElite ? 1.12 : 1.0;
  const enemyHp = Math.round(def.recommendedCp * 1.15 * tierFactor * 3.6);
  const enemyAtk = Math.round(def.recommendedCp * 0.048 * tierFactor * 2.7);
  return {
    id: 5000 + def.tier,
    code: `SP-${def.tier}`,
    name: `Sky Pagoda · Tier ${def.tier}`,
    actLabel: 'Act III · Aetheris',
    continentId: 'air',
    biome: 'spire',
    element: def.wing.element,
    enemyName: def.enemyName,
    enemyElement: def.wing.element,
    enemyLevel: def.enemyLevel,
    enemyTier: def.isBoss ? 'boss' : def.isElite ? 'elite' : 'regular',
    bossName: def.isBoss ? def.enemyName : def.wing.bossName,
    bossElement: def.wing.element,
    bossTier: 'boss',
    recommendedCp: def.recommendedCp,
    enemyHp,
    enemyAtk,
    goldReward: def.goldReward,
    expReward: Math.round(1800 + def.tier * 90),
    shardReward: def.shardReward,
    skyPagodaTier: def.tier,
  };
}
