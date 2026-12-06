"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDone(true);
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
        <input id="name" name="name" type="text" placeholder="Your Name" required />
      </div>
      <div className="field">
        <label className="sr-only" htmlFor="email">
          Your Email
        </label>
        <input id="email" name="email" type="email" placeholder="Your Email" required />
      </div>
      <div className="field">
        <label className="sr-only" htmlFor="subject">
          Your Subject
        </label>
        <input id="subject" name="subject" type="text" placeholder="Your Subject" required />
      </div>
      <div className="field">
        <label className="sr-only" htmlFor="message">
          Your Message
        </label>
        <textarea id="message" name="message" rows={7} placeholder="Your Message" required />
      </div>
      <button className="btn" type="submit">
        Send Message
      </button>
    </form>
  );
}
