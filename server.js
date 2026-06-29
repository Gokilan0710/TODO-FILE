const express = require('express');
const cors = require('cors');
const path = require('path');

const todosRouter = require('./routes/todos');

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middleware ───────────────────────────
app.use(cors());                   // Allow frontend to call this API
app.use(express.json());           // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// ─── Routes ──────────────────────────────
app.use('/todos', todosRouter);

// ─── Health check ─────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'Ziptrrip Todo API is running!',
    version: '1.0.0',
    endpoints: {
      'GET    /todos':          'Get all todos',
      'GET    /todos/:id':      'Get a single todo',
      'POST   /todos':          'Create a new todo',
      'PUT    /todos/:id':      'Update a todo',
      'DELETE /todos/:id':      'Delete a todo'
    }
  });
});

// ─── 404 Handler ─────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// ─── Start Server ─────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Ziptrrip Todo API running at http://localhost:${PORT}`);
  console.log(`📋  Endpoints available at http://localhost:${PORT}/todos\n`);
});
