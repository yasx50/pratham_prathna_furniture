"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { StorefrontIcon } from "@/components/storefront-icon";
import { productCategories, products, type ProductCategory } from "@/features/products/data";

type SortOrder = "featured" | "price-low" | "price-high" | "name";

export function ShopCatalog() {
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const initialCategory = isProductCategory(requestedCategory) ? requestedCategory : "All";
  const [category, setCategory] = useState<ProductCategory | "All">(initialCategory);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOrder>("featured");

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch =
        !normalizedSearch ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });

    return filtered.sort((first, second) => {
      if (sort === "price-low") return first.price - second.price;
      if (sort === "price-high") return second.price - first.price;
      if (sort === "name") return first.name.localeCompare(second.name);
      return Number(second.featured) - Number(first.featured);
    });
  }, [category, search, sort]);

  return (
    <>
      <section className="shop-hero">
        <div className="shop-hero-copy">
          <p className="eyebrow"><span className="eyebrow-rule" /> The furniture collection</p>
          <h1>Find the piece<br />that feels like <em>home.</em></h1>
          <p>Thoughtful forms in Sagwan wood, made to bring warmth and intention to the everyday.</p>
        </div>
        <div className="shop-hero-art">
          <ImageHero />
          <span className="shop-hero-caption">THE SAGWAN EDIT · 2026</span>
        </div>
      </section>
      <section className="shop-content section">
        <div className="shop-toolbar">
          <div className="shop-result-count">
            <span className="eyebrow"><span className="eyebrow-rule" /> Curated for your home</span>
            <p>{visibleProducts.length} pieces <span>·</span> Demo collection</p>
          </div>
          <div className="shop-controls">
            <label className="search-control">
              <StorefrontIcon name="search" size={19} />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search furniture"
                aria-label="Search furniture"
              />
            </label>
            <label className="sort-control">
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(event) => {
                  if (isSortOrder(event.target.value)) setSort(event.target.value);
                }}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </div>
        </div>
        <div className="category-filter" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={category === "All" ? "filter-chip is-selected" : "filter-chip"}
            aria-pressed={category === "All"}
            onClick={() => setCategory("All")}
          >
            All furniture
          </button>
          {productCategories.map((item) => (
            <button
              type="button"
              className={category === item ? "filter-chip is-selected" : "filter-chip"}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        {visibleProducts.length > 0 ? (
          <div className="product-grid shop-product-grid">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="shop-empty-state">
            <span className="empty-sparkle" aria-hidden="true">✳</span>
            <h2>No pieces found.</h2>
            <p>Try a different search or browse the full collection.</p>
            <button
              type="button"
              className="button button-outline-dark"
              onClick={() => {
                setCategory("All");
                setSearch("");
              }}
            >
              Clear filters <StorefrontIcon name="arrow-right" size={17} />
            </button>
          </div>
        )}
        <p className="demo-disclaimer shop-disclaimer">
          All products, descriptions and prices on this page are demo content.
        </p>
      </section>
    </>
  );
}

function ImageHero() {
  return (
    <div className="shop-hero-image">
      <Image
        src="/images/products/coffee-table.webp"
        alt=""
        fill
        priority
        sizes="(max-width: 600px) 100vw, 58vw"
      />
      <span className="shop-hero-image-mark" aria-hidden="true">01</span>
    </div>
  );
}

function isSortOrder(value: string): value is SortOrder {
  return ["featured", "price-low", "price-high", "name"].includes(value);
}

function isProductCategory(value: string | null): value is ProductCategory {
  return productCategories.some((category) => category === value);
}
