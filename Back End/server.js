import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { connectDB } from './config/db.js';

// Rutas
import authRoutes from './routes/authRoutes.js';
import itemRoutes from './routes/itemRoutes.js';

dotenv.config();
const app = express();

// Middlewares
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

// Servir carpeta uploads de forma estática
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Conexión a MongoDB
connectDB();

// Rutas de la API
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);

// Endpoint de prueba
app.get("/api/test", (req, res) => {
  res.json({ message: "✅ Conexión exitosa entre frontend y backend" });
});

// Puerto
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));