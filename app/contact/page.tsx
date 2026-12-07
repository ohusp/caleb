import type { Metadata } from "next";
import { Fragment } from "react";
import { ContactForm } from "@/components/ContactForm";
import { IconMail, IconPhone, IconPin, IconWhatsApp, socialIcons } from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import { contact, helpdeskLines, img, officialLines, socialHandle, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Caleb University Distance Learning Centre (CUDLC) about admission, study, or the online platform.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact" current="Contact Us" image={img("DJI_0039-scaled.jpg")} />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card">
            <h2>Send Us A Message</h2>
            <p>
              Every enquiry about admission, study, or the online platform reaches a member of staff who can act on
              it. Share a few details and we’ll take it from there.
            </p>
            <ContactForm />
          </div>
          <div>
            <h2>Get In Touch With Us</h2>
            <p>
              Admissions, course questions, and student support all start here. Get in touch and we’ll direct you to
              the right person.
            </p>
            <ul className="info-list">
              <li>
                <span>
                  <IconPin />
                </span>
                <div>
                  <h3>Main Campus</h3>
                  <p>
                    {contact.address}
                    <br />
                    Postal: {contact.postal}
                  </p>
                </div>
              </li>
              <li>
                <span>
                  <IconPhone />
                </span>
                <div>
                  <h3>Official Lines</h3>
                  <p>
                    {officialLines.map((line, index) => (
                      <Fragment key={line.tel}>
                        {index > 0 && <br />}
                        <a href={line.tel}>{line.display}</a>
                      </Fragment>
                    ))}
                  </p>
                </div>
              </li>
              <li>
                <span className="is-fill">
                  <IconWhatsApp />
                </span>
                <div>
                  <h3>Helpdesk (WhatsApp)</h3>
                  <p>
                    {helpdeskLines.map((line, index) => (
                      <Fragment key={line.whatsapp}>
                        {index > 0 && <br />}
                        <a href={line.whatsapp} target="_blank" rel="noopener noreferrer">
                          {line.display}
                        </a>
                      </Fragment>
                    ))}
                  </p>
                </div>
              </li>
              <li>
                <span className="is-fill">
                  <IconMail />
                </span>
                <div>
                  <h3>Email</h3>
                  <p>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </p>
                </div>
              </li>
            </ul>
            <div className="contact-socials">
              <h3>Follow Us</h3>
              <p>Contact us through any of our official channels. Follow our socials: {socialHandle}</p>
              <ul className="social-links">
                {socials.map((item) => {
                  const Icon = socialIcons[item.icon];
                  return (
                    <li key={item.href}>
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        <span>
                          <Icon />
                        </span>
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
