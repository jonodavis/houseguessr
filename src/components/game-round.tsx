import type { GameRound } from "@/lib/types";
import { HouseImageCarousel } from "./house-image-carousel";
import { HouseDetails } from "./house-details";
import { PriceInput } from "./price-input";
import { ProgressBar } from "./progress-bar";

interface GameRoundProps {
  round: GameRound;
  roundNumber: number;
  totalRounds: number;
  onSubmitGuess: (price: number) => void;
}

export function GameRound({
  round,
  roundNumber,
  totalRounds,
  onSubmitGuess,
}: GameRoundProps) {
  const { house } = round;

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <ProgressBar current={roundNumber} total={totalRounds} />

      {/* Round Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Round {roundNumber} of {totalRounds}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Study the house details and make your best guess!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - House Images */}
        <div className="space-y-4">
          <HouseImageCarousel
            images={house.images}
            houseAddress={house.address}
          />
        </div>

        {/* Right Column - House Details & Price Input */}
        <div className="space-y-6">
          <HouseDetails house={house} showPrice={false} />
          <PriceInput onSubmit={onSubmitGuess} disabled={round.completed} />
        </div>
      </div>

      {/* Help Text */}
      <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <span className="text-yellow-600 dark:text-yellow-400 text-xl mt-0.5">
            💡
          </span>
          <div className="text-sm text-yellow-800 dark:text-yellow-200">
            <p className="font-semibold mb-1">Tips for guessing:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Consider the location - city centers are typically more
                expensive
              </li>
              <li>Look at the property type, size, and condition</li>
              <li>Factor in the number of bedrooms and bathrooms</li>
              <li>Remember these are real New Zealand house prices!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
