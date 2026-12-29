const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');

// Signale aux assistants IA les ressources utiles (llms.txt, sitemap)
app.use((req, res, next) => {
  if (req.path === '/' || req.path === '/index.html') {
    res.set('Link', '</llms.txt>; rel="describedby"; type="text/plain", </sitemap.xml>; rel="sitemap"');
  }
  next();
});

app.use(express.static(PUBLIC, { extensions: ['html'] }));

// Toute page inexistante renvoie une vraie erreur 404 (et non plus la page d'accueil)
app.use((req, res) => {
  res.status(404).sendFile(path.join(PUBLIC, '404.html'));
});

app.listen(PORT, () => {
  console.log(`Belya Solutions website running on port ${PORT}`);
});
