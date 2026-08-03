import React from 'react';
import { useApp } from '../../context/AppContext';
import { HERO_IMAGE } from '../../data/mockData';
import { ShieldCheck, UserPlus, PhoneCall, CheckCircle2, ChevronRight, Award, Lock } from 'lucide-react';

export const Hero: React.FC = () => {
  const { setCurrentPage } = useApp();

  return (
    <section className="relative overflow-hidden bg-[#1A1A1A] text-white py-16 lg:py-24 transition-colors">
      {/* Abstract Background Stripe Pattern Overlay */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10"></div>
        <div className="grid grid-cols-6 h-full w-full">
          <div className="bg-[#0E7A3B] opacity-20 border-r border-white/5"></div>
          <div className="bg-[#FFD100] opacity-10 border-r border-white/5"></div>
          <div className="bg-[#0E7A3B] opacity-15 border-r border-white/5"></div>
          <div className="bg-[#1A1A1A] border-r border-white/5"></div>
          <div className="bg-[#0E7A3B] opacity-10 border-r border-white/5"></div>
          <div className="bg-[#FFD100] opacity-5"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & Call To Action */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* National Union Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FFD100] px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A] shadow-sm">
              <span className="w-2 h-2 bg-[#1A1A1A] rounded-full animate-pulse"></span>
              <span>Instituição Nacional • Moçambique</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              Sindicato Nacional de <span className="text-[#FFD100]">Condutores</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-300 font-light leading-relaxed max-w-2xl">
              Defendendo os direitos, promovendo a segurança e valorizando os profissionais da condução em Moçambique.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => setCurrentPage('contactos')}
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-[#FFD100] hover:bg-[#e6bc00] text-[#1A1A1A] font-bold text-base rounded-md transition-all duration-200 active:scale-98 shadow-md"
              >
                <PhoneCall className="w-5 h-5 text-[#1A1A1A]" />
                <span>Contactar-nos</span>
              </button>

              <button
                onClick={() => setCurrentPage('servicos')}
                className="flex items-center justify-center gap-2 px-8 py-3.5 border border-white/30 text-white font-bold text-base rounded-md backdrop-blur-sm hover:bg-white/10 transition-all duration-200 active:scale-98"
              >
                <span>Ver Benefícios</span>
                <ChevronRight className="w-4 h-4 text-[#FFD100]" />
              </button>
            </div>

            {/* Institutional Guarantee Highlights */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0" />
                <span>Apoio Jurídico 24/7 em todo o país</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0E7A3B] bg-emerald-900/80 rounded-full shrink-0" />
                <span>11 Delegações Provinciais</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0" />
                <span>Cartão Digital com QR Code</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset & Floating Info Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/3]">
              <img
                src={HERO_IMAGE}
                alt="Condutor profissional em Moçambique representa o SINACO"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-80"></div>
            </div>

            {/* Floating Info Card (From Professional Polish Theme) */}
            <div className="sm:absolute sm:-bottom-6 sm:-right-6 bg-[#1A1A1A]/90 backdrop-blur-md border border-white/15 p-6 rounded-xl w-full sm:w-72 shadow-2xl mt-4 sm:mt-0">
              <div className="text-[10px] text-[#FFD100] uppercase font-bold tracking-widest mb-1.5 flex items-center justify-between">
                <span>Última Atualização</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
              <div className="text-white font-medium text-sm leading-snug">
                Novo regulamento do Código da Estrada publicado pelo INATRO.
              </div>
              <div className="mt-4 pt-3 border-t border-white/10">
                <button
                  onClick={() => setCurrentPage('legislacao')}
                  className="text-xs text-[#FFD100] hover:text-white font-bold flex items-center justify-between w-full transition-colors"
                >
                  <span>Ler Documento Legislação</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
