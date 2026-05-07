const pool = require('../config/db');

exports.getAll = async (req, res) => {
  const result = await pool.query('SELECT * FROM alerts ORDER BY created_at DESC LIMIT 50');
  res.json(result.rows);
};

exports.create = async (req, res) => {
  const { machine_id, type, message, severity } = req.body;
  await pool.query(
    'INSERT INTO alerts (machine_id, type, message, severity) VALUES ($1,$2,$3,$4)',
    [machine_id, type, message, severity]
  );
  res.json({ message: 'Alert created' });
};