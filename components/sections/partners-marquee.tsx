import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

export function PartnersMarquee() {
  return (
    <section className="bg-surface py-20">
      <div className="container-site">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
            Nos partenaires
          </p>
          <h2 className="mt-4 font-heading text-2xl font-bold text-primary-800 sm:text-3xl">
            Des acteurs unis pour protéger la vie humaine
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-16">
          <div className="flex h-20 w-40 items-center justify-center rounded-xl bg-surface-muted px-6">
            <span className="font-heading text-2xl font-extrabold text-primary-700">FAO</span>
          </div>
          <div className="relative h-20 w-40 overflow-hidden rounded-xl bg-surface-muted">
            <Image
              src="/images/partners/logo-coa-hdp.jpg"
              alt="Logo de la coalition COA-HDP, partenaire de JAVA"
              fill
              sizes="160px"
              className="object-contain p-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
