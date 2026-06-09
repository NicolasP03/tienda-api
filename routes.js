const express = require('express');
const router = express.Router();
const db = require('./db');

// GET todos
router.get('/', (req, res) => {
  db.query('SELECT * FROM productos', (err, result) => {
    res.json(result);
  });
});

// GET por ID
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM productos WHERE id = ?', [req.params.id], (err, result) => {
    res.json(result);
  });
});

// POST
router.post('/', (req, res) => {
  const { nombre, precio, stock } = req.body;
  db.query(
    'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)',
    [nombre, precio, stock],
    () => res.json({ mensaje: 'Producto creado' })
  );
});

// PUT
router.put('/:id', (req, res) => {
  const { nombre, precio, stock } = req.body;
  db.query(
    'UPDATE productos SET nombre=?, precio=?, stock=? WHERE id=?',
    [nombre, precio, stock, req.params.id],
    () => res.json({ mensaje: 'Producto actualizado' })
  );
});

// DELETE
router.delete('/:id', (req, res) => {
  db.query(
    'DELETE FROM productos WHERE id=?',
    [req.params.id],
    () => res.json({ mensaje: 'Producto eliminado' })
  );
});

module.exports = router;