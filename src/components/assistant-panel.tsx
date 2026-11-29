import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useI18n } from "@/lib/i18n";
import { askFiberAssistant, type AssistantTurn } from "@/lib/fiber-assistant.functions";

const FIELD =
  "w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function AssistantPanel() {
  const { t } = useI18n();
  const ask = useServerFn(askFiberAssistant);
  const [turns, setTurns] = useState<AssistantTurn[]>([]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [handoff, setHandoff] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onAsk(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || busy) return;

    const history = turns;
    setTurns([...history, { role: "user", text: trimmed }]);
    setQuestion("");
    setBusy(true);
    try {
      const result = await ask({ data: { question: trimmed, history } });
      setTurns((current) => [
        ...current,
        { role: "assistant", text: result.answer || t.asstFailed },
      ]);
    } catch (error) {
      console.error(error);
      setTurns((current) => [...current, { role: "assistant", text: t.asstFailed }]);
    } finally {
      setBusy(false);
    }
  }

  async function onHandoff(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    if (!name || !phone || handoff === "sending") return;

    const transcript = turns
      .map((turn) => `${turn.role === "user" ? "Buyer" : "Helper"}: ${turn.text}`)
      .join("\n");

    setHandoff("sending");
    try {
      const response = await fetch("/api/public/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email: "",
          message: transcript.slice(0, 1400),
          company_website: "",
          source: "assistant",
        }),
      });
      if (!response.ok) throw new Error(`handoff rejected: ${response.status}`);
      setHandoff("sent");
      form.reset();
    } catch (error) {
      console.error(error);
      setHandoff("failed");
    }
  }

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <h3 className="font-display text-xl font-bold text-primary">{t.asstTitle}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{t.asstText}</p>

      <div className="mt-4 grid max-h-72 gap-3 overflow-y-auto">
        {turns.length === 0 && (
          <p className="rounded-lg bg-secondary px-4 py-3 text-sm text-muted-foreground">
            {t.asstPlaceholder}
          </p>
        )}
        {turns.map((turn, index) => (
          <p
            key={`${turn.role}-${index}`}
            className={
              turn.role === "user"
                ? "ml-auto max-w-[85%] rounded-lg bg-primary px-4 py-2.5 text-sm text-primary-foreground"
                : "mr-auto max-w-[85%] rounded-lg bg-secondary px-4 py-2.5 text-sm"
            }
          >
            {turn.text}
          </p>
        ))}
        {busy && <p className="mr-auto text-sm text-muted-foreground">{t.asstThinking}</p>}
      </div>

      <form onSubmit={onAsk} className="mt-4 flex gap-2">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={600}
          placeholder={t.asstPlaceholder}
          aria-label={t.asstTitle}
          className={FIELD}
        />
        <button
          type="submit"
          disabled={busy || !question.trim()}
          className="shrink-0 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
        >
          {t.asstSend}
        </button>
      </form>

      <form onSubmit={onHandoff} className="mt-4 border-t pt-4">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          <input name="name" required maxLength={80} placeholder={t.asstName} autoComplete="name" className={FIELD} />
          <input
            name="phone"
            required
            minLength={7}
            maxLength={20}
            inputMode="tel"
            placeholder={t.asstPhone}
            autoComplete="tel"
            className={FIELD}
          />
          <button
            type="submit"
            disabled={handoff === "sending"}
            className="rounded-md border border-primary px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-60"
          >
            {t.asstHandoff}
          </button>
        </div>
        {handoff === "sent" && <p className="mt-2 text-sm font-semibold text-primary">{t.asstHandoffSent}</p>}
        {handoff === "failed" && (
          <p className="mt-2 text-sm font-semibold text-destructive">{t.formFailed}</p>
        )}
      </form>
    </div>
  );
}
