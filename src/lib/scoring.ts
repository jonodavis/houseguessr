/**
 * Scoring system for HouseGuessr game
 * Points are awarded based on how close the guess is to the actual price
 */

export interface ScoreResult {
  points: number;
  percentageError: number;
  accuracyTier: string;
}

/**
 * Calculate score based on guess accuracy
 * @param actualPrice - The actual house price in cents
 * @param guessPrice - The player's guess in cents
 * @returns ScoreResult with points, error percentage, and accuracy tier
 */
export function calculateScore(
  actualPrice: number,
  guessPrice: number,
): ScoreResult {
  // Calculate percentage error
  const percentageError =
    Math.abs((guessPrice - actualPrice) / actualPrice) * 100;

  let points: number;
  let accuracyTier: string;

  // Scoring tiers based on percentage accuracy - more gradual falloff
  if (percentageError === 0) {
    points = 10000;
    accuracyTier = "Perfect";
  } else if (percentageError <= 2) {
    points = 9500;
    accuracyTier = "Excellent";
  } else if (percentageError <= 5) {
    points = 9000;
    accuracyTier = "Outstanding";
  } else if (percentageError <= 10) {
    points = 8500;
    accuracyTier = "Great";
  } else if (percentageError <= 15) {
    points = 8000;
    accuracyTier = "Very Good";
  } else if (percentageError <= 20) {
    points = 7500;
    accuracyTier = "Good";
  } else if (percentageError <= 30) {
    points = 7000;
    accuracyTier = "Pretty Good";
  } else if (percentageError <= 40) {
    points = 6500;
    accuracyTier = "Fair";
  } else if (percentageError <= 50) {
    points = 6000;
    accuracyTier = "Okay";
  } else if (percentageError <= 60) {
    points = 5500;
    accuracyTier = "Not Bad";
  } else if (percentageError <= 75) {
    points = 5000;
    accuracyTier = "Could Be Better";
  } else if (percentageError <= 100) {
    points = 4500;
    accuracyTier = "Room for Improvement";
  } else if (percentageError <= 150) {
    points = 4000;
    accuracyTier = "Try Again";
  } else if (percentageError <= 200) {
    points = 3500;
    accuracyTier = "Wild Guess";
  } else {
    points = 3000;
    accuracyTier = "Way Off";
  }

  return {
    points,
    percentageError,
    accuracyTier,
  };
}

/**
 * Format price in NZD currency
 * @param priceInCents - Price in cents
 * @returns Formatted price string
 */
export function formatPrice(priceInCents: number): string {
  const dollars = priceInCents / 100;
  return new Intl.NumberFormat("en-NZ", {
    style: "currency",
    currency: "NZD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(dollars);
}

/**
 * Convert NZD dollar amount to cents
 * @param dollars - Dollar amount
 * @returns Amount in cents
 */
export function dollarsToCents(dollars: number): number {
  return Math.round(dollars * 100);
}

/**
 * Convert cents to NZD dollars
 * @param cents - Amount in cents
 * @returns Dollar amount
 */
export function centsToDollars(cents: number): number {
  return cents / 100;
}

/**
 * Calculate total game score
 * @param roundScores - Array of individual round scores
 * @returns Total score and average percentage error
 */
export function calculateGameScore(roundScores: ScoreResult[]): {
  totalScore: number;
  averagePercentageError: number;
  bestRound: ScoreResult | null;
  worstRound: ScoreResult | null;
} {
  if (roundScores.length === 0) {
    return {
      totalScore: 0,
      averagePercentageError: 0,
      bestRound: null,
      worstRound: null,
    };
  }

  const totalScore = roundScores.reduce((sum, round) => sum + round.points, 0);
  const averagePercentageError =
    roundScores.reduce((sum, round) => sum + round.percentageError, 0) /
    roundScores.length;

  const bestRound = roundScores.reduce((best, current) =>
    current.points > best.points ? current : best,
  );

  const worstRound = roundScores.reduce((worst, current) =>
    current.points < worst.points ? current : worst,
  );

  return {
    totalScore,
    averagePercentageError,
    bestRound,
    worstRound,
  };
}
