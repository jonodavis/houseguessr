import type { GameRound } from "@/lib/types";
import { formatPrice } from "@/lib/scoring";
import { HouseDetails } from "./house-details";
import { ScoreDisplay } from "./score-display";
import { ProgressBar } from "./progress-bar";

interface RoundResultsProps {
  round: GameRound;
  roundNumber: number;
  totalRounds: number;
  onNextRound: () => void;
  isLastRound: boolean;
}

export function RoundResults({
  round,
  roundNumber,
  totalRounds,
  onNextRound,
  isLastRound,
}: RoundResultsProps) {
  const { house, playerGuess, scoreResult } = round;

  if (!playerGuess || !scoreResult) {
    return (
      <div className="text-center p-8">
        <p className="text-red-600">Error: Round results not available</p>
      </div>
    );
  }

  const actualPrice = house.price;
  const difference = playerGuess - actualPrice;
  const isOverEstimate = difference > 0;

  const getAccuracyColor = (tier: string) => {
    switch (tier) {
      case "Perfect":
        return "text-purple-600 dark:text-purple-400";
      case "Excellent":
        return "text-green-600 dark:text-green-400";
      case "Outstanding":
        return "text-blue-600 dark:text-blue-400";
      case "Great":
        return "text-teal-600 dark:text-teal-400";
      case "Very Good":
        return "text-cyan-600 dark:text-cyan-400";
      case "Good":
        return "text-emerald-600 dark:text-emerald-400";
      case "Fair":
        return "text-yellow-600 dark:text-yellow-400";
      case "Okay":
        return "text-orange-600 dark:text-orange-400";
      case "Poor":
        return "text-red-600 dark:text-red-400";
      case "Very Poor":
        return "text-red-700 dark:text-red-500";
      case "Way Off":
        return "text-red-800 dark:text-red-600";
      default:
        return "text-gray-600 dark:text-gray-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <ProgressBar current={roundNumber} total={totalRounds} />

      {/* Round Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Round {roundNumber} Results
        </h2>
      </div>

      {/* Score Display */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/30 dark:to-green-900/30 rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="text-center">
            <ScoreDisplay
              score={scoreResult.points}
              label="Points Earned"
              size="lg"
              variant="success"
            />
          </div>

          <div className="text-center">
            <div
              className={`text-2xl font-bold ${getAccuracyColor(scoreResult.accuracyTier)}`}
            >
              {scoreResult.accuracyTier}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Accuracy Rating
            </div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800 dark:text-white">
              {scoreResult.percentageError.toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Error Rate
            </div>
          </div>
        </div>
      </div>

      {/* Price Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Your Guess */}
        <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="text-center">
            <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
              {formatPrice(playerGuess)}
            </div>
            <div className="text-sm text-blue-700 dark:text-blue-300">
              Your Guess
            </div>
          </div>
        </div>

        {/* Actual Price */}
        <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="text-center">
            <div className="text-xl font-bold text-green-600 dark:text-green-400">
              {formatPrice(actualPrice)}
            </div>
            <div className="text-sm text-green-700 dark:text-green-300">
              Actual Price
            </div>
          </div>
        </div>

        {/* Difference */}
        <div
          className={`rounded-lg p-4 ${
            isOverEstimate
              ? "bg-orange-50 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800"
              : "bg-purple-50 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800"
          }`}
        >
          <div className="text-center">
            <div
              className={`text-xl font-bold ${
                isOverEstimate
                  ? "text-orange-600 dark:text-orange-400"
                  : "text-purple-600 dark:text-purple-400"
              }`}
            >
              {isOverEstimate ? "+" : ""}
              {formatPrice(Math.abs(difference))}
            </div>
            <div
              className={`text-sm ${
                isOverEstimate
                  ? "text-orange-700 dark:text-orange-300"
                  : "text-purple-700 dark:text-purple-300"
              }`}
            >
              {isOverEstimate ? "Over Estimate" : "Under Estimate"}
            </div>
          </div>
        </div>
      </div>

      {/* House Details with Price Revealed */}
      <HouseDetails house={house} showPrice={true} />

      {/* Continue Button */}
      <div className="text-center">
        <button
          onClick={onNextRound}
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
        >
          {isLastRound ? "🏆 View Final Results" : "➡️ Next Round"}
        </button>
      </div>

      {/* Encouragement Message */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
        <div className="text-center text-gray-600 dark:text-gray-300">
          {scoreResult.points >= 4000 && (
            <p>🎉 Excellent guess! You have a great eye for property values!</p>
          )}
          {scoreResult.points >= 3000 && scoreResult.points < 4000 && (
            <p>
              👍 Great job! You&apos;re getting the hang of New Zealand house prices!
            </p>
          )}
          {scoreResult.points >= 2000 && scoreResult.points < 3000 && (
            <p>
              👌 Not bad! Property pricing can be tricky, but you&apos;re learning!
            </p>
          )}
          {scoreResult.points < 2000 && (
            <p>
              🤔 Property values can be surprising! Each house teaches us
              something new.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
