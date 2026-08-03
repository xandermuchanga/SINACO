import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert, Award, HeartHandshake, BookOpen, QrCode, Sparkles, UserPlus } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const { setCurrentPage } = useApp();

  const benefits = [
    {
      icon: <ShieldAlert className="w-6 h-6 text-emerald-500" />,
      title: 'Proteção Jurídica Imediata',
      desc: 'Linha de emergência 24h para assistência em caso de acidentes, multas indevidas ou conflitos com entidades fiscalizadoras.',
    },
    {
      icon: <Award className="w-6 h-6 text-amber-400" />,
      title: 'Defesa da Tabela Salarial',
      desc: 'Participação direta na fixação de salários mínimos do setor, subsídios de risco e diárias de transporte interprovincial.',
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-emerald-500" />,
      title: 'Seguros e Fundo Social',
      desc: 'Cobertura de acidentes de trabalho, seguro de vida em grupo e fundo social de apoio às famílias em caso de invalidez ou luto.',
    },
    {
      icon: <BookOpen className="w-6 h-6 text-amber-400" />,
      title: 'Capacitação Credenciada',
      desc: 'Acesso a cursos de condução defensiva, gestão de frotas e primeiros socorros com certificação reconhecida pelo INATRO.',
    },
    {
      icon: <QrCode className="w-6 h-6 text-emerald-500" />,
      title: 'Cartão Digital de Associado',
      desc: 'Credencial eletrónica com código QR dinâmico válida em todo o território nacional para rápida verificação de filiação.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      title: 'Parcerias Comerciais',
      desc: 'Descontos exclusivos em oficinas credenciadas, peças de substituição, pneus, seguros automóveis e unidades de saúde.',
    },
  ];

  return (
    <section className="py-16 bg-neutral-900 text-white transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-amber-300 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30">
            Porquê Filiar-se ao SINACO?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-serif tracking-tight">
            Vantagens Exclusivas para o Condutor Associado
          </h2>
          <p className="text-neutral-300 text-base">
            Estar sindicalizado é garantir a sua segurança jurídica, proteger o seu sustento familiar e ter uma voz forte no setor dos transportes em Moçambique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-neutral-800/80 border border-neutral-700/80 hover:border-emerald-500/80 transition-all duration-300 space-y-3 group"
            >
              <div className="p-3 rounded-xl bg-neutral-900 w-fit group-hover:scale-110 transition-transform border border-neutral-700">
                {b.icon}
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                {b.title}
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => setCurrentPage('tornar-se-associado')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-base shadow-xl transition-all active:scale-95"
          >
            <UserPlus className="w-5 h-5" />
            <span>Fazer a Minha Filiação Agora (250 MT/Mês)</span>
          </button>
        </div>
      </div>
    </section>
  );
};
