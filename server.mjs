import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Port aus Kommandozeile: node server.mjs 3000
const port = process.argv[2] || 3000;

// Statische Dateien aus dem Ordner "public" ausliefern
app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
  console.log(`Server läuft auf Port ${port}`);
});
