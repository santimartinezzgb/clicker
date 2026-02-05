import { transporter, emailDestinatario } from "./inngest.js";

async function testEmail() {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: emailDestinatario,
            subject: "PRUEBA",
            text: "Esto es una prueba",
            html: "<b>PRUEBAS</b>"
        });
        console.log("EMAIL ENVIADO ");
    } catch (error) {
        console.error("Error:", error);
    }
}

testEmail();
