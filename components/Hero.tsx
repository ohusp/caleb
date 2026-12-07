"use client";

import { useEffect, useState } from "react";
import { APPLY_URL, img } from "@/lib/site";
import { SmartLink } from "./SmartLink";

const slides = ["caleb-1.png", "caleb-2.png", "caleb-3.png", "caleb-4.png"];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((value) => (value + 1) % slides.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="hero" aria-label="Introduction">
      {slides.map((file, slideIndex) => (
        <div
          key={file}
          className={slideIndex === index ? "hero-slide is-active" : "hero-slide"}
          style={{ backgroundImage: `url(${img(file)})` }}
        />
      ))}
      <div className="hero-overlay" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">Fostering Global Citizens, Inspiring Minds</p>
          <h1>A Diverse Community, A Global Education.</h1>
          <p>
            Caleb University Distance Learning Centre (CUDLC) is dedicated to the provision of world-class online education that integrates academic
            rigour, advanced learning technologies, and industry-relevant instruction. Our programmes equip students
            with the knowledge, practical competencies, and professional confidence required to succeed in an
            increasingly globalised economy.
          </p>
          <SmartLink href={APPLY_URL} className="btn">
            Apply Now
          </SmartLink>
        </div>
      </div>
      <div className="hero-dots">
        {slides.map((file, slideIndex) => (
          <button
            key={file}
            type="button"
            aria-label={`Show slide ${slideIndex + 1}`}
            className={slideIndex === index ? "is-active" : undefined}
            onClick={() => setIndex(slideIndex)}
          />
        ))}
      </div>
    </section>
  );
}
