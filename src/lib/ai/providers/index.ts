export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ProviderResult {
  stream: ReadableStream<Uint8Array>;
  provider: string;
  model: string;
}

export type ProviderName = "gemini" | "groq" | "nvidia" | "openai-compat";

const encoder = new TextEncoder();

function cleanEnv(value: string | undefined): string {
  return (value || "").trim().replace(/^['"]|['"]$/g, "");
}

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

function sseStreamFromText(text: string): ReadableStream<Uint8Array> {
  return new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });
}

function getConfiguredOrder(): ProviderName[] {
  const raw = cleanEnv(process.env.AI_PROVIDER_ORDER) || "gemini,groq,nvidia";
  const parsed = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(
      (s): s is ProviderName =>
        s === "gemini" ||
        s === "groq" ||
        s === "nvidia" ||
        s === "openai-compat"
    );
  return parsed.length > 0 ? parsed : ["gemini", "groq", "nvidia"];
}

export function getAvailableProviders(): ProviderName[] {
  const order = getConfiguredOrder();
  return order.filter((name) => {
    if (name === "gemini") return Boolean(cleanEnv(process.env.GEMINI_API_KEY));
    if (name === "groq") return Boolean(cleanEnv(process.env.GROQ_API_KEY));
    if (name === "nvidia") {
      return Boolean(
        cleanEnv(process.env.NVIDIA_API_KEY) &&
          cleanEnv(process.env.NVIDIA_MODEL)
      );
    }
    if (name === "openai-compat") {
      return Boolean(
        cleanEnv(process.env.OPENAI_COMPAT_BASE_URL) &&
          cleanEnv(process.env.OPENAI_COMPAT_API_KEY)
      );
    }
    return false;
  });
}

export async function callGeminiStream(
  systemPrompt: string,
  messages: ChatTurn[]
): Promise<ProviderResult> {
  const apiKey = cleanEnv(process.env.GEMINI_API_KEY);
  if (!apiKey) throw new Error("GEMINI_API_KEY missing");
  const model = cleanEnv(process.env.GEMINI_MODEL) || "gemini-2.5-flash";
  const baseUrl = stripTrailingSlash(
    cleanEnv(process.env.GEMINI_BASE_URL) ||
      "https://generativelanguage.googleapis.com/v1beta"
  );

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const url = `${baseUrl}/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 700,
      },
    }),
    signal: AbortSignal.timeout(25000),
  });

  if (!res.ok || !res.body) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini error ${res.status}: ${errText.slice(0, 200)}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const jsonStr = trimmed.slice(5).trim();
            if (!jsonStr || jsonStr === "[DONE]") continue;
            try {
              const payload = JSON.parse(jsonStr);
              const text: string | undefined =
                payload?.candidates?.[0]?.content?.parts?.[0]?.text;
              if (text) {
                controller.enqueue(encoder.encode(text));
              }
            } catch {
              // ignore partial frame
            }
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      } finally {
        reader.releaseLock();
      }
    },
  });

  return { stream, provider: "gemini", model };
}

export async function callOpenAICompatStream(
  provider: "groq" | "nvidia" | "openai-compat",
  baseUrl: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  messages: ChatTurn[]
): Promise<ProviderResult> {
  const endpoint = `${stripTrailingSlash(baseUrl)}/chat/completions`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      stream: true,
      temperature: 0.3,
      max_tokens: 700,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
    signal: AbortSignal.timeout(30000),
  });

  if (!res.ok || !res.body) {
    const errText = await res.text().catch(() => "");
    throw new Error(`${provider} error ${res.status}: ${errText.slice(0, 200)}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const jsonStr = trimmed.slice(5).trim();
            if (!jsonStr || jsonStr === "[DONE]") continue;
            try {
              const payload = JSON.parse(jsonStr);
              const delta: string | undefined =
                payload?.choices?.[0]?.delta?.content;
              if (delta) {
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // ignore partial frame
            }
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      } finally {
        reader.releaseLock();
      }
    },
  });

  return { stream, provider, model };
}

export async function generateAssistantStream(
  systemPrompt: string,
  messages: ChatTurn[]
): Promise<ProviderResult> {
  const providers = getAvailableProviders();
  if (providers.length === 0) {
    throw new Error("NO_PROVIDER_CONFIGURED");
  }

  let lastError: unknown;
  for (const name of providers) {
    try {
      if (name === "gemini") {
        return await callGeminiStream(systemPrompt, messages);
      }
      if (name === "groq") {
        return await callOpenAICompatStream(
          "groq",
          cleanEnv(process.env.GROQ_BASE_URL) || "https://api.groq.com/openai/v1",
          cleanEnv(process.env.GROQ_API_KEY),
          cleanEnv(process.env.GROQ_MODEL) || "openai/gpt-oss-20b",
          systemPrompt,
          messages
        );
      }
      if (name === "nvidia") {
        const model = cleanEnv(process.env.NVIDIA_MODEL);
        if (!model) {
          throw new Error("NVIDIA_MODEL not configured");
        }
        return await callOpenAICompatStream(
          "nvidia",
          cleanEnv(process.env.NVIDIA_BASE_URL) ||
            "https://integrate.api.nvidia.com/v1",
          cleanEnv(process.env.NVIDIA_API_KEY),
          model,
          systemPrompt,
          messages
        );
      }
      if (name === "openai-compat") {
        return await callOpenAICompatStream(
          "openai-compat",
          cleanEnv(process.env.OPENAI_COMPAT_BASE_URL),
          cleanEnv(process.env.OPENAI_COMPAT_API_KEY),
          cleanEnv(process.env.OPENAI_COMPAT_MODEL) || "gpt-4o-mini",
          systemPrompt,
          messages
        );
      }
    } catch (err) {
      lastError = err;
      continue;
    }
  }

  if (lastError) {
    throw lastError;
  }
  return {
    stream: sseStreamFromText("Assistant is temporarily unavailable."),
    provider: "none",
    model: "none",
  };
}
