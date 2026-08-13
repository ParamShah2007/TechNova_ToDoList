const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const clearBtn = document.getElementById('clearBtn');

const totalTasks = document.getElementById('totalTasks');
const completedTasks = document.getElementById('completedTasks');
const pendingTasks = document.getElementById('pendingTasks');

const filterButtons = document.querySelectorAll('.filter');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks(){
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateStats(){

  const completed = tasks.filter(task => task.completed).length;

  totalTasks.textContent = tasks.length;
  completedTasks.textContent = completed;
  pendingTasks.textContent = tasks.length - completed;
}

function renderTasks(){

  taskList.innerHTML = '';

  let filteredTasks = tasks;

  if(currentFilter === 'completed'){
    filteredTasks = tasks.filter(task => task.completed);
  }

  if(currentFilter === 'pending'){
    filteredTasks = tasks.filter(task => !task.completed);
  }

  filteredTasks.forEach(task => {

    const li = document.createElement('li');

    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? 'checked' : ''}>

        <span class="task-text">
          ${task.text}
        </span>
      </div>

      <div class="task-actions">

        <button class="action-btn edit-btn">
          <i class="fa-solid fa-pen-to-square"></i>
        </button>

        <button class="action-btn delete-btn">
          <i class="fa-solid fa-trash"></i>
        </button>

      </div>
    `;

    // Toggle Complete
    li.querySelector('input').addEventListener('change', () => {

      task.completed = !task.completed;

      saveTasks();
      renderTasks();
    });

    // Edit Task
    li.querySelector('.edit-btn').addEventListener('click', () => {

      const updatedText = prompt('Edit your task:', task.text);

      if(updatedText && updatedText.trim() !== ''){

        task.text = updatedText.trim();

        saveTasks();
        renderTasks();
      }
    });

    // Delete Task
    li.querySelector('.delete-btn').addEventListener('click', () => {

      tasks = tasks.filter(t => t.id !== task.id);

      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });

  updateStats();
}

function addTask(){

  const text = taskInput.value.trim();

  if(text === ''){
    alert('Please enter a task!');
    return;
  }

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.unshift(newTask);

  taskInput.value = '';

  saveTasks();
  renderTasks();
}

// Add Button
addBtn.addEventListener('click', addTask);

// Enter Key
taskInput.addEventListener('keypress', (e) => {

  if(e.key === 'Enter'){
    addTask();
  }
});

// Clear All Tasks
clearBtn.addEventListener('click', () => {

  if(confirm('Delete all tasks?')){

    tasks = [];

    saveTasks();
    renderTasks();
  }
});

// Filter Buttons
filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    filterButtons.forEach(btn =>
      btn.classList.remove('active')
    );

    button.classList.add('active');

    currentFilter = button.dataset.filter;

    renderTasks();
  });
});

// Initial Render
renderTasks();