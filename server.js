
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import pool from "./db.js";

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));

const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

// Serve website files
app.use(express.static(root));

// Homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(root, "index.html"));
});

// Test database connection
app.get("/api/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json({
            message: "Database connected successfully!",
            time: result.rows[0].now
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database connection failed" });
    }
});

// Get all students
app.get("/api/students", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM students ORDER BY id"
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Could not retrieve students" });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Student Management running at http://localhost:${PORT}`);
});
