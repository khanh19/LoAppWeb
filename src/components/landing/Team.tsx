import { Reveal } from "./Reveal";
import { useT } from "@/lib/i18n";
import nam from "@/assets/team-nam.png";
import phuc from "@/assets/team-phuc.png";
import khanh from "@/assets/team-khanh.png";
import thu from "@/assets/team-thu.png";
import stephen from "@/assets/team-stephen.png";

const rows = [
  [nam, khanh],
  [phuc, thu, stephen],
];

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

        <div className="flex flex-col gap-y-12">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex flex-wrap justify-center gap-x-8 gap-y-12">
              {row.map((img, i) => {
                const m = t.team.members[rowIndex === 0 ? i : i + 2];
                return (
                  <Reveal
                    key={m.name}
                    delay={(rowIndex * 2 + i) * 0.1}
                    y={40}
                    className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]"
                  >
                    <figure className="group flex flex-col items-center text-center">
                      <div className="relative mb-6 overflow-hidden rounded-[2rem] border border-border bg-card shadow-lg">
                        <div className="absolute -inset-2 -z-10 rounded-[2.5rem] bg-accent/20 blur-2xl" />
                        <img
                          src={img}
                          alt={`${m.name} — ${m.role}`}
                          loading="lazy"
                          className="aspect-square w-full max-w-[20rem] object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <figcaption className="w-full max-w-[20rem]">
                        <h3 className="text-2xl font-extrabold tracking-tight">{m.name}</h3>
                        <p className="mt-1 text-xs font-semibold uppercase leading-snug tracking-widest text-accent">
                          {m.role}
                        </p>
                      </figcaption>
                    </figure>
                  </Reveal>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
