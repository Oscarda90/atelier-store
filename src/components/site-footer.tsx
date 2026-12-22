import Link from "next/link";
import { accountNav, mainNav } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="shell grid gap-12 py-section md:grid-cols-2">
        <p className="text-display">Atelier</p>
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-4">
          {[mainNav, accountNav].map((group) => (
            <ul key={group[0].href}>
              {group.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="link-quiet inline-block py-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>
      </div>
    </footer>
  );
}
