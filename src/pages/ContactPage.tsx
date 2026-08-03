import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { sendContactMessage } from '../lib/firebase';
import { MapPin, Phone, Mail, MessageCircle, Clock, Send, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { addNotification } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Informação Geral');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) return;
    setIsSubmitting(true);
    try {
      await sendContactMessage({
        name,
        email,
        phone,
        province: 'Maputo',
        subject: category,
        message,
      });
      setSubmitted(true);
      setIsSubmitting(false);
      addNotification('A sua mensagem foi enviada e gravada com sucesso no Firebase!', 'success');
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
      addNotification('Erro ao enviar mensagem. Tente novamente.', 'warning');
    }
  };

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800">
            Canais Oficiais
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
            Contactos & Localização da Sede
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-base">
            Estamos sempre disponíveis para apoiar o condutor. Contacte a Sede Nacional em Maputo ou as 11 delegações provinciais.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 space-y-3">
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 w-fit">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">Sede Nacional</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Av. 25 de Setembro, Nº 1450, 4º Andar, Baixa da Cidade de Maputo, Moçambique
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 space-y-3">
            <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-500 w-fit">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">Linha Telefónica</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Geral: +258 21 300 450<br />
              Emergência 24h: <strong>+258 84 900 0911</strong>
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 space-y-3">
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 w-fit">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">WhatsApp 24h</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              +258 84 900 0911<br />
              Apoio rápido ao associado em viagem
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 space-y-3">
            <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-500 w-fit">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">Correio Eletrónico</h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              contacto@sinaco.org.mz<br />
              juridico@sinaco.org.mz
            </p>
          </div>
        </div>

        {/* Map & Form Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 shadow-sm space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold font-serif text-neutral-900 dark:text-white">
                Enviar Mensagem Directa
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Preencha o formulário abaixo para entrar em contacto com a nossa equipa administrativa ou jurídica.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Mensagem Enviada!</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto">
                  Agradecemos o seu contacto. Um técnico da Secretaria responderá ao seu email ou telefone no menor tempo possível.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs"
                >
                  Enviar Outra Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome completo"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                      Contacto Telefónico *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+258 84..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                      Email de Contacto
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seuemail@exemplo.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                      Assunto Principal
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Informação Geral">Informação Geral & Filiação</option>
                      <option value="Apoio Jurídico">Pedido de Apoio Jurídico</option>
                      <option value="Denúncia">Denúncia de Abuso / Multa Arbitrária</option>
                      <option value="Parceria">Proposta de Parceria Corporativa</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                    Sua Mensagem *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escreva a sua mensagem em pormenor..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>Enviar Mensagem ao SINACO</span>
                </button>
              </form>
            )}
          </div>

          {/* Interactive Mozambique Map Visual Representation */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-neutral-950 text-white shadow-xl space-y-6 border border-neutral-800">
            <div className="space-y-1">
              <span className="text-xs font-bold text-amber-400 font-mono">MAPA INTERACTIVO</span>
              <h3 className="text-xl font-bold font-serif">Rede de Apoio ao Condutor em Moçambique</h3>
              <p className="text-xs text-neutral-400">
                Selecione uma região para verificar o ponto de atendimento do sindicato:
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-400">Hub Sul (Maputo & Matola)</span>
                <span className="text-[10px] bg-emerald-950 px-2 py-0.5 rounded text-emerald-300">Sede Principal</span>
              </div>
              <p className="text-xs text-neutral-300">Av. 25 de Setembro • Atendimento a motoristas da N1 e N4</p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-400">Hub Centro (Beira & Chimoio)</span>
                <span className="text-[10px] bg-amber-950 px-2 py-0.5 rounded text-amber-300">Corredor da Beira</span>
              </div>
              <p className="text-xs text-neutral-300">Rua Correia de Brito, Ponta Gea • Apoio a pesados de carga</p>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-400">Hub Norte (Nampula & Nacala)</span>
                <span className="text-[10px] bg-emerald-950 px-2 py-0.5 rounded text-emerald-300">Corredor de Nacala</span>
              </div>
              <p className="text-xs text-neutral-300">Av. Paulo Samuel Kankhomba • Apoio à navegação norte</p>
            </div>

            <div className="pt-2 text-[11px] text-neutral-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Horário de Atendimento Presencial: 07:30 - 16:30 (Segunda a Sexta)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
