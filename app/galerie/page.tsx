import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { MasonryGallery } from "@/components/masonry-gallery";
import { galleryImages, programmes } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Galerie",
  description:
    "Photos de terrain des activités et programmes de JAVA au Kasaï-Central, République Démocratique du Congo.",
};

export default function GaleriePage() {
  const extraImages = programmes.flatMap((p) => p.images).slice(0, 12);
  const allImages = [...galleryImages, ...extraImages];

  return (
    <>
      <PageHero
        title="Galerie"
        subtitle="Nos actions en images, sur le terrain, au Kasaï-Central"
        image="/images/gallery/home-2.jpg"
        imageAlt="Activité de terrain de JAVA au Kasaï-Central"
      />

      <section className="bg-surface py-24">
        <div className="container-site">
          <MasonryGallery images={allImages} />
        </div>
      </section>
    </>
  );
}
