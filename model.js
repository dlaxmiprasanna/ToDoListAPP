// ============================================================
// MODEL
// Responsible for data management and API communication.
// ============================================================

const Model = (() => {
  const BASE_URL = 'https://dummyjson.com/todos';

  // Local in-memory state
  let todos = [];

  // ── Getters ──────────────────────────────────────────────

  function getAll() {
    return todos;
  }

  function getPending() {
    return todos.filter(t => !t.completed);
  }

  function getCompleted() {
    return todos.filter(t => t.completed);
  }

  function findById(id) {
    return todos.find(t => t.id === id) || null;
  }

  // ── API: Fetch all todos ──────────────────────────────────

  async function fetchTodos() {
    const response = await fetch(`${BASE_URL}?limit=10`);
    if (!response.ok) throw new Error('Failed to fetch todos');
    const data = await response.json();
    todos = data.todos;   // store locally
    return todos;
  }

  // ── API: Add todo ────────────────────────────────────────

  async function addTodo(title) {
    const response = await fetch(`${BASE_URL}/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        todo: title,
        completed: false,
        userId: 1,
      }),
    });
    if (!response.ok) throw new Error('Failed to add todo');
    const newTodo = await response.json();

    // dummyjson returns the new todo – add it locally
    // Use a local unique ID to avoid server ID collisions
    const localTodo = {
      id: newTodo.id || Date.now(),
      todo: newTodo.todo || title,
      completed: false,
    };
    todos.unshift(localTodo);
    return localTodo;
  }

  // ── Delete todo (local) ──────────────────────────────────

  async function deleteTodo(id) {
    // Remove from local in-memory list only so it works
    // for both fetched and locally-created todos.
    todos = todos.filter(t => t.id !== id);
    return id;
  }

  // ── API: Toggle completed ────────────────────────────────

  async function toggleCompleted(id) {
    const todo = findById(id);
    if (!todo) throw new Error('Todo not found');

    const newStatus = !todo.completed;
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: newStatus }),
    });
    if (!response.ok) throw new Error('Failed to update todo');

    // Update locally after success
    todo.completed = newStatus;
    return todo;
  }

  // ── Edit title (local) ───────────────────────────────────

  async function editTodo(id, newTitle) {
    const todo = findById(id);
    if (!todo) throw new Error('Todo not found');

    // Update locally; ignore remote API for edits so it
    // always works for locally-created / stored items.
    todo.todo = newTitle;
    return todo;
  }

  // ── localStorage persistence (Bonus) ────────────────────

  function saveToStorage() {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  function loadFromStorage() {
    const stored = localStorage.getItem('todos');
    if (stored) {
      todos = JSON.parse(stored);
      return true;
    }
    return false;
  }

  return {
    getAll,
    getPending,
    getCompleted,
    findById,
    fetchTodos,
    addTodo,
    deleteTodo,
    toggleCompleted,
    editTodo,
    saveToStorage,
    loadFromStorage,
  };
})();
