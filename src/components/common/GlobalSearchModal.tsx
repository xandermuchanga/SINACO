import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  NEWS_ARTICLES,
  LEGISLATION,
  SERVICES,
  EVENTS,
  PROVINCIAL_DELEGATIONS,
  FAQS,
} from '../../data/mockData';
import { Search, X, FileText, Scale, Shield, Calendar, MapPin, HelpCircle, ChevronRight } from 'lucide-react';
import { NavigationPage } from '../../types';

export const GlobalSearchModal: React.FC = () => {
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    setCurrentPage,
    setSelectedArticle,
    setSelectedEvent,
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const query = searchTerm.toLowerCase().trim();

  // Results calculation
  const newsResults = query
    ? NEWS_ARTICLES.filter(
        (n) => n.title.toLowerCase().includes(query) || n.summary.toLowerCase().includes(query)
      )
    : [];

  const legResults = query
    ? LEGISLATION.filter(
        (l) => l.title.toLowerCase().includes(query) || l.summary.toLowerCase().includes(query)
      )
    : [];

  const serviceResults = query
    ? SERVICES.filter(
        (s) => s.title.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)
      )
    : [];

  const eventResults = query
    ? EVENTS.filter(
        (e) => e.title.toLowerCase().includes(query) || e.location.toLowerCase().includes(query)
      )
    : [];

  const delegationResults = query
    ? PROVINCIAL_DELEGATIONS.filter(
        (d) =>
          d.province.toLowerCase().includes(query) ||
          d.city.toLowerCase().includes(query) ||
          d.delegateName.toLowerCase().includes(query)
      )
    : [];

  const faqResults = query
    ? FAQS.filter(
        (f) => f.question.toLowerCase().includes(query) || f.answer.toLowerCase().includes(query)
      )
    : [];

  const hasResults =
    newsResults.length > 0 ||
    legResults.length > 0 ||
    serviceResults.length > 0 ||
    eventResults.length > 0 ||
    delegationResults.length > 0 ||
    faqResults.length > 0;

  const handleNavigate = (page: NavigationPage) => {
    setCurrentPage(page);
    setIsSearchModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Pesquisar notícias, legislação, serviços, delegações, faqs..."
            autoFocus
            className="w-full bg-transparent text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none text-base"
          />
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Area */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {!query && (
            <div className="text-center py-8 text-neutral-500 dark:text-neutral-400 space-y-2">
              <Search className="w-10 h-10 mx-auto text-neutral-300 dark:text-neutral-700" />
              <p className="text-sm font-medium">Digite algo para pesquisar na plataforma SINACO</p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {['Código da Estrada', 'Multas', 'Filiação', 'Acordos', 'Delegado Beira', 'Assistência 24h'].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchTerm(tag)}
                      className="px-2.5 py-1 text-xs rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-emerald-100 dark:hover:bg-emerald-950 text-neutral-700 dark:text-neutral-300 transition-colors"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {query && !hasResults && (
            <div className="text-center py-8 text-neutral-500 dark:text-neutral-400">
              <p>Nenhum resultado encontrado para &quot;{searchTerm}&quot;.</p>
              <p className="text-xs mt-1">Tente pesquisar termos como &quot;Legislação&quot;, &quot;Maputo&quot; ou &quot;Seguro&quot;.</p>
            </div>
          )}

          {/* News */}
          {newsResults.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider px-2 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-emerald-500" /> Notícias ({newsResults.length})
              </span>
              {newsResults.map((n) => (
                <div
                  key={n.id}
                  onClick={() => {
                    setSelectedArticle(n);
                    handleNavigate('noticias');
                  }}
                  className="p-2.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h5 className="text-sm font-semibold text-neutral-900 dark:text-white">{n.title}</h5>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">{n.summary}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
                </div>
              ))}
            </div>
          )}

          {/* Legislation */}
          {legResults.length > 0 && (
            <div className="space-y-1 pt-2">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider px-2 flex items-center gap-1">
                <Scale className="w-3.5 h-3.5 text-amber-500" /> Legislação ({legResults.length})
              </span>
              {legResults.map((l) => (
                <div
                  key={l.id}
                  onClick={() => handleNavigate('legislacao')}
                  className="p-2.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h5 className="text-sm font-semibold text-neutral-900 dark:text-white">{l.title}</h5>
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{l.documentNumber} ({l.year})</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
                </div>
              ))}
            </div>
          )}

          {/* Services */}
          {serviceResults.length > 0 && (
            <div className="space-y-1 pt-2">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider px-2 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> Serviços ({serviceResults.length})
              </span>
              {serviceResults.map((s) => (
                <div
                  key={s.id}
                  onClick={() => handleNavigate('servicos')}
                  className="p-2.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h5 className="text-sm font-semibold text-neutral-900 dark:text-white">{s.title}</h5>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{s.subtitle}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
                </div>
              ))}
            </div>
          )}

          {/* Delegations */}
          {delegationResults.length > 0 && (
            <div className="space-y-1 pt-2">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider px-2 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-500" /> Delegações Provinciais ({delegationResults.length})
              </span>
              {delegationResults.map((d) => (
                <div
                  key={d.id}
                  onClick={() => handleNavigate('direcao')}
                  className="p-2.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h5 className="text-sm font-semibold text-neutral-900 dark:text-white">{d.province} - {d.city}</h5>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{d.address} | Delegado: {d.delegateName}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
                </div>
              ))}
            </div>
          )}

          {/* FAQs */}
          {faqResults.length > 0 && (
            <div className="space-y-1 pt-2">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider px-2 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5 text-blue-500" /> Perguntas Frequentes ({faqResults.length})
              </span>
              {faqResults.map((f) => (
                <div
                  key={f.id}
                  onClick={() => handleNavigate('home')}
                  className="p-2.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                >
                  <h5 className="text-sm font-semibold text-neutral-900 dark:text-white">{f.question}</h5>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">{f.answer}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-neutral-100 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 flex justify-between items-center">
          <span>Pressione ESC para fechar</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">SINACO Moçambique</span>
        </div>
      </div>
    </div>
  );
};
