"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/a-propos", label: "À propos" },
  { href: "/programmes", label: "Programmes" },
  { href: "/valeurs", label: "Valeurs" },
  { href: "/equipe", label: "Gouvernance" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/actualites", label: "Actualités" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [prevPathname, setPrevPathname] = React.useState<string | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes, adjusted during
  // render (React's recommended alternative to an effect for this reset).
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const transparent = isHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        transparent
          ? "bg-transparent"
          : "bg-white/90 backdrop-blur-md shadow-sm"
      )}
    >
      <div className="container-site flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="JAVA, accueil">
          <Image
            src="/images/logo/java-logo.png"
            alt="Logo de JAVA - Jeune Amour Vision Actions"
            width={140}
            height={64}
            priority
            className={cn(
              "h-12 w-auto rounded-lg bg-white object-contain p-1.5 transition-all",
              transparent && "shadow-md"
            )}
          />
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Navigation principale"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                transparent
                  ? "text-white hover:bg-white/15"
                  : "text-neutral-700 hover:bg-primary-50 hover:text-primary-700",
                pathname === link.href &&
                  (transparent ? "bg-white/20" : "bg-primary-50 text-primary-700")
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/don"
            className={cn(
              buttonVariants({ variant: transparent ? "white" : "accent", size: "sm" })
            )}
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            Faire un don
          </Link>
        </div>

        <button
          type="button"
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full lg:hidden",
            transparent ? "text-white" : "text-primary-800"
          )}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="border-t border-neutral-200 bg-white px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "block rounded-lg px-4 py-3 text-base font-medium text-neutral-700 hover:bg-primary-50 hover:text-primary-700",
                    pathname === link.href && "bg-primary-50 text-primary-700"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Link
              href="/don"
              className={cn(buttonVariants({ variant: "accent", size: "md" }), "w-full")}
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Faire un don
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
