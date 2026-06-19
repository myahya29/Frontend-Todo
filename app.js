const API = "https://backend-todo-puce.vercel.app/todo";

// Get all todos
async function loadTodos() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.todos.forEach(todo => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${todo.title}</span>
      
      <button onclick="editTodo(${todo.id}, '${todo.title.replace(/'/g, "\\'")}')">
        Edit
      </button>

      <button onclick="deleteTodo(${todo.id})">
        Delete
      </button>
    `;

    list.appendChild(li);
  });
}

// Add todo
async function addTodo() {
  const title = document.getElementById("title").value;

  if (!title.trim()) return;

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title })
  });

  document.getElementById("title").value = "";
  loadTodos();
}

// Delete todo
async function deleteTodo(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadTodos();
}

// Edit todo
async function editTodo(id, oldTitle) {
  const newTitle = prompt("Edit todo:", oldTitle);

  if (!newTitle || !newTitle.trim()) return;

  await fetch(`${API}/${id}`, {
    method: "PUT", // agar backend PATCH use karta hai to yahan PATCH kar dena
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title: newTitle })
  });

  loadTodos();
}

// initial load
loadTodos();