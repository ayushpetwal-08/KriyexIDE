import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import router from './routes/file.route.js';
dotenv.config();

const PORT = process.env.PORT || 8003;

const app = express();
app.use(express.json());
connectDB();

app.use("/", router);

app.get('/', (req, res) => {
    res.json({ message: "Hello From File Servics" });
});

app.listen(PORT, () => {
    console.log(`FileService Server is running at PORT ${PORT}`);
});