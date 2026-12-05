import { Logo } from "./Logo";
import { Instagram } from "lucide-react";
import { useT } from "@/lib/i18n";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/lo.discover?hvrq=MWowZTk1OGFtenQ3eA==",
    icon: Instagram,
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@lo.discover?igshid=NTc4MTIwNjQ2YQ==",
    icon: ThreadsIcon,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@lo.discover?_r=1&_t=ZT-9Byz56ANpcc",
    icon: TikTokIcon,
  },
];

function ThreadsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8.2 12.4c0-2.7 1.8-4.6 4.3-4.6 2.7 0 4.4 2 4.4 4.9 0 4.1-2.7 6.7-6.5 6.7-3.2 0-5.5-2.2-5.5-5.3" />
      <path d="M12.5 7.8v6.4c0 1.6-1.1 2.7-2.6 2.7" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 6.2a4.8 4.8 0 0 0 4.4 3.6" />
      <path d="M14 4v11.1a3.7 3.7 0 1 1-3.1-3.6" />
    </svg>
  );
}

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
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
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
