"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice, productById } from "@/features/products/data";
import { useCart } from "@/store/cart-context";
import { StorefrontIcon } from "@/components/storefront-icon";

export function CartView() {
  const { items, subtotal, ready, storageError, removeItem, setQuantity } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (!ready) {
    return (
      <main className="cart-page section">
        <p className="eyebrow"><span className="eyebrow-rule" /> Your selection</p>
        <h1 className="cart-page-title">Your bag</h1>
        <div className="cart-loading" aria-label="Loading your bag">
          <span /><span /><span />
        </div>
      </main>
    );
  }

  const lines = items.flatMap((item) => {
    const product = productById.get(item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  });

  return (
    <main className="cart-page section">
      <div className="cart-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-rule" /> Your selection</p>
          <h1 className="cart-page-title">Your bag<span className="cart-heading-count"> ({lines.length})</span></h1>
        </div>
        <Link href="/shop" className="text-link">
          Continue shopping <StorefrontIcon name="arrow-right" size={17} />
        </Link>
      </div>
      {storageError && <p className="cart-storage-warning" role="status">{storageError}</p>}
      {lines.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-mark" aria-hidden="true"><StorefrontIcon name="bag" size={32} /></div>
          <p className="eyebrow">A little room for something lovely</p>
          <h2>Your bag is taking<br /><em>a quiet moment.</em></h2>
          <p>Discover furniture made to bring warmth and character home.</p>
          <Link href="/shop" className="button button-dark">
            Explore the collection <StorefrontIcon name="arrow-right" size={18} />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-table-head">
              <span>Furniture</span><span>Quantity</span><span>Price</span>
            </div>
            {lines.map(({ product, quantity }) => (
              <article className="cart-line" key={product.id}>
                <div className="cart-product">
                  <Link href="/shop" className="cart-product-image">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="120px"
                    />
                  </Link>
                  <div className="cart-product-info">
                    <p className="product-category">{product.category}</p>
                    <h2>{product.name}</h2>
                    <p className="cart-unit-price">{formatPrice(product.price)} <span>each</span></p>
                    <button
                      type="button"
                      className="remove-item"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name} from bag`}
                    >
                      <StorefrontIcon name="trash" size={15} /> Remove
                    </button>
                  </div>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                  <button
                    type="button"
                    aria-label={`Decrease ${product.name} quantity`}
                    onClick={() => setQuantity(product.id, quantity - 1)}
                    disabled={quantity <= 1}
                  >
                    <StorefrontIcon name="minus" size={15} />
                  </button>
                  <span aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${product.name} quantity`}
                    onClick={() => setQuantity(product.id, quantity + 1)}
                  >
                    <StorefrontIcon name="plus" size={15} />
                  </button>
                </div>
                <p className="cart-line-total">{formatPrice(product.price * quantity)}</p>
              </article>
            ))}
            <div className="cart-bottom-link">
              <Link href="/shop" className="text-link">
                <StorefrontIcon name="arrow-right" size={16} /> Add another piece
              </Link>
            </div>
          </div>
          <aside className="cart-summary">
            <p className="eyebrow"><span className="eyebrow-rule" /> A considered choice</p>
            <h2>Order summary</h2>
            <div className="summary-row">
              <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-row summary-note">
              <span>Delivery</span><span>Arranged with the studio</span>
            </div>
            <div className="summary-total">
              <span>Total <small>INR · Demo pricing</small></span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <button type="button" className="button button-dark checkout-button" onClick={() => setCheckoutOpen(true)}>
              Proceed to checkout <StorefrontIcon name="arrow-right" size={18} />
            </button>
            <p className="checkout-note">This is a presentation demo. No payment or order will be placed.</p>
            <div className="summary-assurance">
              <span className="promise-seal promise-seal-small" aria-hidden="true">50</span>
              <p><strong>A promise that lasts.</strong><br />50-year warranty on Sagwan wood.</p>
            </div>
          </aside>
        </div>
      )}
      {checkoutOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCheckoutOpen(false);
        }}>
          <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <button
              type="button"
              className="modal-close icon-button"
              aria-label="Close demo checkout"
              onClick={() => setCheckoutOpen(false)}
            >
              <StorefrontIcon name="close" />
            </button>
            <span className="checkout-modal-mark"><StorefrontIcon name="check" size={24} /></span>
            <p className="eyebrow">A thoughtful choice</p>
            <h2 id="checkout-title">You’re at the beginning.</h2>
            <p>This client presentation demo does not take payment or place an order. Your bag is still here for you.</p>
            <button type="button" className="button button-dark" onClick={() => setCheckoutOpen(false)}>
              Back to my bag <StorefrontIcon name="arrow-right" size={18} />
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
