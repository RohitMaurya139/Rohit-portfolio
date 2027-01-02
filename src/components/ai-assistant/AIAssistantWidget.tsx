"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Loader2, MessageSquare, Send, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What projects has Rohit built?",
  "What is his experience with LangGraph?",
  "Does he have full-stack experience?",
  "Show me his AI projects.",
  "How can I contact him?",
];

function getFallbackAnswer(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("langgraph")) {
    return "Rohit uses LangGraph across 6 verified projects: NOVA AI (all-in-one zero-cost workspace with pgvector & free-tier model rotation), CortexAI (8-agent dynamic router), SmartHire (recruitment triage with human-in-the-loop review), PrepMate (interview & roadmap pipelines), Keyframe (video orchestration), and Buddy AI (StateGraph + ToolNode + MemorySaver).";
  }
  if (q.includes("full-stack") || q.includes("full stack") || q.includes("experience")) {
    return "Yes. Rohit worked as Full Stack Developer at Writecream (Mar 2026 – Nov 2026), Backend Developer at Bulkdoor (Sep 2025 – Feb 2026), and MERN Stack Intern at SkillFied Mentor (Feb 2025 – Aug 2025). Core stack: React, Next.js, Node.js, Express, FastAPI, MongoDB, PostgreSQL, Redis, Docker, and AWS.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire")) {
    return `You can email Rohit at ${PROFILE.email}, message him on LinkedIn (${PROFILE.linkedinUrl}), or explore his code on GitHub (${PROFILE.githubUrl}).`;
  }
  if (q.includes("project") || q.includes("ai")) {
    return "Rohit has built 10 verified projects:\n• NOVA AI — All-in-one AI workspace (60+ AI tools + pgvector RAG + free-tier model rotation at ₹0 cost)\n• SmartHire — Multi-tenant AI ATS (Next.js 15 + FastAPI + PostgreSQL)\n• CortexAI — Multi-agent AI workspace (microservices + LangGraph + Qdrant + AWS)\n• MailFlow — Multi-account AI email automation SaaS\n• PrepMate — AI interview prep & voice mock interviews\n• Keyframe — Multimodal AI video studio\n• HelpDesk AI, Enterprise IQ (Pinecone RAG), Resume Analyzer, and Buddy AI.";
  }
  return `I'm Rohit's AI Assistant. Ask me about his 10 projects, LangGraph work, Writecream experience, education (GGSIPU 9.04/10, GATE CS 2024 & 2025), or how to reach him at ${PROFILE.email}.`;
}

export function AIAssistantWidget() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm Rohit's AI Assistant. Ask about Rohit's projects, LangGraph experience, work history, education, or contact info.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (available === null) {
      fetch("/api/chat")
        .then((r) => r.json())
        .then((d) => setAvailable(Boolean(d.available)))
        .catch(() => setAvailable(false));
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open, available]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const assistantId = `a-${Date.now() + 1}`;
    const nextHistory = [...messages, userMsg];

    setMessages([...nextHistory, { id: assistantId, role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .slice(-10)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok || !res.body) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: getFallbackAnswer(trimmed) } : m
          )
        );
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: accumulated } : m
          )
        );
      }

      if (!accumulated.trim()) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: getFallbackAnswer(trimmed) } : m
          )
        );
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: getFallbackAnswer(trimmed) } : m
        )
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close Rohit's AI Assistant" : "Open Rohit's AI Assistant"}
        className="nb-btn fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 bg-[var(--accent-lime)] px-4 py-2.5 font-mono text-[11.5px] font-bold text-[#171717] uppercase sm:right-6 sm:bottom-6"
      >
        {open ? (
          <>
            <X className="h-3.5 w-3.5" strokeWidth={2.4} />
            <span>Close</span>
          </>
        ) : (
          <>
            <MessageSquare className="h-3.5 w-3.5" strokeWidth={2.4} />
            <span>AI Assistant</span>
          </>
        )}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.aside
            role="dialog"
            aria-label="Rohit's AI Assistant"
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="fixed right-3 bottom-16 z-50 flex h-[min(520px,calc(100dvh-6rem))] w-[calc(100vw-1.5rem)] max-w-[385px] flex-col overflow-hidden border-2 border-[var(--border)] bg-[var(--surface)] nb-shadow-lg sm:right-6 sm:bottom-[4.5rem]"
          >
            <div className="flex items-center justify-between border-b-2 border-[var(--border)] bg-[var(--accent-lime)] px-4 py-3 text-[#171717]">
              <div>
                <p className="font-heading text-sm font-bold uppercase">
                  Rohit&apos;s AI Assistant
                </p>
                <p className="font-mono text-[10px] font-medium">
                  {available === false ? "FAQ Fallback Mode" : "Grounded Portfolio AI"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat panel"
                className="inline-flex h-7 w-7 items-center justify-center border-2 border-[#171717] bg-white text-[#171717]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.4} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[88%] border-2 border-[var(--border)] px-3.5 py-2.5 text-[12.5px] leading-relaxed whitespace-pre-wrap",
                      msg.role === "user"
                        ? "bg-[#171717] text-[#F9F7F1] dark:bg-[var(--accent-lime)] dark:text-[#171717]"
                        : "bg-[var(--bg)] text-[var(--text-primary)]"
                    )}
                  >
                    {msg.content || (
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        Typing…
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 ? (
                <div className="pt-2">
                  <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.1em] text-[var(--text-muted)] uppercase">
                    Try asking
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="border-2 border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-left text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-lime)] hover:text-[#171717]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="border-t-2 border-[var(--border)] bg-[var(--bg-subtle)] p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={1200}
                  disabled={loading}
                  placeholder="Ask anything about Rohit..."
                  aria-label="Ask Rohit's AI Assistant"
                  className="flex-1 border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="nb-btn inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#171717] text-[var(--accent-lime)] disabled:opacity-40 dark:bg-[var(--accent-lime)] dark:text-[#171717]"
                >
                  {loading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" strokeWidth={2.2} />
                  )}
                </button>
              </div>
            </form>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
