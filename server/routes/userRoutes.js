const express = require('express');
const { registerUser, loginUser } = require('../controllers/userController');
const router = express.Router();

router.post('/register', registerUser );
router.post('/login', loginUser);
router.put('/:id',updateUser)
router.get('/')

module.exports = router;