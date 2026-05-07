const pool = require('../config/db');

exports.getAll = async (req, res) => {
  const result = await pool.query('SELECT * FROM inventory ORDER BY id');
  res.json(result.rows);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  await pool.query('UPDATE inventory SET quantity=$1 WHERE id=$2', [quantity, id]);
  res.json({ message: 'Updated' });
};