// ============================================================
// VIEW
// Responsible for rendering the UI and exposing DOM elements.
// ============================================================

const View = (() => {
  // ── DOM References ────────────────────────────────────────
  const todoInput    = document.getElementById('todo-input');
  const submitBtn    = document.getElementById('submit-btn');
  const pendingList  = document.getElementById('pending-list');
  const completedList= document.getElementById('completed-list');

  // ── Helpers ───────────────────────────────────────────────

  function showMessage(listEl, text) {
    listEl.innerHTML = `<li class="list-message">${text}</li>`;
  }

  // Build a single <li> todo item
  // isCompleted controls which side the arrow appears and its direction
  function createTodoItem(todo) {
    const li = document.createElement('li');
    li.classList.add('todo-item');
    li.dataset.id = todo.id;

    if (todo.completed) {
      // Completed: ← arrow | title | edit | delete
      li.innerHTML = `
        <button class="btn-arrow btn-toggle" title="Move to Pending">&#8592;</button>
        <span class="todo-title">${escapeHtml(todo.todo)}</span>
        <button class="btn-edit" title="Edit">&#9998;</button>
        <button class="btn-delete" title="Delete">&#128465;</button>
      `;
    } else {
      // Pending: title | edit | delete | → arrow
      li.innerHTML = `
        <span class="todo-title">${escapeHtml(todo.todo)}</span>
        <button class="btn-edit" title="Edit">&#9998;</button>
        <button class="btn-delete" title="Delete">&#128465;</button>
        <button class="btn-arrow btn-toggle" title="Mark Complete">&#8594;</button>
      `;
    }

    return li;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ── Render ────────────────────────────────────────────────

  function renderLists(pending, completed) {
    pendingList.innerHTML = '';
    completedList.innerHTML = '';

    if (pending.length === 0) {
      showMessage(pendingList, 'No pending tasks 🎉');
    } else {
      pending.forEach(todo => pendingList.appendChild(createTodoItem(todo)));
    }

    if (completed.length === 0) {
      showMessage(completedList, 'No completed tasks yet.');
    } else {
      completed.forEach(todo => completedList.appendChild(createTodoItem(todo)));
    }
  }

  // ── Inline Edit ───────────────────────────────────────────

  // Switch a todo item's title span into an editable input + save button
  function enableEditMode(li) {
    const titleSpan = li.querySelector('.todo-title');
    const editBtn   = li.querySelector('.btn-edit');
    const currentText = titleSpan.textContent;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'todo-title-input';
    input.value = currentText;

    titleSpan.replaceWith(input);
    editBtn.textContent = 'Save';
    editBtn.classList.add('saving');
    input.focus();
  }

  // Switch back to span (called after save)
  function disableEditMode(li, newTitle) {
    const input   = li.querySelector('.todo-title-input');
    const editBtn = li.querySelector('.btn-edit');

    const span = document.createElement('span');
    span.className = 'todo-title';
    span.textContent = newTitle;

    input.replaceWith(span);
    editBtn.innerHTML = '&#9998;';
    editBtn.classList.remove('saving');
  }

  // ── Input Helpers ─────────────────────────────────────────

  function getInputValue() {
    return todoInput.value.trim();
  }

  function clearInput() {
    todoInput.value = '';
  }

  // ── Expose ────────────────────────────────────────────────

  return {
    todoInput,
    submitBtn,
    pendingList,
    completedList,
    renderLists,
    enableEditMode,
    disableEditMode,
    getInputValue,
    clearInput,
  };
})();
