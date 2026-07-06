// Simple ES6+ "application" example (no frameworks)
// Features shown: modules pattern, classes, async/await, fetch, localStorage, DOM rendering.

class TodoApp {
  constructor(rootEl) {
    this.rootEl = rootEl;
    this.state = {
      todos: this.loadTodos(),
      filter: "all", // "all" | "active" | "done"
    };

    this.handleAdd = this.handleAdd.bind(this);
    this.handleToggle = this.handleToggle.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleFilter = this.handleFilter.bind(this);

    this.render();
  }

  loadTodos() {
    try {
      return JSON.parse(localStorage.getItem("todos_es6_app") || "[]");
    } catch {
      return [];
    }
  }

  saveTodos() {
    localStorage.setItem("todos_es6_app", JSON.stringify(this.state.todos));
  }

  get visibleTodos() {
    const { todos, filter } = this.state;
    if (filter === "active") return todos.filter(t => !t.done);
    if (filter === "done") return todos.filter(t => t.done);
    return todos;
  }

  addTodo(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    this.state.todos = [
      { id: crypto.randomUUID(), text: trimmed, done: false, createdAt: Date.now() },
      ...this.state.todos,
    ];
    this.saveTodos();
    this.render();
  }

  toggleTodo(id) {
    this.state.todos = this.state.todos.map(t => (t.id === id ? { ...t, done: !t.done } : t));
    this.saveTodos();
    this.render();
  }

  deleteTodo(id) {
    this.state.todos = this.state.todos.filter(t => t.id !== id);
    this.saveTodos();
    this.render();
  }

  setFilter(filter) {
    this.state.filter = filter;
    this.render();
  }

  // Demo of async/await + fetch (loads a random "tip")
  async loadTip() {
    try {
      const res = await fetch("https://api.quotable.io/random?tags=technology|famous-quotes");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return `${data.content} — ${data.author}`;
    } catch {
      return "Tip: Add a task, click it to mark as done, and it will persist via localStorage.";
    }
  }

  handleAdd(e) {
    e.preventDefault();
    const input = this.rootEl.querySelector("input[name=todo]");
    this.addTodo(input.value);
    input.value = "";
    input.focus();
  }

  handleToggle(e) {
    const btn = e.target.closest("[data-toggle-id]");
    if (!btn) return;
    this.toggleTodo(btn.dataset.toggleId);
  }

  handleDelete(e) {
    const btn = e.target.closest("[data-delete-id]");
    if (!btn) return;
    this.deleteTodo(btn.dataset.deleteId);
  }

  handleFilter(e) {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    this.setFilter(btn.dataset.filter);
  }

  async render() {
    const tip = await this.loadTip();

    this.rootEl.innerHTML = `
      <section style="font-family: system-ui, Arial; max-width: 520px; margin: 24px auto; padding: 16px; border: 1px solid #ddd; border-radius: 12px;">
        <h1 style="margin: 0 0 8px;">Mini Todo (ES6+)</h1>
        <p style="margin: 0 0 16px; color: #555;">${tip}</p>

        <form id="addForm" style="display: flex; gap: 8px; margin-bottom: 12px;">
          <input name="todo" placeholder="Add a todo..." autocomplete="off"
                 style="flex: 1; padding: 10px 12px; border: 1px solid #ccc; border-radius: 8px;" />
          <button style="padding: 10px 12px; border-radius: 8px; border: 1px solid #ccc; background: #f7f7f7; cursor: pointer;">
            Add
          </button>
        </form>

        <div id="filters" style="display: flex; gap: 8px; margin-bottom: 12px;">
          ${["all", "active", "done"].map(f => `
            <button data-filter="${f}"
              style="
                padding: 6px 10px;
                border-radius: 999px;
                border: 1px solid #ccc;
                cursor: pointer;
                background: ${this.state.filter === f ? "#111" : "#fff"};
                color: ${this.state.filter === f ? "#fff" : "#111"};
              ">
              ${f}
            </button>
          `).join("")}
        </div>

        <ul id="list" style="list-style: none; padding: 0; margin: 0; display: grid; gap: 8px;"></ul>

        <footer style="margin-top: 12px; color: #666; font-size: 12px;">
          Stored in <code>localStorage</code>. Click an item to toggle done.
        </footer>
      </section>
    `;

    const form = this.rootEl.querySelector("#addForm");
    const list = this.rootEl.querySelector("#list");
    const filters = this.rootEl.querySelector("#filters");

    form.addEventListener("submit", this.handleAdd);
    list.addEventListener("click", this.handleToggle);
    list.addEventListener("click", this.handleDelete);
    filters.addEventListener("click", this.handleFilter);

    list.innerHTML = this.visibleTodos
      .map(
        (t) => `
          <li style="display: flex; align-items: center; gap: 8px; padding: 10px 12px; border: 1px solid #eee; border-radius: 10px;">
            <button data-toggle-id="${t.id}"
              title="Toggle done"
              style="border: none; background: transparent; cursor: pointer; font-size: 16px;">
              ${t.done ? "✅" : "⬜️"}
            </button>

            <span style="flex: 1; text-decoration: ${t.done ? "line-through" : "none"}; color: ${t.done ? "#777" : "#111"};">
              ${escapeHtml(t.text)}
            </span>

            <button data-delete-id="${t.id}"
              title="Delete"
              style="border: 1px solid #ccc; background: #fff; cursor: pointer; border-radius: 8px; padding: 4px 8px;">
              Delete
            </button>
          </li>
        `
      )
      .join("");
  }
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

// Boot
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("app");
  if (!root) throw new Error('Missing root element: <div id="app"></div>');
  new TodoApp(root);
});
