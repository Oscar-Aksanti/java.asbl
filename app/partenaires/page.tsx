import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { partenaires } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Nos partenaires",
  description:
    "JAVA collabore avec la FAO et la coalition COA-HDP pour protéger et préserver la vie humaine au Kasaï-Central.",
};

export default function PartenairesPage() {
  return (
    <>
      <PageHero
        title="Nos partenaires"
        subtitle="Des acteurs mondiaux unis par un engagement commun"
        image="/images/partners/fao-visite.jpg"
        imageAlt="Visite d'une délégation de la FAO dans le cadre du partenariat FAO-JAVA"
      />

      <section className="bg-surface py-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="leading-relaxed text-neutral-600">
              « JAVA collabore avec des acteurs mondiaux unis par un
              engagement commun : protéger et préserver la vie humaine. »
            </p>
          </Reveal>

          <div className="mt-16 space-y-20">
            <Reveal>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <span className="inline-flex items-center rounded-full bg-primary-100 px-4 py-2 font-heading text-xl font-extrabold text-primary-700">
                    FAO
                  </span>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-primary-800">
                    Organisation des Nations Unies pour l&apos;alimentation et l&apos;agriculture
                  </h2>
                  <p className="mt-4 leading-relaxed text-neutral-600">
                    {partenaires[0].description}
                  </p>
                </div>
                <div className="relative h-64 overflow-hidden rounded-2xl">
                  <Image
                    src={partenaires[0].image!}
                    alt={partenaires[0].imageAlt!}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
                <div className="relative h-40 w-40 overflow-hidden rounded-2xl bg-surface-muted lg:order-2">
                  <Image
                    src={partenaires[1].logo!}
                    alt="Logo de la coalition COA-HDP"
                    fill
                    sizes="160px"
                    className="object-contain p-4"
                  />
                </div>
                <div className="lg:order-1">
                  <span className="inline-flex items-center rounded-full bg-secondary-100 px-4 py-2 font-heading text-xl font-extrabold text-secondary-700">
                    COA-HDP
                  </span>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-primary-800">
                    Charte de coordination signée le 3 février 2026
                  </h2>
                  <p className="mt-4 leading-relaxed text-neutral-600">
                    {partenaires[1].description}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <LightboxGallery
                  images={(partenaires[1].images ?? []).map((src, i) => ({
                    src,
                    alt: `Signature de la charte COA-HDP par les représentants de JAVA à Kananga (${i + 1})`,
                  }))}
                  columns="sm:grid-cols-2 lg:grid-cols-4"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
