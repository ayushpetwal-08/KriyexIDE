import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 8002;

const app = express();
app.use(express.json());
connectDB();

app.get('/', (req, res) => {
    res.json({ message: "Hello From project Servics" });
});

app.listen(PORT, () => {
    console.log(`PojectService Server is running at PORT ${PORT}`);
});