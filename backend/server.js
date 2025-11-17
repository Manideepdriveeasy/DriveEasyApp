import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import signupRoutes from './routes/signupRoutes.js';
import loginRoutes from './routes/loginRoutes.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Simple request logger to help debug mobile requests
app.use((req, res, next) => {
  try {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url} - body:`, req.body);
  } catch (e) {
    console.log('Request logger error', e);
  }
  next();
});

// Routes
app.use('/signup', signupRoutes);
app.use('/login', loginRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});