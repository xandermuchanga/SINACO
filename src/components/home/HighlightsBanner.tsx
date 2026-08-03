import React from 'react';
import { useApp } from '../../context/AppContext';
import { AlertCircle, Bell, ArrowRight, ShieldCheck } from 'lucide-react';

export const HighlightsBanner: React.FC = () => {
  const { setCurrentPage, setSelectedArticle } = useApp();

  return (
    <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-neutral-900 text-white border-b border-emerald-800/50 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-neutral-950 font-black text-[10px] uppercase tracking-wider shrink-0 shadow-sm">
            <Bell className="w-3 h-3 text-neutral-950 animate-bounce" /> Destaque
          </span>
          <p className="font-medium text-emerald-100 truncate">
            <strong className="text-amber-300">Novo Acordo Salarial:</strong> Tabela de subsídios de risco de pesados aprovada com o Governo.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setCurrentPage('noticias')}
            className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-white transition-colors"
          >
            <span>Ler Comunicado Oficial</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
