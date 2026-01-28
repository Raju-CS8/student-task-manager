function loadTasks() {
    fetch("/tasks")
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("taskList");
            list.innerHTML = "";

            data.forEach(t => {
                list.innerHTML += `
                <li class="${t[2] ? 'done' : ''}">
                    ${t[1]}
                    <div>
                        <button onclick="completeTask(${t[0]})">✔</button>
                        <button onclick="deleteTask(${t[0]})">❌</button>
                    </div>
                </li>`;
            });
        });
}

function addTask() {
    const input = document.getElementById("taskInput");
    if (input.value === "") return;

    fetch("/tasks", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ task: input.value })
    }).then(() => {
        input.value = "";
        loadTasks();
    });
}

function deleteTask(id) {
    fetch(`/tasks/${id}`, { method: "DELETE" })
        .then(loadTasks);
}

function completeTask(id) {
    fetch(`/tasks/${id}`, { method: "PUT" })
        .then(loadTasks);
}

loadTasks();
