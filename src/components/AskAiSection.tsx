"use client";

import { useRef, useState } from "react";
import { type AiPromptItem, siteConfig } from "@/data/site";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  isGreeting?: boolean;
}

function resolveReply(input: string): string {
  const lower = input.toLowerCase();

  for (const prompt of siteConfig.askAi.prompts) {
    if (
      lower.includes(prompt.label.toLowerCase()) ||
      lower === prompt.question.toLowerCase()
    ) {
      return prompt.answer;
    }
  }

  if (
    lower.includes("fee") ||
    lower.includes("cost") ||
    lower.includes("free")
  ) {
    return siteConfig.faq.items[2].answer;
  }
  if (
    lower.includes("team") ||
    lower.includes("squad") ||
    lower.includes("member")
  ) {
    return siteConfig.faq.items[1].answer;
  }
  if (lower.includes("prototype") || lower.includes("product")) {
    return siteConfig.faq.items[3].answer;
  }
  if (
    lower.includes("non-tech") ||
    lower.includes("faculty") ||
    lower.includes("discipline")
  ) {
    return siteConfig.faq.items[5].answer;
  }
  if (
    lower.includes("prize") ||
    lower.includes("award") ||
    lower.includes("bounty")
  ) {
    return siteConfig.askAi.prompts[5].answer;
  }
  if (
    lower.includes("date") ||
    lower.includes("when") ||
    lower.includes("schedule") ||
    lower.includes("stage")
  ) {
    return siteConfig.askAi.prompts[2].answer;
  }
  if (
    lower.includes("contact") ||
    lower.includes("email") ||
    lower.includes("committee") ||
    lower.includes("president")
  ) {
    return siteConfig.askAi.prompts[6].answer;
  }
  if (
    lower.includes("register") ||
    lower.includes("sign up") ||
    lower.includes("apply")
  ) {
    return siteConfig.askAi.prompts[0].answer;
  }
  if (
    lower.includes("eligib") ||
    lower.includes("who can") ||
    lower.includes("university")
  ) {
    return siteConfig.askAi.prompts[1].answer;
  }
  if (lower.includes("rule") || lower.includes("guideline")) {
    return siteConfig.askAi.prompts[3].answer;
  }

  return "PlymHack 2027 is NSBM's flagship inter-university hackathon organized by Hackathon Hub NSBM in affiliation with NSBM Green University Town and the University of Plymouth. Participation is free for university undergraduates. Check the Contact Us section above to meet our 2026/27 organizing committee.";
}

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

  const sendMessage = (question: string, presetAnswer?: string) => {
    const trimmed = question.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    scrollToBottom();

    window.setTimeout(() => {
      const replyText = presetAnswer ?? resolveReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          text: replyText,
        },
      ]);
      setIsTyping(false);
      scrollToBottom();
    }, 450);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handlePromptClick = (prompt: AiPromptItem) => {
    sendMessage(prompt.question, prompt.answer);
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
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-[3px] w-6 bg-brand-crimson" />
            <span className="eyebrow">{siteConfig.askAi.eyebrow}</span>
            <span className="h-[3px] w-6 bg-brand-crimson" />
          </div>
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
                              onClick={() => handlePromptClick(prompt)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-acid/20 bg-brand-black/60 hover:bg-brand-emerald/25 hover:border-brand-acid/50 text-brand-paper/75 hover:text-brand-paper font-mono text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap"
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
                      <div className="max-w-[82%] px-4 py-3 rounded-2xl rounded-tr-none bg-brand-emerald/25 border border-brand-acid/35 text-brand-paper text-sm font-normal leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="max-w-[85%] px-5 py-4 rounded-2xl rounded-tl-none bg-brand-panel/80 backdrop-blur-md border border-brand-acid/25 text-brand-paper/90 text-sm font-normal leading-relaxed">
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
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={siteConfig.askAi.placeholder}
                  aria-label={siteConfig.askAi.placeholder}
                  className="flex-1 bg-transparent text-sm text-brand-paper placeholder:text-brand-paper/35 focus:outline-none py-1"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-emerald to-brand-acid flex items-center justify-center text-brand-black shrink-0 hover:scale-105 transition-transform cursor-pointer"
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
