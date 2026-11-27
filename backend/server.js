
import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";

import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import leadRoutes from "./routes/lead.routes.js";
import contactRoutes from "./routes/contact.routes.js"
import noteRoutes from "./routes/note.routes.js"
import taskRoutes from "./routes/task.routes.js"

import aiRoutes from "./routes/ai.routes.js"

import analyticsRoutes from "./routes/analytics.routes.js"
const app = express();

/* middleware */
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === "development")
    app.use(morgan("dev"));

// routes check
app.get("/api/health", (req, res) =>
    res.json({
        success: true,
        message: "OK",
        service: "Nexora CRM"
    })
);

app.use("/api/auth", authRoutes);
app.use ("/api/leads",leadRoutes);

app.use("/api/contact",contactRoutes)
app.use("/api/notes", noteRoutes);
app.use("/api/tasks", taskRoutes);

app.use("/api/ai", aiRoutes);

app.use ("/api/analytics",analyticsRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Connect to MongoDB and start the server
const PORT = process.env.PORT || 8000;

const start = async () => {
    try {
        await connectDB();

        app.listen(PORT, () =>
            console.log(`Nexora CRM server is running on http://localhost:${PORT}`)
        );

    } catch (error) {
        console.error("Failed to connect to MongoDB", error);
        process.exit(1);
    }
};

start();
