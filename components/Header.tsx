"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { APPLY_URL, img, nav } from "@/lib/site";
import { IconChevron, IconClose, IconFacebook, IconInstagram, IconMenu, IconPin, IconTwitter, IconYouTube } from "./Icons";
import { SmartLink } from "./SmartLink";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  function isCurrent(href: string) {
    if (href === "/") return pathname === "/";
    return href !== "#" && pathname.startsWith(href);
  }

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <p>
            <IconPin className="pin" />
            Imota Lagos State, Nigeria
          </p>
          <ul className="top-socials">
            <li>
              <a href="#" aria-label="Facebook">
                <IconFacebook />
              </a>
            </li>
            <li>
              <a href="#" aria-label="Twitter">
                <IconTwitter />
              </a>
            </li>
            <li>
              <a href="#" aria-label="Instagram">
                <IconInstagram />
              </a>
            </li>
            <li>
              <a href="#" aria-label="YouTube">
                <IconYouTube />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="header-bar">
        <div className="container header-inner">
          <SmartLink href="/" className="brand" onClick={() => setMobileOpen(false)}>
            <img src={img("caleb-logo.png")} alt="Caleb University" />
          </SmartLink>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <IconClose /> : <IconMenu />}
          </button>
          <nav className={mobileOpen ? "nav is-open" : "nav"} aria-label="Primary">
            <ul className="menu">
              {nav.map((item) => {
                const current = isCurrent(item.href) || item.children?.some((child) => isCurrent(child.href));
                return (
                  <li
                    key={item.label}
                    className={openMenu === item.label ? "menu-item is-open" : "menu-item"}
                  >
                    {item.children ? (
                      <>
                        <span className="menu-parent">
                          {item.href === "#" ? (
                            <button
                              type="button"
                              className={current ? "nav-link is-current" : "nav-link"}
                              onClick={() =>
                                setOpenMenu((value) => (value === item.label ? null : item.label))
                              }
                            >
                              {item.label}
                            </button>
                          ) : (
                            <SmartLink
                              href={item.href}
                              className={current ? "nav-link is-current" : "nav-link"}
                            >
                              {item.label}
                            </SmartLink>
                          )}
                          <button
                            type="button"
                            className="chevron"
                            aria-label={`${item.label} submenu`}
                            aria-expanded={openMenu === item.label}
                            onClick={() =>
                              setOpenMenu((value) => (value === item.label ? null : item.label))
                            }
                          >
                            <IconChevron />
                          </button>
                        </span>
                        <ul className="dropdown">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <SmartLink href={child.href}>{child.label}</SmartLink>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <SmartLink
                        href={item.href}
                        className={current ? "nav-link is-current" : "nav-link"}
                      >
                        {item.label}
                      </SmartLink>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <SmartLink href={APPLY_URL} className="btn header-apply">
            Apply Now
          </SmartLink>
        </div>
      </div>
    </header>
  );
}
