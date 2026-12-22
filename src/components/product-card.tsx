import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
  /** Atributo `sizes` de la imagen, según la grilla que contiene la tarjeta */
  sizes: string;
};

export function ProductCard({ product, sizes }: ProductCardProps) {
  const { slug, name, detail, priceCents, image, hoverImage } = product;

  return (
    <Link href={`/productos/${slug}`} prefetch={false} className="group block">
      <div className="media media-swap aspect-product">
        <Image src={image.src} alt={image.alt} fill sizes={sizes} />
        {hoverImage && (
          <Image src={hoverImage.src} alt="" fill sizes={sizes} />
        )}
      </div>
      <div className="px-2 pt-3">
        <h3 className="font-medium underline-offset-4 group-hover:underline">
          {name}
        </h3>
        <p className="text-caption text-muted">{detail}</p>
        <p className="mt-1">{formatPrice(priceCents)}</p>
      </div>
    </Link>
  );
}
