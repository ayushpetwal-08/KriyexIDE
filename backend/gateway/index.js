import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import proxy from 'express-http-proxy';
import { protect } from './middlewares/protectAuth.js';
import { getCurrentUser } from './controllers/user.controller.js';
import { proxyWithHeader } from './utils/proxyWithHeader.js';


const PORT = process.env.PORT || 8000;

const app = express();
app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(cookieParser());
app.use(morgan("dev"));

app.use("/api/auth", proxy(process.env.AUTH_SERVICE));
app.use("/api/project",protect, proxyWithHeader(process.env.PROJECT_SERVICE));
app.use("/api/file", protect, proxyWithHeader(process.env.FILE_SERVICE));
app.use("/api/ai", protect, proxyWithHeader(process.env.AI_SERVICE));

app.get("/api/me", protect, getCurrentUser);



app.get('/', (req, res) => {
    res.json({ message: "Hello From Gateway" });
});

app.listen(PORT, () => {
    console.log(`Gateway Server is running at PORT ${PORT}`);
});