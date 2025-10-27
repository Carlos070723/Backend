const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// LISTAR EMPLEADOS
router.get('/', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM empleado");
    res.json(rows);
});

// OBTENER EMPLEADO POR ID
router.get('/:id', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM empleado WHERE id_empleado = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ msg: 'Empleado no encontrado' });
    res.json(rows[0]);
});

// CREAR EMPLEADO
router.post('/', auth, async (req, res) => {
    const { id_cargo, ci, nombre, paterno, materno, direccion, telefono, fechanacimiento, genero, intereses } = req.body;
    const [result] = await db.query(
        "INSERT INTO empleado (id_cargo, ci, nombre, paterno, materno, direccion, telefono, fechanacimiento, genero, intereses) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [id_cargo, ci, nombre, paterno, materno, direccion, telefono, fechanacimiento, genero, intereses]
    );
    res.json({ msg: 'Empleado creado', id: result.insertId });
});

// EDITAR EMPLEADO
router.put('/:id', auth, async (req, res) => {
    const { id_cargo, ci, nombre, paterno, materno, direccion, telefono, fechanacimiento, genero, intereses } = req.body;
    await db.query(
        "UPDATE empleado SET id_cargo=?, ci=?, nombre=?, paterno=?, materno=?, direccion=?, telefono=?, fechanacimiento=?, genero=?, intereses=? WHERE id_empleado=?",
        [id_cargo, ci, nombre, paterno, materno, direccion, telefono, fechanacimiento, genero, intereses, req.params.id]
    );
    res.json({ msg: 'Empleado actualizado' });
});

// ELIMINAR EMPLEADO
router.delete('/:id', auth, async (req, res) => {
    await db.query("DELETE FROM empleado WHERE id_empleado = ?", [req.params.id]);
    res.json({ msg: 'Empleado eliminado' });
});

module.exports = router;
