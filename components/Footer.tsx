import { contact, img, quickLinks, socials, supportLinks } from "@/lib/site";
import { IconFacebook, IconInstagram, IconWhatsApp, IconYouTube } from "./Icons";
import { NewsletterForm } from "./NewsletterForm";
import { SmartLink } from "./SmartLink";

const icons = {
  Facebook: IconFacebook,
  Instagram: IconInstagram,
  WhatsApp: IconWhatsApp,
  YouTube: IconYouTube,
};

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <img src={img("caleb-logo.png")} alt="Caleb University" />
          <p>Making university education accessible to everyone, without discrimination, through flexible ICT-enabled learning.</p>
          <hr className="footer-rule" />
          <h4>Social Media</h4>
          <ul className="social-row">
            {socials.map((item) => {
              const Icon = icons[item.label as keyof typeof icons];
              return (
                <li key={item.label}>
                  <a href={item.href} aria-label={item.label}>
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <div className="footer-links-row">
            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <SmartLink href={item.href}>{item.label}</SmartLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Support Links</h4>
              <ul className="footer-links">
                {supportLinks.map((item) => (
                  <li key={item.label}>
                    <SmartLink href={item.href}>{item.label}</SmartLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Contact Info</h4>
              <ul className="footer-contact">
                <li>{contact.address}</li>
                <li>
                  <a href={`mailto:${contact.supportEmail}`}>{contact.supportEmail}</a>
                </li>
                <li>
                  <a href={contact.phoneHref}>{contact.phone}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="news-card">
            <h3>Subscribe Newsletter</h3>
            <p>Stay informed with the latest news, updates, and insights. Subscribe to our newsletter and never miss an update.</p>
            <NewsletterForm />
          </div>
        </div>
      </div>
      <div className="copyright">
        <div className="container">
          <p>© 2026. Caleb University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
