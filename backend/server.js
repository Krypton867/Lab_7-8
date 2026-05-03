import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

let inventory = [];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data.json');

function readData() {
  const data = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function getNextId(data) {
  if (data.length === 0) return 1;
  return Math.max(...data.map(i => i.id)) + 1;
}

// multer (завантаження фото)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) =>
    cb(null, file.originalname)
});
const upload = multer({ storage });

// GET all
app.get('/inventory', (req, res) => {
  const data = readData();
  res.json(data);
});

// GET by id
app.get('/inventory/:id', (req, res) => {
  const data = readData();
  const item = data.find(i => i.id == req.params.id);
  res.json(item);
});

// CREATE
app.post('/register', upload.single('photo'), (req, res) => {
  const data = readData();

  const newItem = {
    id: getNextId(data),
    inventory_name: req.body.inventory_name,
    description: req.body.description,
    photo: req.file ? `/uploads/${req.file.filename}` : null
  };

  data.push(newItem);
  writeData(data);

  res.json(newItem);
});

// UPDATE text
app.put('/inventory/:id', (req, res) => {
  const data = readData();

  const item = data.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });

  item.inventory_name = req.body.inventory_name;
  item.description = req.body.description;

  writeData(data);
  res.json(item);
});

// UPDATE photo
app.put('/inventory/:id/photo', upload.single('photo'), (req, res) => {
  const data = readData();

  const item = data.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });

  item.photo = `/uploads/${req.file.filename}`;

  writeData(data);
  res.json(item);
});

// DELETE
app.delete('/inventory/:id', (req, res) => {
  let data = readData();

  data = data.filter(i => i.id != req.params.id);

  writeData(data);
  res.json({ success: true });
});

app.listen(3000, () => console.log('Server running on 3000'));