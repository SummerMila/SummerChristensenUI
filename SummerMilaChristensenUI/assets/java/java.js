/* Login Java */
/* For running java on login page */
if (document.body.id === 'login') {
    const form = document.getElementById('loginForm');
    const errorMsg = document.getElementById('errorMsg');
    const modal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        // Validation for log in
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username === 'user' && password === 'password') {
            errorMsg.textContent = '';
            modal.style.display = 'block';
        } else {
            errorMsg.textContent = 'Invalid credentials, please try again'
        }
    });

    // For modal to direct to task mockup
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        window.location.href = 'taskMockup.html';  // Redirect to new page on close
    });

    // Close modal if clicking outside the modal
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }
}

/* To Do List Java */
/* For running java on Task mockup page*/
if (document.body.id === 'task') {
const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');

// Validating task
addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (!text) {
        alert('Please enter a task.');
        return;
    }
    addTask(text);
    taskInput.value = '';
});

// Function to add task li to list
function addTask(text) {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;

    // Make text editable on click
    span.addEventListener('click', () => {
        if (li.querySelector('input.edit-input')) return;

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'edit-input';
        input.value = span.textContent;

        // Replace span with input field
        li.replaceChild(input, span);
        input.focus();

        // Save edited text
        function saveEdit() {
            const newText = input.value.trim();
            if (newText) {
                span.textContent = newText;
            }
            li.replaceChild(span, input);
        }

        input.addEventListener('blur', saveEdit);
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                saveEdit();
            }
        });
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

//  Editing function
document.querySelectorAll('#taskList li').forEach(li => {
    const span = li.querySelector('span.task-text');
    const deleteBtn = li.querySelector('button.delete-btn');

    // Edit on click
    span.addEventListener('click', () => {
        if (li.querySelector('input.edit-input')) return; 
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'edit-input';
        input.value = span.textContent;

        li.replaceChild(input, span);
        input.focus();

        function saveEdit() {
            const newText = input.value.trim();
            if (newText) {
                span.textContent = newText;
            }
            li.replaceChild(span, input);
        }

        input.addEventListener('blur', saveEdit);
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                saveEdit();
            }
        });
    });

    // Delete button on click
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });
});


}