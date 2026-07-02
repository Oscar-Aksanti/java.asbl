import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { actualites } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Actualités",
  description: "Les dernières actualités et actions de terrain de JAVA au Kasaï-Central.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ActualitesPage() {
  return (
    <>
      <PageHero
        title="Actualités"
        subtitle="Suivez les actions récentes de JAVA sur le terrain"
        image="/images/programs/sante/hygiene-2.jpg"
        imageAlt="Séance de sensibilisation à l'hygiène des mains organisée par JAVA"
      />

      <section className="bg-surface py-24">
        <div className="container-site grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {actualites.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.08}>
              <Card className="flex h-full flex-col overflow-hidden py-0">
                <div className="relative h-44 w-full">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">
                    {formatDate(item.date)}
                  </p>
                  <CardTitle className="mt-2 text-base">{item.titre}</CardTitle>
                  <CardDescription className="mt-2 flex-1">{item.resume}</CardDescription>
                  <Link
                    href={`/actualites/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-600"
                  >
                    Lire plus
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
