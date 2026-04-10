import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { cn } from '../lib/utils';
import { 
  LayoutDashboard, 
  FileText, 
  Image as ImageIcon, 
  Users, 
  Settings, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle,
  Menu,
  X,
  ChevronRight,
  TrendingUp,
  Eye,
  Upload,
  Calendar,
  User as UserIcon,
  Tag
} from 'lucide-react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

// --- API CONFIG ---
const API_URL = '/api';
const api = axios.create({ baseURL: API_URL });
api.interceptors.request.use(config => {
  const token = localStorage.getItem('admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --- COMPONENTS ---

const LoginPage = ({ onLogin }: { onLogin: (token: string, user: any) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      onLogin(data.token, data.user);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-50 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-md w-full relative">
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100/50 p-10 border border-gray-50">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#004a99] rounded-2xl mb-6 shadow-lg shadow-blue-200">
              <LayoutDashboard size={32} className="text-white" />
            </div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter">
              PNN <span className="text-[#ed1c24]">CMS</span>
            </h1>
            <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mt-2">Admin Portal</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl mb-6 text-xs font-black uppercase tracking-wider flex items-center gap-3 animate-in shake duration-300">
              <XCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-300"
                placeholder="admin@pnn.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Password</label>
              <input 
                type="password" 
                className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-300"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <button 
              disabled={loading}
              className="w-full bg-[#004a99] text-white font-black text-sm uppercase tracking-widest py-5 rounded-2xl hover:bg-blue-800 transition-all shadow-xl shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Authenticating...' : 'Sign In Now'}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-gray-50 text-center">
            <p className="text-xs text-gray-400 font-medium">
              Forgot your password? <span className="text-[#004a99] font-bold cursor-pointer hover:underline">Contact System Admin</span>
            </p>
          </div>
        </div>
        
        <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-8 opacity-50">
          © 2026 PNN Media Group • All Rights Reserved
        </p>
      </div>
    </div>
  );
};

const DashboardHome = () => {
  const [stats, setStats] = useState({ articles: 0, views: 0, users: 0 });
  const [recentArticles, setRecentArticles] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [articles, users] = await Promise.all([
          api.get('/articles'),
          api.get('/users').catch(() => ({ data: [] }))
        ]);
        const totalViews = articles.data.reduce((acc: number, curr: any) => acc + curr.views, 0);
        setStats({ articles: articles.data.length, views: totalViews, users: users.data.length });
        setRecentArticles(articles.data.slice(0, 5));
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Dashboard Overview</h2>
        <div className="flex gap-3">
          <Link to="/articles/new" className="bg-[#004a99] text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-800 transition-colors shadow-sm">
            <Plus size={18} /> New Article
          </Link>
          <Link to="/categories" className="bg-white text-gray-700 border border-gray-200 px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-sm">
            <Tag size={18} /> Add Category
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Articles</p>
              <h3 className="text-4xl font-black text-gray-900 mt-1">{stats.articles}</h3>
            </div>
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><FileText size={28} /></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Views</p>
              <h3 className="text-4xl font-black text-gray-900 mt-1">{stats.views.toLocaleString()}</h3>
            </div>
            <div className="p-4 bg-green-50 text-green-600 rounded-2xl"><Eye size={28} /></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Users</p>
              <h3 className="text-4xl font-black text-gray-900 mt-1">{stats.users}</h3>
            </div>
            <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl"><Users size={28} /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-black text-gray-900 uppercase tracking-tight">Recent Articles</h3>
            <Link to="/articles" className="text-xs font-bold text-[#004a99] hover:underline">VIEW ALL</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Title</th>
                  <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Views</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentArticles.map((article: any) => (
                  <tr key={article.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 line-clamp-1 text-sm">{article.title}</div>
                      <div className="text-[10px] text-gray-400">{new Date(article.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter",
                        article.status === 'published' ? "bg-green-100 text-green-700" : 
                        article.status === 'draft' ? "bg-gray-100 text-gray-600" : "bg-yellow-100 text-yellow-700"
                      )}>
                        {article.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-600">{article.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#004a99] p-6 rounded-2xl text-white shadow-lg shadow-blue-200">
            <h3 className="font-black uppercase tracking-widest text-xs mb-4 opacity-80">Quick Tips</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 text-[10px]">1</div>
                <p>Gunakan gambar berkualitas tinggi untuk meningkatkan engagement pembaca.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 text-[10px]">2</div>
                <p>Pastikan setiap artikel memiliki kategori yang relevan.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 text-[10px]">3</div>
                <p>Periksa kembali ejaan sebelum mempublikasikan artikel.</p>
              </li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-black uppercase tracking-widest text-xs mb-4 text-gray-400">System Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Database</span>
                <span className="flex items-center gap-1.5 text-green-600 font-bold">
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div> Online
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Storage</span>
                <span className="text-gray-900 font-bold">85% Free</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Modal = ({ isOpen, title, message, onConfirm, onCancel }: { isOpen: boolean, title: string, message: string, onConfirm: () => void, onCancel: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 animate-in zoom-in-95 duration-200">
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold text-gray-700 transition-colors">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-bold text-white transition-colors">Confirm</button>
        </div>
      </div>
    </div>
  );
};

const Toast = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={cn(
      "fixed bottom-8 right-8 px-6 py-3 rounded-lg shadow-lg text-white font-bold flex items-center gap-2 animate-in slide-in-from-right-8 duration-300 z-[110]",
      type === 'success' ? "bg-green-600" : "bg-red-600"
    )}>
      {type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
      {message}
    </div>
  );
};

const ArticleList = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const navigate = useNavigate();

  const fetchArticles = async () => {
    try {
      const { data } = await api.get('/articles');
      setArticles(data);
    } catch (err) {
      setToast({ message: 'Failed to fetch articles', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/articles/${deleteId}`);
      setToast({ message: 'Article deleted successfully', type: 'success' });
      fetchArticles();
    } catch (err) {
      setToast({ message: 'Failed to delete article', type: 'error' });
    } finally {
      setDeleteId(null);
    }
  };

  if (loading) return <div className="p-8">Loading articles...</div>;

  return (
    <div className="space-y-6">
      <Modal 
        isOpen={deleteId !== null}
        title="Delete Article"
        message="Are you sure you want to delete this article? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Articles</h2>
        <Link to="/articles/new" className="bg-[#004a99] text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-800">
          <Plus size={20} /> New Article
        </Link>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Title</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Category</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Status</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Views</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {articles.map((article: any) => (
              <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{article.title}</div>
                  <div className="text-xs text-gray-500 mt-1">by {article.author.name}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{article.category.name}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                    article.status === 'published' ? 'bg-green-100 text-green-700' :
                    article.status === 'review' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {article.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{article.views}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-3">
                    <button onClick={() => navigate(`/articles/edit/${article.id}`)} className="text-blue-600 hover:text-blue-800"><Edit size={18} /></button>
                    <button onClick={() => setDeleteId(article.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ArticleEditor = ({ isEdit = false }: { isEdit?: boolean }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [status, setStatus] = useState('draft');
  const [featuredImage, setFeaturedImage] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cats = await api.get('/categories');
        setCategories(cats.data);
        
        if (isEdit && id) {
          const { data } = await api.get(`/articles/${id}`); 
          const all = await api.get('/articles');
          const article = all.data.find((a: any) => a.id === parseInt(id));
          if (article) {
            setTitle(article.title);
            setContent(article.content);
            setExcerpt(article.excerpt || '');
            setCategoryId(article.categoryId.toString());
            setStatus(article.status);
            setFeaturedImage(article.featuredImage || '');
          }
        }
      } catch (err) {
        setToast({ message: 'Error fetching data', type: 'error' });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [isEdit, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { title, content, excerpt, categoryId, status, featuredImage };
    try {
      if (isEdit && id) {
        await api.put(`/articles/${id}`, payload);
      } else {
        await api.post('/articles', payload);
      }
      setToast({ message: 'Article saved successfully', type: 'success' });
      setTimeout(() => navigate('/articles'), 1000);
    } catch (err) {
      setToast({ message: 'Error saving article', type: 'error' });
    }
  };

  if (loading) return <div className="p-8">Loading editor...</div>;

  return (
    <div className="space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">
          {isEdit ? 'Edit Article' : 'Create New Article'}
        </h2>
        <div className="flex gap-3">
          <button 
            type="button" 
            onClick={() => setShowPreview(!showPreview)}
            className="bg-white text-gray-700 border border-gray-200 px-6 py-2 rounded-lg font-bold hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            {showPreview ? <Edit size={18} /> : <Eye size={18} />}
            {showPreview ? 'Back to Editor' : 'Live Preview'}
          </button>
          <button 
            onClick={handleSubmit}
            className="bg-[#004a99] text-white px-8 py-2 rounded-lg font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-100"
          >
            SAVE CHANGES
          </button>
        </div>
      </div>

      {showPreview ? (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-300">
          <span className="text-[#ed1c24] font-black uppercase tracking-widest text-[10px] mb-4 block">
            {categories.find((c: any) => c.id === parseInt(categoryId))?.name || 'Uncategorized'}
          </span>
          <h1 className="text-4xl font-black text-gray-900 leading-tight mb-6">{title || 'Untitled Article'}</h1>
          {featuredImage && (
            <img src={featuredImage} alt="Preview" className="w-full h-[400px] object-cover rounded-xl mb-8 shadow-lg" />
          )}
          <div className="prose prose-lg max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: content }}></div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Article Title</label>
                <input 
                  className="w-full border-b-2 border-gray-100 py-3 text-2xl font-bold outline-none focus:border-[#004a99] transition-colors placeholder:text-gray-200"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Enter a catchy title..."
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Content Body</label>
                <div className="h-[500px] mb-12">
                  <ReactQuill theme="snow" value={content} onChange={setContent} className="h-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
              <h3 className="font-black text-gray-900 uppercase tracking-tight text-sm border-b border-gray-50 pb-4">Publishing Settings</h3>
              
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Category</label>
                <select 
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={categoryId}
                  onChange={e => setCategoryId(e.target.value)}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((cat: any) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Status</label>
                <select 
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                >
                  <option value="draft">Draft</option>
                  <option value="review">Submit for Review</option>
                  <option value="published">Published</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Featured Image URL</label>
                <input 
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={featuredImage}
                  onChange={e => setFeaturedImage(e.target.value)}
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Short Excerpt</label>
                <textarea 
                  className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all h-32 resize-none"
                  value={excerpt}
                  onChange={e => setExcerpt(e.target.value)}
                  placeholder="Write a brief summary..."
                />
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <h4 className="text-blue-800 font-black uppercase tracking-widest text-[10px] mb-2">SEO Preview</h4>
              <p className="text-blue-600 text-xs leading-relaxed">
                {title ? title : 'Your article title will appear here in search results.'}
              </p>
              <p className="text-green-600 text-[10px] mt-1 truncate">
                {window.location.origin}/news/{title.toLowerCase().replace(/ /g, '-')}
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

const MediaLibrary = () => {
  const [media, setMedia] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const fetchMedia = async () => {
    try {
      const { data } = await api.get('/media');
      setMedia(data);
    } catch (err) {
      setToast({ message: 'Failed to fetch media', type: 'error' });
    }
  };

  useEffect(() => { fetchMedia(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', e.target.files[0]);
    try {
      await api.post('/media/upload', formData);
      setToast({ message: 'Upload successful', type: 'success' });
      fetchMedia();
    } catch (err) {
      setToast({ message: 'Upload failed', type: 'error' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Media Library</h2>
        <label className="bg-[#004a99] text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-800 cursor-pointer transition-all shadow-lg shadow-blue-100">
          <Upload size={20} /> {uploading ? 'Uploading...' : 'Upload New File'}
          <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {media.map((item: any) => (
          <div key={item.id} className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm group relative hover:shadow-md transition-all">
            <div className="aspect-square overflow-hidden rounded-xl bg-gray-50">
              <img src={item.path} alt={item.filename} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="mt-3">
              <div className="text-[10px] font-bold text-gray-900 truncate">{item.filename}</div>
              <div className="text-[9px] text-gray-400 uppercase font-black tracking-widest mt-0.5">
                {item.mimetype.split('/')[1]} • {(item.size / 1024).toFixed(1)} KB
              </div>
            </div>
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl p-4">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.origin + item.path);
                  setToast({ message: 'URL copied to clipboard', type: 'success' });
                }}
                className="bg-white text-[#004a99] text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors shadow-xl"
              >
                Copy URL
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'author' });
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (err) {
      setToast({ message: 'Failed to fetch users', type: 'error' });
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/users', formData);
      setToast({ message: 'User created successfully', type: 'success' });
      setShowAdd(false);
      setFormData({ name: '', email: '', password: '', role: 'author' });
      fetchUsers();
    } catch (err) {
      setToast({ message: 'Error creating user', type: 'error' });
    }
  };

  return (
    <div className="space-y-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">User Management</h2>
        <button 
          onClick={() => setShowAdd(true)} 
          className="bg-[#004a99] text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg shadow-blue-100"
        >
          <Plus size={20} /> Add User
        </button>
      </div>

      {showAdd && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300 max-w-2xl">
          <h3 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-6 border-b border-gray-50 pb-4">Create New User</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
              <input 
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
              <input 
                type="email"
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Password</label>
              <input 
                type="password"
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Role</label>
              <select 
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={formData.role}
                onChange={e => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="admin">Administrator</option>
                <option value="editor">Editor</option>
                <option value="author">Author</option>
              </select>
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="bg-[#004a99] text-white px-8 py-2 rounded-xl font-bold hover:bg-blue-800 transition-colors shadow-lg shadow-blue-100">Create User</button>
              <button type="button" onClick={() => setShowAdd(false)} className="bg-gray-100 text-gray-600 px-8 py-2 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 border-b border-gray-50">
            <tr>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">User</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Role</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((u: any) => (
              <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
                      {u.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm">{u.name}</div>
                      <div className="text-[10px] text-gray-400">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter",
                    u.role === 'admin' ? "bg-purple-100 text-purple-700" : 
                    u.role === 'editor' ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"
                  )}>
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs text-gray-500 font-medium">{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (err) {
      setToast({ message: 'Failed to fetch categories', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, { name });
        setToast({ message: 'Category updated successfully', type: 'success' });
      } else {
        await api.post('/categories', { name });
        setToast({ message: 'Category created successfully', type: 'success' });
      }
      setName('');
      setShowAdd(false);
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      setToast({ message: 'Failed to save category', type: 'error' });
    }
  };

  const handleEdit = (cat: any) => {
    setName(cat.name);
    setEditingId(cat.id);
    setShowAdd(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/categories/${deleteId}`);
      setToast({ message: 'Category deleted successfully', type: 'success' });
      fetchCategories();
    } catch (err) {
      setToast({ message: 'Failed to delete category', type: 'error' });
    } finally {
      setDeleteId(null);
    }
  };

  if (loading) return <div>Loading categories...</div>;

  return (
    <div className="space-y-8">
      <Modal 
        isOpen={deleteId !== null}
        title="Delete Category"
        message="Are you sure you want to delete this category? Articles in this category might become uncategorized."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Category Management</h2>
        <button 
          onClick={() => { setShowAdd(true); setEditingId(null); setName(''); }}
          className="bg-[#004a99] text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-800 transition-all shadow-lg shadow-blue-100"
        >
          <Plus size={20} /> Add Category
        </button>
      </div>

      {showAdd && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300 max-w-xl">
          <h3 className="font-black text-gray-900 uppercase tracking-widest text-xs mb-6 border-b border-gray-50 pb-4">
            {editingId ? 'Edit Category' : 'Create New Category'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Category Name</label>
              <input 
                type="text" 
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Politik, Olahraga..."
                required
              />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="bg-[#004a99] text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-800 transition-colors">
                {editingId ? 'Update Category' : 'Create Category'}
              </button>
              <button type="button" onClick={() => setShowAdd(false)} className="bg-gray-100 text-gray-600 px-6 py-2 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 border-b border-gray-50">
            <tr>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Name</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Slug</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {categories.map((cat: any) => (
              <tr key={cat.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-gray-900">{cat.name}</div>
                </td>
                <td className="px-6 py-4">
                  <code className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-500 font-bold">{cat.slug}</code>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleEdit(cat)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit size={18} /></button>
                    <button onClick={() => setDeleteId(cat.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminLayout = ({ user, onLogout, children }: { user: any, onLogout: () => void, children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = window.location.pathname;

  const NavLink = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
    const isActive = location === `/admin${to === '/' ? '' : to}`;
    return (
      <Link 
        to={to} 
        className={cn(
          "flex items-center gap-4 p-3.5 rounded-2xl transition-all duration-300 group",
          isActive 
            ? "bg-white text-[#004a99] shadow-lg shadow-blue-900/20 font-bold" 
            : "text-blue-100 hover:bg-blue-800/50"
        )}
      >
        <Icon size={22} className={cn(isActive ? "text-[#004a99]" : "text-blue-300 group-hover:text-white")} />
        {isSidebarOpen && <span className="tracking-tight">{label}</span>}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-[#004a99] text-white transition-all duration-500 ease-in-out flex flex-col relative z-20 shadow-2xl shadow-blue-900/50",
        isSidebarOpen ? 'w-72' : 'w-24'
      )}>
        <div className="p-8 flex items-center justify-between">
          {isSidebarOpen ? (
            <h1 className="text-2xl font-black tracking-tighter animate-in fade-in slide-in-from-left-4 duration-500">
              PNN <span className="text-[#ed1c24]">CMS</span>
            </h1>
          ) : (
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mx-auto">
              <span className="text-[#004a99] font-black text-xl">P</span>
            </div>
          )}
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          <NavLink to="/" icon={LayoutDashboard} label="Dashboard" />
          <NavLink to="/articles" icon={FileText} label="Articles" />
          <NavLink to="/media" icon={ImageIcon} label="Media Library" />
          <NavLink to="/categories" icon={Tag} label="Categories" />
          {user.role === 'admin' && (
            <NavLink to="/users" icon={Users} label="User Management" />
          )}
        </nav>

        <div className="p-6 border-t border-blue-800/50 bg-blue-900/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center font-black text-white shadow-lg">
              {user.name[0]}
            </div>
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden animate-in fade-in duration-500">
                <p className="text-sm font-black truncate leading-tight">{user.name}</p>
                <p className="text-[10px] text-blue-300 uppercase font-black tracking-widest mt-0.5">{user.role}</p>
              </div>
            )}
            <button 
              onClick={onLogout} 
              className="p-2.5 hover:bg-red-500/20 hover:text-red-300 rounded-xl transition-colors text-blue-300"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 shrink-0">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
            className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Server Status</p>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-gray-700">Operational</span>
              </div>
            </div>
            <div className="h-8 w-px bg-gray-100"></div>
            <button className="text-xs font-black text-[#004a99] uppercase tracking-widest hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors">
              View Site
            </button>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default function AdminApp() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('admin_token');
      if (token) {
        try {
          const { data } = await api.get('/auth/me');
          setUser(data);
        } catch (err) {
          localStorage.removeItem('admin_token');
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const handleLogin = (token: string, user: any) => {
    localStorage.setItem('admin_token', token);
    setUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setUser(null);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user) return <LoginPage onLogin={handleLogin} />;

  return (
    <BrowserRouter basename="/admin">
      <AdminLayout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/articles" element={<ArticleList />} />
          <Route path="/articles/new" element={<ArticleEditor />} />
          <Route path="/articles/edit/:id" element={<ArticleEditor isEdit />} />
          <Route path="/media" element={<MediaLibrary />} />
          <Route path="/categories" element={<CategoryManagement />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AdminLayout>
    </BrowserRouter>
  );
}
