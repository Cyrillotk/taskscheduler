class TaskScheduler {
    constructor() {
        this.tasks = [];
        this.taskList = document.getElementById('taskList');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.taskInput = document.getElementById('taskInput');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.deadlineInput = document.getElementById('deadlineInput');

        this.addTaskBtn.addEventListener('click', this.addTask.bind(this));
        this.loadTasks();
    }

    addTask() {
        const taskText = this.taskInput.value.trim();
        const priority = this.prioritySelect.value;
        const deadline = this.deadlineInput.value;

        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }

        const task = {
            id: Date.now(),
            text: taskText,
            priority: priority,
            deadline: deadline,
            isDone: false
        };

        this.tasks.push(task);
        this.saveTasks();
        this.renderTask(task);
        this.clearInputFields();
    }

    markDone(id) {
        this.tasks = this.tasks.map(task =>
            task.id === id ? { ...task, isDone: !task.isDone } : task
        );
        this.saveTasks();
        this.renderTasks();
    }

    deleteTask(id) {  
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.renderTasks();
    }

    renderTask(task) {
       const li = document.createElement('li');
        li.innerHTML = `
            <div class="task-info">
                <span>${task.text}</span>
                <span>Priority: ${task.priority}</span>
                <span>Deadline: ${task.deadline}</span>
            </div>
            <div class="task-actions">
                <button class="mark-done">${task.isDone ? 'Undo' : 'Mark Done'}</button>
            </div>
        `;

        const markDoneButton = li.querySelector('.mark-done');

        if(task.isDone){
            li.classList.add('done');
        }

        markDoneButton.addEventListener('click', () => this.markDone(task.id));
        this.taskList.appendChild(li);
    }

    renderTasks() {
        this.taskList.innerHTML = '';
        this.tasks.forEach(task => this.renderTask(task));
    }

    clearInputFields() {
        this.taskInput.value = '';
        this.deadlineInput.value = '';
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        const storedTasks = localStorage.getItem('tasks');
        if (storedTasks) {
            this.tasks = JSON.parse(storedTasks);
            this.renderTasks();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TaskScheduler();
});