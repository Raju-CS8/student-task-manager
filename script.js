const taskList = document.getElementById("taskList");

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span onclick="toggleTask(this)">${task}</span>
        <button onclick="deleteTask(this)">❌</button>
    `;
    taskList.appendChild(li);

    input.value = "";
}

function deleteTask(btn) {
    btn.parentElement.remove();
}

function toggleTask(task) {
    task.classList.toggle("completed");
}
