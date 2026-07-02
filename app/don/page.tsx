import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, HandHeart, Sprout, GraduationCap, HeartPulse, Leaf } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { buttonVariants } from "@/components/ui/button";
import { FacebookIcon } from "@/components/icons/facebook-icon";
import { siteConfig, programmes } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Faire un don",
  description:
    "Soutenez les programmes de JAVA au Kasaï-Central : contactez-nous par email, téléphone ou Facebook pour faire un don.",
};

const programIcons = [HandHeart, Sprout, GraduationCap, HeartPulse, Leaf];

export default function DonPage() {
  return (
    <>
      <PageHero
        title="Faire un don"
        subtitle="Votre soutien renforce directement l'action de JAVA auprès des communautés du Kasaï-Central"
        image="/images/gallery/home-3.jpg"
        imageAlt="Activité de terrain soutenue par les donateurs de JAVA"
      />

      <section className="bg-surface py-24">
        <div className="container-site grid grid-cols-1 gap-16 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
              Pourquoi votre don compte
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800">
              Chaque contribution renforce un programme concret
            </h2>
            <p className="mt-6 leading-relaxed text-neutral-600">
              JAVA ne dispose pas encore d&apos;une plateforme de paiement en
              ligne : pour garantir la transparence et la bonne utilisation de
              chaque don, nous privilégions un contact direct avec chaque
              donateur afin de convenir ensemble des modalités les plus
              adaptées.
            </p>

            <ul className="mt-8 space-y-4">
              {programmes.map((programme, i) => {
                const Icon = programIcons[i] ?? HandHeart;
                return (
                  <li
                    key={programme.slug}
                    className="flex items-start gap-4 rounded-xl bg-surface-muted p-5"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-600" aria-hidden="true" />
                    <div>
                      <p className="font-heading text-base font-bold text-primary-800">
                        {programme.titre}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                        {programme.resume}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="rounded-2xl bg-primary-800 p-8 text-white">
              <h2 className="font-heading text-xl font-bold">
                Contactez-nous pour faire un don
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-200">
                Écrivez-nous ou appelez-nous : nous reviendrons vers vous
                rapidement pour discuter de la meilleure façon de soutenir
                nos programmes.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Faire un don à JAVA")}`}
                  className={cn(buttonVariants({ variant: "accent", size: "lg" }), "w-full")}
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  Nous écrire par e-mail
                </a>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className={cn(buttonVariants({ variant: "white", size: "lg" }), "w-full")}
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
                <a
                  href={siteConfig.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full border-white/30 text-white hover:bg-white/10")}
                >
                  <FacebookIcon className="h-5 w-5" />
                  Nous suivre sur Facebook
                </a>
              </div>

              <p className="mt-6 text-xs text-neutral-300">
                Vous pouvez aussi passer directement par notre{" "}
                <Link href="/contact" className="underline hover:text-white">
                  formulaire de contact
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
