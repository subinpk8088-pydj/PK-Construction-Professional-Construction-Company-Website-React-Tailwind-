import { MessageCircle } from "lucide-react";
import { company } from "../data/company";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi PK Construction, I found your website and I want a quotation for my project."
  );

  return (
    <a
      href={`https://wa.me/${company.whatsapp}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 transition"
    >
      <MessageCircle />
    </a>
  );
}