import React, { useState, useEffect } from 'react';
import { fetchArticles, MOCK_NEWS } from '../services/newsService';
import { NewsArticle } from '../types';
import { NewsCard } from './NewsCard';

export default function Sidebar() {
  const [popularNews, setPopularNews] = useState<NewsArticle[]>([]);
  const [latestNews, setLatestNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    const loadSidebarData = async () => {
      const data = await fetchArticles({ status: 'published' });
      const articles = data.length > 0 ? data : MOCK_NEWS;
      
      // For demo, we just slice them. In a real app, "popular" would be sorted by views.
      setPopularNews([...articles].sort((a, b) => (b as any).views - (a as any).views).slice(0, 5));
      setLatestNews([...articles].slice(0, 5));
    };
    loadSidebarData();
  }, []);

  return (
    <aside className="space-y-8">
      {/* Popular Section */}
      <section>
        <div className="flex items-center justify-between mb-4 border-b-2 border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-black text-gray-900 dark:text-white border-b-2 border-[#004a99] -mb-[2px] pb-1">
            TERPOPULER
          </h2>
        </div>
        <div className="space-y-1">
          {popularNews.map((article, index) => (
            <div key={article.id} className="flex gap-4 py-3 border-b border-gray-100 dark:border-gray-800 last:border-0 group cursor-pointer">
              <div className="text-2xl font-black text-gray-200 dark:text-gray-800 group-hover:text-[#004a99] dark:group-hover:text-blue-400 transition-colors w-8">
                {index + 1}
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 line-clamp-2 group-hover:text-[#004a99] dark:group-hover:text-blue-400 transition-colors">
                  {article.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Section */}
      <section>
        <div className="flex items-center justify-between mb-4 border-b-2 border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-black text-gray-900 dark:text-white border-b-2 border-[#ed1c24] -mb-[2px] pb-1">
            TERBARU
          </h2>
        </div>
        <div className="space-y-1">
          {latestNews.map((article) => (
            <NewsCard key={article.id} article={article} variant="compact" />
          ))}
        </div>
      </section>

      {/* Newsletter Ad/Box */}
      <section className="bg-blue-50 dark:bg-black p-6 rounded-lg border border-blue-100 dark:border-gray-800">
        <h3 className="font-bold text-blue-900 dark:text-blue-400 mb-2">PNN NEWS Premium</h3>
        <p className="text-xs text-blue-700 dark:text-gray-400 mb-4">Dapatkan akses eksklusif ke berita mendalam dan analisis pakar.</p>
        <button className="w-full bg-[#004a99] dark:bg-blue-600 text-white py-2 rounded font-bold text-sm hover:bg-blue-800 dark:hover:bg-blue-700 transition-colors">
          LANGGANAN SEKARANG
        </button>
      </section>
    </aside>
  );
}
