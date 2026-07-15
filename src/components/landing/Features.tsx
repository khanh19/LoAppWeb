import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { Compass, Sparkles, Scale, Users, CalendarPlus, Bookmark } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useT } from "@/lib/i18n";
import step1 from "@/assets/rank-step1.png.asset.json";
import step2 from "@/assets/rank-step2.png.asset.json";
import step3 from "@/assets/rank-step3.png.asset.json";
import profile from "@/assets/profile.png.asset.json";
import planEdit from "@/assets/plan-edit.png.asset.json";
import planSave from "@/assets/plan-save.png.asset.json";

const icons: LucideIcon[] = [Compass, Sparkles, Scale, CalendarPlus, Bookmark, Users];
const imgs = [step1.url, step2.url, step3.url, planEdit.url, planSave.url, profile.url];
const ids = ["features", undefined, undefined, undefined, undefined, undefined];

export function Features() {
  const { t } = useT();
  const items = t.features.items;

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-24 px-5 md:gap-36 md:px-8">
        {items.map((f, i) => {
          const reversed = i % 2 === 1;
          const Icon = icons[i];
          const isRankStart = i === 0;
          return (
            <div key={f.title} className="flex flex-col gap-10">
              {isRankStart && (
                <Reveal>
                  <div className="text-center">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
                      {t.features.header.eyebrow}
                    </p>
                    <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">{t.features.header.title}</h2>
                    <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">{t.features.header.sub}</p>
                  </div>
                </Reveal>
              )}

              <div id={ids[i]} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                <Reveal y={40} className={reversed ? "md:order-2" : ""}>
                  <Tilt className="flex w-full justify-center">
                    <div className="relative">
                      <div className="absolute -inset-2 -z-10 rounded-[4rem] feature-glow blur-2xl" />
                      <img
                        src={imgs[i]}
                        alt={f.title}
                        loading="lazy"
                        className="block w-[54rem] max-w-none h-auto object-contain drop-shadow-2xl"
                      />
                    </div>
                  </Tilt>
                </Reveal>

                <Reveal delay={0.1} className={reversed ? "md:order-1" : ""}>
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">{f.eyebrow}</p>
                  <h3 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">{f.title}</h3>
                  <p className="mt-4 max-w-md text-lg text-muted-foreground">{f.copy}</p>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {f.bullets.map((b) => (
                      <li key={b} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium">
                        {b}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
