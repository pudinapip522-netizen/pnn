import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-3xl font-black tracking-tighter mb-4">
              PNN <span className="text-[#ed1c24]">NEWS</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              PNN NEWS adalah portal berita independen yang menyajikan informasi terkini dari seluruh penjuru Indonesia dan dunia. Kami berkomitmen memberikan berita yang akurat, tajam, dan terpercaya.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 border-l-4 border-[#ed1c24] pl-3">KATEGORI</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Nasional</a></li>
              <li><a href="#" className="hover:text-white">Internasional</a></li>
              <li><a href="#" className="hover:text-white">Ekonomi</a></li>
              <li><a href="#" className="hover:text-white">Olahraga</a></li>
              <li><a href="#" className="hover:text-white">Hiburan</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 border-l-4 border-[#ed1c24] pl-3">TENTANG KAMI</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Profil</a></li>
              <li><a href="#" className="hover:text-white">Redaksi</a></li>
              <li><a href="#" className="hover:text-white">Pedoman Media Siber</a></li>
              <li><a href="#" className="hover:text-white">Kontak</a></li>
              <li><a href="#" className="hover:text-white">Karir</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 border-l-4 border-[#ed1c24] pl-3">NEWSLETTER</h3>
            <p className="text-sm text-gray-400 mb-4">Dapatkan berita terpopuler setiap hari langsung di email Anda.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Anda" 
                className="bg-gray-800 border-none rounded-l px-4 py-2 text-sm w-full focus:ring-1 focus:ring-[#ed1c24]"
              />
              <button className="bg-[#ed1c24] px-4 py-2 rounded-r text-sm font-bold hover:bg-red-700 transition-colors">
                DAFTAR
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2026 PNN NEWS. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
