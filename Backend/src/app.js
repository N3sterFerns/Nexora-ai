import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config.js';
import authRouter from './routes/auth.route.js';
import chatRouter from './routes/chat.route.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));


app.use("/api/auth", authRouter)
app.use("/api/chats", chatRouter)


export default app;
