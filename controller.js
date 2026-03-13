// ============================================================
// CONTROLLER
// Wires the Model and View together; handles all user events.
// Uses Event Delegation on list containers.
// ============================================================

const Controller = (() => {

  // ── Init ──────────────────────────────────────────────────

  async function init() {
    // Try loading from localStorage first (Bonus persistence)
    const hadStored = Model.loadFromStorage();

    if (hadStored) {
      renderAll();
    } else {
      // Fall back to fetching from dummyjson API
      try {
        await Model.fetchTodos();
        Model.saveToStorage();
        renderAll();
      } catch (err) {
        console.error('Error fetching todos:', err);
      }
    }

    bindEvents();
  }

  // ── Render Helper ─────────────────────────────────────────

  function renderAll() {
    View.renderLists(Model.getPending(), Model.getCompleted());
  }

  // ── Event Binding ─────────────────────────────────────────

  function bindEvents() {
    // Submit new todo (button click)
    View.submitBtn.addEventListener('click', handleAdd);

    // Submit new todo (Enter key)
    View.todoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleAdd();
    });

    // Event Delegation – Pending list
    View.pendingList.addEventListener('click', handleListClick);

    // Event Delegation – Completed list
    View.completedList.addEventListener('click', handleListClick);
  }

  // ── Delegated Click Handler ───────────────────────────────

  function handleListClick(e) {
    const btn = e.target.closest('button');
    if (!btn) return;

    const li = btn.closest('.todo-item');
    if (!li) return;

    const id = parseInt(li.dataset.id, 10);

    if (btn.classList.contains('btn-delete')) {
      handleDelete(id);
    } else if (btn.classList.contains('btn-toggle')) {
      handleToggle(id);
    } else if (btn.classList.contains('btn-edit')) {
      // Check if we're in editing mode or saving mode
      const isInEditMode = !!li.querySelector('.todo-title-input');
      if (isInEditMode) {
        handleSave(id, li);
      } else {
        View.enableEditMode(li);
      }
    }
  }

  // ── Handlers ─────────────────────────────────────────────

  async function handleAdd() {
    const title = View.getInputValue();
    if (!title) return;

    try {
      await Model.addTodo(title);
      Model.saveToStorage();
      View.clearInput();
      renderAll();
    } catch (err) {
      console.error('Error adding todo:', err);
    }
  }

  async function handleDelete(id) {
    try {
      await Model.deleteTodo(id);
      Model.saveToStorage();
      renderAll();
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  }

  async function handleToggle(id) {
    try {
      await Model.toggleCompleted(id);
      Model.saveToStorage();
      renderAll();
    } catch (err) {
      console.error('Error toggling todo:', err);
    }
  }

  async function handleSave(id, li) {
    const input = li.querySelector('.todo-title-input');
    const newTitle = input ? input.value.trim() : '';

    if (!newTitle) return;

    try {
      const updated = await Model.editTodo(id, newTitle);
      Model.saveToStorage();
      // Update inline without full re-render for smooth UX
      View.disableEditMode(li, updated.todo);
    } catch (err) {
      console.error('Error editing todo:', err);
    }
  }

  return { init };
})();

// ── Bootstrap ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', Controller.init);
