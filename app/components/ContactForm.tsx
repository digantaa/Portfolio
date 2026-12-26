"use client";

import { useState, type FormEvent } from "react";
import { ArrowFill } from "./ArrowFill";

type Status = "idle" | "sending" | "sent" | "failed";

const field =
  "mt-1.5 block w-full rounded-xl border border-muted/70 bg-surface px-3 py-2.5 text-base transition-[border-color] duration-150 ease-out hover:border-ink";

export function ContactForm({ accessKey, email }: { accessKey: string; email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(form.action, { method: "POST", body: new FormData(form) });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Contact form:", error);
      setStatus("failed");
    }
  }

  return (
    // action and method let the form send even before (or without) JavaScript.
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={handleSubmit}
      className="card space-y-5 p-5 sm:p-8"
    >
      <input type="hidden" name="access_key" value={accessKey} />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          Name
          <input name="name" type="text" autoComplete="name" required className={field} />
        </label>
        <label className="block">
          Email
          <input name="email" type="email" autoComplete="email" required className={field} />
        </label>
      </div>
      <label className="block">
        Message
        <textarea name="message" rows={6} required className={`${field} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="btn-fill cursor-pointer aria-disabled:cursor-wait aria-disabled:opacity-70"
        >
          <ArrowFill>{status === "sending" ? "Sending…" : "Send message"}</ArrowFill>
        </button>
        <p role="status">
          {status === "sent" && "Message sent. Thank you."}
          {status === "failed" && (
            <>
              That didn’t send. Please try again, or email me at{" "}
              <a href={`mailto:${email}`} className="link">
                {email}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
