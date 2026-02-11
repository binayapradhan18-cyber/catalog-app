import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import itemRoutes from './routes/itemRoutes.js';

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// ====== Middlewares ======
app.use(cors());
app.use(express.json());

// ====== Environment Safety Check ======
if (!process.env.MONGO_URI) {
    console.error('❌ MONGO_URI is not defined in .env');
    process.exit(1);
}

// ====== MongoDB Connection ======
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Connected');
    })
    .catch((err) => {
        console.error('❌ MongoDB Connection Failed:', err.message);
        process.exit(1);
    });

// ====== Routes ======
app.use('/api/items', itemRoutes);

// Test Route
app.get('/', (req, res) => {
    res.send('Catalog API is running...');
});

// ====== Global Error Handler (Basic) ======
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong' });
});

// ====== Start Server ======
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
