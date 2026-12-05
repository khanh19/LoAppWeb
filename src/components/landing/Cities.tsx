import { Reveal } from "./Reveal";
import { useT } from "@/lib/i18n";
import hanoi from "@/assets/city-hanoi.png";
import hcmc from "@/assets/city-hcmc.png";
import danang from "@/assets/city-danang.png";

export function Cities() {
  const { t } = useT();
  const cities = [
    { name: t.cities.names.hanoi, country: t.cities.names.country, img: hanoi },
    { name: t.cities.names.hcmc, country: t.cities.names.country, img: hcmc },
    { name: t.cities.names.danang, country: t.cities.names.country, img: danang },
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
                <div className="absolute bottom-0 left-0 p-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                  <p className="text-xs font-medium uppercase tracking-widest text-white/80">
                    {c.country}
                  </p>
                  <h3 className="text-2xl font-bold text-white">{c.name}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
