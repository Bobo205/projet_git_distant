"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Fonctionnalités" },
  { href: "/pricing", label: "Prix" },
  { href: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/40 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="display-font text-xl tracking-widest text-gradient">GGBoost</span>
          <span className="sr-only">Accueil</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm ${
                  active ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-outline text-sm px-4 py-2">
            Connexion
          </Link>
          <Link href="/signup" className="btn-neon text-sm px-4 py-2">
            Commencer gratuitement
          </Link>
        </div>
      </div>
    </header>
  );
}
