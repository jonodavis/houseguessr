import { db } from "./connection";
import { houses, houseImages } from "./schema";

const sampleHouses = [
  {
    address: "123 Queen Street",
    suburb: "Auckland Central",
    city: "Auckland",
    region: "Auckland",
    price: 120000000, // $1,200,000 in cents
    bedrooms: 3,
    bathrooms: 2,
    landSize: 400,
    floorArea: 150,
    propertyType: "house",
    yearBuilt: 1950,
  },
  {
    address: "456 Lambton Quay",
    suburb: "Wellington Central",
    city: "Wellington",
    region: "Wellington",
    price: 95000000, // $950,000 in cents
    bedrooms: 2,
    bathrooms: 1,
    landSize: 200,
    floorArea: 85,
    propertyType: "apartment",
    yearBuilt: 2010,
  },
  {
    address: "789 Worcester Street",
    suburb: "Christchurch Central",
    city: "Christchurch",
    region: "Canterbury",
    price: 65000000, // $650,000 in cents
    bedrooms: 4,
    bathrooms: 2,
    landSize: 800,
    floorArea: 180,
    propertyType: "house",
    yearBuilt: 1980,
  },
  {
    address: "321 George Street",
    suburb: "Dunedin Central",
    city: "Dunedin",
    region: "Otago",
    price: 45000000, // $450,000 in cents
    bedrooms: 3,
    bathrooms: 1,
    landSize: 600,
    floorArea: 120,
    propertyType: "house",
    yearBuilt: 1920,
  },
  {
    address: "654 Victoria Street",
    suburb: "Hamilton Central",
    city: "Hamilton",
    region: "Waikato",
    price: 75000000, // $750,000 in cents
    bedrooms: 3,
    bathrooms: 2,
    landSize: 500,
    floorArea: 140,
    propertyType: "house",
    yearBuilt: 1995,
  },
  {
    address: "987 Cameron Road",
    suburb: "Tauranga South",
    city: "Tauranga",
    region: "Bay of Plenty",
    price: 85000000, // $850,000 in cents
    bedrooms: 4,
    bathrooms: 3,
    landSize: 700,
    floorArea: 200,
    propertyType: "house",
    yearBuilt: 2005,
  },
  {
    address: "147 Devonport Road",
    suburb: "Devonport",
    city: "Auckland",
    region: "Auckland",
    price: 180000000, // $1,800,000 in cents
    bedrooms: 5,
    bathrooms: 3,
    landSize: 1000,
    floorArea: 250,
    propertyType: "house",
    yearBuilt: 1930,
  },
  {
    address: "258 The Terrace",
    suburb: "Wellington Central",
    city: "Wellington",
    region: "Wellington",
    price: 110000000, // $1,100,000 in cents
    bedrooms: 2,
    bathrooms: 2,
    landSize: 0,
    floorArea: 95,
    propertyType: "apartment",
    yearBuilt: 2015,
  },
];

const sampleImages = [
  // House 1 - Auckland Central (3 bed house)
  {
    houseIndex: 0,
    imageUrl:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 0,
    altText: "Auckland Central house - front exterior view",
  },
  {
    houseIndex: 0,
    imageUrl:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1958&q=80",
    imageOrder: 1,
    altText: "Auckland Central house - modern living room",
  },

  // House 2 - Wellington apartment (2 bed apartment)
  {
    houseIndex: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 0,
    altText: "Wellington apartment building exterior",
  },
  {
    houseIndex: 1,
    imageUrl:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 1,
    altText: "Wellington apartment - interior living space",
  },

  // House 3 - Christchurch (4 bed house)
  {
    houseIndex: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 0,
    altText: "Christchurch house - suburban home exterior",
  },
  {
    houseIndex: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 1,
    altText: "Christchurch house - spacious kitchen",
  },

  // House 4 - Dunedin (3 bed house)
  {
    houseIndex: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 0,
    altText: "Dunedin house - traditional home exterior",
  },
  {
    houseIndex: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 1,
    altText: "Dunedin house - cozy interior room",
  },

  // House 5 - Hamilton (3 bed house)
  {
    houseIndex: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 0,
    altText: "Hamilton house - contemporary home exterior",
  },
  {
    houseIndex: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 1,
    altText: "Hamilton house - bright living area",
  },

  // House 6 - Tauranga (4 bed house)
  {
    houseIndex: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80",
    imageOrder: 0,
    altText: "Tauranga house - large family home exterior",
  },
  {
    houseIndex: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2032&q=80",
    imageOrder: 1,
    altText: "Tauranga house - master bedroom suite",
  },

  // House 7 - Devonport (5 bed villa)
  {
    houseIndex: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 0,
    altText: "Devonport villa - elegant historic home exterior",
  },
  {
    houseIndex: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
    imageOrder: 1,
    altText: "Devonport villa - grand interior hallway",
  },

  // House 8 - Wellington Central apartment (2 bed apartment)
  {
    houseIndex: 7,
    imageUrl:
      "https://images.unsplash.com/photo-1555636222-cae831e670b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2077&q=80",
    imageOrder: 0,
    altText: "Wellington city apartment - high-rise building exterior",
  },
  {
    houseIndex: 7,
    imageUrl:
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    imageOrder: 1,
    altText: "Wellington apartment - modern living space with city view",
  },
];

export async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Insert houses
    console.log("Inserting houses...");
    const insertedHouses = await db
      .insert(houses)
      .values(sampleHouses)
      .returning();

    // Insert house images
    console.log("Inserting house images...");
    const imageData = sampleImages.map((img) => ({
      houseId: insertedHouses[img.houseIndex].id,
      imageUrl: img.imageUrl,
      imageOrder: img.imageOrder,
      altText: img.altText,
    }));

    await db.insert(houseImages).values(imageData);

    console.log(
      `✅ Seeded ${insertedHouses.length} houses with ${imageData.length} images`,
    );
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run seed if this file is executed directly
if (require.main === module) {
  seed()
    .then(() => {
      console.log("✅ Seeding completed successfully");
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Seeding failed:", error);
      process.exit(1);
    });
}
