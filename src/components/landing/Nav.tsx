import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { DownloadNoticeDialog, type DownloadNotice } from "./StoreButtons";
import { useT } from "@/lib/i18n";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [notice, setNotice] = useState<DownloadNotice>(null);
  const { lang, setLang, t } = useT();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: t.nav.explore, href: "#explore" },
    { label: t.nav.features, href: "#features" },
    { label: t.nav.cities, href: "#cities" },
    { label: t.nav.book, href: "#lobook" },
    { label: t.nav.team, href: "#team" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const toggleBase =
    "relative flex items-center rounded-full border p-0.5 text-xs font-semibold transition-colors";
  const toggleBorder = scrolled
    ? "border-border bg-card"
    : "border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm";

  const pillActive = scrolled
    ? "bg-primary text-primary-foreground"
    : "bg-primary-foreground text-primary";
  const pillInactive = scrolled
    ? "text-foreground/70 hover:text-foreground"
    : "text-primary-foreground/80 hover:text-primary-foreground";

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center">
          <Logo light={!scrolled} className="h-14 md:h-16" />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`story-link text-sm font-medium transition-colors ${
                scrolled
                  ? "text-foreground/80 hover:text-foreground"
                  : "text-primary-foreground/90 hover:text-primary-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className={`${toggleBase} ${toggleBorder}`} role="group" aria-label="Language">
            <button
              type="button"
              onClick={() => setLang("vi")}
              aria-pressed={lang === "vi"}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "vi" ? pillActive : pillInactive
              }`}
            >
              VN
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "en" ? pillActive : pillInactive
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            onClick={() => setNotice("general")}
            className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:scale-105 sm:inline-flex ${
              scrolled
                ? "bg-primary text-primary-foreground"
                : "bg-primary-foreground text-primary"
            }`}
          >
            {t.nav.getApp}
          </button>
        </div>
      </div>
      <DownloadNoticeDialog notice={notice} onClose={() => setNotice(null)} />
    </motion.header>
  );
}
