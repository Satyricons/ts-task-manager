import { LocalStorageTaskManager } from "./LocalStorageTaskManager.js";
import { MockTaskManager } from "./MockTaskManager.js"
import type { TaskPriority, Task } from "./types.js";
const form = document.querySelector('#task-form') as HTMLFormElement;
const input = document.querySelector('#task-title') as HTMLInputElement;

const allTask = document.querySelector('#all-task') as HTMLBodyElement
const list = document.querySelector('#task-list') as HTMLUListElement;
const comlectedList = document.querySelector('#comlected-task-list') as HTMLUListElement;
const filter = document.querySelector('#task-priority') as HTMLSelectElement;

form.addEventListener('submit', (event) => {
  event.preventDefault(); // Отменяем перезагрузку страницы 
  manager.addTask({ title: input.value, priority: filter.value as TaskPriority });
  input.value = '';
  renderTasks();
});

// const manager = new LocalStorageTaskManager();

const manager = new MockTaskManager();

function renderTasks(): void {

  manager.fetchTasksAsync().then((tasks) => {

    function createTaskHTML(elem: Task): string {
      return `
    <li data-id="${elem.id}">
      <p class="id">#${elem.id}</p>
      <p class="title ${elem.completed ? 'completed-text' : ''}">${elem.title}</p>
      <p class="priority priority-${elem.priority}">${elem.priority}</p>
      <p class="status ${elem.completed ? 'status-done' : 'status-pending'}">
        ${elem.completed ? 'Выполнено' : 'В работе'}
      </p>
      <p class="delete">❌</p>
    </li>`;
    }

    const activeTask = tasks.filter(elem => !elem.completed)
    list.innerHTML = activeTask.length > 0 ? activeTask.map(elem => {
      return createTaskHTML(elem)
    }).join('') : `<li>Нет активных задач</li>`;


    const complectedTask = tasks.filter(elem => elem.completed)
    comlectedList.innerHTML = complectedTask.length > 0 ? complectedTask.map(elem => {
      return createTaskHTML(elem)
    }).join('') : `<li>Нет выполненных задач</li>`;

  });
}

renderTasks()


allTask.addEventListener('click', (event) => {

  const target = event.target as HTMLElement;
  const taskId = Number(target.closest('li')?.dataset.id);

  if (target.classList.contains('title')) {

    const editInput = document.createElement('input')
    const currentTitle = target.textContent ?? '';
    editInput.value = currentTitle;
    editInput.className = 'edit-input';

    target.replaceWith(editInput)
    editInput.focus();

    let isCancelled = false;
    const saveEditInput = () => { 
       if (isCancelled) return;
      manager.updateTask(taskId, { title: editInput.value }); renderTasks() 
    }

    editInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveEditInput();
      if (e.key === 'Escape') {
        isCancelled = true;
        renderTasks()
      }; // Отмена по Esc
    })
    editInput.addEventListener('blur', () => saveEditInput());
  }

  if (target.classList.contains('priority')) {
    const currentPriority = target.textContent?.trim() as TaskPriority;
    const priorities: TaskPriority[] = ['low', 'medium', 'high'];
    const editSelect = document.createElement('select');

    priorities.forEach(p => {
      const option = document.createElement('option');
      option.value = p;
      option.textContent = p;
      if (p === currentPriority) {
        option.selected = true; // Выбираем текущий приоритет по умолчанию
      }
      editSelect.append(option);
    })
    target.replaceWith(editSelect);
    editSelect.focus();
    const saveEditSelect = () => { manager.updateTask(taskId, { priority: editSelect.value as TaskPriority }); renderTasks() }
    editSelect.addEventListener('change', () => saveEditSelect());
    editSelect.addEventListener('blur', () => renderTasks());
  }

  if (target.classList.contains('status')) {
    manager.fetchTasksAsync().then((tasks) => {
      const task = tasks.find((elem) => elem.id === taskId);
      if (task) {
        manager.updateTask(taskId, { completed: !task.completed });
        renderTasks();
      }
    });
  }

  if (target.classList.contains('delete')){
    
        manager.deleteTask(taskId);
        renderTasks();
      
    
  }

})

