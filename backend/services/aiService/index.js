import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
dotenv.config();

const PORT = process.env.PORT || 8003;

const app = express();
app.use(express.json());
connectDB();


app.get('/', (req, res) => {
    res.json({ message: "Hello From Ai Servics" });
});

app.listen(PORT, () => {
    console.log(`AiService Server is running at PORT ${PORT}`);
});