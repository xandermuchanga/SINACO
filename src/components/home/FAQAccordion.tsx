import React, { useState } from 'react';
import { FAQS } from '../../data/mockData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const categories = ['Todos', 'Filiação & Quotas', 'Apoio Jurídico', 'Benefícios & Seguros', 'Portal do Associado'];

  const filteredFaqs =
    activeCategory === 'Todos'
      ? FAQS
      : FAQS.filter((f) => f.category === activeCategory);

  return (
    <section className="py-16 bg-white dark:bg-neutral-900 transition-colors border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80">
            Esclarecimentos Rápidos
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
            Perguntas Frequentes (FAQ)
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm">
            Tire as suas dúvidas sobre o funcionamento do SINACO, quotas e direitos dos condutores.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-neutral-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <span className="flex items-center gap-2.5 text-sm">
                    <HelpCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-sm text-neutral-600 dark:text-neutral-300 border-t border-neutral-200/50 dark:border-neutral-700/50 leading-relaxed bg-white/50 dark:bg-neutral-900/50">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
