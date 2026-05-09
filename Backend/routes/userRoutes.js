const express = require('express');
const router = express.Router();
const {
  updateUser,
  deleteUser,
} = require('../controllers/userController');

router.post('/update/:id', updateUser);
router.get('/delete/:id', deleteUser);

module.exports = router;
