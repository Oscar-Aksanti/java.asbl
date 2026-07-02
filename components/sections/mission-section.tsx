import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

export function MissionSection() {
  return (
    <section className="bg-surface py-24">
      <div className="container-site">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
            Notre mission
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800 sm:text-4xl">
            Une dynamique multisectorielle au service du Kasaï-Central
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-600">
            {siteConfig.mission}
          </p>
          <p className="mt-4 text-base leading-relaxed text-neutral-500">
            {siteConfig.fullName} est une {siteConfig.legalForm.toLowerCase()},
            créée le {siteConfig.founded} et basée à Kananga, en République
            Démocratique du Congo.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
