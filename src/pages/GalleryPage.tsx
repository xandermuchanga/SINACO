import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { Image, Video, MapPin, Calendar, X, ZoomIn } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['Todos', 'Congressos', 'Formações', 'Eventos', 'Ações Sociais'];

  const filteredItems =
    selectedCategory === 'Todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === selectedCategory);

  return (
    <div className="py-12 bg-white dark:bg-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800">
            Registo Fotográfico
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-neutral-900 dark:text-white font-serif tracking-tight">
            Galeria de Atividades & Eventos
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300 text-base">
            Fotografias das principais ações de formação, assembleias provinciais e encontros institucionais do SINACO.
          </p>

          {/* Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-neutral-900 aspect-[4/3] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={item.url}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold w-fit mb-2">
                  {item.category}
                </span>
                <h3 className="text-base font-bold group-hover:text-amber-300 transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <div className="flex items-center gap-3 text-[11px] text-neutral-300 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-400" /> {item.location}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-emerald-400" /> {item.date}
                  </span>
                </div>
              </div>

              <div className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in">
          <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center">
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute -top-12 right-0 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={lightboxItem.url}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-auto rounded-2xl object-contain shadow-2xl border border-neutral-800"
            />

            <div className="mt-4 text-center text-white space-y-1 max-w-xl">
              <span className="px-3 py-1 rounded-full bg-emerald-600 text-amber-300 text-xs font-bold">
                {lightboxItem.category} • {lightboxItem.location}
              </span>
              <h3 className="text-lg font-bold font-serif pt-1">{lightboxItem.title}</h3>
              <p className="text-xs text-neutral-300">{lightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
