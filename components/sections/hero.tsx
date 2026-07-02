import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <Image
        src="/images/gallery/home-1.jpg"
        alt="Communauté accompagnée par JAVA lors d'une activité de terrain au Kasaï-Central"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary-900/95 via-primary-900/60 to-primary-900/30"
        aria-hidden="true"
      />

      <div className="container-site relative z-10 pt-20">
        <p className="mb-4 inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
          {siteConfig.fullName}
        </p>
        <h1 className="max-w-3xl font-heading text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl">
          {siteConfig.slogan}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-100 sm:text-xl">
          {siteConfig.mission}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/programmes"
            className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
          >
            Découvrir nos programmes
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            href="/don"
            className={cn(buttonVariants({ variant: "white", size: "lg" }))}
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            Faire un don
          </Link>
        </div>
      </div>
    </section>
  );
}
