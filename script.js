const taskInput =
  document.getElementById("taskInput");

const prioritySelect =
  document.getElementById("prioritySelect");

const addTaskBtn =
  document.getElementById("addTaskBtn");

const taskList =
  document.getElementById("taskList");

const progressBar =
  document.getElementById("progressBar");

const progressPercent =
  document.getElementById("progressPercent");

const remainingText =
  document.getElementById("remainingText");

const clearCompletedBtn =
  document.getElementById("clearCompletedBtn");

const saveBtn =
  document.getElementById("saveBtn");

const toast =
  document.getElementById("toast");

const filters =
  document.querySelectorAll(".filter");


/* CURRENT FILTER */

let currentFilter = "all";


/* DEFAULT TASKS */

const defaultTasks = [

  {
    id: 1,
    text: "Study JavaScript 📚",
    priority: "normal",
    completed: false
  },

  {
    id: 2,
    text: "Complete Web Project 💻",
    priority: "important",
    completed: false
  },

  {
    id: 3,
    text: "Go for a walk 🚶",
    priority: "normal",
    completed: true
  },

  {
    id: 4,
    text: "Buy groceries 🛒",
    priority: "urgent",
    completed: false
  },

  {
    id: 5,
    text: "Watch Shinchan Movie 🍿",
    priority: "normal",
    completed: false
  }

];


/* LOAD TASKS */

let tasks =
  JSON.parse(
    localStorage.getItem("myTodoTasks")
  ) || defaultTasks;


/* SAVE TASKS */

function saveTasks(showMessage = false) {

  localStorage.setItem(
    "myTodoTasks",
    JSON.stringify(tasks)
  );

  if (showMessage) {

    showToast(
      "Saved successfully! 💙"
    );

  }

}


/* TOAST */

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {

    toast.classList.remove("show");

  }, 1800);

}


/* PRIORITY TEXT */

function priorityLabel(priority) {

  if (priority === "important") {

    return "⭐ Important";

  }

  if (priority === "urgent") {

    return "🔥 Urgent";

  }

  return "🙂 Normal";
}


/* FILTER TASKS */

function getFilteredTasks() {

  if (currentFilter === "active") {

    return tasks.filter(
      task => !task.completed
    );

  }

  if (currentFilter === "completed") {

    return tasks.filter(
      task => task.completed
    );

  }

  return tasks;
}


/* RENDER TASKS */

function render() {

  const visibleTasks =
    getFilteredTasks();


  /* EMPTY */

  if (visibleTasks.length === 0) {

    taskList.innerHTML = `
      <div class="empty">
        🎉 Nothing here!
        Add a task and let's get things done.
      </div>
    `;

  }

  else {

    taskList.innerHTML =
      visibleTasks.map(task => `

        <div
          class="task ${task.completed ? "completed" : ""}"
          data-id="${task.id}"
        >

          <input
            class="check"
            type="checkbox"
            ${task.completed ? "checked" : ""}
            aria-label="Complete task"
          >

          <div class="task-name">
            ${escapeHtml(task.text)}
          </div>

          <span
            class="badge ${task.priority}"
          >
            ${priorityLabel(task.priority)}
          </span>

          <div class="actions">

            <button
              class="action-btn edit-btn"
              title="Edit task"
            >
              ✏️
            </button>

            <button
              class="action-btn delete-btn"
              title="Delete task"
            >
              🗑️
            </button>

          </div>

        </div>

      `).join("");

  }


  updateProgress();
}


/* UPDATE PROGRESS */

function updateProgress() {

  const total =
    tasks.length;

  const completed =
    tasks.filter(
      task => task.completed
    ).length;


  const percent =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );


  progressBar.style.width =
    `${percent}%`;

  progressPercent.textContent =
    `${percent}%`;


  const remaining =
    tasks.filter(
      task => !task.completed
    ).length;


  remainingText.textContent =
    `${remaining} task${
      remaining === 1 ? "" : "s"
    } remaining`;
}


/* ADD TASK */

function addTask() {

  const text =
    taskInput.value.trim();


  if (!text) {

    taskInput.focus();

    showToast(
      "Please enter a task ✏️"
    );

    return;
  }


  tasks.push({

    id: Date.now(),

    text: text,

    priority:
      prioritySelect.value,

    completed: false

  });


  taskInput.value = "";

  prioritySelect.value =
    "normal";


  saveTasks();

  render();


  showToast(
    "Task added! 🎉"
  );


  taskInput.focus();
}


/* DELETE TASK */

function deleteTask(id) {

  tasks =
    tasks.filter(
      task => task.id !== id
    );


  saveTasks();

  render();


  showToast(
    "Task deleted 🗑️"
  );
}


/* EDIT TASK */

function editTask(id) {

  const task =
    tasks.find(
      task => task.id === id
    );


  if (!task) return;


  const newText =
    prompt(
      "Edit your task:",
      task.text
    );


  if (newText === null) {

    return;
  }


  const trimmed =
    newText.trim();


  if (!trimmed) {

    showToast(
      "Task cannot be empty"
    );

    return;
  }


  task.text =
    trimmed;


  saveTasks();

  render();


  showToast(
    "Task updated ✏️"
  );
}


/* COMPLETE TASK */

function toggleTask(id) {

  const task =
    tasks.find(
      task => task.id === id
    );


  if (!task) return;


  task.completed =
    !task.completed;


  saveTasks();

  render();


  if (task.completed) {

    showToast(
      "Great job! 🎉"
    );

  }

  else {

    showToast(
      "Task marked active"
    );

  }
}


/* CLEAR COMPLETED */

function clearCompleted() {

  const completedCount =
    tasks.filter(
      task => task.completed
    ).length;


  if (completedCount === 0) {

    showToast(
      "No completed tasks to clear"
    );

    return;
  }


  tasks =
    tasks.filter(
      task => !task.completed
    );


  saveTasks();

  render();


  showToast(
    "Completed tasks cleared 🧹"
  );
}


/* HTML ESCAPE */

function escapeHtml(text) {

  const div =
    document.createElement("div");

  div.textContent =
    text;

  return div.innerHTML;
}


/* ADD BUTTON */

addTaskBtn.addEventListener(
  "click",
  addTask
);


/* ENTER KEY */

taskInput.addEventListener(
  "keydown",
  event => {

    if (event.key === "Enter") {

      addTask();

    }

  }
);


/* TASK BUTTONS */

taskList.addEventListener(
  "click",
  event => {

    const taskElement =
      event.target.closest(".task");


    if (!taskElement) return;


    const id =
      Number(
        taskElement.dataset.id
      );


    if (
      event.target.classList
        .contains("edit-btn")
    ) {

      editTask(id);

    }


    if (
      event.target.classList
        .contains("delete-btn")
    ) {

      deleteTask(id);

    }

  }
);


/* CHECKBOX */

taskList.addEventListener(
  "change",
  event => {

    if (
      !event.target.classList
        .contains("check")
    ) {

      return;

    }


    const taskElement =
      event.target.closest(".task");


    if (taskElement) {

      toggleTask(
        Number(
          taskElement.dataset.id
        )
      );

    }

  }
);


/* FILTER BUTTONS */

filters.forEach(button => {

  button.addEventListener(
    "click",
    () => {

      filters.forEach(btn => {

        btn.classList.remove(
          "active"
        );

      });


      button.classList.add(
        "active"
      );


      currentFilter =
        button.dataset.filter;


      render();

    }
  );

});


/* CLEAR COMPLETED */

clearCompletedBtn.addEventListener(
  "click",
  clearCompleted
);


/* SAVE */

saveBtn.addEventListener(
  "click",
  () => {

    saveTasks(true);

  }
);


/* INITIAL LOAD */

render();