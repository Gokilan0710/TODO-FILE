const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataFilePath = path.join(__dirname, '../data/todos.json');

// Helper: Read todos from file
function readTodos() {
  const data = fs.readFileSync(dataFilePath, 'utf-8');
  return JSON.parse(data);
}

// Helper: Write todos to file
function writeTodos(todos) {
  fs.writeFileSync(dataFilePath, JSON.stringify(todos, null, 2));
}

// ─────────────────────────────────────────
// GET /todos — fetch all todos
// Optional query: ?completed=true/false
//                 ?priority=high/medium/low
// ─────────────────────────────────────────
router.get('/', (req, res) => {
  try {
    let todos = readTodos();

    // Filter by completed status
    if (req.query.completed !== undefined) {
      const isCompleted = req.query.completed === 'true';
      todos = todos.filter(t => t.completed === isCompleted);
    }

    // Filter by priority
    if (req.query.priority) {
      todos = todos.filter(t => t.priority === req.query.priority);
    }

    res.json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to read todos.' });
  }
});

// ─────────────────────────────────────────
// GET /todos/:id — fetch a single todo
// ─────────────────────────────────────────
router.get('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const todo = todos.find(t => t.id === req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found.' });
    }

    res.json({ success: true, data: todo });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to read todo.' });
  }
});

// ─────────────────────────────────────────
// POST /todos — create a new todo
// Body: { title, description, priority, dueDate }
// ─────────────────────────────────────────
router.post('/', (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({ success: false, message: 'Title is required.' });
    }

    const validPriorities = ['high', 'medium', 'low'];
    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({ success: false, message: 'Priority must be high, medium, or low.' });
    }

    const newTodo = {
      id: uuidv4(),
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: false,
      priority: priority || 'medium',
      dueDate: dueDate || null,
      createdAt: new Date().toISOString()
    };

    const todos = readTodos();
    todos.push(newTodo);
    writeTodos(todos);

    res.status(201).json({ success: true, data: newTodo });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to create todo.' });
  }
});

// ─────────────────────────────────────────
// PUT /todos/:id — update an existing todo
// Body: any of { title, description, priority, dueDate, completed }
// ─────────────────────────────────────────
router.put('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const index = todos.findIndex(t => t.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Todo not found.' });
    }

    const { title, description, priority, dueDate, completed } = req.body;

    const validPriorities = ['high', 'medium', 'low'];
    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({ success: false, message: 'Priority must be high, medium, or low.' });
    }

    // Merge existing todo with updated fields
    const updatedTodo = {
      ...todos[index],
      title: title !== undefined ? title.trim() : todos[index].title,
      description: description !== undefined ? description.trim() : todos[index].description,
      priority: priority !== undefined ? priority : todos[index].priority,
      dueDate: dueDate !== undefined ? dueDate : todos[index].dueDate,
      completed: completed !== undefined ? completed : todos[index].completed,
      updatedAt: new Date().toISOString()
    };

    todos[index] = updatedTodo;
    writeTodos(todos);

    res.json({ success: true, data: updatedTodo });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update todo.' });
  }
});

// ─────────────────────────────────────────
// DELETE /todos/:id — delete a todo
// ─────────────────────────────────────────
router.delete('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const index = todos.findIndex(t => t.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Todo not found.' });
    }

    const deleted = todos.splice(index, 1)[0];
    writeTodos(todos);

    res.json({ success: true, message: 'Todo deleted.', data: deleted });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete todo.' });
  }
});

module.exports = router;
