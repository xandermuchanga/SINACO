import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { newsService } from '../../services/newsService';
import { NewsArticle } from '../../types';
import { Calendar, Clock, ArrowRight, Phone, Newspaper } from 'lucide-react';

export const LatestNewsSection: React.FC = () => {
  const { setCurrentPage, setSelectedArticle } = useApp();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsService.getArticles().then((data) => {
      setArticles(data);
      setLoading(false);
    });
  }, []);

  const featured = articles[0];
  const recents = articles.slice(1, 4);

  return (
    <section className="py-16 bg-white dark:bg-[#1A1A1A] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block text-[11px] font-bold text-[#0E7A3B] dark:text-[#FFD100] uppercase tracking-widest px-3 py-1 rounded-md bg-[#0E7A3B]/10 dark:bg-emerald-950/80 border border-[#0E7A3B]/20">
              Notícias & Comunicados
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] dark:text-white tracking-tight">
              Atualidade do Setor Rodoviário
            </h2>
          </div>

          <button
            onClick={() => setCurrentPage('noticias')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0E7A3B] dark:text-[#FFD100] hover:underline"
          >
            <span>Ver Portal de Notícias</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500 font-medium text-sm">A carregar notícias...</div>
        ) : articles.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-gray-50 dark:bg-neutral-900 border border-dashed border-gray-300 dark:border-neutral-800 space-y-4 max-w-lg mx-auto">
            <Newspaper className="w-12 h-12 text-[#0E7A3B] mx-auto opacity-70" />
            <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">Nenhuma notícia publicada.</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              O portal de notícias do SINACO está pronto para receber comunicados oficiais e atualizações do setor rodoviário.
            </p>
            <button
              onClick={() => setCurrentPage('noticias')}
              className="px-5 py-2.5 rounded-lg bg-[#0E7A3B] text-white font-bold text-xs inline-flex items-center gap-2 shadow"
            >
              <span>Ir para o Gestor de Notícias</span>
              <ArrowRight className="w-4 h-4 text-[#FFD100]" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Featured News Card */}
            {featured && (
              <div
                onClick={() => {
                  setSelectedArticle(featured);
                  setCurrentPage('noticias');
                }}
                className="lg:col-span-7 rounded-xl bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group flex flex-col justify-between"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-gray-100 dark:bg-neutral-800">
                  {featured.image ? (
                    <img
                      src={featured.image}
                      alt={featured.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <Newspaper className="w-16 h-16 opacity-30" />
                    </div>
                  )}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded bg-[#0E7A3B] text-white font-bold text-xs shadow">
                    {featured.category}
                  </span>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-xs text-gray-400 uppercase tracking-wider font-semibold">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#0E7A3B]" />
                        {featured.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#A68900]" />
                        {featured.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] dark:text-white group-hover:text-[#0E7A3B] dark:group-hover:text-[#FFD100] transition-colors leading-tight">
                      {featured.title}
                    </h3>

                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 leading-relaxed">
                      {featured.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Por {featured.author}</span>
                    <span className="font-bold text-[#0E7A3B] dark:text-[#FFD100] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Ler Artigo Completo <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Secondary News List */}
            <div className="lg:col-span-5 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-xl overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-100 dark:border-neutral-800 flex justify-between items-center bg-gray-50 dark:bg-neutral-800/50">
                <h4 className="font-bold text-sm uppercase tracking-tight text-[#1A1A1A] dark:text-white">Notícias Recentes</h4>
                <span onClick={() => setCurrentPage('noticias')} className="text-[10px] text-[#0E7A3B] dark:text-[#FFD100] font-bold cursor-pointer hover:underline uppercase">Ver Todas</span>
              </div>
              <div className="p-4 space-y-4 flex-grow">
                {recents.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => {
                      setSelectedArticle(art);
                      setCurrentPage('noticias');
                    }}
                    className="p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer group flex items-start gap-4 border-b border-gray-100 dark:border-neutral-800/50 last:border-b-0"
                  >
                    {art.image ? (
                      <img
                        src={art.image}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-md object-cover shrink-0 group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-md bg-gray-100 dark:bg-neutral-800 flex items-center justify-center shrink-0 text-gray-400">
                        <Newspaper className="w-8 h-8 opacity-30" />
                      </div>
                    )}

                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                        {art.date} • {art.category}
                      </div>
                      <h5 className="text-sm font-bold text-[#1A1A1A] dark:text-white group-hover:text-[#0E7A3B] dark:group-hover:text-[#FFD100] line-clamp-2 leading-tight">
                        {art.title}
                      </h5>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-[#0E7A3B]/5 dark:bg-emerald-950/40 border-t border-gray-100 dark:border-neutral-800 mt-auto">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#0E7A3B] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
                    <Phone className="w-4 h-4 text-[#FFD100]" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-[#1A1A1A] dark:text-white uppercase tracking-wider">Atendimento SINACO</div>
                    <div className="text-xs text-[#0E7A3B] dark:text-[#FFD100] font-bold tracking-tight">Contacto oficial: A definir</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

