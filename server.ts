import express from 'express';
import { createServer as createViteServer } from 'vite';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-change-me-in-production';
const PORT = 3000;

if (!process.env.JWT_SECRET) {
  console.warn('⚠️ WARNING: JWT_SECRET is not defined in .env. Using default insecure secret.');
}

if (!process.env.DATABASE_URL) {
  console.warn('⚠️ WARNING: DATABASE_URL is not defined in .env. Prisma will use the default URL from schema.prisma.');
}

// Multer setup for media uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = './uploads/media';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use(cors());
  app.use('/uploads', express.static('uploads'));

  // --- MIDDLEWARES ---
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ message: 'Invalid token' });
    }
  };

  const authorize = (roles: string[]) => (req: any, res: any, next: any) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };

  // --- AUTH ROUTES ---
  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });

  app.get('/api/auth/me', authenticate, async (req: any, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  });

  // --- ARTICLE ROUTES ---
  app.get('/api/articles', async (req, res) => {
    try {
      const { status, category, authorId } = req.query;
      const articles = await prisma.article.findMany({
        where: {
          status: status as string || undefined,
          categoryId: category ? parseInt(category as string) : undefined,
          authorId: authorId ? parseInt(authorId as string) : undefined,
        },
        include: { author: { select: { name: true } }, category: true, tags: true },
        orderBy: { createdAt: 'desc' }
      });
      res.json(articles);
    } catch (err) {
      console.error('Error fetching articles:', err);
      res.status(500).json({ message: 'Internal server error', error: String(err) });
    }
  });

  app.get('/api/articles/:slug', async (req, res) => {
    try {
      const article = await prisma.article.findUnique({
        where: { slug: req.params.slug },
        include: { author: { select: { name: true } }, category: true, tags: true }
      });
      if (!article) return res.status(404).json({ message: 'Article not found' });
      
      // Increment views
      await prisma.article.update({
        where: { id: article.id },
        data: { views: { increment: 1 } }
      });
      
      res.json(article);
    } catch (err) {
      console.error('Error fetching article:', err);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.post('/api/articles', authenticate, async (req: any, res) => {
    try {
      const { title, content, excerpt, featuredImage, categoryId, tags, status } = req.body;
      const slug = title.toLowerCase().replace(/ /g, '-') + '-' + Date.now();
      
      // Role check for status
      let finalStatus = 'draft';
      if (req.user.role === 'admin' || req.user.role === 'editor') {
        finalStatus = status || 'draft';
      } else {
        finalStatus = status === 'review' ? 'review' : 'draft';
      }

      const article = await prisma.article.create({
        data: {
          title,
          slug,
          content,
          excerpt,
          featuredImage,
          status: finalStatus,
          authorId: req.user.id,
          categoryId: parseInt(categoryId),
          tags: {
            connect: tags?.map((id: number) => ({ id })) || []
          }
        }
      });
      res.json(article);
    } catch (err) {
      console.error('Error creating article:', err);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.put('/api/articles/:id', authenticate, async (req: any, res) => {
    const id = parseInt(req.params.id);
    const article = await prisma.article.findUnique({ where: { id } });
    if (!article) return res.status(404).json({ message: 'Article not found' });

    // Permission check
    if (req.user.role === 'author' && article.authorId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const { title, content, excerpt, featuredImage, categoryId, tags, status } = req.body;
    
    let finalStatus = article.status;
    if (req.user.role === 'admin' || req.user.role === 'editor') {
      finalStatus = status || article.status;
    } else if (req.user.role === 'author') {
      finalStatus = status === 'review' ? 'review' : article.status;
    }

    const updated = await prisma.article.update({
      where: { id },
      data: {
        title,
        content,
        excerpt,
        featuredImage,
        status: finalStatus,
        categoryId: categoryId ? parseInt(categoryId) : undefined,
        tags: tags ? { set: tags.map((id: number) => ({ id })) } : undefined
      }
    });
    res.json(updated);
  });

  app.delete('/api/articles/:id', authenticate, authorize(['admin', 'editor']), async (req, res) => {
    await prisma.article.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Article deleted' });
  });

  // --- CATEGORY & TAG ROUTES ---
  app.get('/api/categories', async (req, res) => {
    res.json(await prisma.category.findMany());
  });

  app.post('/api/categories', authenticate, authorize(['admin', 'editor']), async (req, res) => {
    const { name } = req.body;
    const category = await prisma.category.create({
      data: { name, slug: name.toLowerCase().replace(/ /g, '-') }
    });
    res.json(category);
  });

  app.put('/api/categories/:id', authenticate, authorize(['admin', 'editor']), async (req, res) => {
    const { name } = req.body;
    const category = await prisma.category.update({
      where: { id: parseInt(req.params.id) },
      data: { name, slug: name.toLowerCase().replace(/ /g, '-') }
    });
    res.json(category);
  });

  app.delete('/api/categories/:id', authenticate, authorize(['admin', 'editor']), async (req, res) => {
    await prisma.category.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Category deleted' });
  });

  app.get('/api/tags', async (req, res) => {
    res.json(await prisma.tag.findMany());
  });

  app.post('/api/tags', authenticate, authorize(['admin', 'editor']), async (req, res) => {
    const { name } = req.body;
    const tag = await prisma.tag.create({
      data: { name, slug: name.toLowerCase().replace(/ /g, '-') }
    });
    res.json(tag);
  });

  // --- MEDIA ROUTES ---
  app.post('/api/media/upload', authenticate, upload.single('file'), async (req: any, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const media = await prisma.media.create({
      data: {
        filename: req.file.filename,
        path: `/uploads/media/${req.file.filename}`,
        mimetype: req.file.mimetype,
        size: req.file.size
      }
    });
    res.json(media);
  });

  app.get('/api/media', authenticate, async (req, res) => {
    res.json(await prisma.media.findMany({ orderBy: { createdAt: 'desc' } }));
  });

  // --- USER ROUTES ---
  app.get('/api/users', authenticate, authorize(['admin']), async (req, res) => {
    const users = await prisma.user.findMany({ select: { id: true, name: true, email: true, role: true, createdAt: true } });
    res.json(users);
  });

  app.post('/api/users', authenticate, authorize(['admin']), async (req, res) => {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword, role }
    });
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  });

  // --- VITE SETUP ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    
    // Serve admin.html for /admin routes in dev
    app.get('/admin*', async (req, res, next) => {
      try {
        const html = fs.readFileSync(path.resolve(process.cwd(), 'admin.html'), 'utf-8');
        const transformedHtml = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(transformedHtml);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    
    app.get('/admin*', (req, res) => {
      res.sendFile(path.join(distPath, 'admin.html'));
    });
    
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
