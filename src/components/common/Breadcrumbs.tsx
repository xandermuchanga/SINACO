import React from 'react';
import { useApp } from '../../context/AppContext';
import { NavigationPage } from '../../types';
import { Home, ChevronRight } from 'lucide-react';

export const Breadcrumbs: React.FC = () => {
  const { currentPage, setCurrentPage } = useApp();

  if (currentPage === 'home' || currentPage === 'inicio') return null;

  const pageLabels: Record<NavigationPage, string> = {
    inicio: 'Início',
    home: 'Início',
    'quem-somos': 'Quem Somos',
    direcao: 'Direção & Delegações',
    servicos: 'Serviços & Benefícios',
    noticias: 'Notícias & Comunicados',
    eventos: 'Eventos & Capacitação',
    galeria: 'Galeria Fotográfica',
    legislacao: 'Legislação Rodoviária',
    contactos: 'Contactos & Sede',
    'tornar-se-associado': 'Tornar-se Associado',
    'portal-associado': 'Portal do Associado',
    'portal-do-associado': 'Portal do Associado',
  };

  return (
    <div className="bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 text-xs py-2.5 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Início</span>
        </button>

        <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />

        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
          {pageLabels[currentPage] || currentPage}
        </span>
      </div>
    </div>
  );
};
