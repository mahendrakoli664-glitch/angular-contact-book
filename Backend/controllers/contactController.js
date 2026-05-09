const Contact = require('../models/Contact');
const User = require('../models/User');

// @desc    Add new contact
// @route   POST /api/contacts/add
// @access  Private (Needs userId in body)
const addContact = async (req, res) => {
  const { userId, name, contact_no } = req.body;

  if (!userId || !name || !contact_no) {
    return res.status(400).json({ message: 'Please add all fields' });
  }

  try {
    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const contact = await Contact.create({
      userId,
      name,
      contact_no,
    });

    res.status(201).json({
      contact,
      message: 'Contact added successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all contacts for a user
// @route   GET /api/contacts/view/:userId
// @access  Private
const getContacts = async (req, res) => {
  const { userId } = req.params;

  try {
    const contacts = await Contact.find({ userId });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a contact
// @route   PUT /api/contacts/update/:id
// @access  Private
const updateContact = async (req, res) => {
  const { id } = req.params;
  const { name, contact_no } = req.body;

  try {
    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    contact.name = name || contact.name;
    contact.contact_no = contact_no || contact.contact_no;

    const updatedContact = await contact.save();
    res.json({
      contact: updatedContact,
      message: 'Contact updated successfully',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a contact
// @route   DELETE /api/contacts/delete/:id
// @access  Private
const deleteContact = async (req, res) => {
  const { id } = req.params;

  try {
    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    await contact.deleteOne();
    res.json({ id, message: 'Contact removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addContact,
  getContacts,
  updateContact,
  deleteContact,
};
