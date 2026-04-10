import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BreakingNews from './components/BreakingNews';
import Sidebar from './components/Sidebar';
import { NewsCard } from './components/NewsCard';
import { fetchArticles, MOCK_NEWS } from './services/newsService';
import { NewsArticle, NewsCategory } from './types';
import { ArrowLeft, Share2, MessageCircle, Bookmark } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface CategorySectionProps {
  title: NewsCategory;
  articles: NewsArticle[];
  color?: string;
  onArticleClick: (article: NewsArticle) => void;
}

const CategorySection = ({ title, articles, color = '#004a99', onArticleClick }: CategorySectionProps) => {
  const displayArticles = articles.slice(0, 4);
  
  return (
    <section className="mb-12" id={title.toLowerCase()}>
      <div className="flex items-center justify-between mb-6 border-b-2 border-gray-200 dark:border-gray-800">
        <h2 
          className="text-2xl font-black text-gray-900 dark:text-white border-b-2 -mb-[2px] pb-2 uppercase tracking-tight"
          style={{ borderColor: color }}
        >
          {title}
        </h2>
        <a href="#" className="text-sm font-bold text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">LIHAT SEMUA</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayArticles.map(article => (
          <NewsCard key={article.id} article={article} onClick={onArticleClick} />
        ))}
      </div>
    </section>
  );
};

const ArticleDetail = ({ article, onBack }: { article: NewsArticle; onBack: () => void }) => {
  const publishedDate = format(new Date(article.publishedAt), 'EEEE, d MMMM yyyy HH:mm', { locale: id });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-[#004a99] dark:hover:text-blue-400 mb-6 font-bold"
      >
        <ArrowLeft size={20} /> KEMBALI
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <span className="text-[#ed1c24] font-bold uppercase tracking-widest text-sm mb-4 block">
            {article.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight mb-6">
            {article.title}
          </h1>
          
          <div className="flex items-center justify-between py-4 border-y border-gray-100 dark:border-gray-800 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-500 dark:text-gray-400">
                {article.author[0]}
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900 dark:text-white">{article.author}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{publishedDate} WIB</div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-gray-400 dark:text-gray-500">
              <Share2 size={20} className="hover:text-[#004a99] dark:hover:text-blue-400 cursor-pointer" />
              <Bookmark size={20} className="hover:text-[#004a99] dark:hover:text-blue-400 cursor-pointer" />
              <MessageCircle size={20} className="hover:text-[#004a99] dark:hover:text-blue-400 cursor-pointer" />
            </div>
          </div>

          <figure className="mb-8">
            <img 
              src={article.imageUrl} 
              alt={article.title} 
              className="w-full rounded-lg shadow-lg"
              referrerPolicy="no-referrer"
            />
            <figcaption className="text-xs text-gray-500 dark:text-gray-400 mt-2 italic">
              Foto: PNN NEWS / {article.author}
            </figcaption>
          </figure>

          <div className="prose prose-lg dark:prose-invert max-w-none text-gray-800 dark:text-gray-200 leading-relaxed space-y-6">
            <p className="font-bold text-xl">{article.summary}</p>
            {article.content.split('\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-6 dark:text-white">BERITA TERKAIT</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_NEWS.filter(a => a.id !== article.id).slice(0, 2).map(a => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticles = async () => {
      const data = await fetchArticles({ status: 'published' });
      setArticles(data.length > 0 ? data : MOCK_NEWS);
      setLoading(false);
    };
    loadArticles();
  }, []);

  const heroArticle = articles[0] || MOCK_NEWS[0];
  const featuredArticles = articles.slice(1, 4).length > 0 ? articles.slice(1, 4) : MOCK_NEWS.slice(1, 4);

  const handleArticleClick = (article: NewsArticle) => {
    setSelectedArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
        <div className="animate-pulse flex flex-col items-center">
          <div className="text-4xl font-black text-[#004a99] dark:text-blue-400 mb-4">PNN <span className="text-[#ed1c24]">NEWS</span></div>
          <div className="w-12 h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="w-1/2 h-full bg-[#004a99] dark:bg-blue-600 animate-[loading_1s_infinite]"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Header />
      <BreakingNews />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {selectedArticle ? (
          <ArticleDetail 
            article={selectedArticle} 
            onBack={() => setSelectedArticle(null)} 
          />
        ) : (
          <>
            {/* Hero & Featured Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <div className="lg:col-span-2">
                <NewsCard 
                  article={heroArticle} 
                  variant="hero" 
                  onClick={handleArticleClick}
                />
              </div>
              <div className="space-y-0">
                <div className="flex items-center justify-between mb-4 border-b-2 border-gray-200 dark:border-gray-800">
                  <h2 className="text-lg font-black text-gray-900 dark:text-white border-b-2 border-[#ed1c24] -mb-[2px] pb-1">
                    PILIHAN REDAKSI
                  </h2>
                </div>
                {featuredArticles.map(article => (
                  <NewsCard 
                    key={article.id} 
                    article={article} 
                    variant="horizontal" 
                    onClick={handleArticleClick}
                  />
                ))}
              </div>
            </div>

            {/* Main Content Area with Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              <div className="lg:col-span-3">
                <CategorySection 
                  title="Nasional" 
                  articles={articles.filter(a => a.category === 'Nasional')}
                  color="#ed1c24" 
                  onArticleClick={handleArticleClick}
                />
                
                {/* Middle Ad/Banner Placeholder */}
                <div className="w-full bg-gray-100 dark:bg-black h-32 flex items-center justify-center mb-12 rounded border border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-600 text-sm font-bold">
                  ADVERTISEMENT
                </div>

                <CategorySection 
                  title="Ekonomi" 
                  articles={articles.filter(a => a.category === 'Ekonomi')}
                  color="#004a99" 
                  onArticleClick={handleArticleClick}
                />
                <CategorySection 
                  title="Olahraga" 
                  articles={articles.filter(a => a.category === 'Olahraga')}
                  color="#22c55e" 
                  onArticleClick={handleArticleClick}
                />
                <CategorySection 
                  title="Hiburan" 
                  articles={articles.filter(a => a.category === 'Hiburan')}
                  color="#a855f7" 
                  onArticleClick={handleArticleClick}
                />
              </div>

              <div className="lg:col-span-1">
                <Sidebar />
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
