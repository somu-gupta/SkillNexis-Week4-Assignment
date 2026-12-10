
// ==========================================
// GET HTML ELEMENTS
// ==========================================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const emptyState = document.getElementById("emptyState");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const taskCount = document.getElementById("taskCount");

const filterButtons = document.querySelectorAll(".filter-btn");


// ==========================================
// LOAD TASKS FROM LOCAL STORAGE
// ==========================================

let tasks = [];

try {
    const savedTasks = localStorage.getItem("myTasks");
    const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];

    tasks = Array.isArray(parsedTasks) ? parsedTasks : [];
} catch (error) {
    console.error("Unable to load saved tasks:", error);
    tasks = [];
}

let currentFilter = "all";


// ==========================================
// SAVE TASKS TO LOCAL STORAGE
// ==========================================

function saveTasks() {

    localStorage.setItem("myTasks", JSON.stringify(tasks));

}


// ==========================================
// ADD NEW TASK
// ==========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        text: taskText,
        completed: false,
        createdAt: new Date().toLocaleString()
    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";

    taskInput.focus();

});


// ==========================================
// DISPLAY TASKS
// ==========================================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {

        filteredTasks = tasks.filter(task => !task.completed);

    } else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }

    // Display empty message when no tasks exist
    emptyState.classList.toggle(
        "hidden",
        filteredTasks.length > 0
    );

    // Update task count
    taskCount.textContent =
        `${filteredTasks.length} ${
            filteredTasks.length === 1 ? "task" : "tasks"
        }`;

    // Create task elements
    filteredTasks.forEach(function(task) {

        const taskItem = document.createElement("div");

        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            toggleTask(task.id);

        });

        // Task content
        const taskContent = document.createElement("div");

        taskContent.className = "task-content";

        const taskText = document.createElement("p");

        taskText.className = "task-text";
        taskText.textContent = task.text;

        const taskTime = document.createElement("small");

        taskTime.className = "task-time";
        taskTime.textContent = task.createdAt;

        taskContent.appendChild(taskText);
        taskContent.appendChild(taskTime);

        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            deleteTask(task.id);

        });

        // Add everything to task item
        taskItem.appendChild(checkbox);
        taskItem.appendChild(taskContent);
        taskItem.appendChild(deleteBtn);

        taskList.appendChild(taskItem);

    });

    updateStatistics();

}


// ==========================================
// MARK TASK AS COMPLETE / INCOMPLETE
// ==========================================

function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });

    saveTasks();

    renderTasks();

}


// ==========================================
// DELETE TASK
// ==========================================

function deleteTask(id) {

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });

    saveTasks();

    renderTasks();

}


// ==========================================
// UPDATE TASK STATISTICS
// ==========================================

function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    totalTasks.textContent = total;

    pendingTasks.textContent = pending;

    completedTasks.textContent = completed;

}


// ==========================================
// FILTER TASKS
// ==========================================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        // Activate selected filter
        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});


// ==========================================
// DISPLAY CURRENT DATE
// ==========================================

function displayDate() {

    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("currentDate").textContent =
        today.toLocaleDateString("en-US", options);

}


// ==========================================
// INITIALIZE APPLICATION
// ==========================================

displayDate();

renderTasks();
