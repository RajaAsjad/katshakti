"use client";

import { FormEvent, useState } from "react";

export default function BodyLoveKitModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  if (!open) return null;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/body-love-kit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("success");
      setMessage(
        data.message ||
          "You’re in! Check your inbox for the Body Love Kit shortly.",
      );
      setEmail("");
      setName("");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Unable to submit right now.",
      );
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="body-love-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--terracotta)]">
              Free download
            </p>
            <h2
              id="body-love-title"
              className="mt-1 text-2xl font-semibold text-[var(--forest)]"
            >
              Get the Body Love Kit
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full px-2 text-2xl leading-none text-[var(--muted)] hover:text-[var(--forest)]"
          >
            ×
          </button>
        </div>
        <p className="mb-5 text-[0.95rem] leading-relaxed text-[var(--muted)]">
          Practical EFT tools plus a body appreciation meditation to help you
          feel more at home in your body.
        </p>

        {status === "success" ? (
          <p className="rounded-xl bg-[var(--sage)] px-4 py-3 text-[var(--forest)]">
            {message}
          </p>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-3">
            <label className="text-sm font-medium text-[var(--charcoal)]">
              Name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--sage-deep)] bg-white px-3 py-2.5 outline-none focus:border-[var(--terracotta)]"
                placeholder="Your name"
              />
            </label>
            <label className="text-sm font-medium text-[var(--charcoal)]">
              Email
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--sage-deep)] bg-white px-3 py-2.5 outline-none focus:border-[var(--terracotta)]"
                placeholder="you@email.com"
              />
            </label>
            {status === "error" && (
              <p className="text-sm text-red-700">{message}</p>
            )}
            <button
              type="submit"
              className="btn-primary mt-2 w-full"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Sending…" : "Send me the kit"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function BodyLoveKitButton({
  className = "",
  children = "Get the free Body Love Kit",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`btn-primary ${className}`}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      <BodyLoveKitModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
