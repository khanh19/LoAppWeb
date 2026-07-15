import { useState } from "react";
import { Reveal } from "./Reveal";
import { Mail, Send, Check } from "lucide-react";
import { useT } from "@/lib/i18n";

export function Contact() {
  const { t } = useT();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim() && form.email.trim()) {
      setSubmitted(true);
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
          <p className="mx-auto mt-5 max-w-lg text-lg text-muted-foreground">
            {t.contact.sub}
          </p>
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
              className="rounded-3xl border border-border bg-card p-8 shadow-sm md:p-10"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">
                    {t.contact.name}
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder={t.contact.namePh}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="h-12 w-full rounded-xl border border-input bg-background px-4 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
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
                    placeholder={t.contact.emailPh}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="h-12 w-full rounded-xl border border-input bg-background px-4 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 md:w-auto"
              >
                <Send className="h-4 w-4" strokeWidth={1.75} />
                {t.contact.send}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
