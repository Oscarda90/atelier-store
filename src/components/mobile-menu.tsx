"use client";

import Link from "next/link";
import { useRef } from "react";
import { accountNav, mainNav } from "@/lib/navigation";

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className="link-quiet min-h-11 cursor-pointer"
        onClick={() => dialogRef.current?.showModal()}
      >
        Menú
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menú"
        className="h-dvh max-h-none w-full max-w-none bg-background text-foreground lg:hidden"
      >
        <div className="shell flex h-header items-center">
          <button
            type="button"
            className="link-quiet min-h-11 cursor-pointer"
            onClick={close}
          >
            Cerrar
          </button>
        </div>
        <nav aria-label="Menú móvil" className="shell pt-stack">
          <ul className="space-y-2 text-title">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-quiet block py-1"
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-12">
            {accountNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="link-quiet block py-3"
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
