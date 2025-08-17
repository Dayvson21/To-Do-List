const form = document.getElementById("Form");
const TarefaInput = document.getElementById("TarefaInput");
const ListaTarefas = document.getElementById("ListaTarefas");

let tasks = JSON.parse(localStorage.getItem("Tarefas")) || [];

// Renderiza tarefas
function renderTarefas() {
  ListaTarefas.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const span = document.createElement("span");
    span.textContent = task.title;
    li.appendChild(span);

    const actions = document.createElement("div");
    actions.classList.add("actions");

    // Botão Concluir/Desmarcar
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.completed ? "Desmarcar" : "Concluir";
    toggleBtn.classList.add(task.completed ? "btn-desmarcar" : "btn-concluir");
    toggleBtn.addEventListener("click", () => toggleTask(index));
    actions.appendChild(toggleBtn);

    // Botão Editar
    const editBtn = document.createElement("button");
    editBtn.textContent = "Editar";
    editBtn.classList.add("btn-editar");
    editBtn.addEventListener("click", () => editTask(index));
    actions.appendChild(editBtn);

    // Botão Remover
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remover";
    removeBtn.classList.add("btn-remover");
    removeBtn.addEventListener("click", () => removeTask(index));
    actions.appendChild(removeBtn);

    li.appendChild(actions);
    ListaTarefas.appendChild(li);
  });

  localStorage.setItem("Tarefas", JSON.stringify(tasks));
}

// Edita tarefa
function editTask(index) {
    const newTitle = prompt("Edite a tarefa:", tasks[index].title);
    if (newTitle !== null && newTitle.trim() !== "") {
      tasks[index].title = newTitle.trim();
      renderTarefas();
    }
  }

// Adiciona tarefa
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const newTask = {
    title: TarefaInput.value,
    completed: false
  };
  tasks.push(newTask);
  TarefaInput.value = "";
  renderTarefas();
});

// Alterna status concluída
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTarefas();
}

// Remove tarefa
function removeTask(index) {
  tasks.splice(index, 1);
  renderTarefas();
}

// Inicializa
renderTarefas();
