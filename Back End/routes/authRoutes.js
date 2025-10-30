import express from "express";
import { register, login, updateUser, uploadAvatar, upload } from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import { sendEmail } from "../utils/sendEmail.js";

const router = express.Router();

// Ruta de prueba
router.get("/", (req, res) => {
  res.send("Rutas de auth funcionando");
});

// 👉 Ruta de prueba para envío de email
router.get("/test-email", async (req, res) => {
  try {
    await sendEmail("gerezerod.personal@gmail.com"); //
    res.json({ message: "Correo enviado correctamente 🚀" });
  } catch (error) {
    console.error("Error enviando correo:", error);
    res.status(500).json({ message: "Error enviando correo" });
  }
});

// Rutas de autenticación
router.post("/register", register);
router.post("/login", login);
router.put("/update", authMiddleware, updateUser);

// Ruta para subir foto de perfil
router.post("/upload-avatar", authMiddleware, upload.single("avatar"), uploadAvatar);

export default router;