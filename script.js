let arr = [];

function handleSubmit(event) {
    event.preventDefault();

    let taskInput = document.getElementById("task");
    let data = taskInput.value.trim();

    // Prevent empty tasks
    if (data === "") {
        return;
    }

    arr.push(data);

    let ul = document.getElementById("list");
    ul.innerHTML = "";

    arr.forEach((val, index) => {
        let li = document.createElement("li");

        li.textContent = val;

        // Remove task when clicked
        li.addEventListener("click", () => {
            arr.splice(index, 1);
            handleSubmit(new Event("submit"));
        });

        ul.appendChild(li);
    });

    // Clear input field
    taskInput.value = "";
}
