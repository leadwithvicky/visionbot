import VisionBot from "./components/VisionBot";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <h1 className="text-4xl font-bold text-center pt-20">Hello from Vision Bot 🤖</h1>

      {/* Bot is fixed via VisionBot, no need to layout here */}
      <VisionBot />
    </main>
  );
}
