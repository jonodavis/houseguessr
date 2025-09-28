interface WelcomeScreenProps {
  onStartGame: () => void;
  housesAvailable: boolean;
}

export function WelcomeScreen({
  onStartGame,
  housesAvailable,
}: WelcomeScreenProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <div className="text-center">
        <div className="mb-8">
          <div className="text-6xl mb-4">🏠</div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            Welcome to HouseGuessr!
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Test your knowledge of New Zealand house prices in this fun guessing
            game.
          </p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-6 mb-8">
          <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-200 mb-4">
            How to Play
          </h3>
          <div className="text-left space-y-3 text-gray-700 dark:text-gray-300">
            <div className="flex items-start gap-3">
              <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mt-0.5">
                1
              </span>
              <p>Look at photos and details of a New Zealand house</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mt-0.5">
                2
              </span>
              <p>Guess the actual selling price</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mt-0.5">
                3
              </span>
              <p>Earn points based on how close your guess is</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mt-0.5">
                4
              </span>
              <p>Play 5 rounds and see your total score!</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {housesAvailable ? (
            <button
              onClick={onStartGame}
              className="w-full py-4 px-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              🚀 Start Game
            </button>
          ) : (
            <div className="text-center">
              <p className="text-red-600 dark:text-red-400 mb-4">
                No houses available. Please check the database connection.
              </p>
              <button
                onClick={onStartGame}
                disabled
                className="w-full py-4 px-8 bg-gray-400 text-white font-semibold text-lg rounded-lg cursor-not-allowed"
              >
                Start Game (Unavailable)
              </button>
            </div>
          )}

          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p>🎯 Perfect guess = 10,000 points</p>
            <p>📍 All houses are from real New Zealand sales</p>
          </div>
        </div>
      </div>
    </div>
  );
}
