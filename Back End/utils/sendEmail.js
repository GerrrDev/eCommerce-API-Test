import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

export const sendEmail = async (to, type, username) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    let subject = '';
    let html = '';

    if (type === 'register') {
        subject = '¡Bienvenido a nuestro eCommerce!';
        html = `
        <div style="font-family: Arial, sans-serif; background: #f7f7f7; padding: 20px;">
          <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #ddd;">
            <div style="background: #4CAF50; color: white; padding: 20px; text-align: center;">
              <h1>¡Bienvenido, ${username}!</h1>
            </div>
            <div style="padding: 20px; color: #333;">
              <p>¡Tu registro en eCommerce fue exitoso!.</p>
              <p>Estamos felices de tenerte con nosotros.</p>
              <p>Te enviaremos novedades sobre nuestro sitio.</p>
              <a href="http://localhost:5173/" style="display: inline-block; padding: 10px 20px; margin-top: 10px; background: #4CAF50; color: white; text-decoration: none; border-radius: 5px;">Ir al sitio</a>
            </div>
            <div style="background: #f1f1f1; padding: 10px; text-align: center; font-size: 12px; color: #777;">
              &copy; 2025 eCommerce. Todos los derechos reservados.
            </div>
          </div>
        </div>
        `;
    }

    if (type === 'login') {
        subject = 'Inicio de sesión exitoso';
        html = `
        <div style="font-family: Arial, sans-serif; background: #f7f7f7; padding: 20px;">
          <div style="max-width: 600px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #ddd;">
            <div style="background: #2196F3; color: white; padding: 20px; text-align: center;">
              <h1>¡Has iniciado sesión, ${username}!</h1>
            </div>
            <div style="padding: 20px; color: #333;">
              <p>Se detectó un inicio de sesión en tu cuenta.</p>
              <p>Si fuiste tú, puedes ignorar este mensaje.</p>
              <p>En caso de que no hayas sido tú te recomendamos que cambies tu contraseña de inmediato.</p>
              <a href="http://localhost:5173/" style="display: inline-block; padding: 10px 20px; margin-top: 10px; background: #2196F3; color: white; text-decoration: none; border-radius: 5px;">Ir al sitio</a>
            </div>
            <div style="background: #f1f1f1; padding: 10px; text-align: center; font-size: 12px; color: #777;">
              &copy; 2025 eCommerce. Todos los derechos reservados.
            </div>
          </div>
        </div>
        `;
    }

    await transporter.sendMail({
        from: `"eCommerce" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html
    });

    console.log(`🚀 sendEmail llamado con: ${to} ${type}`);
};