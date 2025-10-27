const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// LOGIN
router.post('/login', async (req, res) => {
    const { nombre_usuario, pasword } = req.body;
    try {
        const [rows] = await db.query("SELECT * FROM usuario WHERE nombre_usuario = ?", [nombre_usuario]);
        if (rows.length === 0) return res.status(400).json({ msg: 'Usuario no encontrado' });

        const user = rows[0];
        const isMatch = await bcrypt.compare(pasword, user.pasword);
        if (!isMatch) return res.status(400).json({ msg: 'Contraseña incorrecta' });

        const token = jwt.sign({ id_usuario: user.id_usuario, nivel: user.nivel }, 'secretkey', { expiresIn: '1h' });
        res.json({ token, user: { id_usuario: user.id_usuario, nombre_usuario: user.nombre_usuario, nivel: user.nivel } });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

module.exports = router;
