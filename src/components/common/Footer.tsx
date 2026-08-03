import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NavigationPage } from '../../types';
import {
  Shield,
  Phone,
  Mail,
  MapPin,
  Send,
  ExternalLink,
  Lock,
  CheckCircle2,
  FileCheck2,
  ChevronRight,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentPage, addNotification, setIsSEOModalOpen } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    addNotification('Obrigado! Subscreveu o Boletim Informativo do SINACO.', 'success');
  };

  const handleNav = (page: NavigationPage) => {
    setCurrentPage(page);
  };

  return (
    <>
      {/* Sticky Bottom Notification Pill */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#FFD100] text-[#1A1A1A] px-6 py-2.5 rounded-full shadow-2xl flex items-center gap-3 border border-[#E6BC00] z-30 select-none">
        <span className="w-2.5 h-2.5 bg-[#0E7A3B] rounded-full shrink-0 animate-pulse"></span>
        <span className="text-[11px] font-bold uppercase tracking-wide">SINACO • Sindicato Nacional de Condutores de Moçambique</span>
      </div>

      <footer className="bg-[#1A1A1A] text-gray-300 border-t border-neutral-800 transition-colors">
        {/* Mozambican Flag Stripe Accent */}
        <div className="h-1.5 w-full grid grid-cols-4">
          <div className="bg-[#0E7A3B]"></div>
          <div className="bg-[#1A1A1A]"></div>
          <div className="bg-[#FFD100]"></div>
          <div className="bg-red-600"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Col 1: Institutional Identity */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0E7A3B] rounded-sm flex items-center justify-center shrink-0 shadow-sm">
                  <div className="w-6 h-6 border-2 border-[#FFD100] rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-[#FFD100] rounded-full"></div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight leading-none">SINACO</h3>
                  <p className="text-[10px] uppercase tracking-widest text-[#FFD100] font-semibold mt-1">Moçambique</p>
                </div>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed max-w-md">
                Organização representativa dos profissionais de condução, dedicada à defesa dos direitos, valorização profissional e promoção da segurança rodoviária em Moçambique.
              </p>

              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#FFD100] text-xs font-bold">
                  <Phone className="w-4 h-4" />
                  <span>Linha de Contacto Oficial</span>
                </div>
                <p className="text-base font-mono font-bold text-white tracking-wider">Telefone: A definir</p>
                <p className="text-[11px] text-gray-400">Canal oficial de atendimento a associados e comunidade rodoviária.</p>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#FFD100] uppercase tracking-widest border-b border-white/10 pb-2">
                Navegação
              </h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Página Inicial', page: 'inicio' as NavigationPage },
                  { label: 'Quem Somos', page: 'quem-somos' as NavigationPage },
                  { label: 'Órgãos Sociais & Direção', page: 'direcao' as NavigationPage },
                  { label: 'Serviços & Benefícios', page: 'servicos' as NavigationPage },
                  { label: 'Legislação & Código', page: 'legislacao' as NavigationPage },
                  { label: 'Galeria Fotográfica', page: 'galeria' as NavigationPage },
                  { label: 'Contactos & Sede', page: 'contactos' as NavigationPage },
                ].map((item) => (
                  <li key={item.page}>
                    <button
                      onClick={() => handleNav(item.page)}
                      className="flex items-center gap-1.5 text-gray-400 hover:text-[#FFD100] transition-colors text-left"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#0E7A3B]" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Associados & Serviços */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#FFD100] uppercase tracking-widest border-b border-white/10 pb-2">
                Área do Condutor
              </h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Filiação Online', page: 'tornar-se-associado' as NavigationPage },
                  { label: 'Portal do Associado', page: 'portal-do-associado' as NavigationPage },
                  { label: 'Notícias & Comunicados', page: 'noticias' as NavigationPage },
                  { label: 'Eventos & Capacitação', page: 'eventos' as NavigationPage },
                ].map((item) => (
                  <li key={item.page}>
                    <button
                      onClick={() => handleNav(item.page)}
                      className="flex items-center gap-1.5 text-gray-400 hover:text-[#FFD100] transition-colors text-left"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#0E7A3B]" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  onClick={() => setIsSEOModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#FFD100] hover:underline font-bold"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>Ficha Técnica Institucional</span>
                </button>
              </div>
            </div>

            {/* Col 4: Newsletter & Support */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#FFD100] uppercase tracking-widest border-b border-white/10 pb-2">
                Boletim Informativo
              </h4>
              <p className="text-xs text-gray-400">
                Receba alertas de legislação rodoviária e comunicados oficiais no seu email.
              </p>

              {subscribed ? (
                <div className="p-3 rounded-lg bg-[#0E7A3B]/40 border border-[#0E7A3B] text-emerald-200 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0" />
                  <span>Subscrição registada com sucesso!</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Seu endereço de email"
                    required
                    className="w-full px-3 py-2 rounded bg-black/50 border border-white/15 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#0E7A3B]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 px-3 rounded bg-[#0E7A3B] hover:bg-[#0A5A2B] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5 text-[#FFD100]" />
                    <span>Subscrever</span>
                  </button>
                </form>
              )}

              <div className="pt-2 text-xs text-gray-400 space-y-1">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FFD100]" />
                  <span>Sede: A definir</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#FFD100]" />
                  <span>Email: A definir</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer Bar */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-gray-400 uppercase tracking-widest">
            <div>© 2026 SINACO - Sindicato Nacional de Condutores de Moçambique</div>
            <div className="flex gap-6">
              <button onClick={() => setIsSEOModalOpen(true)} className="hover:text-white transition-colors">Privacidade</button>
              <button onClick={() => setIsSEOModalOpen(true)} className="hover:text-white transition-colors">Termos de Uso</button>
              <button onClick={() => setIsSEOModalOpen(true)} className="hover:text-white transition-colors">Acessibilidade</button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
