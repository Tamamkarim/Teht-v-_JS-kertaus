// array for todo list
const todoList = [
  {
    id: 1,
    task: 'Learn HTML',
    completed: true,
  },
  {
    id: 2,
    task: 'Learn CSS',
    completed: true,
  },
  {
    id: 3,
    task: 'Learn JS',
    completed: false,
  },
  {
    id: 4,
    task: 'Learn TypeScript',
    completed: false,
  },
  {
    id: 5,
    task: 'Learn React',
    completed: false,
  },
];

// Selectors
const ul = document.querySelector('ul');
const addBtn = document.querySelector('.add-btn');
const dialog = document.querySelector('dialog');
const form = dialog.querySelector('form');
const input = form.querySelector('input');

// Render function
function renderList() {
  ul.innerHTML = '';
  todoList.forEach((item, idx) => {
    const li = document.createElement('li');
    li.style.position = 'relative';

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.completed;
    checkbox.style.left = '0.5rem';
    checkbox.addEventListener('change', () => {
      item.completed = checkbox.checked;
      console.log(todoList);
      renderList();
    });

    // Label
    const label = document.createElement('label');
    label.textContent = item.task;
    if (item.completed) {
      label.style.textDecoration = 'line-through';
    }

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'X';
    delBtn.style.right = '0.5rem';
    delBtn.addEventListener('click', () => {
      todoList.splice(idx, 1);
      console.log(todoList);
      renderList();
    });

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(delBtn);
    ul.appendChild(li);
  });
}

// Add item modal logic
addBtn.addEventListener('click', () => {
  input.value = '';
  dialog.showModal();
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const value = input.value.trim();
  if (value) {
    todoList.push({
      id: todoList.length ? Math.max(...todoList.map(t => t.id)) + 1 : 1,
      task: value,
      completed: false,
    });
    console.log(todoList);
    renderList();
    dialog.close();
  }
});

// Close dialog on outside click
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});

// Initial render

renderList();
