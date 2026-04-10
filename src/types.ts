export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  imageUrl: string;
  slug: string;
}

export type NewsCategory = 
  | 'Home'
  | 'Nasional'
  | 'Internasional'
  | 'Ekonomi'
  | 'Olahraga'
  | 'Hiburan'
  | 'Teknologi'
  | 'Gaya Hidup';
