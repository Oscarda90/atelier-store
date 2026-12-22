/* Carga inicial del catálogo: npm run db:seed. Se puede repetir: omite los slugs que ya
   existen, así que no pisa cambios hechos en la DB. */
import { db } from "./index";
import { categories, products } from "./schema";

const categorySeed = [
  { slug: "abrigos", name: "Abrigos" },
  { slug: "punto", name: "Punto" },
  { slug: "calzado", name: "Calzado" },
  { slug: "bolsos", name: "Bolsos" },
] as const;

type Photo = { src: string; alt: string };

type SeedProduct = {
  slug: string;
  name: string;
  detail: string;
  priceCents: number;
  category: (typeof categorySeed)[number]["slug"];
  description: string;
  stock: number;
  image: Photo;
  hoverImage?: Photo;
};

/* Pide a Unsplash una versión ya reducida: los originales superan los 5000px */
function photo(id: string, alt: string): Photo {
  return {
    src: `https://images.unsplash.com/${id}?w=2000&q=80&fm=jpg&fit=max`,
    alt,
  };
}

const newArrivals: SeedProduct[] = [
  {
    slug: "abrigo-recto-camel",
    name: "Abrigo recto",
    detail: "Lana camel",
    priceCents: 890_00,
    category: "abrigos",
    description:
      "Abrigo de línea recta en lana camel, con solapa amplia. Deja lugar para un suéter de cuello alto debajo.",
    stock: 8,
    image: photo(
      "photo-1619603364904-c0498317e145",
      "Abrigo recto camel sobre suéter de cuello alto",
    ),
    hoverImage: photo(
      "photo-1619603364937-8d7af41ef206",
      "Abrigo recto camel, vista con la solapa abierta",
    ),
  },
  {
    slug: "sueter-canale-crudo",
    name: "Suéter de canalé",
    detail: "Algodón crudo",
    priceCents: 320_00,
    category: "punto",
    description:
      "Suéter de canalé grueso en algodón crudo. Un básico de textura marcada para llevar solo o bajo un abrigo.",
    stock: 14,
    image: photo(
      "photo-1574201635302-388dd92a4c3f",
      "Suéter de canalé grueso color crudo",
    ),
  },
  {
    slug: "mocasin-clasico",
    name: "Mocasín clásico",
    detail: "Cuero coñac",
    priceCents: 460_00,
    category: "calzado",
    description:
      "Mocasín de cuero coñac, sin cordones. Acompaña tanto un pantalón de vestir como un jean.",
    stock: 3,
    image: photo(
      "photo-1777987601447-266e128de448",
      "Par de mocasines de cuero coñac sobre un taburete negro",
    ),
  },
  {
    slug: "plumifero-corto",
    name: "Plumífero corto",
    detail: "Nailon marfil",
    priceCents: 740_00,
    category: "abrigos",
    description:
      "Plumífero corto de nailon marfil con cuello alto. Volumen generoso y largo a la cintura.",
    stock: 6,
    image: photo(
      "photo-1678884399113-0a2b079a31f5",
      "Plumífero corto color marfil con cuello alto",
    ),
  },
  {
    slug: "sueter-marino",
    name: "Suéter de cuello redondo",
    detail: "Lana azul marino",
    priceCents: 290_00,
    category: "punto",
    description:
      "Suéter de cuello redondo en lana azul marino. Punto liso, fácil de combinar con prendas claras.",
    stock: 11,
    image: photo(
      "photo-1771477126784-19e5372cea62",
      "Suéter azul marino con pantalón blanco",
    ),
  },
  {
    slug: "abrigo-cruzado-negro",
    name: "Abrigo cruzado",
    detail: "Lana negra",
    priceCents: 980_00,
    category: "abrigos",
    description:
      "Abrigo cruzado en lana negra. Una pieza sobria para llevar cerrada sobre sastrería o punto.",
    stock: 0,
    image: photo(
      "photo-1744812103770-4f0e44576ced",
      "Abrigo cruzado negro frente a una pared de ladrillo",
    ),
  },
  {
    slug: "zapato-brogue",
    name: "Zapato brogue",
    detail: "Cuero marrón",
    priceCents: 520_00,
    category: "calzado",
    description:
      "Zapato brogue de cuero marrón con el picado tradicional. Un clásico con cordones para todos los días.",
    stock: 5,
    image: photo(
      "photo-1777987601431-8d27d2039cc4",
      "Par de zapatos brogue de cuero marrón",
    ),
  },
  {
    slug: "sueter-ochos-burdeos",
    name: "Suéter de ochos",
    detail: "Lana burdeos",
    priceCents: 340_00,
    category: "punto",
    description:
      "Suéter de ochos en lana burdeos. El relieve del tejido recorre el cuerpo y las mangas.",
    stock: 2,
    image: photo(
      "photo-1612629779374-a8432d338af5",
      "Suéter de ochos color burdeos, detalle de las mangas",
    ),
  },
];

const bags: SeedProduct[] = [
  {
    slug: "bolso-trenzado",
    name: "Bolso trenzado",
    detail: "Cuero teja, cadena dorada",
    priceCents: 1150_00,
    category: "bolsos",
    description:
      "Bolso de cuero teja trenzado, con cadena dorada para llevarlo al hombro.",
    stock: 4,
    image: photo(
      "photo-1598532163257-ae3c6b2524b6",
      "Bolso trenzado de cuero teja con cadena dorada",
    ),
  },
  {
    slug: "bolso-luna",
    name: "Bolso Luna",
    detail: "Cuero negro",
    priceCents: 980_00,
    category: "bolsos",
    description:
      "Bolso de silueta redondeada en cuero negro. Líneas limpias y sin adornos.",
    stock: 7,
    image: photo(
      "photo-1758542988969-39a10168b2ce",
      "Bolso redondeado de cuero negro",
    ),
  },
  {
    slug: "bolso-de-mano-mini",
    name: "Bolso de mano mini",
    detail: "Cuero azul",
    priceCents: 690_00,
    category: "bolsos",
    description:
      "Bolso de mano en formato mini, en cuero azul. Para salir solo con lo esencial.",
    stock: 0,
    image: photo(
      "photo-1560891958-68bb1fe7fb78",
      "Bolso de mano mini de cuero azul",
    ),
  },
  {
    slug: "tote-de-cuero",
    name: "Tote de cuero",
    detail: "Cuero miel",
    priceCents: 780_00,
    category: "bolsos",
    description:
      "Tote de cuero color miel. Amplio y simple, pensado para el uso diario.",
    stock: 9,
    image: photo(
      "photo-1624687943971-e86af76d57de",
      "Tote de cuero color miel colgado de una puerta blanca",
    ),
  },
  {
    slug: "bolso-de-solapa",
    name: "Bolso de solapa",
    detail: "Cuero verde azulado",
    priceCents: 920_00,
    category: "bolsos",
    description:
      "Bolso de solapa en cuero verde azulado con cierre dorado.",
    stock: 1,
    image: photo(
      "photo-1594223274512-ad4803739b7c",
      "Bolso de solapa verde azulado con cierre dorado",
    ),
  },
  {
    slug: "cartera-de-hebillas",
    name: "Cartera de hebillas",
    detail: "Cuero marrón oscuro",
    priceCents: 860_00,
    category: "bolsos",
    description:
      "Cartera de cuero marrón oscuro con solapa y dos hebillas al frente.",
    stock: 5,
    image: photo(
      "photo-1603219527847-24c87f552a77",
      "Cartera de cuero marrón oscuro con dos hebillas",
    ),
  },
];

/* La tienda ordena por created_at descendente: cada producto queda un minuto por detrás del
   anterior, con los bolsos después de las novedades. */
const NEWEST = Date.UTC(2026, 11, 1);
const MINUTE = 60_000;

async function seed() {
  await db.insert(categories).values([...categorySeed]).onConflictDoNothing({
    target: categories.slug,
  });

  const rows = await db
    .select({ id: categories.id, slug: categories.slug })
    .from(categories);
  const categoryIds = new Map(rows.map(({ id, slug }) => [slug, id]));

  const inserted = await db
    .insert(products)
    .values(
      [...newArrivals, ...bags].map(
        ({ category, image, hoverImage, ...product }, index) => ({
          ...product,
          categoryId: categoryIds.get(category)!,
          imageSrc: image.src,
          imageAlt: image.alt,
          hoverImageSrc: hoverImage?.src,
          hoverImageAlt: hoverImage?.alt,
          createdAt: new Date(NEWEST - index * MINUTE),
        }),
      ),
    )
    .onConflictDoNothing({ target: products.slug })
    .returning({ slug: products.slug });

  console.log(`Productos nuevos: ${inserted.length}`);
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
