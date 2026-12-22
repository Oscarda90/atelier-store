import Link from "next/link";
import { accountNav, mainNav } from "@/lib/navigation";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-background">
      <div className="shell grid h-header grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="lg:hidden">
          <MobileMenu />
        </div>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-6">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-quiet">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="/" className="text-title font-medium">
          Atelier
        </Link>

        <nav aria-label="Cuenta y bolsa" className="justify-self-end">
          <ul className="flex gap-6">
            {accountNav.map((item) => (
              <li key={item.href} className="first:hidden lg:first:block">
                <Link
                  href={item.href}
                  prefetch={false}
                  className="link-quiet inline-flex min-h-11 items-center"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
