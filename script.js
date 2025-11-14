function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span class="text">${text}</span>
        <div class="actions">
            <button class="done" onclick="completeTask(this)">Concluir</button>
            <button class="remove" onclick="removeTask(this)">Remover</button>
        </div>
    `;

    document.getElementById('taskList').appendChild(li);
    input.value = '';
}

function completeTask(btn) {
    const li = btn.parentElement.parentElement;
    li.classList.toggle('completed');
}

function removeTask(btn) {
    btn.parentElement.parentElement.remove();
}

function toggleTheme() {
    document.body.classList.toggle('dark');
}
