// Selecting HTML elements
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const quoteElement = document.getElementById("quote");

// Loading saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Function to save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Function to display tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        li.innerHTML = `
            <span style="${task.completed ? 'text-decoration: line-through;' : ''}">
                ${task.name}
            </span>
            <div>
                <button onclick="completeTask(${index})">Complete</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateProgress();
}

// Function to add a task
function addTask(name) {
    tasks.push({
        name: name,
        completed: false
    });

    saveTasks();
    displayTasks();
}

// Function to complete a task
function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    displayTasks();
}

// Function to delete a task
function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    displayTasks();
}

// Handling form submission
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName !== "") {
        addTask(taskName);
        taskInput.value = "";
    }
});

// Function to update progress
function updateProgress() {
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let percentage = 0;

    if (totalTasks > 0) {
        percentage = (completedTasks / totalTasks) * 100;
    }

    progressText.textContent = Math.round(percentage) + "% Completed";
    progressFill.style.width = percentage + "%";
}

// Study Timer
let timeLeft = 25 * 60;
let timerInterval = null;

const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

// Function to update timer display
function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

// Start timer
startBtn.addEventListener("click", function() {
    if (timerInterval !== null) {
        return;
    }

    timerInterval = setInterval(function() {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimer();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Study session completed!");
        }
    }, 1000);
});

// Pause timer
pauseBtn.addEventListener("click", function() {
    clearInterval(timerInterval);
    timerInterval = null;
});

// Reset timer
resetBtn.addEventListener("click", function() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 25 * 60;
    updateTimer();
});

// Function to fetch motivational quote
async function getQuote() {
    try {
        const response = await fetch("https://api.quotable.io/quotes/random?limit=1");

        if (!response.ok) {
            throw new Error("Quote API unavailable");
        }

        const data = await response.json();

        quoteElement.textContent = data[0].content;
    } catch (error) {
        quoteElement.textContent = "Stay focused and keep working towards your goals!";
    }
}

// Initial display
updateTimer();
displayTasks();
getQuote();