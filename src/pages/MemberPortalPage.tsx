import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { QrCode, Shield, CreditCard, LogOut, CheckCircle2, Clock, FileText, AlertTriangle, Plus, Lock, UserCheck } from 'lucide-react';

export const MemberPortalPage: React.FC = () => {
  const { currentMember, isAuthenticated, login, logout, addNotification } = useApp();

  // Login form state
  const [loginMemberNum, setLoginMemberNum] = useState('SINACO-MZ-89412');
  const [loginPassword, setLoginPassword] = useState('123456');

  // Support Request modal state
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [supportSubject, setSupportSubject] = useState('');
  const [supportDescription, setSupportDescription] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      id: 'SINACO-MZ-89412',
      memberNumber: 'SINACO-MZ-89412',
      name: 'Manuel Domingos Sumbane',
      email: 'manuel.sumbane@gmail.com',
      phone: '+258 84 312 9081',
      licenseNumber: '908124-MC',
      licenseCategory: 'Categoria C - Pesados de Carga',
      province: 'Sofala (Beira)',
      joinDate: '14 de Março de 2021',
      status: 'active',
      quotaStatus: 'up_to_date',
      digitalCardQr: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=SINACO-MZ-89412',
      employer: 'Transportes Trans-Zambézia',
    });
    addNotification('Sessão iniciada no Portal do Associado!', 'success');
  };

  const handlePayQuota = () => {
    addNotification('A processar quota mensal de 150 MT via M-Pesa...', 'info');
    setTimeout(() => {
      addNotification('Quota mensal de 150 MT paga com sucesso! Validade atualizada.', 'success');
    }, 1500);
  };

  const handleNewSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSupportModal(false);
    setSupportSubject('');
    setSupportDescription('');
    addNotification('Processo de apoio jurídico aberto e atribuído ao Dr. Simão Nhamussua.', 'success');
  };

  if (!isAuthenticated || !currentMember) {
    return (
      <div className="py-16 bg-white dark:bg-neutral-900 transition-colors">
        <div className="max-w-md mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-emerald-950 border border-emerald-700 text-amber-300 mx-auto flex items-center justify-center">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-3xl font-black font-serif text-neutral-900 dark:text-white">
              Portal do Associado SINACO
            </h1>
            <p className="text-xs text-neutral-600 dark:text-neutral-300">
              Área reservada para gestão de quotas, cartão digital de condutor e pedidos de assistência jurídica.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-xl space-y-4 text-xs">
            <div>
              <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                Nº de Associado / Telefone *
              </label>
              <input
                type="text"
                required
                value={loginMemberNum}
                onChange={(e) => setLoginMemberNum(e.target.value)}
                placeholder="Ex: SINACO-MZ-89412"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm font-mono"
              />
            </div>

            <div>
              <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                Palavra-passe de Acesso *
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition-all"
            >
              Entrar no Portal do Condutor
            </button>

            <div className="pt-2 text-center text-neutral-500">
              <span>Demo de Teste: Clique em Entrar para aceder à conta de associado ativo.</span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Profile Bar */}
        <div className="p-6 sm:p-8 rounded-3xl bg-neutral-950 text-white shadow-xl border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-600 border-2 border-amber-400 overflow-hidden shrink-0 flex items-center justify-center font-bold text-2xl text-white">
              {currentMember.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold font-serif text-white">{currentMember.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                  ASSOCIADO ATIVO
                </span>
              </div>
              <p className="text-xs text-amber-300 font-mono mt-0.5">
                Nº de Registo: {currentMember.memberNumber} • {currentMember.province}
              </p>
              <p className="text-[11px] text-neutral-400">
                {currentMember.licenseCategory} • Empregador: {currentMember.employer}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                logout();
                addNotification('Sessão encerrada com segurança.', 'info');
              }}
              className="px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-semibold text-xs flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair da Conta</span>
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Digital Membership Card Column */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white font-serif flex items-center gap-2">
              <QrCode className="w-5 h-5 text-emerald-500" />
              <span>Cartão Digital de Associado (INATRO / PRM)</span>
            </h2>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-neutral-950 text-white shadow-2xl border-2 border-amber-400 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                <div>
                  <span className="text-amber-300 font-black font-serif text-sm">SINACO MOÇAMBIQUE</span>
                  <p className="text-[10px] text-emerald-200">CARTEIRA SINDICAL NACIONAL</p>
                </div>
                <span className="text-[10px] font-mono font-bold bg-amber-400 text-neutral-950 px-2.5 py-0.5 rounded">
                  REGISTADO
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-neutral-800 border border-amber-400 overflow-hidden shrink-0 flex items-center justify-center font-black text-2xl text-amber-300">
                  {currentMember.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-sm">{currentMember.name}</h4>
                  <p className="text-xs text-amber-300 font-mono">Nº: {currentMember.memberNumber}</p>
                  <p className="text-[11px] text-emerald-300">{currentMember.licenseCategory}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-emerald-800/80 flex items-center justify-between text-[11px]">
                <div>
                  <span className="text-neutral-400 block text-[9px]">VALIDADE DAS QUOTAS:</span>
                  <span className="font-semibold text-emerald-400">Regular (Março 2026)</span>
                </div>
                <div className="p-1 bg-white rounded-lg">
                  <img
                    src={currentMember.digitalCardQr}
                    alt="QR Code de Validação"
                    className="w-12 h-12"
                  />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 space-y-2">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Ações Rápida:</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={handlePayQuota}
                  className="p-3 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center gap-1.5"
                >
                  <CreditCard className="w-4 h-4 text-amber-300" />
                  <span>Pagar Quota M-Pesa</span>
                </button>
                <button
                  onClick={() => setShowSupportModal(true)}
                  className="p-3 rounded-xl bg-amber-400 text-neutral-950 font-bold flex items-center justify-center gap-1.5"
                >
                  <Shield className="w-4 h-4 text-neutral-950" />
                  <span>Pedir Apoio Jurídico</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quotas & History Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quota Status Box */}
            <div className="p-6 rounded-3xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold font-serif text-neutral-900 dark:text-white flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-emerald-500" />
                  <span>Histórico de Quotas Sindicais</span>
                </h3>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-3 py-1 rounded-full">
                  Quota de 150 MT / Mês
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-neutral-900 dark:text-white">Quota de Fevereiro 2026</span>
                    <p className="text-neutral-500 text-[11px]">Pago via M-Pesa em 02/02/2026</p>
                  </div>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">150,00 MT (Regular)</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-neutral-900 dark:text-white">Quota de Janeiro 2026</span>
                    <p className="text-neutral-500 text-[11px]">Pago via M-Pesa em 05/01/2026</p>
                  </div>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">150,00 MT (Regular)</span>
                </div>
              </div>
            </div>

            {/* Active Legal Cases Box */}
            <div className="p-6 rounded-3xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold font-serif text-neutral-900 dark:text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-amber-500" />
                  <span>Processos & Pedidos de Apoio Aberto</span>
                </h3>
                <button
                  onClick={() => setShowSupportModal(true)}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Novo Pedido
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-900 dark:text-white">Processo Nº SIN-JUR-2026-089</span>
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Em Análise</span>
                </div>
                <p className="text-neutral-600 dark:text-neutral-300">
                  Petição sobre auto de notícia emitido na Estrada Nacional N1 (Troço Inchope - Caia).
                </p>
                <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-400 flex items-center justify-between">
                  <span>Advogado Atribuído: Dr. Simão Nhamussua</span>
                  <span>Aberto em 28/01/2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Support Request Modal */}
      {showSupportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="p-4 bg-neutral-950 text-white flex items-center justify-between border-b border-neutral-800">
              <span className="text-xs font-bold text-amber-400">Gabinete Jurídico SINACO</span>
              <button
                onClick={() => setShowSupportModal(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleNewSupportSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                  Assunto da Ocorrência *
                </label>
                <input
                  type="text"
                  required
                  value={supportSubject}
                  onChange={(e) => setSupportSubject(e.target.value)}
                  placeholder="Ex: Multa indevida / Acidente com terceiro"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">
                  Descrição Completa dos Factos *
                </label>
                <textarea
                  required
                  rows={4}
                  value={supportDescription}
                  onChange={(e) => setSupportDescription(e.target.value)}
                  placeholder="Detalhe o local, data, intervenientes e o que sucedeu..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow"
              >
                Abrir Processo de Assistência Jurídica
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
