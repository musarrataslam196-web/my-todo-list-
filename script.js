
let tasks = [];

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(task);
    input.value = "";

    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");

        li.textContent = tasks[i] + " ";

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function() {
            editTask(i);
        };

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteTask(i);
        };

        li.appendChild(editButton);
        li.appendChild(deleteButton);

        list.appendChild(li);
    }
}

function editTask(index) {
    let updatedTask = prompt("Enter updated task:", tasks[index]);

    if (updatedTask !== null && updatedTask.trim() !== "") {
        tasks[index] = updatedTask.trim();
        displayTasks();
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

function resetList() {
    tasks = [];
    displayTasks();
}
