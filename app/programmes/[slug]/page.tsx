import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { programmes } from "@/lib/site-config";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programme = programmes.find((p) => p.slug === slug);
  if (!programme) return {};
  return {
    title: programme.titre,
    description: programme.resume,
  };
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = programmes.find((p) => p.slug === slug);
  if (!programme) notFound();

  return (
    <>
      <PageHero
        title={programme.titre}
        subtitle={programme.resume}
        image={programme.coverImage}
        imageAlt={programme.images[0]?.alt ?? programme.titre}
      />

      <section className="bg-surface py-24">
        <div className="container-site">
          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour aux programmes
          </Link>

          <Reveal className="mt-8 max-w-3xl space-y-5">
            {programme.contenu.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-neutral-700">
                {paragraph}
              </p>
            ))}
          </Reveal>

          {programme.images.length > 0 && (
            <div className="mt-16">
              <h2 className="font-heading text-2xl font-bold text-primary-800">
                Galerie du programme
              </h2>
              <div className="mt-6">
                <LightboxGallery images={programme.images} />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
