const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { getAll, update } = require('../controllers/machineController');
router.get('/', auth, getAll);
router.put('/:id', auth, update);
module.exports = router;
