import { useState } from "react";
import { Reveal } from "./Reveal";
import { Mail, Send, Check, Loader2 } from "lucide-react";
import { useT } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

export function Contact() {
  const { t, lang } = useT();
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", website: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pending) return;

    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email) return;

    setPending(true);
    setError(null);

    try {
      const { data, error: invokeError } = await supabase.functions.invoke("submit-interest", {
        body: {
          name,
          email,
          locale: lang,
          website: form.website,
        },
      });

      if (invokeError) {
        throw invokeError;
      }

      if (data && typeof data === "object" && "error" in data && data.error) {
        throw new Error(String(data.error));
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError(t.contact.error);
    } finally {
      setPending(false);
    }
  };

  return (
    <section id="contact" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Reveal className="text-center">
          <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <Mail className="h-7 w-7" strokeWidth={1.75} />
          </span>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            {t.contact.eyebrow}
          </p>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-muted-foreground">{t.contact.sub}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          {submitted ? (
            <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                <Check className="h-7 w-7" strokeWidth={1.75} />
              </span>
              <h3 className="text-2xl font-bold">{t.contact.doneTitle}</h3>
              <p className="mt-2 text-muted-foreground">{t.contact.doneCopy}</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="relative rounded-3xl border border-border bg-card p-8 shadow-sm md:p-10"
            >
              {/* Honeypot — hidden from users, bots often fill it */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    {t.contact.name}
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    maxLength={120}
                    disabled={pending}
                    placeholder={t.contact.namePh}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="h-12 w-full rounded-xl border border-input bg-background px-4 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    {t.contact.email}
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    maxLength={254}
                    disabled={pending}
                    placeholder={t.contact.emailPh}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="h-12 w-full rounded-xl border border-input bg-background px-4 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60"
                  />
                </div>
              </div>

              {error ? (
                <p className="mt-4 text-sm text-red-600" role="alert">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={pending}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
              >
                {pending ? (
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                ) : (
                  <Send className="h-4 w-4" strokeWidth={1.75} />
                )}
                {pending ? t.contact.sending : t.contact.send}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
