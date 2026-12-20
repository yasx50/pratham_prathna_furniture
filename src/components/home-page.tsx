import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/features/products/data";
import { ProductCard } from "@/components/product-card";
import { StorefrontIcon } from "@/components/storefront-icon";
import { EnquiryLinks } from "@/components/enquiry-links";

const assurances = [
  { number: "01", title: "50 years warranty", note: "On Sagwan wood" },
  { number: "02", title: "Authentic Sagwan", note: "Naturally enduring" },
  { number: "03", title: "Made by hand", note: "Crafted with intention" },
  { number: "04", title: "Made for you", note: "Custom designs welcome" },
];

export function HomePage({
  contactEmail,
  whatsappNumber,
}: {
  contactEmail?: string;
  whatsappNumber?: string;
}) {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 6);

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-rule" /> Heirlooms in the making</p>
          <h1>Furniture made to <em>last generations.</em></h1>
          <p className="hero-description">
            Discover the timeless beauty of authentic Sagwan wood, crafted to bring elegance and lasting character to your home.
          </p>
          <div className="hero-actions">
            <Link href="/shop" className="button button-dark">
              Explore all furniture <StorefrontIcon name="arrow-right" size={18} />
            </Link>
            <Link href="#craftsmanship" className="text-link">
              Discover our craft <span aria-hidden="true">↘</span>
            </Link>
          </div>
          <div className="hero-promise">
            <span className="promise-seal" aria-hidden="true">50</span>
            <p><strong>A 50-year warranty</strong><br />on Sagwan wood. A promise that lives on.</p>
          </div>
          <span className="hero-index">01 — 03</span>
        </div>
        <div className="hero-visual">
          <Image
            src="/images/hero/living-room.webp"
            alt="Sunlit living room with warm timber accents and crafted furniture"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 58vw"
            className="hero-image"
          />
          <div className="hero-image-caption">
            <span>THE ART OF LIVING WELL</span>
            <span>01 / SAGWAN COLLECTION</span>
          </div>
          <div className="hero-image-mark" aria-hidden="true">P.</div>
        </div>
      </section>

      <section className="assurance-strip" aria-label="Our promises">
        {assurances.map((item) => (
          <div className="assurance-item" key={item.number}>
            <span className="assurance-number">{item.number}</span>
            <div>
              <p>{item.title}</p>
              <small>{item.note}</small>
            </div>
          </div>
        ))}
      </section>

      <section className="section category-section" id="collections">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" /> Find your forever piece</p>
            <h2>Considered for <em>every room.</em></h2>
          </div>
          <Link className="text-link section-heading-link" href="/shop">
            Explore all collections <StorefrontIcon name="arrow-right" size={17} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => {
            const href =
              category.name === "Customized Furniture"
                ? "#custom"
                : `/shop?category=${encodeURIComponent(category.name)}`;

            return (
              <Link
                href={href}
                className={`category-card category-card-${index + 1}`}
                key={category.name}
              >
                <Image
                  src={category.image}
                  alt={`${category.name} furniture collection`}
                  fill
                  sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
                  className="category-image"
                />
                <span className="category-shade" />
                <span className="category-copy">
                  <small>{category.description}</small>
                  <span>{category.name}</span>
                </span>
                <span className="category-arrow"><StorefrontIcon name="arrow-right" size={18} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-rule" /> Pieces with presence</p>
            <h2>Made to be <em>lived with.</em></h2>
          </div>
          <Link className="text-link section-heading-link" href="/shop">
            View the full collection <StorefrontIcon name="arrow-right" size={17} />
          </Link>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        <div className="mobile-center-link">
          <Link href="/shop" className="button button-outline-dark">
            View all furniture <StorefrontIcon name="arrow-right" size={18} />
          </Link>
        </div>
      </section>

      <section className="warranty-section" id="warranty">
        <div className="warranty-image-wrap">
          <Image
            src="/images/products/wardrobe.webp"
            alt="Warm wood furniture detail in a thoughtfully composed interior"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            className="warranty-image"
          />
          <span className="warranty-image-caption">ROOTED IN NATURE · MADE TO ENDURE</span>
        </div>
        <div className="warranty-copy">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> A promise beyond the present</p>
          <span className="warranty-number">50<span> YEARS</span></span>
          <h2>A promise that <em>lasts generations.</em></h2>
          <p>
            Every piece made with Sagwan wood carries a 50-year warranty on the wood — a quiet confidence in a material shaped by time.
          </p>
          <Link className="text-link text-link-light" href="#contact">
            Ask us about the warranty <StorefrontIcon name="arrow-right" size={17} />
          </Link>
          <span className="warranty-footnote">For warranty details, please contact our studio.</span>
        </div>
      </section>

      <section className="craft-section section" id="craftsmanship">
        <div className="craft-image-wrap">
          <Image
            src="/images/products/dining-table.webp"
            alt="Hand-finished dining furniture surrounded by natural light"
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
            className="craft-image"
          />
          <span className="craft-stamp" aria-hidden="true">Made<br />with care</span>
        </div>
        <div className="craft-copy">
          <p className="eyebrow"><span className="eyebrow-rule" /> The beauty of making</p>
          <h2>Your vision.<br /><em>Our craftsmanship.</em></h2>
          <p>
            The best pieces feel as though they have always belonged. We bring together enduring Sagwan wood and considered design to create furniture that feels personal to your home.
          </p>
          <div className="craft-points">
            <div><span>01</span><p>Natural wood, chosen for its character.</p></div>
            <div><span>02</span><p>Thoughtful proportions, shaped around your space.</p></div>
            <div><span>03</span><p>Custom designs, made with you in mind.</p></div>
          </div>
          <Link className="button button-dark" href="#custom">
            Create something personal <StorefrontIcon name="arrow-right" size={18} />
          </Link>
        </div>
      </section>

      <section className="custom-section" id="custom">
        <div className="custom-background" aria-hidden="true" />
        <div className="custom-content">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Made around you</p>
          <h2>Some things are<br />better <em>made for you.</em></h2>
          <p>Share the space, the sketch, or the feeling you have in mind. Let’s shape a piece that belongs there.</p>
          <EnquiryLinks email={contactEmail} whatsappNumber={whatsappNumber} />
        </div>
        <div className="custom-side-note">
          <span>CRAFTED WITH INTENTION</span>
          <span>MADE TO BECOME YOURS</span>
        </div>
      </section>

      <section className="closing-note">
        <span className="closing-flower" aria-hidden="true">✳</span>
        <p>Furniture made to last generations.</p>
        <span>Pratham Prarthana Furniture</span>
      </section>
    </main>
  );
}
