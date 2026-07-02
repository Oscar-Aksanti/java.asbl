import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { ValeurIcon } from "@/components/valeur-icon";
import { valeurs } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Nos valeurs",
  description:
    "Les huit valeurs qui guident l'action de JAVA au Kasaï-Central : civisme, amour, partage, inclusion, entrepreneuriat, travail, bienveillance et intégrité.",
};

export default function ValeursPage() {
  return (
    <>
      <PageHero
        title="Nos valeurs"
        subtitle="Huit principes qui inspirent chacune de nos actions sur le terrain"
        image="/images/about/valeurs-1.jpg"
        imageAlt="Activité communautaire illustrant les valeurs portées par JAVA"
      />

      <section className="bg-surface py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valeurs.map((valeur, i) => (
              <Reveal key={valeur.slug} delay={i * 0.05}>
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-100">
                      <ValeurIcon icon={valeur.icon} className="h-7 w-7 text-secondary-700" />
                    </div>
                    <CardTitle className="mt-5 text-lg">{valeur.titre}</CardTitle>
                    <CardDescription className="mt-2">{valeur.description}</CardDescription>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="relative h-64 overflow-hidden rounded-2xl">
              <Image
                src="/images/about/valeurs-1.jpg"
                alt="Membres de JAVA en action lors d'une activité communautaire"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-64 overflow-hidden rounded-2xl">
              <Image
                src="/images/about/valeurs-2.jpg"
                alt="Rencontre communautaire illustrant l'esprit de partage de JAVA"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
