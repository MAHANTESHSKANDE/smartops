const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { getAll, create } = require('../controllers/employeeController');
router.get('/', auth, getAll);
router.post('/', auth, create);
module.exports = router;