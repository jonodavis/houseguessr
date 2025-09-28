import type { ScoreResult } from "./scoring";

export interface House {
  id: number;
  address: string;
  suburb: string;
  city: string;
  region: string;
  price: number; // in cents
  bedrooms: number | null;
  bathrooms: number | null;
  landSize: number | null; // in square meters
  floorArea: number | null; // in square meters
  propertyType: string;
  yearBuilt: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface HouseImage {
  id: number;
  houseId: number;
  imageUrl: string;
  imageOrder: number;
  altText: string | null;
}

export interface HouseWithImages extends House {
  images: HouseImage[];
}

export interface GameRound {
  house: HouseWithImages;
  playerGuess: number | null; // in cents
  scoreResult: ScoreResult | null;
  completed: boolean;
}

export interface GameState {
  rounds: GameRound[];
  currentRoundIndex: number;
  gameCompleted: boolean;
  gameStartedAt: Date | null;
  gameCompletedAt: Date | null;
}

export type GameStatus = "not-started" | "in-progress" | "completed";

export interface GameStats {
  totalScore: number;
  averagePercentageError: number;
  bestRound: ScoreResult | null;
  worstRound: ScoreResult | null;
  totalTimeTaken: number; // in milliseconds
}
