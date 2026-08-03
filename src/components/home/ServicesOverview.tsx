import React from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES } from '../../data/mockData';
import { ShieldCheck, Users, GraduationCap, HeartHandshake, ShieldAlert, Handshake, ChevronRight, ArrowRight } from 'lucide-react';

export const ServicesOverview: React.FC = () => {
  const { setCurrentPage } = useApp();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#0E7A3B] dark:text-[#FFD100]" />;
      case 'Users':
        return <Users className="w-6 h-6 text-[#0E7A3B] dark:text-[#FFD100]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-[#A68900] dark:text-[#FFD100]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#0E7A3B] dark:text-[#FFD100]" />;
      case 'TrafficLight':
        return <ShieldAlert className="w-6 h-6 text-[#A68900] dark:text-[#FFD100]" />;
      case 'Handshake':
        return <Handshake className="w-6 h-6 text-[#0E7A3B] dark:text-[#FFD100]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#0E7A3B] dark:text-[#FFD100]" />;
    }
  };

  return (
    <section className="py-16 bg-[#F5F5F5] dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-[11px] font-bold text-[#0E7A3B] dark:text-[#FFD100] uppercase tracking-widest px-3 py-1 rounded-md bg-[#0E7A3B]/10 dark:bg-emerald-950/80 border border-[#0E7A3B]/20">
              Nossos Serviços Institucionais
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] dark:text-white tracking-tight">
              Apoio Integral e Defesa do Condutor
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              O SINACO coloca à disposição dos associados um leque robusto de serviços jurídicos, sociais, formativos e representativos.
            </p>
          </div>

          <button
            onClick={() => setCurrentPage('servicos')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0E7A3B] hover:bg-[#0A5A2B] text-white font-bold text-sm shadow-md transition-all shrink-0"
          >
            <span>Ver Todos os Serviços</span>
            <ArrowRight className="w-4 h-4 text-[#FFD100]" />
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((serv) => (
            <div
              key={serv.id}
              onClick={() => setCurrentPage('servicos')}
              className="p-6 rounded-xl bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 bg-[#0E7A3B]/10 dark:bg-emerald-950/60 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                  {getIcon(serv.icon)}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white group-hover:text-[#0E7A3B] dark:group-hover:text-[#FFD100] transition-colors">
                    {serv.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#0E7A3B] dark:text-[#FFD100] mt-0.5">
                    {serv.subtitle}
                  </p>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 leading-relaxed">
                  {serv.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-between text-[11px] font-bold text-[#0E7A3B] dark:text-[#FFD100] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                <span>Saber Mais</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}

          {/* Featured Portal Card from Theme HTML */}
          <div className="bg-[#1A1A1A] p-6 rounded-xl shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white col-span-1 md:col-span-2 lg:col-span-3 border border-white/10">
            <div>
              <div className="inline-block text-[10px] uppercase tracking-widest text-[#FFD100] font-bold mb-1">Área Reservada</div>
              <h3 className="font-bold text-xl text-[#FFD100]">Portal do Associado SINACO</h3>
              <p className="text-sm text-gray-300 mt-1">Aceda ao seu cartão digital, histórico de pagamentos, assistência 24h e emissão de declarações.</p>
            </div>
            <button
              onClick={() => setCurrentPage('portal-do-associado')}
              className="px-6 py-3 bg-[#FFD100] hover:bg-[#e6bc00] text-[#1A1A1A] rounded-md text-sm font-bold shadow-md shrink-0 transition-all"
            >
              Entrar no Portal →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
