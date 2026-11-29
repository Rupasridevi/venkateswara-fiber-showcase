import { createFileRoute } from "@tanstack/react-router";

const MAX_NAME = 80;
const MAX_PHONE = 20;
const MAX_EMAIL = 120;
const MAX_MESSAGE = 1500;
const DUPLICATE_WINDOW_MS = 60_000;

type EnquiryBody = {
  name: string;
  phone: string;
  email: string | null;
  message: string;
  source: string;
};

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Reads JSON first, then form posts, so the endpoint works from the form and the helper. */
async function readFields(request: Request): Promise<Record<string, unknown> | null> {
  const type = request.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) {
      const body = await request.json();
      return body && typeof body === "object" ? (body as Record<string, unknown>) : null;
    }
    if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
      const form = await request.formData();
      const out: Record<string, unknown> = {};
      for (const [key, value] of form.entries()) out[key] = value;
      return out;
    }
  } catch {
    return null;
  }
  return null;
}

function validate(fields: Record<string, unknown>): { body: EnquiryBody } | { error: string } {
  // Hidden field a real visitor never fills: a filled one is a bot.
  if (text(fields["company_website"], 200)) return { error: "spam" };

  const name = text(fields["name"], MAX_NAME);
  const phone = text(fields["phone"], MAX_PHONE);
  const email = text(fields["email"], MAX_EMAIL);
  const message = text(fields["message"], MAX_MESSAGE);
  const source = text(fields["source"], 30) || "website";

  if (name.length < 2) return { error: "name" };
  if (phone.length < 7 || !/^[0-9+\-\s()]+$/.test(phone)) return { error: "phone" };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: "email" };
  if (message.length < 5) return { error: "message" };

  return { body: { name, phone, email: email || null, message, source } };
}

export const Route = createFileRoute("/api/public/enquiries")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const fields = await readFields(request);
        if (!fields) return Response.json({ ok: false, error: "bad_request" }, { status: 400 });

        const checked = validate(fields);
        if ("error" in checked) {
          const status = checked.error === "spam" ? 400 : 422;
          return Response.json({ ok: false, error: checked.error }, { status });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        // One enquiry per phone per minute, so the form cannot be flooded.
        const { data: recent } = await supabaseAdmin
          .from("enquiries")
          .select("id")
          .eq("phone", checked.body.phone)
          .gte("created_at", new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString())
          .limit(1);

        if (recent && recent.length > 0) {
          return Response.json({ ok: false, error: "too_many" }, { status: 429 });
        }

        const { error } = await supabaseAdmin.from("enquiries").insert(checked.body);
        if (error) {
          console.error("enquiry insert failed:", error.message);
          return Response.json({ ok: false, error: "save_failed" }, { status: 500 });
        }

        return Response.json({ ok: true }, { status: 201 });
      },
    },
  },
});
