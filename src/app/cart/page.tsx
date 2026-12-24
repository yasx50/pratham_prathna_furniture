import { redirect } from "next/navigation";

export const metadata = {
  title: "Custom Enquiry | Pratham Prathna Furniture",
  description: "Discuss a custom furniture requirement with Pratham Prathna Furniture.",
};

export default function CartPage() {
  redirect("/#contact");
}
