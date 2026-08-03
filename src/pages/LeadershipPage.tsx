import React, { useState } from 'react';
import { BOARD_MEMBERS, PROVINCIAL_DELEGATIONS } from '../data/mockData';
import { Mail, Phone, MapPin, Clock, Search, Shield, User, Building2 } from 'lucide-react';

export const LeadershipPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'board' | 'delegations'>('board');
  const [provinceSearch, setProvinceSearch] = useState('');

  const filteredDelegations = PROVINCIAL_DELEGATIONS.filter(
    (d) =>
      d.province.toLowerCase().includes(provinceSearch.toLowerCase()) ||
      d.city.toLowerCase().includes(provinceSearch.toLowerCase())
  );

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-[#0E7A3B] dark:text-[#FFD100] uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#0E7A3B]/10 dark:bg-emerald-950/80 border border-[#0E7A3B]/20">
            Estrutura Organizacional
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white tracking-tight">
            Órgãos Sociais & Delegações Provinciais
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-base">
            Estrutura diretiva e rede de representação do SINACO em Moçambique.
          </p>

          {/* Toggle Tab */}
          <div className="inline-flex p-1.5 rounded-2xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 mt-4">
            <button
              onClick={() => setActiveTab('board')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'board'
                  ? 'bg-[#0E7A3B] text-white shadow-md'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Órgãos Sociais
            </button>
            <button
              onClick={() => setActiveTab('delegations')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'delegations'
                  ? 'bg-[#0E7A3B] text-white shadow-md'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              11 Delegações Provinciais
            </button>
          </div>
        </div>

        {/* Tab 1: Executive Board Members */}
        {activeTab === 'board' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-center text-xs text-amber-800 dark:text-amber-300 font-medium max-w-2xl mx-auto">
              A composição nominal dos Órgãos Sociais para o mandato corrente será atualizada oficialmente após validação institucional.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {BOARD_MEMBERS.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <div className="p-6 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#0E7A3B]/10 dark:bg-emerald-950 border border-[#0E7A3B]/20 flex items-center justify-center text-[#0E7A3B] dark:text-[#FFD100]">
                      <User className="w-8 h-8" />
                    </div>

                    <div className="space-y-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#0E7A3B]/10 dark:bg-emerald-950 text-[#0E7A3B] dark:text-[#FFD100] font-bold text-[10px] uppercase">
                        {m.category}
                      </span>
                      <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                        {m.role}
                      </h3>
                      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        {m.name}
                      </p>
                    </div>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed pt-2 border-t border-neutral-200 dark:border-neutral-700">
                      {m.bio}
                    </p>
                  </div>

                  <div className="p-4 bg-neutral-100 dark:bg-neutral-900/60 border-t border-neutral-200/60 dark:border-neutral-700/60 text-xs text-neutral-500 dark:text-neutral-400 space-y-1">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#0E7A3B]" />
                      <span>Email: A definir</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#FFD100]" />
                      <span>Telefone: A definir</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-red-500" />
                      <span>Maputo, Moçambique</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Provincial Delegations */}
        {activeTab === 'delegations' && (
          <div className="space-y-6">
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={provinceSearch}
                  onChange={(e) => setProvinceSearch(e.target.value)}
                  placeholder="Filtrar por Província ou Cidade (ex: Maputo, Sofala, Nampula)..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-[#0E7A3B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDelegations.map((del) => (
                <div
                  key={del.id}
                  className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 shadow-sm space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0E7A3B] dark:text-[#FFD100] px-2.5 py-0.5 rounded-full bg-[#0E7A3B]/10 dark:bg-emerald-950">
                        {del.province}
                      </span>
                      <span className="text-xs text-neutral-400 font-mono">{del.city}</span>
                    </div>

                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                      Delegação de {del.province}
                    </h3>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300 font-medium">
                      <User className="w-3.5 h-3.5 inline text-amber-500 mr-1" />
                      {del.delegateTitle}: <strong>{del.delegateName}</strong>
                    </p>

                    <div className="space-y-2 text-xs text-neutral-600 dark:text-neutral-300 pt-2 border-t border-neutral-200 dark:border-neutral-700">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{del.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[#0E7A3B] shrink-0" />
                        <span>{del.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#0E7A3B] shrink-0" />
                        <span>{del.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-500">
                        <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{del.hours}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 dark:border-neutral-700 text-[11px] text-neutral-500">
                    <strong>Área de Cobertura:</strong> {del.coverageArea}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

