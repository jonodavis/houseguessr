import type { HouseWithImages } from "@/lib/types";

interface HouseDetailsProps {
  house: HouseWithImages;
  showPrice?: boolean;
}

export function HouseDetails({ house, showPrice = false }: HouseDetailsProps) {
  const formatNumber = (num: number | null) => {
    return num ? num.toLocaleString() : "N/A";
  };

  const formatPrice = (priceInCents: number) => {
    const dollars = priceInCents / 100;
    return new Intl.NumberFormat("en-NZ", {
      style: "currency",
      currency: "NZD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(dollars);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-3">
      {/* Address */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          📍 {house.address}
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          {house.suburb}, {house.city}, {house.region}
        </p>
      </div>

      {/* Property Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Bedrooms */}
        <div className="text-center p-3 bg-white dark:bg-gray-600 rounded-lg">
          <div className="text-xl mb-1">🛏️</div>
          <div className="text-lg font-semibold text-gray-800 dark:text-white">
            {house.bedrooms || "N/A"}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            Bedrooms
          </div>
        </div>

        {/* Bathrooms */}
        <div className="text-center p-3 bg-white dark:bg-gray-600 rounded-lg">
          <div className="text-xl mb-1">🚿</div>
          <div className="text-lg font-semibold text-gray-800 dark:text-white">
            {house.bathrooms || "N/A"}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            Bathrooms
          </div>
        </div>

        {/* Property Type */}
        <div className="text-center p-3 bg-white dark:bg-gray-600 rounded-lg">
          <div className="text-xl mb-1">🏠</div>
          <div className="text-lg font-semibold text-gray-800 dark:text-white capitalize">
            {house.propertyType}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Type</div>
        </div>

        {/* Year Built */}
        <div className="text-center p-3 bg-white dark:bg-gray-600 rounded-lg">
          <div className="text-xl mb-1">📅</div>
          <div className="text-lg font-semibold text-gray-800 dark:text-white">
            {house.yearBuilt || "N/A"}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            Year Built
          </div>
        </div>
      </div>

      {/* Land and Floor Area */}
      {(house.landSize || house.floorArea) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {house.landSize && (
            <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-600 rounded-lg">
              <span className="text-xl">📏</span>
              <div>
                <div className="text-lg font-semibold text-gray-800 dark:text-white">
                  {formatNumber(house.landSize)} m²
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Land Size
                </div>
              </div>
            </div>
          )}

          {house.floorArea && (
            <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-600 rounded-lg">
              <span className="text-xl">🏠</span>
              <div>
                <div className="text-lg font-semibold text-gray-800 dark:text-white">
                  {formatNumber(house.floorArea)} m²
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Floor Area
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Price (only shown in results) */}
      {showPrice && (
        <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {formatPrice(house.price)}
            </div>
            <div className="text-sm text-green-700 dark:text-green-300">
              Actual Selling Price
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
