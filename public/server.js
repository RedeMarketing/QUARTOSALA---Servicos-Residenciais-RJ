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
const port = Number(process.env.PORT) || 3000;

app.use(
  express.static(staticRoot, {
    extensions: ['html'],
    index: 'index.html',
  })
);

// Handle pre-rendered directory routes (/rj/marica/) and SPA fallback
app.use((req, res) => {
  const cleanPath = (req.path || '/').replace(/^\/+|\/+$/g, '');
  if (cleanPath) {
    const dirIndex = path.join(staticRoot, cleanPath, 'index.html');
    if (fs.existsSync(dirIndex)) {
      return res.sendFile(dirIndex);
    }
  }
  return res.sendFile(path.join(staticRoot, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Quarto Sala server listening on port ${port} serving ${staticRoot}`);
});
