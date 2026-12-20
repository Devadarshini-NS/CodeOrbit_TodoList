# To-Do List Web App

**Task 2 — CodeOrbit Tech Full Stack Development Internship**

A simple, clean to-do list web application built with HTML5, CSS3, and Vanilla JavaScript. Tasks are stored in the browser's `localStorage` so they persist on page reload. Features add, edit, delete, toggle completion, and filter functionality.

## 📋 Internship Details

| Field | Value |
|-------|-------|
| **Task** | Task 2 — To-Do List Web App |
| **Internship** | CodeOrbit Tech — Full Stack Development |
| **Batch** | IND1 |
| **Duration** | 7 Dec 2026 – 5 Jan 2027 |
| **Author** | Deva Darshini N.S. |
| **College** | Prince Shri Venkateshwara Padmavathy Engineering College |
| **Department** | Information Technology (B.Tech) |

## 🚀 Features

- **Add Tasks** — Create new tasks with a simple input form
- **Edit Tasks** — Click the edit button to modify any task
- **Delete Tasks** — Remove tasks with confirmation dialog
- **Toggle Completion** — Mark tasks as complete/incomplete with checkboxes
- **Filter Tasks** — View All, Active, or Completed tasks
- **Task Counter** — Displays remaining task count
- **Clear Completed** — Remove all completed tasks at once
- **localStorage Persistence** — Tasks survive page refresh and browser restart
- **Input Validation** — Required field validation with error messages
- **Responsive Design** — Works on desktop and mobile devices
- **Clean UI** — Modern, minimal interface with smooth transitions

## 🛠️ Technologies

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic page structure |
| CSS3 | Styling, responsive layout, animations |
| Vanilla JavaScript | App logic, localStorage, DOM manipulation |

## 📁 File Structure

```
CodeOrbit_TodoList/
├── todo.html               # Main to-do list page
├── css/
│   └── todo.css            # All styles
├── js/
│   └── todo.js             # Application logic and localStorage
├── assets/
│   └── images/
│       └── favicon.svg     # Site favicon
└── README.md               # This file
```

## 🛠️ Setup Instructions

### Option 1: Open Directly (No Build Required)

Simply open `todo.html` in any modern web browser:

```bash
# On macOS
open todo.html

# On Windows
start todo.html

# On Linux
xdg-open todo.html
```

### Option 2: Serve with a Local Server

```bash
# Using Python 3
python -m http.server 8000
# Then visit http://localhost:8000/todo.html

# Using Node.js (if http-server is installed)
npx http-server
# Then visit http://localhost:8080/todo.html
```

## 📱 How to Use

1. **Add a task:** Type in the input field and click "Add" or press Enter
2. **Complete a task:** Click the checkbox next to any task
3. **Edit a task:** Click the pencil icon, enter new text, and click OK
4. **Delete a task:** Click the trash icon and confirm deletion
5. **Filter tasks:** Click "All", "Active", or "Completed" buttons
6. **Clear completed:** Click "Clear Completed" to remove all finished tasks

## 💾 Data Persistence

All tasks are automatically saved to the browser's `localStorage` under the key `todo_tasks_v1`. Tasks will remain available even after:
- Page refresh
- Browser close and reopen
- Computer restart

To clear all data, use browser developer tools → Application → Local Storage → Clear.

## 📧 Contact

- **Email:** ddnaren2008@gmail.com
- **LinkedIn:** [deva-darshini-n-s-74340a393](https://linkedin.com/in/deva-darshini-n-s-74340a393)
- **GitHub:** [Devadarshini-NS](https://github.com/Devadarshini-NS)

## 📄 License

MIT License — Created for CodeOrbit Tech Full Stack Development Internship