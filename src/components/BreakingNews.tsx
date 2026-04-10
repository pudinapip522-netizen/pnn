import React, { useState, useEffect } from 'react';
import { fetchArticles, MOCK_NEWS } from '../services/newsService';
import { motion } from 'motion/react';

export default function BreakingNews() {
  const [headlines, setHeadlines] = useState<string[]>([]);

  useEffect(() => {
    const loadHeadlines = async () => {
      const data = await fetchArticles({ status: 'published' });
      const articles = data.length > 0 ? data : MOCK_NEWS;
      setHeadlines(articles.map(n => n.title));
    };
    loadHeadlines();
  }, []);

  if (headlines.length === 0) return null;

  return (
    <div className="bg-gray-100 dark:bg-black border-b border-gray-200 dark:border-gray-800 py-2 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 flex items-center">
        <div className="bg-[#ed1c24] text-white text-[10px] font-bold px-3 py-1 rounded-sm mr-4 whitespace-nowrap uppercase tracking-tighter">
          BREAKING NEWS
        </div>
        <div className="flex-1 overflow-hidden relative h-6">
          <motion.div 
            className="flex gap-12 whitespace-nowrap absolute"
            animate={{ x: [0, -2000] }}
            transition={{ 
              duration: 40, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {headlines.concat(headlines).map((title, i) => (
              <span key={i} className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#004a99] dark:hover:text-blue-400 cursor-pointer">
                {title}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
