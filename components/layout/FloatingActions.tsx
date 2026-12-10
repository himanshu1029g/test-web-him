import { MessageCircle, Phone } from "lucide-react";
import { WHATSAPP_INTERNATIONAL, WHATSAPP_NUMBER } from "@/data/site";

export default function FloatingActions() {
  return (
    <>
      <div className="fixed bottom-20 right-4 z-30 hidden flex-col gap-2 sm:flex">
        <a href={`https://wa.me/${WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent("Hello Sakshi Taxi Service, I want to book a cab.")}`} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2 rounded-full bg-[#1FA855] px-4 text-sm font-extrabold text-white shadow-lift" aria-label="WhatsApp Sakshi Taxi Service">
          <MessageCircle size={20} /> WhatsApp
        </a>
        <a href={`tel:+91${WHATSAPP_NUMBER}`} className="flex min-h-12 items-center gap-2 rounded-full bg-road px-4 text-sm font-extrabold text-white shadow-lift" aria-label="Call Sakshi Taxi Service">
          <Phone size={20} /> Call
        </a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-line bg-surface p-2 sm:hidden" aria-label="Quick actions">
        <a href={`tel:+91${WHATSAPP_NUMBER}`} className="flex min-h-12 flex-col items-center justify-center text-xs font-extrabold"><Phone size={18} />Call</a>
        <a href={`https://wa.me/${WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent("Hello Sakshi Taxi Service, I want to book a cab.")}`} target="_blank" rel="noopener noreferrer" className="mx-1 flex min-h-12 flex-col items-center justify-center rounded-xl bg-[#1FA855] text-xs font-extrabold text-white"><MessageCircle size={18} />WhatsApp</a>
        <a href="/book" className="flex min-h-12 flex-col items-center justify-center text-xs font-extrabold text-leaf">Book ride</a>
      </div>
    </>
  );
}
