const inputTask = document.getElementById("input");
const Btn = document.getElementById("add-Button");
const taskList = document.getElementById("task-list");

Btn.addEventListener("click", () => {
  const input = inputTask.value.trim();
  if (input === "") {
    alert("Please add the task first.");
    return;
  }

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = `${input}`;
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.classList.add("checkbox");
  li.append(span);
  li.prepend(checkBox);
  taskList.appendChild(li);

  checkBox.addEventListener("change", () => {
    li.classList.toggle("completed");
    checkBox.disabled = true;
  });
  inputTask.value = "";
});
