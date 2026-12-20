import { StorefrontIcon } from "@/components/storefront-icon";

export function EnquiryLinks({
  email,
  whatsappNumber,
}: {
  email?: string;
  whatsappNumber?: string;
}) {
  const digits = whatsappNumber?.replace(/\D/g, "");
  const whatsappUrl = digits ? `https://wa.me/${digits}` : null;

  if (!email && !whatsappUrl) {
    return (
      <p className="contact-config-note">
        Studio contact details are not yet configured for this demo.
      </p>
    );
  }

  return (
    <div className="enquiry-links">
      {email && (
        <a className="button button-light" href={`mailto:${email}?subject=Custom%20furniture%20enquiry`}>
          Email the studio <StorefrontIcon name="arrow-right" size={18} />
        </a>
      )}
      {whatsappUrl && (
        <a className="button button-outline-light" href={whatsappUrl} target="_blank" rel="noreferrer">
          <StorefrontIcon name="whatsapp" size={18} /> Chat on WhatsApp
        </a>
      )}
    </div>
  );
}
