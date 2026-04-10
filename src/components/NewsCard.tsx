import React from 'react';
import { NewsArticle } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'horizontal' | 'vertical' | 'hero' | 'compact';
  onClick?: (article: NewsArticle) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'vertical', onClick }) => {
  const timeAgo = formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true, locale: id });

  if (variant === 'hero') {
    return (
      <div 
        className="group relative overflow-hidden rounded-lg bg-gray-900 aspect-[16/9] md:aspect-[21/9] cursor-pointer"
        onClick={() => onClick?.(article)}
      >
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-10">
          <span className="bg-[#ed1c24] text-white text-[10px] md:text-xs font-bold px-2 py-1 rounded w-fit mb-3 uppercase tracking-wider">
            {article.category}
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-3 group-hover:text-gray-200 transition-colors">
            {article.title}
          </h2>
          <p className="text-gray-300 text-sm md:text-base line-clamp-2 mb-4 max-w-2xl">
            {article.summary}
          </p>
          <div className="flex items-center gap-3 text-gray-400 text-xs md:text-sm">
            <span className="font-semibold text-white">{article.author}</span>
            <span>•</span>
            <span>{timeAgo}</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div 
        className="flex gap-4 py-4 border-b border-gray-100 dark:border-gray-800 last:border-0 group cursor-pointer"
        onClick={() => onClick?.(article)}
      >
        <div className="w-1/3 aspect-video overflow-hidden rounded">
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-2/3">
          <span className="text-[#004a99] dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider mb-1 block">
            {article.category}
          </span>
          <h3 className="text-sm md:text-base font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-[#004a99] dark:group-hover:text-blue-400 transition-colors mb-2">
            {article.title}
          </h3>
          <p className="hidden md:block text-gray-600 dark:text-gray-400 text-xs line-clamp-2 mb-2">
            {article.summary}
          </p>
          <div className="text-[10px] text-gray-500 dark:text-gray-500">
            {timeAgo}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div 
        className="py-3 border-b border-gray-100 dark:border-gray-800 last:border-0 group cursor-pointer"
        onClick={() => onClick?.(article)}
      >
        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 line-clamp-2 group-hover:text-[#004a99] dark:group-hover:text-blue-400 transition-colors mb-1">
          {article.title}
        </h3>
        <div className="text-[10px] text-gray-500 dark:text-gray-500 uppercase font-semibold">
          {article.category} • {timeAgo}
        </div>
      </div>
    );
  }

  return (
    <div 
      className="group cursor-pointer"
      onClick={() => onClick?.(article)}
    >
      <div className="aspect-video overflow-hidden rounded-lg mb-3">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
      </div>
      <span className="text-[#ed1c24] text-[10px] font-bold uppercase tracking-wider mb-1 block">
        {article.category}
      </span>
      <h3 className="text-base font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-[#004a99] dark:group-hover:text-blue-400 transition-colors mb-2">
        {article.title}
      </h3>
      <div className="text-xs text-gray-500 dark:text-gray-500">
        {timeAgo}
      </div>
    </div>
  );
}
