const express = require('express');
const db = require('../db');
const router = express.Router();

const USER_ID = 'user1';

// GET cart
router.get('/', (req, res) => {
  db.all(`SELECT * FROM cart WHERE userId = ?`, [USER_ID], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const total = rows.reduce((sum, item) => sum + item.price * item.qty, 0);
    res.json({ items: rows, total });
  });
});

// POST add to cart
router.post('/', (req, res) => {
  const { productId, name, price, qty = 1 } = req.body;
  if (!productId || !name || !price) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.get(`SELECT * FROM cart WHERE productId = ? AND userId = ?`, [productId, USER_ID], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });

    if (row) {
      db.run(`UPDATE cart SET qty = qty + ? WHERE id = ?`, [qty, row.id], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: row.id, qty: row.qty + qty });
      });
    } else {
      db.run(
        `INSERT INTO cart (productId, name, price, qty, userId) VALUES (?, ?, ?, ?, ?)`,
        [productId, name, price, qty, USER_ID],
        function (err) {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ id: this.lastID, qty });
        }
      );
    }
  });
});

// DELETE item
router.delete('/:id', (req, res) => {
  db.run(`DELETE FROM cart WHERE id = ? AND userId = ?`, [req.params.id, USER_ID], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Item not found' });
    res.json({ success: true });
  });
});

// POST checkout
router.post('/checkout', (req, res) => {
  const { cartItems, name, email } = req.body;
  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const receipt = {
    receiptId: `REC${Date.now()}`,
    customer: { name, email },
    items: cartItems,
    total,
    timestamp: new Date().toISOString(),
    status: 'success'
  };

  db.run(`DELETE FROM cart WHERE userId = ?`, [USER_ID]);
  res.json(receipt);
});

module.exports = router;