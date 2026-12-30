"use client";

import { useRef, useState } from "react";
import type { AiPromptItem } from "@/data/site";
import { useSiteConfig } from "./SiteConfigProvider";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  isGreeting?: boolean;
  isError?: boolean;
}

const MAX_INPUT_CHARS = 600;
const MAX_HISTORY_TURNS = 6;

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "greeting",
    role: "assistant",
    text: "",
    isGreeting: true,
  },
];

export function AskAiSection() {
  const siteConfig = useSiteConfig();
  const isComic = siteConfig.themeMode === "comic";
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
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
        body: JSON.stringify({
          messages: payloadMessages,
          country: siteConfig.country,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        reply?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.reply) {
        const errorText =
          data?.error ||
          `${siteConfig.askAi.headerTitle} could not answer right now. Try again in a moment.`;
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
          text: `Could not reach ${siteConfig.askAi.headerTitle}. Check your connection and try again.`,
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

  const handleResetChat = () => {
    if (isTyping) return;
    setMessages(INITIAL_MESSAGES);
    setInput("");
  };

  const hasConversation = messages.length > 1;

  return (
    <section
      id="ask-ai"
      className="relative w-full bg-brand-black pt-16 pb-20 md:pt-24 md:pb-32 overflow-hidden z-10"
    >
      {isComic ? (
        <>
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
                "radial-gradient(circle, rgba(137, 217, 87, 0.12) 0%, transparent 70%)",
            }}
          />
        </>
      ) : null}

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 relative z-20">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-[clamp(1.6rem,5vw,2.75rem)] md:text-5xl font-black title-gradient tracking-[-0.03em] leading-[1.06] mb-4">
            {siteConfig.askAi.heading}
          </h2>
          <p className="text-brand-paper/65 text-sm md:text-base font-normal max-w-[50ch] mx-auto leading-relaxed">
            {siteConfig.askAi.subtitle}
          </p>
        </div>

        <div className="ask-ai-frame relative w-full max-w-3xl mx-auto rounded-2xl p-[1px] group">
          {isComic ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-gradient-to-b from-brand-acid/30 via-brand-emerald/15 to-transparent opacity-60 pointer-events-none"
            />
          ) : null}

          <div className="ask-ai-shell relative rounded-[15px] bg-brand-black/92 backdrop-blur-3xl overflow-hidden border border-brand-acid/20 shadow-[var(--shadow-elevated)] flex flex-col h-[560px] md:h-[640px]">
            <div className="ask-ai-header flex items-center justify-between px-5 sm:px-6 py-4 border-b border-brand-acid/12 bg-brand-panel/55">
              <div className="flex items-center gap-3">
                {isComic ? (
                  <span aria-hidden="true" className="siri-orb size-[34px]">
                    <span className="siri-orb__blob" />
                    <span className="siri-orb__gloss" />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="ask-ai-badge size-[34px] rounded-full bg-brand-emerald text-white flex items-center justify-center shrink-0"
                  >
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </span>
                )}
                <div className="flex flex-col">
                  <span
                    className={`ask-ai-title ${
                      isComic
                        ? "font-mono text-sm font-bold text-brand-paper tracking-wider uppercase"
                        : "text-sm font-bold text-brand-paper"
                    } leading-none`}
                  >
                    {siteConfig.askAi.headerTitle}
                  </span>
                  <span
                    className={`ask-ai-status inline-flex items-center gap-1.5 mt-1 ${
                      isComic
                        ? "font-mono text-[10px] tracking-[0.14em] uppercase text-brand-acid/80"
                        : "text-xs text-brand-paper/65"
                    }`}
                  >
                    {isComic ? (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-brand-acid"
                      />
                    ) : null}
                    <span>{siteConfig.askAi.assistantStatusLabel}</span>
                  </span>
                </div>
              </div>

              {hasConversation ? (
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={handleResetChat}
                  className="px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-paper/75 hover:text-brand-paper bg-brand-black/60 hover:bg-brand-moss/60 border border-brand-acid/20 hover:border-brand-acid/45 active:scale-[0.98] disabled:opacity-50 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
                >
                  Clear
                </button>
              ) : null}
            </div>

            <div
              ref={scrollRef}
              aria-live="polite"
              aria-relevant="additions text"
              className="flex-1 overflow-y-auto custom-scrollbar p-5 md:p-6 space-y-4"
            >
              {messages.map((msg) => {
                if (msg.isGreeting) {
                  return (
                    <div key={msg.id} className="flex justify-start">
                      <div className="max-w-[88%] md:max-w-[85%] px-5 py-4 rounded-xl rounded-tl-none bg-brand-panel/80 backdrop-blur-md border border-brand-acid/25 text-brand-paper/90 shadow-[inset_0_1px_0_rgba(238,242,232,0.08)] text-sm font-normal leading-relaxed">
                        <p className="mb-4">
                          {siteConfig.askAi.greetingPrefix}
                          <strong className="font-semibold text-brand-acid">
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
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-acid/22 bg-brand-black/65 hover:bg-brand-emerald/25 hover:border-brand-acid/50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-brand-paper/80 hover:text-brand-paper font-mono text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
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
                      <div className="ask-ai-user-bubble max-w-[82%] px-4 py-3 rounded-xl rounded-tr-none bg-brand-emerald/25 border border-brand-acid/35 text-brand-paper text-sm font-normal leading-relaxed whitespace-pre-wrap">
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div
                      className={`max-w-[85%] px-5 py-4 rounded-xl rounded-tl-none bg-brand-panel/80 backdrop-blur-md text-sm font-normal leading-relaxed whitespace-pre-wrap ${
                        msg.isError
                          ? "border border-brand-crimson/55 text-brand-paper/90"
                          : "border border-brand-acid/25 text-brand-paper/90"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isTyping ? (
                <div className="flex justify-start" role="status">
                  <div className="w-60 px-5 py-4 rounded-xl rounded-tl-none bg-brand-panel/80 border border-brand-acid/25 space-y-2.5">
                    <span className="sr-only">
                      {siteConfig.askAi.headerTitle} is responding
                    </span>
                    <div className="h-2.5 w-44 rounded bg-brand-acid/25 animate-pulse" />
                    <div className="h-2.5 w-32 rounded bg-brand-acid/18 animate-pulse [animation-delay:150ms]" />
                  </div>
                </div>
              ) : null}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-4 bg-brand-panel/45 border-t border-brand-acid/12"
            >
              <div className="flex items-center gap-3 bg-brand-black/85 border border-brand-acid/20 rounded-full px-4 py-2 focus-within:border-brand-acid/60 focus-within:bg-brand-panel/70 transition-colors">
                <input
                  type="text"
                  value={input}
                  maxLength={MAX_INPUT_CHARS}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={siteConfig.askAi.placeholder}
                  aria-label={siteConfig.askAi.placeholder}
                  className="flex-1 bg-transparent text-sm text-brand-paper placeholder:text-brand-paper/40 focus:outline-none py-1"
                />
                <button
                  type="submit"
                  disabled={isTyping || input.trim().length === 0}
                  aria-label="Send message"
                  className="ask-ai-send-btn w-10 h-10 rounded-full bg-gradient-to-r from-brand-emerald to-brand-acid flex items-center justify-center text-brand-black shrink-0 hover:scale-105 active:scale-95 disabled:opacity-45 disabled:hover:scale-100 disabled:cursor-not-allowed transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-acid"
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
