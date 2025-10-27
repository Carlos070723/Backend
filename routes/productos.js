const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Listar productos
router.get('/', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM producto");
    res.json(rows);
});

// Obtener producto por ID
router.get('/:id', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM producto WHERE id_producto=?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ msg: 'Producto no encontrado' });
    res.json(rows[0]);
});

// Crear producto
router.post('/', auth, async (req, res) => {
    const { id_proveedor, nombreproducto, descripcion, estado, precio, stock, tipo, imagen } = req.body;
    const [result] = await db.query(
        "INSERT INTO producto (id_proveedor, nombreproducto, descripcion, estado, precio, stock, tipo, imagen) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [id_proveedor, nombreproducto, descripcion, estado, precio, stock, tipo, imagen]
    );
    res.json({ msg: 'Producto creado', id: result.insertId });
});

// Editar producto
router.put('/:id', auth, async (req, res) => {
    const { id_proveedor, nombreproducto, descripcion, estado, precio, stock, tipo, imagen } = req.body;
    await db.query(
        "UPDATE producto SET id_proveedor=?, nombreproducto=?, descripcion=?, estado=?, precio=?, stock=?, tipo=?, imagen=? WHERE id_producto=?",
        [id_proveedor, nombreproducto, descripcion, estado, precio, stock, tipo, imagen, req.params.id]
    );
    res.json({ msg: 'Producto actualizado' });
});

// Eliminar producto
router.delete('/:id', auth, async (req, res) => {
    await db.query("DELETE FROM producto WHERE id_producto=?", [req.params.id]);
    res.json({ msg: 'Producto eliminado' });
});

module.exports = router;
