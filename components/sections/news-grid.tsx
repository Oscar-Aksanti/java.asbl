import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { actualites } from "@/lib/site-config";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function NewsGrid() {
  const recent = actualites.slice(0, 4);
  return (
    <section className="bg-surface-muted py-24">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
              Actualités
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800 sm:text-4xl">
              Nos actions récentes
            </h2>
          </Reveal>
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-600"
          >
            Toutes les actualités
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.08}>
              <Card className="flex h-full flex-col overflow-hidden py-0">
                <div className="relative h-40 w-full">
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
                  <CardDescription className="mt-2 flex-1 line-clamp-3">
                    {item.resume}
                  </CardDescription>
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
      </div>
    </section>
  );
}
