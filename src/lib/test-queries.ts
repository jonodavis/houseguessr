import { getRandomHouses, getHouseById, getDatabaseStats } from "./house-data";
import { getRandomHousesOptimized } from "./optimized-queries";

/**
 * Test function to verify all server component data functions work correctly
 * This can be called from a test route or during development
 */
export async function testServerComponents() {
  console.log("🧪 Testing server component data functions...");

  try {
    // Test database stats
    console.log("Testing database stats...");
    const stats = await getDatabaseStats();
    console.log("✅ Database stats:", stats);

    // Test random houses (original)
    console.log("Testing getRandomHouses...");
    const randomHouses = await getRandomHouses(3);
    console.log(`✅ Fetched ${randomHouses.length} random houses`);
    console.log("First house:", randomHouses[0]?.address);

    // Test optimized random houses
    console.log("Testing optimized getRandomHouses...");
    const optimizedHouses = await getRandomHousesOptimized(3);
    console.log(`✅ Fetched ${optimizedHouses.length} optimized random houses`);
    console.log("First optimized house:", optimizedHouses[0]?.address);

    // Test get house by ID
    if (randomHouses.length > 0) {
      const firstHouseId = randomHouses[0].id;
      console.log(`Testing getHouseById with ID ${firstHouseId}...`);
      const house = await getHouseById(firstHouseId);
      console.log(`✅ Fetched house by ID:`, house?.address);
    }

    console.log("✅ All server component tests passed!");

    return {
      success: true,
      stats,
      randomHousesCount: randomHouses.length,
      optimizedHousesCount: optimizedHouses.length,
    };
  } catch (error) {
    console.error("❌ Server component test failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
