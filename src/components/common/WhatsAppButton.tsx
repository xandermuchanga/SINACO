import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const whatsappNumber = '258849000911';
  const defaultMsg = encodeURIComponent(
    'Olá SINACO! Gostaria de obter informações sobre filiação e apoio ao condutor.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMsg}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2 p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl hover:shadow-emerald-900/50 transition-all duration-300 hover:scale-105"
      title="Falar com o SINACO no WhatsApp"
      aria-label="Contactar SINACO no WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-white stroke-emerald-600" />
      <span className="hidden group-hover:inline-block pr-1 font-semibold text-xs tracking-wide">
        WhatsApp SINACO 24h
      </span>
      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-400 border-2 border-emerald-600"></span>
      </span>
    </a>
  );
};
