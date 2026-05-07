const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - Obtener todos los estudiantes
router.get('/', (req, res) => {
    db.query('SELECT * FROM estudiantes', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// POST - Crear un nuevo estudiante
router.post('/', (req, res) => {
    const { nombre_completo, matricula, carrera, correo } = req.body;
    db.query('INSERT INTO estudiantes (nombre_completo, matricula, carrera, correo) VALUES (?, ?, ?, ?)',
        [nombre_completo, matricula, carrera, correo],
        (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: results.insertId, mensaje: 'Estudiante creado' });
        });
})

// PUT - Actualizar un estudiante
router.put('/:id', (req, res) => {
    const { nombre_completo, matricula, carrera, correo } = req.body;
    db.query('UPDATE estudiantes SET nombre_completo = ?, matricula = ?, carrera = ?, correo = ? WHERE id = ?',
        [nombre_completo, matricula, carrera, correo, req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ mensaje: 'Estudiante actualizado' });
        });
})

// DELETE - Eliminar un estudiante
router.delete('/:id', (req, res) => {
    db.query('DELETE FROM estudiantes WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ mensaje: 'Estudiante eliminado' });
    });
});

module.exports = router;