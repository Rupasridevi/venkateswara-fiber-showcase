import { useState } from "react";
import { useI18n } from "@/lib/i18n";

type Status = "idle" | "sending" | "sent" | "failed";

const FIELD =
  "w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function EnquiryForm() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch("/api/public/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          phone: String(data.get("phone") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
          company_website: String(data.get("company_website") ?? ""),
          source: "website",
        }),
      });
      if (!response.ok) throw new Error(`enquiry rejected: ${response.status}`);
      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          {t.formName}
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={FIELD} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          {t.formPhone}
          <input
            name="phone"
            required
            minLength={7}
            maxLength={20}
            inputMode="tel"
            autoComplete="tel"
            className={FIELD}
          />
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium">
        {t.formEmail}
        <input name="email" type="email" maxLength={120} autoComplete="email" className={FIELD} />
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        {t.formMessage}
        <textarea name="message" required minLength={5} maxLength={1500} rows={4} className={FIELD} />
      </label>

      {/* Honeypot: a real visitor never sees or fills this, a bot usually does. */}
      <input
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute h-0 w-0 opacity-0"
      />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-sm hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? t.formSending : t.formSend}
        </button>
        {status === "sent" && <p className="text-sm font-semibold text-primary">{t.formSent}</p>}
        {status === "failed" && <p className="text-sm font-semibold text-destructive">{t.formFailed}</p>}
      </div>
    </form>
  );
}
