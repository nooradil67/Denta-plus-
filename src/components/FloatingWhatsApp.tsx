import { MessageCircle } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-10 right-10 flex flex-col items-end gap-3 z-50">
      <div className="bg-white px-4 py-2 rounded-lg shadow-xl border border-slate-200 text-xs font-bold text-slate-800 hidden md:block">
        Emergency? Call +92 315 8229738
      </div>
      <button
        onClick={() => openWhatsApp()}
        className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#1ebd5a] transition-all hover:scale-105 group flex items-center justify-center"
        aria-label="Book Appointment on WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute right-full mr-4 bg-white text-slate-800 px-4 py-2 rounded-lg shadow-xl border border-slate-200 text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
          Book Appointment in 30s
        </span>
      </button>
    </div>
  );
}
