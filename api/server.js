// IMPORTACIONES
import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { serve } from "inngest/express";
import { inngest, cambioLider } from "./inngest.js";
import dotenv from "dotenv";
dotenv.config();

// VARIABLES DE CONFIGURACIÓN
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = join(__dirname, "puntuaciones.db");
const app = express();
const port = 4000;

// CONFIGURACIÓN DE MIDDLEWARES (ORDEN CRÍTICO, NO CAMBIAR)
// La importancia de este orden radica en que el middleware de Inngest debe estar después de la configuración  para que pueda procesar correctamente las solicitudes entrantes. Si se colocara antes, Inngest no podría interpretar los datos de la solicitud, provocando errores al intentar manejar los eventos.
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/inngest", serve({
    client: inngest,
    functions: [cambioLider]
}));

// Configuración de la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error('Error DB:', err);
});

// RUTAS DE LA API

// Obtener puntuaciones (GET)
app.get('/api/puntuaciones', (req, res) => {
    db.all("SELECT * FROM puntuaciones ORDER BY puntos DESC LIMIT 10", (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Añadir nueva puntuación (POST)
app.post('/api/puntuaciones', (req, res) => {
    const { nombre, puntos } = req.body;
    if (!nombre || puntos === undefined) return res.status(400).json({ error: 'Faltan datos' });

    db.run(
        // NUEVA PUNTUACIÓN
        // insertar en puntuaciones el nombre y puntos con valores de nombre y puntos de los parámetros
        "INSERT INTO puntuaciones (nombre, puntos) VALUES (?, ?)", [nombre, puntos],
        async function (err) {
            if (err) return res.status(500).json({ error: err.message });

            // Enviar evento a Inngest (api/inngest.js) con los datos de la nueva puntuación
            try {
                await inngest.send({
                    name: "app/score.added",
                    data: { id: this.lastID, nombre, puntos }
                });
            } catch (e) {
                console.error("Error enviando a Inngest:", e.message);
            }

            res.json({ id: this.lastID, nombre, puntos });
        });
});

// Eliminar puntuación (DELETE)
app.delete('/api/puntuaciones/:id', (req, res) => {
    const id = req.params.id;
    db.run(

        // ELIMINAR PUNTUACIÓN
        // eliminar de puntuaciones donde el id sea igual al id del parámetro
        "DELETE FROM puntuaciones WHERE id = ?", [id],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'No se encontró la puntuación' });
            res.json({ success: true });
        });
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor en http://localhost:${port}`);
});