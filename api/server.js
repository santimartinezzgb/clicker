import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const sqlite = sqlite3.verbose();
const database = "puntuaciones.db";
const MAX_PUNTUACIONES = 9;

// Conectar a base de datos persistente en la carpeta api
const dbPath = join(__dirname, database);
const db = new sqlite.Database(dbPath, (err) => {
    if (err) {
        console.error('Error al conectar con la base de datos:', err);
    } else {
        console.log('Conectado a la base de datos SQLite en:', dbPath);
    }
});

// Crear tabla si no existe
db.serialize(function () {
    db.run(`CREATE TABLE IF NOT EXISTS puntuaciones (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        puntos INTEGER NOT NULL
    )`);
});

const app = express();
let port = 4000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// GET: Obtener todas las puntuaciones
app.get('/api/puntuaciones', (req, res) => {
    db.all("SELECT * FROM puntuaciones ORDER BY puntos DESC LIMIT " + MAX_PUNTUACIONES, (err, rows) => {
        if (err) {
            res.json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// POST: Guardar nueva puntuación
app.post('/api/puntuaciones', (req, res) => {
    const { nombre, puntos } = req.body;

    if (!nombre || puntos === undefined) {
        res.status(400).json({ error: 'Nombre y puntos son requeridos' });
        return;
    }

    db.run("INSERT INTO puntuaciones (nombre, puntos) VALUES (?, ?)",
        [nombre, puntos],
        function (err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }

            // Comprobar si es el nuevo líder
            db.get("SELECT nombre, puntos FROM puntuaciones ORDER BY puntos DESC, id ASC LIMIT 1", [], async (err, row) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                if (row && row.nombre === nombre && row.puntos === puntos) {
                    // Enviar email solo si es el nuevo líder
                    try {
                        const transporter = nodemailer.createTransport({ // Instancia de tranporter para enviar email
                            host: "smtp.gmail.com", // SMTP de Gmail
                            port: 587, // Puerto para TLS
                            secure: false,
                            auth: {
                                user: process.env.EMAIL_USER,
                                pass: process.env.EMAIL_PASSWORD,
                            }
                        });
                        await transporter.sendMail({ // Enviar email notificando nuevo líder
                            from: process.env.EMAIL_USER,
                            to: process.env.EMAIL_TO,
                            subject: "NUEVO #1 EN CLICKER",
                            text: `Nuevo líder: ${nombre} con ${puntos} puntos.`,
                            html: `<b>¡Nuevo líder!</b><br>Usuario: ${nombre} con ${puntos} puntos.`
                        });
                        console.log("Email enviado correctamente a:", process.env.EMAIL_TO);
                    } catch (e) {
                        console.error("Error enviando email:", e);
                    }
                }
                res.json({ id: this.lastID, nombre, puntos });
            });
        }
    );
});

// DELETE: Eliminar puntuación por ID
app.delete('/api/puntuaciones/:id', (req, res) => {
    const { id } = req.params;

    db.run("DELETE FROM puntuaciones WHERE id = ?", id, function (err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Puntuación eliminada', changes: this.changes });
    });
});

const server = app.listen(port, function () {
    console.log('Servidor escuchando en puerto ' + port);
});

// Cerrar conexión cuando se cierra el servidor
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error(err.message);
        }
        console.log('Conexión cerrada');
        process.exit(0);
    });
});
