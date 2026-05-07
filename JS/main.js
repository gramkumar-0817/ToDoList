// Selectors

const todoForm = document.getElementById('todo-form');
const toDoInput = document.querySelector('.todo-input');
const toDoList = document.querySelector('.todo-list');
const standardTheme = document.querySelector('.standard-theme');
const lightTheme = document.querySelector('.light-theme');
const darkerTheme = document.querySelector('.darker-theme');
const inputError = document.getElementById('input-error');

let savedTheme;

const STORAGE_KEY = 'todos';

function newId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function loadTodosRaw() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

/** Returns normalized todo objects and persists migration from legacy string[] */
function loadTodos() {
    const parsed = loadTodosRaw();
    let needsPersist = false;
    const todos = parsed
        .map((item) => {
            if (typeof item === 'string') {
                needsPersist = true;
                return { id: newId(), text: item };
            }
            if (item && typeof item === 'object' && typeof item.text === 'string') {
                const id = typeof item.id === 'string' && item.id ? item.id : newId();
                if (!item.id) needsPersist = true;
                return { id, text: item.text };
            }
            needsPersist = true;
            return { id: newId(), text: '' };
        })
        .filter((t) => t.text.trim().length > 0);

    if (needsPersist || todos.length !== parsed.length) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
    return todos;
}

function persistTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function showInputError(message) {
    if (!inputError) return;
    inputError.textContent = message;
    inputError.hidden = false;
}

function clearInputError() {
    if (!inputError) return;
    inputError.textContent = '';
    inputError.hidden = true;
}

// Event Listeners

todoForm.addEventListener('submit', addToDo);
toDoList.addEventListener('click', deletecheck);
toDoInput.addEventListener('input', clearInputError);

standardTheme.addEventListener('click', () => changeTheme('standard'));
lightTheme.addEventListener('click', () => changeTheme('light'));
darkerTheme.addEventListener('click', () => changeTheme('darker'));

// Apply stored theme before restoring todos (needed for correct CSS classes on items).
const storedTheme = localStorage.getItem('savedTheme');
storedTheme === null ? changeTheme('standard') : changeTheme(storedTheme);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', getTodos);
} else {
    getTodos();
}

// Functions;
function addToDo(event) {
    event.preventDefault();

    const value = toDoInput.value.trim();
    if (value === '') {
        showInputError('You must write something!');
        toDoInput.focus();
        return;
    }
    clearInputError();

    const id = newId();
    const todos = loadTodos();
    todos.push({ id, text: value });
    persistTodos(todos);

    const toDoLi = createTodoElement(value, id);
    toDoList.appendChild(toDoLi);

    toDoInput.value = '';
}

function createTodoElement(text, id) {
    const toDoLi = document.createElement('li');
    toDoLi.classList.add('todo', `${savedTheme}-todo`);
    toDoLi.dataset.id = id;

    const textSpan = document.createElement('span');
    textSpan.innerText = text;
    textSpan.classList.add('todo-item');
    toDoLi.appendChild(textSpan);

    const checked = document.createElement('button');
    checked.type = 'button';
    checked.innerHTML = '<i class="fas fa-check"></i>';
    checked.classList.add('check-btn', `${savedTheme}-button`);
    checked.setAttribute('aria-label', 'Mark complete');
    toDoLi.appendChild(checked);

    const deleted = document.createElement('button');
    deleted.type = 'button';
    deleted.innerHTML = '<i class="fas fa-trash"></i>';
    deleted.classList.add('delete-btn', `${savedTheme}-button`);
    deleted.setAttribute('aria-label', 'Delete task');
    toDoLi.appendChild(deleted);

    return toDoLi;
}

function deletecheck(event) {
    const deleteBtn = event.target.closest('.delete-btn');
    const checkBtn = event.target.closest('.check-btn');

    if (deleteBtn) {
        const todoEl = deleteBtn.closest('.todo');
        todoEl.classList.add('fall');

        removeLocalTodos(todoEl.dataset.id);

        todoEl.addEventListener(
            'transitionend',
            function onEnd() {
                todoEl.remove();
            },
            { once: true }
        );
    }

    if (checkBtn) {
        checkBtn.closest('.todo').classList.toggle('completed');
    }
}

function getTodos() {
    const todos = loadTodos();

    todos.forEach(function (todo) {
        const toDoLi = createTodoElement(todo.text, todo.id);
        toDoList.appendChild(toDoLi);
    });
}

function removeLocalTodos(id) {
    if (!id) return;
    const todos = loadTodos().filter((t) => t.id !== id);
    persistTodos(todos);
}

// Change theme function:
function changeTheme(color) {
    localStorage.setItem('savedTheme', color);
    savedTheme = color;

    document.body.className = color;

    [standardTheme, lightTheme, darkerTheme].forEach((btn) => {
        const isActive =
            (btn.classList.contains('standard-theme') && color === 'standard') ||
            (btn.classList.contains('light-theme') && color === 'light') ||
            (btn.classList.contains('darker-theme') && color === 'darker');
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    color === 'darker'
        ? document.getElementById('title').classList.add('darker-title')
        : document.getElementById('title').classList.remove('darker-title');

    document.querySelector('.todo-input').className = `${color}-input todo-input`;

    document.querySelectorAll('.todo').forEach((todo) => {
        Array.from(todo.classList).some((item) => item === 'completed')
            ? (todo.className = `todo ${color}-todo completed`)
            : (todo.className = `todo ${color}-todo`);
    });

    document.querySelectorAll('button').forEach((button) => {
        Array.from(button.classList).some((item) => {
            if (item === 'check-btn') {
                button.className = `check-btn ${color}-button`;
            } else if (item === 'delete-btn') {
                button.className = `delete-btn ${color}-button`;
            } else if (item === 'todo-btn') {
                button.className = `todo-btn ${color}-button`;
            }
        });
    });
}
