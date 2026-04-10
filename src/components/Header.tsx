import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Facebook, Twitter, Instagram, Youtube, User, Moon, Sun } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '../lib/utils';

const CATEGORIES = [
  'Home', 'Nasional', 'Internasional', 'Ekonomi', 'Olahraga', 'Hiburan', 'Teknologi', 'Gaya Hidup'
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pnn-theme');
      if (saved) return saved === 'dark';
      // Default to light mode if no preference saved
      return false;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (isDarkMode) {
      root.classList.add('dark');
      body.classList.add('dark');
      localStorage.setItem('pnn-theme', 'dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
      localStorage.setItem('pnn-theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);
  const currentDate = format(new Date(), 'EEEE, d MMMM yyyy', { locale: id });

  return (
    <header className="w-full bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-300">
      {/* Top Bar */}
      <div className="hidden md:flex bg-gray-100 dark:bg-black py-1 px-4 justify-between items-center text-[11px] text-gray-600 dark:text-gray-400 border-b dark:border-gray-800">
        <div>{currentDate}</div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-blue-600">Tentang Kami</a>
          <a href="#" className="hover:text-blue-600">Redaksi</a>
          <a href="#" className="hover:text-blue-600">Iklan</a>
          <div className="flex items-center gap-2 ml-4 border-l pl-4 border-gray-300">
            <Facebook size={14} />
            <Twitter size={14} />
            <Instagram size={14} />
            <Youtube size={14} />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <button 
          className="md:hidden p-2 text-gray-700 dark:text-gray-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="flex-1 flex flex-col items-center md:items-start px-2">
          <div className="flex items-center gap-1 md:gap-2">
            <div className="w-6 h-6 md:w-10 md:h-10 bg-[#004a99] rounded-sm md:rounded-lg flex items-center justify-center shadow-md md:shadow-lg shadow-blue-200 dark:shadow-none">
              <span className="text-white font-black text-sm md:text-2xl tracking-tighter">P</span>
            </div>
            <h1 className="text-lg md:text-4xl font-black tracking-tighter text-[#004a99] dark:text-blue-400 flex items-center gap-0.5 md:gap-1">
              PNN <span className="text-[#ed1c24]">NEWS</span>
            </h1>
          </div>
          <p className="text-[6px] md:text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.15em] mt-0.5 md:mt-0.5 ml-0 md:ml-1 leading-none">
            Poros Narasi Nusantara
          </p>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 text-gray-700 dark:text-gray-300 hover:text-[#004a99] dark:hover:text-blue-400 transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            className="p-2 text-gray-700 dark:text-gray-300 hover:text-[#004a99] dark:hover:text-blue-400"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search size={22} />
          </button>
          <a 
            href="/admin"
            className="hidden md:block bg-[#004a99] text-white px-4 py-1.5 rounded text-sm font-semibold hover:bg-blue-800 transition-colors"
          >
            LOGIN
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:block border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-6 overflow-x-auto no-scrollbar py-3">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <a 
                  href={`#${cat.toLowerCase()}`} 
                  className="text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-[#004a99] dark:hover:text-blue-400 whitespace-nowrap uppercase tracking-wide"
                >
                  {cat}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 absolute w-full left-0 shadow-xl animate-in slide-in-from-top duration-300">
          <ul className="py-4">
            {CATEGORIES.map((cat) => (
              <li key={cat} className="border-b border-gray-50 dark:border-gray-900 last:border-0">
                <a 
                  href={`#${cat.toLowerCase()}`}
                  className="block px-6 py-3 text-base font-bold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-900 uppercase"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {cat}
                </a>
              </li>
            ))}
            <li className="mt-4 px-6">
              <a 
                href="/admin"
                className="flex items-center justify-center gap-2 bg-[#004a99] dark:bg-blue-600 text-white py-3 rounded-lg font-bold shadow-md active:bg-blue-800 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <User size={20} />
                LOGIN ADMIN
              </a>
            </li>
          </ul>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 p-4 shadow-lg animate-in fade-in duration-200">
          <div className="max-w-3xl mx-auto flex gap-2">
            <input 
              type="text" 
              placeholder="Cari berita..." 
              className="flex-1 border border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-gray-900 dark:text-white rounded px-4 py-2 focus:outline-none focus:border-[#004a99] dark:focus:border-blue-400"
              autoFocus
            />
            <button className="bg-[#004a99] dark:bg-blue-600 text-white px-6 py-2 rounded font-bold">
              CARI
            </button>
            <button 
              className="p-2 text-gray-500 dark:text-gray-400"
              onClick={() => setIsSearchOpen(false)}
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
