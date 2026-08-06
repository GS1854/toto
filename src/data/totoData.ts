import { TotoDraw, BetType } from '../types';

export interface BetTypeInfo {
  type: BetType;
  name: string;
  nameCn: string;
  numbersCount: number;
  combinations: number;
  cost: number;
  description: string;
}

export const BET_TYPES: Record<BetType, BetTypeInfo> = {
  ordinary: {
    type: 'ordinary',
    name: 'Ordinary Entry',
    nameCn: '普通下注',
    numbersCount: 6,
    combinations: 1,
    cost: 1.0,
    description: 'Select 6 numbers. Generates 1 combination.',
  },
  system7: {
    type: 'system7',
    name: 'System 7',
    nameCn: '系统 7',
    numbersCount: 7,
    combinations: 7,
    cost: 7.0,
    description: 'Select 7 numbers. Generates 7 combinations.',
  },
  system8: {
    type: 'system8',
    name: 'System 8',
    nameCn: '系统 8',
    numbersCount: 8,
    combinations: 28,
    cost: 28.0,
    description: 'Select 8 numbers. Generates 28 combinations.',
  },
  system9: {
    type: 'system9',
    name: 'System 9',
    nameCn: '系统 9',
    numbersCount: 9,
    combinations: 84,
    cost: 84.0,
    description: 'Select 9 numbers. Generates 84 combinations.',
  },
  system10: {
    type: 'system10',
    name: 'System 10',
    nameCn: '系统 10',
    numbersCount: 10,
    combinations: 210,
    cost: 210.0,
    description: 'Select 10 numbers. Generates 210 combinations.',
  },
  system11: {
    type: 'system11',
    name: 'System 11',
    nameCn: '系统 11',
    numbersCount: 11,
    combinations: 462,
    cost: 462.0,
    description: 'Select 11 numbers. Generates 462 combinations.',
  },
  system12: {
    type: 'system12',
    name: 'System 12',
    nameCn: '系统 12',
    numbersCount: 12,
    combinations: 924,
    cost: 924.0,
    description: 'Select 12 numbers. Generates 924 combinations.',
  },
  systemRoll: {
    type: 'systemRoll',
    name: 'System Roll',
    nameCn: '系统滚动',
    numbersCount: 5,
    combinations: 44,
    cost: 44.0,
    description: 'Select 5 numbers and roll 1 number (all 44 remaining numbers).',
  },
};

export const HISTORICAL_DRAWS: TotoDraw[] = [
  {
    id: '4205',
    drawNo: 4205,
    drawDate: 'Mon, 03 Aug 2026',
    winningNumbers: [9, 29, 30, 35, 36, 40],
    additionalNumber: 11,
    group1Prize: 3109875,
    totalJackpotPool: 8183881,
    winningShares: [
      { prizeGroup: 'Group 1', shareAmount: 3109875, numWinningShares: 1, prizeDescription: '6 Winning Numbers' },
      { prizeGroup: 'Group 2', shareAmount: 98450, numWinningShares: 6, prizeDescription: '5 Winning Numbers + Additional' },
      { prizeGroup: 'Group 3', shareAmount: 1845, numWinningShares: 218, prizeDescription: '5 Winning Numbers' },
      { prizeGroup: 'Group 4', shareAmount: 430, numWinningShares: 532, prizeDescription: '4 Winning Numbers + Additional' },
      { prizeGroup: 'Group 5', shareAmount: 50, numWinningShares: 11240, prizeDescription: '4 Winning Numbers' },
      { prizeGroup: 'Group 6', shareAmount: 25, numWinningShares: 16890, prizeDescription: '3 Winning Numbers + Additional' },
      { prizeGroup: 'Group 7', shareAmount: 10, numWinningShares: 182410, prizeDescription: '3 Winning Numbers' },
    ],
    winningOutlets: [
      { outlet: 'Singapore Pools Hougang N2 Branch', location: 'Blk 211 Hougang St 21 #01-309', ticketType: '1 QuickPick Ordinary Entry', isJackpot: true },
      { outlet: 'NTUC FairPrice Toa Payoh Lor 4', location: 'Blk 192 Lor 4 Toa Payoh #01-670', ticketType: '1 System 7 Entry', isJackpot: false },
      { outlet: 'Singapore Pools Account Betting Service', location: 'Online Platform', ticketType: '2 System 8 Entries', isJackpot: false },
    ],
  },
  {
    id: '4204',
    drawNo: 4204,
    drawDate: 'Thu, 30 Jul 2026',
    winningNumbers: [4, 7, 16, 23, 30, 32],
    additionalNumber: 8,
    group1Prize: 1248517,
    totalJackpotPool: 3285571,
    winningShares: [
      { prizeGroup: 'Group 1', shareAmount: null, numWinningShares: null, prizeDescription: '6 Winning Numbers (Snowballed)' },
      { prizeGroup: 'Group 2', shareAmount: 76220, numWinningShares: 4, prizeDescription: '5 Winning Numbers + Additional' },
      { prizeGroup: 'Group 3', shareAmount: 1420, numWinningShares: 194, prizeDescription: '5 Winning Numbers' },
      { prizeGroup: 'Group 4', shareAmount: 395, numWinningShares: 480, prizeDescription: '4 Winning Numbers + Additional' },
      { prizeGroup: 'Group 5', shareAmount: 50, numWinningShares: 9812, prizeDescription: '4 Winning Numbers' },
      { prizeGroup: 'Group 6', shareAmount: 25, numWinningShares: 14502, prizeDescription: '3 Winning Numbers + Additional' },
      { prizeGroup: 'Group 7', shareAmount: 10, numWinningShares: 154200, prizeDescription: '3 Winning Numbers' },
    ],
    winningOutlets: [
      { outlet: '7-Eleven Jurong West St 52', location: 'Blk 504 Jurong West St 52 #01-229', ticketType: '1 System 8 Entry', isJackpot: false },
      { outlet: 'Tan Wee Fong Agency', location: 'Blk 248 Simei St 3 #01-118', ticketType: '1 QuickPick System 7 Entry', isJackpot: false },
    ],
  },
  {
    id: '4203',
    drawNo: 4203,
    drawDate: 'Mon, 27 Jul 2026',
    winningNumbers: [12, 18, 25, 33, 41, 48],
    additionalNumber: 3,
    group1Prize: 2840110,
    totalJackpotPool: 7473973,
    winningShares: [
      { prizeGroup: 'Group 1', shareAmount: 1420055, numWinningShares: 2, prizeDescription: '6 Winning Numbers' },
      { prizeGroup: 'Group 2', shareAmount: 112340, numWinningShares: 5, prizeDescription: '5 Winning Numbers + Additional' },
      { prizeGroup: 'Group 3', shareAmount: 1780, numWinningShares: 240, prizeDescription: '5 Winning Numbers' },
      { prizeGroup: 'Group 4', shareAmount: 410, numWinningShares: 512, prizeDescription: '4 Winning Numbers + Additional' },
      { prizeGroup: 'Group 5', shareAmount: 50, numWinningShares: 10540, prizeDescription: '4 Winning Numbers' },
      { prizeGroup: 'Group 6', shareAmount: 25, numWinningShares: 15820, prizeDescription: '3 Winning Numbers + Additional' },
      { prizeGroup: 'Group 7', shareAmount: 10, numWinningShares: 171800, prizeDescription: '3 Winning Numbers' },
    ],
    winningOutlets: [
      { outlet: 'Mee Lee Cheong', location: 'Blk 253 Choa Chu Kang Ave 1 #01-08', ticketType: '1 System 7 Entry', isJackpot: true },
      { outlet: 'Singapore Pools Chinatown Branch', location: '101 Upper Cross St #01-01 People\'s Park Ctr', ticketType: '1 QuickPick Ordinary Entry', isJackpot: true },
    ],
  },
  {
    id: '4202',
    drawNo: 4202,
    drawDate: 'Thu, 23 Jul 2026',
    winningNumbers: [3, 14, 21, 28, 37, 44],
    additionalNumber: 19,
    group1Prize: 1150000,
    totalJackpotPool: 3026315,
    winningShares: [
      { prizeGroup: 'Group 1', shareAmount: 1150000, numWinningShares: 1, prizeDescription: '6 Winning Numbers' },
      { prizeGroup: 'Group 2', shareAmount: 85200, numWinningShares: 3, prizeDescription: '5 Winning Numbers + Additional' },
      { prizeGroup: 'Group 3', shareAmount: 1390, numWinningShares: 180, prizeDescription: '5 Winning Numbers' },
      { prizeGroup: 'Group 4', shareAmount: 380, numWinningShares: 460, prizeDescription: '4 Winning Numbers + Additional' },
      { prizeGroup: 'Group 5', shareAmount: 50, numWinningShares: 9210, prizeDescription: '4 Winning Numbers' },
      { prizeGroup: 'Group 6', shareAmount: 25, numWinningShares: 13950, prizeDescription: '3 Winning Numbers + Additional' },
      { prizeGroup: 'Group 7', shareAmount: 10, numWinningShares: 148900, prizeDescription: '3 Winning Numbers' },
    ],
    winningOutlets: [
      { outlet: 'Fong Soon Agency', location: 'Blk 283 Bishan St 22 #01-187', ticketType: '1 System 8 Entry', isJackpot: true },
    ],
  },
  {
    id: '4201',
    drawNo: 4201,
    drawDate: 'Mon, 20 Jul 2026',
    winningNumbers: [8, 15, 22, 29, 31, 45],
    additionalNumber: 2,
    group1Prize: 5240890,
    totalJackpotPool: 13791815,
    winningShares: [
      { prizeGroup: 'Group 1', shareAmount: 2620445, numWinningShares: 2, prizeDescription: '6 Winning Numbers' },
      { prizeGroup: 'Group 2', shareAmount: 145800, numWinningShares: 8, prizeDescription: '5 Winning Numbers + Additional' },
      { prizeGroup: 'Group 3', shareAmount: 2150, numWinningShares: 310, prizeDescription: '5 Winning Numbers' },
      { prizeGroup: 'Group 4', shareAmount: 490, numWinningShares: 720, prizeDescription: '4 Winning Numbers + Additional' },
      { prizeGroup: 'Group 5', shareAmount: 50, numWinningShares: 15400, prizeDescription: '4 Winning Numbers' },
      { prizeGroup: 'Group 6', shareAmount: 25, numWinningShares: 24300, prizeDescription: '3 Winning Numbers + Additional' },
      { prizeGroup: 'Group 7', shareAmount: 10, numWinningShares: 265000, prizeDescription: '3 Winning Numbers' },
    ],
    winningOutlets: [
      { outlet: '7-Eleven Bedok Reservoir Rd', location: 'Blk 744 Bedok Reservoir Rd #01-3047', ticketType: '1 QuickPick System 7 Entry', isJackpot: true },
      { outlet: 'Singapore Pools Account Betting Service', location: 'Online Platform', ticketType: '1 System 9 Entry', isJackpot: true },
    ],
  },
  {
    id: '4200',
    drawNo: 4200,
    drawDate: 'Thu, 16 Jul 2026',
    winningNumbers: [1, 10, 17, 26, 38, 49],
    additionalNumber: 24,
    group1Prize: 1210400,
    totalJackpotPool: 3185263,
    winningShares: [
      { prizeGroup: 'Group 1', shareAmount: null, numWinningShares: null, prizeDescription: '6 Winning Numbers (Snowballed)' },
      { prizeGroup: 'Group 2', shareAmount: 64100, numWinningShares: 3, prizeDescription: '5 Winning Numbers + Additional' },
      { prizeGroup: 'Group 3', shareAmount: 1280, numWinningShares: 165, prizeDescription: '5 Winning Numbers' },
      { prizeGroup: 'Group 4', shareAmount: 360, numWinningShares: 420, prizeDescription: '4 Winning Numbers + Additional' },
      { prizeGroup: 'Group 5', shareAmount: 50, numWinningShares: 8900, prizeDescription: '4 Winning Numbers' },
      { prizeGroup: 'Group 6', shareAmount: 25, numWinningShares: 12800, prizeDescription: '3 Winning Numbers + Additional' },
      { prizeGroup: 'Group 7', shareAmount: 10, numWinningShares: 141000, prizeDescription: '3 Winning Numbers' },
    ],
  },
];

export const NEXT_DRAW_INFO = {
  drawNo: 4206,
  date: 'Fri, 07 Aug 2026 , 9.30pm',
  estimatedJackpot: 5000000,
  specialPromoName: 'National Day Draw 2026',
  promoBannerUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKqJ7h9AWMHKnEU4AFOtPTMciSRmPqQawNptM4gHbstMlrWRcD3M6mfLoKTF_k4i07e0VRiAN0MyKgUbmAPArLkSAJX437zKNfm4hiybk1eE29qs1oLU704ScAyYq-O1F5tUqnxadprP3_nGtLjlsGnWA57clsOFbdnBGKT6hku1tqsTHi39fM9z5YkjBNRiSfI-pxu05mwwc4mSBhiAp4GdhJA43umjHNeX4q-PoZcl217lkUnB7vOQ',
};
