require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./database/sequelize');
const authRoutes = require('./routes/auth.routes');
const newsRoutes = require('./routes/news.routes');
const contactRoutes = require('./routes/contact.routes');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'));

// Test database connection
db.authenticate()
  .then(() => console.log('Database connection has been established successfully.'))
  .catch(err => console.error('Unable to connect to the database:', err));



// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', require('./routes/user.routes'));

// News routes
app.use('/api', newsRoutes);
app.use('/api/contact', contactRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to SiramsX API' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global API Error:', err);
  res.status(500).json({ 
    message: 'Terjadi kesalahan pada server', 
    error: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
