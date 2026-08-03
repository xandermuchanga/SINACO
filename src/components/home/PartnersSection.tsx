import React from 'react';
import { Building2, ShieldCheck } from 'lucide-react';

export const PartnersSection: React.FC = () => {
  const sectors = [
    { title: 'Órgãos de Regulação', description: 'Autoridades Nacionais dos Transportes' },
    { title: 'Fiscalização Rodoviária', description: 'Segurança e Prevenção nas Estradas' },
    { title: 'Entidades Patronais', description: 'Associações de Transportadores' },
    { title: 'Formação & Capacitação', description: 'Escolas e Centros Técnico-Profissionais' },
  ];

  return (
    <section className="py-14 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono">
            Relações Institucionais
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white tracking-tight">
            Cooperação e Parcerias do Setor
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            A lista oficial de parceiros institucionais e convênios celebrados será disponibilizada brevemente pelo SINACO.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((s, i) => (
            <div
              key={i}
              className="p-5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700/80 text-center flex flex-col justify-center items-center gap-2"
            >
              <Building2 className="w-7 h-7 text-[#0E7A3B] dark:text-[#FFD100]" />
              <h4 className="text-sm font-bold text-neutral-900 dark:text-white">{s.title}</h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

