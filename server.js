const express = require('express');
const app = express();
const port = 3030;

// Middleware to parse JSON body
app.use(express.json());

// GET /api/test
app.get('/api/test', (req, res) => {
  res.json({ message: 'GET request received' });
});

// POST /api/test
app.post('/api/test', (req, res) => {
  res.json({ message: 'POST request received', body: req.body });
});

// PUT /api/test/:id
app.put('/api/test/:id', (req, res) => {
  res.json({
    message: 'PUT request received',
    id: req.params.id,
    body: req.body,
  });
});

// DELETE /api/test/:id
app.delete('/api/test/:id', (req, res) => {
  res.json({ message: 'DELETE request received', id: req.params.id });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
