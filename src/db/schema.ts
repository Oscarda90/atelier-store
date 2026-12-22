import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// Drizzle schema. Generate Better Auth tables with:
//   npx @better-auth/cli generate --output src/db/auth-schema.ts
// then re-export them here, e.g. `export * from "./auth-schema";`

export const categories = pgTable("categories", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  slug: text().notNull().unique(),
  name: text().notNull(),
});

export const products = pgTable(
  "products",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    slug: text().notNull().unique(),
    name: text().notNull(),
    detail: text().notNull(),
    description: text().notNull(),
    /** Precio en centavos de USD */
    priceCents: integer("price_cents").notNull(),
    /** Unidades disponibles; 0 = agotado */
    stock: integer().notNull().default(0),
    categoryId: integer("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "restrict" }),
    imageSrc: text("image_src").notNull(),
    imageAlt: text("image_alt").notNull(),
    hoverImageSrc: text("hover_image_src"),
    hoverImageAlt: text("hover_image_alt"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index("products_category_id_idx").on(t.categoryId),
    check("products_price_cents_check", sql`${t.priceCents} >= 0`),
    check("products_stock_check", sql`${t.stock} >= 0`),
    check(
      "products_hover_image_check",
      sql`(${t.hoverImageSrc} is null) = (${t.hoverImageAlt} is null)`,
    ),
  ],
);
