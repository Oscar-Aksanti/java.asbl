import Image from "next/image";

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
}: {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative flex h-[50vh] min-h-[380px] items-end overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/50 to-primary-900/20"
        aria-hidden="true"
      />
      <div className="container-site relative z-10 pb-14 pt-32">
        <h1 className="font-heading text-4xl font-extrabold text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg text-neutral-100">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
