import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de JAVA (Jeune Amour Vision Actions) concernant le traitement des données personnelles.",
};

export default function ConfidentialitePage() {
  return (
    <section className="bg-surface py-32">
      <div className="container-site max-w-3xl">
        <h1 className="font-heading text-3xl font-bold text-primary-800 sm:text-4xl">
          Politique de confidentialité
        </h1>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-accent-200 bg-accent-50 p-5 text-sm text-accent-800">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            Ce document est un modèle générique fourni à titre indicatif. Il
            doit être relu et validé par un professionnel du droit avant
            toute publication officielle.
          </p>
        </div>

        <div className="prose prose-neutral mt-10 max-w-none space-y-8 text-neutral-700">
          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">1. Données collectées</h2>
            <p className="mt-3 leading-relaxed">
              Lorsque vous utilisez notre formulaire de contact, nous
              collectons votre nom, votre adresse e-mail, le sujet et le
              contenu de votre message. Aucune autre donnée personnelle
              n&apos;est collectée par ce site.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">2. Utilisation des données</h2>
            <p className="mt-3 leading-relaxed">
              Les données transmises via le formulaire de contact sont
              utilisées exclusivement pour répondre à votre demande. Elles
              sont traitées par {siteConfig.fullName} et, le cas échéant,
              par notre prestataire de formulaire (Formspree) chargé
              d&apos;acheminer le message vers notre adresse e-mail.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">3. Conservation</h2>
            <p className="mt-3 leading-relaxed">
              Vos données sont conservées le temps nécessaire au traitement
              de votre demande, puis supprimées ou archivées de manière
              sécurisée.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">4. Vos droits</h2>
            <p className="mt-3 leading-relaxed">
              Vous pouvez à tout moment demander l&apos;accès, la
              rectification ou la suppression de vos données personnelles en
              nous contactant à {siteConfig.email}.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">5. Cookies</h2>
            <p className="mt-3 leading-relaxed">
              Ce site n&apos;utilise pas de cookies de suivi publicitaire ou
              de traceurs tiers à des fins commerciales.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-primary-800">6. Contact</h2>
            <p className="mt-3 leading-relaxed">
              Pour toute question relative à cette politique de
              confidentialité, contactez-nous à {siteConfig.email} ou au{" "}
              {siteConfig.phone}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
