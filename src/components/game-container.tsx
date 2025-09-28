"use client";

import { useState } from "react";
import { useGameState } from "@/lib/game-state";
import { getNewGameHouses } from "@/lib/server-actions";
import type { HouseWithImages } from "@/lib/types";
import { WelcomeScreen } from "./welcome-screen";
import { GameRound } from "./game-round";
import { RoundResults } from "./round-results";
import { FinalResults } from "./final-results";

interface GameContainerProps {
  initialHouses: HouseWithImages[];
}

export function GameContainer({ initialHouses }: GameContainerProps) {
  const {
    gameState,
    initializeGame,
    submitGuess,
    nextRound,
    resetGame,
    getGameStatus,
    getCurrentRound,
    getGameStats,
    isCurrentRoundCompleted,
  } = useGameState();

  const [isLoading, setIsLoading] = useState(false);
  const gameStatus = getGameStatus();

  const handleStartGame = async () => {
    if (initialHouses.length > 0) {
      initializeGame(initialHouses);
    } else {
      // Fallback: fetch new houses if none provided
      setIsLoading(true);
      try {
        const houses = await getNewGameHouses();
        initializeGame(houses);
      } catch (error) {
        console.error("Failed to start game:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleNewGame = async () => {
    setIsLoading(true);
    try {
      const houses = await getNewGameHouses();
      resetGame();
      initializeGame(houses);
    } catch (error) {
      console.error("Failed to start new game:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitGuess = (guessInDollars: number) => {
    const guessInCents = Math.round(guessInDollars * 100);
    submitGuess(guessInCents);
  };

  const handleNextRound = () => {
    nextRound();
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">
            Loading new houses...
          </p>
        </div>
      </div>
    );
  }

  // Welcome screen - game not started
  if (gameStatus === "not-started") {
    return (
      <WelcomeScreen
        onStartGame={handleStartGame}
        housesAvailable={initialHouses.length > 0}
      />
    );
  }

  // Game completed - show final results
  if (gameStatus === "completed") {
    const gameStats = getGameStats();
    return (
      <FinalResults
        gameStats={gameStats}
        rounds={gameState.rounds}
        onNewGame={handleNewGame}
      />
    );
  }

  // Game in progress
  const currentRound = getCurrentRound();
  const isRoundCompleted = isCurrentRoundCompleted();

  if (!currentRound) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <div className="text-center">
          <p className="text-red-600">Error: No current round found</p>
          <button
            onClick={handleNewGame}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start New Game
          </button>
        </div>
      </div>
    );
  }

  // Show round results after guess is submitted
  if (isRoundCompleted) {
    const isLastRound =
      gameState.currentRoundIndex >= gameState.rounds.length - 1;

    return (
      <RoundResults
        round={currentRound}
        roundNumber={gameState.currentRoundIndex + 1}
        totalRounds={gameState.rounds.length}
        onNextRound={isLastRound ? () => nextRound() : handleNextRound}
        isLastRound={isLastRound}
      />
    );
  }

  // Show current round
  return (
    <GameRound
      round={currentRound}
      roundNumber={gameState.currentRoundIndex + 1}
      totalRounds={gameState.rounds.length}
      onSubmitGuess={handleSubmitGuess}
    />
  );
}
