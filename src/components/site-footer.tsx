import Link from "next/link";
import { StorefrontIcon } from "@/components/storefront-icon";

export function SiteFooter({ whatsappNumber }: { whatsappNumber?: string }) {
  const digits = whatsappNumber?.replace(/\D/g, "");
  const whatsappUrl = digits ? `https://wa.me/${digits}` : null;

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand-mark brand-mark-light" href="/">
            <span className="brand-symbol" aria-hidden="true">P</span>
            <span className="brand-name">
              <span>PRATHAM PRARTHANA</span>
              <small>FURNITURE · EST. WITH CARE</small>
            </span>
          </Link>
          <p>Timeless forms, thoughtfully crafted in Sagwan wood.</p>
          {whatsappUrl && (
            <a className="footer-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
              <StorefrontIcon name="whatsapp" size={18} />
              Speak with our studio
            </a>
          )}
        </div>
        <div className="footer-column">
          <p className="footer-heading">Explore</p>
          <Link href="/shop">Shop all furniture</Link>
          <Link href="/#collections">Shop by category</Link>
          <Link href="/#craftsmanship">Our craftsmanship</Link>
          <Link href="/#warranty">50-year promise</Link>
        </div>
        <div className="footer-column">
          <p className="footer-heading">Your order</p>
          <Link href="/cart">Shopping bag</Link>
          <Link href="/shop">Continue browsing</Link>
          <span className="footer-demo-note">Demo collection · Prices shown in INR</span>
        </div>
        <div className="footer-column footer-contact">
          <p className="footer-heading">Make it yours</p>
          <p>Have a room or a piece in mind? We would love to hear what you are imagining.</p>
          <Link className="footer-contact-link" href="/#custom">
            Start a custom conversation <StorefrontIcon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© Pratham Prarthana Furniture</span>
        <span>Made for homes that gather.</span>
        <span>All prices and products are demo content.</span>
      </div>
    </footer>
  );
}
