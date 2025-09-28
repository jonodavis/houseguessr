"use server";

import { getRandomHouses } from "./house-data";
import type { HouseWithImages } from "./types";

/**
 * Server action to get houses for a new game
 * This function runs on the server and can be called from client components
 */
export async function getGameHouses(): Promise<HouseWithImages[]> {
  return await getRandomHouses(5);
}

/**
 * Server action to refresh houses (get a new set)
 */
export async function getNewGameHouses(): Promise<HouseWithImages[]> {
  return await getRandomHouses(5);
}
