import { AdvancedTaskManager } from "./TaskManager.js";

const manager = new AdvancedTaskManager()
manager.addTask({ title: 'Спеть песню', priority: 'medium' });
manager.addTask({ title: 'Купить хлеб', priority: 'low', description: 'test' });
manager.addTask({ title: 'Погулять', priority: 'medium', description: 'go go go' });
manager.updateTask(1, { title: 'Выполнено', completed: true });
// console.log(manager.getCompletedTask())

// manager.fetchTasksAsync().then((tasks) => {
//     const filtered = manager.filterTaskDTO(tasks, '');
//     filtered.length > 0 ? console.log('Все задачи:', filtered) : console.log('Нет задач');
// });

console.log('Удалено:', manager.deleteTask(1))

manager.fetchTasksAsync().then((tasks) => {
    const filtered = manager.filterTaskDTO(tasks, '');
    filtered.length > 0 ? console.log('Все задачи:', filtered) : console.log('Нет задач');
});
