import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { EventItem } from '../types';
import { eventsCol, addEvent } from '../lib/firebase';
import { onSnapshot, query, orderBy } from 'firebase/firestore';
import { Calendar, MapPin, Clock, Users, Ticket, Check, X, Shield, Download, CheckCircle2, PlusCircle, CalendarPlus } from 'lucide-react';

export const EventsPage: React.FC = () => {
  const { selectedEvent, setSelectedEvent, addNotification } = useApp();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'ongoing' | 'past'>('upcoming');

  // New Event Form Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('09:00 - 16:00');
  const [newLocation, setNewLocation] = useState('Maputo - Sede Nacional');
  const [newProvince, setNewProvince] = useState('Maputo Cidade');
  const [newCategory, setNewCategory] = useState('Assembleia Geral');
  const [newDescription, setNewDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Event Ticket state
  const [participantName, setParticipantName] = useState('');
  const [participantPhone, setParticipantPhone] = useState('');
  const [ticketIssued, setTicketIssued] = useState(false);
  const [ticketCode, setTicketCode] = useState('');

  useEffect(() => {
    const q = query(eventsCol, orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs: EventItem[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || '',
          date: data.date || '',
          time: data.time || '08:30 - 16:00',
          location: data.location || 'Moçambique',
          province: data.province || 'Maputo',
          description: data.description || '',
          category: data.category || 'Geral',
          status: data.isUpcoming ? 'upcoming' : 'past',
          image: data.image || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80',
          maxCapacity: data.maxCapacity || 250,
          registeredCount: data.registeredCount || 12,
          organizer: data.organizer || 'SINACO Direcção Nacional',
        };
      });
      setEvents(docs);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDate || !newDescription) return;
    setIsSaving(true);
    try {
      await addEvent({
        title: newTitle,
        date: `${newDate} • ${newTime}`,
        location: `${newLocation} (${newProvince})`,
        description: newDescription,
        category: newCategory,
      });

      addNotification('Novo evento agendado com sucesso no Firebase!', 'success');
      setIsSaving(false);
      setIsAddModalOpen(false);
      setNewTitle('');
      setNewDate('');
      setNewDescription('');
    } catch (err) {
      console.error(err);
      setIsSaving(false);
      addNotification('Erro ao criar evento.', 'warning');
    }
  };

  const filteredEvents = events.filter((e) => {
    if (statusFilter === 'all') return true;
    return e.status === statusFilter;
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!participantName.trim()) return;

    const code = `SINACO-EV-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketCode(code);
    setTicketIssued(true);
    addNotification('Inscrição confirmada! Bilhete de acesso emitido com sucesso.', 'success');
  };

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800">
            Agenda & Formação
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
            Eventos, Congressos & Seminários
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-base">
            Participe nos encontros sindicais, assembleias gerais e programas de capacitação técnica em todo o país.
          </p>

          {/* Status Filter & Create Action */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4">
            <div className="inline-flex p-1.5 rounded-2xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <button
                onClick={() => setStatusFilter('upcoming')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  statusFilter === 'upcoming'
                    ? 'bg-[#0E7A3B] text-white shadow'
                    : 'text-neutral-600 dark:text-neutral-300'
                }`}
              >
                Próximos Eventos
              </button>
              <button
                onClick={() => setStatusFilter('past')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  statusFilter === 'past'
                    ? 'bg-[#0E7A3B] text-white shadow'
                    : 'text-neutral-600 dark:text-neutral-300'
                }`}
              >
                Eventos Realizados
              </button>
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  statusFilter === 'all'
                    ? 'bg-[#0E7A3B] text-white shadow'
                    : 'text-neutral-600 dark:text-neutral-300'
                }`}
              >
                Ver Todos
              </button>
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2.5 rounded-2xl bg-[#0E7A3B] hover:bg-[#0A5A2B] text-white font-bold text-xs flex items-center gap-2 shadow"
            >
              <CalendarPlus className="w-4 h-4 text-[#FFD100]" />
              <span>Agendar Novo Evento</span>
            </button>
          </div>
        </div>

        {/* Loading / Empty / Grid */}
        {loading ? (
          <div className="text-center py-16 text-gray-500 font-medium text-sm">A carregar eventos do banco de dados Firebase...</div>
        ) : filteredEvents.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-gray-50 dark:bg-neutral-800 border border-dashed border-gray-300 dark:border-neutral-700 space-y-4 max-w-lg mx-auto">
            <Calendar className="w-12 h-12 text-[#0E7A3B] mx-auto opacity-70" />
            <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">Nenhum Evento Agendado</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              O banco de dados Firestore está pronto. Clique no botão abaixo para agendar a primeira assembleia ou seminário.
            </p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2.5 rounded-lg bg-[#0E7A3B] text-white font-bold text-xs inline-flex items-center gap-2"
            >
              <CalendarPlus className="w-4 h-4 text-[#FFD100]" />
              <span>Agendar Primeiro Evento</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="rounded-3xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-950/90 text-amber-300 font-bold text-[10px] shadow border border-emerald-700">
                      {ev.category}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-400 text-neutral-950 font-black text-[10px]">
                      {ev.province}
                    </span>
                  </div>

                  <div className="px-6 space-y-3">
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white font-serif line-clamp-2">
                      {ev.title}
                    </h3>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed line-clamp-2">
                      {ev.description}
                    </p>

                    <div className="space-y-2 text-xs text-neutral-600 dark:text-neutral-300 pt-2 border-t border-neutral-200/60 dark:border-neutral-700/60">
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
                </div>

                <div className="p-6 pt-4 mt-4 border-t border-neutral-200/60 dark:border-neutral-700/60 flex items-center justify-between">
                  <span className="text-xs text-neutral-500 font-mono">
                    Lotação: {ev.registeredCount}/{ev.maxCapacity}
                  </span>

                  <button
                    onClick={() => {
                      setSelectedEvent(ev);
                      setTicketIssued(false);
                    }}
                    disabled={ev.status === 'past'}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                      ev.status === 'past'
                        ? 'bg-neutral-200 text-neutral-500 dark:bg-neutral-700 cursor-not-allowed'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow'
                    }`}
                  >
                    <Ticket className="w-4 h-4 text-amber-300" />
                    <span>{ev.status === 'past' ? 'Encerrado' : 'Inscrever-se'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal: Add New Event */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 my-8">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-neutral-800 pb-3">
              <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white flex items-center gap-2">
                <CalendarPlus className="w-5 h-5 text-[#0E7A3B]" />
                <span>Agendar Evento no Banco de Dados</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-black dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Título do Evento *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: III Congresso Nacional dos Condutores de Pesados"
                  className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-sm text-[#1A1A1A] dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Data *</label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Horário *</label>
                  <input
                    type="text"
                    required
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="Ex: 08:30 - 15:00"
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Local do Evento *</label>
                  <input
                    type="text"
                    required
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Ex: Centro de Conferências da Beira"
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Província *</label>
                  <select
                    value={newProvince}
                    onChange={(e) => setNewProvince(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  >
                    <option value="Maputo Cidade">Maputo Cidade</option>
                    <option value="Maputo Província">Maputo Província</option>
                    <option value="Gaza">Gaza</option>
                    <option value="Inhambane">Inhambane</option>
                    <option value="Sofala">Sofala</option>
                    <option value="Manica">Manica</option>
                    <option value="Tete">Tete</option>
                    <option value="Zambézia">Zambézia</option>
                    <option value="Nampula">Nampula</option>
                    <option value="Cabo Delgado">Cabo Delgado</option>
                    <option value="Niassa">Niassa</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Tipo de Evento *</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                >
                  <option value="Assembleia Geral">Assembleia Geral</option>
                  <option value="Capacitação Técnica">Capacitação Técnica / Workshop</option>
                  <option value="Conferência Sindical">Conferência Sindical</option>
                  <option value="Segurança Rodoviária">Campanha de Segurança Rodoviária</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Descrição / Agenda *</label>
                <textarea
                  required
                  rows={4}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Detalhes dos tópicos a discutir, convidados e programa..."
                  className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-neutral-800 text-gray-800 dark:text-gray-200 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-lg bg-[#0E7A3B] hover:bg-[#0A5A2B] text-white font-bold"
                >
                  {isSaving ? 'A Agendar...' : 'Gravar no Firebase'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Event Ticket Generator Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="p-4 bg-neutral-950 text-white flex items-center justify-between border-b border-neutral-800">
              <span className="text-xs font-bold text-amber-400">Credenciamento de Evento</span>
              <button
                onClick={() => {
                  setSelectedEvent(null);
                  setTicketIssued(false);
                }}
                className="p-1 rounded-lg text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {ticketIssued ? (
                <div className="space-y-6 text-center">
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-900 to-neutral-950 text-white border border-emerald-700 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                      <span className="font-bold text-xs text-amber-300 font-serif">BILHETE OFICIAL SINACO</span>
                      <span className="text-[10px] font-mono text-emerald-300">VALIDATED</span>
                    </div>

                    <div className="space-y-1 text-left">
                      <h4 className="text-sm font-bold text-white leading-tight">{selectedEvent.title}</h4>
                      <p className="text-xs text-neutral-300">{selectedEvent.date} • {selectedEvent.location}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-white/10 text-left space-y-1">
                      <span className="text-[10px] text-neutral-400 block">Participante Registado:</span>
                      <p className="font-bold text-white text-xs">{participantName}</p>
                      <p className="text-[11px] text-amber-300 font-mono">{participantPhone}</p>
                    </div>

                    <div className="pt-2 border-t border-emerald-800/80 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-amber-300 font-bold">{ticketCode}</span>
                      <span className="text-[10px] text-emerald-400 font-bold">Apresentar na Entrada</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedEvent(null);
                      setTicketIssued(false);
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                  >
                    Concluir & Guardar Bilhete
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
                  <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 space-y-1">
                    <h4 className="font-bold text-neutral-900 dark:text-white text-sm">{selectedEvent.title}</h4>
                    <p className="text-neutral-500">{selectedEvent.date} • {selectedEvent.location}</p>
                  </div>

                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={participantName}
                      onChange={(e) => setParticipantName(e.target.value)}
                      placeholder="Ex: Alberto Macuácua"
                      className="w-full px-3 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                      Contacto Telefónico (SMS/WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={participantPhone}
                      onChange={(e) => setParticipantPhone(e.target.value)}
                      placeholder="+258 84..."
                      className="w-full px-3 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Ticket className="w-4 h-4 text-amber-300" />
                    <span>Gerar Credencial / Confirmar Vaga</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
