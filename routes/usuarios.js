const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const auth = require('../middleware/auth');

// Listar usuarios
router.get('/', auth, async (req, res) => {
    const [rows] = await db.query(`
        SELECT u.*, e.nombre, e.paterno, e.materno 
        FROM usuario u 
        LEFT JOIN empleado e ON u.id_empleado = e.id_empleado
    `);
    res.json(rows);
});

// Obtener usuario por ID
router.get('/:id', auth, async (req, res) => {
    const [rows] = await db.query("SELECT * FROM usuario WHERE id_usuario=?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ msg: 'Usuario no encontrado' });
    res.json(rows[0]);
});

// Crear usuario
router.post('/', auth, async (req, res) => {
    const { id_empleado, nombre_usuario, pasword, nivel, estado, file } = req.body;
    const hashedPassword = await bcrypt.hash(pasword, 10);
    const [result] = await db.query(
        "INSERT INTO usuario (id_empleado, nombre_usuario, pasword, nivel, estado, file) VALUES (?, ?, ?, ?, ?, ?)",
        [id_empleado, nombre_usuario, hashedPassword, nivel, estado, file]
    );
    res.json({ msg: 'Usuario creado', id: result.insertId });
});

// Editar usuario
router.put('/:id', auth, async (req, res) => {
    const { id_empleado, nombre_usuario, pasword, nivel, estado, file } = req.body;
    const hashedPassword = await bcrypt.hash(pasword, 10);
    await db.query(
        "UPDATE usuario SET id_empleado=?, nombre_usuario=?, pasword=?, nivel=?, estado=?, file=? WHERE id_usuario=?",
        [id_empleado, nombre_usuario, hashedPassword, nivel, estado, file, req.params.id]
    );
    res.json({ msg: 'Usuario actualizado' });
});

// Eliminar usuario
router.delete('/:id', auth, async (req, res) => {
    await db.query("DELETE FROM usuario WHERE id_usuario=?", [req.params.id]);
    res.json({ msg: 'Usuario eliminado' });
});

module.exports = router;
