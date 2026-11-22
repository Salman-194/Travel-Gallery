
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskCategory = document.getElementById("taskCategory");
const taskPriority = document.getElementById("taskPriority");
const taskDueDate = document.getElementById("taskDueDate");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

let tasks = JSON.parse(localStorage.getItem("taskManagerTasks")) || [];
let editingTaskId = null;

// Save tasks in localStorage
function saveTasks() {
    localStorage.setItem("taskManagerTasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks(taskArray = tasks) {
    taskList.innerHTML = "";

    if (taskArray.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No tasks found.";
        taskList.appendChild(message);
        return;
    }

    taskArray.forEach(function (task) {
        const card = document.createElement("div");
        card.classList.add(
            "task-card",
            "priority-" + task.priority.toLowerCase()
        );

        const title = document.createElement("h3");
        title.textContent = task.title;

        const category = document.createElement("p");
        category.textContent = "Category: " + task.category;

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + task.priority;

        const dueDate = document.createElement("p");
        dueDate.textContent = "Due Date: " + task.dueDate;

        const actions = document.createElement("div");
        actions.classList.add("task-actions");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");

        editButton.addEventListener("click", function () {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", function () {
            deleteTask(task.id);
        });

        actions.append(editButton, deleteButton);
        card.append(title, category, priority, dueDate, actions);
        taskList.appendChild(card);
    });
}

// Add or update a task
taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = taskTitle.value.trim();

    if (title === "") {
        alert("Please enter a task name.");
        return;
    }

    if (editingTaskId !== null) {
        const task = tasks.find(function (item) {
            return item.id === editingTaskId;
        });

        task.title = title;
        task.category = taskCategory.value;
        task.priority = taskPriority.value;
        task.dueDate = taskDueDate.value;

        editingTaskId = null;
        taskForm.querySelector("button[type='submit']").textContent = "Add Task";
    } else {
        const newTask = {
            id: Date.now(),
            title: title,
            category: taskCategory.value,
            priority: taskPriority.value,
            dueDate: taskDueDate.value
        };

        tasks.push(newTask);
    }

    saveTasks();
    displayTasks();
    taskForm.reset();
});

// Edit a task
function editTask(id) {
    const task = tasks.find(function (item) {
        return item.id === id;
    });

    taskTitle.value = task.title;
    taskCategory.value = task.category;
    taskPriority.value = task.priority;
    taskDueDate.value = task.dueDate;

    editingTaskId = id;

    taskForm.querySelector("button[type='submit']").textContent = "Update Task";
    taskForm.scrollIntoView({ behavior: "smooth" });
}

// Delete a task
function deleteTask(id) {
    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {
        tasks = tasks.filter(function (task) {
            return task.id !== id;
        });

        saveTasks();
        displayTasks();
    }
}

// Search tasks
searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(function (task) {
        return (
            task.title.toLowerCase().includes(searchText) ||
            task.category.toLowerCase().includes(searchText)
        );
    });

    displayTasks(filteredTasks);
});

// Display saved tasks when page loads
displayTasks();
