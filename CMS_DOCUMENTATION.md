# PNN NEWS Headless CMS Documentation

CMS ini adalah backend service mandiri untuk mengelola konten berita PNN NEWS.

## 🚀 Cara Menjalankan
1. CMS sudah terintegrasi ke dalam server utama.
2. Akses Dashboard Admin di: `http://localhost:3000/admin`
3. Login Default:
   - **Email:** `admin@pnn.com`
   - **Password:** `admin123`

## 🛠️ Spesifikasi Teknis
- **Backend:** Node.js + Express.js
- **Database:** SQLite (via Prisma ORM)
- **Auth:** JWT + Bcrypt
- **Admin UI:** React + Tailwind CSS + Lucide Icons

## 🔌 API Endpoints (Headless)

### Authentication
- `POST /api/auth/login` - Login untuk mendapatkan JWT token.
- `GET /api/auth/me` - Mendapatkan info user yang sedang login.

### Articles
- `GET /api/articles` - Ambil semua artikel (mendukung filter `status`, `category`).
- `GET /api/articles/:slug` - Ambil detail artikel berdasarkan slug.
- `POST /api/articles` - Buat artikel baru (Auth required).
- `PUT /api/articles/:id` - Update artikel (Auth required).
- `DELETE /api/articles/:id` - Hapus artikel (Admin/Editor only).

### Categories & Tags
- `GET /api/categories` - List kategori.
- `GET /api/tags` - List tags.

### Media
- `POST /api/media/upload` - Upload file (Auth required).
- `GET /api/media` - List media library.

## 🔗 Contoh Integrasi Frontend (Fetch API)

Frontend dapat mengambil data dari CMS tanpa mengubah struktur kode yang ada. Cukup ganti mock data dengan fetch call.

### 1. Mengambil Daftar Artikel
```javascript
const fetchArticles = async () => {
  try {
    const response = await fetch('/api/articles?status=published');
    const articles = await response.json();
    return articles;
  } catch (error) {
    console.error('Error fetching articles:', error);
  }
};
```

### 2. Mengambil Detail Artikel
```javascript
const fetchArticleDetail = async (slug) => {
  try {
    const response = await fetch(`/api/articles/${slug}`);
    const article = await response.json();
    return article;
  } catch (error) {
    console.error('Error fetching article detail:', error);
  }
};
```

## 🗄️ Struktur Database (SQL)
Database menggunakan SQLite (`prisma/dev.db`). Tabel utama:
- `User`: Pengelola konten (Admin, Editor, Author).
- `Article`: Data berita/artikel.
- `Category`: Kategori berita.
- `Tag`: Label artikel.
- `Media`: Metadata file yang diupload.

---
*Dibuat secara profesional untuk PNN NEWS.*
