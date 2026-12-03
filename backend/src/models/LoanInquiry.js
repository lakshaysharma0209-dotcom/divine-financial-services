const crypto = require('crypto');
const mongoose = require('mongoose');

const LOAN_TYPES = [
  'Personal Loan',
  'Business Loan',
  'Home Loan',
  'Mortgage Loan',
  'Loan Against Property',
  'Education Loan',
  'Vehicle Loan',
  'Gold Loan',
  'Working Capital Loan',
  'MSME Loan',
  'Debt Consolidation Assistance',
  'Customized Loan Solutions',
  'Loan Recovery Consultancy',
];

const EMPLOYMENT_TYPES = [
  'Salaried',
  'Self-Employed Professional',
  'Business Owner / MSME',
  'Financial Institution / Lender',
  'Student / Co-Applicant',
];

const CONSULTATION_MODES = ['Phone Call', 'WhatsApp', 'Email', 'In-Office Visit'];
const INQUIRY_STATUSES = ['pending', 'in_review', 'approved', 'resolved', 'closed'];

function generateReferenceCode() {
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  const year = new Date().getFullYear();
  return `DFS-${year}-${randomPart}`;
}

const loanInquirySchema = new mongoose.Schema(
  {
    referenceCode: {
      type: String,
      unique: true,
      default: generateReferenceCode,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [120, 'Full name cannot exceed 120 characters'],
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    loanType: {
      type: String,
      required: [true, 'Loan type is required'],
      enum: LOAN_TYPES,
    },
    amount: {
      type: Number,
      required: [true, 'Required loan amount is required'],
      min: [10000, 'Loan amount must be at least 10,000'],
    },
    employmentType: {
      type: String,
      required: [true, 'Employment type is required'],
      enum: EMPLOYMENT_TYPES,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      minlength: [2, 'City must be at least 2 characters'],
    },
    contactPreference: {
      type: String,
      enum: CONSULTATION_MODES,
      default: 'Phone Call',
    },
    message: {
      type: String,
      trim: true,
      maxlength: [1500, 'Message cannot exceed 1500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: INQUIRY_STATUSES,
      default: 'pending',
    },
    advisorNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('LoanInquiry', loanInquirySchema);
module.exports.LOAN_TYPES = LOAN_TYPES;
module.exports.EMPLOYMENT_TYPES = EMPLOYMENT_TYPES;
module.exports.CONSULTATION_MODES = CONSULTATION_MODES;
module.exports.INQUIRY_STATUSES = INQUIRY_STATUSES;
