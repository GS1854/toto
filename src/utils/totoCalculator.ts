import { TotoDraw, BetType, BetOptionCategory, BoardSelection, BoardCalculationResult, TierWinDetail, OverallPrizeResult } from '../types';
import { BET_TYPES } from '../data/totoData';

/**
 * Generate all combinations of k items from array arr
 */
function getCombinations<T>(arr: T[], k: number): T[][] {
  if (k === 0) return [[]];
  if (arr.length < k) return [];
  const head = arr[0];
  const tail = arr.slice(1);
  const withHead = getCombinations(tail, k - 1).map(c => [head, ...c]);
  const withoutHead = getCombinations(tail, k);
  return [...withHead, ...withoutHead];
}

/**
 * Evaluate a single 6-number combination against winning numbers & additional number
 */
function evaluateCombination(
  combo: number[],
  winningNumbers: number[],
  additionalNumber: number
): { tier: string; mainMatches: number; hasAdd: boolean } | null {
  const mainMatches = combo.filter(n => winningNumbers.includes(n)).length;
  const hasAdd = combo.includes(additionalNumber);

  if (mainMatches === 6) return { tier: 'Group 1', mainMatches, hasAdd };
  if (mainMatches === 5 && hasAdd) return { tier: 'Group 2', mainMatches, hasAdd };
  if (mainMatches === 5 && !hasAdd) return { tier: 'Group 3', mainMatches, hasAdd };
  if (mainMatches === 4 && hasAdd) return { tier: 'Group 4', mainMatches, hasAdd };
  if (mainMatches === 4 && !hasAdd) return { tier: 'Group 5', mainMatches, hasAdd };
  if (mainMatches === 3 && hasAdd) return { tier: 'Group 6', mainMatches, hasAdd };
  if (mainMatches === 3 && !hasAdd) return { tier: 'Group 7', mainMatches, hasAdd };

  return null;
}

/**
 * Get unit prize amount for a prize group based on draw
 */
export function getPrizeGroupAmount(draw: TotoDraw, groupName: string): number {
  const share = draw.winningShares.find(s => s.prizeGroup.toLowerCase() === groupName.toLowerCase());
  if (share && share.shareAmount !== null) {
    return share.shareAmount;
  }
  // Fallbacks if draw had no winner or null
  switch (groupName) {
    case 'Group 1': return draw.group1Prize || 1000000;
    case 'Group 2': return 80000;
    case 'Group 3': return 1500;
    case 'Group 4': return 400;
    case 'Group 5': return 50;
    case 'Group 6': return 25;
    case 'Group 7': return 10;
    default: return 0;
  }
}

export function calculateBoardPrizes(
  board: BoardSelection,
  draw: TotoDraw
): BoardCalculationResult {
  const selectedNumbers = [...board.numbers].sort((a, b) => a - b);
  const matchedMainNumbers = selectedNumbers.filter(n => draw.winningNumbers.includes(n));
  const matchedAdditional = selectedNumbers.includes(draw.additionalNumber);

  let combinations: number[][] = [];

  if (board.betType === 'systemRoll') {
    // 5 numbers selected, the 6th number is each of the remaining numbers
    const remainingNumbers: number[] = [];
    const maxRoll = Math.max(49, ...draw.winningNumbers, draw.additionalNumber || 49);
    for (let i = 1; i <= maxRoll; i++) {
      if (!selectedNumbers.includes(i)) {
        remainingNumbers.push(i);
      }
    }
    combinations = remainingNumbers.map(rollNum => [...selectedNumbers, rollNum]);
  } else {
    // Ordinary or System 7-12
    const numbersCount = BET_TYPES[board.betType].numbersCount;
    if (selectedNumbers.length >= 6) {
      combinations = getCombinations(selectedNumbers.slice(0, numbersCount), 6);
    }
  }

  const counts: Record<string, number> = {
    'Group 1': 0,
    'Group 2': 0,
    'Group 3': 0,
    'Group 4': 0,
    'Group 5': 0,
    'Group 6': 0,
    'Group 7': 0,
  };

  combinations.forEach(combo => {
    const res = evaluateCombination(combo, draw.winningNumbers, draw.additionalNumber);
    if (res) {
      counts[res.tier] = (counts[res.tier] || 0) + 1;
    }
  });

  const tierMeta: Record<string, { name: string; desc: string; match: string }> = {
    'Group 1': { name: '头奖 Group 1', desc: '6 Winning Numbers', match: 'Match 6' },
    'Group 2': { name: '二奖 Group 2', desc: '5 Winning Numbers + Additional Number', match: 'Match 5 + Add' },
    'Group 3': { name: '三奖 Group 3', desc: '5 Winning Numbers', match: 'Match 5' },
    'Group 4': { name: '四奖 Group 4', desc: '4 Winning Numbers + Additional Number', match: 'Match 4 + Add' },
    'Group 5': { name: '五奖 Group 5', desc: '4 Winning Numbers', match: 'Match 4 ($50 fixed)' },
    'Group 6': { name: '六奖 Group 6', desc: '3 Winning Numbers + Additional Number', match: 'Match 3 + Add ($25 fixed)' },
    'Group 7': { name: '七奖 Group 7', desc: '3 Winning Numbers', match: 'Match 3 ($10 fixed)' },
  };

  const tierWins: TierWinDetail[] = [];
  let boardPrizeTotal = 0;

  for (const [tier, count] of Object.entries(counts)) {
    if (count > 0) {
      const unitPrize = getPrizeGroupAmount(draw, tier);
      const totalPrize = count * unitPrize;
      boardPrizeTotal += totalPrize;
      tierWins.push({
        tier,
        tierName: tierMeta[tier]?.name || tier,
        description: tierMeta[tier]?.desc || '',
        matchRequirement: tierMeta[tier]?.match || '',
        count,
        unitPrize,
        totalPrize,
      });
    }
  }

  const cost = BET_TYPES[board.betType].cost;

  return {
    boardId: board.id,
    boardLabel: board.label,
    betType: board.betType,
    selectedNumbers,
    matchedMainNumbers,
    matchedAdditional,
    totalCombinations: combinations.length,
    cost,
    boardPrizeTotal,
    tierWins,
  };
}

export function calculateOverallPrizes(
  boards: BoardSelection[],
  draw: TotoDraw,
  category: BetOptionCategory,
  groupShares: number = 10,
  itotoUnits: number = 1
): OverallPrizeResult {
  const boardResults = boards.map(b => calculateBoardPrizes(b, draw));
  
  let totalBetCost = boardResults.reduce((acc, b) => acc + b.cost, 0);
  let totalPrizeWon = boardResults.reduce((acc, b) => acc + b.boardPrizeTotal, 0);
  const totalWinningCombinations = boardResults.reduce(
    (acc, b) => acc + b.tierWins.reduce((tAcc, t) => tAcc + t.count, 0),
    0
  );

  let sharesSplit: number | undefined;
  let userSharePrize: number | undefined;
  let userShareCost: number | undefined;

  if (category === 'itoto') {
    // iTOTO: 1 unit is 1/28th share of System 12
    totalBetCost = itotoUnits * 33;
    sharesSplit = 28;
    userShareCost = totalBetCost;
    userSharePrize = (totalPrizeWon / 28) * itotoUnits;
  } else if (category === 'groupToto') {
    sharesSplit = groupShares;
    userShareCost = totalBetCost / groupShares;
    userSharePrize = totalPrizeWon / groupShares;
  }

  const netProfitLoss = userSharePrize !== undefined && userShareCost !== undefined
    ? userSharePrize - userShareCost
    : totalPrizeWon - totalBetCost;

  return {
    drawId: draw.id,
    drawNo: draw.drawNo,
    drawDate: draw.drawDate,
    category,
    boards: boardResults,
    totalBetCost,
    totalPrizeWon,
    netProfitLoss,
    totalWinningCombinations,
    sharesSplit,
    userSharePrize,
    userShareCost,
  };
}
