const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const MD = path.join(__dirname, 'md');

// Signale aux assistants IA les ressources utiles (llms.txt, sitemap)
app.use((req, res, next) => {
  if (req.path === '/' || req.path === '/index.html') {
    res.set('Link', '</llms.txt>; rel="describedby"; type="text/plain", </sitemap.xml>; rel="sitemap"');
  }
  next();
});

// Version Markdown des pages quand un assistant IA la demande (Accept: text/markdown)
app.use((req, res, next) => {
  if (req.method !== 'GET' || !(req.get('Accept') || '').includes('text/markdown')) return next();
  const name = req.path === '/' ? 'index' : req.path.replace(/^\//, '').replace(/\.html$/, '');
  if (!/^[a-z0-9-]+$/.test(name)) return next();
  const file = path.join(MD, name + '.md');
  if (!fs.existsSync(file)) return next();
  res.set('Vary', 'Accept');
  res.type('text/markdown; charset=utf-8').sendFile(file);
});

app.use(express.static(PUBLIC, { extensions: ['html'] }));

// Toute page inexistante renvoie une vraie erreur 404 (et non plus la page d'accueil)
app.use((req, res) => {
  res.status(404).sendFile(path.join(PUBLIC, '404.html'));
});

app.listen(PORT, () => {
  console.log(`Belya Solutions website running on port ${PORT}`);
});
