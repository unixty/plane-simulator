const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Serve static files from project root
app.use(express.static(__dirname));

// Serve node_modules if needed
app.use('/node_modules', express.static(path.join(__dirname, 'node_modules')));

// Basic logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Main route serves index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Start server
app.listen(port, () => {
  console.log(`
Server running at http://localhost:${port}
- Static files served from ${__dirname}
- Press Ctrl+C to stop server
`);
});