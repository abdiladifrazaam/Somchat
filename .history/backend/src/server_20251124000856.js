import express from "express";
import {ENV} from './lib/env.js'
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import path from "path"
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
const __dirname = path.resolve();

const PORT = ENV.PORT || 5000;

app.use(express.json());
app.use(cookieParser());

// ✅ CORS MUST COME BEFORE ROUTES
app.use(cors({
    origin: ENV.FRONTEND_URL,
    credentials: true
}));

// ✅ ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

if (ENV.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })
}

app.listen(PORT, () => {
    console.log('server running on port:' + PORT)
    connectDB();
});
