import { TaskManager } from "./TaskManager.ts";


const newTask = new TaskManager()
newTask.addTask({ title: 'Купить хлеб', priority: 'low', description: 'test' });
newTask.addTask({ title: 'Спеть песню', priority: 'medium' });

newTask.fetchTasksAsync().then((tasks) => console.log('Все задачи:', tasks));

