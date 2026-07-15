import { Reveal } from "./Reveal";
import { useT } from "@/lib/i18n";
import hanoi from "@/assets/city-hanoi.png.asset.json";
import hcmc from "@/assets/city-hcmc.png.asset.json";
import danang from "@/assets/city-danang.png.asset.json";

export function Cities() {
  const { t } = useT();
  const cities = [
    { name: t.cities.names.hanoi, country: t.cities.names.country, img: hanoi.url },
    { name: t.cities.names.hcmc, country: t.cities.names.country, img: hcmc.url },
    { name: t.cities.names.danang, country: t.cities.names.country, img: danang.url },
  ];
  return (
    <section id="cities" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            {t.cities.eyebrow}
          </p>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {t.cities.title}
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">{t.cities.sub}</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {cities.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1}>
              <div className="group relative h-96 overflow-hidden rounded-3xl">
                <img
                  src={c.img}
                  alt={`${c.name}, ${c.country}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-xs font-medium uppercase tracking-widest text-primary-foreground/70">
                    {c.country}
                  </p>
                  <h3 className="text-2xl font-bold text-primary-foreground">{c.name}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
