import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { IconMail, IconPhone, IconPin } from "@/components/Icons";
import { PageBanner } from "@/components/PageBanner";
import { contact, img } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Caleb University Distance Learning Centre about admission, study, or the online platform.",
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
                  <h3>Contact</h3>
                  <p>
                    <a href={contact.phoneHref}>{contact.phone}</a>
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
          </div>
        </div>
      </section>
    </>
  );
}
