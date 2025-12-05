const taskInput = document.getElementById('taskInput');
const taskDateTime = document.getElementById('taskDateTime');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const scoreText = document.getElementById('score');

let tasks = [];

function updateScore() {
  const completedCount = tasks.filter(task => task.completed).length;
  if (completedCount === 0) {
    scoreText.textContent = "You haven't completed any tasks yet.";
  } else {
    scoreText.textContent = `You have completed ${completedCount} task${completedCount > 1 ? 's' : ''}! Keep going!`;
  }
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const taskItem = document.createElement('div');
    taskItem.classList.add('task-item');
    if (task.completed) taskItem.classList.add('completed');

    taskItem.innerHTML = `
      <div class="task-details">
        <span>${task.name}</span>
        ${task.dateTime ? `<small>${new Date(task.dateTime).toLocaleString()}</small>` : ''}
      </div>
      <div class="task-buttons">
        <button class="complete-btn">${task.completed ? 'Undo' : 'Complete'}</button>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Complete Button
    taskItem.querySelector('.complete-btn').addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      // Blooming glow effect
      taskItem.style.boxShadow = '0 0 20px 5px rgba(40,167,69,0.5)';
      setTimeout(() => {
        renderTasks();
        updateScore();
      }, 250);
    });

    // Edit Button
    taskItem.querySelector('.edit-btn').addEventListener('click', () => {
      const newTaskName = prompt('Edit task', tasks[index].name);
      if (newTaskName) {
        tasks[index].name = newTaskName;
        renderTasks();
        updateScore();
      }
    });

    // Delete Button
    taskItem.querySelector('.delete-btn').addEventListener('click', () => {
      tasks.splice(index, 1);
      renderTasks();
      updateScore();
    });

    taskList.appendChild(taskItem);
  });
  updateScore();
}

addTaskBtn.addEventListener('click', () => {
  const taskName = taskInput.value.trim();
  const dateTime = taskDateTime.value;
  if (taskName) {
    tasks.push({ name: taskName, dateTime: dateTime, completed: false });
    taskInput.value = '';
    taskDateTime.value = '';
    renderTasks();
  } else {
    alert('Please enter a task!');
  }
});
