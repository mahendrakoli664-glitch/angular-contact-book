const express = require('express');
const router = express.Router();
const {
  addContact,
  getContacts,
  updateContact,
  deleteContact,
} = require('../controllers/contactController');

router.post('/add', addContact);
router.get('/view/:userId', getContacts);
router.post('/update/:id', updateContact);
router.get('/delete/:id', deleteContact);

module.exports = router;
