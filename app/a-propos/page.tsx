import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { objectifs, bureaux, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez l'histoire, la mission et les objectifs de JAVA (Jeune Amour Vision Actions), ASBL créée en 2018 à Kananga, RDC.",
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        title="À propos de JAVA"
        subtitle="Jeune Amour Vision Actions, une ASBL engagée pour les communautés du Kasaï-Central"
        image="/images/about/photo-equipe.jpg"
        imageAlt="Équipe de terrain de JAVA lors d'une activité communautaire"
      />

      <section className="bg-surface py-24">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
              Notre histoire
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800">
              Créée en 2018, engagée pour durer
            </h2>
            <p className="mt-6 leading-relaxed text-neutral-600">
              {siteConfig.fullName} est une association sans but lucratif
              (ASBL), apolitique, à durée indéterminée, créée le{" "}
              {siteConfig.founded} à Kananga, dans la province du
              Kasaï-Central, en République Démocratique du Congo.
            </p>
            <p className="mt-4 leading-relaxed text-neutral-600">
              Depuis sa création, JAVA œuvre sous le slogan « {siteConfig.slogan} »,
              avec pour ambition de créer une dynamique multisectorielle pour
              la promotion d&apos;un environnement sain, et de contribuer au
              développement social, économique, intellectuel, moral et
              culturel des communautés de la région.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="relative h-80 overflow-hidden rounded-2xl lg:h-96">
            <Image
              src="/images/about/diagramme-approche.jpg"
              alt="Diagramme illustrant l'approche méthodologique de JAVA"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-muted py-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
              Nos objectifs
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800">
              Neuf objectifs pour un développement durable
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {objectifs.map((objectif, i) => (
              <Reveal key={objectif} delay={i * 0.04}>
                <div className="flex items-start gap-3 rounded-xl bg-surface p-5 shadow-sm">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-secondary-600"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-neutral-700">{objectif}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
              Nos bureaux
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800">
              Présents à Kananga et à Luiza
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {bureaux.map((bureau, i) => (
              <Reveal key={bureau.nom} delay={i * 0.1}>
                <Card className="overflow-hidden py-0">
                  <div className="relative h-56 w-full">
                    <Image
                      src={bureau.image}
                      alt={bureau.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="pt-6">
                    <h3 className="font-heading text-lg font-bold text-primary-800">
                      {bureau.nom}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {bureau.description}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-12 overflow-hidden rounded-2xl border border-neutral-200">
            <iframe
              title="Localisation du siège social de JAVA à Kananga"
              src={`https://www.google.com/maps?q=${siteConfig.address.lat},${siteConfig.address.lng}&z=14&output=embed`}
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
