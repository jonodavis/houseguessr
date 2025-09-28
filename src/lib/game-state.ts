import { useState, useCallback } from "react";
import type {
  GameState,
  GameRound,
  HouseWithImages,
  GameStatus,
  GameStats,
} from "./types";
import { calculateScore, calculateGameScore } from "./scoring";

/**
 * Custom hook for managing game state
 */
export function useGameState() {
  const [gameState, setGameState] = useState<GameState>({
    rounds: [],
    currentRoundIndex: 0,
    gameCompleted: false,
    gameStartedAt: null,
    gameCompletedAt: null,
  });

  /**
   * Initialize a new game with houses
   */
  const initializeGame = useCallback((houses: HouseWithImages[]) => {
    const rounds: GameRound[] = houses.map((house) => ({
      house,
      playerGuess: null,
      scoreResult: null,
      completed: false,
    }));

    setGameState({
      rounds,
      currentRoundIndex: 0,
      gameCompleted: false,
      gameStartedAt: new Date(),
      gameCompletedAt: null,
    });
  }, []);

  /**
   * Submit a guess for the current round
   */
  const submitGuess = useCallback((guessInCents: number) => {
    setGameState((prevState) => {
      const newRounds = [...prevState.rounds];
      const currentRound = newRounds[prevState.currentRoundIndex];

      if (!currentRound || currentRound.completed) {
        return prevState;
      }

      // Calculate score
      const scoreResult = calculateScore(
        currentRound.house.price,
        guessInCents,
      );

      // Update current round
      newRounds[prevState.currentRoundIndex] = {
        ...currentRound,
        playerGuess: guessInCents,
        scoreResult,
        completed: true,
      };

      return {
        ...prevState,
        rounds: newRounds,
      };
    });
  }, []);

  /**
   * Move to the next round
   */
  const nextRound = useCallback(() => {
    setGameState((prevState) => {
      const nextRoundIndex = prevState.currentRoundIndex + 1;
      const isGameCompleted = nextRoundIndex >= prevState.rounds.length;

      return {
        ...prevState,
        currentRoundIndex: nextRoundIndex,
        gameCompleted: isGameCompleted,
        gameCompletedAt: isGameCompleted ? new Date() : null,
      };
    });
  }, []);

  /**
   * Reset the game
   */
  const resetGame = useCallback(() => {
    setGameState({
      rounds: [],
      currentRoundIndex: 0,
      gameCompleted: false,
      gameStartedAt: null,
      gameCompletedAt: null,
    });
  }, []);

  /**
   * Get current game status
   */
  const getGameStatus = useCallback((): GameStatus => {
    if (gameState.rounds.length === 0) return "not-started";
    if (gameState.gameCompleted) return "completed";
    return "in-progress";
  }, [gameState]);

  /**
   * Get current round
   */
  const getCurrentRound = useCallback((): GameRound | null => {
    if (gameState.currentRoundIndex >= gameState.rounds.length) {
      return null;
    }
    return gameState.rounds[gameState.currentRoundIndex];
  }, [gameState]);

  /**
   * Get game statistics
   */
  const getGameStats = useCallback((): GameStats | null => {
    const completedRounds = gameState.rounds.filter(
      (round) => round.completed && round.scoreResult,
    );

    if (completedRounds.length === 0) {
      return null;
    }

    const scoreResults = completedRounds.map((round) => round.scoreResult!);
    const gameScore = calculateGameScore(scoreResults);

    let totalTimeTaken = 0;
    if (gameState.gameStartedAt && gameState.gameCompletedAt) {
      totalTimeTaken =
        gameState.gameCompletedAt.getTime() - gameState.gameStartedAt.getTime();
    }

    return {
      ...gameScore,
      totalTimeTaken,
    };
  }, [gameState]);

  /**
   * Check if current round is completed
   */
  const isCurrentRoundCompleted = useCallback((): boolean => {
    const currentRound = getCurrentRound();
    return currentRound ? currentRound.completed : false;
  }, [getCurrentRound]);

  /**
   * Check if all rounds are completed
   */
  const areAllRoundsCompleted = useCallback((): boolean => {
    return (
      gameState.rounds.length > 0 &&
      gameState.rounds.every((round) => round.completed)
    );
  }, [gameState.rounds]);

  return {
    gameState,
    initializeGame,
    submitGuess,
    nextRound,
    resetGame,
    getGameStatus,
    getCurrentRound,
    getGameStats,
    isCurrentRoundCompleted,
    areAllRoundsCompleted,
  };
}
