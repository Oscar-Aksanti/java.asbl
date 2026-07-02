import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { actualites } from "@/lib/site-config";

export function generateStaticParams() {
  return actualites.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = actualites.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.titre,
    description: article.resume,
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ActualiteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = actualites.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <>
      <PageHero
        title={article.titre}
        subtitle={formatDate(article.date)}
        image={article.image}
        imageAlt={article.imageAlt}
      />

      <section className="bg-surface py-24">
        <div className="container-site">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour aux actualités
          </Link>

          <Reveal className="mt-8 max-w-3xl space-y-5">
            {article.contenu.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-neutral-700">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
