import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NavigationPage } from '../../types';
import {
  Shield,
  Phone,
  Mail,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  UserPlus,
  UserCheck,
  Globe,
  FileText,
  ChevronRight,
  Share2,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    isDarkMode,
    toggleDarkMode,
    setIsSearchModalOpen,
    setIsSEOModalOpen,
    isLoggedIn,
    activeMember,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavigationPage; label: string; highlight?: boolean }[] = [
    { id: 'inicio', label: 'Início' },
    { id: 'quem-somos', label: 'Quem Somos' },
    { id: 'direcao', label: 'Direção' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'noticias', label: 'Notícias' },
    { id: 'eventos', label: 'Eventos' },
    { id: 'galeria', label: 'Galeria' },
    { id: 'legislacao', label: 'Legislação' },
    { id: 'contactos', label: 'Contactos' },
  ];

  const handleNavClick = (page: NavigationPage) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      {/* Top Institutional Contact & Quick Utility Bar */}
      <div className="bg-[#0E7A3B] text-white text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-[#0A5A2B]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Mozambican flag stripe accent & contacts */}
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFD100] ring-2 ring-amber-300 animate-pulse"></span>
              <span className="font-bold text-[#FFD100]">Sindicato Nacional de Condutores de Moçambique</span>
            </div>
            <div className="hidden lg:flex items-center gap-4 text-emerald-100">
              <a href="tel:+258849000911" className="flex items-center gap-1 hover:text-[#FFD100] transition-colors">
                <Phone className="w-3 h-3 text-[#FFD100]" />
                <span>Linha SOS 24h: <strong>+258 84 900 0911</strong></span>
              </a>
              <a href="mailto:contacto@sinaco.org.mz" className="flex items-center gap-1 hover:text-[#FFD100] transition-colors">
                <Mail className="w-3 h-3 text-emerald-200" />
                <span>contacto@sinaco.org.mz</span>
              </a>
            </div>
          </div>

          {/* Quick Utility Tools (Search, SEO, Dark mode) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSearchModalOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0A5A2B] hover:bg-[#084822] text-white transition-colors"
              title="Pesquisa Global (Cmd+K)"
              aria-label="Abrir caixa de pesquisa"
            >
              <Search className="w-3.5 h-3.5 text-[#FFD100]" />
              <span className="hidden sm:inline text-[11px]">Pesquisar...</span>
              <kbd className="hidden sm:inline-block px-1 bg-black/30 rounded text-[9px] text-[#FFD100]">⌘K</kbd>
            </button>

            <button
              onClick={() => setIsSEOModalOpen(true)}
              className="flex items-center gap-1 px-2 py-1 rounded bg-[#0A5A2B]/60 hover:bg-[#0A5A2B] text-emerald-100 text-[11px] transition-colors"
              title="Informação Institucional & SEO"
              aria-label="Ficha de Dados da Organização"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Ficha SEO</span>
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-1 rounded bg-[#0A5A2B] hover:bg-[#084822] text-[#FFD100] transition-colors"
              title={isDarkMode ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
              aria-label="Alternar tema visual"
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Official Emblem & Title */}
          <div
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            {/* Custom SINACO Emblem Shield Box */}
            <div className="w-10 h-10 bg-[#0E7A3B] rounded-sm flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <div className="w-6 h-6 border-2 border-[#FFD100] rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-[#FFD100] rounded-full"></div>
              </div>
            </div>

            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-tight text-[#1A1A1A] dark:text-white leading-none">
                SINACO
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-[#0E7A3B] dark:text-[#FFD100] font-semibold mt-1">
                Moçambique
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-medium transition-all py-1 ${
                    isActive
                      ? 'text-[#0E7A3B] dark:text-[#FFD100] border-b-2 border-[#0E7A3B] dark:border-[#FFD100] font-bold'
                      : 'text-gray-600 dark:text-gray-300 hover:text-[#0E7A3B] dark:hover:text-[#FFD100]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('portal-do-associado')}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-md text-[#1A1A1A] dark:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 font-bold text-sm transition-all"
            >
              <UserCheck className="w-4 h-4 text-[#0E7A3B] dark:text-[#FFD100]" />
              <span>{isLoggedIn ? 'Meu Portal' : 'Portal Associado'}</span>
            </button>

            <button
              onClick={() => handleNavClick('tornar-se-associado')}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-[#0E7A3B] hover:bg-opacity-90 text-white text-sm font-bold rounded-md shadow-lg shadow-green-900/10 transition-all active:scale-95"
            >
              <UserPlus className="w-4 h-4 text-[#FFD100]" />
              <span>Tornar-se Associado</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Abrir menu de navegação"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-neutral-100 dark:border-neutral-800">
            <button
              onClick={() => handleNavClick('tornar-se-associado')}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-emerald-600 text-white font-medium text-sm"
            >
              <UserPlus className="w-4 h-4 text-amber-300" />
              <span>Filiação Online</span>
            </button>
            <button
              onClick={() => handleNavClick('portal-associado')}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-amber-400 text-neutral-950 font-semibold text-sm"
            >
              <UserCheck className="w-4 h-4" />
              <span>Portal Associado</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 py-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-neutral-400" />
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
            <span>SINACO - Apoio 24h: 84 900 0911</span>
            <button
              onClick={() => setIsSEOModalOpen(true)}
              className="text-emerald-600 dark:text-emerald-400 font-semibold underline"
            >
              Dados Institucionais
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
