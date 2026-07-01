let input = document.querySelector("input");
let btn = document.querySelector("button");
let taskList = document.querySelector(".task-list");

btn.addEventListener("click", () => {

    let task = input.value.trim();

    if(task === "") return;

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>
        <button class="delete">Delete</button>
    `;

    taskList.appendChild(li);

    input.value = "";

    let deleteBtn = li.querySelector(".delete");

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });
});