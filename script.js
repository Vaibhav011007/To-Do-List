 const input = document.getElementById("TODO-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("Todo-list");

// localStorage se saved todos load karo (agar hain)
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

// current todos array ko localStorage mein save karo
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ek todo ke liye <li> element banao
function createTodoNode(todo, index) {
  const li = document.createElement("li");

  // checkbox: complete/incomplete toggle
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;

  // todo ka text
  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  textSpan.style.margin = "0 8px";
  if (todo.completed) {
    textSpan.style.textDecoration = "line-through";
  }

  // checkbox change hone par
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    textSpan.style.textDecoration = todo.completed ? "line-through" : "";
    saveTodos();
  });

  // text par double click karne par edit
  textSpan.addEventListener("dblclick", () => {
    const newText = prompt("Edit todo", todo.text);
    if (newText !== null && newText.trim() !== "") {
      todo.text = newText.trim();
      textSpan.textContent = todo.text;
      saveTodos();
    }
  });

  // delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    todos.splice(index, 1);
    saveTodos();
    render();
  });

  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);
  return li;
}

// poori list ko todos array se render karo
function render() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    list.appendChild(createTodoNode(todo, index));
  });
}

// naya todo add karo
function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, completed: false });
  input.value = "";
  saveTodos();
  render();
}

addBtn.addEventListener("click", addTodo);

// Enter key dabane par bhi add ho
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

render();