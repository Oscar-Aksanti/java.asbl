import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { programmes } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Nos programmes",
  description:
    "Les cinq programmes de JAVA : entrepreneuriat, sécurité alimentaire (SECAL), éducation, santé-nutrition-WASH et environnement.",
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        title="Nos programmes"
        subtitle="Cinq axes d'intervention pour un développement durable au Kasaï-Central"
        image="/images/programs/secal/terrain-2.jpg"
        imageAlt="Activité de terrain du programme de sécurité alimentaire de JAVA"
      />

      <section className="bg-surface py-24">
        <div className="container-site grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme, i) => (
            <Reveal key={programme.slug} delay={i * 0.08}>
              <Card className="flex h-full flex-col overflow-hidden py-0">
                <div className="relative h-52 w-full">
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
                    Découvrir le programme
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
