import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Type, Eye, Volume2, RotateCcw, ChevronDown, ChevronUp, Accessibility } from 'lucide-react';

export const AccessibilityBar: React.FC = () => {
  const {
    fontSize,
    setFontSize,
    highContrast,
    toggleHighContrast,
    dyslexicFont,
    toggleDyslexicFont,
    addNotification,
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);

  const handleReset = () => {
    setFontSize('normal');
    if (highContrast) toggleHighContrast();
    if (dyslexicFont) toggleDyslexicFont();
    addNotification('Definições de acessibilidade repostas para o padrão.', 'info');
  };

  return (
    <div className="bg-neutral-900 text-white text-xs border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-1.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
              <Accessibility className="w-3.5 h-3.5" />
              <span>Acessibilidade WCAG 2.2</span>
            </span>
            <span className="hidden md:inline text-neutral-400">| SINACO Moçambique</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Toggle Button for Mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-1 px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs transition-colors"
              aria-label="Abrir opções de acessibilidade"
            >
              <span>Ajustar Visualização</span>
              {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="py-3 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 bg-neutral-900/50">
            {/* Font Size controls */}
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-neutral-400 font-medium flex items-center gap-1">
                <Type className="w-3 h-3 text-emerald-400" /> Tamanho do Texto
              </span>
              <div className="flex items-center gap-1 bg-neutral-800 p-1 rounded-md">
                <button
                  onClick={() => setFontSize('normal')}
                  className={`flex-1 py-1 px-2 rounded text-center transition-colors ${
                    fontSize === 'normal' ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-neutral-700 text-neutral-300'
                  }`}
                >
                  Padrão (100%)
                </button>
                <button
                  onClick={() => setFontSize('large')}
                  className={`flex-1 py-1 px-2 rounded text-center transition-colors ${
                    fontSize === 'large' ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-neutral-700 text-neutral-300'
                  }`}
                >
                  Médio (115%)
                </button>
                <button
                  onClick={() => setFontSize('xlarge')}
                  className={`flex-1 py-1 px-2 rounded text-center transition-colors ${
                    fontSize === 'xlarge' ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-neutral-700 text-neutral-300'
                  }`}
                >
                  Grande (130%)
                </button>
              </div>
            </div>

            {/* High Contrast */}
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-neutral-400 font-medium flex items-center gap-1">
                <Eye className="w-3 h-3 text-emerald-400" /> Modo de Contraste
              </span>
              <button
                onClick={toggleHighContrast}
                className={`w-full py-1.5 px-3 rounded text-center font-medium transition-colors ${
                  highContrast
                    ? 'bg-amber-500 text-black font-bold'
                    : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                }`}
              >
                {highContrast ? 'Alto Contraste [Ativado]' : 'Ativar Alto Contraste'}
              </button>
            </div>

            {/* Dyslexic Font */}
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-neutral-400 font-medium flex items-center gap-1">
                <Accessibility className="w-3 h-3 text-emerald-400" /> Fonte Legível (Dislexia)
              </span>
              <button
                onClick={toggleDyslexicFont}
                className={`w-full py-1.5 px-3 rounded text-center font-medium transition-colors ${
                  dyslexicFont
                    ? 'bg-emerald-500 text-black font-bold'
                    : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                }`}
              >
                {dyslexicFont ? 'Fonte Adaptada [Ativada]' : 'Ativar Fonte Serifada'}
              </button>
            </div>

            {/* Reset */}
            <div className="flex flex-col justify-end">
              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded bg-red-900/60 hover:bg-red-800 text-red-200 font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Repor Definições</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
