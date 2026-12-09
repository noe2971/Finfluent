// Server-side proxy for OpenAI chat completions.
//
// The browser POSTs { messages } to /api/openai. Only this function reads
// OPENAI_API_KEY, so the key is never shipped in the client bundle.
// The server also picks the model (OPENAI_MODEL, default gpt-4o-mini), so the
// endpoint can't be used to run arbitrary, expensive models.
//
// Runs as a Vercel Function in production and through the Vite dev
// middleware (see vite.config.js) during `npm run dev`.

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const DEFAULT_MODEL = "gpt-4o-mini";
const ALLOWED_ROLES = new Set(["system", "user", "assistant"]);

const MAX_BODY_CHARS = 60_000;
const MAX_MESSAGES = 40;
const MAX_TOKENS = 2048;

const json = (body, status = 200, headers = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return json({ error: { message: "Method not allowed" } }, 405, { Allow: "POST" });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return json({ error: { message: "The server is missing OPENAI_API_KEY." } }, 500);
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) {
      return json({ error: { message: "Request is too large." } }, 413);
    }

    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return json({ error: { message: "Request body must be JSON." } }, 400);
    }

    const messages = body?.messages;
    const validMessages =
      Array.isArray(messages) &&
      messages.length > 0 &&
      messages.length <= MAX_MESSAGES &&
      messages.every(
        (m) => m && ALLOWED_ROLES.has(m.role) && typeof m.content === "string" && m.content.length > 0
      );
    if (!validMessages) {
      return json({ error: { message: "messages must be a non-empty list of { role, content }." } }, 400);
    }

    const payload = {
      model: process.env.OPENAI_MODEL || DEFAULT_MODEL,
      messages: messages.map(({ role, content }) => ({ role, content })),
      max_completion_tokens: Math.min(Number(body?.max_tokens) || MAX_TOKENS, MAX_TOKENS),
    };
    if (typeof body?.temperature === "number" && body.temperature >= 0 && body.temperature <= 2) {
      payload.temperature = body.temperature;
    }

    let upstream;
    try {
      upstream = await fetch(OPENAI_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(payload),
      });
    } catch {
      return json({ error: { message: "Could not reach OpenAI." } }, 502);
    }

    // Pass OpenAI's JSON (success or error) straight through, so callers can
    // keep reading response.data.choices[0].message.content.
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  },
};
