
let arr = [];

const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task");
const ul = document.getElementById("list");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let data = taskInput.value.trim();

    if (data === "") {
        return;
    }
    arr.push(data);

    taskInput.value = "";

    renderTasks();

    taskInput.focus();
});

function renderTasks() {
    ul.innerHTML = "";
    arr.forEach((val, index) => {
        let li = document.createElement("li");
        li.textContent = val;
        li.addEventListener("click", () => {
            arr.splice(index, 1);
            renderTasks();
        });
        ul.appendChild(li);
    });
}

