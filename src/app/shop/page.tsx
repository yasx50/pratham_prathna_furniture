import { redirect } from "next/navigation";

export const metadata = {
  title: "Furniture Collection | Pratham Prathna Furniture",
  description: "Explore solid wood furniture and custom creations from Pratham Prathna Furniture.",
};

export default function ShopPage() {
  redirect("/#collections");
}
