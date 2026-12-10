// Simple Node.js backend for GBlock magic link functionality
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set up static file serving
app.use(express.static(path.join(__dirname, 'public')));

// API: Send magic link
app.post('/api/magic-link', (req, res) => {
  const { email } = req.body;
  
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email required' });
  }
  
  // In a real app, we'd send an actual email with a magic link
  // For now, we'll just simulate it
  console.log(`Magic link would be sent to: ${email}`);
  
  res.json({ 
    success: true, 
    message: `Magic link sent to ${email}`,
    magicLink: `https://gblock.club/magic-login?token=simulated-${Math.random().toString(36).substring(2, 15)}`
  });
});

// API: Set language preference
app.post('/api/language', (req, res) => {
  const { lang } = req.body;
  if (lang && ['en', 'ru'].includes(lang)) {
    // Set cookie or session
    res.cookie('gblock_lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
    res.json({ success: true, lang });
  } else {
    res.status(400).json({ error: 'Invalid language' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Catch-all: serve index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile('index.html', { root: __dirname });
});

app.listen(port, () => {
  console.log(`GBlock server running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});