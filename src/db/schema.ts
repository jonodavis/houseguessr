import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";

export const houses = sqliteTable("houses", {
  id: integer("id").primaryKey(),
  address: text("address").notNull(),
  suburb: text("suburb").notNull(),
  city: text("city").notNull(),
  region: text("region").notNull(),
  price: integer("price").notNull(), // Price in NZD cents to avoid floating point issues
  bedrooms: integer("bedrooms"),
  bathrooms: integer("bathrooms"),
  landSize: integer("land_size"), // in square meters
  floorArea: integer("floor_area"), // in square meters
  propertyType: text("property_type").notNull(), // e.g., 'house', 'apartment', 'townhouse'
  yearBuilt: integer("year_built"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const houseImages = sqliteTable("house_images", {
  id: integer("id").primaryKey(),
  houseId: integer("house_id")
    .notNull()
    .references(() => houses.id, { onDelete: "cascade" }),
  imageUrl: text("image_url").notNull(),
  imageOrder: integer("image_order").notNull().default(0),
  altText: text("alt_text"),
});

// Relations
export const housesRelations = relations(houses, ({ many }) => ({
  images: many(houseImages),
}));

export const houseImagesRelations = relations(houseImages, ({ one }) => ({
  house: one(houses, {
    fields: [houseImages.houseId],
    references: [houses.id],
  }),
}));
