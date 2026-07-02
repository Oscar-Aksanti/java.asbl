import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function DonCta() {
  return (
    <section className="bg-primary-800 py-20">
      <div className="container-site">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Votre soutien change des vies au Kasaï-Central
          </h2>
          <p className="max-w-xl text-neutral-200">
            Chaque contribution aide JAVA à renforcer ses programmes
            d&apos;entrepreneuriat, de sécurité alimentaire, d&apos;éducation,
            de santé et d&apos;environnement auprès des communautés les plus
            vulnérables.
          </p>
          <Link
            href="/don"
            className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
          >
            Faire un don
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
