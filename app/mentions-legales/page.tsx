import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales de JAVA (Jeune Amour Vision Actions), ASBL de droit congolais.",
};

export default function MentionsLegalesPage() {
  return (
    <section className="bg-surface py-32">
      <div className="container-site max-w-3xl">
        <h1 className="font-heading text-3xl font-bold text-primary-800 sm:text-4xl">
          Mentions légales
        </h1>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-accent-200 bg-accent-50 p-5 text-sm text-accent-800">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            Ce document est un modèle générique fourni à titre indicatif. Il
            doit être relu et validé par un professionnel du droit congolais
            avant toute publication officielle.
          </p>
        </div>

        <div className="prose prose-neutral mt-10 max-w-none space-y-8 text-neutral-700">
          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">1. Éditeur du site</h2>
            <p className="mt-3 leading-relaxed">
              Le présent site est édité par {siteConfig.fullName}, {siteConfig.legalForm},
              créée le {siteConfig.founded}, dont le siège social est situé{" "}
              {siteConfig.address.street}, {siteConfig.address.city},{" "}
              {siteConfig.address.province}, {siteConfig.address.country}.
            </p>
            <p className="mt-3 leading-relaxed">
              Contact : {siteConfig.email} — {siteConfig.phone}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">2. Directeur de publication</h2>
            <p className="mt-3 leading-relaxed">
              La direction de la publication est assurée par la Direction /
              Coordination de {siteConfig.name}, organe de gestion
              opérationnelle de l&apos;association.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">3. Hébergement</h2>
            <p className="mt-3 leading-relaxed">
              Les informations relatives à l&apos;hébergeur du présent site
              seront communiquées sur demande auprès de {siteConfig.email}.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">4. Propriété intellectuelle</h2>
            <p className="mt-3 leading-relaxed">
              L&apos;ensemble des textes, photographies et éléments graphiques
              présents sur ce site sont la propriété de {siteConfig.name} ou
              sont utilisés avec l&apos;autorisation de leurs auteurs. Toute
              reproduction, même partielle, est soumise à autorisation
              préalable.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">5. Responsabilité</h2>
            <p className="mt-3 leading-relaxed">
              {siteConfig.name} s&apos;efforce d&apos;assurer l&apos;exactitude
              et la mise à jour des informations diffusées sur ce site, sans
              pouvoir garantir l&apos;absence totale d&apos;erreurs ou
              d&apos;omissions.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">6. Droit applicable</h2>
            <p className="mt-3 leading-relaxed">
              Les présentes mentions légales sont soumises au droit de la
              République Démocratique du Congo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
