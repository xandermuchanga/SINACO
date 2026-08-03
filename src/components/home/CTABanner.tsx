import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserPlus, Shield, PhoneCall } from 'lucide-react';

export const CTABanner: React.FC = () => {
  const { setCurrentPage } = useApp();

  return (
    <section className="py-16 bg-[#0E7A3B] text-white transition-colors relative overflow-hidden">
      {/* Background Subtle Accent Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFD100_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0A5A2B] border border-[#FFD100]/30 text-[#FFD100] text-xs font-bold uppercase tracking-wider">
          <Shield className="w-4 h-4 text-[#FFD100]" />
          <span>Organização Sindical Oficial de Moçambique</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight max-w-3xl mx-auto">
          Junte-se a Mais de 28.500 Condutores Profissionais
        </h2>

        <p className="text-emerald-100 text-base sm:text-lg max-w-2xl mx-auto font-light">
          Garante a tua proteção jurídica 24/7, apoio social, cursos de segurança rodoviária e uma voz forte em todo o território nacional.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => setCurrentPage('tornar-se-associado')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-md bg-[#FFD100] hover:bg-[#e6bc00] text-[#1A1A1A] font-bold text-base shadow-lg transition-all active:scale-95"
          >
            <UserPlus className="w-5 h-5 text-[#1A1A1A]" />
            <span>Tornar-se Associado SINACO</span>
          </button>

          <a
            href="tel:+258849000911"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-md bg-[#1A1A1A] hover:bg-black text-white font-bold text-base border border-white/20 transition-all"
          >
            <PhoneCall className="w-5 h-5 text-[#FFD100]" />
            <span>Contacto SOS: +258 84 900 0911</span>
          </a>
        </div>
      </div>
    </section>
  );
};
