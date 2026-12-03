const mongoose = require('mongoose');

const emiCalculationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    loanType: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 50000,
      max: 50000000,
    },
    interestRate: {
      type: Number,
      required: true,
      min: 1,
      max: 36,
    },
    tenureYears: {
      type: Number,
      required: true,
      min: 1,
      max: 30,
    },
    monthlyEmi: {
      type: Number,
      required: true,
    },
    totalInterest: {
      type: Number,
      required: true,
    },
    totalPayable: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('EmiCalculation', emiCalculationSchema);
