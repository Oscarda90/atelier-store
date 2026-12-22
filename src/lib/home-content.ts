/* Contenido editorial de la portada. Los productos vienen de la DB: ver products.ts.
   Fotos: Unsplash. */

export type Photo = {
  src: string;
  alt: string;
};

export type Collection = {
  slug: string;
  name: string;
  description: string;
  image: Photo;
};

/* Pide a Unsplash una versión ya reducida: los originales superan los 5000px */
function photo(id: string, alt: string, width = 2000): Photo {
  return {
    src: `https://images.unsplash.com/${id}?w=${width}&q=80&fm=jpg&fit=max`,
    alt,
  };
}

export const heroPhoto = photo(
  "photo-1724713845952-43c77121cbc2",
  "Modelo con abrigo oscuro de textura rizada frente a una pared roja",
  2800,
);

export const outerwearPhoto = photo(
  "photo-1633715154048-7cf877c79c28",
  "Modelo con abrigo color crema frente a un árbol de hojas naranjas",
  2800,
);

export const accessoriesPhoto = photo(
  "photo-1779153249479-4376e2015797",
  "Modelo con pañuelo de leopardo en la cabeza y gafas de sol negras",
  1800,
);

export const workshopPhoto = photo(
  "photo-1680835099030-9c7532f744f1",
  "Taller de costura con maniquíes y mesas de trabajo",
  2000,
);

export const collections: Collection[] = [
  {
    slug: "sastreria",
    name: "Sastrería",
    description: "Blazers de hombro marcado y caída recta.",
    image: photo(
      "photo-1571513800374-df1bbe650e56",
      "Modelo de perfil con blazer amarillo sobre fondo ocre",
      1800,
    ),
  },
  {
    slug: "punto",
    name: "Punto",
    description: "Ochos, canalé y lana gruesa para capas de invierno.",
    image: photo(
      "photo-1619402399872-2ef40e3de05b",
      "Modelo de perfil con suéter verde de ochos a la luz del sol",
      1800,
    ),
  },
];
