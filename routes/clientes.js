const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Listar clientes
router.get('/', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM cliente");
    res.json(rows);
});

// Obtener cliente por ID
router.get('/:id', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM cliente WHERE id_cliente=?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ msg: 'Cliente no encontrado' });
    res.json(rows[0]);
});

// Crear cliente
router.post('/', auth, async (req, res) => {
    const { razonsocial, nit_ci, estado } = req.body;
    const [result] = await db.query("INSERT INTO cliente (razonsocial, nit_ci, estado) VALUES (?, ?, ?)", [razonsocial, nit_ci, estado]);
    res.json({ msg: 'Cliente creado', id: result.insertId });
});

// Editar cliente
router.put('/:id', auth, async (req, res) => {
    const { razonsocial, nit_ci, estado } = req.body;
    await db.query("UPDATE cliente SET razonsocial=?, nit_ci=?, estado=? WHERE id_cliente=?", [razonsocial, nit_ci, estado, req.params.id]);
    res.json({ msg: 'Cliente actualizado' });
});

// Eliminar cliente
router.delete('/:id', auth, async (req, res) => {
    await db.query("DELETE FROM cliente WHERE id_cliente=?", [req.params.id]);
    res.json({ msg: 'Cliente eliminado' });
});

module.exports = router;
