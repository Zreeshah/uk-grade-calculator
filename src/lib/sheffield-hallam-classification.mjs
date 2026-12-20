// Sheffield Hallam Regulation 10.4, standard honours, current 120-credit method.
const creditsPerLevel = 120;
const scale = 4 * creditsPerLevel; // common denominator for both methods in hundredths
const bands = [
 { minimum: 70, label: "First", borderline: [6801, 6999] },
 { minimum: 60, label: "2:1", borderline: [5801, 5999] },
 { minimum: 50, label: "2:2", borderline: [4801, 4999] },
 { minimum: 40, label: "Third" },
];

/** @param {number} mark */
function markUnits(mark) {
 const units = Math.round(mark * 100);
 return Number.isFinite(mark) && mark >= 0 && mark <= 100 && Math.abs(mark * 100 - units) < 1e-8 ? units : null;
}

/** @param {number} points @param {{mark: number, credits: number}[]} modules */
function assess(points, modules) {
 for (const [rank, band] of bands.entries()) {
  if (points >= band.minimum * 100 * scale) return { rank, label: band.label, borderline: false };
  if (band.borderline && points >= band.borderline[0] * scale && points <= band.borderline[1] * scale
   && modules.reduce((sum, row) => sum + (row.mark >= band.minimum * 100 ? row.credits : 0), 0) >= 60) {
   return { rank, label: band.label, borderline: true };
  }
 }
 return { rank: 4, label: "Below Third-class threshold", borderline: false };
}

/**
 * @param {number} levelFiveAverage
 * @param {{mark: number, credits: number}[]} levelSixModules
 */
export function calculateSheffieldHallam(levelFiveAverage, levelSixModules) {
 const levelFive = markUnits(levelFiveAverage);
 if (levelFive === null) return { error: "Enter a Level 5 average from 0 to 100, with up to two decimal places." };

 const modules = [];
 for (const row of levelSixModules) {
  const mark = markUnits(row.mark);
  if (mark === null || !Number.isInteger(row.credits) || row.credits < 1 || row.credits > creditsPerLevel) {
   return { error: "Use marks from 0 to 100 (up to two decimal places) and whole credits from 1 to 120." };
  }
  modules.push({ mark, credits: row.credits });
 }
 const total = modules.reduce((sum, row) => sum + row.credits, 0);
 if (total !== creditsPerLevel) return { error: `Enter all 120 marked Level 6 credits. Currently entered: ${total}.` };

 const weighted = modules.reduce((sum, row) => sum + row.mark * row.credits, 0);
 const methodOnePoints = levelFive * creditsPerLevel + 3 * weighted;
 const methodTwoPoints = 4 * weighted;
 /** @param {number} points */
 const method = (points) => {
  const exact = assess(points, modules);
  // Don't guess how the board handles extra decimal places near a published boundary.
  const lower = assess(Math.floor(points / scale) * scale, modules);
  const upper = assess(Math.ceil(points / scale) * scale, modules);
  return {
   average: points / (100 * scale),
   ...exact,
   needsBoardCheck: exact.rank !== lower.rank || exact.rank !== upper.rank,
  };
 };
 const methodOne = method(methodOnePoints);
 const methodTwo = method(methodTwoPoints);
 const bestMethod = methodOne.rank < methodTwo.rank
  || (methodOne.rank === methodTwo.rank && methodOnePoints >= methodTwoPoints) ? 1 : 2;
 const best = bestMethod === 1 ? methodOne : methodTwo;
 const needsBoardCheck = best.needsBoardCheck
  || [methodOnePoints, methodTwoPoints].some((points) => assess(Math.ceil(points / scale) * scale, modules).rank < best.rank);
 const creditProfile = [70, 60, 50].map((threshold) => ({
  threshold,
  credits: modules.reduce((sum, row) => sum + (row.mark >= threshold * 100 ? row.credits : 0), 0),
 }));
 return { methodOne, methodTwo, bestMethod, best, needsBoardCheck, creditProfile };
}
