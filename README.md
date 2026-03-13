## Todo List App

A simple two-column Todo List application built with **HTML**, **CSS**, and **vanilla JavaScript**.  
Todos are initially loaded from the `dummyjson` API and then managed completely on the client using local state and `localStorage`.

### Features

- **Load initial todos from API**: Fetches a small list of todos from `https://dummyjson.com/todos`.
- **Add new todos**: Type a task in the input and click **Submit** or press **Enter**.
- **Mark as Pending / Complete**: Use the arrow button to move an item between the **Pending** and **Completed** lists, based on its `completed` flag.
- **Edit todo text**:
  - Click the **pencil** icon to switch the title into an input.
  - Type your changes and click **Save** to update locally.
- **Delete todos**: Click the **trash** icon to remove a single todo.
- **Local persistence**: After the first load, all changes (add / edit / delete / toggle) are stored in `localStorage`, so your list survives page refreshes.

### How it works (architecture)

- `index.html` – Base markup, input form, and containers for the Pending and Completed lists.
- `style.css` – Responsive layout and styling for the app and controls.
- `model.js` – Handles data:
  - Fetches initial todos from dummyjson.
  - Maintains an in-memory `todos` array.
  - Generates **unique local IDs** for new todos to ensure delete/toggle affect only the selected item.
  - Updates todos **locally only** for edit, delete, and toggle operations, since dummyjson is a static API.
  - Persists the current list into `localStorage`.
- `view.js` – Renders the UI and exposes DOM helpers (render lists, inline edit mode, etc.).
- `controller.js` – Wires user events (add, edit, delete, toggle) to the Model and View.

### Running the app

1. Clone the repository and open the project folder:
   - `git clone <your-repo-url>`
   - `cd ToDoListAPP`
2. Open `index.html` in a modern browser (you can double-click it or use a simple static server).
3. Start adding, editing, completing, and deleting todos.

### Notes about the API

- The app **reads** initial data from `dummyjson`, but that API is static and will not persist your changes.
- After the first load, all operations are applied to the local `todos` list and saved to `localStorage`; the server is not treated as a source of truth for mutations.

# ToDoListAPP
Todo list application to create, update and delete items
