import { db } from "./connection";
import { houses, houseImages } from "./schema";

export async function clearDatabase() {
  console.log("🧹 Clearing database...");

  try {
    // Delete all house images first (due to foreign key constraint)
    await db.delete(houseImages);
    console.log("✅ Cleared house images");

    // Delete all houses
    await db.delete(houses);
    console.log("✅ Cleared houses");

    console.log("✅ Database cleared successfully");
  } catch (error) {
    console.error("❌ Error clearing database:", error);
    throw error;
  }
}

// Run clear if this file is executed directly
if (require.main === module) {
  clearDatabase()
    .then(() => {
      console.log("✅ Database clearing completed successfully");
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Database clearing failed:", error);
      process.exit(1);
    });
}
