const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

function createTaskElement(taskText) {
  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      li.classList.add('completed');
    } else {
      li.classList.remove('completed');
    }
  });

  const span = document.createElement('span');
  span.textContent = taskText;
  span.className = 'task-text';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '×';
  deleteBtn.className = 'delete-btn';
  deleteBtn.title = 'Delete task';
  deleteBtn.addEventListener('click', () => {
    taskList.removeChild(li);
    checkIfEmpty();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}

function checkIfEmpty() {
  if (taskList.children.length === 0) {
    const noTasksMsg = document.createElement('li');
    noTasksMsg.textContent = 'No tasks yet';
    noTasksMsg.className = 'no-tasks';
    taskList.appendChild(noTasksMsg);
  }
}

function removeNoTasksMsg() {
  const noTasksMsg = taskList.querySelector('.no-tasks');
  if (noTasksMsg) {
    taskList.removeChild(noTasksMsg);
  }
}

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  removeNoTasksMsg();

  const taskItem = createTaskElement(taskText);
  taskList.appendChild(taskItem);

  taskInput.value = '';
  taskInput.focus();
});