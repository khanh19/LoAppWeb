import { Reveal } from "./Reveal";
import { useT } from "@/lib/i18n";
import nam from "@/assets/team-nam.png.asset.json";
import phuc from "@/assets/team-phuc.png.asset.json";
import khanh from "@/assets/team-khanh.png.asset.json";

const imgs = [nam.url, phuc.url, khanh.url];

export function Team() {
  const { t } = useT();
  return (
    <section id="team" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mb-14 text-center md:mb-20">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
              {t.team.eyebrow}
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
              {t.team.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              {t.team.sub}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
          {t.team.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1} y={40}>
              <figure className="group flex flex-col items-center text-center">
                <div className="relative mb-6 overflow-hidden rounded-[2rem] border border-border bg-card shadow-lg">
                  <div className="absolute -inset-2 -z-10 rounded-[2.5rem] bg-accent/20 blur-2xl" />
                  <img
                    src={imgs[i]}
                    alt={`${m.name} — ${m.role}`}
                    loading="lazy"
                    className="aspect-square w-full max-w-[20rem] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption>
                  <h3 className="text-2xl font-extrabold tracking-tight">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-accent">
                    {m.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
