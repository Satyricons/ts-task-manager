import type { Task, CreateTaskDTO, UpdateTaskDTO, TaskPriority } from './types';

const tasks: Task[] = [];

function addTask(task: CreateTaskDTO): Task {
    const newTask: Task = {
        id: tasks.length + 1,
        completed: false,
        title: task.title,
        priority: task.priority,
        description: task.description ?? 'Без описания'
    }

    tasks.push(newTask);
    return newTask;
}

addTask({ title: 'Купить хлеб', priority: 'low', description: 'test' });
addTask({ title: 'Спеть песню', priority: 'medium' });

function updateTask(id: number, update: UpdateTaskDTO): Task | undefined {
    const index = tasks.findIndex(elem => elem.id === id);
    return index !== -1 ? tasks[index] = { ...tasks[index]!, ...update } : undefined;
}

updateTask(1, { title: 'Выполнено', completed: true })

function filterTaskDTO(priority: TaskPriority): Task[] {
    return tasks.filter(elem => elem.priority === priority)
}

// console.log(filterTaskDTO('low'))

async function fetchTasksAsync(): Promise<Task[]> {
    return [...tasks];
}

fetchTasksAsync().then(allTasks => {
    // console.log('Все задачи с сервера:', allTasks);
});

class StepCounter {
    private count: number;
    private step: number;

    constructor(initialValue: number = 0, step: number = 1) {
        this.count = initialValue;
        this.step = step
    }

    public increment(): number {
        this.count += this.step
        return this.count
    }

    public getValue(): number {
        return this.count
    }

}

const newStep = new StepCounter(2, 13)

newStep.increment()

console.log(newStep.getValue())