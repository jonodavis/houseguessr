import { GameContainer } from "@/components/game-container";
import { getRandomHousesOptimized } from "@/lib/optimized-queries";
import { HouseWithImages } from "@/lib/types";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  // Pre-fetch houses using optimized Server Components query
  let houses: HouseWithImages[];

  try {
    houses = await getRandomHousesOptimized(5);
  } catch (error) {
    console.error("Failed to fetch houses:", error);
    // Fallback to empty array - the GameContainer will handle this gracefully
    houses = [];
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-4">
            🏠 HouseGuessr
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Test your knowledge of New Zealand house prices! Look at the photos
            and details, then guess the selling price.
          </p>
        </header>

        <GameContainer initialHouses={houses} />
      </div>
    </div>
  );
}
