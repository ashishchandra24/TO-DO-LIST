let inp = document.querySelector("input");
let btn = document.querySelector("#btn");
let list = document.querySelector(".list");

btn.addEventListener("click", function (e) {

    e.preventDefault();

    if (inp.value.trim() === "") {
        alert("Please enter text");
        return;
    }

    let ul = document.createElement("ul");

    let li = document.createElement("li");
    li.textContent = inp.value;

    let remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.classList.add("btne");

    remove.addEventListener("click", function () {
        ul.remove();
    });

    ul.append(li, remove);

    list.appendChild(ul);

    inp.value = "";
});