const input = document.querySelector("input");
const addBtn = document.querySelector(".btn-add");
const ul = document.querySelector("ul");
const empty = document.querySelector(".empty");

document.addEventListener("DOMContentLoaded", () => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    
    if (savedTasks.length > 0) {
        empty.style.display = "none";
        savedTasks.forEach(task => {
            renderTask(task.text, task.completed);
        });
    } else {
        empty.style.display = "block";
    }
});

addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const text = input.value.trim();

    if (text !== "") {
        renderTask(text, false);
        saveTasks(); // Guardamos inmediatamente
        input.value = "";
        checkEmpty();
    }
});

function renderTask(text, isCompleted) {
    const li = document.createElement("li");
    
    const p = document.createElement("p");
    p.textContent = text;
    if (isCompleted) p.classList.add("completed");

    // Botón Check
    const checkBtn = document.createElement("button");
    checkBtn.textContent = "✓";
    checkBtn.className = "btn-check";
    checkBtn.onclick = function() {
        p.classList.toggle("completed");
        saveTasks(); 
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "btn-delete";
    deleteBtn.onclick = function() {
        li.remove();
        saveTasks(); 
        checkEmpty();
    };

    li.appendChild(checkBtn);
    li.appendChild(p);
    li.appendChild(deleteBtn);
    ul.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    const items = document.querySelectorAll("li");
    
    items.forEach(li => {
        tasks.push({
            text: li.querySelector("p").textContent,
            completed: li.querySelector("p").classList.contains("completed")
        });
    });
    
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function checkEmpty() {
    const items = document.querySelectorAll("li");
    empty.style.display = (items.length === 0) ? "block" : "none";
}