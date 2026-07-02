import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { ValeurIcon } from "@/components/valeur-icon";
import { valeurs } from "@/lib/site-config";

export function ValuesGrid() {
  return (
    <section className="bg-surface py-24">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-600">
            Nos valeurs
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-primary-800 sm:text-4xl">
            Huit valeurs qui guident notre action
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valeurs.map((valeur, i) => (
            <Reveal key={valeur.slug} delay={i * 0.05}>
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary-100">
                    <ValeurIcon icon={valeur.icon} className="h-6 w-6 text-secondary-700" />
                  </div>
                  <CardTitle className="mt-4 text-base">{valeur.titre}</CardTitle>
                  <CardDescription className="mt-2">{valeur.description}</CardDescription>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
