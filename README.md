# Ziptrrip Todo — Backend API

Node.js + Express REST API for the Ziptrrip Todo application. Data is saved to a local JSON file.

---

## Folder Structure

```
ziptrrip-backend/
├── server.js          → App entry point, middleware, route registration
├── routes/
│   └── todos.js       → All CRUD route handlers
├── data/
│   └── todos.json     → Local JSON file used as the database
├── package.json
└── README.md
```

---

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
node server.js
```

### 3. For development (auto-restart on save)
```bash
npm run dev
```

Server runs at: **http://localhost:3001**

---

## API Endpoints

### GET /todos
Fetch all todos.

**Optional query filters:**
- `?completed=true` or `?completed=false`
- `?priority=high` or `?priority=medium` or `?priority=low`

**Example:**
```
GET http://localhost:3001/todos
GET http://localhost:3001/todos?priority=high
GET http://localhost:3001/todos?completed=false
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "uuid-here",
      "title": "Review the Q3 product roadmap",
      "description": "Go through the latest roadmap doc...",
      "completed": false,
      "priority": "high",
      "dueDate": "2026-06-25",
      "createdAt": "2026-06-20T10:00:00.000Z"
    }
  ]
}
```

---

### GET /todos/:id
Fetch a single todo by ID.

**Example:**
```
GET http://localhost:3001/todos/uuid-here
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "title": "Review the Q3 product roadmap",
    "completed": false,
    "priority": "high",
    "dueDate": "2026-06-25",
    "createdAt": "2026-06-20T10:00:00.000Z"
  }
}
```

---

### POST /todos
Create a new todo.

**Request body:**
```json
{
  "title": "Fix login bug",
  "description": "Users can't log in on mobile",
  "priority": "high",
  "dueDate": "2026-07-01"
}
```

- `title` — required
- `description` — optional
- `priority` — optional (high / medium / low), defaults to medium
- `dueDate` — optional (YYYY-MM-DD format)

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "new-uuid-here",
    "title": "Fix login bug",
    "description": "Users can't log in on mobile",
    "completed": false,
    "priority": "high",
    "dueDate": "2026-07-01",
    "createdAt": "2026-06-29T12:00:00.000Z"
  }
}
```

---

### PUT /todos/:id
Update an existing todo. Send only the fields you want to change.

**Example:**
```
PUT http://localhost:3001/todos/uuid-here
```

**Request body:**
```json
{
  "completed": true
}
```

or update multiple fields:
```json
{
  "title": "Updated title",
  "priority": "low",
  "completed": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "title": "Updated title",
    "completed": true,
    "priority": "low",
    "updatedAt": "2026-06-29T12:30:00.000Z"
  }
}
```

---

### DELETE /todos/:id
Delete a todo permanently.

**Example:**
```
DELETE http://localhost:3001/todos/uuid-here
```

**Response:**
```json
{
  "success": true,
  "message": "Todo deleted.",
  "data": {
    "id": "uuid-here",
    "title": "Review the Q3 product roadmap"
  }
}
```

---

## Error Responses

| Status | Meaning |
|--------|---------|
| 400 | Bad request — missing title or invalid priority |
| 404 | Todo not found for given ID |
| 500 | Server error reading/writing file |

**Example error:**
```json
{
  "success": false,
  "message": "Title is required."
}
```

---

## Testing with Postman

1. Open Postman
2. Set method and URL (e.g. `POST http://localhost:3001/todos`)
3. Go to **Body → raw → JSON**
4. Paste your request body and hit **Send**
