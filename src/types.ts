export interface WinningShare {
  prizeGroup: string;
  shareAmount: number | null;
  numWinningShares: number | null;
  prizeDescription?: string;
}

export interface WinningOutlet {
  outlet: string;
  location: string;
  ticketType: string;
  isJackpot: boolean;
}

export interface TotoDraw {
  id: string;
  drawNo: number;
  drawDate: string; // e.g. "Mon, 03 Aug 2026"
  winningNumbers: number[]; // 6 numbers
  additionalNumber: number; // 1 number
  group1Prize: number;
  totalJackpotPool?: number;
  winningShares: WinningShare[];
  winningOutlets?: WinningOutlet[];
}

export type BetOptionCategory = 'toto' | 'itoto' | 'groupToto';

export type BetType = 
  | 'ordinary' 
  | 'system7' 
  | 'system8' 
  | 'system9' 
  | 'system10' 
  | 'system11' 
  | 'system12' 
  | 'systemRoll';

export interface BoardSelection {
  id: string;
  label: string; // 'Board A', 'Board B', etc.
  numbers: number[];
  betType: BetType;
}

export interface TierWinDetail {
  tier: string;
  tierName: string;
  description: string;
  matchRequirement: string;
  count: number;
  unitPrize: number;
  totalPrize: number;
}

export interface BoardCalculationResult {
  boardId: string;
  boardLabel: string;
  betType: BetType;
  selectedNumbers: number[];
  matchedMainNumbers: number[];
  matchedAdditional: boolean;
  totalCombinations: number;
  cost: number;
  boardPrizeTotal: number;
  tierWins: TierWinDetail[];
}

export interface OverallPrizeResult {
  drawId: string;
  drawNo: number;
  drawDate: string;
  category: BetOptionCategory;
  boards: BoardCalculationResult[];
  totalBetCost: number;
  totalPrizeWon: number;
  netProfitLoss: number;
  totalWinningCombinations: number;
  sharesSplit?: number; // For iTOTO (28 units) or Group TOTO
  userSharePrize?: number;
  userShareCost?: number;
}

export interface NumberGeneratorConfig {
  mode: 'quick' | 'lucky' | 'hotCold' | 'balanced';
  betType: BetType;
  quantity: number;
  includeNumbers: number[];
  excludeNumbers: number[];
  zodiac?: string;
  birthdate?: string;
}
