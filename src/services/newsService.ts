import { newsCol, addNewsArticle } from '../lib/firebase';
import { onSnapshot, query, orderBy, getDocs } from 'firebase/firestore';
import { NewsArticle } from '../types';

/**
 * Service handling News API operations (/api/news)
 */
export const newsService = {
  // Fetch news articles from Firestore DB
  async getArticles(): Promise<NewsArticle[]> {
    try {
      const q = query(newsCol, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => {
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
          image: data.image || '',
          views: data.views || 0,
          tags: data.tags || ['SINACO'],
          comments: data.comments || [],
          slug: data.slug || doc.id,
        };
      });
    } catch (error) {
      console.error('Error in newsService.getArticles:', error);
      return [];
    }
  },

  // Create a new article
  async createArticle(articleData: {
    title: string;
    summary: string;
    content: string;
    category: string;
    author: string;
    image?: string;
  }) {
    return await addNewsArticle(articleData);
  },
};
