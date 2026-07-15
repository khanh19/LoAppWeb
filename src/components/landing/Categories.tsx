import { Reveal } from "./Reveal";
import { Utensils, Coffee, Wine, PartyPopper, Route, Footprints } from "lucide-react";
import { useT } from "@/lib/i18n";

export function Categories() {
  const { t } = useT();
  const categories = [
    { icon: Utensils, label: t.categories.labels.restaurants },
    { icon: Coffee, label: t.categories.labels.cafes },
    { icon: Wine, label: t.categories.labels.bars },
    { icon: PartyPopper, label: t.categories.labels.entertainment },
    { icon: Route, label: t.categories.labels.itineraries },
    { icon: Footprints, label: t.categories.labels.visits },
  ];

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
            {t.categories.title}
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">{t.categories.sub}</p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.label} delay={i * 0.05}>
                <div className="group flex flex-col items-center gap-3 rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl">
                  <span className="gradient-punch flex h-14 w-14 items-center justify-center rounded-2xl text-primary shadow-md transition-transform group-hover:scale-110">
                    <Icon className="h-7 w-7" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm font-semibold">{c.label}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
