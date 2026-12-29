import express from "express";
import cors from "cors";

const app = express();

// Allow requests from frontend
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Middleware
app.use(express.json());

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
  });
});
// Version route
app.get("/version", (req, res) => {
  res.status(200).json({
    version: "1.0.0",
    name: "CartNova API",
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Not found",
  });
});

export default app;
