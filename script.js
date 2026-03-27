document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const stats = document.getElementById('stats');
    const clearCompletedBtn = document.getElementById('clear-completed');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let editingId = null;

    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
        updateStats();
    };

    const updateStats = () => {
        const remainingCount = todos.filter(todo => !todo.completed).length;
        stats.textContent = `${remainingCount} item${remainingCount !== 1 ? 's' : ''} left`;
        
        const hasCompleted = todos.some(todo => todo.completed);
        clearCompletedBtn.classList.toggle('hidden', !hasCompleted);
    };

    const deleteTodo = (id) => {
        todos = todos.filter(todo => todo.id !== id);
        saveTodos();
        renderTodos();
    };

    const toggleTodo = (id) => {
        todos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });
        saveTodos();
        renderTodos();
    };

    const startEditing = (id) => {
        editingId = id;
        renderTodos();
        const input = document.querySelector(`.todo-edit-input[data-id="${id}"]`);
        if (input) {
            input.focus();
            input.setSelectionRange(input.value.length, input.value.length);
        }
    };

    const saveEdit = (id, newText) => {
        const text = newText.trim();
        if (text) {
            todos = todos.map(todo => {
                if (todo.id === id) {
                    return { ...todo, text: text };
                }
                return todo;
            });
            saveTodos();
        }
        editingId = null;
        renderTodos();
    };

    const cancelEdit = () => {
        editingId = null;
        renderTodos();
    };

    const renderTodos = () => {
        todoList.innerHTML = '';
        todos.forEach(todo => {
            const isEditing = todo.id === editingId;
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`;
            
            if (isEditing) {
                li.innerHTML = `
                    <input type="text" class="todo-edit-input" data-id="${todo.id}" value="${escapeHtml(todo.text)}">
                    <div class="actions">
                        <button class="save-btn" title="Save">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </button>
                        <button class="cancel-btn" title="Cancel">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </div>
                `;
                
                const input = li.querySelector('.todo-edit-input');
                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') saveEdit(todo.id, input.value);
                    if (e.key === 'Escape') cancelEdit();
                });
                li.querySelector('.save-btn').addEventListener('click', () => saveEdit(todo.id, input.value));
                li.querySelector('.cancel-btn').addEventListener('click', () => cancelEdit());
            } else {
                li.innerHTML = `
                    <div class="todo-checkbox" data-id="${todo.id}"></div>
                    <span class="todo-text">${escapeHtml(todo.text)}</span>
                    <div class="actions">
                        <button class="edit-btn" data-id="${todo.id}" title="Edit">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button class="delete-btn" data-id="${todo.id}" title="Delete">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                `;
                
                li.querySelector('.todo-checkbox').addEventListener('click', () => toggleTodo(todo.id));
                li.querySelector('.edit-btn').addEventListener('click', () => startEditing(todo.id));
                li.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(todo.id));
            }
            
            todoList.appendChild(li);
        });
        updateStats();
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            const newTodo = {
                id: Date.now(),
                text: text,
                completed: false
            };
            todos.push(newTodo);
            saveTodos();
            renderTodos();
            todoInput.value = '';
        }
    });

    clearCompletedBtn.addEventListener('click', () => {
        todos = todos.filter(todo => !todo.completed);
        saveTodos();
        renderTodos();
    });

    renderTodos();
});
