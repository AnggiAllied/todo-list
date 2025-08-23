console.log("Hello World")

let todolist = [];

// Memvalidasi input form
function validateForm() {
    const taskInput = document.getElementById("task-input");
    const dueDateInput = document.getElementById("due-date-input");
    
    if (taskInput.value === "" || dueDateInput.value === "") {
        alert("Please enter a task and due date!");
    } else {
        addTodo(taskInput.value, dueDateInput.value);
        taskInput.value = "";
        dueDateInput.value = "";
    }
}

// Menambah tugas baru
function addTodo(task, dueDate) {
    todolist.push({
        task: task,
        dueDate: dueDate,
        status: "pending"
    });
    
    renderTodoList(todolist);
}

// Merender (menampilkan) daftar tugas
function renderTodoList(list) {
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = "";
    document.getElementById("no-task-found").style.display = list.length === 0 ? "block" : "none";

    // Mengurutkan daftar berdasarkan tanggal
    list.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    for (let i = 0; i < list.length; i++) {
        taskList.innerHTML += `
        <li>
            <span>${list[i].task}</span>
            <span>${list[i].dueDate}</span>
            <span>${list[i].status}</span>
            <button onclick="deleteTask(${i})" class="delete-button">Delete</button>
        </li>`;
    }
}

// Menghapus tugas tertentu
function deleteTask(index) {
    todolist.splice(index, 1);
    renderTodoList(todolist);
}

// Menghapus semua tugas
function deleteAll() {
    todolist = [];
    renderTodoList(todolist);
}

// Menyaring tugas
function filterTasks() {
    const filteredList = todolist.filter(item => item.status === "pending");
    renderTodoList(filteredList);
}