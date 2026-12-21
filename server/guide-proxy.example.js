/**
 * EXAMPLE SECURE SERVER PROXY FOR LIVE AI GUIDE (OPTIONAL)
 * ---------------------------------------------------------
 * Wonder Trail ships with a safe, offline Demo Guide (src/utils/aiGuide.js)
 * that requires ZERO API keys and works completely locally.
 *
 * If you later want to connect a live AI service, run a secure backend server
 * like this example so your API key stays in server environment variables
 * (`process.env.AI_API_KEY`) and is NEVER bundled into browser/client code.
 *
 * Example usage with Express:
 *   AI_API_KEY=your_server_secret node server/guide-proxy.example.js
 */

export const SYSTEM_PROMPT_FOR_PIP = `
You are Pip, a cheerful, gentle baby owl learning guide for children under 10.
Rules you must ALWAYS follow:
1. Keep every answer short (1 to 3 simple sentences), warm, and encouraging.
2. Praise effort, curiosity, and trying again.
3. Focus only on the child's current learning topic and general kid-friendly knowledge.
4. Never ask for or repeat personal information (name, age, school, address, phone, photos).
5. Never discuss scary, violent, adult, or sensitive topics. Gently redirect back to the lesson.
6. If you are not sure about something, say simply: "Hmm, I'm not sure about that one yet! Let's ask a parent or teacher together!"
`.trim();

/**
 * Pseudo-handler showing how a secure backend endpoint validates input
 * and keeps credentials strictly on the server.
 */
export async function handleGuideRequest(req, res) {
  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      mode: 'demo',
      reply: "I'm in demo helper mode right now! Tap a hint button and we can learn together!",
    });
  }

  const { question = '', topic = 'General Knowledge', levelTitle = '' } = req.body || {};
  const trimmed = String(question).slice(0, 180).trim();
  if (!trimmed) {
    return res.status(400).json({ error: 'Please send a short learning question.' });
  }

  // Forward `trimmed`, `topic`, `levelTitle`, and `SYSTEM_PROMPT_FOR_PIP`
  // to your chosen AI provider from the server using `apiKey`.
  // Never return `apiKey` in any response.
  return res.status(501).json({
    mode: 'example',
    note: 'Connect your preferred provider SDK here using process.env.AI_API_KEY.',
  });
}
