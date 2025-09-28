import { db } from "@/db/connection";
import { houses, houseImages } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import type { HouseWithImages, HouseImage } from "./types";

/**
 * Get random houses for a game
 * @param count - Number of houses to fetch (default: 5)
 * @returns Array of houses with their images
 */
export async function getRandomHouses(
  count: number = 5,
): Promise<HouseWithImages[]> {
  try {
    // Get random houses with their images
    const randomHouses = await db
      .select()
      .from(houses)
      .orderBy(sql`RANDOM()`)
      .limit(count);

    // Get images for each house
    const housesWithImages: HouseWithImages[] = await Promise.all(
      randomHouses.map(async (house) => {
        const images = await db
          .select()
          .from(houseImages)
          .where(eq(houseImages.houseId, house.id))
          .orderBy(houseImages.imageOrder);

        return {
          ...house,
          images,
        };
      }),
    );

    return housesWithImages;
  } catch (error) {
    console.error("Error fetching random houses:", error);
    throw new Error("Failed to fetch houses for game");
  }
}

/**
 * Get a specific house by ID with its images
 * @param id - House ID
 * @returns House with images or null if not found
 */
export async function getHouseById(
  id: number,
): Promise<HouseWithImages | null> {
  try {
    const house = await db
      .select()
      .from(houses)
      .where(eq(houses.id, id))
      .limit(1);

    if (house.length === 0) {
      return null;
    }

    const images = await db
      .select()
      .from(houseImages)
      .where(eq(houseImages.houseId, id))
      .orderBy(houseImages.imageOrder);

    return {
      ...house[0],
      images,
    };
  } catch (error) {
    console.error("Error fetching house by ID:", error);
    throw new Error(`Failed to fetch house with ID ${id}`);
  }
}

/**
 * Get all houses with their images (for admin or debugging)
 * @returns Array of all houses with their images
 */
export async function getAllHouses(): Promise<HouseWithImages[]> {
  try {
    const allHouses = await db.select().from(houses);

    const housesWithImages: HouseWithImages[] = await Promise.all(
      allHouses.map(async (house) => {
        const images = await db
          .select()
          .from(houseImages)
          .where(eq(houseImages.houseId, house.id))
          .orderBy(houseImages.imageOrder);

        return {
          ...house,
          images,
        };
      }),
    );

    return housesWithImages;
  } catch (error) {
    console.error("Error fetching all houses:", error);
    throw new Error("Failed to fetch all houses");
  }
}

/**
 * Get houses by region
 * @param region - Region name
 * @param count - Number of houses to fetch (optional)
 * @returns Array of houses with images from the specified region
 */
export async function getHousesByRegion(
  region: string,
  count?: number,
): Promise<HouseWithImages[]> {
  try {
    const baseQuery = db.select().from(houses).where(eq(houses.region, region));
    const regionHouses = count ? await baseQuery.limit(count) : await baseQuery;

    const housesWithImages: HouseWithImages[] = await Promise.all(
      regionHouses.map(async (house) => {
        const images = await db
          .select()
          .from(houseImages)
          .where(eq(houseImages.houseId, house.id))
          .orderBy(houseImages.imageOrder);

        return {
          ...house,
          images,
        };
      }),
    );

    return housesWithImages;
  } catch (error) {
    console.error("Error fetching houses by region:", error);
    throw new Error(`Failed to fetch houses from region ${region}`);
  }
}

/**
 * Get houses within a price range
 * @param minPrice - Minimum price in cents
 * @param maxPrice - Maximum price in cents
 * @param count - Number of houses to fetch (optional)
 * @returns Array of houses with images within the price range
 */
export async function getHousesByPriceRange(
  minPrice: number,
  maxPrice: number,
  count?: number,
): Promise<HouseWithImages[]> {
  try {
    const baseQuery = db
      .select()
      .from(houses)
      .where(
        sql`${houses.price} >= ${minPrice} AND ${houses.price} <= ${maxPrice}`,
      );

    const priceRangeHouses = count
      ? await baseQuery.limit(count)
      : await baseQuery;

    const housesWithImages: HouseWithImages[] = await Promise.all(
      priceRangeHouses.map(async (house) => {
        const images = await db
          .select()
          .from(houseImages)
          .where(eq(houseImages.houseId, house.id))
          .orderBy(houseImages.imageOrder);

        return {
          ...house,
          images,
        };
      }),
    );

    return housesWithImages;
  } catch (error) {
    console.error("Error fetching houses by price range:", error);
    throw new Error(
      `Failed to fetch houses in price range $${minPrice / 100} - $${maxPrice / 100}`,
    );
  }
}

/**
 * Get images for a specific house
 * @param houseId - House ID
 * @returns Array of house images ordered by imageOrder
 */
export async function getHouseImages(houseId: number): Promise<HouseImage[]> {
  try {
    const images = await db
      .select()
      .from(houseImages)
      .where(eq(houseImages.houseId, houseId))
      .orderBy(houseImages.imageOrder);

    return images;
  } catch (error) {
    console.error("Error fetching house images:", error);
    throw new Error(`Failed to fetch images for house with ID ${houseId}`);
  }
}

/**
 * Get database statistics for monitoring
 * @returns Object with house and image counts
 */
export async function getDatabaseStats(): Promise<{
  totalHouses: number;
  totalImages: number;
  averageImagesPerHouse: number;
}> {
  try {
    const [houseCount] = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(houses);

    const [imageCount] = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(houseImages);

    const totalHouses = houseCount.count;
    const totalImages = imageCount.count;
    const averageImagesPerHouse =
      totalHouses > 0 ? totalImages / totalHouses : 0;

    return {
      totalHouses,
      totalImages,
      averageImagesPerHouse: Math.round(averageImagesPerHouse * 100) / 100,
    };
  } catch (error) {
    console.error("Error fetching database stats:", error);
    throw new Error("Failed to fetch database statistics");
  }
}
