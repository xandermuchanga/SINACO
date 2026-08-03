import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { registerMember } from '../lib/firebase';
import { UserPlus, CheckCircle2, ShieldCheck, QrCode, Upload, CreditCard, ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';

export const JoinPage: React.FC = () => {
  const { addNotification, setActiveMember, setIsLoggedIn, setCurrentPage } = useApp();
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 1: Personal Info
  const [fullName, setFullName] = useState('');
  const [biNumber, setBiNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [province, setProvince] = useState('Maputo Cidade');
  const [gender, setGender] = useState('Masculino');

  // Step 2: Professional Info
  const [licenseNumber, setLicenseNumber] = useState('');
  const [licenseCategory, setLicenseCategory] = useState('Categoria C - Pesados de Carga');
  const [employer, setEmployer] = useState('');
  const [yearsExperience, setYearsExperience] = useState('5-10 anos');

  // Step 3: Documents Upload State
  const [biFileUploaded, setBiFileUploaded] = useState(true);
  const [licenseUploaded, setLicenseUploaded] = useState(true);
  const [photoUploaded, setPhotoUploaded] = useState(true);

  // Step 4: Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'emola' | 'bim'>('mpesa');
  const [mpesaNumber, setMpesaNumber] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Step 5: Finalized Member State
  const [memberId, setMemberId] = useState('');

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);

    try {
      const result = await registerMember({
        fullName: fullName || 'Novo Associado SINACO',
        email: email || 'associado@sinaco.org.mz',
        phone: phone || '+258 84 000 0000',
        biNumber: biNumber || '110100459812B',
        nuit: '100234567',
        province: province,
        licenseCategory: licenseCategory,
        experienceYears: parseInt(yearsExperience) || 5,
        companyOrFreelance: employer || 'Condutor Autónomo',
      });

      setMemberId(result.memberCardId);
      setIsProcessingPayment(false);
      setCurrentStep(5);

      setActiveMember({
        id: result.id,
        memberNumber: result.memberCardId,
        name: fullName || 'Novo Associado SINACO',
        email: email || 'associado@sinaco.org.mz',
        phone: phone || '+258 84 000 0000',
        licenseNumber: licenseNumber || '123456789MC',
        licenseCategory: licenseCategory,
        province: province,
        joinDate: new Date().toLocaleDateString('pt-MZ'),
        status: 'active',
        quotaStatus: 'up_to_date',
        digitalCardQr: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${result.memberCardId}`,
        employer: employer || 'Condutor Autónomo',
      });
      setIsLoggedIn(true);

      addNotification('Filiação registada com sucesso no banco de dados Firebase!', 'success');
    } catch (error) {
      console.error('Erro ao registar no Firebase:', error);
      setIsProcessingPayment(false);
      addNotification('Erro ao comunicar com a base de dados. Tente novamente.', 'warning');
    }
  };

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800">
            Formulário Oficial de Inscrição
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
            Tornar-se Associado SINACO
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm">
            Adira ao sindicato dos condutores de Moçambique. Quota mensal acessível de <strong>250 MT/Mês</strong> com proteção total.
          </p>
        </div>

        {/* Stepper Progress Bar */}
        <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-between gap-2 overflow-x-auto text-xs font-bold">
          {[
            { step: 1, title: 'Dados Pessoais' },
            { step: 2, title: 'Carta & Categoria' },
            { step: 3, title: 'Documentos' },
            { step: 4, title: 'Quota & Pagamento' },
            { step: 5, title: 'Cartão Digital' },
          ].map((s) => (
            <div
              key={s.step}
              className={`flex items-center gap-2 shrink-0 ${
                currentStep >= s.step ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-400'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center font-mono ${
                  currentStep === s.step
                    ? 'bg-emerald-600 text-white shadow'
                    : currentStep > s.step
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600'
                    : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-500'
                }`}
              >
                {currentStep > s.step ? <Check className="w-4 h-4" /> : s.step}
              </div>
              <span className="hidden sm:inline">{s.title}</span>
            </div>
          ))}
        </div>

        {/* Wizard Card Container */}
        <div className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 shadow-lg space-y-6">
          {/* STEP 1: Personal Data */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in">
              <div className="space-y-1 border-b border-neutral-200 dark:border-neutral-700 pb-4">
                <h3 className="text-xl font-bold font-serif text-neutral-900 dark:text-white">Passo 1: Identificação do Condutor</h3>
                <p className="text-xs text-neutral-500">Insira os seus dados pessoais idênticos aos do Bilhete de Identidade ou Passaporte.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Nome Completo *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex: Armindo José Cossa"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Número de BI ou Passaporte *</label>
                  <input
                    type="text"
                    required
                    value={biNumber}
                    onChange={(e) => setBiNumber(e.target.value)}
                    placeholder="Ex: 110100459812B"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Contacto Telefónico Principal *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+258 84 123 4567"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Email de Contacto</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seuemail@exemplo.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Província de Residência *</label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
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

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Género</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                  >
                    <option value="Masculino">Masculino</option>
                    <option value="Feminino">Feminino</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => {
                    if (!fullName || !phone) {
                      addNotification('Por favor preencha os campos obrigatórios.', 'warning');
                      return;
                    }
                    setCurrentStep(2);
                  }}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2"
                >
                  <span>Avançar para Carta de Condução</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Professional License & Vehicle */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in">
              <div className="space-y-1 border-b border-neutral-200 dark:border-neutral-700 pb-4">
                <h3 className="text-xl font-bold font-serif text-neutral-900 dark:text-white">Passo 2: Dados Profissionais da Condução</h3>
                <p className="text-xs text-neutral-500">Informe a sua categoria de habilitação legal emitida pelo INATRO.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Número da Carta de Condução *</label>
                  <input
                    type="text"
                    required
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    placeholder="Ex: 8945201-MC"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Categoria de Habilitação Principal *</label>
                  <select
                    value={licenseCategory}
                    onChange={(e) => setLicenseCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                  >
                    <option value="Categoria C - Pesados de Carga">Categoria C - Pesados de Carga</option>
                    <option value="Categoria C1 - Pesados Médios">Categoria C1 - Pesados Médios</option>
                    <option value="Categoria D - Pesados de Passageiros">Categoria D - Pesados de Passageiros (Autocarro)</option>
                    <option value="Categoria E - Articulados & Atrelados">Categoria E - Articulados & Atrelados</option>
                    <option value="Categoria B - Ligeiros / Táxi">Categoria B - Ligeiros / Táxi / Txopela</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Empresa / Empregador (opcional)</label>
                  <input
                    type="text"
                    value={employer}
                    onChange={(e) => setEmployer(e.target.value)}
                    placeholder="Ex: Transportes Lalgy / Autónomo"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold mb-1">Experiência ao Volante</label>
                  <select
                    value={yearsExperience}
                    onChange={(e) => setYearsExperience(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm"
                  >
                    <option value="1-3 anos">1 a 3 anos</option>
                    <option value="3-5 anos">3 a 5 anos</option>
                    <option value="5-10 anos">5 a 10 anos</option>
                    <option value="Mais de 10 anos">Mais de 10 anos</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-2.5 rounded-xl bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 font-bold text-xs flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2"
                >
                  <span>Avançar para Documentos</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Document Validation */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in">
              <div className="space-y-1 border-b border-neutral-200 dark:border-neutral-700 pb-4">
                <h3 className="text-xl font-bold font-serif text-neutral-900 dark:text-white">Passo 3: Carregamento de Documentos</h3>
                <p className="text-xs text-neutral-500">Anexe cópias nítidas do BI e Carta de Condução para emissão do cartão com QR Code.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 mx-auto flex items-center justify-center">
                    <Upload className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-white">Bilhete de Identidade (BI)</h4>
                  <span className="text-[10px] text-emerald-600 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Ficheiro Anexado (bi_frente.pdf)
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 mx-auto flex items-center justify-center">
                    <Upload className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-white">Carta de Condução</h4>
                  <span className="text-[10px] text-emerald-600 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Ficheiro Anexado (carta_inatro.jpg)
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-500 mx-auto flex items-center justify-center">
                    <Upload className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-white">Fotografia Tipo Passe</h4>
                  <span className="text-[10px] text-emerald-600 font-bold flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Imagem Capturada (foto_associado.png)
                  </span>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 rounded-xl bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 font-bold text-xs flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2"
                >
                  <span>Avançar para Pagamento</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Quota Payment */}
          {currentStep === 4 && (
            <form onSubmit={handleProcessPayment} className="space-y-6 animate-in fade-in">
              <div className="space-y-1 border-b border-neutral-200 dark:border-neutral-700 pb-4">
                <h3 className="text-xl font-bold font-serif text-neutral-900 dark:text-white">Passo 4: Joia de Inscrição & Quota Sindical</h3>
                <p className="text-xs text-neutral-500">Valor total a pagar: <strong>250 MT</strong> (Joia única + 1ª Quota Mensal).</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950 text-white border border-emerald-800 space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Joia de Inscrição SINACO:</span>
                  <span className="font-bold text-amber-300">100,00 MT</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Quota Mensal de Proteção (1º Mês):</span>
                  <span className="font-bold text-amber-300">150,00 MT</span>
                </div>
                <div className="pt-2 border-t border-emerald-800 flex justify-between text-sm font-bold">
                  <span>Total a Liquidar:</span>
                  <span className="text-amber-400 font-mono text-base">250,00 MT</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-neutral-700 dark:text-neutral-300 font-semibold text-xs">Selecione a Forma de Pagamento Instantâneo:</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mpesa')}
                    className={`p-3.5 rounded-xl text-xs font-bold border transition-all ${
                      paymentMethod === 'mpesa'
                        ? 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400'
                        : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    M-Pesa (84/85)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('emola')}
                    className={`p-3.5 rounded-xl text-xs font-bold border transition-all ${
                      paymentMethod === 'emola'
                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400'
                        : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    e-Mola (86/87)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bim')}
                    className={`p-3.5 rounded-xl text-xs font-bold border transition-all ${
                      paymentMethod === 'bim'
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                        : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300'
                    }`}
                  >
                    Millennium BIM
                  </button>
                </div>

                <div className="pt-2">
                  <label className="block text-neutral-700 dark:text-neutral-300 font-semibold text-xs mb-1">
                    Número de Telefone da Conta M-Pesa / e-Mola *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mpesaNumber || phone}
                    onChange={(e) => setMpesaNumber(e.target.value)}
                    placeholder="+258 84 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-white text-sm font-mono"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">Receberá um pedido de autorização PIN no seu telemóvel para debitar 250 MT.</p>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-5 py-2.5 rounded-xl bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 font-bold text-xs flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Voltar</span>
                </button>
                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="px-8 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-neutral-950 font-black text-sm flex items-center gap-2 shadow-lg transition-transform active:scale-95"
                >
                  <CreditCard className="w-5 h-5 text-neutral-950" />
                  <span>{isProcessingPayment ? 'A Processar Pagamento...' : 'Pagar 250 MT & Finalizar Filiação'}</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: Digital Membership Card Issued */}
          {currentStep === 5 && (
            <div className="space-y-6 text-center animate-in fade-in py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black font-serif text-neutral-900 dark:text-white">
                  Bem-vindo ao SINACO!
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 max-w-md mx-auto">
                  A sua filiação foi registada no sistema nacional de associados. O seu cartão digital provisório já está ativo para apresentação na estrada.
                </p>
              </div>

              {/* Digital Card Preview */}
              <div className="max-w-md mx-auto p-6 rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-neutral-950 text-white shadow-2xl border-2 border-emerald-500 space-y-4 text-left relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                  <div>
                    <span className="text-amber-300 font-black font-serif text-sm">SINACO MOÇAMBIQUE</span>
                    <p className="text-[10px] text-emerald-200">CARTÃO DIGITAL DE ASSOCIADO</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-amber-400 text-neutral-950 px-2 py-0.5 rounded">
                    ATIVO
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-neutral-800 border border-emerald-500 overflow-hidden shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80"
                      alt="Associado"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-white text-sm">{fullName || 'Armindo José Cossa'}</h4>
                    <p className="text-xs text-amber-300 font-mono">Nº: {memberId}</p>
                    <p className="text-[11px] text-emerald-300">{licenseCategory}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-emerald-800/80 flex items-center justify-between text-[11px]">
                  <div>
                    <span className="text-neutral-400 block text-[9px]">PROVÍNCIA:</span>
                    <span className="font-semibold text-white">{province}</span>
                  </div>
                  <div className="p-1 bg-white rounded-lg">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${memberId}`}
                      alt="QR Code"
                      className="w-12 h-12"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => setCurrentPage('portal-do-associado')}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                >
                  Ir para o Portal do Associado
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
