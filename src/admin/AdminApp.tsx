import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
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
  User as UserIcon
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      onLogin(data.token, data.user);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-[#004a99]">PNN <span className="text-[#ed1c24]">CMS</span></h1>
          <p className="text-gray-500 mt-2">Headless Content Management System</p>
        </div>
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm font-medium">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button className="w-full bg-[#004a99] text-white font-bold py-3 rounded-lg hover:bg-blue-800 transition-colors">
            SIGN IN
          </button>
        </form>
      </div>
    </div>
  );
};

const DashboardHome = () => {
  const [stats, setStats] = useState({ articles: 0, views: 0, users: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [articles, users] = await Promise.all([
          api.get('/articles'),
          api.get('/users').catch(() => ({ data: [] }))
        ]);
        const totalViews = articles.data.reduce((acc: number, curr: any) => acc + curr.views, 0);
        setStats({ articles: articles.data.length, views: totalViews, users: users.data.length });
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Articles</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.articles}</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><FileText size={24} /></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Views</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.views}</h3>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-lg"><Eye size={24} /></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Active Users</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-1">{stats.users}</h3>
            </div>
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><Users size={24} /></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ArticleList = () => {
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();

  const fetchArticles = async () => {
    const { data } = await api.get('/articles');
    setArticles(data);
  };

  useEffect(() => { fetchArticles(); }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      await api.delete(`/articles/${id}`);
      fetchArticles();
    }
  };

  return (
    <div className="space-y-6">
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
                    <button onClick={() => handleDelete(article.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cats = await api.get('/categories');
        setCategories(cats.data);
        
        if (isEdit && id) {
          const { data } = await api.get(`/articles/${id}`); // We need a get by ID endpoint or use slug
          // For now, let's assume we can fetch by ID or slug. 
          // Our server has get by slug. Let's fetch all and find for demo or add get by ID.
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
        console.error('Error fetching data:', err);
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
      navigate('/articles');
    } catch (err) {
      alert('Error saving article');
    }
  };

  if (loading) return <div className="p-8">Loading editor...</div>;

  return (
    <div className="space-y-6 max-w-4xl">
      <h2 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Article' : 'New Article'}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
            <input 
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
              <select 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                value={categoryId}
                onChange={e => setCategoryId(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat: any) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Status</label>
              <select 
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                value={status}
                onChange={e => setStatus(e.target.value)}
              >
                <option value="draft">Draft</option>
                <option value="review">Submit for Review</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Featured Image URL</label>
            <input 
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              value={featuredImage}
              onChange={e => setFeaturedImage(e.target.value)}
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Excerpt</label>
            <textarea 
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 h-20"
              value={excerpt}
              onChange={e => setExcerpt(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Content</label>
            <div className="h-80 mb-12">
              <ReactQuill theme="snow" value={content} onChange={setContent} className="h-full" />
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <button type="submit" className="bg-[#004a99] text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-800">SAVE ARTICLE</button>
          <button type="button" onClick={() => navigate('/articles')} className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-300">CANCEL</button>
        </div>
      </form>
    </div>
  );
};

const MediaLibrary = () => {
  const [media, setMedia] = useState([]);
  const [uploading, setUploading] = useState(false);

  const fetchMedia = async () => {
    const { data } = await api.get('/media');
    setMedia(data);
  };

  useEffect(() => { fetchMedia(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', e.target.files[0]);
    try {
      await api.post('/media/upload', formData);
      fetchMedia();
    } catch (err) {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Media Library</h2>
        <label className="bg-[#004a99] text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-800 cursor-pointer">
          <Upload size={20} /> {uploading ? 'Uploading...' : 'Upload File'}
          <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
        </label>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {media.map((item: any) => (
          <div key={item.id} className="bg-white p-2 rounded-lg border border-gray-200 group relative">
            <img src={item.path} alt={item.filename} className="w-full h-32 object-cover rounded" />
            <div className="mt-2 text-[10px] text-gray-500 truncate">{item.filename}</div>
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.origin + item.path);
                  alert('URL copied to clipboard');
                }}
                className="bg-white text-xs font-bold px-2 py-1 rounded"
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

  const fetchUsers = async () => {
    const { data } = await api.get('/users');
    setUsers(data);
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/users', formData);
      setShowAdd(false);
      setFormData({ name: '', email: '', password: '', role: 'author' });
      fetchUsers();
    } catch (err) {
      alert('Error creating user');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">User Management</h2>
        <button onClick={() => setShowAdd(true)} className="bg-[#004a99] text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-800">
          <Plus size={20} /> Add User
        </button>
      </div>

      {showAdd && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-md">
          <h3 className="font-bold mb-4">Add New User</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input placeholder="Name" className="w-full border p-2 rounded" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            <input placeholder="Email" type="email" className="w-full border p-2 rounded" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            <input placeholder="Password" type="password" className="w-full border p-2 rounded" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
            <select className="w-full border p-2 rounded" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="author">Author</option>
            </select>
            <div className="flex gap-2">
              <button type="submit" className="bg-[#004a99] text-white px-4 py-2 rounded font-bold">Create</button>
              <button type="button" onClick={() => setShowAdd(false)} className="bg-gray-200 px-4 py-2 rounded font-bold">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Name</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Email</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Role</th>
              <th className="px-6 py-4 text-sm font-bold text-gray-600">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u: any) => (
              <tr key={u.id}>
                <td className="px-6 py-4 font-medium">{u.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-[10px] font-bold uppercase">{u.role}</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{new Date(u.createdAt).toLocaleDateString()}</td>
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

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-[#004a99] text-white transition-all duration-300 flex flex-col`}>
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && <h1 className="text-xl font-black tracking-tighter">PNN <span className="text-[#ed1c24]">CMS</span></h1>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-blue-800 rounded">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          <Link to="/" className="flex items-center gap-4 p-3 hover:bg-blue-800 rounded-lg transition-colors">
            <LayoutDashboard size={22} /> {isSidebarOpen && <span>Dashboard</span>}
          </Link>
          <Link to="/articles" className="flex items-center gap-4 p-3 hover:bg-blue-800 rounded-lg transition-colors">
            <FileText size={22} /> {isSidebarOpen && <span>Articles</span>}
          </Link>
          <Link to="/media" className="flex items-center gap-4 p-3 hover:bg-blue-800 rounded-lg transition-colors">
            <ImageIcon size={22} /> {isSidebarOpen && <span>Media Library</span>}
          </Link>
          {user.role === 'admin' && (
            <Link to="/users" className="flex items-center gap-4 p-3 hover:bg-blue-800 rounded-lg transition-colors">
              <Users size={22} /> {isSidebarOpen && <span>User Management</span>}
            </Link>
          )}
        </nav>

        <div className="p-4 border-t border-blue-800">
          <div className="flex items-center gap-3 p-3">
            <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center font-bold">{user.name[0]}</div>
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-bold truncate">{user.name}</p>
                <p className="text-xs text-blue-300 uppercase">{user.role}</p>
              </div>
            )}
            <button onClick={onLogout} className="p-2 hover:bg-blue-800 rounded text-red-300"><LogOut size={20} /></button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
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
          <Route path="/users" element={<UserManagement />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AdminLayout>
    </BrowserRouter>
  );
}
