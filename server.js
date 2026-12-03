import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use('/img', express.static(path.join(__dirname, 'img')));
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets')));

app.get('/style.css', (_req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/bernese-mountain-dog.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'bernese-mountain-dog.html'));
});

app.get('/sloth-in-tree.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'sloth-in-tree.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Static site running at http://0.0.0.0:${PORT}`);
});
