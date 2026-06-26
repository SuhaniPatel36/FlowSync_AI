import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory pseudo-database for leads and demo requests
const leads = [];

// API Route: Capture Lead / Demo Request
app.post('/api/leads', (req, res) => {
  const { name, email, company, intent } = req.body;
  
  // Basic validation
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required.' });
  }

  // Create new lead record
  const newLead = { 
    id: Date.now().toString(), 
    name: name || 'Anonymous', 
    email, 
    company: company || 'Not provided',
    intent: intent || 'Waitlist', 
    timestamp: new Date().toISOString() 
  };
  
  leads.push(newLead);
  
  // Log to server console
  console.log('✅ New Lead Captured:', newLead);
  
  // Simulate network delay to make the UI feel real
  setTimeout(() => {
    res.status(201).json({ 
      success: true, 
      message: 'Thanks for reaching out! Our team will contact you shortly.' 
    });
  }, 800);
});

// API Route: Fetch live platform stats (e.g. for hero section)
app.get('/api/stats', (req, res) => {
  // We can base the waitlist count on actual captured leads + a base number
  res.json({
    waitlistCount: 1482 + leads.length,
    activeWorkflows: 1482 + Math.floor(Math.random() * 5),
    uptime: "99.998%"
  });
});

// API Route: Admin view to see leads (For demo purposes only)
app.get('/api/leads', (req, res) => {
  res.json({ count: leads.length, leads });
});

// Serve static frontend files in production
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Catch-all route to serve the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Full-stack server running on http://localhost:${PORT}`);
  console.log(`API Endpoints available at http://localhost:${PORT}/api/*`);
});
