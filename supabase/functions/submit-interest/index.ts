import { withSupabase, type SupabaseContext } from "npm:@supabase/server@^1";

type InterestBody = {
  name?: unknown;
  email?: unknown;
  locale?: unknown;
  website?: unknown; // honeypot — must stay empty
};

const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

function readEnv(name: string): string | null {
  const value = Deno.env.get(name)?.trim();
  if (!value) return null;
  // Strip surrounding quotes if copied from dashboard/CLI with quotes included.
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).trim();
  }
  return value;
}

function json(data: Record<string, unknown>, status = 200): Response {
  return Response.json(data, { status });
}

function asTrimmedString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

async function sendNotificationEmail(input: {
  name: string;
  email: string;
  locale: string | null;
}): Promise<{ ok: true } | { ok: false; message: string }> {
  const apiKey = readEnv("RESEND_API_KEY");
  const from = readEnv("RESEND_FROM_EMAIL");
  const to = readEnv("INTEREST_NOTIFICATION_EMAIL");

  if (!apiKey || !from || !to) {
    console.error("Missing email env:", {
      hasApiKey: Boolean(apiKey),
      hasFrom: Boolean(from),
      hasTo: Boolean(to),
    });
    return {
      ok: false,
      message: "Email notification is not configured",
    };
  }

  const localeLabel = input.locale ?? "unknown";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New Lô! interest: ${input.name}`,
      text: [
        "Someone submitted interest on the Lô! landing page.",
        "",
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Locale: ${localeLabel}`,
        `Time: ${new Date().toISOString()}`,
      ].join("\n"),
      html: `
        <h2>New interest submission</h2>
        <p>Someone submitted interest on the Lô! landing page.</p>
        <ul>
          <li><strong>Name:</strong> ${escapeHtml(input.name)}</li>
          <li><strong>Email:</strong> ${escapeHtml(input.email)}</li>
          <li><strong>Locale:</strong> ${escapeHtml(localeLabel)}</li>
          <li><strong>Time:</strong> ${new Date().toISOString()}</li>
        </ul>
      `,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    let resendMessage = body;
    try {
      const parsed = JSON.parse(body) as { message?: string };
      if (parsed.message) resendMessage = parsed.message;
    } catch {
      // keep raw body
    }
    console.error("Resend error:", {
      status: res.status,
      from,
      to,
      message: resendMessage,
    });
    return { ok: false, message: resendMessage };
  }

  return { ok: true };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const handler = async (req: Request, ctx: SupabaseContext): Promise<Response> => {
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  let body: InterestBody;
  try {
    body = (await req.json()) as InterestBody;
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  // Honeypot: bots often fill hidden fields. Treat as success without storing.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return json({ ok: true });
  }

  const name = asTrimmedString(body.name, 120);
  const emailRaw = asTrimmedString(body.email, 254);
  const locale =
    typeof body.locale === "string" && ["en", "vi"].includes(body.locale) ? body.locale : null;

  if (!name || !emailRaw || !EMAIL_RE.test(emailRaw)) {
    return json({ error: "Please provide a valid name and email." }, 400);
  }

  const email = emailRaw.toLowerCase();
  const supabase = ctx.supabaseAdmin;

  if (!supabase) {
    console.error("supabaseAdmin is unavailable");
    return json({ error: "Unable to save your info right now." }, 500);
  }

  const { data: existing, error: existingError } = await supabase
    .from("interest_submissions")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (existingError) {
    console.error("Lookup error:", existingError);
    return json({ error: "Unable to save your info right now." }, 500);
  }

  if (existing) {
    // Idempotent success — no duplicate row or email.
    return json({ ok: true, duplicate: true });
  }

  const { error: insertError } = await supabase.from("interest_submissions").insert({
    name,
    email,
    locale,
  });

  if (insertError) {
    // Race on unique email: treat as duplicate success.
    if (insertError.code === "23505") {
      return json({ ok: true, duplicate: true });
    }
    console.error("Insert error:", insertError);
    return json({ error: "Unable to save your info right now." }, 500);
  }

  const emailResult = await sendNotificationEmail({ name, email, locale });
  if (!emailResult.ok) {
    // Submission is already stored; log soft failure without failing the user.
    console.error(emailResult.message);
  }

  return json({ ok: true, notified: emailResult.ok });
};

export default {
  fetch: withSupabase({ auth: "publishable" }, handler),
};
