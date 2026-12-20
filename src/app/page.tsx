import { HomePage } from "@/components/home-page";

export default function Page() {
  return (
    <HomePage
      contactEmail={process.env.NEXT_PUBLIC_CONTACT_EMAIL}
      whatsappNumber={process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}
    />
  );
}
