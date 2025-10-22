"use client";
import { useState } from "react";

export default function CoachWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Yo ! Je suis ton coach IA. Pose-moi une question." },
  ]);
  const [input, setInput] = useState("");

  function send() {
    if (!input.trim()) return;
    const next = [...messages, { role: "user", content: input } as const];
    // Mock assistant response
    const reply = {
      role: "assistant" as const,
      content:
        "Astuce: concentre-toi sur ton crosshair placement et fais des micro-ajustements. Vise la tête à la sortie d'angle.",
    };
    setMessages([...next, reply]);
    setInput("");
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="glass mb-3 w-[320px] rounded-2xl border border-white/10 p-3 text-sm">
          <div className="mb-2 flex items-center justify-between">
            <div className="display-font text-gradient text-base">Coach IA</div>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white">✕</button>
          </div>
          <div className="max-h-64 space-y-2 overflow-y-auto">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                <div className={`inline-block rounded-xl px-3 py-2 ${m.role === "user" ? "bg-[rgba(0,240,255,0.15)]" : "bg-white/5"}`}>
                  <span className="text-white/80">{m.content}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ex: Comment améliorer mes headshots ?"
              className="flex-1 rounded-xl border border-white/10 bg-black/40 px-3 py-2 outline-none placeholder:text-white/40 focus:border-[rgba(0,240,255,0.5)]"
            />
            <button onClick={send} className="btn-neon px-4 py-2">Envoyer</button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="rounded-full bg-[rgba(255,0,122,0.9)] p-4 text-black shadow-[0_0_12px_rgba(255,0,122,0.6)] hover:shadow-[0_0_20px_rgba(255,0,122,0.8)]"
        aria-label="Ouvrir le Coach IA"
      >
        🧠
      </button>
    </div>
  );
}
