"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError(null);

    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const fieldErrors = result.errors ? Object.values(result.errors).join(" ") : "";
        setError(fieldErrors || result.error || "Something went wrong. Please try again.");
        return;
      }

      setDone(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <p className="form-success" role="status">
        Thank you. Your message has been received and a member of staff will be in touch.
      </p>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="field">
        <label className="sr-only" htmlFor="name">
          Your Name
        </label>
        <input id="name" name="name" type="text" placeholder="Your Name" maxLength={255} required />
      </div>
      <div className="field">
        <label className="sr-only" htmlFor="email">
          Your Email
        </label>
        <input id="email" name="email" type="email" placeholder="Your Email" maxLength={255} required />
      </div>
      <div className="field">
        <label className="sr-only" htmlFor="subject">
          Your Subject
        </label>
        <input id="subject" name="subject" type="text" placeholder="Your Subject" maxLength={255} required />
      </div>
      <div className="field">
        <label className="sr-only" htmlFor="message">
          Your Message
        </label>
        <textarea id="message" name="message" rows={7} placeholder="Your Message" maxLength={5000} required />
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="btn" type="submit" disabled={sending}>
        {sending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
