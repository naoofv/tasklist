const taskInput = document.getElementById("taskInput"); //campo de texto donde se escribe la tarea
const categorySelect = document.getElementById("categorySelect");//campo para esocger la categoria 
const dueDateInput = document.getElementById("dueDateInput");//campo donde seleccionas la fecha de vencimiento
const addTaskBtn = document.getElementById("addTask");//boton que agrega la tarea
const taskList = document.getElementById("taskList");//contenedor que muestra las tareas agregadas
const statistics = document.getElementById("statistics");// el cuadro azul que esta en la parte inferior donde muestra toda las estadisticas
const searchInput = document.getElementById("searchInput");//campo donde puedo buscar las tareas
const filterSelect = document.getElementById("filterSelect");//menu donde uedo ver todas,activas y completas. 


flatpickr(dueDateInput, { dateFormat: "Y-m-d" }); //selector del calendario


let tasks = [];//muestra las tareas, calcula las estadisticas y sabe cuales esta completadas y/o acticas


function updateStats() {
  const total = tasks.length; //lista de tareas
  const completed = tasks.filter(t => t.completed).length;// cuenta las tareas que se realizaron
  const active = total - completed;//calcula las tareas
  statistics.textContent = `Total de tareas: ${total} | Completadas: ${completed} | Activas: ${active}`;
} 


function renderTasks() {
  taskList.innerHTML = "";

  const searchText = searchInput.value.toLowerCase();// es donde el usuario escribe
  const filter = filterSelect.value;//menu desplegable.

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(searchText);
    const matchesFilter =
    //verifica si la tarea cumple con el filtro
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);
    return matchesSearch && matchesFilter; //solo devuelve las tareas que cumplen ambas condiciones
  });

  filteredTasks.forEach((task, index) => { //verifica si el texto de la tarea coincide con lo buscado
    const li = document.createElement("li");// crea e contenedor de cada tarea
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    
    const span = document.createElement("span"); //crea el texto con informacion de la tarea 
    span.innerHTML = `<strong>${task.text}</strong> <span class="badge bg-secondary">${task.category}</span> Vence: ${task.dueDate || "Sin fecha"}`;
    if (task.completed) { //si la tarea esta completa, cam bia su color y la tacha)
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    
    const completeBtn = document.createElement("button"); //boton para marcar o desmarcar como completada
    completeBtn.textContent = task.completed ? "Descompletar" : "Completar";
    completeBtn.className = "btn btn-sm btn-success me-2";
    completeBtn.onclick = () => { //cambai el estado de la tarea
      task.completed = !task.completed;
      renderTasks();
      updateStats();
    };

    const deleteBtn = document.createElement("button"); //boton para eliminar la tarea
    deleteBtn.textContent = "Eliminar";
    deleteBtn.className = "btn btn-sm btn-danger";
    deleteBtn.onclick = () => { //elimina la tarea del arreglo
      tasks.splice(index, 1);
      renderTasks();
      updateStats();
    };

    const btnGroup = document.createElement("div");
    btnGroup.appendChild(completeBtn);
    btnGroup.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnGroup);
    taskList.appendChild(li);
  });
}


addTaskBtn.addEventListener("click", () => { // al hacer clic agrega la tarea
  const text = taskInput.value.trim();
  const category = categorySelect.value || "Sin categoría";
  const dueDate = dueDateInput.value;

  if (text === "") { //valida que la tarea no este vacia
    alert("Escribe una tarea primero.");
    return;
  }

  tasks.push({ text, category, dueDate, completed: false }); //agrga la nueva tarea al arreglo
  taskInput.value = "";
  categorySelect.value = "";
  dueDateInput.value = "";

  renderTasks();
  updateStats();
});


searchInput.addEventListener("input", renderTasks);
filterSelect.addEventListener("change", renderTasks);