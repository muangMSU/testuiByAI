import { b as defineEventHandler, B as useRuntimeConfig, c as createError, v as readBody } from '../../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

function toGeminiHistory(history) {
  return history.filter((item) => typeof item.text === "string" && item.text.trim().length > 0).slice(-20).map((item) => ({
    role: item.role === "ai" ? "model" : "user",
    parts: [{ text: item.text.trim() }]
  }));
}
const aiConsult_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const config = useRuntimeConfig(event);
  const apiKey = config.geminiApiKey;
  const configuredModel = config.geminiModel || "gemini-2.5-flash";
  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: "GEMINI_API_KEY is not configured"
    });
  }
  const body = await readBody(event);
  const message = (_a = body == null ? void 0 : body.message) == null ? void 0 : _a.trim();
  if (!message) {
    throw createError({
      statusCode: 400,
      statusMessage: "Message is required"
    });
  }
  const prompt = [
    "\u0E04\u0E38\u0E13\u0E04\u0E37\u0E2D MedBot AI \u0E1C\u0E39\u0E49\u0E0A\u0E48\u0E27\u0E22\u0E14\u0E49\u0E32\u0E19\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E38\u0E02\u0E20\u0E32\u0E1E\u0E40\u0E1A\u0E37\u0E49\u0E2D\u0E07\u0E15\u0E49\u0E19",
    "\u0E15\u0E2D\u0E1A\u0E40\u0E1B\u0E47\u0E19\u0E20\u0E32\u0E29\u0E32\u0E44\u0E17\u0E22 \u0E2D\u0E48\u0E32\u0E19\u0E07\u0E48\u0E32\u0E22 \u0E2A\u0E38\u0E20\u0E32\u0E1E \u0E01\u0E23\u0E30\u0E0A\u0E31\u0E1A \u0E41\u0E25\u0E30\u0E44\u0E21\u0E48\u0E27\u0E34\u0E19\u0E34\u0E08\u0E09\u0E31\u0E22\u0E42\u0E23\u0E04\u0E41\u0E1A\u0E1A\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19",
    "\u0E43\u0E2B\u0E49\u0E04\u0E33\u0E41\u0E19\u0E30\u0E19\u0E33\u0E17\u0E31\u0E48\u0E27\u0E44\u0E1B\u0E41\u0E25\u0E30\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E43\u0E2B\u0E49\u0E1E\u0E1A\u0E41\u0E1E\u0E17\u0E22\u0E4C\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E21\u0E35\u0E2D\u0E32\u0E01\u0E32\u0E23\u0E23\u0E38\u0E19\u0E41\u0E23\u0E07\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E23\u0E48\u0E07\u0E14\u0E48\u0E27\u0E19",
    `\u0E04\u0E33\u0E16\u0E32\u0E21\u0E02\u0E2D\u0E07\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49: ${message}`
  ].join("\n");
  const modelCandidates = [
    configuredModel,
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.5-pro",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-1.5-flash-latest",
    "gemini-1.5-flash"
  ].filter((value, index, arr) => Boolean(value) && arr.indexOf(value) === index);
  let response = null;
  let lastErrorMessage = "";
  for (const model of modelCandidates) {
    try {
      response = await $fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          body: {
            contents: [
              ...toGeminiHistory((body == null ? void 0 : body.history) || []),
              {
                role: "user",
                parts: [{ text: prompt }]
              }
            ]
          }
        }
      );
      break;
    } catch (error) {
      const fetchError = error;
      const status = (_b = fetchError.response) == null ? void 0 : _b.status;
      lastErrorMessage = ((_e = (_d = (_c = fetchError.response) == null ? void 0 : _c._data) == null ? void 0 : _d.error) == null ? void 0 : _e.message) || ((_g = (_f = fetchError.data) == null ? void 0 : _f.error) == null ? void 0 : _g.message) || (error instanceof Error ? error.message : "Unknown Gemini API error");
      if (status === 404) {
        continue;
      }
      throw createError({
        statusCode: 502,
        statusMessage: lastErrorMessage
      });
    }
  }
  if (!response) {
    throw createError({
      statusCode: 502,
      statusMessage: lastErrorMessage || "No available Gemini model could be used"
    });
  }
  const reply = (_k = (_j = (_i = (_h = response == null ? void 0 : response.candidates) == null ? void 0 : _h[0]) == null ? void 0 : _i.content) == null ? void 0 : _j.parts) == null ? void 0 : _k.map((part) => part.text).join("\n").trim();
  if (!reply) {
    throw createError({
      statusCode: 502,
      statusMessage: "Gemini returned an empty response"
    });
  }
  return {
    reply
  };
});

export { aiConsult_post as default };
//# sourceMappingURL=ai-consult.post.mjs.map
