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

function sendNotFound(res) {
  const notFoundFile = path.join(staticRoot, '404.html');
  res.status(404);
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  if (fs.existsSync(notFoundFile)) {
    return res.sendFile(notFoundFile);
  }
  return res.type('text/plain').send('404 - Página não encontrada');
}

// 1. Canonical domain + HTTPS + /index.html + legacy slug redirects (single-hop 301 when applicable)
app.use((req, res, next) => {
  const rawHost = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  const hostNoPort = rawHost.replace(/:\d+$/, '').toLowerCase();
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'https').toString().split(',')[0].trim().toLowerCase();
  const queryIndex = req.originalUrl.indexOf('?');
  const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
  let reqPath = req.path || '/';

  const isBareProdHost = hostNoPort === 'quartosalaservicos.com.br';
  const isWwwProdHost = hostNoPort === 'www.quartosalaservicos.com.br';
  const needsProdCanonicalHostOrProto = isBareProdHost || (isWwwProdHost && proto !== 'https');

  let targetPath = reqPath;
  let pathChanged = false;

  if (targetPath.toLowerCase() === '/index.html') {
    targetPath = '/';
    pathChanged = true;
  } else if (/^\/servicos\/terapeuta-occupacional\/?$/i.test(targetPath)) {
    targetPath = '/servicos/terapeuta-ocupacional/';
    pathChanged = true;
  } else {
    const hasExtension = /\.[a-zA-Z0-9]{1,8}$/.test(targetPath);
    if (targetPath !== '/' && !targetPath.endsWith('/') && !hasExtension) {
      const cleanRel = targetPath.replace(/^\/+|\/+$/g, '');
      const candidateDirIndex = path.join(staticRoot, cleanRel, 'index.html');
      if (fs.existsSync(candidateDirIndex)) {
        targetPath = `${targetPath}/`;
        pathChanged = true;
      }
    }
  }

  if (needsProdCanonicalHostOrProto) {
    return res.redirect(301, `https://www.quartosalaservicos.com.br${targetPath}${query}`);
  }

  if (pathChanged) {
    return res.redirect(301, `${targetPath}${query}`);
  }

  return next();
});

// 2. Block direct access to internal server/404 files
app.use((req, res, next) => {
  const lowerPath = (req.path || '/').toLowerCase();
  if (lowerPath === '/404.html' || lowerPath === '/server.js' || lowerPath === '/.htaccess') {
    return sendNotFound(res);
  }
  return next();
});

// 3. Serve ONLY real files and valid pre-rendered directories (NO SPA fallback to index.html)
app.use(
  express.static(staticRoot, {
    index: 'index.html',
    redirect: false,
    setHeaders: (res, filePath) => {
      if (/\.(html|htm|xml|txt)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      } else if (/\.(js|css|svg|png|jpg|jpeg|webp|ico|woff2)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    },
  })
);

// 4. Anything not matched by a real file or pre-rendered route/index.html -> REAL HTTP 404
app.use((req, res) => {
  const cleanPath = (req.path || '/').replace(/^\/+|\/+$/g, '');
  if (cleanPath && !cleanPath.includes('..')) {
    const dirIndex = path.join(staticRoot, cleanPath, 'index.html');
    if (fs.existsSync(dirIndex)) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      return res.sendFile(dirIndex);
    }
  }
  return sendNotFound(res);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Quarto Sala server listening on port ${port} serving ${staticRoot}`);
});
