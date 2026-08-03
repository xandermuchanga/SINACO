import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { NewsArticle } from '../types';
import { newsCol, addNewsArticle } from '../lib/firebase';
import { onSnapshot, query, orderBy } from 'firebase/firestore';
import {
  Search,
  Calendar,
  Clock,
  Eye,
  MessageSquare,
  Share2,
  ThumbsUp,
  X,
  Send,
  Check,
  Tag,
  ChevronRight,
  PlusCircle,
  FileText,
} from 'lucide-react';

export const NewsPage: React.FC = () => {
  const { selectedArticle, setSelectedArticle, addNotification } = useApp();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  // New Article Form Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('Acordos Colectivos');
  const [newAuthor, setNewAuthor] = useState('Gabinete de Imprensa SINACO');
  const [newImage, setNewImage] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);

  // Comment input inside article detail
  const [commentText, setCommentText] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');

  // Link copied toast state
  const [copiedLink, setCopiedLink] = useState(false);

  const categories = ['Todos', 'Acordos Colectivos', 'Segurança Rodoviária', 'Legislação', 'Comunicados'];

  useEffect(() => {
    const q = query(newsCol, orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs: NewsArticle[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || '',
          summary: data.summary || '',
          content: data.content || '',
          category: data.category || 'Geral',
          author: data.author || 'SINACO',
          date: data.date || 'Recente',
          readTime: data.readTime || '3 min de leitura',
          image: data.image || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80',
          views: data.views || 120,
          tags: data.tags || ['SINACO', 'Moçambique'],
          comments: data.comments || [],
          slug: data.slug || doc.id,
        };
      });
      setArticles(docs);
      setLoading(false);
    }, (error) => {
      console.error('Firestore news snapshot error:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSummary || !newContent) return;
    setIsPublishing(true);

    try {
      await addNewsArticle({
        title: newTitle,
        summary: newSummary,
        content: `<p>${newContent.replace(/\n/g, '</p><p>')}</p>`,
        category: newCategory,
        author: newAuthor,
        image: newImage || undefined,
      });

      addNotification('Nova notícia publicada com sucesso no banco de dados!', 'success');
      setIsPublishing(false);
      setIsAddModalOpen(false);
      setNewTitle('');
      setNewSummary('');
      setNewContent('');
      setNewImage('');
    } catch (err) {
      console.error(err);
      setIsPublishing(false);
      addNotification('Erro ao publicar notícia no Firebase.', 'warning');
    }
  };

  const filteredNews = articles.filter((article) => {
    const matchesCategory = selectedCategory === 'Todos' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (article.tags && article.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedArticle) return;

    const newComment = {
      id: Date.now().toString(),
      author: commentAuthor.trim() || 'Associado SINACO',
      date: 'Hoje',
      content: commentText.trim(),
      likes: 0,
    };

    const updated = {
      ...selectedArticle,
      comments: [newComment, ...selectedArticle.comments],
    };

    setSelectedArticle(updated);
    setCommentText('');
    setCommentAuthor('');
    addNotification('Comentário publicado com sucesso!', 'success');
  };

  const handleShare = (platform: 'whatsapp' | 'facebook' | 'twitter' | 'copy') => {
    if (!selectedArticle) return;
    const shareUrl = window.location.href;
    const shareText = `Notícia SINACO: ${selectedArticle.title}`;

    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`, '_blank');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
    } else if (platform === 'copy') {
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
      addNotification('Link do artigo copiado para a área de transferência!', 'info');
    }
  };

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800">
            Comunicação Oficial
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
            Notícias & Informação Rodoviária
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-base">
            Mantenha-se informado sobre os acordos sindicais, alterações ao Código da Estrada e alertas de trânsito em Moçambique.
          </p>
        </div>

        {/* Search & Category Filter Bar & Add Action */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Pesquisar notícias..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 overflow-x-auto w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#0E7A3B] text-white shadow'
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
            <PlusCircle className="w-4 h-4 text-[#FFD100]" />
            <span>Publicar Nova Notícia</span>
          </button>
        </div>

        {/* Loading / Empty / Grid */}
        {loading ? (
          <div className="text-center py-16 text-gray-500 font-medium text-sm">A carregar notícias do banco de dados Firebase...</div>
        ) : filteredNews.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-gray-50 dark:bg-neutral-800 border border-dashed border-gray-300 dark:border-neutral-700 space-y-4 max-w-lg mx-auto">
            <FileText className="w-12 h-12 text-[#0E7A3B] mx-auto opacity-70" />
            <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">Sem Notícias Registadas</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              O banco de dados Firestore está pronto. Clique no botão abaixo para publicar a primeira notícia oficial.
            </p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2.5 rounded-lg bg-[#0E7A3B] text-white font-bold text-xs inline-flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-[#FFD100]" />
              <span>Publicar Primeira Notícia</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((art) => (
              <div
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                className="rounded-2xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200 dark:bg-neutral-900">
                    <img
                      src={art.image}
                      alt={art.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0E7A3B] text-white font-bold text-[10px] shadow">
                      {art.category}
                    </span>
                  </div>

                  <div className="px-6 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                        {art.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        {art.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {art.title}
                    </h3>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300 line-clamp-3 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-4 border-t border-neutral-200/60 dark:border-neutral-700/60 flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-400 font-semibold group-hover:translate-x-1 transition-transform mt-4">
                  <span>Ler artigo</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal: Add News Article */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-4 my-8">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-neutral-800 pb-3">
              <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-[#0E7A3B]" />
                <span>Publicar Notícia no Banco de Dados</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-black dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateArticle} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Título da Notícia *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: Acordo Colectivo de Trabalho 2026 Aprovado"
                  className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-sm text-[#1A1A1A] dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Categoria *</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  >
                    <option value="Acordos Colectivos">Acordos Colectivos</option>
                    <option value="Segurança Rodoviária">Segurança Rodoviária</option>
                    <option value="Legislação">Legislação</option>
                    <option value="Comunicados">Comunicados</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Autor / Gabinete *</label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Resumo Curto *</label>
                <textarea
                  required
                  rows={2}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Breve descrição da notícia para os cartões de destaque..."
                  className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Conteúdo Completo do Artigo *</label>
                <textarea
                  required
                  rows={5}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Escreva o corpo completo da notícia..."
                  className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 text-xs text-[#1A1A1A] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">URL da Imagem de Capa (opcional)</label>
                <input
                  type="url"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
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

      {/* Article Detail Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in overflow-y-auto">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden my-8">
            {/* Modal Top Header */}
            <div className="p-4 bg-neutral-950 text-white flex items-center justify-between border-b border-neutral-800 shrink-0">
              <span className="px-3 py-1 rounded-full bg-emerald-600 text-amber-300 text-xs font-bold">
                {selectedArticle.category}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-1 rounded-lg text-neutral-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Article Content Area */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-neutral-800 dark:text-neutral-200">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white font-serif leading-tight">
                  {selectedArticle.title}
                </h2>

                <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400 pb-3 border-b border-neutral-200 dark:border-neutral-800">
                  <span>Por <strong>{selectedArticle.author}</strong></span>
                  <span>•</span>
                  <span>{selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.views} visualizações</span>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden aspect-[16/9]">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* HTML Body */}
              <div
                className="prose dark:prose-invert max-w-none text-sm leading-relaxed space-y-4"
                dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
              />

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <Tag className="w-4 h-4 text-emerald-500" />
                {selectedArticle.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-xs text-neutral-600 dark:text-neutral-300 font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Social Sharing Buttons */}
              <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 space-y-3">
                <span className="text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-emerald-500" /> Compartilhar esta notícia:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleShare('whatsapp')}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center gap-1.5"
                  >
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={() => handleShare('facebook')}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors"
                  >
                    Facebook
                  </button>
                  <button
                    onClick={() => handleShare('twitter')}
                    className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-xs transition-colors"
                  >
                    Twitter / X
                  </button>
                  <button
                    onClick={() => handleShare('copy')}
                    className="px-3.5 py-2 rounded-xl bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 font-semibold text-xs transition-colors flex items-center gap-1"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : null}
                    <span>{copiedLink ? 'Link Copiado!' : 'Copiar Link'}</span>
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-6">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-emerald-500" />
                  <span>Comentários ({selectedArticle.comments.length})</span>
                </h3>

                {/* Comment Form */}
                <form onSubmit={handleAddComment} className="space-y-3 bg-neutral-50 dark:bg-neutral-800/60 p-4 rounded-2xl border border-neutral-200 dark:border-neutral-700">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={commentAuthor}
                      onChange={(e) => setCommentAuthor(e.target.value)}
                      placeholder="Seu Nome ou Nome de Associado (opcional)"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white"
                    />
                  </div>
                  <textarea
                    required
                    rows={2}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Escreva a sua opinião respeitosa sobre o assunto..."
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold text-xs flex items-center gap-1 hover:bg-emerald-700 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publicar Comentário</span>
                  </button>
                </form>

                {/* Existing Comments List */}
                <div className="space-y-3">
                  {selectedArticle.comments.map((comm) => (
                    <div
                      key={comm.id}
                      className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-700/60 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-neutral-900 dark:text-white">{comm.author}</span>
                        <span className="text-neutral-400">{comm.date}</span>
                      </div>
                      <p className="text-xs text-neutral-700 dark:text-neutral-300">{comm.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
