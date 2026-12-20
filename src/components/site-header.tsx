"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/store/cart-context";
import { StorefrontIcon } from "@/components/storefront-icon";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop all", href: "/shop" },
  { label: "Collections", href: "/#collections" },
  { label: "Our story", href: "/#craftsmanship" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <>
      <div className="announcement-bar">
        <span className="announcement-star" aria-hidden="true">✳</span>
        <p>50 years warranty on Sagwan wood</p>
        <span className="announcement-note">A promise made to last</span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button
            type="button"
            className="icon-button mobile-menu-button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <StorefrontIcon name={menuOpen ? "close" : "menu"} />
          </button>
          <Link className="brand-mark" href="/" aria-label="Pratham Prarthana Furniture home">
            <span className="brand-symbol" aria-hidden="true">P</span>
            <span className="brand-name">
              <span>PRATHAM PRARTHANA</span>
              <small>FURNITURE · EST. WITH CARE</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={pathname === link.href ? "nav-link is-active" : "nav-link"}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link className="header-cart" href="/cart" aria-label={`Shopping bag, ${count} items`}>
            <span className="cart-label">Bag</span>
            <StorefrontIcon name="bag" size={20} />
            <span className="cart-count" aria-live="polite">{count}</span>
          </Link>
        </div>
        <div className={`mobile-nav ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
          <nav aria-label="Mobile navigation">
            {links.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                className="mobile-nav-link"
                style={{ transitionDelay: menuOpen ? `${index * 45}ms` : "0ms" }}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                <span>0{index + 1}</span>
                {link.label}
                <StorefrontIcon name="arrow-right" size={17} />
              </Link>
            ))}
            <p className="mobile-nav-note">Furniture made to last generations.</p>
          </nav>
        </div>
      </header>
    </>
  );
}
