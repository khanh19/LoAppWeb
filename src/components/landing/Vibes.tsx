import { Reveal } from "./Reveal";
import { Coffee, Sparkles, Moon, Gem } from "lucide-react";
import { useT } from "@/lib/i18n";

const icons = [Coffee, Sparkles, Moon, Gem];
const bgs = [
  "bg-[oklch(0.93_0.02_253.9)]",
  "bg-[oklch(0.90_0.08_84.5)]",
  "bg-[oklch(0.88_0.03_264.7)]",
  "bg-[oklch(0.95_0.02_253.9)]",
];

export function Vibes() {
  const { t } = useT();
  return (
    <section className="bg-secondary/50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            {t.vibes.eyebrow}
          </p>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {t.vibes.title}
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">{t.vibes.sub}</p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {t.vibes.items.map((v, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={v.title} delay={i * 0.08}>
                <div
                  className={`flex items-start gap-4 rounded-3xl p-6 transition-transform hover:scale-[1.02] ${bgs[i]}`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-card text-primary">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-primary">{v.title}</h3>
                    <p className="mt-1 text-primary/70">{v.copy}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
