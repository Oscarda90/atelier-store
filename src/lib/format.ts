const priceFormat = new Intl.NumberFormat("es-419", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

/** Recibe centavos de USD; muestra los decimales solo si los hay */
export function formatPrice(priceCents: number) {
  return priceFormat.format(priceCents / 100);
}
