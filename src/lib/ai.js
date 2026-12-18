// Browser-side helper for the AI features.
//
// All requests go to our own /api/openai function, which holds the OpenAI key
// on the server. Never put an API key in this file or in a VITE_* variable:
// anything the browser can read, every visitor can read.

import axios from "axios";

export const AI_ENDPOINT = "/api/openai";

/**
 * Send a chat conversation and get the assistant's reply text.
 * @param {Array<{role: "system"|"user"|"assistant", content: string}>} messages
 * @param {{ maxTokens?: number, temperature?: number, signal?: AbortSignal }} [options]
 * @returns {Promise<string>}
 */
export async function chat(messages, { maxTokens, temperature, signal } = {}) {
  const { data } = await axios.post(
    AI_ENDPOINT,
    { messages, max_tokens: maxTokens, temperature },
    { headers: { "Content-Type": "application/json" }, signal }
  );
  return data?.choices?.[0]?.message?.content?.trim() ?? "";
}

/**
 * Ask a single question and get the reply text.
 * @param {string} prompt
 * @param {{ system?: string, maxTokens?: number, temperature?: number, signal?: AbortSignal }} [options]
 */
export function ask(prompt, { system, ...options } = {}) {
  const messages = system
    ? [{ role: "system", content: system }, { role: "user", content: prompt }]
    : [{ role: "user", content: prompt }];
  return chat(messages, options);
}

/** A short, user-facing message for a failed AI request. */
export function aiErrorMessage(error) {
  const status = error?.response?.status;
  const code = error?.response?.data?.error?.code || error?.response?.data?.error?.type;
  if (status === 401 || status === 500) return "The AI service isn't configured right now. Please try again later.";
  // Out of credit is not "busy": waiting won't help until the account is topped up.
  if (status === 429 && /quota|credit|billing/i.test(String(code))) return "The AI coach is switched off for now. Everything else still works; try the AI again later.";
  if (status === 429) return "The AI is busy right now. Please wait a moment and try again.";
  return "We couldn't reach the AI just now. Please try again.";
}
