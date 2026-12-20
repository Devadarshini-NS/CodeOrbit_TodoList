// ===== To-Do List App =====
// Stores tasks in localStorage so they persist on reload

const STORAGE_KEY = "todo_tasks_v1";

// DOM elements
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed");
const todoEmpty = document.getElementById("todo-empty");

// State
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = "all";

// Initialize
render();

// ===== Event Listeners =====

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;

  addTask(text);
  todoInput.value = "";
  todoInput.focus();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.completed);
  saveAndRender();
});

// ===== Core Functions =====

function addTask(text) {
  const task = {
    id: Date.now().toString(),
    text,
    completed: false,
    createdAt: Date.now(),
  };
  tasks.unshift(task);
  saveAndRender();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveAndRender();
  }
}

function editTask(id, newText) {
  const task = tasks.find((t) => t.id === id);
  if (task && newText.trim()) {
    task.text = newText.trim();
    saveAndRender();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  render();
}

// ===== Render =====

function render() {
  const filtered = tasks.filter((t) => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  todoList.innerHTML = "";

  if (filtered.length === 0) {
    todoEmpty.style.display = "block";
    clearCompletedBtn.style.display = "none";
  } else {
    todoEmpty.style.display = "none";
    clearCompletedBtn.style.display = tasks.some((t) => t.completed) ? "block" : "none";

    filtered.forEach((task) => {
      const li = document.createElement("li");
      li.className = `todo-item ${task.completed ? "completed" : ""}`;
      li.innerHTML = `
        <input
          type="checkbox"
          class="todo-checkbox"
          ${task.completed ? "checked" : ""}
          aria-label="Mark as ${task.completed ? "incomplete" : "complete"}"
        />
        <span class="todo-text">${escapeHtml(task.text)}</span>
        <div class="todo-actions">
          <button class="action-btn edit-btn" aria-label="Edit task">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="action-btn delete-btn" aria-label="Delete task">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      `;

      const checkbox = li.querySelector(".todo-checkbox");
      const editBtn = li.querySelector(".edit-btn");
      const deleteBtn = li.querySelector(".delete-btn");
      const textSpan = li.querySelector(".todo-text");

      checkbox.addEventListener("change", () => toggleTask(task.id));

      editBtn.addEventListener("click", () => {
        const newText = prompt("Edit your task:", task.text);
        if (newText !== null) {
          editTask(task.id, newText);
        }
      });

      deleteBtn.addEventListener("click", () => {
        if (confirm("Delete this task?")) {
          deleteTask(task.id);
        }
      });

      todoList.appendChild(li);
    });
  }

  const activeCount = tasks.filter((t) => !t.completed).length;
  todoCount.textContent = `${activeCount} task${activeCount !== 1 ? "s" : ""} remaining`;
}

// ===== Utilities =====

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}