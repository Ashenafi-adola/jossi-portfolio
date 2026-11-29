import { FaWhatsapp } from "react-icons/fa";
import { designer } from "../data/content";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${designer.whatsapp}?text=${encodeURIComponent("Hi Ava, I’d like to talk about a design project.")}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Open WhatsApp chat"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
