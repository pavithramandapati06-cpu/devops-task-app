function addTask() {

    let task = document.getElementById("task").value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.textContent = task;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("task").value = "";

}
