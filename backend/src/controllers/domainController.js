const EmiCalculation = require('../models/EmiCalculation');
const Testimonial = require('../models/Testimonial');

async function getTestimonials(_req, res, next) {
  try {
    const testimonials = await Testimonial.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .limit(12);

    return res.status(200).json({
      success: true,
      count: testimonials.length,
      data: { testimonials },
    });
  } catch (error) {
    return next(error);
  }
}

async function createTestimonial(req, res, next) {
  try {
    const { authorRole, rating, quote } = req.body;
    const testimonial = await Testimonial.create({
      user: req.user._id,
      authorName: req.user.name,
      authorRole,
      rating: rating || 5,
      quote,
      isVerified: true,
      isPublished: true,
    });

    return res.status(201).json({
      success: true,
      message: 'Client feedback published successfully.',
      data: { testimonial },
    });
  } catch (error) {
    return next(error);
  }
}

async function saveCalculation(req, res, next) {
  try {
    const { loanType, amount, interestRate, tenureYears } = req.body;
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;
    const factor = Math.pow(1 + monthlyRate, totalMonths);
    const monthlyEmi = Math.round((amount * monthlyRate * factor) / (factor - 1));
    const totalPayable = Math.round(monthlyEmi * totalMonths);
    const totalInterest = Math.max(0, totalPayable - amount);

    const calculation = await EmiCalculation.create({
      user: req.user._id,
      loanType,
      amount,
      interestRate,
      tenureYears,
      monthlyEmi,
      totalInterest,
      totalPayable,
    });

    return res.status(201).json({
      success: true,
      message: 'Loan calculation saved to your portal.',
      data: { calculation },
    });
  } catch (error) {
    return next(error);
  }
}

async function getCalculations(req, res, next) {
  try {
    const calculations = await EmiCalculation.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: calculations.length,
      data: { calculations },
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteCalculation(req, res, next) {
  try {
    const calculation = await EmiCalculation.findById(req.params.id);
    if (!calculation) {
      return res.status(404).json({
        success: false,
        message: 'Saved calculation not found.',
      });
    }
    if (calculation.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to delete this calculation.',
      });
    }
    await calculation.deleteOne();
    return res.status(200).json({
      success: true,
      message: 'Saved calculation removed.',
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getTestimonials,
  createTestimonial,
  saveCalculation,
  getCalculations,
  deleteCalculation,
};
