import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/', (req, res) => {
    res.send('Bespoke Embroidery Hub API is running');
});

// Import Routes
import authRoutes from './routes/authRoutes';
import designRoutes from './routes/designRoutes';

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/designs', designRoutes);

// Export for Vercel
export default app;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}
