const pool = require('../config/db');

exports.getAll = async (req, res) => {
  const result = await pool.query('SELECT * FROM machines ORDER BY id');
  res.json(result.rows);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { status, temperature, vibration } = req.body;
  await pool.query(
    'UPDATE machines SET status=$1, temperature=$2, vibration=$3, updated_at=NOW() WHERE id=$4',
    [status, temperature, vibration, id]
  );
  res.json({ message: 'Updated' });
};