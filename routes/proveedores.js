const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// CRUD Proveedor
router.get('/', auth, async (req, res) => {
  const [rows] = await db.query('SELECT * FROM proveedor');
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  const { empresa, contacto, mail, telefono, direccion } = req.body;
  const [result] = await db.query('INSERT INTO proveedor (empresa, contacto, mail, telefono, direccion) VALUES (?,?,?,?,?)',
    [empresa, contacto, mail, telefono, direccion]);
  res.json({ msg: 'Proveedor creado', id: result.insertId });
});

router.put('/:id', auth, async (req, res) => {
  const { empresa, contacto, mail, telefono, direccion } = req.body;
  await db.query('UPDATE proveedor SET empresa=?, contacto=?, mail=?, telefono=?, direccion=? WHERE id_proveedor=?',
    [empresa, contacto, mail, telefono, direccion, req.params.id]);
  res.json({ msg: 'Proveedor actualizado' });
});

router.delete('/:id', auth, async (req, res) => {
  await db.query('DELETE FROM proveedor WHERE id_proveedor=?', [req.params.id]);
  res.json({ msg: 'Proveedor eliminado' });
});

// CRUD Productos de proveedor
router.get('/:id/productos', auth, async (req, res) => {
  const [rows] = await db.query('SELECT * FROM producto WHERE id_proveedor=?', [req.params.id]);
  res.json(rows);
});

router.post('/:id/productos', auth, async (req, res) => {
  const { nombreproducto, descripcion, estado, precio, stock, tipo } = req.body;
  const [result] = await db.query('INSERT INTO producto (id_proveedor, nombreproducto, descripcion, estado, precio, stock, tipo) VALUES (?,?,?,?,?,?,?)',
    [req.params.id, nombreproducto, descripcion, estado, precio, stock, tipo]);
  res.json({ msg: 'Producto creado', id: result.insertId });
});

router.put('/productos/:id', auth, async (req, res) => {
  const { nombreproducto, descripcion, estado, precio, stock, tipo } = req.body;
  await db.query('UPDATE producto SET nombreproducto=?, descripcion=?, estado=?, precio=?, stock=?, tipo=? WHERE id_producto=?',
    [nombreproducto, descripcion, estado, precio, stock, tipo, req.params.id]);
  res.json({ msg: 'Producto actualizado' });
});

router.delete('/productos/:id', auth, async (req, res) => {
  await db.query('DELETE FROM producto WHERE id_producto=?', [req.params.id]);
  res.json({ msg: 'Producto eliminado' });
});

module.exports = router;

