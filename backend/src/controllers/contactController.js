const ContactMessage = require('../models/ContactMessage');

async function createContact(req, res, next) {
  try {
    const { name, contactInfo, subject, message } = req.body;
    const contactMessage = await ContactMessage.create({
      user: req.user ? req.user._id : null,
      name,
      contactInfo,
      subject,
      message,
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for contacting Divine Financial Services. Our team will respond shortly.',
      data: { contactMessage },
    });
  } catch (error) {
    return next(error);
  }
}

async function getContacts(req, res, next) {
  try {
    const filter = {};
    if (req.user.role === 'client') {
      filter.user = req.user._id;
    }
    const messages = await ContactMessage.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: messages.length,
      data: { messages },
    });
  } catch (error) {
    return next(error);
  }
}

async function updateContactStatus(req, res, next) {
  try {
    const contactMessage = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { $set: { status: req.body.status } },
      { returnDocument: 'after', runValidators: true }
    );
    if (!contactMessage) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Contact message status updated.',
      data: { contactMessage },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { createContact, getContacts, updateContactStatus };
