const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
  const task = taskInput.value.trim();

  if (task !== "") {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
    taskInput.value = "";
  }
});

removeBtn.addEventListener("click", function () {
  if (taskList.lastElementChild) {
    taskList.lastElementChild.remove();
  }
});

clearBtn.addEventListener("click", function () {
  taskList.innerHTML = "";
});