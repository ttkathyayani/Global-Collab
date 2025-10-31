const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

function readJSON(file){
  try {
    const raw = fs.readFileSync(file);
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}
function writeJSON(file, data){
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// Projects routes
app.get('/api/projects', (req, res) => {
  const projects = readJSON(PROJECTS_FILE);
  res.json(projects);
});

app.get('/api/projects/:id', (req, res) => {
  const projects = readJSON(PROJECTS_FILE);
  const p = projects.find(x => String(x.id) === String(req.params.id));
  if(!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

app.post('/api/projects', (req, res) => {
  const projects = readJSON(PROJECTS_FILE);
  const newId = projects.length ? Math.max(...projects.map(p => p.id)) + 1 : 1;
  const body = req.body;
  const project = {
    id: newId,
    name: body.name || 'Untitled',
    category: body.category || '',
    location: body.location || '',
    lat: body.lat !== undefined ? Number(body.lat) : null,
    lng: body.lng !== undefined ? Number(body.lng) : null,
    description: body.description || '',
    members: body.members || 0,
    createdAt: new Date().toISOString()
  };
  projects.unshift(project);
  writeJSON(PROJECTS_FILE, projects);
  res.status(201).json(project);
});

app.put('/api/projects/:id', (req, res) => {
  const projects = readJSON(PROJECTS_FILE);
  const idx = projects.findIndex(x => String(x.id) === String(req.params.id));
  if(idx === -1) return res.status(404).json({ error: 'Not found' });
  const updated = Object.assign(projects[idx], req.body);
  projects[idx] = updated;
  writeJSON(PROJECTS_FILE, projects);
  res.json(updated);
});

app.delete('/api/projects/:id', (req, res) => {
  let projects = readJSON(PROJECTS_FILE);
  projects = projects.filter(x => String(x.id) !== String(req.params.id));
  writeJSON(PROJECTS_FILE, projects);
  res.json({ message: 'Deleted' });
});

// Users (simple)
app.get('/api/users', (req, res) => {
  const users = readJSON(USERS_FILE);
  res.json(users);
});
app.post('/api/users/signup', (req, res) => {
  const users = readJSON(USERS_FILE);
  const body = req.body;
  const exists = users.find(u => u.email === body.email);
  if(exists) return res.status(400).json({ error: 'User exists' });
  const newUser = {
    id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name: body.name || '',
    email: body.email,
    password: body.password || '',
    role: body.role || 'participant',
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  writeJSON(USERS_FILE, users);
  res.status(201).json({ id: newUser.id, email: newUser.email, name: newUser.name });
});
app.post('/api/users/login', (req, res) => {
  const users = readJSON(USERS_FILE);
  const { email } = req.body;
  const u = users.find(x => x.email === email);
  if(!u) return res.status(404).json({ error: 'No user' });
  res.json({ id: u.id, email: u.email, name: u.name });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Backend running on port', PORT));
