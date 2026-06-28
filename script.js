const Input = document.getElementById("input");
const addBtn = document.getElementById("add-button");
const taskList = document.getElementById("task-list");

addBtn.addEventListener("click", () => {
  const input = Input.value.trim();

  if (input === "") {
    alert("Add Task First");
    return;
  }
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.class = "check";
  const task = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = input;

  task.appendChild(span);
  task.prepend(checkBox);

  taskList.appendChild(task);

  checkBox.addEventListener("change", () => {
    span.classList.add("completed");
    checkBox.disabled = true;
  });

  Input.value = "";
});
