
function addTask() {
    var taskInput = document.getElementById("taskInput");
    var taskList = document.getElementById("taskList");
    var taskTextValue = taskInput.value.trim();


    if (taskTextValue !== "") {

        var taskItem = document.createElement("div");
        taskItem.className = "task-item";


        var taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.innerHTML = "<h3>" + taskTextValue + "</h3>";
        taskItem.appendChild(taskText);


        var doneButton = document.createElement("button");
        doneButton.innerText = "Done";
        doneButton.className = "done-btn";
        doneButton.onclick = function() {

            taskItem.classList.toggle("completed");
        };
        taskItem.appendChild(doneButton);


        var deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = function() {

            taskList.removeChild(taskItem);
        };
        taskItem.appendChild(deleteButton);


        taskList.appendChild(taskItem);


        taskInput.value = "";
    } else {
        alert("Please enter a task.");
    }
}

