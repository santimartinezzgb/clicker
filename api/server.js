import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import sqlite3 from 'sqlite3';

const sqlite = sqlite3.verbose();

// Conectar a base de datos persistente
const db = new sqlite.Database('./puntuaciones.db', (err) => {
    if (err) {
        console.error('Error al conectar con la base de datos:', err);
    } else {
        console.log('Conectado a la base de datos SQLite');
    }
});

// Crear tabla si no existe
db.serialize(function () {
    db.run(`CREATE TABLE IF NOT EXISTS puntuaciones (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        puntos INTEGER NOT NULL
    )`);
});

const app = express();
let port = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// GET: Obtener todas las puntuaciones
app.get('/api/puntuaciones', (req, res) => {
    db.all("SELECT * FROM puntuaciones ORDER BY puntos DESC", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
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
            res.json({ id: this.lastID, nombre, puntos });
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
