"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          json.error || `Unable to send right now. Please email ${PROFILE.email}.`
        );
        return;
      }
      setStatus("sent");
      setFeedback("Message sent — Rohit will get back to you soon.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(`Network error. Please email ${PROFILE.email} directly.`);
    }
  }

  const inputClass =
    "mt-1.5 w-full border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--surface)] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="border-2 border-[var(--border)] bg-[var(--surface)] p-6 nb-shadow-lg sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] font-bold tracking-[0.1em] text-[var(--text-primary)] uppercase"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] font-bold tracking-[0.1em] text-[var(--text-primary)] uppercase"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-subject"
          className="block font-mono text-[11px] font-bold tracking-[0.1em] text-[var(--text-primary)] uppercase"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          minLength={3}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Role opportunity, collaboration, or project idea"
          className={inputClass}
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] font-bold tracking-[0.1em] text-[var(--text-primary)] uppercase"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about what you're building..."
          className={`${inputClass} resize-y`}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="nb-btn inline-flex items-center justify-center gap-2 bg-[var(--accent-lime)] px-6 py-3 text-sm font-bold text-[#171717] uppercase disabled:opacity-60"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" strokeWidth={2.2} />
              <span>Send Message</span>
            </>
          )}
        </button>

        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Direct:{" "}
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-bold text-[var(--text-primary)] underline underline-offset-4"
          >
            {PROFILE.email}
          </a>
        </span>
      </div>

      {status === "sent" ? (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 border-2 border-[#171717] bg-[var(--accent-lime)] px-3.5 py-2.5 text-xs font-bold text-[#171717]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="mt-4 border-2 border-[#171717] bg-[var(--accent-coral)] px-3.5 py-2.5 text-xs font-bold text-[#171717]"
        >
          {feedback}
        </div>
      ) : null}
    </form>
  );
}
