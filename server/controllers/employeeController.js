const pool = require('../config/db');

exports.getAll = async (req, res) => {
  const result = await pool.query('SELECT * FROM employees ORDER BY id');
  res.json(result.rows);
};

exports.create = async (req, res) => {
  const { name, department, shift, status } = req.body;
  await pool.query(
    'INSERT INTO employees (name, department, shift, status) VALUES ($1,$2,$3,$4)',
    [name, department, shift, status]
  );
  res.json({ message: 'Employee added' });
};