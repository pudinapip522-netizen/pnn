import React, { useState } from 'react';
import { Search, Menu, X, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '../lib/utils';

const CATEGORIES = [
  'Home', 'Nasional', 'Internasional', 'Ekonomi', 'Olahraga', 'Hiburan', 'Teknologi', 'Gaya Hidup'
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const currentDate = format(new Date(), 'EEEE, d MMMM yyyy', { locale: id });

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="hidden md:flex bg-gray-100 py-1 px-4 justify-between items-center text-[11px] text-gray-600">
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
          className="md:hidden p-2 text-gray-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="flex-1 flex justify-center md:justify-start">
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-[#004a99]">
            PNN <span className="text-[#ed1c24]">NEWS</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="p-2 text-gray-700 hover:text-[#004a99]"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search size={22} />
          </button>
          <button className="hidden md:block bg-[#004a99] text-white px-4 py-1.5 rounded text-sm font-semibold hover:bg-blue-800 transition-colors">
            LOGIN
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:block border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-6 overflow-x-auto no-scrollbar py-3">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <a 
                  href={`#${cat.toLowerCase()}`} 
                  className="text-sm font-bold text-gray-800 hover:text-[#004a99] whitespace-nowrap uppercase tracking-wide"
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
        <div className="md:hidden bg-white border-t border-gray-200 absolute w-full left-0 shadow-xl animate-in slide-in-from-top duration-300">
          <ul className="py-4">
            {CATEGORIES.map((cat) => (
              <li key={cat} className="border-b border-gray-50 last:border-0">
                <a 
                  href={`#${cat.toLowerCase()}`}
                  className="block px-6 py-3 text-base font-bold text-gray-800 hover:bg-gray-50 uppercase"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {cat}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-200 p-4 shadow-lg animate-in fade-in duration-200">
          <div className="max-w-3xl mx-auto flex gap-2">
            <input 
              type="text" 
              placeholder="Cari berita..." 
              className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#004a99]"
              autoFocus
            />
            <button className="bg-[#004a99] text-white px-6 py-2 rounded font-bold">
              CARI
            </button>
            <button 
              className="p-2 text-gray-500"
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
