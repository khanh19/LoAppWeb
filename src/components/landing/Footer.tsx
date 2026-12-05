import { Logo } from "./Logo";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { useT } from "@/lib/i18n";

export function Footer() {
  const { t } = useT();
  return (
    <footer className="bg-ink py-14 text-ink-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 md:flex-row md:justify-between md:px-8">
        <div className="text-center md:text-left">
          <Logo light className="mx-auto h-16 md:mx-0 md:h-20" />
          <p className="mt-3 text-sm text-ink-foreground/70">{t.footer.tagline}</p>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="#explore" className="text-ink-foreground/80 hover:text-ink-foreground">{t.nav.explore}</a>
          <a href="#features" className="text-ink-foreground/80 hover:text-ink-foreground">{t.nav.features}</a>
          <a href="#cities" className="text-ink-foreground/80 hover:text-ink-foreground">{t.nav.cities}</a>
          <a href="#lobook" className="text-ink-foreground/80 hover:text-ink-foreground">{t.nav.book}</a>
          <a href="#team" className="text-ink-foreground/80 hover:text-ink-foreground">{t.nav.team}</a>
          <a href="#contact" className="text-ink-foreground/80 hover:text-ink-foreground">{t.nav.contact}</a>
        </nav>

        <div className="flex gap-4">
          {[Instagram, Facebook, Youtube].map((Icon, i) => (
            <a
              key={i}
              href="#get-app"
              aria-label="Social link"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-ink-foreground/15 px-5 pt-6 text-center text-xs text-ink-foreground/60 md:px-8">
        © {new Date().getFullYear()} Lô! · {t.footer.made}
      </div>
    </footer>
  );
}
