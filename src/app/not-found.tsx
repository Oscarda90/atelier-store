import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex flex-1 flex-col items-start justify-center gap-stack py-section">
      <h1 className="text-display">Esta página no está disponible</h1>
      <p className="reading">
        Puede que la dirección haya cambiado o que la sección todavía no esté
        abierta.
      </p>
      <Link href="/" className="btn">
        Volver al inicio
      </Link>
    </main>
  );
}
