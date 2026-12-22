import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import {
  accessoriesPhoto,
  collections,
  heroPhoto,
  outerwearPhoto,
  workshopPhoto,
} from "@/lib/home-content";
import { getNewArrivals, getProductsByCategory } from "@/lib/products";

export default async function Home() {
  const [newArrivals, bags] = await Promise.all([
    getNewArrivals(),
    getProductsByCategory("bolsos"),
  ]);

  return (
    <main className="flex-1">
      <section className="media h-[calc(100svh-var(--spacing-header))] min-h-112 bg-foreground text-background">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          sizes="max(100vw, 131svh)"
          loading="eager"
          fetchPriority="high"
        />
        <div className="shell absolute inset-x-0 bottom-0 flex flex-col items-start gap-stack pb-gutter">
          <h1 className="max-w-[12ch] text-display">Abrigos para el invierno</h1>
          <Link href="#novedades" className="btn btn-on-media">
            Ver novedades
          </Link>
        </div>
      </section>

      <section
        id="colecciones"
        aria-label="Colecciones"
        className="grid scroll-mt-header gap-grid pt-grid md:grid-cols-2"
      >
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={`/colecciones/${collection.slug}`}
            prefetch={false}
            className="group block"
          >
            <div className="media aspect-product">
              <Image
                src={collection.image.src}
                alt={collection.image.alt}
                fill
                sizes="(min-width: 48rem) 50vw, 100vw"
              />
            </div>
            <div className="px-gutter py-stack">
              <h2 className="text-title underline-offset-8 decoration-1 group-hover:underline">
                {collection.name}
              </h2>
              <p className="mt-1 text-muted">{collection.description}</p>
            </div>
          </Link>
        ))}
      </section>

      <section
        id="novedades"
        aria-labelledby="novedades-titulo"
        className="scroll-mt-header py-section"
      >
        <h2 id="novedades-titulo" className="shell pb-stack text-title">
          Novedades
        </h2>
        <div className="product-grid">
          <div className="media product-grid-feature">
            <Image
              src={accessoriesPhoto.src}
              alt={accessoriesPhoto.alt}
              fill
              sizes="(min-width: 64rem) 50vw, (min-width: 48rem) 67vw, 100vw"
            />
          </div>
          {newArrivals.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw"
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="exterior-titulo">
        <div className="media aspect-product md:aspect-hero">
          <Image
            src={outerwearPhoto.src}
            alt={outerwearPhoto.alt}
            fill
            sizes="(min-width: 48rem) 100vw, 188vw"
          />
        </div>
        <div className="shell grid items-end gap-stack pt-stack md:grid-cols-2">
          <h2 id="exterior-titulo" className="max-w-[14ch] text-display">
            Hechos para salir
          </h2>
          <div className="reading space-y-stack">
            <p>
              Forros suaves, cuellos altos y volumen suficiente para llevar un
              suéter grueso debajo.
            </p>
            <Link
              href="/colecciones/abrigos"
              prefetch={false}
              className="btn btn-outline"
            >
              Ver abrigos
            </Link>
          </div>
        </div>
      </section>

      <section
        id="bolsos"
        aria-labelledby="bolsos-titulo"
        className="scroll-mt-header py-section"
      >
        <div className="shell flex items-baseline justify-between gap-4 pb-stack">
          <h2 id="bolsos-titulo" className="text-title">
            Bolsos de cuero
          </h2>
          <Link href="/colecciones/bolsos" prefetch={false} className="link">
            Ver todos
          </Link>
        </div>
        <ul className="rail px-gutter pb-4">
          {bags.map((product) => (
            <li key={product.slug}>
              <ProductCard
                product={product}
                sizes="(min-width: 64rem) 23vw, (min-width: 48rem) 38vw, 70vw"
              />
            </li>
          ))}
        </ul>
      </section>

      <section
        id="taller"
        aria-labelledby="taller-titulo"
        className="shell split scroll-mt-header items-center pb-section"
      >
        <div className="media aspect-3/2">
          <Image
            src={workshopPhoto.src}
            alt={workshopPhoto.alt}
            fill
            sizes="(min-width: 64rem) 60vw, 100vw"
          />
        </div>
        <div className="reading space-y-stack">
          <h2 id="taller-titulo" className="text-title">
            Del patrón a la última costura
          </h2>
          <p>
            Cada prenda empieza como un patrón de papel y se prueba sobre
            maniquí antes de cortar la tela definitiva. Trabajamos en series
            cortas para poder ajustar el calce entre una y otra.
          </p>
        </div>
      </section>
    </main>
  );
}
