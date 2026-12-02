import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'node:url';
import process from "node:process";

import { corsHandler } from './configs/corsHandler.js';
import { dbConnection } from './configs/dbConnection.js';
import { ENV } from './configs/envHandler.js';
import pdfRoutes from './routes/conversion.route.js';

process.loadEnvFile(".env");

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(corsHandler());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../../frontend')));

// Routes
app.get('/health', (req, res) => {
  console.log("Api runs well");
  res.status(200).send("Api runs well");
});

app.use('/', pdfRoutes);

const PORT = ENV.PORT || 5000;

// Initialize Database and Start Server
const initDbConnection = async () => {
  try {
    await dbConnection();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server due to DB error:", error);
    process.exit(1);
  }
};

initDbConnection();