const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Listar compras
router.get('/', auth, async (req, res) => {
    const [rows] = await db.query(`
        SELECT c.*, e.nombre as empleado_nombre
        FROM compra c
        LEFT JOIN empleado e ON c.id_empleado = e.id_empleado
    `);
    res.json(rows);
});

// Obtener compra por ID
router.get('/:id', auth, async (req, res) => {
    const [compras] = await db.query("SELECT * FROM compra WHERE id_compra=?", [req.params.id]);
    if (compras.length === 0) return res.status(404).json({ msg: 'Compra no encontrada' });

    const [detalles] = await db.query("SELECT * FROM detalle_compra WHERE id_compra=?", [req.params.id]);
    res.json({ compra: compras[0], detalles });
});

// Crear compra
router.post('/', auth, async (req, res) => {
    const { id_empleado, fecha, detalles } = req.body;
    const [result] = await db.query("INSERT INTO compra (id_empleado, fecha) VALUES (?, ?)", [id_empleado, fecha]);
    const id_compra = result.insertId;

    for (const d of detalles) {
        await db.query(
            "INSERT INTO detalle_compra (id_compra, id_producto, cantidad_compra, costo_compra) VALUES (?, ?, ?, ?)",
            [id_compra, d.id_producto, d.cantidad_compra, d.costo_compra]
        );
    }

    res.json({ msg: 'Compra creada', id_compra });
});

// Editar compra (solo info general)
router.put('/:id', auth, async (req, res) => {
    const { id_empleado, fecha } = req.body;
    await db.query("UPDATE compra SET id_empleado=?, fecha=? WHERE id_compra=?", [id_empleado, fecha, req.params.id]);
    res.json({ msg: 'Compra actualizada' });
});

// Eliminar compra y detalles
router.delete('/:id', auth, async (req, res) => {
    await db.query("DELETE FROM detalle_compra WHERE id_compra=?", [req.params.id]);
    await db.query("DELETE FROM compra WHERE id_compra=?", [req.params.id]);
    res.json({ msg: 'Compra eliminada' });
});

module.exports = router;
