// API Gateway - Main entry point
import express from 'express';
import userRoutes from './routes/user';

const app = express();
app.use(express.json());

const PORT = 3000;

app.use('/api', userRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});

