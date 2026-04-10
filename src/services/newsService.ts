import { NewsArticle } from '../types';
import axios from 'axios';

const API_URL = '/api';

export const fetchArticles = async (params?: { status?: string; categoryId?: number; authorId?: number }) => {
  try {
    const { data } = await axios.get(`${API_URL}/articles`, { params });
    
    if (!Array.isArray(data)) {
      console.error('API returned non-array data:', data);
      return MOCK_NEWS;
    }

    // Map backend Article to frontend NewsArticle type if necessary
    return data.map((article: any) => ({
      id: article.id.toString(),
      title: article.title,
      summary: article.excerpt || '',
      content: article.content,
      category: article.category.name,
      author: article.author.name,
      publishedAt: article.publishedAt || article.createdAt,
      imageUrl: article.featuredImage || `https://picsum.photos/seed/${article.slug}/800/450`,
      slug: article.slug
    })) as NewsArticle[];
  } catch (error) {
    console.error('Error fetching articles:', error);
    return MOCK_NEWS;
  }
};

export const fetchArticleBySlug = async (slug: string) => {
  try {
    const { data } = await axios.get(`${API_URL}/articles/${slug}`);
    return {
      id: data.id.toString(),
      title: data.title,
      summary: data.excerpt || '',
      content: data.content,
      category: data.category.name,
      author: data.author.name,
      publishedAt: data.publishedAt || data.createdAt,
      imageUrl: data.featuredImage || `https://picsum.photos/seed/${data.slug}/800/450`,
      slug: data.slug
    } as NewsArticle;
  } catch (error) {
    console.error('Error fetching article by slug:', error);
    return MOCK_NEWS.find(a => a.slug === slug) || null;
  }
};

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'Pemerintah Umumkan Kebijakan Ekonomi Baru untuk Tahun 2026',
    summary: 'Menteri Keuangan memaparkan strategi fiskal baru untuk menjaga stabilitas ekonomi nasional di tengah tantangan global.',
    content: 'Jakarta - Pemerintah melalui Kementerian Keuangan resmi mengumumkan paket kebijakan ekonomi baru yang akan mulai diimplementasikan pada kuartal kedua tahun 2026. Kebijakan ini fokus pada penguatan sektor UMKM dan digitalisasi ekonomi...',
    category: 'Ekonomi',
    author: 'Budi Santoso',
    publishedAt: new Date().toISOString(),
    imageUrl: 'https://picsum.photos/seed/ekonomi/800/450',
    slug: 'kebijakan-ekonomi-baru-2026'
  },
  {
    id: '2',
    title: 'Timnas Indonesia Siap Hadapi Laga Krusial di Kualifikasi Piala Dunia',
    summary: 'Pelatih kepala optimis skuad Garuda mampu meraih poin penuh dalam pertandingan kandang mendatang.',
    content: 'Jakarta - Persiapan Tim Nasional Indonesia menjelang laga kualifikasi Piala Dunia semakin intensif. Pelatih Shin Tae-yong menyatakan bahwa kondisi fisik dan mental para pemain berada dalam level terbaik...',
    category: 'Olahraga',
    author: 'Andi Wijaya',
    publishedAt: new Date().toISOString(),
    imageUrl: 'https://picsum.photos/seed/sepakbola/800/450',
    slug: 'timnas-indonesia-kualifikasi-piala-dunia'
  },
  {
    id: '3',
    title: 'Inovasi Teknologi AI Buatan Anak Bangsa Mendunia',
    summary: 'Startup asal Bandung berhasil mengembangkan platform AI yang kini digunakan oleh berbagai perusahaan multinasional.',
    content: 'Bandung - Sebuah startup teknologi yang berbasis di Bandung kembali mengharumkan nama Indonesia di kancah internasional. Inovasi mereka dalam bidang kecerdasan buatan (AI) mendapat pengakuan luas...',
    category: 'Teknologi',
    author: 'Siti Aminah',
    publishedAt: new Date().toISOString(),
    imageUrl: 'https://picsum.photos/seed/tech/800/450',
    slug: 'inovasi-ai-anak-bangsa'
  },
  {
    id: '4',
    title: 'Konser Musik Internasional Akan Digelar di Jakarta Bulan Depan',
    summary: 'Deretan artis papan atas dunia dipastikan hadir dalam festival musik terbesar tahun ini.',
    content: 'Jakarta - Kabar gembira bagi para pecinta musik di tanah air. Promotor resmi mengumumkan jadwal konser musik internasional yang akan menghadirkan berbagai musisi ternama dari berbagai genre...',
    category: 'Hiburan',
    author: 'Rina Kartika',
    publishedAt: new Date().toISOString(),
    imageUrl: 'https://picsum.photos/seed/music/800/450',
    slug: 'konser-musik-jakarta'
  },
  {
    id: '5',
    title: 'Perkembangan Infrastruktur di Ibu Kota Nusantara Terus Dikebut',
    summary: 'Pemerintah menargetkan penyelesaian tahap awal pembangunan IKN pada akhir tahun ini.',
    content: 'Penajam Paser Utara - Pembangunan infrastruktur dasar di Ibu Kota Nusantara (IKN) menunjukkan progres yang signifikan. Berbagai fasilitas publik mulai dari perkantoran hingga hunian pekerja terus dibangun...',
    category: 'Nasional',
    author: 'Dedi Kusnadi',
    publishedAt: new Date().toISOString(),
    imageUrl: 'https://picsum.photos/seed/ikn/800/450',
    slug: 'perkembangan-ikn-terbaru'
  },
  {
    id: '6',
    title: 'Krisis Iklim Global: Kesepakatan Baru Dicapai di KTT Lingkungan',
    summary: 'Negara-negara dunia sepakat untuk mempercepat transisi energi bersih guna menekan emisi karbon.',
    content: 'Jenewa - Konferensi Tingkat Tinggi (KTT) Lingkungan Hidup yang baru saja berakhir di Jenewa menghasilkan kesepakatan bersejarah. Para pemimpin dunia berkomitmen untuk mengalokasikan dana lebih besar...',
    category: 'Internasional',
    author: 'Lia Safitri',
    publishedAt: new Date().toISOString(),
    imageUrl: 'https://picsum.photos/seed/climate/800/450',
    slug: 'krisis-iklim-global-ktt'
  }
];
