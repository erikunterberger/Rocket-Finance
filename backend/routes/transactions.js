const express = require('express');
const db = require('../db');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Every route below requires a valid login token
router.use(authenticateToken);

// GET all of the logged-in user's transactions
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM transactions WHERE user_id = ? ORDER BY transaction_date DESC',
      [req.userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ADD a transaction
router.post('/', async (req, res) => {
  try {
    const { description, amount, category, transaction_date, type } = req.body;
    const [result] = await db.query(
      `INSERT INTO transactions
       (user_id, description, amount, category, transaction_date, type)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.userId, description, amount, category, transaction_date, type]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE a transaction (only if it belongs to this user)
router.delete('/:id', async (req, res) => {
  try {
    await db.query(
      'DELETE FROM transactions WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// SUMMARY — spending grouped by category (powers the pie chart)
router.get('/summary/by-category', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT category, SUM(amount) AS total
       FROM transactions
       WHERE user_id = ? AND type = 'expense'
       GROUP BY category`,
      [req.userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;