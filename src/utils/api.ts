// utils/api.ts
export async function sendMessageToBot(text: string, isFirst: boolean = false): Promise<string> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, isFirst }),
    });

    const data = await res.json();
    console.log("✅ Response from Next.js API:", data);

    if (!data.reply) throw new Error("No reply received");
    return data.reply;
  } catch (error) {
    console.error("❌ Error talking to Vision Bot:", error);
    return "⚠️ Vision Bot is unavailable right now.";
  }
}
