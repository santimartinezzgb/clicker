// IMPORTACIONES
import { Inngest } from "inngest";
import sqlite3 from "sqlite3";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";
import "dotenv/config";
dotenv.config();

// VARIABLES DE CONFIGURACIÓN
const baseDeDatos = "puntuaciones.db"; // La base de datos dentro de api/ para evitar problemas de rutas con Inngest
const resend = new Resend(KEY_RESEND);
export const inngest = new Inngest({ id: "clicker-app" });
const destinatarioEmail = "TU_EMAIL_AQUI"; // Reemplaza con tu email. IMPORTANTE: tiene que ser el email de tu cuenta de Resend ( Resend es un servicio de email transaccional, no es un email genérico, tiene que ser el tuyo para que funcione )
const asuntoEmail = "TU_ASUNTO_AQUI"; // Reemplaza con el asunto que quieras para el email
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = join(__dirname, baseDeDatos);

// MÉTODO PARA CONSULTAS SQL
const queryGet = (db, sql, params) => new Promise((res, rej) => {
    db.get(sql, params, (err, row) => err ? rej(err) : res(row));
});

// MÉTODO DE INNGEST
export const cambioLider = inngest.createFunction(
    { id: "leader-change-alert" }, // id opcional (recomendado para comprobar en el dashboard de Inngest que se ha desplegado correctamente)
    { event: "app/score.added" }, // evento que esucha esta función == el evento que enviamos en server.js cuando se añade una nueva puntuación
    async ({ event, step }) => {
        const { id, nombre, puntos } = event.data; // Datos desde el servidor

        // PASO 1: Lógica de Ranking
        const resultado = await step.run("evaluar-ranking", async () => {
            const db = new sqlite3.Database(dbPath); // Abrimos dentro del step para evitar hilos muertos
            try {
                const anteriorLider = await queryGet(db,

                    // ANTERIOR LÍDER
                    // nombre de puntuaciones donde el id sea distinto al nuevo, ordenado por puntos descencente y limite 1
                    "SELECT nombre FROM puntuaciones WHERE id != ? ORDER BY puntos DESC LIMIT 1", [id]);
                const nuevoLider = await queryGet(db,

                    // NUEVO LÍDER
                    // nombre y puntos de puntuaciones donde el id sea igual al nuevo, ordenado por puntos descencente y limite 1
                    "SELECT nombre, puntos FROM puntuaciones ORDER BY puntos DESC LIMIT 1", []);

                // Comprobación de si el nuevo es el líder, comparando el nuevo líder con el nuevo añadido 
                const esNuevoLider = nuevoLider && nuevoLider.nombre === nombre && nuevoLider.puntos === puntos;
                return { esNuevoLider, anterior: anteriorLider?.nombre || "Nadie" };
            } finally {
                db.close(); // Cierre de la base de datos para evitar hilos muertos en Inngest
            }
        });

        // PASO 2: Enviar el Email
        if (resultado.esNuevoLider) {
            await step.run("enviar-email-exito", async () => {

                // Enviar email con Resend
                const { error } = await resend.emails.send({ // Configuración del email
                    from: 'Clicker Game <onboarding@resend.dev>',
                    to: destinatarioEmail,
                    subject: asuntoEmail,
                    html: `
                        <div style="font-family: sans-serif; padding: 20px; background-color: #f9f9f9; border-radius: 10px;">
                            <h1 style="color: #2e7d32;">¡Felicidades ${nombre}!</h1>
                            <p style="font-size: 16px;">Has alcanzado la cima con <strong>${puntos} puntos</strong>.</p>
                            <p style="color: #666;">Superaste al líder anterior: ${result.anterior}.</p>
                        </div>
                    `
                });

                if (error) {
                    console.error("Error de Resend:", error);
                    throw new Error(error.message);
                }

                console.log(`¡Email enviado con éxito a ${destinatarioEmail}!`);
            });
        }
    }
);