
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const filterCategory = document.getElementById('filterCategory');
const filterDate = document.getElementById('filterDate');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';
  const categoryFilter = filterCategory.value;
  const dateFilter = filterDate.value;
  let filtered = tasks.filter(t => {
    return (categoryFilter === 'All' || t.category === categoryFilter) &&
           (!dateFilter || t.date === dateFilter);
  });
  filtered.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `list-group-item d-flex justify-content-between align-items-center`;
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <div>
        <strong>${task.name}</strong> <br>
        <small>${task.category} | Due: ${task.date || 'No deadline'}</small>
      </div>
      <div>
        <button class="btn btn-sm btn-success me-1" onclick="toggleTask(${index})">${task.completed ? 'Undo' : 'Done'}</button>
        <button class="btn btn-sm btn-danger" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  if (confirm('Delete this task?')) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
}

taskForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('taskName').value.trim();
  const category = document.getElementById('taskCategory').value;
  const date = document.getElementById('taskDate').value;

  if (name) {
    tasks.push({ name, category, date, completed: false });
    saveTasks();
    renderTasks();
    taskForm.reset();
  }
});

filterCategory.addEventListener('change', renderTasks);
filterDate.addEventListener('change', renderTasks);

renderTasks();
