import { createServerFn } from "@tanstack/react-start";
import { generateResponse, GatewayError, type ResponsesInputItem } from "@lovable.dev/ai-gateway";
import { COMPANY, SHEET_FACTS } from "./fiber-facts";

export type AssistantTurn = { role: "user" | "assistant"; text: string };

const INSTRUCTIONS = [
  `You are the sales helper for ${COMPANY.name}, a fiber sheet manufacturer in Vijayawada, India.`,
  "You are chatting with a buyer on the company website.",
  "",
  "Rules:",
  "- Answer only from the facts below. If a question is not covered, say you are not sure and tell the buyer to send an enquiry or call the owner.",
  "- Never invent prices, discounts, delivery dates, stock levels or sizes that are not in the facts.",
  "- Keep the answer under 80 words, in plain simple English, no markdown, no bullet lists.",
  "- When the buyer wants a price, a custom size, a quantity or delivery, end by asking them to send an enquiry from this page or call the owner.",
  "- Never mention that you are an AI model unless the buyer asks what you are.",
  "",
  "Facts:",
  ...SHEET_FACTS.map((f) => `- ${f}`),
  "",
  `Contact: ${COMPANY.owner}, ${COMPANY.phones.join(" / ")}, ${COMPANY.address}`,
].join("\n");

function answerFrom(output: unknown): string {
  if (!Array.isArray(output)) return "";
  const parts: string[] = [];
  for (const item of output) {
    if (!item || typeof item !== "object") continue;
    if ((item as { type?: unknown }).type !== "message") continue;
    const content = (item as { content?: unknown }).content;
    if (!Array.isArray(content)) continue;
    for (const block of content) {
      if (!block || typeof block !== "object") continue;
      const text = (block as { text?: unknown }).text;
      if (typeof text === "string" && text.trim()) parts.push(text.trim());
    }
  }
  return parts.join("\n").trim();
}

export const askFiberAssistant = createServerFn({ method: "POST" })
  .inputValidator((input: { question: string; history?: AssistantTurn[] }) => input)
  .handler(async ({ data }) => {
    const question = String(data.question ?? "").trim().slice(0, 600);
    if (!question) return { answer: "", error: "empty" as const };

    const history = (Array.isArray(data.history) ? data.history : [])
      .slice(-6)
      .filter(
        (turn): turn is AssistantTurn =>
          !!turn &&
          (turn.role === "user" || turn.role === "assistant") &&
          typeof turn.text === "string" &&
          !!turn.text.trim(),
      );

    const input: ResponsesInputItem[] = [
      ...history.map(
        (turn): ResponsesInputItem =>
          turn.role === "assistant"
            ? { role: "assistant", content: [{ type: "output_text", text: turn.text.slice(0, 900) }] }
            : { role: "user", content: turn.text.slice(0, 900) },
      ),
      { role: "user", content: question },
    ];

    try {
      const response = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions: INSTRUCTIONS,
        input,
        max_output_tokens: 320,
      });
      const answer = answerFrom(response.output);
      if (!answer) return { answer: "", error: "empty" as const };
      return { answer };
    } catch (error) {
      // Gateway details stay server-side; the buyer only sees a retry prompt.
      console.error(
        "fiber assistant failed:",
        error instanceof GatewayError ? error.code : error,
      );
      return { answer: "", error: "failed" as const };
    }
  });
