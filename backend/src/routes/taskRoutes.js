const express = require('express');
const {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');
const {
  createTaskValidator,
  taskIdParamValidator,
  updateTaskValidator,
} = require('../validators/taskValidators');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getTasks)
  .post(createTaskValidator, validateRequest, createTask);

router
  .route('/:id')
  .get(taskIdParamValidator, validateRequest, getTaskById)
  .patch(updateTaskValidator, validateRequest, updateTask)
  .put(updateTaskValidator, validateRequest, updateTask)
  .delete(taskIdParamValidator, validateRequest, deleteTask);

module.exports = router;
