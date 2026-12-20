import { Suspense } from "react";
import { ShopCatalog } from "@/components/shop-catalog";

export const metadata = {
  title: "Shop Furniture | Pratham Prarthana Furniture",
  description: "Browse the Pratham Prarthana demo collection of handcrafted Sagwan wood furniture.",
};

export default function ShopPage() {
  return (
    <main>
      <Suspense fallback={<div className="shop-loading" aria-label="Loading furniture collection" />}>
        <ShopCatalog />
      </Suspense>
    </main>
  );
}
