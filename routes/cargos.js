const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Listar cargos
router.get('/', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM cargo");
    res.json(rows);
});

// Obtener cargo por ID
router.get('/:id', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM cargo WHERE id_cargo = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ msg: 'Cargo no encontrado' });
    res.json(rows[0]);
});

// Crear cargo
router.post('/', auth, async (req, res) => {
    const { cargo } = req.body;
    const [result] = await db.query("INSERT INTO cargo (cargo) VALUES (?)", [cargo]);
    res.json({ msg: 'Cargo creado', id: result.insertId });
});

// Editar cargo
router.put('/:id', auth, async (req, res) => {
    const { cargo } = req.body;
    await db.query("UPDATE cargo SET cargo=? WHERE id_cargo=?", [cargo, req.params.id]);
    res.json({ msg: 'Cargo actualizado' });
});

// Eliminar cargo
router.delete('/:id', auth, async (req, res) => {
    await db.query("DELETE FROM cargo WHERE id_cargo=?", [req.params.id]);
    res.json({ msg: 'Cargo eliminado' });
});

module.exports = router;
