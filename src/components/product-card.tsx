"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Product } from "@/features/products/data";
import { formatPrice } from "@/features/products/data";
import { useCart } from "@/store/cart-context";
import { StorefrontIcon } from "@/components/storefront-icon";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    if (!detailsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDetailsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailsOpen]);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <>
      <article className="product-card" style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}>
        <button
          type="button"
          className="product-image-button"
          aria-label={`View details for ${product.name}`}
          onClick={() => setDetailsOpen(true)}
        >
          <span className="product-image-frame">
            <Image
              src={product.images[0]}
              alt={`${product.name}, handcrafted Sagwan wood furniture`}
              fill
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 42vw, 25vw"
              className="product-image"
            />
          </span>
          {product.featured && <span className="product-badge">Studio favourite</span>}
          <span className="quick-view-label">Quick view <StorefrontIcon name="arrow-right" size={14} /></span>
        </button>
        <div className="product-card-meta">
          <div>
            <p className="product-category">{product.category}</p>
            <button type="button" className="product-name" onClick={() => setDetailsOpen(true)}>
              {product.name}
            </button>
          </div>
          <p className="product-price">{formatPrice(product.price)}</p>
        </div>
        <button
          type="button"
          className={`product-add-button ${added ? "is-added" : ""}`}
          onClick={handleAdd}
          aria-label={`${added ? "Added" : "Add"} ${product.name} to bag`}
        >
          <span>{added ? "Added to bag" : "Add to bag"}</span>
          <StorefrontIcon name={added ? "check" : "plus"} size={17} />
        </button>
      </article>
      {detailsOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setDetailsOpen(false);
        }}>
          <section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`product-modal-title-${product.id}`}
          >
            <button
              type="button"
              className="modal-close icon-button"
              aria-label="Close product details"
              onClick={() => setDetailsOpen(false)}
            >
              <StorefrontIcon name="close" />
            </button>
            <div className="product-modal-image">
              <Image
                src={product.images[0]}
                alt={`${product.name} furniture`}
                fill
                sizes="(max-width: 760px) 100vw, 52vw"
                className="product-image"
              />
            </div>
            <div className="product-modal-content">
              <p className="eyebrow">{product.category} <span>·</span> Demo piece</p>
              <h2 id={`product-modal-title-${product.id}`}>{product.name}</h2>
              <p className="product-modal-description">{product.description}</p>
              <p className="product-modal-price">{formatPrice(product.price)}</p>
              <dl className="product-specs">
                <div><dt>Material</dt><dd>{product.material}</dd></div>
                <div><dt>Dimensions</dt><dd>{product.dimensions}</dd></div>
              </dl>
              <p className="demo-disclaimer">Demo product and price. Please contact the studio for current availability and details.</p>
              <button type="button" className="button button-dark modal-add-button" onClick={handleAdd}>
                {added ? "Added to bag" : "Add to bag"}
                <StorefrontIcon name={added ? "check" : "arrow-right"} size={18} />
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
