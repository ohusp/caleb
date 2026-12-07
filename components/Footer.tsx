import { contact, helpdeskLines, img, officialLines2, quickLinks, socialHandle, socials, supportLinks } from "@/lib/site";
import { IconPhone, IconWhatsApp, socialIcons } from "./Icons";
import { NewsletterForm } from "./NewsletterForm";
import { SmartLink } from "./SmartLink";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <img src={img("caleb-logo.png")} alt="Caleb University Distance Learning Centre (CUDLC)" />
          <p>Making university education accessible to everyone, without discrimination, through flexible ICT-enabled learning.</p>
          <hr className="footer-rule" />
          <h4>Social Media</h4>
          <ul className="social-row">
            {socials.map((item) => {
              const Icon = socialIcons[item.icon];
              return (
                <li key={item.href}>
                  <a href={item.href} aria-label={item.label} title={item.label} target="_blank" rel="noopener noreferrer">
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="social-handle">Follow us on all socials: {socialHandle}</p>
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
                {helpdeskLines.map((line) => (
                  <li key={line.whatsapp}>
                    <IconWhatsApp />
                    <a href={line.whatsapp} target="_blank" rel="noopener noreferrer">
                      Helpdesk: {line.display}
                    </a>
                  </li>
                ))}
              </ul>
              <h4 className="footer-subhead">Official Lines</h4>
              <ul className="footer-contact">
                {officialLines2.map((line) => (
                  <li key={line.tel}>
                    <IconPhone />
                    <a href={line.tel}>{line.display}</a>
                  </li>
                ))}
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
          <p>© 2026. Caleb University Distance Learning Centre (CUDLC). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
