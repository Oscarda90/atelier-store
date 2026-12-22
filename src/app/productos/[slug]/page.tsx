import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatPrice } from "@/lib/format";
import { getProduct, getProductSlugs } from "@/lib/products";

const LOW_STOCK = 3;

function stockLabel(stock: number) {
  if (stock <= 0) return "Agotado";
  if (stock === 1) return "Última unidad";
  if (stock <= LOW_STOCK) return `Últimas ${stock} unidades`;
  return "En stock";
}

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/productos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  return {
    title: `${product.name} | Atelier`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/productos/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const { name, detail, priceCents, category, description, stock } = product;
  const images = product.hoverImage
    ? [product.image, product.hoverImage]
    : [product.image];

  return (
    <main className="split flex-1 pb-section">
      <div className="grid content-start gap-grid">
        {images.map((image, index) => (
          <div key={image.src} className="media aspect-product">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 64rem) 60vw, 100vw"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          </div>
        ))}
      </div>

      <div className="split-sticky space-y-stack px-gutter lg:pl-0">
        <div>
          <h1 className="text-title">{name}</h1>
          <p className="mt-1 text-muted">{detail}</p>
          <p className="mt-3 text-heading">{formatPrice(priceCents)}</p>
        </div>
        <p className="reading">{description}</p>
        <dl className="ruled">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-muted">Categoría</dt>
            <dd>{category}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-muted">Disponibilidad</dt>
            <dd className={stock > 0 ? undefined : "text-danger"}>
              {stockLabel(stock)}
            </dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
