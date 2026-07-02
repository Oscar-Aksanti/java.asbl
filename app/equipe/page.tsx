import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { gouvernance } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Gouvernance",
  description:
    "La gouvernance de JAVA : Assemblée Générale, Conseil d'Administration, Direction / Coordination et Conseil des Sages.",
};

export default function EquipePage() {
  return (
    <>
      <PageHero
        title="Notre gouvernance"
        subtitle="Une structure claire au service de la mission de JAVA"
        image="/images/about/photo-equipe.jpg"
        imageAlt="Équipe de JAVA réunie lors d'une activité associative"
      />

      <section className="bg-surface py-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
              Structure organisationnelle
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800">
              Quatre instances qui font vivre JAVA
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-600">
              L&apos;association est organisée en quatre niveaux
              hiérarchiques, garants d&apos;une gouvernance transparente et
              participative.
            </p>
          </Reveal>

          <div className="relative mx-auto mt-16 max-w-2xl">
            <div
              className="absolute left-6 top-2 bottom-2 w-0.5 bg-neutral-200 sm:left-1/2"
              aria-hidden="true"
            />
            <ol className="space-y-10">
              {gouvernance.map((niveau, i) => (
                <Reveal key={niveau.niveau} delay={i * 0.1}>
                  <li className="relative flex gap-6 sm:justify-center">
                    <div
                      className="absolute left-6 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-white font-heading font-bold sm:left-1/2"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </div>
                    <div className="ml-16 rounded-2xl border border-neutral-200 bg-surface p-6 shadow-sm sm:ml-0 sm:w-full sm:max-w-lg">
                      <h3 className="font-heading text-xl font-bold text-primary-800">
                        {niveau.niveau}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                        {niveau.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={0.2} className="mx-auto mt-16 max-w-2xl overflow-hidden rounded-2xl border border-neutral-200 bg-surface-muted p-6">
            <p className="mb-4 text-center text-sm text-neutral-500">
              Schéma officiel de l&apos;organigramme de JAVA
            </p>
            <div className="relative h-72 w-full">
              <Image
                src="/images/team/organigramme.png"
                alt="Organigramme officiel de JAVA présentant les quatre niveaux de gouvernance"
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
