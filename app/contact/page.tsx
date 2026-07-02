import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/sections/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { FacebookIcon } from "@/components/icons/facebook-icon";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez JAVA à Kananga, République Démocratique du Congo : email, téléphone, adresse et formulaire de contact.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contactez-nous"
        subtitle="Une question, un projet, une envie de collaborer ? Écrivez-nous."
        image="/images/offices/bureau-general.jpg"
        imageAlt="Bureau du siège social de JAVA à Kananga"
      />

      <section className="bg-surface py-24">
        <div className="container-site grid grid-cols-1 gap-16 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <h2 className="font-heading text-2xl font-bold text-primary-800">
              Envoyez-nous un message
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Nous répondons habituellement dans les meilleurs délais.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="rounded-2xl bg-surface-muted p-8">
              <h2 className="font-heading text-xl font-bold text-primary-800">
                Coordonnées
              </h2>
              <ul className="mt-6 space-y-5 text-sm text-neutral-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden="true" />
                  <span>
                    {siteConfig.address.street}, {siteConfig.address.city},{" "}
                    {siteConfig.address.province}
                    <br />
                    {siteConfig.address.country}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-accent-600" aria-hidden="true" />
                  <div className="flex flex-col">
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-primary-700">
                      {siteConfig.email}
                    </a>
                    <a href={`mailto:${siteConfig.emailSecondary}`} className="hover:text-primary-700">
                      {siteConfig.emailSecondary}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-accent-600" aria-hidden="true" />
                  <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-primary-700">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <FacebookIcon className="h-5 w-5 shrink-0 text-accent-600" />
                  <a
                    href={siteConfig.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-700"
                  >
                    Page Facebook de JAVA
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200">
              <iframe
                title="Localisation du siège social de JAVA à Kananga"
                src={`https://www.google.com/maps?q=${siteConfig.address.lat},${siteConfig.address.lng}&z=14&output=embed`}
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
