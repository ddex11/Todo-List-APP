document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');

  let todos = JSON.parse(localStorage.getItem('todos')) || [];

  const saveTodos = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
  };

  const renderTodos = () => {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
      const li = document.createElement('li');
      li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
      li.innerHTML = `
        <div class="checkbox-wrapper">
          <input type="checkbox" id="todo-${index}" ${todo.completed ? 'checked' : ''}>
          <div class="checkmark"></div>
        </div>
        <span class="todo-text">${escapeHTML(todo.text)}</span>
        <button class="delete-btn" aria-label="Delete todo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
        </button>
      `;

      // Event listeners for item actions
      const checkbox = li.querySelector('input');
      checkbox.addEventListener('change', () => toggleTodo(index));

      const deleteBtn = li.querySelector('.delete-btn');
      deleteBtn.addEventListener('click', () => deleteTodo(index));

      todoList.appendChild(li);
    });
  };

  const addTodo = (text) => {
    todos.push({ text, completed: false });
    saveTodos();
    renderTodos();
  };

  const toggleTodo = (index) => {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
  };

  const deleteTodo = (index) => {
    // Add fade out animation class before removing
    const item = todoList.children[index];
    item.style.transform = 'translateX(20px)';
    item.style.opacity = '0';
    setTimeout(() => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    }, 300);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) {
      addTodo(text);
      input.value = '';
    }
  });

  // Helper to prevent XSS
  const escapeHTML = (str) => {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  };

  // Initial render
  renderTodos();
});
