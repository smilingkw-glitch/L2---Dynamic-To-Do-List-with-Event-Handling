const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Add task when button clicked
addBtn.addEventListener("click", function () {
  const text = taskInput.value.trim();

  // Do not add empty tasks
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  // Create li
  const li = document.createElement("li");
  li.textContent = text + " ";

  // Complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  // Handle complete
  completeBtn.addEventListener("click", function () {
    li.style.textDecoration = "line-through";
  });

  // Handle delete
  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});
