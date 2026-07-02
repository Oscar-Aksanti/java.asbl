import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { programmes } from "@/lib/site-config";

export function ProgramsGrid() {
  return (
    <section className="bg-surface-muted py-24">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
            Nos programmes
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800 sm:text-4xl">
            Cinq programmes au service des communautés
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme, i) => (
            <Reveal key={programme.slug} delay={i * 0.08}>
              <Card className="flex h-full flex-col overflow-hidden py-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={programme.coverImage}
                    alt={programme.images[0]?.alt ?? programme.titre}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col pt-6">
                  <CardTitle>{programme.titre}</CardTitle>
                  <CardDescription className="mt-2 flex-1">
                    {programme.resume}
                  </CardDescription>
                  <Link
                    href={`/programmes/${programme.slug}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-600"
                  >
                    En savoir plus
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
