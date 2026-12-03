const Task = require('../models/Task');

function canAccessTask(task, user) {
  if (user.role === 'advisor' || user.role === 'admin') {
    return true;
  }
  return task.user.toString() === user._id.toString();
}

async function createTask(req, res, next) {
  try {
    const { title, description, category, priority, status, dueDate } = req.body;
    const task = await Task.create({
      user: req.user._id,
      title,
      description: description || '',
      category: category || 'General',
      priority: priority || 'medium',
      status: status || 'pending',
      dueDate: dueDate ? new Date(dueDate) : null,
    });

    return res.status(201).json({
      success: true,
      message: 'Task created successfully.',
      data: { task },
    });
  } catch (error) {
    return next(error);
  }
}

async function getTasks(req, res, next) {
  try {
    const filter = {};
    if (req.user.role === 'client') {
      filter.user = req.user._id;
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.priority) {
      filter.priority = req.query.priority;
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.search) {
      const regex = new RegExp(req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: regex }, { description: regex }];
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: { tasks },
    });
  } catch (error) {
    return next(error);
  }
}

async function getTaskById(req, res, next) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    if (!canAccessTask(task, req.user)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to access this task.',
      });
    }

    return res.status(200).json({
      success: true,
      data: { task },
    });
  } catch (error) {
    return next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    if (!canAccessTask(task, req.user)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to update this task.',
      });
    }

    const allowedFields = ['title', 'description', 'category', 'priority', 'status', 'dueDate'];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        if (field === 'dueDate') {
          task.dueDate = req.body.dueDate ? new Date(req.body.dueDate) : null;
        } else {
          task[field] = req.body[field];
        }
      }
    });

    await task.save();
    return res.status(200).json({
      success: true,
      message: 'Task updated successfully.',
      data: { task },
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    if (!canAccessTask(task, req.user)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to delete this task.',
      });
    }

    await task.deleteOne();
    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully.',
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
