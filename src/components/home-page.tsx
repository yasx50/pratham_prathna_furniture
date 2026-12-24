import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { StorefrontIcon } from "@/components/storefront-icon";

const collections = [
  {
    title: "Living Room",
    description: "Sofa sets, center tables, TV units, cabinets and display units.",
  },
  {
    title: "Bedroom",
    description: "Beds, wardrobes, dressing tables and bedside storage.",
  },
  {
    title: "Dining Room",
    description: "Dining tables, chairs, crockery units and complete dining sets.",
  },
  {
    title: "Home & Office",
    description: "Office tables, study tables, bookshelves and workstations.",
  },
  {
    title: "Traditional & Decorative",
    description: "Wooden swings, doors, temples, partitions and panels.",
  },
  {
    title: "Custom Creations",
    description: "Personalized clocks, carvings, nameplates and wooden art.",
  },
];

const reasons = [
  {
    number: "01",
    title: "100% Original Sagwan Wood",
    text: "Natural strength, character and enduring beauty.",
  },
  {
    number: "02",
    title: "50-Year Guarantee",
    text: "Furniture made to become part of generations.",
  },
  {
    number: "03",
    title: "Custom-Made Designs",
    text: "Dimensions and details shaped around your space.",
  },
  {
    number: "04",
    title: "Skilled Wooden Craftsmanship",
    text: "Careful work from experienced hands.",
  },
  {
    number: "05",
    title: "Wide Furniture Collection",
    text: "Thoughtful pieces for every room and purpose.",
  },
  {
    number: "06",
    title: "Personalized Creations",
    text: "Bring a sketch, reference or idea and make it yours.",
  },
];

export function HomePage({
  whatsappNumber,
}: {
  contactEmail?: string;
  whatsappNumber?: string;
}) {
  return (
    <main>
      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Original Sagwan Wood
          </p>
          <h1>
            Crafted by Nature.
            <em>Designed by You.</em>
          </h1>
          <p className="hero-description">
            Discover timeless furniture handcrafted from original Sagwan wood.
            From timeless classics to your own custom designs, we bring your
            vision to life.
          </p>
          <div className="hero-actions">
            <Link href="#collections" className="button button-dark">
              Explore Collection
              <StorefrontIcon name="arrow-right" size={18} />
            </Link>
            <Link href="#custom" className="text-link">
              Design Your Furniture
              <span aria-hidden="true">↘</span>
            </Link>
          </div>
          <div className="hero-guarantee">
            <span aria-hidden="true">50</span>
            <p>
              <strong>50-Year Guarantee</strong>
              <small>Crafted for lasting generations</small>
            </p>
          </div>
        </div>
        <div className="hero-visual image-placeholder" role="img" aria-label="Furniture image placeholder">
          <span>Feature Photograph</span>
          <small>16 / 10</small>
        </div>
      </section>

      <section className="brand-introduction section" id="about">
        <div className="brand-intro-copy">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Our Story
          </p>
          <h2>
            More Than Furniture.
            <em>A Legacy of Craftsmanship.</em>
          </h2>
        </div>
        <div className="brand-intro-details">
          <p>
            Pratham Prathna Furniture specializes in creating long-lasting
            wooden furniture using original Sagwan wood. Each piece balances
            natural wood quality with skilled craftsmanship and thoughtful,
            personalized design.
          </p>
          <ul className="intro-values" aria-label="Brand qualities">
            <li>Natural wood quality</li>
            <li>Skilled craftsmanship</li>
            <li>Personalized designs</li>
            <li>Long-lasting durability</li>
          </ul>
        </div>
        <div className="brand-intro-visual image-placeholder" role="img" aria-label="Business photograph placeholder">
          <span>About Photograph</span>
          <small>4 / 5</small>
        </div>
      </section>

      <section className="collection-section section" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              Explore Our Collection
            </p>
            <h2>
              Made for Every
              <em>Part of Your Home.</em>
            </h2>
          </div>
          <p className="section-heading-note">
            Solid wood furniture for everyday living, special spaces and
            meaningful details.
          </p>
        </div>
        <div className="collection-grid">
          {collections.map((item, index) => (
            <article className="collection-card" key={item.title}>
              <div
                className="collection-image image-placeholder"
                role="img"
                aria-label={`${item.title} furniture image placeholder`}
              >
                <span>Product Image</span>
                <small>0{index + 1}</small>
              </div>
              <div className="collection-card-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link href="#contact" className="card-link">
                  Enquire about this collection
                  <StorefrontIcon name="arrow-right" size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="custom-section" id="custom">
        <div className="custom-copy">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Custom Furniture
          </p>
          <h2>
            Imagine It.
            <em>Design It. We&apos;ll Craft It.</em>
          </h2>
          <p className="custom-description">
            Have a design in mind? Bring us your inspiration, sketch,
            photograph or simply explain your idea. We will help transform it
            into a beautiful wooden creation.
          </p>
          <Link href="#contact" className="button button-dark">
            Create Your Custom Furniture
            <StorefrontIcon name="arrow-right" size={18} />
          </Link>
        </div>
        <div className="custom-process" aria-label="Customization process">
          {[
            ["01", "Share Your Idea", "Bring your design, reference or concept."],
            ["02", "Discuss & Customize", "Choose dimensions, details and finish."],
            ["03", "Craftsmanship Begins", "Our craftsmen shape your vision."],
            ["04", "Your Creation Is Ready", "Receive furniture made to your requirements."],
          ].map(([number, title, text]) => (
            <div className="process-step" key={number}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="custom-visual image-placeholder" role="img" aria-label="Custom furniture and carving photograph placeholder">
          <span>Custom Furniture / Carving</span>
          <small>Ready for photograph</small>
        </div>
      </section>

      <section className="craft-section section" id="craftsmanship">
        <div className="craft-heading">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Wooden Art &amp; Craftsmanship
          </p>
          <h2>
            Every Detail
            <em>Tells a Story.</em>
          </h2>
          <p>
            Ordinary wood is transformed through intricate carving and
            traditional craftsmanship into meaningful, artistic and
            personalized creations.
          </p>
        </div>
        <div className="craft-gallery">
          {[
            "Intricate Wooden Carving",
            "Customized Wooden Clocks",
            "Decorative Wooden Wall Art",
          ].map((title, index) => (
            <article className="craft-card" key={title}>
              <div
                className="craft-image image-placeholder"
                role="img"
                aria-label={`${title} image placeholder`}
              >
                <span>Craft Photograph</span>
                <small>0{index + 1}</small>
              </div>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="guarantee-section" id="warranty">
        <div className="guarantee-seal" aria-hidden="true">
          <strong>50</strong>
          <span>Years</span>
        </div>
        <div className="guarantee-copy">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" />
            Lasting Confidence
          </p>
          <h2>
            Made to Last.
            <em>Guaranteed for 50 Years.</em>
          </h2>
          <p>
            Furniture crafted using original Sagwan wood, designed to become a
            lasting part of your home.
          </p>
          <Link href="#contact" className="text-link text-link-light">
            Discuss Your Furniture
            <StorefrontIcon name="arrow-right" size={17} />
          </Link>
        </div>
      </section>

      <section className="why-section section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              Why Choose Us
            </p>
            <h2>
              Crafted with Purpose.
              <em>Made for Life.</em>
            </h2>
          </div>
        </div>
        <div className="reason-grid">
          {reasons.map((reason) => (
            <article className="reason-card" key={reason.number}>
              <span>{reason.number}</span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-rule" />
            Begin a Conversation
          </p>
          <h2>
            Have a Design in Mind?
            <em>Let&apos;s Build It.</em>
          </h2>
          <p>
            Tell us what you want to create. Our team can help with dimensions,
            design details and the right wood finish.
          </p>
          <div className="contact-details">
            {whatsappNumber ? (
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
              >
                <StorefrontIcon name="whatsapp" size={19} />
                WhatsApp Us
              </a>
            ) : (
              <span>WhatsApp contact</span>
            )}
            <span>Phone number placeholder</span>
            <span>Business address placeholder</span>
          </div>
          <div className="map-placeholder image-placeholder" role="img" aria-label="Google Maps location placeholder">
            <span>Google Maps Location</span>
          </div>
        </div>
        <EnquiryForm />
      </section>
    </main>
  );
}
