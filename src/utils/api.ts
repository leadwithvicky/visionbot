// utils/api.ts
export async function sendMessageToBot(text: string): Promise<string> {
  try {
    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const data = await res.json();
    console.log("✅ Response from FastAPI:", data);

    if (!data.reply) throw new Error("No reply received");
    return data.reply;
  } catch (error) {
    console.error("❌ Error talking to Vision Bot:", error);
    return "⚠️ Vision Bot is unavailable right now.";
  }
}
