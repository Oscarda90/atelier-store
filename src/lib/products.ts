import { desc, eq } from "drizzle-orm";
import { cacheLife } from "next/cache";
import { db } from "@/db";
import { categories, products } from "@/db/schema";
import type { Photo } from "./home-content";

export type Product = {
  slug: string;
  name: string;
  detail: string;
  description: string;
  /** Precio en centavos de USD */
  priceCents: number;
  /** Unidades disponibles; 0 = agotado */
  stock: number;
  /** Nombre visible de la categoría */
  category: string;
  image: Photo;
  /** Segunda vista: aparece al pasar el cursor y en la galería del producto */
  hoverImage?: Photo;
};

/* La grilla de novedades de la portada tiene lugar para 8 tarjetas */
const NEW_ARRIVALS_LIMIT = 8;

const newestFirst = [desc(products.createdAt), desc(products.id)];

function selectProducts() {
  return db
    .select({ product: products, category: categories.name })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id));
}

type ProductRow = Awaited<ReturnType<typeof selectProducts>>[number];

function toProduct({ product, category }: ProductRow): Product {
  const { hoverImageSrc, hoverImageAlt } = product;

  return {
    slug: product.slug,
    name: product.name,
    detail: product.detail,
    description: product.description,
    priceCents: product.priceCents,
    stock: product.stock,
    category,
    image: { src: product.imageSrc, alt: product.imageAlt },
    hoverImage:
      hoverImageSrc !== null && hoverImageAlt !== null
        ? { src: hoverImageSrc, alt: hoverImageAlt }
        : undefined,
  };
}

export async function getNewArrivals(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");

  const rows = await selectProducts()
    .orderBy(...newestFirst)
    .limit(NEW_ARRIVALS_LIMIT);
  return rows.map(toProduct);
}

export async function getProductsByCategory(
  categorySlug: string,
): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");

  const rows = await selectProducts()
    .where(eq(categories.slug, categorySlug))
    .orderBy(...newestFirst);
  return rows.map(toProduct);
}

export async function getProduct(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");

  const [row] = await selectProducts().where(eq(products.slug, slug));
  return row ? toProduct(row) : null;
}

export async function getProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("minutes");

  const rows = await db.select({ slug: products.slug }).from(products);
  return rows.map(({ slug }) => slug);
}
