import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { eventsService } from '../../services/eventsService';
import { EventItem } from '../../types';
import { Calendar, MapPin, Clock, ArrowRight, Ticket } from 'lucide-react';

export const UpcomingEventsSection: React.FC = () => {
  const { setCurrentPage, setSelectedEvent } = useApp();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    eventsService.getEvents().then((data) => {
      setEvents(data);
      setLoading(false);
    });
  }, []);

  const upcoming = events.filter((e) => e.status !== 'past').slice(0, 3);

  return (
    <section className="py-16 bg-neutral-50 dark:bg-neutral-950 transition-colors border-t border-neutral-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80">
              Agenda Sindical
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
              Próximos Eventos & Formações
            </h2>
          </div>

          <button
            onClick={() => setCurrentPage('eventos')}
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <span>Ver Calendário Completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500 font-medium text-sm">A carregar agenda de eventos...</div>
        ) : upcoming.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-neutral-900 border border-dashed border-gray-300 dark:border-neutral-800 space-y-3 max-w-md mx-auto">
            <Calendar className="w-10 h-10 text-emerald-600 mx-auto opacity-70" />
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">Agenda de Eventos em Atualização</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Novas assembleias e formações técnicas serão divulgadas oportunamente pelo SINACO.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcoming.map((ev) => (
              <div
                key={ev.id}
                className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                      {ev.category}
                    </span>
                    <span className="text-amber-600 dark:text-amber-400 font-mono">
                      {ev.registeredCount}/{ev.maxCapacity} inscritos
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white line-clamp-2">
                    {ev.title}
                  </h3>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">
                    {ev.description}
                  </p>

                  <div className="space-y-2 text-xs text-neutral-500 dark:text-neutral-400 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{ev.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{ev.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                      <span className="truncate">{ev.location}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedEvent(ev);
                    setCurrentPage('eventos');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Ticket className="w-4 h-4 text-amber-300" />
                  <span>Garantir Vaga / Detalhes</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

