"use client";

import { FormEvent, useState } from "react";
import { IconArrow } from "./Icons";

export function NewsletterForm() {
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDone(true);
  }

  if (done) {
    return <p className="form-note">You are subscribed. Watch your inbox for updates from Caleb University Distance Learning Centre (CUDLC).</p>;
  }

  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input id="newsletter-email" type="email" name="email" placeholder="Enter Your Email Address" required />
      <button type="submit" aria-label="Subscribe">
        <IconArrow />
      </button>
    </form>
  );
}
