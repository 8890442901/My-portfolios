// Load saved tasks when page opens
window.onload = function(){
    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => createTask(task.text, task.completed));
};
function addTask(){
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if(text===""){
        alert("enter a task");
        return;
    }
    createTask(text,false);
    saveTasks();
    input.value = "";
}
function createTask(text, completed){
    let li = document.createElement("li");
    if(completed) li.classList.add("completed");
    li.innerHTML = `
    <span onclick="toggleTask(this)">${text}</span>
        <div class = "actions">
        <span onclick = "editTask(this)">✏️</span>
        <span onclick = "deleteTask(this)">❌</span>
        </div>
        `;
        document.getElementById("taskList").appendChild(li);
}
function deleteTask(element){
    element.parentElement.parentElement.remove();
    saveTasks();
}
function toggleTask(element){
    element.parentElement.classList.toggle("completed");
    saveTasks();
}
function editTask(element){
    let li = element.parentElement.parentElement;
    let newText = prompt("Edit task", li.innerText.replace(""));
    if (newText !== null && newText.trim() !== ""){
        li.querySelector("span").innerText = newText;
        saveTasks();
    }
    function saveTasks(){
        let tasks = [];
        document.querySelectorAll("li").forEach(li => {
            tasks.push({
                text: li.querySelector("span").innerText,
                completed: li.classList.contains("completed")
            });
        });
        localStorage.setItem("tasks",JSON.stringify(tasks));
    }
}