"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getApiUrl } from "@/lib/api";
import { BentoCard } from "@/components/bento/MotionPrimitives";
import { useLanguage } from "@/components/LanguageProvider";

export default function QuickContactCard() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus("error");
      setFeedback(t.quickContact.errNameMin);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setFeedback(t.quickContact.errEmailInvalid);
      return;
    }

    if (trimmedMessage.length < 5) {
      setStatus("error");
      setFeedback(t.quickContact.errMessageMin);
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch(`${getApiUrl()}/api/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        const firstError = data?.errors
          ? Object.values(data.errors).flat()[0]
          : null;
        throw new Error(
          (typeof firstError === "string" && firstError) ||
            data?.message ||
            t.quickContact.errFailed
        );
      }

      setStatus("success");
      setFeedback(data?.message || t.quickContact.successDefault);
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : t.quickContact.errGeneric
      );
    }
  }

  return (
    <BentoCard reveal={false} interactive={false} className="h-full p-5 sm:p-6">
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t.quickContact.badge}
            </div>
            <h2 className="mt-2 text-lg font-bold text-zinc-900 dark:text-white">
              {t.quickContact.title}
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-200/80 bg-zinc-50/80 px-3 py-1 text-[11px] font-semibold text-zinc-600 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
          >
            {t.quickContact.contactLink}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="bento-contact-name" className="sr-only">
                {t.quickContact.nameLabel}
              </label>
              <input
                id="bento-contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.quickContact.namePlaceholder}
                className="block w-full rounded-2xl border border-zinc-200/90 bg-zinc-50/80 px-3.5 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-zinc-950"
              />
            </div>

            <div>
              <label htmlFor="bento-contact-email" className="sr-only">
                {t.quickContact.emailLabel}
              </label>
              <input
                id="bento-contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.quickContact.emailPlaceholder}
                className="block w-full rounded-2xl border border-zinc-200/90 bg-zinc-50/80 px-3.5 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-zinc-950"
              />
            </div>
          </div>

          <div className="flex-1">
            <label htmlFor="bento-contact-message" className="sr-only">
              {t.quickContact.messageLabel}
            </label>
            <textarea
              id="bento-contact-message"
              name="message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.quickContact.messagePlaceholder}
              className="block h-full min-h-[84px] w-full resize-none rounded-2xl border border-zinc-200/90 bg-zinc-50/80 px-3.5 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-white dark:focus:border-indigo-400 dark:focus:bg-zinc-950"
            />
          </div>

          <AnimatePresence mode="wait">
            {status === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 py-2 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
              >
                {feedback}
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="rounded-xl border border-red-200 bg-red-50/90 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
              >
                {feedback}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 dark:hover:text-white"
          >
            {status === "submitting" ? (
              <>
                <svg
                  className="h-3.5 w-3.5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                {t.quickContact.submitting}
              </>
            ) : (
              <>
                {t.quickContact.submit}
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>
    </BentoCard>
  );
}
