"use client";

import { useRef, useState } from "react";
import { type AiPromptItem, siteConfig } from "@/data/site";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  isGreeting?: boolean;
  isError?: boolean;
}

const MAX_INPUT_CHARS = 600;
const MAX_HISTORY_TURNS = 6;

export function AskAiSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "greeting",
      role: "assistant",
      text: "",
      isGreeting: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    window.requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    });
  };

  const sendMessage = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || isTyping) return;

    const history = messages
      .filter((msg) => !msg.isGreeting && !msg.isError)
      .map((msg) => ({
        role: msg.role,
        content: msg.text,
      }));
    const payloadMessages = [
      ...history,
      { role: "user" as const, content: trimmed },
    ].slice(-MAX_HISTORY_TURNS);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    scrollToBottom();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      const data = (await response.json().catch(() => null)) as {
        reply?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.reply) {
        const errorText =
          data?.error ||
          "Enigma AI could not complete that request right now. Please try again shortly.";
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            text: errorText,
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          text: data.reply as string,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Could not reach Enigma AI. Check your connection and try again.",
          isError: true,
        },
      ]);
    } finally {
      setIsTyping(false);
      scrollToBottom();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handlePromptClick = (prompt: AiPromptItem) => {
    void sendMessage(prompt.question);
  };

  return (
    <section
      id="ask-ai"
      className="relative w-full bg-brand-black py-16 md:py-24 overflow-hidden z-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-[55%] w-[360px] h-[360px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 154, 72, 0.24) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[45%] w-[320px] h-[320px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(200, 30, 36, 0.14) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="whitespace-nowrap text-[clamp(1.4rem,5.5vw,2.5rem)] md:text-5xl font-black title-gradient tracking-tight uppercase mb-4">
            {siteConfig.askAi.heading}
          </h2>
          <p className="text-brand-paper/55 text-sm md:text-base font-normal max-w-xl mx-auto leading-relaxed">
            {siteConfig.askAi.subtitle}
          </p>
        </div>

        <div className="relative w-full max-w-3xl mx-auto rounded-2xl p-[1px] group">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl bg-gradient-to-b from-brand-acid/30 via-brand-emerald/15 to-transparent opacity-60 pointer-events-none"
          />

          <div className="relative rounded-[15px] bg-brand-black/90 backdrop-blur-3xl overflow-hidden border border-brand-acid/20 shadow-2xl flex flex-col h-[560px] md:h-[640px]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-acid/12 bg-brand-panel/50">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="siri-orb"
                  style={{ width: "34px", height: "34px" }}
                >
                  <span className="siri-orb__blob" />
                  <span className="siri-orb__gloss" />
                </span>
                <span className="font-mono text-sm font-bold text-brand-paper tracking-wider uppercase">
                  {siteConfig.askAi.headerTitle}
                </span>
              </div>

              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-crimson/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-emerald/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-acid/70" />
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto custom-scrollbar p-5 md:p-6 space-y-4"
            >
              {messages.map((msg) => {
                if (msg.isGreeting) {
                  return (
                    <div key={msg.id} className="flex justify-start">
                      <div className="max-w-[88%] md:max-w-[85%] px-5 py-4 rounded-2xl rounded-tl-none bg-brand-panel/80 backdrop-blur-md border border-brand-acid/25 text-brand-paper/90 shadow-[0_0_20px_rgba(34,154,72,0.16)] text-sm font-normal leading-relaxed">
                        <p className="mb-4">
                          {siteConfig.askAi.greetingPrefix}
                          <strong className="font-bold text-brand-acid">
                            {siteConfig.askAi.greetingBrand}
                          </strong>
                          {siteConfig.askAi.greetingSuffix}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {siteConfig.askAi.prompts.map((prompt) => (
                            <button
                              key={prompt.label}
                              type="button"
                              disabled={isTyping}
                              onClick={() => handlePromptClick(prompt)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-acid/20 bg-brand-black/60 hover:bg-brand-emerald/25 hover:border-brand-acid/50 disabled:opacity-50 disabled:cursor-not-allowed text-brand-paper/75 hover:text-brand-paper font-mono text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap"
                            >
                              {prompt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                if (msg.role === "user") {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[82%] px-4 py-3 rounded-2xl rounded-tr-none bg-brand-emerald/25 border border-brand-acid/35 text-brand-paper text-sm font-normal leading-relaxed whitespace-pre-wrap">
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div
                      className={`max-w-[85%] px-5 py-4 rounded-2xl rounded-tl-none bg-brand-panel/80 backdrop-blur-md text-sm font-normal leading-relaxed whitespace-pre-wrap ${
                        msg.isError
                          ? "border border-brand-crimson/45 text-brand-paper/80"
                          : "border border-brand-acid/25 text-brand-paper/90"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isTyping ? (
                <div className="flex justify-start">
                  <div className="px-4 py-3 rounded-2xl rounded-tl-none bg-brand-panel/80 border border-brand-acid/25 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-acid animate-pulse" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-acid animate-pulse [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-acid animate-pulse [animation-delay:300ms]" />
                  </div>
                </div>
              ) : null}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-4 bg-brand-panel/40 border-t border-brand-acid/12"
            >
              <div className="flex items-center gap-3 bg-brand-black/80 border border-brand-acid/20 rounded-full px-4 py-2 focus-within:border-brand-acid/55 focus-within:bg-brand-panel/70 transition-colors">
                <input
                  type="text"
                  value={input}
                  maxLength={MAX_INPUT_CHARS}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={siteConfig.askAi.placeholder}
                  aria-label={siteConfig.askAi.placeholder}
                  className="flex-1 bg-transparent text-sm text-brand-paper placeholder:text-brand-paper/35 focus:outline-none py-1"
                />
                <button
                  type="submit"
                  disabled={isTyping || input.trim().length === 0}
                  aria-label="Send message"
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-emerald to-brand-acid flex items-center justify-center text-brand-black shrink-0 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed transition-transform cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <p className="font-mono text-center mt-3 text-[10px] text-brand-paper/35 uppercase tracking-widest">
                {siteConfig.askAi.disclaimer}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
