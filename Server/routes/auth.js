const express = require("express");
const router = express.Router();

const { register, login } = require('../controllers/authController'); // Removed getMe
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
// router.get('/me', protect, getMe); // COMMENTED OUT

module.exports = router;