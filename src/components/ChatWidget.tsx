"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el maestro panadero y asesor de MiPanEnCasa.com. Pregúntame sobre hidratación, masa madre, harinas de fuerza, solución de problemas en el horno o qué panificadora, amasadora u olla de hierro te conviene en Amazon.";

const INITIAL_SUGGESTIONS = [
  "¿Qué panificadora conviene entre Panasonic SD-YR2550 y Moulinex Pain Doré?",
  "¿Por qué mi pan de masa madre queda plano al hornear?",
  "¿Qué hidratación uso para empezar con harina panificable?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("mpec-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("mpec_visitor_id");
      if (!vid) {
        vid = `mpec-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("mpec_visitor_id", vid);
      }
      setVisitorId(vid);
      const savedSess = sessionStorage.getItem("mpec_chat_session_id");
      if (savedSess) setSessionId(savedSess);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) {
          setSessionId(data.session_id);
          try {
            sessionStorage.setItem("mpec_chat_session_id", data.session_id);
          } catch {
            // ignore
          }
        }
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este momento. Intenta de nuevo en unos segundos o usa nuestras Calculadoras de Panadería en MiPanEnCasa.com/calculadoras/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Puedes usar nuestras Calculadoras de Hidratación, Costos y Ahorro en MiPanEnCasa.com/calculadoras/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[520px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#161412] text-[#faf6f0] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0f0d0c] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">
                Maestro Panadero IA
              </p>
              <p className="font-mono text-[10px] text-[#d98a3c]">
                MiPanEnCasa.com · Asistente en Español
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-semibold text-[#d9cfc3] hover:text-white"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#d98a3c] font-semibold text-[#161412]"
                    : "mr-auto border border-white/10 bg-[#231f1b] text-[#faf6f0]"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto rounded-2xl border border-white/10 bg-[#231f1b] px-3.5 py-2 text-xs text-[#d9cfc3]">
                Revisando fórmula y equipamiento...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && !loading && (
            <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="shrink-0 rounded-full border border-[#d98a3c]/40 bg-[#d98a3c]/10 px-2.5 py-1 text-[11px] text-[#f3d4b0] hover:bg-[#d98a3c]/25"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#0f0d0c] p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Consulta sobre pan, masa madre o equipos..."
              className="flex-1 rounded-xl border border-white/15 bg-[#231f1b] px-3 py-2 text-xs text-white placeholder-[#a79c8e] focus:border-[#d98a3c] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#b85d28] px-3.5 py-2 font-display text-xs font-extrabold text-white transition-colors hover:bg-[#d98a3c] hover:text-[#161412] disabled:opacity-40"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shine flex items-center gap-2.5 rounded-full border border-[#d98a3c]/40 bg-[#161412] px-4 py-3 text-white shadow-2xl transition-transform hover:scale-105"
          aria-label="Abrir chat con el Maestro Panadero"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#b85d28] text-sm">
            🍞
          </span>
          <span className="font-display text-xs font-extrabold">¿Dudas de pan? Chat IA</span>
        </button>
      )}
    </div>
  );
}
