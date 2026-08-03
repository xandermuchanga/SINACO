import React from 'react';
import { Target, Eye, Award, CheckCircle2, History, Shield } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const values = [
    { title: 'Transparência', desc: 'Prestação rigorosa de contas aos associados e gestão ética institucional.' },
    { title: 'União e Solidariedade', desc: 'Defesa coletiva da classe sem qualquer discriminação de categoria ou região.' },
    { title: 'Segurança Rodoviária', desc: 'Compromisso inquebrável com a preservação de vidas nas estradas de Moçambique.' },
    { title: 'Justiça Social', desc: 'Salários dignos, seguros de trabalho e proteção contra abusos no exercício da profissão.' },
  ];

  const objectives = [
    'Garantir assistência e orientação aos associados no exercício da profissão.',
    'Promover a valorização profissional e condições dignas de trabalho.',
    'Desenvolver ações e programas permanentes de educação e prevenção rodoviária.',
    'Fortalecer a representação sindical nas 11 províncias de Moçambique.',
  ];

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-[#0E7A3B] dark:text-[#FFD100] uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#0E7A3B]/10 dark:bg-emerald-950/80 border border-[#0E7A3B]/20">
            Sobre o SINACO
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white tracking-tight">
            Quem Somos & Nossa Missão Institucional
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-base leading-relaxed">
            Organização representativa dos profissionais de condução, dedicada à defesa dos direitos, valorização profissional e promoção da segurança rodoviária em Moçambique.
          </p>
        </div>

        {/* Prepared History Field */}
        <div className="p-8 sm:p-10 rounded-3xl bg-neutral-900 text-white shadow-xl border border-neutral-800 space-y-4">
          <div className="flex items-center gap-2 text-[#FFD100] font-bold text-sm uppercase tracking-wider">
            <History className="w-5 h-5 text-[#0E7A3B]" />
            <span>História do SINACO</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Histórico Institucional
          </h2>
          <div className="p-6 rounded-2xl bg-black/40 border border-white/10 text-neutral-300 text-sm leading-relaxed space-y-2">
            <p className="font-semibold text-[#FFD100]">Campo preparado para preenchimento oficial:</p>
            <p>Conteúdo histórico oficial será disponibilizado brevemente pelo SINACO.</p>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0E7A3B] flex items-center justify-center text-white">
              <Target className="w-6 h-6 text-[#FFD100]" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Missão</h3>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Defesa dos direitos, valorização profissional e promoção da segurança rodoviária em Moçambique, assegurando a dignidade da profissão de condutor.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-white">
              <Eye className="w-6 h-6 text-neutral-950" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white">Visão</h3>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Ser a referência nacional na representação sindical dos condutores, no reforço da cidadania rodoviária e na melhoria contínua do setor dos transportes em Moçambique.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
              Valores Fundamentais
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 space-y-2"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0E7A3B]/10 dark:bg-emerald-950 flex items-center justify-center text-[#0E7A3B] dark:text-[#FFD100] font-bold text-sm">
                  0{i + 1}
                </div>
                <h3 className="text-base font-bold text-neutral-900 dark:text-white">{v.title}</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Objectives */}
        <div className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 space-y-6">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Objetivos Institucionais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {objectives.map((obj, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0E7A3B] dark:text-[#FFD100] shrink-0 mt-0.5" />
                <p className="text-sm text-neutral-700 dark:text-neutral-300 font-medium">{obj}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Organogram Chart */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
              Estrutura Organizacional
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Esquema da hierarquia e representação institucional do SINACO.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col items-center gap-6 text-center">
            {/* Top Node */}
            <div className="p-4 rounded-xl bg-[#0E7A3B] text-white font-bold text-sm shadow-md max-w-xs w-full">
              Assembleia Geral de Associados
            </div>

            <div className="w-0.5 h-6 bg-neutral-300 dark:bg-neutral-700"></div>

            {/* Level 2 Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
              <div className="p-3.5 rounded-xl bg-[#FFD100] text-neutral-950 font-bold text-xs shadow-sm">
                Conselho Fiscal
              </div>
              <div className="p-3.5 rounded-xl bg-[#0E7A3B] text-white font-bold text-xs shadow-sm">
                Conselho Executivo (Direcção)
              </div>
              <div className="p-3.5 rounded-xl bg-[#FFD100] text-neutral-950 font-bold text-xs shadow-sm">
                Conselho Consultivo
              </div>
            </div>

            <div className="w-0.5 h-6 bg-neutral-300 dark:bg-neutral-700"></div>

            {/* Level 3 Nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-4xl">
              <div className="p-3 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-semibold text-xs border border-neutral-200 dark:border-neutral-700">
                Apoio Jurídico
              </div>
              <div className="p-3 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-semibold text-xs border border-neutral-200 dark:border-neutral-700">
                Educação Rodoviária
              </div>
              <div className="p-3 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-semibold text-xs border border-neutral-200 dark:border-neutral-700">
                11 Delegações Provinciais
              </div>
              <div className="p-3 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-semibold text-xs border border-neutral-200 dark:border-neutral-700">
                Formação Profissional
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

