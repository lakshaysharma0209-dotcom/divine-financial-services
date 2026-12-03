const { body, param } = require('express-validator');
const { TASK_CATEGORIES, TASK_PRIORITIES, TASK_STATUSES } = require('../models/Task');

const taskIdParamValidator = [
  param('id').isMongoId().withMessage('Invalid task ID.'),
];

const createTaskValidator = [
  body('title')
    .trim()
    .isLength({ min: 2, max: 160 })
    .withMessage('Task title must be between 2 and 160 characters.'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters.'),
  body('category')
    .optional()
    .isIn(TASK_CATEGORIES)
    .withMessage(`Category must be one of: ${TASK_CATEGORIES.join(', ')}.`),
  body('priority')
    .optional()
    .isIn(TASK_PRIORITIES)
    .withMessage(`Priority must be one of: ${TASK_PRIORITIES.join(', ')}.`),
  body('status')
    .optional()
    .isIn(TASK_STATUSES)
    .withMessage(`Status must be one of: ${TASK_STATUSES.join(', ')}.`),
  body('dueDate')
    .optional({ values: 'null' })
    .custom((value) => {
      if (value === '' || value === null || value === undefined) return true;
      if (Number.isNaN(Date.parse(value))) {
        throw new Error('Due date must be a valid ISO date.');
      }
      return true;
    }),
];

const updateTaskValidator = [
  ...taskIdParamValidator,
  body('title')
    .optional()
    .trim()
    .isLength({ min: 2, max: 160 })
    .withMessage('Task title must be between 2 and 160 characters.'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters.'),
  body('category')
    .optional()
    .isIn(TASK_CATEGORIES)
    .withMessage(`Category must be one of: ${TASK_CATEGORIES.join(', ')}.`),
  body('priority')
    .optional()
    .isIn(TASK_PRIORITIES)
    .withMessage(`Priority must be one of: ${TASK_PRIORITIES.join(', ')}.`),
  body('status')
    .optional()
    .isIn(TASK_STATUSES)
    .withMessage(`Status must be one of: ${TASK_STATUSES.join(', ')}.`),
  body('dueDate')
    .optional({ values: 'null' })
    .custom((value) => {
      if (value === '' || value === null || value === undefined) return true;
      if (Number.isNaN(Date.parse(value))) {
        throw new Error('Due date must be a valid ISO date.');
      }
      return true;
    }),
];

module.exports = { taskIdParamValidator, createTaskValidator, updateTaskValidator };
