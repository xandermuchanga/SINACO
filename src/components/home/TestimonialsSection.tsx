import React from 'react';
import { TESTIMONIALS } from '../../data/mockData';
import { Quote, Star, MapPin, MessageSquare } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 bg-neutral-900 text-white transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block text-xs font-bold text-amber-400 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20">
            Voz do Associado
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-serif tracking-tight">
            Experiência do Condutor Profissional
          </h2>
          <p className="text-neutral-300 text-sm">
            Depoimentos oficiais de membros sobre o trabalho e proteção institucional do SINACO.
          </p>
        </div>

        {TESTIMONIALS.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-neutral-800/80 border border-dashed border-neutral-700 space-y-3 max-w-lg mx-auto">
            <MessageSquare className="w-10 h-10 text-amber-400 mx-auto opacity-70" />
            <h3 className="text-base font-bold text-white">Conteúdo Oficial em Atualização</h3>
            <p className="text-xs text-neutral-400">
              Os testemunhos e histórias de experiência dos associados serão disponibilizados brevemente pelo SINACO.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-neutral-800/90 border border-neutral-700/80 shadow-lg flex flex-col justify-between space-y-4 relative"
              >
                <Quote className="w-8 h-8 text-emerald-500/30 absolute top-4 right-4" />

                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-sm text-neutral-200 italic leading-relaxed">
                    &quot;{t.quote}&quot;
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-700 flex items-center gap-3">
                  {t.avatar ? (
                    <img
                      src={t.avatar}
                      alt={t.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-neutral-700 flex items-center justify-center text-white font-bold text-sm">
                      S
                    </div>
                  )}
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-emerald-400 font-medium">{t.role}</p>
                    <div className="flex items-center gap-1 text-[11px] text-neutral-400 mt-0.5">
                      <MapPin className="w-3 h-3 text-red-400" />
                      <span>{t.province}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

