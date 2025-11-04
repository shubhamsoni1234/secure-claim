import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from 'url';
import fs from 'fs';

import authRoutes from "./routes/auth.js";
import claimRoutes from "./routes/claims.js";

dotenv.config();

const app = express();

// ✅ FIXED: Remove duplicate CORS import
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(express.json());

// Test route
app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running fine ✅" });
});

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/claims", claimRoutes);

// Database Connection
const mongoURI = process.env.MONGO_URI;

console.log("Connecting to MongoDB...");

mongoose
  .connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully!"))
  .catch((err) => console.log("❌ MongoDB connection failed:", err.message));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));