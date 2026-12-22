exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers, body: "" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return { statusCode: 500, headers, body: JSON.stringify({ error: "Server is missing GROQ_API_KEY. Add it in Netlify environment variables." }) };

  try {
    const body = JSON.parse(event.body || "{}");
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: "Send at least one message." }) };
    }
    const messages = body.messages.slice(-24).map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 12000)
    }));
    const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "system", content: "You are Nexus AI, a helpful, friendly, accurate assistant. Explain clearly. Use markdown when useful." }, ...messages],
        temperature: 0.7,
        max_tokens: 1800
      })
    });
    const result = await upstream.json();
    if (!upstream.ok) {
      const message = result?.error?.message || `AI provider error (${upstream.status})`;
      return { statusCode: upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502, headers, body: JSON.stringify({ error: message }) };
    }
    const reply = result?.choices?.[0]?.message?.content;
    if (!reply) throw new Error("The AI provider returned an empty response.");
    return { statusCode: 200, headers, body: JSON.stringify({ reply }) };
  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: error.message || "Unexpected server error." }) };
  }
};