import React, { useState } from 'react';
import { SERVICES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { ServiceItem } from '../types';
import {
  ShieldCheck,
  Users,
  GraduationCap,
  HeartHandshake,
  ShieldAlert,
  Handshake,
  CheckCircle2,
  PhoneCall,
  Send,
  X,
  FileCheck2,
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { addNotification, setCurrentPage } = useApp();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantCategory, setApplicantCategory] = useState('Motorista de Pesados');
  const [requestDetails, setRequestDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />;
      case 'Users':
        return <Users className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />;
      case 'GraduationCap':
        return <GraduationCap className="w-7 h-7 text-amber-500" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />;
      case 'TrafficLight':
        return <ShieldAlert className="w-7 h-7 text-amber-500" />;
      case 'Handshake':
        return <Handshake className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <ShieldCheck className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addNotification('Solicitação enviada com sucesso ao Gabinete Jurídico SINACO!', 'success');
  };

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800">
            Portfólio Institucional
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
            Serviços & Benefícios para o Condutor
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-base">
            Conheça a totalidade dos serviços prestados pelo SINACO e saiba como aceder à assistência legal, seguros e acordos de capacitação.
          </p>
        </div>

        {/* Emergency Callout Card */}
        <div className="p-8 rounded-3xl bg-neutral-950 text-white shadow-2xl border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
              <PhoneCall className="w-4 h-4 animate-bounce" /> Linha de Emergência Jurídica 24 Horas
            </span>
            <h2 className="text-2xl font-bold font-serif text-white">
              Teve um acidente ou deteção indevida na estrada?
            </h2>
            <p className="text-xs text-neutral-300">
              Disponibilizamos piquetes jurídicos imediatos nas províncias de Maputo, Sofala, Nampula e Tete.
            </p>
          </div>
          <a
            href="tel:+258849000911"
            className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-sm shrink-0 shadow-lg transition-transform active:scale-95"
          >
            Ligar +258 84 900 0911
          </a>
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((serv) => (
            <div
              key={serv.id}
              className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 shadow-sm space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3.5 rounded-2xl bg-white dark:bg-neutral-900 shadow-sm border border-neutral-200 dark:border-neutral-700">
                    {getIcon(serv.icon)}
                  </div>
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                    SINACO-SERV
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white font-serif">
                    {serv.title}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {serv.subtitle}
                  </p>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {serv.description}
                </p>

                {/* Features Checklist */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    Principais Coberturas:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-200">
                    {serv.keyFeatures.map((kf, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{kf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  <strong>Público:</strong> {serv.targetAudience}
                </div>
                <button
                  onClick={() => setSelectedService(serv)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shrink-0"
                >
                  Solicitar Apoio / Agendamento
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Request Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="p-6 bg-neutral-950 text-white flex items-center justify-between">
              <div>
                <span className="text-xs text-amber-400 font-bold">Solicitação de Atendimento</span>
                <h3 className="text-lg font-bold font-serif">{selectedService.title}</h3>
              </div>
              <button
                onClick={() => {
                  setSelectedService(null);
                  setSubmitted(false);
                }}
                className="p-1 rounded-lg text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                    <FileCheck2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-neutral-900 dark:text-white">
                    Pedido Registado com Sucesso!
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-sm mx-auto">
                    O nosso Gabinete Jurídico e de Apoio ao Associado entrará em contacto direto através do telefone <strong>{applicantPhone}</strong> no prazo máximo de 2 horas.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      setSubmitted(false);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs"
                  >
                    Concluir
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                      Nome Completo do Condutor *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Ex: Manuel Domingos Sumbane"
                      className="w-full px-3 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white focus:outline-none focus:border-emerald-500 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                        Contacto Telefónico / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="+258 84..."
                        className="w-full px-3 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white focus:outline-none focus:border-emerald-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                        Categoria Profissional
                      </label>
                      <select
                        value={applicantCategory}
                        onChange={(e) => setApplicantCategory(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white focus:outline-none focus:border-emerald-500 text-sm"
                      >
                        <option value="Motorista de Pesados">Pesados de Carga</option>
                        <option value="Motorista de Chapa">Transporte Semi-colectivo</option>
                        <option value="Taxista">Táxi / Txopela</option>
                        <option value="Transporte Interprovincial">Autocarro Interprovincial</option>
                        <option value="Particular">Condutor Particular</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                      Descreva Sucintamente a Situação ou Pedido *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={requestDetails}
                      onChange={(e) => setRequestDetails(e.target.value)}
                      placeholder="Ex: Necessito de esclarecimento sobre autos de notícia aplicados na estrada N1..."
                      className="w-full px-3 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white focus:outline-none focus:border-emerald-500 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Submeter Pedido de Atendimento</span>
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
