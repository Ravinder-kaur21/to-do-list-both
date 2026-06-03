const API = "http://localhost:5000/todos";

async function fetchTodos() {
  const res = await fetch(API);
  const todos = await res.json();

  const list = document.getElementById("todoList");

  list.innerHTML = "";

  todos.forEach((todo) => {
    list.innerHTML += `
      <li>
        ${todo.task}
        <button onclick="deleteTodo('${todo._id}')">
          Delete
        </button>
      </li>
    `;
  });
}

async function addTodo() {
  const task = document.getElementById("taskInput").value;

  if (!task) return;

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task }),
  });

  document.getElementById("taskInput").value = "";

  fetchTodos();
}

async function deleteTodo(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  fetchTodos();
}

fetchTodos();