import { Reveal } from "./Reveal";
import { CalendarCheck } from "lucide-react";
import { StoreButtons } from "./StoreButtons";
import { useT } from "@/lib/i18n";

export function LoBook() {
  const { t } = useT();
  return (
    <section id="lobook" className="gradient-hero py-24 text-primary-foreground md:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <CalendarCheck className="h-7 w-7" strokeWidth={1.75} />
          </span>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            {t.lobook.eyebrow}
          </p>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {t.lobook.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-primary-foreground/80">
            {t.lobook.copy}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { t } = useT();
  return (
    <section id="get-app" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal>
          <div className="gradient-punch relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center text-primary md:px-16 md:py-24">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/30 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
            <div className="relative">
              <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                {t.finalCta.title}
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-lg text-primary/80">
                {t.finalCta.sub}
              </p>
              <div className="mt-9 flex justify-center">
                <StoreButtons variant="light" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
