import { db } from "@/db/connection";
import { houses, houseImages } from "@/db/schema";
import { eq, sql, inArray } from "drizzle-orm";
import type { HouseWithImages } from "./types";

/**
 * Optimized function to get random houses with images using a single join query
 * This reduces the number of database round trips
 */
export async function getRandomHousesOptimized(
  count: number = 5,
): Promise<HouseWithImages[]> {
  try {
    // First, get random house IDs
    const randomHouseIds = await db
      .select({ id: houses.id })
      .from(houses)
      .orderBy(sql`RANDOM()`)
      .limit(count);

    if (randomHouseIds.length === 0) {
      return [];
    }

    const houseIds = randomHouseIds.map((house) => house.id);

    // Get houses and images in a single query using joins
    const housesWithImagesData = await db
      .select({
        // House fields
        id: houses.id,
        address: houses.address,
        suburb: houses.suburb,
        city: houses.city,
        region: houses.region,
        price: houses.price,
        bedrooms: houses.bedrooms,
        bathrooms: houses.bathrooms,
        landSize: houses.landSize,
        floorArea: houses.floorArea,
        propertyType: houses.propertyType,
        yearBuilt: houses.yearBuilt,
        createdAt: houses.createdAt,
        updatedAt: houses.updatedAt,
        // Image fields
        imageId: houseImages.id,
        imageUrl: houseImages.imageUrl,
        imageOrder: houseImages.imageOrder,
        altText: houseImages.altText,
      })
      .from(houses)
      .leftJoin(houseImages, eq(houses.id, houseImages.houseId))
      .where(inArray(houses.id, houseIds))
      .orderBy(houseImages.imageOrder);

    // Group the results by house
    const housesMap = new Map<number, HouseWithImages>();

    for (const row of housesWithImagesData) {
      if (!housesMap.has(row.id)) {
        housesMap.set(row.id, {
          id: row.id,
          address: row.address,
          suburb: row.suburb,
          city: row.city,
          region: row.region,
          price: row.price,
          bedrooms: row.bedrooms,
          bathrooms: row.bathrooms,
          landSize: row.landSize,
          floorArea: row.floorArea,
          propertyType: row.propertyType,
          yearBuilt: row.yearBuilt,
          createdAt: row.createdAt,
          updatedAt: row.updatedAt,
          images: [],
        });
      }

      // Add image if it exists
      if (row.imageId && row.imageUrl !== null && row.imageOrder !== null) {
        const house = housesMap.get(row.id)!;
        house.images.push({
          id: row.imageId,
          houseId: row.id,
          imageUrl: row.imageUrl,
          imageOrder: row.imageOrder,
          altText: row.altText,
        });
      }
    }

    // Return houses in the original random order
    return houseIds
      .map((id) => housesMap.get(id))
      .filter((house): house is HouseWithImages => house !== undefined);
  } catch (error) {
    console.error("Error in optimized random houses query:", error);
    throw new Error("Failed to fetch random houses");
  }
}

/**
 * Optimized batch fetch for multiple houses by IDs
 */
export async function getHousesBatchOptimized(
  houseIds: number[],
): Promise<HouseWithImages[]> {
  if (houseIds.length === 0) return [];

  try {
    const housesWithImagesData = await db
      .select({
        // House fields
        id: houses.id,
        address: houses.address,
        suburb: houses.suburb,
        city: houses.city,
        region: houses.region,
        price: houses.price,
        bedrooms: houses.bedrooms,
        bathrooms: houses.bathrooms,
        landSize: houses.landSize,
        floorArea: houses.floorArea,
        propertyType: houses.propertyType,
        yearBuilt: houses.yearBuilt,
        createdAt: houses.createdAt,
        updatedAt: houses.updatedAt,
        // Image fields
        imageId: houseImages.id,
        imageUrl: houseImages.imageUrl,
        imageOrder: houseImages.imageOrder,
        altText: houseImages.altText,
      })
      .from(houses)
      .leftJoin(houseImages, eq(houses.id, houseImages.houseId))
      .where(inArray(houses.id, houseIds))
      .orderBy(houses.id, houseImages.imageOrder);

    // Group the results by house
    const housesMap = new Map<number, HouseWithImages>();

    for (const row of housesWithImagesData) {
      if (!housesMap.has(row.id)) {
        housesMap.set(row.id, {
          id: row.id,
          address: row.address,
          suburb: row.suburb,
          city: row.city,
          region: row.region,
          price: row.price,
          bedrooms: row.bedrooms,
          bathrooms: row.bathrooms,
          landSize: row.landSize,
          floorArea: row.floorArea,
          propertyType: row.propertyType,
          yearBuilt: row.yearBuilt,
          createdAt: row.createdAt,
          updatedAt: row.updatedAt,
          images: [],
        });
      }

      // Add image if it exists
      if (row.imageId && row.imageUrl !== null && row.imageOrder !== null) {
        const house = housesMap.get(row.id)!;
        house.images.push({
          id: row.imageId,
          houseId: row.id,
          imageUrl: row.imageUrl,
          imageOrder: row.imageOrder,
          altText: row.altText,
        });
      }
    }

    // Return houses in the order they were requested
    return houseIds
      .map((id) => housesMap.get(id))
      .filter((house): house is HouseWithImages => house !== undefined);
  } catch (error) {
    console.error("Error in batch house query:", error);
    throw new Error("Failed to fetch houses batch");
  }
}

/**
 * Get house count for pagination
 */
export async function getHouseCount(): Promise<number> {
  try {
    const [result] = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(houses);

    return result.count;
  } catch (error) {
    console.error("Error getting house count:", error);
    throw new Error("Failed to get house count");
  }
}

/**
 * Get houses with pagination
 */
export async function getHousesPaginated(
  offset: number = 0,
  limit: number = 10,
): Promise<HouseWithImages[]> {
  try {
    const paginatedHouses = await db
      .select()
      .from(houses)
      .offset(offset)
      .limit(limit);

    const housesWithImages: HouseWithImages[] = await Promise.all(
      paginatedHouses.map(async (house) => {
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
    console.error("Error in paginated houses query:", error);
    throw new Error("Failed to fetch paginated houses");
  }
}
