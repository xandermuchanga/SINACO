import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Globe, Code, FileText, Check, Copy } from 'lucide-react';

export const SEOViewerModal: React.FC = () => {
  const { isSEOModalOpen, setIsSEOModalOpen } = useApp();
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<'meta' | 'schema' | 'sitemap'>('meta');

  if (!isSEOModalOpen) return null;

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'LaborUnion',
    name: 'Sindicato Nacional de Condutores de Moçambique (SINACO)',
    alternateName: 'SINACO Moçambique',
    url: 'https://sinaco.org.mz',
    logo: 'https://sinaco.org.mz/logo.png',
    description:
      'Defendendo os direitos, promovendo a segurança rodoviária e valorizando os profissionais da condução em Moçambique.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. 25 de Setembro, Nº 1450, 4º Andar',
      addressLocality: 'Maputo',
      addressCountry: 'MZ',
    },
    telephone: '+258 84 900 0911',
    email: 'contacto@sinaco.org.mz',
    sameAs: [
      'https://facebook.com/sinacomocambique',
      'https://whatsapp.com/channel/sinaco',
    ],
  };

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://sinaco.org.mz/</loc>
    <priority>1.0</priority>
    <changefreq>daily</changefreq>
  </url>
  <url>
    <loc>https://sinaco.org.mz/quem-somos</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://sinaco.org.mz/servicos</loc>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://sinaco.org.mz/legislacao</loc>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://sinaco.org.mz/noticias</loc>
    <priority>0.8</priority>
  </url>
</urlset>`;

  const copyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 bg-neutral-900 text-white flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold font-serif">Ficha Técnica de SEO e Metadados SINACO</h3>
          </div>
          <button
            onClick={() => setIsSEOModalOpen(false)}
            className="p-1 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 px-4 pt-2 gap-2 text-xs font-semibold">
          <button
            onClick={() => setTab('meta')}
            className={`py-2 px-3 rounded-t-lg border-b-2 transition-colors ${
              tab === 'meta'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Meta Tags OpenGraph
          </button>
          <button
            onClick={() => setTab('schema')}
            className={`py-2 px-3 rounded-t-lg border-b-2 transition-colors ${
              tab === 'schema'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Schema.org (JSON-LD)
          </button>
          <button
            onClick={() => setTab('sitemap')}
            className={`py-2 px-3 rounded-t-lg border-b-2 transition-colors ${
              tab === 'sitemap'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Sitemap.xml & Robots.txt
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-sm text-neutral-800 dark:text-neutral-200">
          {tab === 'meta' && (
            <div className="space-y-4">
              <p className="text-xs text-neutral-500">
                Resumo dos metadados configurados para indexação otimizada nos motores de busca (Google, Bing) e redes sociais.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 block font-bold">og:title</span>
                  <p className="font-semibold text-neutral-900 dark:text-white mt-0.5">SINACO - Sindicato Nacional de Condutores de Moçambique</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 block font-bold">og:type</span>
                  <p className="font-semibold text-neutral-900 dark:text-white mt-0.5">website / organization</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 md:col-span-2">
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 block font-bold">og:description</span>
                  <p className="text-xs mt-0.5">Defendendo os direitos, promovendo a segurança e valorizando os profissionais da condução em Moçambique. Portal oficial com notícias, legislação e filiação online.</p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 md:col-span-2">
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 block font-bold">keywords</span>
                  <p className="text-xs font-mono text-neutral-600 dark:text-neutral-300 mt-0.5">SINACO, condutores moçambique, sindicato motoristas, código da estrada moçambique, INATRO, transporte público maputo, pesados de carga, apoio jurídico motorista</p>
                </div>
              </div>
            </div>
          )}

          {tab === 'schema' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-neutral-500">Estrutura de dados Schema.org para Sindicato Nacional</span>
                <button
                  onClick={() => copyCode(JSON.stringify(schemaJson, null, 2))}
                  className="flex items-center gap-1 text-xs px-2.5 py-1 rounded bg-neutral-800 text-neutral-200 hover:bg-neutral-700"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copiado!' : 'Copiar JSON'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-neutral-950 text-emerald-400 text-xs font-mono overflow-x-auto border border-neutral-800 leading-relaxed">
                {JSON.stringify(schemaJson, null, 2)}
              </pre>
            </div>
          )}

          {tab === 'sitemap' && (
            <div className="space-y-3">
              <span className="text-xs font-semibold text-neutral-500">Sitemap XML Válido</span>
              <pre className="p-4 rounded-xl bg-neutral-950 text-emerald-400 text-xs font-mono overflow-x-auto border border-neutral-800 leading-relaxed">
                {sitemapXml}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-neutral-100 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 flex justify-between items-center">
          <span>Lighthouse Target: 98/100 | WCAG 2.2 Compliant</span>
          <button
            onClick={() => setIsSEOModalOpen(false)}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
          >
            Fechar Ficha
          </button>
        </div>
      </div>
    </div>
  );
};
