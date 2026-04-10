import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Calendar, Info, Users, Share2 } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function Footer() {
  const currentDate = format(new Date(), 'EEEE, d MMMM yyyy', { locale: id });

  return (
    <footer className="bg-white dark:bg-black text-gray-900 dark:text-white pt-6 pb-4 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-3">
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col mb-1">
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-[#ed1c24] rounded-sm flex items-center justify-center">
                  <span className="text-white font-black text-[10px] tracking-tighter">P</span>
                </div>
                <h2 className="text-sm font-black tracking-tighter text-[#004a99] dark:text-blue-400">
                  PNN <span className="text-[#ed1c24]">NEWS</span>
                </h2>
              </div>
              <p className="text-[6px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.1em] mt-0 ml-0.5 leading-none">
                Poros Narasi Nusantara
              </p>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-[9px] leading-tight mb-1.5 opacity-70">
              PNN NEWS adalah portal berita independen yang menyajikan informasi terkini dari seluruh penjuru Indonesia dan dunia.
            </p>
            <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500">
              <Facebook size={10} className="hover:text-[#004a99] dark:hover:text-white cursor-pointer transition-colors" />
              <Twitter size={10} className="hover:text-[#004a99] dark:hover:text-white cursor-pointer transition-colors" />
              <Instagram size={10} className="hover:text-[#004a99] dark:hover:text-white cursor-pointer transition-colors" />
              <Youtube size={10} className="hover:text-[#004a99] dark:hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-0 col-span-1 md:col-span-2">
            <div>
              <h3 className="font-bold text-[9px] mb-1 border-l-2 border-[#ed1c24] pl-1.5 uppercase tracking-wider text-gray-900 dark:text-white">Kategori</h3>
              <ul className="grid grid-cols-1 gap-0.5 text-[8px] text-gray-500 dark:text-gray-400">
                <li><a href="#" className="hover:text-[#004a99] dark:hover:text-white">Nasional</a></li>
                <li><a href="#" className="hover:text-[#004a99] dark:hover:text-white">Internasional</a></li>
                <li><a href="#" className="hover:text-[#004a99] dark:hover:text-white">Ekonomi</a></li>
                <li><a href="#" className="hover:text-[#004a99] dark:hover:text-white">Olahraga</a></li>
              </ul>
            </div>

            <div className="md:mt-2">
              <h3 className="font-bold text-[9px] mb-1 border-l-2 border-[#ed1c24] pl-1.5 uppercase tracking-wider text-gray-900 dark:text-white">Tentang Kami</h3>
              <ul className="grid grid-cols-1 gap-0.5 text-[8px] text-gray-500 dark:text-gray-400">
                <li><a href="#" className="hover:text-[#004a99] dark:hover:text-white">Profil</a></li>
                <li><a href="#" className="hover:text-[#004a99] dark:hover:text-white">Redaksi</a></li>
                <li><a href="#" className="hover:text-[#004a99] dark:hover:text-white">Kontak</a></li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[9px] mb-1 border-l-2 border-[#ed1c24] pl-1.5 uppercase tracking-wider text-gray-900 dark:text-white">Newsletter</h3>
            <p className="text-[8px] text-gray-500 dark:text-gray-400 mb-1">Berita terpopuler setiap hari.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-l px-2 py-0.5 text-[8px] w-full focus:ring-1 focus:ring-[#ed1c24] text-gray-900 dark:text-white"
              />
              <button className="bg-[#ed1c24] px-2 py-0.5 rounded-r text-[8px] font-bold hover:bg-red-700 transition-colors text-white">
                OK
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Specific Footer Info */}
        <div className="md:hidden border-t border-gray-100 dark:border-gray-800 py-3 grid grid-cols-2 gap-1.5">
          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Calendar size={10} className="text-[#ed1c24]" />
            <span className="text-[8px] font-bold uppercase">{currentDate}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Info size={10} className="text-[#ed1c24]" />
            <a href="#" className="text-[8px] font-bold uppercase">Tentang</a>
          </div>
          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Users size={10} className="text-[#ed1c24]" />
            <a href="#" className="text-[8px] font-bold uppercase">Redaksi</a>
          </div>
          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Share2 size={10} className="text-[#ed1c24]" />
            <div className="flex gap-1">
              <Facebook size={8} />
              <Twitter size={8} />
              <Instagram size={8} />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 pt-3 flex flex-col md:flex-row justify-between items-center gap-1.5">
          <p className="text-[8px] text-gray-400 dark:text-gray-500">
            © 2026 PNN NEWS. Poros Narasi Nusantara.
          </p>
          <div className="flex gap-3 text-[8px] text-gray-400 dark:text-gray-500">
            <a href="#" className="hover:text-[#004a99] dark:hover:text-white">Privacy</a>
            <a href="#" className="hover:text-[#004a99] dark:hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
