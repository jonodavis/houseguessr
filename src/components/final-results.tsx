import type { GameStats, GameRound } from "@/lib/types";
import { formatPrice } from "@/lib/scoring";

interface FinalResultsProps {
  gameStats: GameStats | null;
  rounds: GameRound[];
  onNewGame: () => void;
}

export function FinalResults({
  gameStats,
  rounds,
  onNewGame,
}: FinalResultsProps) {
  if (!gameStats) {
    return (
      <div className="text-center p-8">
        <p className="text-red-600">Error: Game statistics not available</p>
        <button
          onClick={onNewGame}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Start New Game
        </button>
      </div>
    );
  }

  const getScoreRating = (score: number) => {
    if (score >= 40000)
      return { text: "Property Genius! 🏆", color: "text-purple-600" };
    if (score >= 35000)
      return { text: "Real Estate Expert! 🥇", color: "text-yellow-600" };
    if (score >= 30000)
      return { text: "House Price Pro! 🥈", color: "text-gray-600" };
    if (score >= 25000)
      return { text: "Property Savvy! 🥉", color: "text-orange-600" };
    if (score >= 20000)
      return { text: "Good Guesser! 👍", color: "text-blue-600" };
    if (score >= 15000)
      return { text: "Getting There! 📈", color: "text-green-600" };
    if (score >= 10000)
      return { text: "Keep Learning! 🤔", color: "text-teal-600" };
    return { text: "Property Prices are Tricky! 🏠", color: "text-gray-600" };
  };

  const scoreRating = getScoreRating(gameStats.totalScore);

  const formatTime = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    }
    return `${seconds}s`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
          Game Complete!
        </h2>
        <div className={`text-2xl font-semibold ${scoreRating.color} mb-2`}>
          {scoreRating.text}
        </div>
      </div>

      {/* Final Score Card */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-lg p-8 text-white text-center">
        <div className="text-5xl font-bold mb-2">
          {gameStats.totalScore.toLocaleString()}
        </div>
        <div className="text-xl opacity-90">Total Points</div>
        <div className="text-sm opacity-75 mt-2">
          Average Error: {gameStats.averagePercentageError.toFixed(1)}%
        </div>
        {gameStats.totalTimeTaken > 0 && (
          <div className="text-sm opacity-75 mt-1">
            Total Time: {formatTime(gameStats.totalTimeTaken)}
          </div>
        )}
      </div>

      {/* Round Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
          Round Breakdown
        </h3>

        <div className="space-y-4">
          {rounds.map((round, index) => (
            <div
              key={round.house.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Round Info */}
                <div className="flex-1">
                  <div className="font-semibold text-gray-800 dark:text-white">
                    Round {index + 1}: {round.house.address}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {round.house.suburb}, {round.house.city}
                  </div>
                </div>

                {/* Prices */}
                <div className="flex flex-col md:flex-row gap-4 text-sm">
                  <div className="text-center">
                    <div className="font-medium text-blue-600 dark:text-blue-400">
                      {formatPrice(round.playerGuess || 0)}
                    </div>
                    <div className="text-gray-500">Your Guess</div>
                  </div>

                  <div className="text-center">
                    <div className="font-medium text-green-600 dark:text-green-400">
                      {formatPrice(round.house.price)}
                    </div>
                    <div className="text-gray-500">Actual</div>
                  </div>

                  <div className="text-center">
                    <div className="font-bold text-gray-800 dark:text-white">
                      {round.scoreResult?.points.toLocaleString() || 0}
                    </div>
                    <div className="text-gray-500">Points</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Best and Worst Performance */}
      {gameStats.bestRound && gameStats.worstRound && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
              🎯 Best Round
            </h4>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {gameStats.bestRound.points.toLocaleString()}
              </div>
              <div className="text-sm text-green-700 dark:text-green-300">
                {gameStats.bestRound.accuracyTier} •{" "}
                {gameStats.bestRound.percentageError.toFixed(1)}% error
              </div>
            </div>
          </div>

          <div className="bg-orange-50 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-orange-800 dark:text-orange-200 mb-3">
              🎲 Most Challenging
            </h4>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {gameStats.worstRound.points.toLocaleString()}
              </div>
              <div className="text-sm text-orange-700 dark:text-orange-300">
                {gameStats.worstRound.accuracyTier} •{" "}
                {gameStats.worstRound.percentageError.toFixed(1)}% error
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Results */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 text-center">
          Share Your Results
        </h4>
        <div className="bg-white dark:bg-gray-600 rounded-lg p-4 font-mono text-sm text-center border-2 border-dashed border-gray-300 dark:border-gray-500">
          🏠 HouseGuessr Results 🏠
          <br />
          Score: {gameStats.totalScore.toLocaleString()} points
          <br />
          Average Error: {gameStats.averagePercentageError.toFixed(1)}%<br />
          Rating: {scoreRating.text.replace(/[🏆🥇🥈🥉👍📈🤔🏠]/g, "").trim()}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onNewGame}
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
        >
          🔄 Play Again
        </button>
      </div>

      {/* Fun Fact */}
      <div className="text-center text-gray-600 dark:text-gray-400 text-sm">
        <p>
          💡 Did you know? New Zealand house prices can vary dramatically by
          location, with Auckland typically being the most expensive market!
        </p>
      </div>
    </div>
  );
}
