import Link from "next/link";
import { StorefrontIcon } from "@/components/storefront-icon";

export function SiteFooter({ whatsappNumber }: { whatsappNumber?: string }) {
  const digits = whatsappNumber?.replace(/\D/g, "");
  const whatsappUrl = digits ? `https://wa.me/${digits}` : null;

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand-mark brand-mark-light" href="/">
            <span className="brand-symbol" aria-hidden="true">P</span>
            <span className="brand-name">
              <span>PRATHAM PRATHNA</span>
              <small>FURNITURE</small>
            </span>
          </Link>
          <p>Original Sagwan Wood. 50-Year Guarantee. Your Design, Our Craftsmanship.</p>
        </div>
        <div className="footer-column">
          <p className="footer-heading">Explore</p>
          <Link href="/#collections">Our Collection</Link>
          <Link href="/#custom">Custom Furniture</Link>
          <Link href="/#craftsmanship">Our Craftsmanship</Link>
          <Link href="/#about">About Us</Link>
        </div>
        <div className="footer-column">
          <p className="footer-heading">Furniture</p>
          <Link href="/#collections">Living Room</Link>
          <Link href="/#collections">Bedroom</Link>
          <Link href="/#collections">Dining Room</Link>
          <Link href="/#collections">Home &amp; Office</Link>
        </div>
        <div className="footer-column footer-contact">
          <p className="footer-heading">Contact</p>
          <span>Phone number placeholder</span>
          <span>Business address placeholder</span>
          {whatsappUrl ? (
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp <StorefrontIcon name="arrow-right" size={15} />
            </a>
          ) : (
            <span>WhatsApp link placeholder</span>
          )}
          <div className="footer-socials" aria-label="Social media links">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Facebook">Facebook</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© Pratham Prathna Furniture</span>
        <span>Original Sagwan Wood · Made with Craftsmanship</span>
      </div>
    </footer>
  );
}
