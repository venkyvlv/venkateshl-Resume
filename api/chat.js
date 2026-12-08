module.exports = async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const ollamaUrl =
    process.env.OLLAMA_API_URL || process.env.REACT_APP_OLLAMA_URL;

  if (!ollamaUrl) {
    return response.status(503).json({
      error:
        "Live AI is not configured. Set OLLAMA_API_URL or REACT_APP_OLLAMA_URL in Vercel environment variables.",
    });
  }

  try {
    const { messages, model } = request.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return response.status(400).json({ error: "Messages are required" });
    }

    const upstream = await fetch(ollamaUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.OLLAMA_API_KEY
          ? { Authorization: `Bearer ${process.env.OLLAMA_API_KEY}` }
          : {}),
      },
      body: JSON.stringify({
        model: model || process.env.OLLAMA_MODEL || "llama3.2",
        stream: false,
        messages,
      }),
    });

    const result = await upstream.json().catch(() => null);

    if (!upstream.ok) {
      return response.status(upstream.status).json({
        error: result?.error || "The AI provider request failed",
      });
    }

    return response.status(200).json({
      message: result?.message || null,
      response: result?.response || null,
    });
  } catch (error) {
    return response.status(502).json({
      error: "Could not connect to the configured AI provider",
    });
  }
};
