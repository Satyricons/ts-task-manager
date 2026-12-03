import type { Task, TaskDTO } from './types';

const tasks: Task[] = [];

function addTask(task: TaskDTO): Task {
    const newTask: Task = {
        id: tasks.length + 1,
        completed: false,
        title: `Новое: ` + task.title,
        priority: task.priority,
        description: task.description ?? 'Без описания'
    }
    
    tasks.push(newTask);
    return newTask;
}

const createdTask = addTask({ title: 'Купить хлеб', priority: 'low', description: 'test' });

console.log(`Создана задача №${createdTask.id}: ${createdTask.title}`);

console.log(createdTask);


