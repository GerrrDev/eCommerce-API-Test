import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { sendEmail } from "../utils/sendEmail.js";
import multer from 'multer';
import path from 'path';

// ==================== REGISTER ====================
export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Verificar si el email ya existe
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'El email ya está registrado'
            });
        }

        // Crear nuevo usuario
        const user = new User({ username, email, password });

        // Guardar usuario en la base de datos
        await user.save();

        // ✅ Enviar correo de bienvenida
        try {
            await sendEmail(user.email, 'register', user.username);
        } catch (err) {
            console.error("Error enviando correo de registro:", err.message);
        }

        // ✅ Generar token (para autologin)
        const token = jwt.sign(
            { id: user._id, email: user.email, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // ✅ Devolvemos usuario + token
        res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            data: {
                user,
                token
            }
        });

    } catch (error) {
        console.error('Error en registro:', error);

        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'El email ya está registrado'
            });
        }

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Error de validación',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al registrar usuario',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// ==================== LOGIN ====================
export const login = async (req, res) => {
    try {
        const { email, password, skipEmail } = req.body; // 👈 skipEmail opcional

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Email o contraseña incorrectos'
            });
        }

        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Email o contraseña incorrectos'
            });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // ✅ Solo enviamos correo si skipEmail NO está activo
        if (!skipEmail) {
            try {
                await sendEmail(user.email, 'login', user.username);
            } catch (err) {
                console.error("Error enviando correo de login:", err.message);
            }
        }

        res.status(200).json({
            success: true,
            message: 'Login exitoso',
            data: {
                user: user.toJSON(),
                token
            }
        });

    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({
            success: false,
            message: 'Error al iniciar sesión',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// ==================== UPDATE USER ====================
export const updateUser = async (req, res) => {
    try {
        const userId = req.user.id;
        const { username, email, password, location, gender } = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }

        if (username) user.username = username;
        if (email) user.email = email;
        if (password) user.password = password;
        if (location !== undefined) user.location = location || 'Sin especificar';
        if (gender !== undefined) user.gender = gender || 'Sin especificar';

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Usuario actualizado exitosamente',
            data: user
        });

    } catch (error) {
        console.error('Error actualizando usuario:', error);
        res.status(500).json({
            success: false,
            message: 'Error al actualizar usuario',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// ==================== UPLOAD AVATAR ====================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, req.user.id + '-' + Date.now() + ext);
  }
});
export const upload = multer({ storage });

export const uploadAvatar = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ success: false, message: 'No se subió ningún archivo' });

    const user = await User.findById(req.user.id);
    user.profilePic = `/uploads/${req.file.filename}`;
    await user.save();

    res.status(200).json({ success: true, data: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: 'Error al subir la imagen',
      error: err.message
    });
  }
};