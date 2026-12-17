const btn = document.querySelector("#addTaskBtn");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

function addTask() {
  // read text from input field 
  const taskText = taskInput.value.trim();

  const li = document.createElement("li");
  li.textContent = taskText + " ";
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.addEventListener("click", function () {
     li.classList.toggle("completed");
  });

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", function () {
      li.remove();
  });

  li.appendChild(completeBtn);
  li.appendChild(removeBtn);
  taskList.appendChild(li);
  
  taskInput.value = ""; 
  
}
btn.addEventListener("click", addTask);




