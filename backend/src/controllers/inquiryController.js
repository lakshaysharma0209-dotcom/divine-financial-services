const LoanInquiry = require('../models/LoanInquiry');

function canAccessInquiry(inquiry, user) {
  if (user.role === 'advisor' || user.role === 'admin') {
    return true;
  }
  const ownerIdMatch = inquiry.user && inquiry.user.toString() === user._id.toString();
  const emailMatch = inquiry.email.toLowerCase() === user.email.toLowerCase();
  return Boolean(ownerIdMatch || emailMatch);
}

async function createInquiry(req, res, next) {
  try {
    const {
      fullName,
      mobile,
      email,
      loanType,
      amount,
      employmentType,
      city,
      contactPreference,
      message,
    } = req.body;

    const inquiry = await LoanInquiry.create({
      user: req.user ? req.user._id : null,
      fullName,
      mobile,
      email: email.toLowerCase().trim(),
      loanType,
      amount,
      employmentType,
      city,
      contactPreference: contactPreference || 'Phone Call',
      message: message || '',
    });

    return res.status(201).json({
      success: true,
      message: `Thank you, ${inquiry.fullName}. Your inquiry for ${inquiry.loanType} has been logged under reference ${inquiry.referenceCode}.`,
      data: { inquiry },
    });
  } catch (error) {
    return next(error);
  }
}

async function getInquiries(req, res, next) {
  try {
    const filter = {};
    if (req.user.role === 'client') {
      filter.$or = [{ user: req.user._id }, { email: req.user.email.toLowerCase() }];
    }
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const inquiries = await LoanInquiry.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: inquiries.length,
      data: { inquiries },
    });
  } catch (error) {
    return next(error);
  }
}

async function getInquiryById(req, res, next) {
  try {
    const inquiry = await LoanInquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Loan inquiry not found.',
      });
    }

    if (!canAccessInquiry(inquiry, req.user)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to view this inquiry.',
      });
    }

    return res.status(200).json({
      success: true,
      data: { inquiry },
    });
  } catch (error) {
    return next(error);
  }
}

async function updateInquiry(req, res, next) {
  try {
    const inquiry = await LoanInquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Loan inquiry not found.',
      });
    }

    if (req.user.role !== 'advisor' && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only advisors or administrators can update inquiry status.',
      });
    }

    if (req.body.status !== undefined) inquiry.status = req.body.status;
    if (req.body.advisorNotes !== undefined) inquiry.advisorNotes = req.body.advisorNotes;
    await inquiry.save();

    return res.status(200).json({
      success: true,
      message: 'Loan inquiry updated successfully.',
      data: { inquiry },
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteInquiry(req, res, next) {
  try {
    const inquiry = await LoanInquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Loan inquiry not found.',
      });
    }

    if (!canAccessInquiry(inquiry, req.user)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to delete this inquiry.',
      });
    }

    await inquiry.deleteOne();
    return res.status(200).json({
      success: true,
      message: 'Loan inquiry deleted successfully.',
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiry,
  deleteInquiry,
};
