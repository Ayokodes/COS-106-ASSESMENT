const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskBody = document.getElementById("taskBody");

let count = 1;

addTaskBtn.addEventListener("click", addTask);

function addTask() {

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${count}</td>
        <td>${task}</td>
        <td class="status">Pending</td>
        <td>
            <button class="complete-btn">Complete</button>
            <button class="delete-btn">Delete</button>
        </td>
    `;

    taskBody.appendChild(row);

    count++;

    taskInput.value = "";

    const completeBtn = row.querySelector(".complete-btn");
    const deleteBtn = row.querySelector(".delete-btn");

    completeBtn.addEventListener("click", function () {

        const status = row.querySelector(".status");

        status.textContent = "Completed";

        row.classList.add("completed");

    });

    deleteBtn.addEventListener("click", function () {

        row.remove();

        updateNumbers();

    });

}

function updateNumbers() {

    const rows = taskBody.querySelectorAll("tr");

    count = 1;

    rows.forEach(row => {

        row.cells[0].textContent = count++;

    });

}