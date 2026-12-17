const btn = document.querySelector("#addTaskBtn");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

function addTask() {
  // read text from input field 
  const taskText = taskInput.value.trim();

  const li = document.createElement("li");
  li.textContent = taskText + " ";

  taskList.appendChild(li);

  
}
document.querySelector("#addTaskBtn").addEventListener("click", addTask);




function removeTask() {
  const li = document.remove();
  
}






document.querySelector("#removeTaskBtn").addEventListener("click", removeTask);
