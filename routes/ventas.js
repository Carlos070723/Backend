const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// Listar ventas
router.get('/', auth, async (req, res) => {
    const [rows] = await db.query(`
        SELECT v.*, e.nombre as empleado_nombre, c.razonsocial as cliente_nombre
        FROM ventas v
        LEFT JOIN empleado e ON v.id_empleado = e.id_empleado
        LEFT JOIN cliente c ON v.id_cliente = c.id_cliente
    `);
    res.json(rows);
});

// Obtener venta por ID
router.get('/:id', auth, async (req, res) => {
    const [ventas] = await db.query("SELECT * FROM ventas WHERE id_venta=?", [req.params.id]);
    if (ventas.length === 0) return res.status(404).json({ msg: 'Venta no encontrada' });

    const [detalles] = await db.query("SELECT * FROM detalle_venta WHERE id_venta=?", [req.params.id]);
    res.json({ venta: ventas[0], detalles });
});

// Crear venta
router.post('/', auth, async (req, res) => {
    const { id_empleado, id_cliente, fecha, detalles } = req.body;
    const [result] = await db.query("INSERT INTO ventas (id_empleado, id_cliente, fecha) VALUES (?, ?, ?)", [id_empleado, id_cliente, fecha]);
    const id_venta = result.insertId;

    for (const d of detalles) {
        await db.query(
            "INSERT INTO detalle_venta (id_venta, id_producto, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)",
            [id_venta, d.id_producto, d.cantidad, d.precio_unitario, d.subtotal]
        );
    }

    res.json({ msg: 'Venta creada', id_venta });
});

// Editar venta (solo info general)
router.put('/:id', auth, async (req, res) => {
    const { id_empleado, id_cliente, fecha } = req.body;
    await db.query("UPDATE ventas SET id_empleado=?, id_cliente=?, fecha=? WHERE id_venta=?", [id_empleado, id_cliente, fecha, req.params.id]);
    res.json({ msg: 'Venta actualizada' });
});

// Eliminar venta y detalles
router.delete('/:id', auth, async (req, res) => {
    await db.query("DELETE FROM detalle_venta WHERE id_venta=?", [req.params.id]);
    await db.query("DELETE FROM ventas WHERE id_venta=?", [req.params.id]);
    res.json({ msg: 'Venta eliminada' });
});

module.exports = router;
