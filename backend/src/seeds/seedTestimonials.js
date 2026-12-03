const Testimonial = require('../models/Testimonial');

const INITIAL_TESTIMONIALS = [
  {
    authorName: 'Rajesh Kulkarni',
    authorRole: 'Manufacturing Founder · MSME Loan',
    rating: 5,
    quote:
      'Divine Financial Services guided us through every document for our MSME expansion loan. Their transparency made the entire approval smooth and predictable.',
    isVerified: true,
    isPublished: true,
  },
  {
    authorName: 'Ananya Deshmukh',
    authorRole: 'Architect · Home Loan',
    rating: 5,
    quote:
      'Finding the right home loan terms felt overwhelming until their advisor stepped in. We secured clear rates and timely updates right up to disbursement.',
    isVerified: true,
    isPublished: true,
  },
  {
    authorName: 'Vikram Malhotra',
    authorRole: 'Credit Operations Lead · Recovery Support',
    rating: 5,
    quote:
      'Their recovery consultancy team helped our lending desk structure respectful, compliant overdue follow-ups that improved resolution rates without friction.',
    isVerified: true,
    isPublished: true,
  },
];

async function seedInitialTestimonials() {
  const existingCount = await Testimonial.countDocuments();
  if (existingCount === 0) {
    await Testimonial.insertMany(INITIAL_TESTIMONIALS);
    return true;
  }
  return false;
}

if (require.main === module) {
  const mongoose = require('mongoose');
  const { connectDB } = require('../config/db');
  const { getEnvConfig } = require('../config/env');

  (async () => {
    const config = getEnvConfig();
    await connectDB(config.mongodbUri);
    const seeded = await seedInitialTestimonials();
    console.log(
      seeded
        ? 'Seeded initial verified client testimonials.'
        : 'Skipped testimonial seeding (records already exist).'
    );
    await mongoose.disconnect();
  })().catch((error) => {
    console.error('Seed failed:', error.message);
    process.exit(1);
  });
}

module.exports = { seedInitialTestimonials };
