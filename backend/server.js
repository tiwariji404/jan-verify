import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import projectRoutes from './src/routes/projectRoutes.js';
import verificationRoutes from './src/routes/verificationRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/projects', projectRoutes);
app.use('/api/verify', verificationRoutes);

// Health Check
app.get('/', (req, res) => {
  res.json({ message: 'Jan Verify Backend is actively running!' });
});

// Create src/routes and src/controllers directories internally
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
