import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Resolve static output directory (dist/ when running from repo root, or __dirname when running inside public_html/)
const distCandidate = path.resolve(__dirname, '..', 'dist');
const staticRoot = fs.existsSync(path.join(distCandidate, 'index.html')) ? distCandidate : __dirname;

const app = express();
app.set('trust proxy', true);
const port = Number(process.env.PORT) || 3000;

// 1. Canonical domain redirect (quartosalaservicos.com.br -> www.quartosalaservicos.com.br) without breaking *.hostingersite.com preview
app.use((req, res, next) => {
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'https').toString().split(',')[0].trim();

  if (host.toLowerCase() === 'quartosalaservicos.com.br') {
    return res.redirect(301, `https://www.quartosalaservicos.com.br${req.originalUrl}`);
  }

  if (host.toLowerCase() === 'www.quartosalaservicos.com.br' && proto !== 'https') {
    return res.redirect(301, `https://www.quartosalaservicos.com.br${req.originalUrl}`);
  }

  return next();
});

// 2. Enforce trailing slash on non-file routes (matching Hostinger DirectorySlash On, canonicals, and sitemap.xml)
app.use((req, res, next) => {
  const reqPath = req.path || '/';
  const hasExtension = /\.[a-zA-Z0-9]{1,8}$/.test(reqPath);
  if (reqPath !== '/' && !reqPath.endsWith('/') && !hasExtension) {
    const queryIndex = req.originalUrl.indexOf('?');
    const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
    return res.redirect(301, `${reqPath}/${query}`);
  }
  return next();
});

// 3. Serve static files (assets, sitemap.xml, robots.txt, and pre-rendered HTML directories)
app.use(
  express.static(staticRoot, {
    index: 'index.html',
    setHeaders: (res, filePath) => {
      if (/\.(html|htm|xml|txt)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      } else if (/\.(js|css|svg|png|jpg|jpeg|webp|woff2)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    },
  })
);

// 4. Pre-rendered directory check + SPA fallback
app.use((req, res) => {
  const cleanPath = (req.path || '/').replace(/^\/+|\/+$/g, '');
  if (cleanPath) {
    const dirIndex = path.join(staticRoot, cleanPath, 'index.html');
    if (fs.existsSync(dirIndex)) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      return res.sendFile(dirIndex);
    }
  }
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  return res.sendFile(path.join(staticRoot, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Quarto Sala server listening on port ${port} serving ${staticRoot}`);
});
