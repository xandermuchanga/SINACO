import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { LegislationItem } from '../types';
import { legislationCol, addLegislationDoc } from '../lib/firebase';
import { onSnapshot, query, orderBy } from 'firebase/firestore';
import { Scale, Search, Download, FileText, CheckCircle2, ChevronRight, X, ExternalLink, PlusCircle, FilePlus } from 'lucide-react';

export const LegislationPage: React.FC = () => {
  const { addNotification } = useApp();
  const [legislation, setLegislation] = useState<LegislationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [activeDoc, setActiveDoc] = useState<LegislationItem | null>(null);

  // New Document Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDecreeNumber, setNewDecreeNumber] = useState('');
  const [newYear, setNewYear] = useState('2026');
  const [newCategory, setNewCategory] = useState('Condução & Trânsito');
  const [newType, setNewType] = useState('Decreto Presidencial');
  const [newSummary, setNewSummary] = useState('');
  const [newHighlight, setNewHighlight] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);

  const categories = ['Todos', 'Condução & Trânsito', 'Direitos Laborais', 'Transporte de Passageiros', 'Transporte de Cargas'];

  useEffect(() => {
    const q = query(legislationCol, orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs: LegislationItem[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || '',
          documentNumber: data.decreeNumber || 'Decreto Nº 01/2026',
          year: data.year || 2026,
          category: data.category || 'Condução & Trânsito',
          type: data.type || 'Decreto',
          summary: data.summary || '',
          keyHighlights: data.keyHighlights || [data.summary || 'Regulamento oficial publicado no Boletim da República.'],
          downloadUrl: data.downloadUrl || '#',
          fileSize: data.fileSize || '1.8 MB',
          articlesCount: data.articlesCount || 45,
        };
      });
      setLegislation(docs);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateLegislation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDecreeNumber || !newSummary) return;
    setIsPublishing(true);

    try {
      await addLegislationDoc({
        title: newTitle,
        decreeNumber: newDecreeNumber,
        publicationDate: newYear,
        category: newCategory,
        summary: newSummary,
      });

      addNotification('Novo diploma legal publicado com sucesso no Firebase!', 'success');
      setIsPublishing(false);
      setIsAddModalOpen(false);
      setNewTitle('');
      setNewDecreeNumber('');
      setNewSummary('');
    } catch (err) {
      console.error(err);
      setIsPublishing(false);
      addNotification('Erro ao publicar legislação.', 'warning');
    }
  };

  const filteredLegislation = legislation.filter((item) => {
    const matchesCategory = selectedCategory === 'Todos' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.documentNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownload = (docTitle: string) => {
    addNotification(`A descarregar o ficheiro PDF de "${docTitle}"...`, 'info');
  };

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800">
            Repositório Jurídico
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
            Legislação Rodoviária & Laboral
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-base">
            Consulte os regulamentos oficiais, o Código da Estrada de Moçambique, a Lei do Trabalho e os acordos coletivos em vigor.
          </p>
        </div>

        {/* Search & Filter Bar & Action */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Pesquisar diplomas legais..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 overflow-x-auto w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-amber-400 text-neutral-950 font-bold shadow'
                    : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="w-full md:w-auto px-4 py-2.5 rounded-xl bg-[#0E7A3B] hover:bg-[#0A5A2B] text-white font-bold text-xs flex items-center justify-center gap-2 shadow shrink-0"
          >
            <FilePlus className="w-4 h-4 text-[#FFD100]" />
            <span>Adicionar Legislação</span>
          </button>
        </div>

        {/* Loading / Empty / List */}
        {loading ? (
          <div className="text-center py-16 text-gray-500 font-medium text-sm">A carregar biblioteca jurídica do banco de dados Firebase...</div>
        ) : filteredLegislation.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-gray-50 dark:bg-neutral-800 border border-dashed border-gray-300 dark:border-neutral-700 space-y-4 max-w-lg mx-auto">
            <Scale className="w-12 h-12 text-[#0E7A3B] mx-auto opacity-70" />
            <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">Sem Legislação Cadastrada</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              O banco de dados Firestore está pronto. Clique no botão abaixo para adicionar a primeira lei, decreto ou acordo coletivo.
            </p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2.5 rounded-lg bg-[#0E7A3B] text-white font-bold text-xs inline-flex items-center gap-2"
            >
              <FilePlus className="w-4 h-4 text-[#FFD100]" />
              <span>Adicionar Primeira Legislação</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredLegislation.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 shadow-sm space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-800 dark:text-amber-300 font-bold text-xs border border-amber-300/40">
                        {item.type}
                      </span>
                      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 font-mono">
                        {item.documentNumber} ({item.year})
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-neutral-900 dark:text-white font-serif">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveDoc(item)}
                      className="px-4 py-2.5 rounded-xl bg-neutral-900 dark:bg-neutral-700 text-white font-semibold text-xs hover:bg-neutral-800 transition-colors"
                    >
                      Ver Resumo Legítimo
                    </button>
                    <button
                      onClick={() => handleDownload(item.title)}
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow"
                    >
                      <Download className="w-4 h-4 text-amber-300" />
                      <span>PDF ({item.fileSize})</span>
                    </button>
                  </div>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {item.summary}
                </p>

                {/* Highlights */}
                <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 space-y-2">
                  <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                    <Scale className="w-3.5 h-3.5 text-amber-500" /> Disposições Principais:
                  </span>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-neutral-700 dark:text-neutral-200">
                    {item.keyHighlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal: Add New Legislation */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 my-8">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-neutral-800 pb-3">
              <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white flex items-center gap-2">
                <FilePlus className="w-5 h-5 text-[#0E7A3B]" />
                <span>Cadastrar Documento Legal no Firebase</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-black dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateLegislation} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Título do Diploma / Lei *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: Regulamento de Pesagem de Veículos Pesados de Carga"
                  className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-sm text-[#1A1A1A] dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Decreto / Lei Nº *</label>
                  <input
                    type="text"
                    required
                    value={newDecreeNumber}
                    onChange={(e) => setNewDecreeNumber(e.target.value)}
                    placeholder="Ex: Decreto 14/2026"
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Ano de Publicação *</label>
                  <input
                    type="text"
                    required
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    placeholder="Ex: 2026"
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Categoria *</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  >
                    <option value="Condução & Trânsito">Condução & Trânsito</option>
                    <option value="Direitos Laborais">Direitos Laborais</option>
                    <option value="Transporte de Passageiros">Transporte de Passageiros</option>
                    <option value="Transporte de Cargas">Transporte de Cargas</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Tipo de Documento *</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  >
                    <option value="Decreto Presidencial">Decreto Presidencial</option>
                    <option value="Diploma Ministerial">Diploma Ministerial</option>
                    <option value="Acordo Colectivo">Acordo Colectivo de Trabalho</option>
                    <option value="Código da Estrada">Código da Estrada</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Resumo do Diploma Legal *</label>
                <textarea
                  required
                  rows={4}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Explicações e deveres da nova lei para condutores..."
                  className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-neutral-800 text-gray-800 dark:text-gray-200 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isPublishing}
                  className="px-5 py-2 rounded-lg bg-[#0E7A3B] hover:bg-[#0A5A2B] text-white font-bold"
                >
                  {isPublishing ? 'A Gravar...' : 'Gravar no Firebase'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Legislation Full Articles Reader Modal */}
      {activeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
            <div className="p-4 bg-neutral-950 text-white flex items-center justify-between border-b border-neutral-800">
              <span className="text-xs font-bold text-amber-400 font-mono">{activeDoc.documentNumber}</span>
              <button
                onClick={() => setActiveDoc(null)}
                className="p-1 rounded-lg text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-neutral-800 dark:text-neutral-200">
              <h3 className="text-xl font-bold font-serif text-neutral-900 dark:text-white">{activeDoc.title}</h3>
              <p className="text-xs text-neutral-500">{activeDoc.summary}</p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Total de Artigos Regulamentados: {activeDoc.articlesCount}
                </h4>
                <div className="space-y-2">
                  {activeDoc.keyHighlights.map((hl, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs">
                      <strong className="text-amber-600 dark:text-amber-400 font-mono">Artigo {idx + 1} • </strong>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-neutral-100 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
              <span className="text-xs text-neutral-500">Documento legal certificado de Moçambique</span>
              <button
                onClick={() => handleDownload(activeDoc.title)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Descarregar Ficheiro Completo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
