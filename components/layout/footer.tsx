import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { FacebookIcon } from "@/components/icons/facebook-icon";

const explore = [
  { href: "/a-propos", label: "À propos" },
  { href: "/programmes", label: "Programmes" },
  { href: "/valeurs", label: "Nos valeurs" },
  { href: "/equipe", label: "Gouvernance" },
  { href: "/partenaires", label: "Partenaires" },
];

const ressources = [
  { href: "/actualites", label: "Actualités" },
  { href: "/galerie", label: "Galerie" },
  { href: "/don", label: "Faire un don" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
];

export function Footer() {
  return (
    <footer className="bg-primary-900 text-neutral-200">
      <div className="container-site grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/images/logo/java-logo.png"
            alt="Logo de JAVA - Jeune Amour Vision Actions"
            width={140}
            height={64}
            className="h-12 w-auto rounded-lg bg-white object-contain p-1.5"
          />
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">
            {siteConfig.fullName} — {siteConfig.legalForm}, créée le{" "}
            {siteConfig.founded}. « {siteConfig.slogan} »
          </p>
          <a
            href={siteConfig.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Page Facebook de JAVA"
            className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
          >
            <FacebookIcon className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Découvrir
          </h2>
          <ul className="mt-4 space-y-3">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-neutral-300 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Ressources
          </h2>
          <ul className="mt-4 space-y-3">
            {ressources.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-neutral-300 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-neutral-300">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {siteConfig.address.street}, {siteConfig.address.city},{" "}
                {siteConfig.address.province}, {siteConfig.address.country}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-white">
                {siteConfig.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} {siteConfig.name} — Jeune Amour Vision Actions. Tous droits réservés.
          </p>
          <ul className="flex gap-6">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-xs text-neutral-400 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
